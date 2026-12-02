import type { HistoryModuleId } from '../types/history.ts';
import { HISTORY_MODULES, MODULE_ORDER } from '../data/modules.ts';

export interface ParsedChapterLink {
  moduleId: HistoryModuleId;
  chapterNumber: number;
}

/**
 * Builds a direct shareable URL for a specific module and chapter, preserving
 * the current origin and pathname while replacing query parameters cleanly.
 */
export function buildChapterShareUrl(
  baseHref: string,
  moduleId: HistoryModuleId,
  chapterNumber: number
): string {
  const url = new URL(baseHref);
  url.search = '';
  url.hash = '';
  url.searchParams.set('module', moduleId);
  url.searchParams.set('chapter', String(chapterNumber));
  return url.toString();
}

/**
 * Parses `?module=<id>&chapter=<n>` from a query string into a validated
 * module + chapter target, or returns null if absent or invalid.
 */
export function parseChapterLink(search: string): ParsedChapterLink | null {
  const params = new URLSearchParams(search);
  const rawChapter = params.get('chapter');
  if (!rawChapter || !/^\d+$/.test(rawChapter.trim())) {
    return null;
  }

  const rawModule = params.get('module');
  const moduleId: HistoryModuleId =
    rawModule && (MODULE_ORDER as readonly string[]).includes(rawModule)
      ? (rawModule as HistoryModuleId)
      : 'little-history';

  const chapterNumber = Number.parseInt(rawChapter.trim(), 10);
  const maxChapters = HISTORY_MODULES[moduleId].chapters.length;
  if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > maxChapters) {
    return null;
  }

  return { moduleId, chapterNumber };
}

/**
 * Copies text to the system clipboard with an execCommand fallback for
 * embedded iframe contexts where navigator.clipboard may be unavailable.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea selection copy
    }
  }

  if (typeof document === 'undefined') return false;

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
