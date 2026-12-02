import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  HistoryModuleConfig,
  HistoryModuleId,
  UserProgressState,
} from '../types/history.ts';
import { EAST_ASIA_CHURCH_STOPS } from '../data/eastAsiaChurchThread.ts';
import {
  runMultiModuleSearch,
  type MultiModuleSearchResult,
} from '../utils/search.ts';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  Layers,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

interface GlobalSearchModalProps {
  open: boolean;
  activeModule: HistoryModuleId;
  modules: ReadonlyArray<HistoryModuleConfig>;
  progressByModule: Record<HistoryModuleId, UserProgressState>;
  onClose: () => void;
  onSelectResult: (result: MultiModuleSearchResult) => void;
}

const SUGGESTED_QUERIES = [
  'Buddha',
  'Hangul',
  'Nicaea',
  'Grand Canal',
  'Matteo Ricci',
  'Yi Sun-sin',
  'Reformation',
] as const;

export function GlobalSearchModal({
  open,
  activeModule,
  modules,
  progressByModule,
  onClose,
  onSelectResult,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const results = useMemo(
    () =>
      runMultiModuleSearch(
        query,
        modules,
        progressByModule,
        EAST_ASIA_CHURCH_STOPS,
        activeModule
      ),
    [query, modules, progressByModule, activeModule]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleSelect = (item: MultiModuleSearchResult) => {
    onSelectResult(item);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((idx) => (idx + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((idx) => (idx - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  const renderBadge = (kind: MultiModuleSearchResult['kind']) => {
    switch (kind) {
      case 'note':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-ochre-soft)] text-[var(--color-ochre)] border border-[var(--color-border)]">
            <FileText className="w-3 h-3" aria-hidden="true" />
            Margin Note
          </span>
        );
      case 'east-asia':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-ochre-soft)] text-[var(--color-ochre)] border border-[var(--color-ochre)]/50">
            <Compass className="w-3 h-3" aria-hidden="true" />
            East Asia Thread
          </span>
        );
      case 'theme':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-plum-soft)] text-[var(--color-plum)] border border-[var(--color-border)]">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Theme
          </span>
        );
      case 'milestone':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-slate-soft)] text-[var(--color-slate)] border border-[var(--color-border)]">
            <Layers className="w-3 h-3" aria-hidden="true" />
            Timeline
          </span>
        );
      case 'person':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-forest-soft)] text-[var(--color-forest)] border border-[var(--color-border)]">
            <Users className="w-3 h-3" aria-hidden="true" />
            Person
          </span>
        );
      case 'chapter':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-border)]">
            <BookOpen className="w-3 h-3" aria-hidden="true" />
            Chapter
          </span>
        );
    }
  };

  const totalChapters = modules.reduce((sum, m) => sum + m.chapters.length, 0);
  const totalNotes = Object.values(progressByModule).reduce(
    (sum, p) => sum + Object.keys(p.notes).length,
    0
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 bg-[var(--color-backdrop)] backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Global search across all history modules, chapters, timeline milestones, East Asia thread, and margin notes"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-[var(--color-bg)] border border-[var(--color-border-ink)] overflow-hidden flex flex-col max-h-[78vh]">
        {/* Search Input Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center gap-3">
          <Search className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search across World History, Korea, China, Church History & notes..."
            aria-label="Search across all history modules, chapters, milestones, themes, and margin notes"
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
            aria-label="Close global search"
            className="p-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Results Body */}
        <div className="flex-1 overflow-y-auto archival-scroll p-4 sm:p-5">
          {!query.trim() ? (
            <div className="space-y-4">
              <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                Search across all {totalChapters} chapters in World History, Korea, China, and Church History, plus the 10-stop Church in East Asia thread
                {totalNotes > 0
                  ? `, and your ${totalNotes} saved margin ${totalNotes === 1 ? 'note' : 'notes'}`
                  : ', and any margin notes you save'}
                .
              </p>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold mb-2">
                  Try Searching
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUERIES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="font-editorial text-lg font-semibold text-[var(--color-text)]">
                No matches for “{query.trim()}”
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                Try a person, place, dynasty, chapter number (like “Ch. 7”), theme, or word from your margin notes.
              </p>
            </div>
          ) : (
            <div className="space-y-2" role="listbox" aria-label="Search results">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold tabular-dates pb-1">
                {results.length} {results.length === 1 ? 'result' : 'results'} across all modules
              </p>
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-surface)] border-[var(--color-accent)]'
                        : 'bg-[var(--color-bg)] border-[var(--color-border)] hover:border-[var(--color-text)]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-[0.08em] bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)]">
                          {item.moduleLabel}
                        </span>
                        {renderBadge(item.kind)}
                        <span className="text-[11px] text-[var(--color-text-muted)] tabular-dates">
                          {item.subtitle}
                        </span>
                      </div>
                      <div className="font-editorial text-base font-semibold text-[var(--color-text)] leading-snug">
                        {item.title}
                      </div>
                      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                        {item.snippet}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                        isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-subtle)]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 sm:px-5 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-text-muted)]">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="kbd-cap">↑</kbd> <kbd className="kbd-cap">↓</kbd> navigate
            </span>
            <span>
              <kbd className="kbd-cap">Enter</kbd> jump
            </span>
            <span>
              <kbd className="kbd-cap">Esc</kbd> close
            </span>
          </div>
          <span className="tabular-dates text-[var(--color-text-subtle)]">Shortcut: Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
