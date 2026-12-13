import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Flame,
  Layers,
  RotateCcw,
  Timer
} from 'lucide-react';
import { CHAPTERS, ESSAYS, FLASHCARDS, MCQS, MCQS_PAST_EXAM, TUTORIALS } from '../data';
import { StudyProgress, ViewTab } from '../types';
import { formatTimer, getHanuGrade } from '../utils/storage';

interface DashboardViewProps {
  progress: StudyProgress;
  onNavigate: (tab: ViewTab, chapterId?: number) => void;
  onOpenWrongMcqs: () => void;
  onOpenPastExam: () => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onNavigate,
  onOpenWrongMcqs,
  onOpenPastExam,
  onResetProgress
}) => {
  const totalMcqs = MCQS.length;
  const answeredMcqs = Object.keys(progress.mcqHistory).length;
  const correctMcqs = Object.values(progress.mcqHistory).filter((x) => x.correct).length;
  const mcqAccuracy = answeredMcqs > 0 ? Math.round((correctMcqs / answeredMcqs) * 100) : 0;

  const essayAttempted = Object.keys(progress.essayScores).length;
  const essayEarnedSum = Object.values(progress.essayScores).reduce((acc, s) => acc + s.earned, 0);
  const essayMaxSum = Object.values(progress.essayScores).reduce((acc, s) => acc + s.max, 0);
  const essayPct = essayMaxSum > 0 ? Math.round((essayEarnedSum / essayMaxSum) * 100) : 0;

  // Projected 10-point HANU score from practice (60% MCQ + 40% Essay)
  const projectedMcq6 = (mcqAccuracy / 100) * 6;
  const projectedEssay4 = (essayPct / 100) * 4;
  const projectedTotal = answeredMcqs > 0 || essayAttempted > 0 ? projectedMcq6 + projectedEssay4 : 0;
  const grade = getHanuGrade(projectedTotal);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">HANU · FIT · PROGRAMMING 1 (JAVA)</div>
          <h1 className="page-title">Trạm ôn thi 60/40 — Trọn bộ 12 chương</h1>
          <p className="page-desc">
            Toàn bộ kiến thức trích xuất trực tiếp từ 12 Lecture &amp; 12 Tutorial trong thư mục của bạn — không lan man ngoài giáo trình. Tối ưu cho đề thi <strong>60% Trắc nghiệm (6.0đ) + 40% Tự luận (4.0đ)</strong>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('exam')}
          >
            <Timer size={16} />
            Vào Thi thử chuẩn 60/40
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => onNavigate('chapters')}
          >
            <BookOpen size={16} />
            Đọc tóm tắt 12 chương
          </button>
        </div>
      </div>

      {/* Hero + Stats */}
      <div className="hero-grid">
        <div className="hero-card">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="pill pill-amber">ĐỀ TIẾNG ANH · GIẢI THÍCH TIẾNG VIỆT + MẸO NHỚ</span>
              <span className="font-mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                {MCQS.length} MCQ · {ESSAYS.length} TL · {TUTORIALS.length} Tut · {FLASHCARDS.length} Thẻ
              </span>
            </div>
            <h2 style={{ fontSize: 23, marginTop: 12 }}>Lộ trình 4 bước ăn trọn 60% Trắc nghiệm &amp; 40% Tự luận</h2>
            <ol style={{ paddingLeft: 18, margin: '12px 0 0', color: 'var(--ink-muted)', fontSize: 14, display: 'grid', gap: 6 }}>
              <li>
                <strong style={{ color: 'var(--ink)' }}>Quét nhanh mục "Bẫy đề thi"</strong> ở 12 chương (chú trọng Ch 2, 3, 4, 5, 6, 7, 8, 10, 11).
              </li>
              <li>
                <strong style={{ color: 'var(--ink)' }}>Cày Trắc nghiệm (60%)</strong> theo chế độ lọc <span className="font-mono">Bẫy khó</span>, xử sạch <em>Tủ câu sai</em>.
              </li>
              <li>
                <strong style={{ color: 'var(--ink)' }}>Viết tay 4 dạng Tự luận (40%)</strong>: Bảng vết (for / Selection Sort / Binary Search), Method/Mảng, OOP/HashMap và File I/O / Swing.
              </li>
              <li>
                <strong style={{ color: 'var(--ink)' }}>Bấm giờ làm 1–2 đề Thi thử 60/40</strong> và tự chấm bằng thang điểm chi tiết.
              </li>
            </ol>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={onOpenPastExam}>
              <Flame size={15} /> ★ Luyện Đề thật HANU ({MCQS_PAST_EXAM.length} câu)
            </button>
            <button type="button" className="btn" onClick={() => onNavigate('tutorials')}>
              <BookOpen size={15} /> Giải 12 Tutorial ({TUTORIALS.length}) &amp; Mẹo nhớ
            </button>
            <button type="button" className="btn" onClick={() => onNavigate('mcq')}>
              <ClipboardCheck size={15} /> Trắc nghiệm EN (60%)
            </button>
            <button type="button" className="btn" onClick={() => onNavigate('essay')}>
              <Code2 size={15} /> Tự luận EN (40%)
            </button>
            <button type="button" className="btn" onClick={() => onNavigate('flashcards')}>
              <Layers size={15} /> Flashcards
            </button>
            {progress.wrongMcqIds.length > 0 && (
              <button type="button" className="btn btn-bad" onClick={onOpenWrongMcqs}>
                <AlertTriangle size={15} /> Ôn {progress.wrongMcqIds.length} câu sai
              </button>
            )}
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-tile">
            <div className="stat-label">Ước tính điểm 60/40</div>
            <div className="stat-value" style={{ color: projectedTotal > 0 ? grade.color : 'var(--ink)' }}>
              {projectedTotal > 0 ? `${projectedTotal.toFixed(2)}` : '—'}
              <span style={{ fontSize: 15, color: 'var(--ink-muted)', fontFamily: 'JetBrains Mono' }}> / 10</span>
            </div>
            <div className="stat-sub">
              {projectedTotal > 0 ? `Hạng ${grade.letter} · ${projectedMcq6.toFixed(1)} TN + ${projectedEssay4.toFixed(1)} TL` : 'Làm bài để tính điểm dự kiến'}
            </div>
          </div>

          <div className="stat-tile">
            <div className="stat-label">Trắc nghiệm (60%)</div>
            <div className="stat-value">
              {answeredMcqs}<span style={{ fontSize: 15, color: 'var(--ink-muted)', fontFamily: 'JetBrains Mono' }}>/{totalMcqs}</span>
            </div>
            <div className="stat-sub">Độ chính xác: {mcqAccuracy}% · Sai: {progress.wrongMcqIds.length}</div>
          </div>

          <div className="stat-tile">
            <div className="stat-label">Tự luận &amp; Code (40%)</div>
            <div className="stat-value">
              {essayAttempted}<span style={{ fontSize: 15, color: 'var(--ink-muted)', fontFamily: 'JetBrains Mono' }}>/{ESSAYS.length}</span>
            </div>
            <div className="stat-sub">Tự chấm trung bình: {essayPct}%</div>
          </div>

          <div className="stat-tile">
            <div className="stat-label">Tiến độ 12 Chương &amp; Thẻ</div>
            <div className="stat-value">
              {progress.completedChapters.length}<span style={{ fontSize: 15, color: 'var(--ink-muted)', fontFamily: 'JetBrains Mono' }}>/12</span>
            </div>
            <div className="stat-sub">Flashcard đã thuộc: {progress.knownFlashcards.length}/{FLASHCARDS.length}</div>
          </div>
        </div>
      </div>

      {/* 12 Chapter Mastery Heatmap */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <h2 style={{ fontSize: 22 }}>Bản đồ 12 chương (Lecture 1 → Lecture 12)</h2>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--ink-muted)' }}>
            Bấm vào bất kỳ chương nào để xem tóm tắt lý thuyết, bảng tra cứu và bẫy đề thi của chương đó.
          </p>
        </div>
      </div>

      <div className="chapter-matrix">
        {CHAPTERS.map((ch) => {
          const isDone = progress.completedChapters.includes(ch.id);
          const chMcqs = MCQS.filter((q) => q.chapter === ch.id);
          const chCorrect = chMcqs.filter((q) => progress.mcqHistory[q.id]?.correct).length;
          const chEssays = ESSAYS.filter((e) => e.chapter === ch.id);
          const chEssayDone = chEssays.filter((e) => progress.essayScores[e.id]).length;

          return (
            <button
              key={ch.id}
              type="button"
              className={`chapter-tile ${isDone ? 'done' : ''}`}
              onClick={() => onNavigate('chapters', ch.id)}
            >
              <div className="chapter-tile-top">
                <span className={`pill ${isDone ? 'pill-ok' : 'pill-amber'}`}>
                  {isDone && <CheckCircle2 size={11} />}
                  CH {String(ch.id).padStart(2, '0')}
                </span>
                <span className="pill" style={{ fontSize: 10 }}>
                  {ch.examWeight === 'Rất cao' && <Flame size={10} color="var(--accent)" />}
                  Trọng tâm: {ch.examWeight}
                </span>
              </div>
              <div className="chapter-tile-title">{ch.titleVi}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>
                {ch.lectureRef} + {ch.tutorialRef}
              </div>
              <div className="chapter-tile-meta">
                <span>TN: {chCorrect}/{chMcqs.length}</span>
                <span>TL: {chEssayDone}/{chEssays.length}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: 'var(--accent)' }}>
                  Ôn <ArrowRight size={11} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Exam History */}
      {progress.examHistory.length > 0 && (
        <div className="card" style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 20 }}>Lịch sử đề thi thử 60/40</h2>
            <span className="pill">{progress.examHistory.length} lượt</span>
          </div>
          <div className="table-wrap" style={{ margin: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Chế độ đề</th>
                  <th>Trắc nghiệm (6.0đ)</th>
                  <th>Tự luận (4.0đ)</th>
                  <th>Tổng (10đ)</th>
                  <th>Hạng</th>
                  <th>Thời lượng</th>
                </tr>
              </thead>
              <tbody>
                {progress.examHistory.slice(0, 8).map((rec) => (
                  <tr key={rec.id}>
                    <td className="font-mono">{new Date(rec.timestamp).toLocaleString('vi-VN')}</td>
                    <td>{rec.presetName}</td>
                    <td className="font-mono">
                      {rec.mcqScore.toFixed(2)} ({rec.mcqCorrect}/{rec.mcqTotal})
                    </td>
                    <td className="font-mono">{rec.essayScore.toFixed(2)}</td>
                    <td className="font-mono" style={{ fontWeight: 700 }}>
                      {rec.totalScore.toFixed(2)}
                    </td>
                    <td>
                      <span className={`pill ${rec.totalScore >= 8 ? 'pill-ok' : rec.totalScore >= 6 ? 'pill-amber' : 'pill-bad'}`}>
                        {rec.gradeLetter}
                      </span>
                    </td>
                    <td className="font-mono">{formatTimer(rec.durationSec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            if (window.confirm('Xóa toàn bộ tiến độ làm bài và điểm tự chấm trên trình duyệt này?')) {
              onResetProgress();
            }
          }}
        >
          <RotateCcw size={14} /> Đặt lại tiến độ học
        </button>
      </div>
    </div>
  );
};
