import { EssayQuestion, TutorialActivity } from '../types';
import { ESSAYS as CORE_ESSAYS } from './essays';
import { TUTORIALS_PART_1 } from './tutorialsPart1';
import { TUTORIALS_PART_2 } from './tutorialsPart2';

function makeStarterSkeleton(t: TutorialActivity): string {
  const mainClass = t.deliverable.split('+')[0].trim().replace(/\.java$/i, '');
  const needsUtil =
    /Scanner|Map|HashMap|Set|TreeSet|HashSet|List|ArrayList|Arrays/.test(t.solutionCode);
  const needsIo =
    /File|PrintWriter|ObjectOutputStream|ObjectInputStream|BufferedReader|BufferedWriter/.test(
      t.solutionCode
    );
  const needsSwing = /JFrame|JPanel|Graphics|BufferedImage/.test(t.solutionCode);

  const imports: string[] = [];
  if (needsIo) imports.push('import java.io.*;');
  if (needsUtil) imports.push('import java.util.*;');
  if (needsSwing) {
    imports.push('import javax.swing.*;');
    imports.push('import java.awt.*;');
  }

  const head = imports.length > 0 ? imports.join('\n') + '\n\n' : '';
  return `${head}public class ${mainClass} {\n    // Write your Java solution for ${t.title} here\n    \n}`;
}

function tutorialToEssay(t: TutorialActivity): EssayQuestion {
  return {
    id: `etut-${t.id}`,
    chapter: t.tutorial,
    type: 'code',
    source: `Tutorial ${t.tutorial} – ${t.activity} (${t.deliverable})`,
    title: `[Tut ${t.tutorial}] ${t.title}`,
    maxPoints: 1.0,
    prompt: `${t.promptEn}\n\nDeliverable: ${t.deliverable}`,
    starterCode: makeStarterSkeleton(t),
    hint: t.memoryTipVi,
    solutionCode: t.solutionCode,
    solutionNotes: [`Mẹo nhớ: ${t.memoryTipVi}`, ...t.explanationVi],
    rubric: [
      {
        id: 'r1',
        label: `Đúng cấu trúc lớp (${t.deliverable}), import đầy đủ và khai báo kiểu dữ liệu hợp lệ`,
        points: 0.25
      },
      {
        id: 'r2',
        label: 'Xử lý đúng đầu vào / khởi tạo biến / điều kiện biên (edge cases)',
        points: 0.25
      },
      {
        id: 'r3',
        label: 'Cài đặt đúng thuật toán / phương thức cốt lõi theo yêu cầu Tutorial',
        points: 0.35
      },
      {
        id: 'r4',
        label: 'In kết quả / trả về đúng định dạng và đóng tài nguyên (nếu có File I/O)',
        points: 0.15
      }
    ]
  };
}

// Keep all non-code (Trace, Debug, Theory) + special Lecture essays from CORE_ESSAYS,
// then include ALL 54 Tutorial activities as interactive 40% Essay coding exercises!
const LECTURE_SPECIAL_IDS = new Set([
  'e1-2', // Debug L1 syntax/logic
  'e3-1', // Trace Table L3 for loop
  'e7-2', // Theory L7 Overloading/Scope/StringBuilder
  'e8-2', // HashMap Word Frequency + TreeSet (L8 Slide 35)
  'e9-1', // Trace Selection Sort + Binary Search (L9)
  'e10-2', // Debug L10 File I/O
  'e11-1', // Format table + Append BufferedWriter (L11)
  'e12-2' // Theory L12 Overriding + Sprite + Animation
]);

const LECTURE_ESSAYS = CORE_ESSAYS.filter((e) => LECTURE_SPECIAL_IDS.has(e.id));
const ALL_TUTORIAL_ESSAYS = [...TUTORIALS_PART_1, ...TUTORIALS_PART_2].map(tutorialToEssay);

// Interleave neatly by chapter 1..12
export const ALL_ESSAYS: EssayQuestion[] = [];
for (let ch = 1; ch <= 12; ch++) {
  ALL_ESSAYS.push(...LECTURE_ESSAYS.filter((e) => e.chapter === ch));
  ALL_ESSAYS.push(...ALL_TUTORIAL_ESSAYS.filter((e) => e.chapter === ch));
}
