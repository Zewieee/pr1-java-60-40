import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Lightbulb,
  Search
} from 'lucide-react';
import { CHAPTERS } from '../data';
import { StudyProgress, ViewTab } from '../types';
import { DataTable } from './DataTable';
import { JavaCodeBlock } from './JavaCodeBlock';

interface ChaptersViewProps {
  selectedChapterId: number;
  onSelectChapter: (id: number) => void;
  progress: StudyProgress;
  onToggleChapterDone: (id: number) => void;
  onJumpPractice: (tab: ViewTab, chapterId: number) => void;
}

export const ChaptersView: React.FC<ChaptersViewProps> = ({
  selectedChapterId,
  onSelectChapter,
  progress,
  onToggleChapterDone,
  onJumpPractice
}) => {
  const [query, setQuery] = useState('');

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHAPTERS;
    return CHAPTERS.filter((ch) => {
      const blob = [
        ch.titleVi,
        ch.titleEn,
        ch.summary,
        ...ch.keyTakeaways,
        ...ch.tutorialHighlights,
        ...ch.traps.map((t) => `${t.title} ${t.wrong} ${t.right} ${t.why}`),
        ...ch.sections.map((s) => `${s.heading} ${s.bullets.join(' ')} ${s.code?.code || ''}`)
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [query]);

  const chapter = CHAPTERS.find((c) => c.id === selectedChapterId) || CHAPTERS[0];
  const isDone = progress.completedChapters.includes(chapter.id);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">KIẾN THỨC CỐT LÕI · STRICTLY 12 CHAPTERS</div>
          <h1 className="page-title">Tổng ôn lý thuyết, Cú pháp &amp; Bẫy đề thi</h1>
          <p className="page-desc">
            Gõ từ khóa vào ô tìm kiếm (vd: <code className="font-mono">substring</code>, <code className="font-mono">HashMap</code>, <code className="font-mono">PrintWriter</code>, <code className="font-mono">%05d</code>, <code className="font-mono">paintComponent</code>) để lọc ngay chương chứa kiến thức cần tra cứu.
          </p>
        </div>
      </div>

      <div className="chapters-layout">
        {/* Sticky Chapter TOC + Search */}
        <aside className="chapter-toc">
          <div style={{ position: 'relative', marginBottom: 10 }}>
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
              placeholder="Tìm nhanh thuật ngữ, hàm..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono', color: 'var(--ink-dim)', padding: '0 4px 4px' }}>
            Hiển thị {filteredChapters.length}/12 chương
          </div>

          <div className="toc-list">
            {filteredChapters.map((ch) => {
              const done = progress.completedChapters.includes(ch.id);
              const active = ch.id === chapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`toc-item ${active ? 'active' : ''}`}
                  onClick={() => onSelectChapter(ch.id)}
                >
                  <span className="toc-num">{String(ch.id).padStart(2, '0')}</span>
                  <div className="toc-text" style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: active ? 600 : 500, lineHeight: 1.3 }}>
                      {ch.titleVi}
                    </div>
                    <div className="toc-sub" style={{ fontSize: 11, color: 'var(--ink-dim)', marginTop: 2 }}>
                      {ch.lectureRef} · {ch.tutorialRef}
                    </div>
                  </div>
                  {done && <CheckCircle2 size={14} color="var(--ok)" style={{ flexShrink: 0, marginTop: 2 }} />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Chapter Main Content */}
        <article style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Header Card */}
          <div className="card-elevated" style={{ borderTop: '3px solid var(--accent)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="pill pill-amber">CHƯƠNG {chapter.id} / 12</span>
                <span className="pill">{chapter.lectureRef} &amp; {chapter.tutorialRef}</span>
                <span className="pill pill-cyan">Độ ưu tiên thi: {chapter.examWeight}</span>
              </div>
              <button
                type="button"
                className={`btn ${isDone ? 'btn-ok' : ''}`}
                onClick={() => onToggleChapterDone(chapter.id)}
              >
                <CheckCircle2 size={15} />
                {isDone ? 'Đã ôn xong chương này' : 'Đánh dấu đã ôn xong'}
              </button>
            </div>

            <h2 style={{ fontSize: 29, marginTop: 14 }}>{chapter.titleVi}</h2>
            <div className="font-mono" style={{ fontSize: 12.5, color: 'var(--ink-dim)', marginTop: 4 }}>
              {chapter.titleEn}
            </div>
            <p style={{ margin: '14px 0 0', color: 'var(--ink-muted)' }}>{chapter.summary}</p>

            {/* Quick Key Takeaways */}
            <div
              style={{
                marginTop: 16,
                padding: '14px 16px',
                borderRadius: 10,
                background: 'var(--accent-soft)',
                border: '1px solid var(--accent)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontFamily: 'JetBrains Mono',
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--accent)',
                  marginBottom: 8
                }}
              >
                <Lightbulb size={15} /> PHẢI NHỚ TRƯỚC KHI VÀO PHÒNG THI
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, fontSize: 14 }}>
                {chapter.keyTakeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Jump directly to chapter practice */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onJumpPractice('mcq', chapter.id)}
              >
                <ClipboardCheck size={15} /> Làm 10 câu Trắc nghiệm Chương {chapter.id}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => onJumpPractice('essay', chapter.id)}
              >
                <Code2 size={15} /> Luyện Tự luận &amp; Code Chương {chapter.id}
              </button>
            </div>
          </div>

          {/* Detailed Sections */}
          {chapter.sections.map((sec, idx) => (
            <section key={idx} className="card">
              <h3 style={{ fontSize: 21, marginBottom: 12 }}>{sec.heading}</h3>
              <ul style={{ margin: '0 0 8px', paddingLeft: 20, display: 'grid', gap: 7, color: 'var(--ink)' }}>
                {sec.bullets.map((b, bi) => (
                  <li key={bi}>{b}</li>
                ))}
              </ul>
              {sec.table && <DataTable table={sec.table} />}
              {sec.code && <JavaCodeBlock title={sec.code.title} code={sec.code.code} />}
            </section>
          ))}

          {/* Exam Traps */}
          <section className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <AlertTriangle size={18} color="var(--bad)" />
              <h3 style={{ fontSize: 21 }}>Radar Bẫy Đề Thi — Chương {chapter.id}</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 12 }}>
              {chapter.traps.map((trap, ti) => (
                <div key={ti} className="trap-card">
                  <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--ink)' }}>
                    Bẫy #{ti + 1}: {trap.title}
                  </div>
                  <div className="trap-code-row">
                    <div>
                      <div className="font-mono" style={{ fontSize: 11, color: 'var(--bad)', marginBottom: 4 }}>
                        ✗ SAI / DỄ BỊ LỪA
                      </div>
                      <div className="trap-box">{trap.wrong}</div>
                    </div>
                    <div>
                      <div className="font-mono" style={{ fontSize: 11, color: 'var(--ok)', marginBottom: 4 }}>
                        ✓ CÁCH VIẾT / HIỂU ĐÚNG
                      </div>
                      <div className="trap-box">{trap.right}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink)', marginTop: 8 }}>
                    <strong>Vì sao:</strong> {trap.why}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tutorial Highlights */}
          <section className="card">
            <h3 style={{ fontSize: 20, marginBottom: 10 }}>
              Bài tập {chapter.tutorialRef} trọng tâm (Dễ rơi vào Tự luận 40%)
            </h3>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, color: 'var(--ink-muted)' }}>
              {chapter.tutorialHighlights.map((th, i) => (
                <li key={i}>{th}</li>
              ))}
            </ul>
          </section>

          {/* Prev / Next Chapter */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <button
              type="button"
              className="btn"
              disabled={chapter.id <= 1}
              onClick={() => onSelectChapter(chapter.id - 1)}
            >
              <ChevronLeft size={16} /> Chương {chapter.id - 1}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={chapter.id >= 12}
              onClick={() => onSelectChapter(chapter.id + 1)}
            >
              Chương {chapter.id + 1} <ChevronRight size={16} />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
