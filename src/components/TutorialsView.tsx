import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search,
  Sparkles
} from 'lucide-react';
import { MEMORY_HACKS, TUTORIALS } from '../data';
import { StudyProgress } from '../types';
import { JavaCodeBlock } from './JavaCodeBlock';

interface TutorialsViewProps {
  progress: StudyProgress;
  onToggleTutorialDone: (id: string) => void;
}

export const TutorialsView: React.FC<TutorialsViewProps> = ({
  progress,
  onToggleTutorialDone
}) => {
  const [subTab, setSubTab] = useState<'tutorials' | 'hacks'>('tutorials');
  const [tutFilter, setTutFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const doneSet = new Set(progress.doneTutorials || []);

  const filteredTutorials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TUTORIALS.filter((t) => {
      if (tutFilter !== 'all' && t.tutorial !== tutFilter) return false;
      if (!q) return true;
      return `${t.title} ${t.deliverable} ${t.promptEn} ${t.memoryTipVi} ${t.solutionCode}`
        .toLowerCase()
        .includes(q);
    });
  }, [tutFilter, query]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">TUTORIAL 1–12 FULL SOLUTIONS · ENGLISH + MẸO NHỚ VI</div>
          <h1 className="page-title">Giải trọn bộ 12 Tutorial ({TUTORIALS.length} bài) &amp; Mẹo nhớ</h1>
          <p className="page-desc">
            Đầy đủ lời giải Java chạy chuẩn cho mọi Activity từ Tutorial 1 đến Tutorial 12 (gồm cả bài Extra &amp; Optional), kèm <strong>Mẹo nhớ nhanh</strong> và sổ tay 15 bẫy đề thi tiếng Anh HANU.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${subTab === 'tutorials' ? 'btn-primary' : ''}`}
            onClick={() => setSubTab('tutorials')}
          >
            Giải 12 Tutorial ({doneSet.size}/{TUTORIALS.length})
          </button>
          <button
            type="button"
            className={`btn ${subTab === 'hacks' ? 'btn-primary' : ''}`}
            onClick={() => setSubTab('hacks')}
          >
            <Sparkles size={15} /> 15 Mẹo nhớ thần tốc
          </button>
        </div>
      </div>

      {subTab === 'hacks' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 14 }}>
          {MEMORY_HACKS.map((h, i) => (
            <div
              key={h.id}
              className="card"
              style={{
                borderLeft: `3px solid ${h.category === 'Past Exam Trap' ? 'var(--bad)' : 'var(--accent)'}`
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span className={`pill ${h.category === 'Past Exam Trap' ? 'pill-bad' : 'pill-amber'}`}>
                  #{String(i + 1).padStart(2, '0')} · {h.category}
                </span>
              </div>
              <h3 style={{ fontSize: 18, marginBottom: 8 }}>{h.title}</h3>
              <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--ink)' }}>{h.rule}</p>
              <div className="trap-box">{h.example}</div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          {/* Tutorial Number Filter */}
          <div className="filter-bar">
            <button
              type="button"
              className={`chip ${tutFilter === 'all' ? 'active' : ''}`}
              onClick={() => setTutFilter('all')}
            >
              Tất cả ({TUTORIALS.length})
            </button>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={`chip ${tutFilter === n ? 'active' : ''}`}
                onClick={() => setTutFilter(n)}
              >
                Tut {n}
              </button>
            ))}
          </div>

          {/* Search + Expand All */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ position: 'relative', flex: '1 1 240px' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--ink-dim)'
                }}
              />
              <input
                className="search-input"
                placeholder="Tìm tên bài hoặc class (vd: BankAccount, Fibonacci, BinarySearch, RedCross)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="btn"
              onClick={() => {
                const allOpen = filteredTutorials.every((t) => openIds[t.id]);
                const next: Record<string, boolean> = { ...openIds };
                filteredTutorials.forEach((t) => {
                  next[t.id] = !allOpen;
                });
                setOpenIds(next);
              }}
            >
              Mở / Đóng tất cả lời giải
            </button>
          </div>

          {/* Tutorial Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 14 }}>
            {filteredTutorials.map((t) => {
              const isOpen = !!openIds[t.id];
              const isDone = doneSet.has(t.id);
              return (
                <div
                  key={t.id}
                  className="card"
                  style={{ borderColor: isDone ? 'var(--ok)' : 'var(--border)' }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="pill pill-amber">TUT {t.tutorial} · {t.activity}</span>
                      <span className="pill pill-cyan">{t.deliverable}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        className={`btn ${isDone ? 'btn-ok' : ''}`}
                        style={{ padding: '5px 10px', fontSize: 12, minHeight: 34 }}
                        onClick={() => onToggleTutorialDone(t.id)}
                      >
                        <CheckCircle2 size={14} /> {isDone ? 'Đã nắm' : 'Đánh dấu'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        style={{ padding: '5px 11px', fontSize: 12, minHeight: 34 }}
                        onClick={() => toggleOpen(t.id)}
                      >
                        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        {isOpen ? 'Ẩn code' : 'Xem lời giải'}
                      </button>
                    </div>
                  </div>

                  <h3 style={{ fontSize: 20, marginTop: 10 }}>{t.title}</h3>
                  <p style={{ margin: '6px 0 10px', fontSize: 14, color: 'var(--ink-muted)' }}>
                    {t.promptEn}
                  </p>

                  {/* Always-visible Memory Tip */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--accent)',
                      fontSize: 13.5
                    }}
                  >
                    <Lightbulb size={16} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ color: 'var(--accent)' }}>Mẹo nhớ: </strong>
                      <span>{t.memoryTipVi}</span>
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{ marginTop: 12 }}>
                      <JavaCodeBlock code={t.solutionCode} title={t.deliverable} />
                      <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--ink-muted)', display: 'grid', gap: 4 }}>
                        {t.explanationVi.map((ex, i) => (
                          <li key={i}>{ex}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
