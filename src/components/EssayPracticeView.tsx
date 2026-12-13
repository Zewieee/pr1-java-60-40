import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  Square
} from 'lucide-react';
import { CHAPTERS, ESSAYS } from '../data';
import { EssayType, StudyProgress } from '../types';
import { DataTable } from './DataTable';
import { JavaCodeBlock } from './JavaCodeBlock';

interface EssayPracticeViewProps {
  initialChapterFilter: number | 'all';
  progress: StudyProgress;
  onSaveDraft: (essayId: string, text: string) => void;
  onUpdateRubric: (essayId: string, checkedIds: string[], earned: number, max: number) => void;
}

const TYPE_LABEL: Record<EssayType, string> = {
  code: 'Viết code Java',
  trace: 'Bảng vết (Trace)',
  debug: 'Tìm & Sửa lỗi',
  theory: 'Lý thuyết ngắn'
};

export const EssayPracticeView: React.FC<EssayPracticeViewProps> = ({
  initialChapterFilter,
  progress,
  onSaveDraft,
  onUpdateRubric
}) => {
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapterFilter);
  const [typeFilter, setTypeFilter] = useState<EssayType | 'all'>('all');
  const [cursor, setCursor] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setChapterFilter(initialChapterFilter);
    setCursor(0);
    setShowHint(false);
    setShowSolution(false);
  }, [initialChapterFilter]);

  const filtered = useMemo(() => {
    return ESSAYS.filter((e) => {
      if (chapterFilter !== 'all' && e.chapter !== chapterFilter) return false;
      if (typeFilter !== 'all' && e.type !== typeFilter) return false;
      return true;
    });
  }, [chapterFilter, typeFilter]);

  const safeCursor = Math.min(cursor, Math.max(0, filtered.length - 1));
  const current = filtered[safeCursor];

  const draft = current
    ? progress.essayDrafts[current.id] ?? current.starterCode ?? ''
    : '';

  const checkedIds = current ? progress.essayScores[current.id]?.checkedIds ?? [] : [];
  const currentEarned = current
    ? current.rubric
        .filter((r) => checkedIds.includes(r.id))
        .reduce((sum, r) => sum + r.points, 0)
    : 0;

  const handleToggleCriterion = (critId: string) => {
    if (!current) return;
    const next = checkedIds.includes(critId)
      ? checkedIds.filter((id) => id !== critId)
      : [...checkedIds, critId];
    const earned = Number(
      current.rubric
        .filter((r) => next.includes(r.id))
        .reduce((sum, r) => sum + r.points, 0)
        .toFixed(2)
    );
    onUpdateRubric(current.id, next, earned, current.maxPoints);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab' && current) {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextVal = draft.substring(0, start) + '    ' + draft.substring(end);
      onSaveDraft(current.id, nextVal);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">PART II · 40% EXAM WEIGHT (ALL 54 TUTORIALS + 8 TRACE / DEBUG / THEORY)</div>
          <h1 className="page-title">Luyện Tự luận, Bảng vết &amp; Full 12 Tutorial ({ESSAYS.length} bài)</h1>
          <p className="page-desc">
            Toàn bộ <strong>54 bài tập trong 12 file Tutorial của thầy</strong> cộng thêm <strong>8 bài Bảng vết (Trace), Sửa lỗi &amp; Lý thuyết từ Lecture</strong>. Tự gõ lời giải tiếng Anh/Java rồi đối chiếu đáp án và tick thang điểm 40%.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <button
          type="button"
          className={`chip ${chapterFilter === 'all' ? 'active' : ''}`}
          onClick={() => {
            setChapterFilter('all');
            setCursor(0);
            setShowHint(false);
            setShowSolution(false);
          }}
        >
          Tất cả ({ESSAYS.length})
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className={`chip ${chapterFilter === ch.id ? 'active' : ''}`}
            onClick={() => {
              setChapterFilter(ch.id);
              setCursor(0);
              setShowHint(false);
              setShowSolution(false);
            }}
          >
            Ch {ch.id}
          </button>
        ))}
      </div>

      <div className="filter-bar">
        {(
          [
            ['all', 'Mọi dạng bài'],
            ['code', 'Viết code Java'],
            ['trace', 'Bảng vết (Trace)'],
            ['debug', 'Tìm & Sửa lỗi'],
            ['theory', 'Lý thuyết ngắn']
          ] as const
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            className={`chip ${typeFilter === val ? 'active' : ''}`}
            onClick={() => {
              setTypeFilter(val);
              setCursor(0);
              setShowHint(false);
              setShowSolution(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Quick problem selector within current filter */}
      {filtered.length > 1 && (
        <div className="filter-bar" style={{ marginTop: -6 }}>
          {filtered.map((item, idx) => {
            const scored = !!progress.essayScores[item.id];
            const active = idx === safeCursor;
            return (
              <button
                key={item.id}
                type="button"
                className={`chip ${active ? 'active' : ''}`}
                style={
                  !active && scored
                    ? { borderColor: 'var(--ok)', color: 'var(--ok)' }
                    : undefined
                }
                onClick={() => {
                  setCursor(idx);
                  setShowHint(false);
                  setShowSolution(false);
                }}
              >
                {idx + 1}. {item.title.replace(/^\[Tut \d+\]\s*/, '').slice(0, 26)}
                {item.title.replace(/^\[Tut \d+\]\s*/, '').length > 26 ? '…' : ''}
              </button>
            );
          })}
        </div>
      )}

      {!current ? (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          Không có bài tự luận nào khớp bộ lọc.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Question Card */}
          <div className="card-elevated">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="pill pill-cyan">BÀI {safeCursor + 1} / {filtered.length}</span>
                <span className="pill pill-amber">Chương {current.chapter}</span>
                <span className="pill">{TYPE_LABEL[current.type]}</span>
                <span className="pill">{current.source}</span>
              </div>
              <span className={`pill ${currentEarned >= current.maxPoints * 0.8 ? 'pill-ok' : 'pill-amber'}`}>
                Tự chấm: {currentEarned.toFixed(2)} / {current.maxPoints.toFixed(2)} đ
              </span>
            </div>

            <h2 style={{ fontSize: 23, marginBottom: 10 }}>{current.title}</h2>
            <div style={{ whiteSpace: 'pre-line', color: 'var(--ink)', fontSize: 14.5 }}>
              {current.prompt}
            </div>

            {/* Editor */}
            <div style={{ marginTop: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                  BÀI LÀM CỦA BẠN (tự động lưu nháp · Tab = 4 spaces)
                </span>
                {current.starterCode && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ padding: '4px 8px', fontSize: 12 }}
                    onClick={() => onSaveDraft(current.id, current.starterCode || '')}
                  >
                    <RotateCcw size={13} /> Khôi phục khung mẫu
                  </button>
                )}
              </div>
              <textarea
                className="code-editor"
                value={draft}
                onChange={(e) => onSaveDraft(current.id, e.target.value)}
                onKeyDown={handleEditorKeyDown}
                placeholder="Gõ mã Java, kẻ bảng vết hoặc câu trả lời của bạn vào đây..."
                spellCheck={false}
              />
            </div>

            {/* Action Controls */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
              <button
                type="button"
                className="btn"
                onClick={() => setShowHint((h) => !h)}
              >
                <HelpCircle size={15} />
                {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý hướng làm'}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowSolution((s) => !s)}
              >
                {showSolution ? <EyeOff size={15} /> : <Eye size={15} />}
                {showSolution ? 'Ẩn đáp án & thang điểm' : 'Mở đáp án chuẩn & Tự chấm điểm'}
              </button>
            </div>

            {showHint && (
              <div
                style={{
                  marginTop: 14,
                  padding: '12px 15px',
                  borderRadius: 9,
                  background: 'var(--cyan-soft)',
                  border: '1px solid var(--cyan)',
                  fontSize: 14
                }}
              >
                <strong>Gợi ý:</strong> {current.hint}
              </div>
            )}
          </div>

          {/* Solution & Interactive Rubric */}
          {showSolution && (
            <div className="card-elevated" style={{ borderColor: 'var(--ok)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ fontSize: 21 }}>Đáp án tham khảo &amp; Thang điểm chấm</h3>
                <span className="pill pill-ok">
                  Đạt {currentEarned.toFixed(2)} / {current.maxPoints.toFixed(2)} đ
                </span>
              </div>

              {current.solutionTable && <DataTable table={current.solutionTable} />}
              {current.solutionCode && (
                <JavaCodeBlock code={current.solutionCode} title="Lời giải chuẩn Java" />
              )}

              {current.solutionNotes.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div className="font-mono" style={{ fontSize: 12, color: 'var(--accent)', marginBottom: 6 }}>
                    ĐIỂM CẦN LƯU Ý KHI CHẤM BÀI
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 5, fontSize: 14 }}>
                    {current.solutionNotes.map((note, ni) => (
                      <li key={ni}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ marginTop: 18 }}>
                <div className="font-mono" style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>
                  TICK CÁC TIÊU CHÍ BẠN LÀM ĐÚNG (tự cộng vào tiến độ 40% Tự luận)
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {current.rubric.map((crit) => {
                    const checked = checkedIds.includes(crit.id);
                    return (
                      <button
                        key={crit.id}
                        type="button"
                        className={`rubric-item ${checked ? 'checked' : ''}`}
                        onClick={() => handleToggleCriterion(crit.id)}
                      >
                        <span style={{ display: 'flex', alignItems: 'flex-start', gap: 10, textAlign: 'left', fontSize: 14 }}>
                          {checked ? (
                            <CheckSquare size={18} color="var(--ok)" style={{ flexShrink: 0, marginTop: 1 }} />
                          ) : (
                            <Square size={18} color="var(--ink-dim)" style={{ flexShrink: 0, marginTop: 1 }} />
                          )}
                          <span>{crit.label}</span>
                        </span>
                        <span className="pill pill-amber" style={{ flexShrink: 0 }}>
                          +{crit.points.toFixed(2)}đ
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Prev / Next */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <button
              type="button"
              className="btn"
              disabled={safeCursor <= 0}
              onClick={() => {
                setCursor((c) => Math.max(0, c - 1));
                setShowHint(false);
                setShowSolution(false);
              }}
            >
              <ChevronLeft size={16} /> Bài trước
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={safeCursor >= filtered.length - 1}
              onClick={() => {
                setCursor((c) => Math.min(filtered.length - 1, c + 1));
                setShowHint(false);
                setShowSolution(false);
              }}
            >
              Bài tiếp <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
