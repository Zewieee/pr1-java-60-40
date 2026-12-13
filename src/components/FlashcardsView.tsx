import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import { CHAPTERS, FLASHCARDS } from '../data';
import { StudyProgress } from '../types';

interface FlashcardsViewProps {
  progress: StudyProgress;
  onToggleKnown: (cardId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ progress, onToggleKnown }) => {
  const [chapterFilter, setChapterFilter] = useState<number | 'all' | 'unlearned' | 'past'>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = useMemo(() => {
    let list = FLASHCARDS.filter((c) => {
      if (chapterFilter === 'unlearned') return !progress.knownFlashcards.includes(c.id);
      if (chapterFilter === 'past') return c.tag === 'Past Exam';
      if (chapterFilter !== 'all' && c.chapter !== chapterFilter) return false;
      return true;
    });
    if (shuffleSeed > 0) {
      list = [...list];
      let s = shuffleSeed * 4999 + 12345;
      for (let i = list.length - 1; i > 0; i--) {
        s = (s * 4999 + 12345) % 233280;
        const j = s % (i + 1);
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [chapterFilter, shuffleSeed, progress.knownFlashcards]);

  const safeCursor = Math.min(cursor, Math.max(0, cards.length - 1));
  const card = cards[safeCursor];
  const isKnown = card ? progress.knownFlashcards.includes(card.id) : false;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        setFlipped(false);
        setCursor((c) => Math.min(cards.length - 1, c + 1));
      } else if (e.key === 'ArrowLeft') {
        setFlipped(false);
        setCursor((c) => Math.max(0, c - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cards.length]);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">ENGLISH FRONT · VIETNAMESE MEMORY HACK BACK · {FLASHCARDS.length} CARDS</div>
          <h1 className="page-title">Flashcards song ngữ &amp; Bẫy Đề thật HANU</h1>
          <p className="page-desc">
            Nhấn phím <span className="font-mono">Space</span> hoặc bấm vào thẻ để lật đáp án. Dùng <span className="font-mono">← / →</span> để chuyển thẻ, đánh dấu "Đã thuộc" để lọc riêng những thẻ còn hay quên.
          </p>
        </div>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setCursor(0);
            setFlipped(false);
          }}
        >
          <Shuffle size={15} /> Trộn bộ thẻ
        </button>
      </div>

      <div className="filter-bar">
        <button
          type="button"
          className={`chip ${chapterFilter === 'all' ? 'active' : ''}`}
          onClick={() => {
            setChapterFilter('all');
            setCursor(0);
            setFlipped(false);
          }}
        >
          Tất cả ({FLASHCARDS.length})
        </button>
        <button
          type="button"
          className={`chip ${chapterFilter === 'past' ? 'active' : ''}`}
          style={chapterFilter !== 'past' ? { borderColor: 'var(--cyan)', color: 'var(--cyan)' } : undefined}
          onClick={() => {
            setChapterFilter('past');
            setCursor(0);
            setFlipped(false);
          }}
        >
          ★ Bẫy đề thật (15)
        </button>
        <button
          type="button"
          className={`chip ${chapterFilter === 'unlearned' ? 'active' : ''}`}
          onClick={() => {
            setChapterFilter('unlearned');
            setCursor(0);
            setFlipped(false);
          }}
        >
          Chưa thuộc ({FLASHCARDS.length - progress.knownFlashcards.length})
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className={`chip ${chapterFilter === ch.id ? 'active' : ''}`}
            onClick={() => {
              setChapterFilter(ch.id);
              setCursor(0);
              setFlipped(false);
            }}
          >
            Ch {ch.id}
          </button>
        ))}
      </div>

      {!card ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <CheckCircle2 size={36} color="var(--ok)" />
          <h2 style={{ fontSize: 22, marginTop: 10 }}>Bạn đã thuộc sạch toàn bộ thẻ trong bộ lọc này!</h2>
        </div>
      ) : (
        <div className="flashcard-stage">
          <div
            className={`flashcard-inner ${flipped ? 'flipped' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="pill pill-amber">THẺ {safeCursor + 1} / {cards.length}</span>
                <span className="pill">Chương {card.chapter}</span>
                <span className={`pill ${card.tag === 'Bẫy' ? 'pill-bad' : 'pill-cyan'}`}>{card.tag}</span>
              </div>
              <span className="font-mono" style={{ fontSize: 11.5, color: 'var(--ink-dim)' }}>
                {flipped ? 'MẶT SAU · ĐÁP ÁN' : 'MẶT TRƯỚC · CÂU HỎI'}
              </span>
            </div>

            <div style={{ margin: '28px 0', whiteSpace: 'pre-line' }}>
              {!flipped ? (
                <div style={{ fontSize: 22, fontFamily: 'Newsreader, serif', fontWeight: 600, lineHeight: 1.4 }}>
                  {card.front}
                </div>
              ) : (
                <div style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)' }}>
                  {card.back}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, color: 'var(--ink-dim)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <RotateCw size={13} /> Bấm thẻ hoặc nhấn Space để lật
              </span>
              {isKnown && <span className="pill pill-ok">✓ Đã thuộc</span>}
            </div>
          </div>

          <div className="flashcard-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, gap: 10 }}>
            <button
              type="button"
              className="btn"
              disabled={safeCursor <= 0}
              onClick={() => {
                setFlipped(false);
                setCursor((c) => Math.max(0, c - 1));
              }}
            >
              <ChevronLeft size={16} /> Thẻ trước
            </button>

            <button
              type="button"
              className={`btn ${isKnown ? 'btn-ok' : 'btn-primary'}`}
              onClick={() => onToggleKnown(card.id)}
            >
              <CheckCircle2 size={15} />
              {isKnown ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
            </button>

            <button
              type="button"
              className="btn"
              disabled={safeCursor >= cards.length - 1}
              onClick={() => {
                setFlipped(false);
                setCursor((c) => Math.min(cards.length - 1, c + 1));
              }}
            >
              Thẻ tiếp <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
