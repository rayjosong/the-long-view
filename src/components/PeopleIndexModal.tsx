import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Users, X } from 'lucide-react';
import { PEOPLE, searchPeople } from '../data/people.ts';
import { getModuleConfig } from '../data/modules.ts';
import { PersonPortrait } from './PersonPortrait.tsx';

interface PeopleIndexModalProps {
  open: boolean;
  onClose: () => void;
  onSelectPerson: (personId: string) => void;
}

export function PeopleIndexModal({ open, onClose, onSelectPerson }: PeopleIndexModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const results = useMemo(() => {
    const list = searchPeople(query);
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-14 px-4 bg-[var(--color-backdrop)]"
      role="dialog"
      aria-modal="true"
      aria-label="People index"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl rounded-sm bg-[var(--color-bg)] border border-[var(--color-border-ink)] overflow-hidden flex flex-col max-h-[84vh]">
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center gap-3">
          <Users className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search all ${PEOPLE.length} people...`}
            aria-label="Search people"
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-[15px] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="text-xs text-[var(--color-text-subtle)] hover:text-[var(--color-text)] px-1.5 py-0.5 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close people index"
            className="p-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto archival-scroll p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold tabular-dates pb-3">
            {results.length} {results.length === 1 ? 'person' : 'people'}
          </p>
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-editorial text-lg font-semibold text-[var(--color-text)]">
                No one matches “{query.trim()}”
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                Try a name, a nickname, or a role like “emperor” or “poet”.
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5"
              data-testid="people-index-grid"
            >
              {results.map((p) => {
                const firstChapter = p.appearances
                  .filter((a) => a.kind === 'chapter')
                  .sort((a, b) => a.chapterNumber - b.chapterNumber)[0];
                const firstLabel = firstChapter
                  ? `First in ${getModuleConfig(firstChapter.moduleId).shortLabel} Ch. ${firstChapter.chapterNumber}`
                  : 'Timeline only';
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectPerson(p.id)}
                    className="group flex flex-col text-left p-2.5 rounded-[2px] border bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                  >
                    <PersonPortrait name={p.name} image={p.image} size="md" />
                    <span className="mt-2.5 block font-editorial text-[14px] font-semibold text-[var(--color-text)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[var(--color-text-muted)] tabular-dates leading-snug">
                      {p.dates}
                    </span>
                    <span className="mt-1 block text-[11px] text-[var(--color-text-subtle)] leading-snug">
                      {firstLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="px-4 sm:px-5 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex items-center gap-2 text-[11px] text-[var(--color-text-muted)]">
          <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Tap a portrait to read the short version and see every chapter they appear in.</span>
        </div>
      </div>
    </div>
  );
}

