export type Difficulty = 'basic' | 'medium' | 'trap';

export type ViewTab =
  | 'dashboard'
  | 'chapters'
  | 'mcq'
  | 'essay'
  | 'exam'
  | 'flashcards';

export interface TableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface CodeBlock {
  title: string;
  code: string;
  note?: string;
}

export interface ChapterSection {
  heading: string;
  bullets: string[];
  code?: CodeBlock;
  table?: TableBlock;
}

export interface ExamTrap {
  title: string;
  wrong: string;
  right: string;
  why: string;
}

export interface ChapterData {
  id: number;
  lectureRef: string;
  tutorialRef: string;
  titleVi: string;
  titleEn: string;
  examWeight: 'Cao' | 'Rất cao' | 'Trung bình';
  summary: string;
  keyTakeaways: string[];
  sections: ChapterSection[];
  traps: ExamTrap[];
  tutorialHighlights: string[];
}

export interface McqQuestion {
  id: string;
  chapter: number;
  difficulty: Difficulty;
  source: string;
  question: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export type EssayType = 'code' | 'trace' | 'theory' | 'debug';

export interface RubricCriterion {
  id: string;
  label: string;
  points: number;
}

export interface EssayQuestion {
  id: string;
  chapter: number;
  type: EssayType;
  source: string;
  title: string;
  maxPoints: number;
  prompt: string;
  starterCode?: string;
  hint: string;
  solutionCode?: string;
  solutionNotes: string[];
  solutionTable?: TableBlock;
  rubric: RubricCriterion[];
}

export interface Flashcard {
  id: string;
  chapter: number;
  tag: string;
  front: string;
  frontCode?: string;
  back: string;
  backCode?: string;
}

export interface ExamAttemptRecord {
  id: string;
  timestamp: number;
  presetName: string;
  mcqScore: number;
  essayScore: number;
  totalScore: number;
  gradeLetter: string;
  mcqCorrect: number;
  mcqTotal: number;
  durationSec: number;
  weakChapters: number[];
}

export interface StudyProgress {
  completedChapters: number[];
  mcqHistory: Record<string, { selected: number; correct: boolean; attempts: number }>;
  wrongMcqIds: string[];
  essayDrafts: Record<string, string>;
  essayScores: Record<string, { checkedIds: string[]; earned: number; max: number }>;
  knownFlashcards: string[];
  examHistory: ExamAttemptRecord[];
}
