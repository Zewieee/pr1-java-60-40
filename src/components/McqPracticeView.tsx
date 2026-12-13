import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Shuffle,
  XCircle
} from 'lucide-react';
import { CHAPTERS, MCQS, MCQS_PAST_EXAM } from '../data';
import { Difficulty, McqQuestion, StudyProgress } from '../types';
import { JavaCodeBlock } from './JavaCodeBlock';

interface McqPracticeViewProps {
  initialChapterFilter: number | 'all' | 'wrong' | 'past';
  progress: StudyProgress;
  onRecordAnswer: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const McqPracticeView: React.FC<McqPracticeViewProps> = ({
  initialChapterFilter,
  progress,
  onRecordAnswer
}) => {
  const [chapterFilter, setChapterFilter] = useState<number | 'all' | 'wrong' | 'past'>(initialChapterFilter);
  const [diffFilter, setDiffFilter] = useState<Difficulty | 'all'>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [sessionPicks, setSessionPicks] = useState<Record<string, number>>({});

  useEffect(() => {
    setChapterFilter(initialChapterFilter);
    setCursor(0);
  }, [initialChapterFilter]);

  const filteredQuestions: McqQuestion[] = useMemo(() => {
    let list = MCQS.filter((q) => {
      if (chapterFilter === 'wrong') return progress.wrongMcqIds.includes(q.id);
      if (chapterFilter === 'past') return !!q.isPastExam;
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (diffFilter !== 'all' && q.difficulty !== diffFilter) return false;
      return true;
    });
    if (shuffleSeed > 0) {
      list = [...list];
      let s = shuffleSeed * 9301 + 49297;
      for (let i = list.length - 1; i > 0; i--) {
        s = (s * 9301 + 49297) % 233280;
        const j = s % (i + 1);
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [chapterFilter, diffFilter, shuffleSeed, progress.wrongMcqIds]);

  const safeCursor = Math.min(cursor, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeCursor];
  const picked = currentQ ? sessionPicks[currentQ.id] : undefined;
  const isAnswered = picked !== undefined;

  const handlePick = (idx: number) => {
    if (!currentQ || isAnswered) return;
    setSessionPicks((prev) => ({ ...prev, [currentQ.id]: idx }));
    onRecordAnswer(currentQ.id, idx, idx === currentQ.correctIndex);
  };

  // Keyboard shortcuts: 1-4 / A-D to answer, Left/Right arrows to navigate
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!currentQ) return;
      const k = e.key.toLowerCase();
      if (!isAnswered) {
        if (k === '1' || k === 'a') handlePick(0);
        else if (k === '2' || k === 'b') handlePick(1);
        else if (k === '3' || k === 'c') handlePick(2);
        else if (k === '4' || k === 'd') handlePick(3);
      }
      if (e.key === 'ArrowRight' || (e.key === 'Enter' && isAnswered)) {
        setCursor((c) => Math.min(filteredQuestions.length - 1, c + 1));
      } else if (e.key === 'ArrowLeft') {
        setCursor((c) => Math.max(0, c - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const sessionCorrect = filteredQuestions.filter(
    (q) => sessionPicks[q.id] !== undefined && sessionPicks[q.id] === q.correctIndex
  ).length;
  const sessionAnswered = filteredQuestions.filter((q) => sessionPicks[q.id] !== undefined).length;

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">PART I · 60% EXAM WEIGHT (ENGLISH QUESTIONS + VI EXPLANATION)</div>
          <h1 className="page-title">Ngân hàng {MCQS.length} câu Trắc nghiệm tiếng Anh (12 chương + Đề thật)</h1>
          <p className="page-desc">
            Câu hỏi và đáp án viết bằng <strong>tiếng Anh chuẩn đề thi HANU</strong>, kèm giải thích tiếng Việt và <strong>Mẹo nhớ nhanh</strong> ngay sau khi chọn. Phím tắt: <span className="font-mono">A–D</span> / <span className="font-mono">1–4</span> và <span className="font-mono">← / →</span>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCursor(0);
            }}
          >
            <Shuffle size={15} /> Trộn câu hỏi
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSessionPicks({});
              setCursor(0);
            }}
          >
            <RotateCcw size={15} /> Làm lại lượt này
          </button>
        </div>
      </div>

      {/* Chapter Filter Chips */}
      <div className="filter-bar">
        <button
          type="button"
          className={`chip ${chapterFilter === 'all' ? 'active' : ''}`}
          onClick={() => {
            setChapterFilter('all');
            setCursor(0);
          }}
        >
          Tất cả ({MCQS.length})
        </button>
        <button
          type="button"
          className={`chip ${chapterFilter === 'past' ? 'active' : ''}`}
          style={chapterFilter !== 'past' ? { borderColor: 'var(--cyan)', color: 'var(--cyan)' } : undefined}
          onClick={() => {
            setChapterFilter('past');
            setCursor(0);
          }}
        >
          ★ Đề thật HANU ({MCQS_PAST_EXAM.length})
        </button>
        <button
          type="button"
          className={`chip ${chapterFilter === 'wrong' ? 'active' : ''}`}
          style={chapterFilter !== 'wrong' && progress.wrongMcqIds.length > 0 ? { borderColor: 'var(--bad)', color: 'var(--bad)' } : undefined}
          onClick={() => {
            setChapterFilter('wrong');
            setCursor(0);
          }}
        >
          Tủ câu sai ({progress.wrongMcqIds.length})
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className={`chip ${chapterFilter === ch.id ? 'active' : ''}`}
            onClick={() => {
              setChapterFilter(ch.id);
              setCursor(0);
            }}
          >
            Ch {ch.id}
          </button>
        ))}
      </div>

      {/* Difficulty Filter + Session Score */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          marginBottom: 18
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(
            [
              ['all', 'Mọi mức độ'],
              ['basic', 'Cơ bản'],
              ['medium', 'Vận dụng'],
              ['trap', 'Bẫy đề thi']
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={`chip ${diffFilter === val ? 'active' : ''}`}
              onClick={() => {
                setDiffFilter(val);
                setCursor(0);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="font-mono" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
          Phiên này: <strong style={{ color: 'var(--ok)' }}>{sessionCorrect}</strong>/{sessionAnswered} đúng · Đang xem{' '}
          <strong>{filteredQuestions.length > 0 ? safeCursor + 1 : 0}</strong>/{filteredQuestions.length}
        </div>
      </div>

      {!currentQ ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <CheckCircle2 size={36} color="var(--ok)" />
          <h2 style={{ fontSize: 22, marginTop: 12 }}>
            {chapterFilter === 'wrong'
              ? 'Tuyệt vời — Tủ câu sai đang trống!'
              : 'Không có câu hỏi nào khớp bộ lọc hiện tại.'}
          </h2>
          <p style={{ color: 'var(--ink-muted)' }}>
            Chuyển bộ lọc sang "Tất cả (120)" để tiếp tục luyện tập.
          </p>
        </div>
      ) : (
        <div className="card-elevated">
          {/* Question Header */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 14 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="pill pill-amber">CÂU {safeCursor + 1} / {filteredQuestions.length}</span>
              <span className="pill">Chương {currentQ.chapter}</span>
              <span className="pill">{currentQ.source}</span>
              {currentQ.isPastExam && (
                <span className="pill pill-cyan">
                  <Award size={11} /> PAST EXAM
                </span>
              )}
              {currentQ.difficulty === 'trap' && (
                <span className="pill pill-bad">
                  <AlertTriangle size={11} /> BẪY ĐỀ THI
                </span>
              )}
              {currentQ.difficulty === 'medium' && <span className="pill pill-cyan">Vận dụng</span>}
            </div>
            {progress.mcqHistory[currentQ.id] && (
              <span className={`pill ${progress.mcqHistory[currentQ.id].correct ? 'pill-ok' : 'pill-bad'}`}>
                Lịch sử: {progress.mcqHistory[currentQ.id].correct ? 'Đã làm đúng' : 'Từng làm sai'}
              </span>
            )}
          </div>

          {/* Question Body */}
          <div style={{ fontSize: 16.5, fontWeight: 600, lineHeight: 1.55 }}>{currentQ.question}</div>
          {currentQ.code && <JavaCodeBlock code={currentQ.code} title="Đoạn mã đề bài" />}

          {/* Options */}
          <div className="option-list">
            {currentQ.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (isAnswered) {
                if (idx === currentQ.correctIndex) cls += ' correct';
                else if (idx === picked) cls += ' wrong';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={isAnswered}
                  onClick={() => handlePick(idx)}
                >
                  <span className="option-key">{OPTION_LETTERS[idx]}</span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {isAnswered && idx === currentQ.correctIndex && (
                    <CheckCircle2 size={18} color="var(--ok)" style={{ flexShrink: 0 }} />
                  )}
                  {isAnswered && idx === picked && idx !== currentQ.correctIndex && (
                    <XCircle size={18} color="var(--bad)" style={{ flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {isAnswered && (
            <div
              style={{
                marginTop: 18,
                padding: '14px 16px',
                borderRadius: 10,
                background: picked === currentQ.correctIndex ? 'var(--ok-soft)' : 'var(--bad-soft)',
                border: `1px solid ${picked === currentQ.correctIndex ? 'var(--ok)' : 'var(--bad)'}`
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4 }}>
                {picked === currentQ.correctIndex
                  ? '✓ Chính xác!'
                  : `✗ Chưa đúng — Đáp án đúng là ${OPTION_LETTERS[currentQ.correctIndex]} (đã thêm vào Tủ câu sai)`}
              </div>
              <div style={{ fontSize: 14, color: 'var(--ink)' }}>{currentQ.explanation}</div>
              {currentQ.memoryTip && (
                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 9,
                    borderTop: '1px dashed var(--border-strong)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 7,
                    fontSize: 13.5
                  }}
                >
                  <Lightbulb size={15} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong style={{ color: 'var(--accent)' }}>Mẹo nhớ: </strong>
                    {currentQ.memoryTip}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Navigation Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, gap: 12 }}>
            <button
              type="button"
              className="btn"
              disabled={safeCursor <= 0}
              onClick={() => setCursor((c) => Math.max(0, c - 1))}
            >
              <ChevronLeft size={16} /> Câu trước
            </button>
            <div className="mcq-quick-pager" style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'center' }}>
              {filteredQuestions.slice(Math.max(0, safeCursor - 4), safeCursor + 5).map((q) => {
                const idx = filteredQuestions.findIndex((x) => x.id === q.id);
                const p = sessionPicks[q.id];
                const st =
                  p === undefined ? '' : p === q.correctIndex ? 'var(--ok)' : 'var(--bad)';
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCursor(idx)}
                    className="font-mono"
                    style={{
                      width: 30,
                      height: 28,
                      borderRadius: 6,
                      border: `1px solid ${idx === safeCursor ? 'var(--accent)' : st || 'var(--border)'}`,
                      background: idx === safeCursor ? 'var(--accent-soft)' : 'var(--surface-2)',
                      color: st || 'var(--ink)',
                      fontSize: 12,
                      cursor: 'pointer'
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={safeCursor >= filteredQuestions.length - 1}
              onClick={() => setCursor((c) => Math.min(filteredQuestions.length - 1, c + 1))}
            >
              Câu tiếp <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
