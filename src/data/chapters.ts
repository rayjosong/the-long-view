import type { ChapterData } from '../types/history.ts';
import { CHAPTERS_PART_1 } from './chaptersPart1.ts';
import { CHAPTERS_PART_2 } from './chaptersPart2.ts';

export const ALL_CHAPTERS: ReadonlyArray<ChapterData> = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
];

export function getChapterByNumber(num: number): ChapterData {
  return ALL_CHAPTERS.find((c) => c.number === num) ?? ALL_CHAPTERS[0];
}
