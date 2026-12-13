import { StudyProgress } from '../types';

const STORAGE_KEY = 'pr1_hanu_study_progress_v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  completedChapters: [],
  mcqHistory: {},
  wrongMcqIds: [],
  essayDrafts: {},
  essayScores: {},
  knownFlashcards: [],
  doneTutorials: [],
  examHistory: []
};

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota failures
  }
}

/**
 * Thang điểm chữ đúng chuẩn Lecture 2 Slide 27-28 (HANU FIT PR1):
 * 0 <= S < 6: F | 6 <= S < 7: D | 7 <= S < 8: C | 8 <= S < 9: B | 9 <= S <= 10: A
 */
export function getHanuGrade(score10: number): { letter: string; label: string; color: string } {
  if (score10 < 6) return { letter: 'F', label: 'Chưa đạt — Cần ôn gấp câu sai!', color: 'var(--bad)' };
  if (score10 < 7) return { letter: 'D', label: 'Đạt mức tối thiểu — Rà lại các bẫy', color: 'var(--accent)' };
  if (score10 < 8) return { letter: 'C', label: 'Khá ổn — Tăng thêm điểm Tự luận', color: 'var(--cyan)' };
  if (score10 < 9) return { letter: 'B', label: 'Giỏi — Sẵn sàng bước vào phòng thi', color: 'var(--ok)' };
  return { letter: 'A', label: 'Xuất sắc — Nắm trọn 12 chương!', color: 'var(--ok)' };
}

export function formatTimer(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
