import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  CheckSquare,
  Flag,
  Play,
  RotateCcw,
  Send,
  Square,
  Timer,
  XCircle
} from 'lucide-react';
import { CHAPTERS, ESSAYS, MCQS } from '../data';
import { EssayQuestion, ExamAttemptRecord, McqQuestion } from '../types';
import { formatTimer, getHanuGrade } from '../utils/storage';
import { DataTable } from './DataTable';
import { JavaCodeBlock } from './JavaCodeBlock';

interface ExamSimulatorViewProps {
  onRecordMcqAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onSaveExamAttempt: (record: ExamAttemptRecord) => void;
}

interface ExamPreset {
  id: string;
  name: string;
  durationMin: number;
  mcqCount: number;
  essayCount: number;
  desc: string;
}

const PRESETS: ExamPreset[] = [
  {
    id: 'standard',
    name: 'Đề chuẩn 60 phút (Khuyên dùng)',
    durationMin: 60,
    mcqCount: 24,
    essayCount: 4,
    desc: '24 câu Trắc nghiệm (0.25đ × 24 = 6.0đ, rải đều 2 câu/chương) + 4 câu Tự luận (1.0đ × 4 = 4.0đ, phủ đủ 4 cụm kiến thức).'
  },
  {
    id: 'sprint',
    name: 'Đề tốc chiến 30 phút',
    durationMin: 30,
    mcqCount: 12,
    essayCount: 2,
    desc: '12 câu Trắc nghiệm (0.5đ × 12 = 6.0đ, 1 câu/chương) + 2 câu Tự luận (2.0đ × 2 = 4.0đ) để kiểm tra phản xạ nhanh.'
  },
  {
    id: 'marathon',
    name: 'Đề tổng lực 90 phút',
    durationMin: 90,
    mcqCount: 30,
    essayCount: 4,
    desc: '30 câu Trắc nghiệm (0.2đ × 30 = 6.0đ) + 4 câu Tự luận (1.0đ × 4 = 4.0đ) mô phỏng đề dài áp lực cao.'
  }
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateExamPaper(preset: ExamPreset, allowedChapters: number[]): {
  mcqs: McqQuestion[];
  essays: EssayQuestion[];
} {
  const chapters = allowedChapters.length > 0 ? allowedChapters : CHAPTERS.map((c) => c.id);
  const poolMcq = MCQS.filter((q) => chapters.includes(q.chapter));
  const poolEssay = ESSAYS.filter((e) => chapters.includes(e.chapter));

  // Stratified MCQ sampling so every selected chapter is represented evenly
  const selectedMcqs: McqQuestion[] = [];
  const usedIds = new Set<string>();
  const perChapter = Math.max(1, Math.floor(preset.mcqCount / chapters.length));

  for (const ch of shuffle(chapters)) {
    const chQs = shuffle(poolMcq.filter((q) => q.chapter === ch));
    for (const q of chQs.slice(0, perChapter)) {
      if (selectedMcqs.length < preset.mcqCount && !usedIds.has(q.id)) {
        selectedMcqs.push(q);
        usedIds.add(q.id);
      }
    }
  }
  // Fill remaining slots from unused pool
  for (const q of shuffle(poolMcq)) {
    if (selectedMcqs.length >= preset.mcqCount) break;
    if (!usedIds.has(q.id)) {
      selectedMcqs.push(q);
      usedIds.add(q.id);
    }
  }

  // Stratified Essay sampling across 4 thematic groups:
  // Group A (Ch 1-3: Basic/Trace), Group B (Ch 4-5: Arrays/Methods),
  // Group C (Ch 6-8: OOP/Exception/Collections), Group D (Ch 9-12: Algo/IO/Graphics)
  const groups = [
    [1, 2, 3],
    [4, 5],
    [6, 7, 8],
    [9, 10, 11, 12]
  ];
  const selectedEssays: EssayQuestion[] = [];
  const usedEssayIds = new Set<string>();

  for (const grp of shuffle(groups)) {
    const candidates = shuffle(poolEssay.filter((e) => grp.includes(e.chapter) && !usedEssayIds.has(e.id)));
    if (candidates.length > 0 && selectedEssays.length < preset.essayCount) {
      selectedEssays.push(candidates[0]);
      usedEssayIds.add(candidates[0].id);
    }
  }
  for (const e of shuffle(poolEssay)) {
    if (selectedEssays.length >= preset.essayCount) break;
    if (!usedEssayIds.has(e.id)) {
      selectedEssays.push(e);
      usedEssayIds.add(e.id);
    }
  }

  return {
    mcqs: shuffle(selectedMcqs),
    essays: selectedEssays
  };
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ExamSimulatorView: React.FC<ExamSimulatorViewProps> = ({
  onRecordMcqAnswer,
  onSaveExamAttempt
}) => {
  const [phase, setPhase] = useState<'setup' | 'running' | 'review'>('setup');
  const [presetId, setPresetId] = useState<string>('standard');
  const [selectedChapters, setSelectedChapters] = useState<number[]>(CHAPTERS.map((c) => c.id));

  // Running state
  const [mcqs, setMcqs] = useState<McqQuestion[]>([]);
  const [essays, setEssays] = useState<EssayQuestion[]>([]);
  const [part, setPart] = useState<'mcq' | 'essay'>('mcq');
  const [mcqIdx, setMcqIdx] = useState(0);
  const [essayIdx, setEssayIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [flaggedMcqs, setFlaggedMcqs] = useState<string[]>([]);
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(3600);
  const [startedAt, setStartedAt] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Review / self-grading state
  const [rubricChecks, setRubricChecks] = useState<Record<string, string[]>>({});
  const [savedRecord, setSavedRecord] = useState(false);

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Auto-submit if time hits 0
  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      finalizeExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const startExam = () => {
    const paper = generateExamPaper(preset, selectedChapters);
    setMcqs(paper.mcqs);
    setEssays(paper.essays);
    setMcqAnswers({});
    setFlaggedMcqs([]);
    const initialDrafts: Record<string, string> = {};
    paper.essays.forEach((e) => {
      initialDrafts[e.id] = e.starterCode || '';
    });
    setEssayAnswers(initialDrafts);
    setRubricChecks({});
    setSavedRecord(false);
    setPart('mcq');
    setMcqIdx(0);
    setEssayIdx(0);
    setSecondsLeft(preset.durationMin * 60);
    setStartedAt(Date.now());
    setPhase('running');
  };

  const finalizeExam = () => {
    const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    setElapsedSec(duration);
    // Sync every answered MCQ into global progress & wrong queue
    mcqs.forEach((q) => {
      const pick = mcqAnswers[q.id];
      if (pick !== undefined) {
        onRecordMcqAnswer(q.id, pick, pick === q.correctIndex);
      } else {
        onRecordMcqAnswer(q.id, -1, false);
      }
    });
    setPhase('review');
  };

  // Calculations for review screen
  const mcqCorrectCount = mcqs.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;
  const mcqScore6 = mcqs.length > 0 ? (mcqCorrectCount / mcqs.length) * 6.0 : 0;

  // Each essay contributes 4.0 / essays.length points proportionally to checked rubric items
  const essayWeightEach = essays.length > 0 ? 4.0 / essays.length : 0;
  const essayScore4 = essays.reduce((sum, e) => {
    const checks = rubricChecks[e.id] || [];
    const rawRatio =
      e.maxPoints > 0
        ? e.rubric.filter((r) => checks.includes(r.id)).reduce((s, r) => s + r.points, 0) / e.maxPoints
        : 0;
    return sum + rawRatio * essayWeightEach;
  }, 0);

  const totalScore10 = mcqScore6 + essayScore4;
  const gradeInfo = getHanuGrade(totalScore10);

  const weakChapters = Array.from(
    new Set(
      mcqs
        .filter((q) => mcqAnswers[q.id] !== q.correctIndex)
        .map((q) => q.chapter)
    )
  ).sort((a, b) => a - b);

  const handleSaveScoreToHistory = () => {
    if (savedRecord) return;
    onSaveExamAttempt({
      id: `exam-${Date.now()}`,
      timestamp: Date.now(),
      presetName: preset.name,
      mcqScore: Number(mcqScore6.toFixed(2)),
      essayScore: Number(essayScore4.toFixed(2)),
      totalScore: Number(totalScore10.toFixed(2)),
      gradeLetter: gradeInfo.letter,
      mcqCorrect: mcqCorrectCount,
      mcqTotal: mcqs.length,
      durationSec: elapsedSec,
      weakChapters
    });
    setSavedRecord(true);
  };

  const toggleChapter = (id: number) => {
    setSelectedChapters((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  // ==================== SETUP PHASE ====================
  if (phase === 'setup') {
    return (
      <div>
        <div className="page-head">
          <div>
            <div className="page-eyebrow">PHÒNG THI MÔ PHỎNG · TỈ LỆ CHUẨN 60 / 40</div>
            <h1 className="page-title">Thi thử Programming 1 (6.0đ Trắc nghiệm + 4.0đ Tự luận)</h1>
            <p className="page-desc">
              Hệ thống tự sinh đề phân tầng đều khắp các chương bạn chọn, bấm giờ đếm ngược, tự chấm ngay 60% Trắc nghiệm (kèm đẩy câu sai vào Tủ câu sai) và mở biểu điểm chi tiết cho 40% Tự luận.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 14, marginBottom: 22 }}>
          {PRESETS.map((p) => {
            const active = p.id === presetId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className="card"
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  background: active ? 'var(--accent-soft)' : 'var(--surface)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`pill ${active ? 'pill-amber' : ''}`}>{p.durationMin} PHÚT</span>
                  <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {p.mcqCount} TN + {p.essayCount} TL
                  </span>
                </div>
                <h3 style={{ fontSize: 20, marginTop: 12 }}>{p.name}</h3>
                <p style={{ margin: '8px 0 0', fontSize: 13.5, color: 'var(--ink-muted)' }}>{p.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="card" style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3 style={{ fontSize: 19 }}>Phạm vi chương sinh đề ({selectedChapters.length}/12 chương)</h3>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Mặc định chọn trọn bộ 12 chương đúng phạm vi thi ngày mai.</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn"
                style={{ padding: '6px 10px', fontSize: 12 }}
                onClick={() => setSelectedChapters(CHAPTERS.map((c) => c.id))}
              >
                Chọn cả 12 chương
              </button>
              <button
                type="button"
                className="btn"
                style={{ padding: '6px 10px', fontSize: 12 }}
                onClick={() => setSelectedChapters([6, 7, 8, 9, 10, 11, 12])}
              >
                Chỉ nửa sau (Ch 6–12)
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 210px), 1fr))', gap: 8 }}>
            {CHAPTERS.map((ch) => {
              const on = selectedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => toggleChapter(ch.id)}
                  className="chip"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderColor: on ? 'var(--accent)' : 'var(--border)',
                    background: on ? 'var(--accent-soft)' : 'var(--surface-2)',
                    color: on ? 'var(--ink)' : 'var(--ink-dim)'
                  }}
                >
                  {on ? <CheckSquare size={15} color="var(--accent)" /> : <Square size={15} />}
                  <span style={{ fontSize: 12.5, lineHeight: 1.3 }}>
                    <strong>Ch {ch.id}:</strong> {ch.titleVi}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button type="button" className="btn btn-primary" style={{ padding: '13px 24px', fontSize: 15 }} onClick={startExam}>
          <Play size={17} /> Bắt đầu làm đề {preset.name} ({preset.mcqCount} TN + {preset.essayCount} TL)
        </button>
      </div>
    );
  }

  // ==================== RUNNING PHASE ====================
  if (phase === 'running') {
    const curMcq = mcqs[mcqIdx];
    const curEssay = essays[essayIdx];
    const answeredMcqCount = Object.keys(mcqAnswers).length;
    const lowTime = secondsLeft < 300;

    return (
      <div>
        {/* Exam Sticky HUD */}
        <div
          className="card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
            borderColor: lowTime ? 'var(--bad)' : 'var(--accent)'
          }}
        >
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn ${part === 'mcq' ? 'btn-primary' : ''}`}
              onClick={() => setPart('mcq')}
            >
              Phần I: Trắc nghiệm — 60% ({answeredMcqCount}/{mcqs.length})
            </button>
            <button
              type="button"
              className={`btn ${part === 'essay' ? 'btn-primary' : ''}`}
              onClick={() => setPart('essay')}
            >
              Phần II: Tự luận — 40% ({essays.length} bài)
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 17,
                fontWeight: 700,
                color: lowTime ? 'var(--bad)' : 'var(--accent)'
              }}
            >
              <Timer size={18} />
              {formatTimer(secondsLeft)}
            </div>
            <button
              type="button"
              className="btn btn-ok"
              onClick={() => {
                if (
                  window.confirm(
                    `Nộp bài ngay? Bạn đã trả lời ${answeredMcqCount}/${mcqs.length} câu Trắc nghiệm và ${essays.length} câu Tự luận.`
                  )
                ) {
                  finalizeExam();
                }
              }}
            >
              <Send size={15} /> Nộp bài &amp; Chấm điểm
            </button>
          </div>
        </div>

        <div className="exam-grid">
          {/* Left: Question Area */}
          <div>
            {part === 'mcq' && curMcq && (
              <div className="card-elevated">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className="pill pill-amber">TRẮC NGHIỆM {mcqIdx + 1} / {mcqs.length}</span>
                    <span className="pill">Chương {curMcq.chapter}</span>
                    <span className="pill">{(6 / mcqs.length).toFixed(2)} đ</span>
                  </div>
                  <button
                    type="button"
                    className={`btn ${flaggedMcqs.includes(curMcq.id) ? 'btn-primary' : ''}`}
                    style={{ padding: '6px 10px', fontSize: 12 }}
                    onClick={() =>
                      setFlaggedMcqs((prev) =>
                        prev.includes(curMcq.id) ? prev.filter((x) => x !== curMcq.id) : [...prev, curMcq.id]
                      )
                    }
                  >
                    <Flag size={13} />
                    {flaggedMcqs.includes(curMcq.id) ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
                  </button>
                </div>

                <div style={{ fontSize: 16.5, fontWeight: 600, lineHeight: 1.55 }}>{curMcq.question}</div>
                {curMcq.code && <JavaCodeBlock code={curMcq.code} title="Code đề bài" />}

                <div className="option-list">
                  {curMcq.options.map((opt, idx) => {
                    const selected = mcqAnswers[curMcq.id] === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`option-btn ${selected ? 'selected' : ''}`}
                        onClick={() => setMcqAnswers((prev) => ({ ...prev, [curMcq.id]: idx }))}
                      >
                        <span className="option-key">{LETTERS[idx]}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                  <button
                    type="button"
                    className="btn"
                    disabled={mcqIdx <= 0}
                    onClick={() => setMcqIdx((i) => i - 1)}
                  >
                    Câu trước
                  </button>
                  {mcqIdx < mcqs.length - 1 ? (
                    <button type="button" className="btn btn-primary" onClick={() => setMcqIdx((i) => i + 1)}>
                      Câu tiếp theo
                    </button>
                  ) : (
                    <button type="button" className="btn btn-primary" onClick={() => setPart('essay')}>
                      Sang Phần II: Tự luận (40%) →
                    </button>
                  )}
                </div>
              </div>
            )}

            {part === 'essay' && curEssay && (
              <div className="card-elevated">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className="pill pill-cyan">TỰ LUẬN {essayIdx + 1} / {essays.length}</span>
                    <span className="pill">Chương {curEssay.chapter}</span>
                    <span className="pill pill-amber">{essayWeightEach.toFixed(2)} đ</span>
                  </div>
                </div>

                <h2 style={{ fontSize: 22, marginBottom: 10 }}>{curEssay.title}</h2>
                <div style={{ whiteSpace: 'pre-line', fontSize: 14.5, marginBottom: 14 }}>{curEssay.prompt}</div>

                <textarea
                  className="code-editor"
                  style={{ minHeight: 260 }}
                  value={essayAnswers[curEssay.id] || ''}
                  onChange={(e) => setEssayAnswers((prev) => ({ ...prev, [curEssay.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      e.preventDefault();
                      const t = e.currentTarget;
                      const s = t.selectionStart;
                      const end = t.selectionEnd;
                      const val = essayAnswers[curEssay.id] || '';
                      const nextVal = val.substring(0, s) + '    ' + val.substring(end);
                      setEssayAnswers((prev) => ({ ...prev, [curEssay.id]: nextVal }));
                      requestAnimationFrame(() => {
                        t.selectionStart = t.selectionEnd = s + 4;
                      });
                    }
                  }}
                  placeholder="Viết code Java, bảng vết hoặc câu trả lời của bạn..."
                  spellCheck={false}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button
                    type="button"
                    className="btn"
                    disabled={essayIdx <= 0}
                    onClick={() => setEssayIdx((i) => i - 1)}
                  >
                    Bài Tự luận trước
                  </button>
                  {essayIdx < essays.length - 1 ? (
                    <button type="button" className="btn btn-primary" onClick={() => setEssayIdx((i) => i + 1)}>
                      Bài Tự luận tiếp
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ok"
                      onClick={() => {
                        if (window.confirm('Hoàn tất bài thi và chấm điểm 60/40?')) finalizeExam();
                      }}
                    >
                      <Send size={15} /> Nộp bài ngay
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Question Navigator Palette */}
          <aside className="card" style={{ position: 'sticky', top: 20 }}>
            <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--accent)', fontWeight: 700, marginBottom: 8 }}>
              PHẦN I · TRẮC NGHIỆM (6.0đ)
            </div>
            <div className="palette-grid">
              {mcqs.map((q, i) => {
                const answered = mcqAnswers[q.id] !== undefined;
                const flagged = flaggedMcqs.includes(q.id);
                const isCur = part === 'mcq' && mcqIdx === i;
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`pal-btn ${answered ? 'answered' : ''} ${flagged ? 'flagged' : ''} ${isCur ? 'current' : ''}`}
                    onClick={() => {
                      setPart('mcq');
                      setMcqIdx(i);
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--cyan)', fontWeight: 700, margin: '16px 0 8px' }}>
              PHẦN II · TỰ LUẬN (4.0đ)
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              {essays.map((e, i) => {
                const isCur = part === 'essay' && essayIdx === i;
                const touched = (essayAnswers[e.id] || '').trim().length > (e.starterCode || '').trim().length;
                return (
                  <button
                    key={e.id}
                    type="button"
                    className={`chip ${isCur ? 'active' : ''}`}
                    style={{
                      textAlign: 'left',
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderColor: !isCur && touched ? 'var(--cyan)' : undefined
                    }}
                    onClick={() => {
                      setPart('essay');
                      setEssayIdx(i);
                    }}
                  >
                    <span>Bài TL {i + 1} (Ch {e.chapter})</span>
                    <span className="font-mono">{essayWeightEach.toFixed(1)}đ</span>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 14, fontSize: 11.5, color: 'var(--ink-dim)' }}>
              Chấm cam góc phải = câu đánh dấu xem lại.
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ==================== REVIEW & GRADING PHASE ====================
  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">KẾT QUẢ BÀI THI THỬ · THANG ĐIỂM 60/40 HANU</div>
          <h1 className="page-title">Tổng điểm: {totalScore10.toFixed(2)} / 10.0 — Hạng {gradeInfo.letter}</h1>
          <p className="page-desc">{gradeInfo.label}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${savedRecord ? 'btn-ok' : 'btn-primary'}`}
            disabled={savedRecord}
            onClick={handleSaveScoreToHistory}
          >
            <Award size={15} />
            {savedRecord ? 'Đã lưu điểm vào Lịch sử' : 'Lưu kết quả vào Lịch sử'}
          </button>
          <button type="button" className="btn" onClick={() => setPhase('setup')}>
            <RotateCcw size={15} /> Thi đề mới
          </button>
        </div>
      </div>

      {/* Score Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 12, marginBottom: 22 }}>
        <div className="stat-tile" style={{ borderColor: 'var(--accent)' }}>
          <div className="stat-label">Phần I: Trắc nghiệm (60%)</div>
          <div className="stat-value" style={{ color: 'var(--accent)' }}>
            {mcqScore6.toFixed(2)} <span style={{ fontSize: 14, color: 'var(--ink-muted)' }}>/ 6.00đ</span>
          </div>
          <div className="stat-sub">Đúng {mcqCorrectCount}/{mcqs.length} câu (tự động chấm)</div>
        </div>

        <div className="stat-tile" style={{ borderColor: 'var(--cyan)' }}>
          <div className="stat-label">Phần II: Tự luận (40%)</div>
          <div className="stat-value" style={{ color: 'var(--cyan)' }}>
            {essayScore4.toFixed(2)} <span style={{ fontSize: 14, color: 'var(--ink-muted)' }}>/ 4.00đ</span>
          </div>
          <div className="stat-sub">Tick thang điểm bên dưới để cập nhật!</div>
        </div>

        <div className="stat-tile" style={{ borderColor: gradeInfo.color }}>
          <div className="stat-label">Tổng kết HANU (L2 Slide 27)</div>
          <div className="stat-value" style={{ color: gradeInfo.color }}>
            {totalScore10.toFixed(2)} ({gradeInfo.letter})
          </div>
          <div className="stat-sub">Thời gian làm: {formatTimer(elapsedSec)}</div>
        </div>

        <div className="stat-tile">
          <div className="stat-label">Chương cần đọc lại ngay</div>
          <div className="stat-value" style={{ fontSize: 20, marginTop: 10 }}>
            {weakChapters.length > 0 ? weakChapters.map((c) => `Ch ${c}`).join(', ') : 'Không có!'}
          </div>
          <div className="stat-sub">Các câu sai đã tự động đưa vào Tủ câu sai</div>
        </div>
      </div>

      {/* PART II FIRST: Interactive Rubric Grading so total updates live */}
      <div className="card-elevated" style={{ marginBottom: 22, borderColor: 'var(--cyan)' }}>
        <h2 style={{ fontSize: 23, marginBottom: 6 }}>Bước 1: Chấm Phần II — Tự luận (4.0 điểm)</h2>
        <p style={{ margin: '0 0 16px', fontSize: 14, color: 'var(--ink-muted)' }}>
          Đối chiếu bài viết của bạn với lời giải chuẩn và tick các tiêu chí đạt được — điểm Tự luận và Tổng điểm / 10 ở trên sẽ tự động cập nhật ngay lập tức. Sau khi chấm xong hãy bấm <strong>"Lưu kết quả vào Lịch sử"</strong>.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20 }}>
          {essays.map((e, i) => {
            const checks = rubricChecks[e.id] || [];
            const ratio =
              e.maxPoints > 0
                ? e.rubric.filter((r) => checks.includes(r.id)).reduce((s, r) => s + r.points, 0) / e.maxPoints
                : 0;
            const earnedScaled = ratio * essayWeightEach;

            return (
              <div key={e.id} className="card" style={{ background: 'var(--surface-2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className="pill pill-cyan">TỰ LUẬN {i + 1}</span>
                    <span className="pill">Chương {e.chapter}</span>
                  </div>
                  <span className="pill pill-ok">
                    {earnedScaled.toFixed(2)} / {essayWeightEach.toFixed(2)} đ
                  </span>
                </div>

                <h3 style={{ fontSize: 19, marginTop: 10 }}>{e.title}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: 14, marginTop: 10 }}>
                  <div>
                    <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 4 }}>
                      BÀI BẠN ĐÃ VIẾT
                    </div>
                    <JavaCodeBlock code={essayAnswers[e.id] || '// (Chưa viết bài)'} title="Bài làm của bạn" />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--ok)', marginBottom: 4 }}>
                      ĐÁP ÁN CHUẨN
                    </div>
                    {e.solutionCode && <JavaCodeBlock code={e.solutionCode} title="Lời giải tham khảo" />}
                    {e.solutionTable && <DataTable table={e.solutionTable} />}
                  </div>
                </div>

                {e.solutionNotes.length > 0 && (
                  <ul style={{ margin: '10px 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--ink-muted)' }}>
                    {e.solutionNotes.map((n, ni) => (
                      <li key={ni}>{n}</li>
                    ))}
                  </ul>
                )}

                <div style={{ display: 'grid', gap: 7, marginTop: 12 }}>
                  {e.rubric.map((crit) => {
                    const checked = checks.includes(crit.id);
                    const scaledPts = (crit.points / e.maxPoints) * essayWeightEach;
                    return (
                      <button
                        key={crit.id}
                        type="button"
                        className={`rubric-item ${checked ? 'checked' : ''}`}
                        style={{ background: checked ? 'var(--ok-soft)' : 'var(--surface)' }}
                        onClick={() => {
                          const next = checked
                            ? checks.filter((id) => id !== crit.id)
                            : [...checks, crit.id];
                          setRubricChecks((prev) => ({ ...prev, [e.id]: next }));
                          setSavedRecord(false);
                        }}
                      >
                        <span style={{ display: 'flex', gap: 9, textAlign: 'left', fontSize: 13.5 }}>
                          {checked ? (
                            <CheckSquare size={17} color="var(--ok)" style={{ flexShrink: 0, marginTop: 1 }} />
                          ) : (
                            <Square size={17} color="var(--ink-dim)" style={{ flexShrink: 0, marginTop: 1 }} />
                          )}
                          <span>{crit.label}</span>
                        </span>
                        <span className="pill pill-amber">+{scaledPts.toFixed(2)}đ</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PART I REVIEW: MCQ Breakdown */}
      <div className="card-elevated">
        <h2 style={{ fontSize: 23, marginBottom: 14 }}>
          Bước 2: Xem lại Phần I — Trắc nghiệm ({mcqCorrectCount}/{mcqs.length} đúng)
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14 }}>
          {mcqs.map((q, idx) => {
            const pick = mcqAnswers[q.id];
            const ok = pick === q.correctIndex;
            return (
              <div
                key={q.id}
                className="card"
                style={{
                  borderColor: ok ? 'var(--ok)' : 'var(--bad)',
                  background: ok ? 'var(--surface)' : 'var(--bad-soft)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span className={`pill ${ok ? 'pill-ok' : 'pill-bad'}`}>
                      {ok ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                      Câu {idx + 1} · {ok ? 'Đúng' : pick === undefined ? 'Bỏ trống' : 'Sai'}
                    </span>
                    <span className="pill">Chương {q.chapter}</span>
                    <span className="pill">{q.source}</span>
                  </div>
                  {q.difficulty === 'trap' && (
                    <span className="pill pill-bad">
                      <AlertTriangle size={11} /> Bẫy
                    </span>
                  )}
                </div>

                <div style={{ fontWeight: 600, fontSize: 15 }}>{q.question}</div>
                {q.code && <JavaCodeBlock code={q.code} title="Code đề bài" />}

                <div style={{ marginTop: 8, fontSize: 14, display: 'grid', gap: 4 }}>
                  {pick !== undefined && !ok && (
                    <div style={{ color: 'var(--bad)' }}>
                      ✗ Bạn chọn: <strong>{LETTERS[pick]}.</strong> {q.options[pick]}
                    </div>
                  )}
                  <div style={{ color: 'var(--ok)' }}>
                    ✓ Đáp án đúng: <strong>{LETTERS[q.correctIndex]}.</strong> {q.options[q.correctIndex]}
                  </div>
                  <div style={{ color: 'var(--ink-muted)', marginTop: 4 }}>
                    <strong>Giải thích:</strong> {q.explanation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
