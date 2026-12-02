import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { HistoryModuleId } from '../types/history.ts';
import type { PersonProfile } from '../data/people.ts';
import { MODULE_ORDER, getModuleConfig } from '../data/modules.ts';
import { PersonPortrait } from './PersonPortrait.tsx';

interface PersonModalProps {
  person: PersonProfile | null;
  onClose: () => void;
  onJumpToChapter: (moduleId: HistoryModuleId, chapterNumber: number) => void;
}

export function PersonModal({ person, onClose, onJumpToChapter }: PersonModalProps) {
  const [showingPortrait, setShowingPortrait] = useState(Boolean(person?.image));

  useEffect(() => {
    setShowingPortrait(Boolean(person?.image));
  }, [person?.id, person?.image]);

  if (!person) return null;

  const handleJump = (moduleId: HistoryModuleId, chapterNumber: number) => {
    onJumpToChapter(moduleId, chapterNumber);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-16 px-4 bg-[var(--color-backdrop)]"
      role="dialog"
      aria-modal="true"
      aria-label={`About ${person.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-sm bg-[var(--color-bg)] border border-[var(--color-border-ink)] overflow-hidden flex flex-col max-h-[84vh]">
        <div className="flex-1 overflow-y-auto archival-scroll p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-5 sm:gap-6 items-start">
            {/* Portrait plate column */}
            <div className="w-44 sm:w-[200px] mx-auto sm:mx-0 shrink-0">
              <PersonPortrait
                name={person.name}
                image={person.image}
                size="lg"
                eager={true}
                onDisplayModeChange={setShowingPortrait}
              />
              {showingPortrait && (
                <p className="mt-2 text-[11px] text-[var(--color-text-subtle)] leading-snug text-center sm:text-left">
                  Portrait: Wikimedia Commons
                </p>
              )}
            </div>

            {/* Biographical column */}
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[var(--color-text)] leading-tight">
                    {person.name}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--color-text-subtle)] tabular-dates">
                    {person.dates}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[var(--color-text-muted)] leading-snug">
                    {person.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close person profile"
                  className="p-1.5 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-4 border-t border-[var(--color-border)]" />

              <p className="text-sm sm:text-[15px] leading-[1.72] text-[var(--color-text)]">
                {person.summary}
              </p>
            </div>
          </div>

          {/* Appearances list */}
          <div className="pt-5 border-t border-[var(--color-border)]">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold mb-3">
              Where {person.name.split(' ')[0]} appears
            </p>
            <div className="space-y-3">
              {MODULE_ORDER.map((modId) => {
                const apps = person.appearances
                  .filter((a) => a.moduleId === modId)
                  .sort((a, b) => a.chapterNumber - b.chapterNumber);
                if (apps.length === 0) return null;
                const config = getModuleConfig(modId);
                return (
                  <div key={modId}>
                    <p className="text-xs font-semibold text-[var(--color-text)] mb-1.5">
                      {config.label}
                    </p>
                    <div className="space-y-1.5">
                      {apps.map((a) => {
                        const ch = config.chapters.find((c) => c.number === a.chapterNumber);
                        return (
                          <button
                            key={`${modId}-${a.chapterNumber}-${a.kind}`}
                            type="button"
                            onClick={() => handleJump(modId, a.chapterNumber)}
                            className="w-full text-left p-2.5 rounded-sm bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors cursor-pointer flex items-start justify-between gap-2"
                          >
                            <span className="min-w-0">
                              <span className="block text-xs font-medium text-[var(--color-text)] leading-snug">
                                Ch. {a.chapterNumber}
                                {ch ? `: ${ch.title}` : ''}
                              </span>
                              {a.kind === 'timeline' && (
                                <span className="block mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                                  Named in the timeline event for this chapter
                                </span>
                              )}
                            </span>
                            <ArrowRight
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--color-text-subtle)]"
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

