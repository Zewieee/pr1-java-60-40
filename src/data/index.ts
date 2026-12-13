import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { MCQS_PART_1 } from './mcqsPart1';
import { MCQS_PART_2 } from './mcqsPart2';
import { MCQS_PAST_EXAM } from './mcqsPastExam';
import { ALL_ESSAYS } from './tutorialEssays';
import { FLASHCARDS } from './flashcards';
import { TUTORIALS_PART_1 } from './tutorialsPart1';
import { TUTORIALS_PART_2 } from './tutorialsPart2';
import { MEMORY_HACKS } from './memoryHacks';

export const CHAPTERS = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];
export const MCQS = [...MCQS_PAST_EXAM, ...MCQS_PART_1, ...MCQS_PART_2];
export const ESSAYS = ALL_ESSAYS;
export const TUTORIALS = [...TUTORIALS_PART_1, ...TUTORIALS_PART_2];
export { MCQS_PAST_EXAM, FLASHCARDS, MEMORY_HACKS };
