import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { peopleAppearingIn } from '../data/people.ts';
import type { HistoryModuleId } from '../types/history.ts';

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface PersonNeedle {
  text: string;
  personId: string;
  personName: string;
}

/**
 * Names and aliases of the people named in one chapter's text, longest
 * first. Chapter-scoped, so a shared short form (say "Frederick") only ever
 * points at the one person it can mean in this chapter. A needle claimed by
 * two people in the same chapter is dropped, unless it is exactly one of
 * their full names.
 */
export function getChapterPersonNeedles(
  moduleId: HistoryModuleId,
  chapterNumber: number
): PersonNeedle[] {
  const people = peopleAppearingIn(moduleId, chapterNumber);
  const byNeedle = new Map<string, Array<{ personId: string; personName: string }>>();
  for (const p of people) {
    for (const needle of [p.name, ...p.aliases]) {
      const list = byNeedle.get(needle) ?? [];
      list.push({ personId: p.id, personName: p.name });
      byNeedle.set(needle, list);
    }
  }
  const needles: PersonNeedle[] = [];
  for (const [text, list] of byNeedle) {
    const unique = [...new Map(list.map((c) => [c.personId, c])).values()];
    if (unique.length === 1) {
      needles.push({ text, personId: unique[0].personId, personName: unique[0].personName });
    } else {
      const exact = unique.filter((c) => c.personName === text);
      if (exact.length === 1) {
        needles.push({ text, personId: exact[0].personId, personName: exact[0].personName });
      }
    }
  }
  needles.sort((a, b) => b.text.length - a.text.length);
  return needles;
}

function renderPersonSegments(
  text: string,
  needles: PersonNeedle[],
  onOpenPerson: (personId: string) => void,
  keyPrefix: string
): ReactNode[] {
  if (needles.length === 0) return [text];
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}_])(${needles.map((n) => escapeRegExp(n.text)).join('|')})(?![\\p{L}\\p{N}_])`,
    'gu'
  );
  const byText = new Map(needles.map((n) => [n.text, n]));
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(pattern)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    const needle = byText.get(m[1]);
    if (!needle) {
      out.push(m[1]);
    } else {
      out.push(
        <button
          key={`${keyPrefix}-${key++}`}
          type="button"
          onClick={() => onOpenPerson(needle.personId)}
          title={`${needle.personName} — who is this?`}
          className="underline decoration-dotted underline-offset-2 decoration-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
        >
          {m[1]}
        </button>
      );
    }
    last = idx + m[1].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

interface PeopleRichProseProps {
  text: string;
  moduleId: HistoryModuleId;
  chapterNumber: number;
  onOpenPerson: (personId: string) => void;
}

/** RichProse (*italic* markup) with person names turned into tappable links. */
export function PeopleRichProse({
  text,
  moduleId,
  chapterNumber,
  onOpenPerson,
}: PeopleRichProseProps) {
  const needles = useMemo(
    () => getChapterPersonNeedles(moduleId, chapterNumber),
    [moduleId, chapterNumber]
  );
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          <em key={idx} className="italic">
            {renderPersonSegments(part.slice(1, -1), needles, onOpenPerson, `it-${idx}`)}
          </em>
        ) : (
          <span key={idx}>
            {renderPersonSegments(part, needles, onOpenPerson, `pl-${idx}`)}
          </span>
        )
      )}
    </>
  );
}
