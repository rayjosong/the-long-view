import type { EraPreset, EraPresetId } from '../types/history.ts';
import { ERA_PRESETS } from '../utils/timelineMath.ts';
import { Keyboard, Search } from 'lucide-react';

interface GlobalEraBarProps {
  eraPresets?: ReadonlyArray<EraPreset>;
  activeEra: EraPresetId;
  onSelectEra: (eraId: EraPresetId) => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
}

export function GlobalEraBar({
  eraPresets = ERA_PRESETS,
  activeEra,
  onSelectEra,
  onOpenSearch,
  onOpenShortcuts,
}: GlobalEraBarProps) {
  return (
    <div
      role="region"
      aria-label="Global historical era filter and search"
      className="bg-[var(--color-surface)] border-b border-[var(--color-border)]"
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-3">
        <div
          className="flex items-center gap-1 overflow-x-auto archival-scroll min-w-0 py-0.5"
          role="group"
          aria-label="Filter all views by historical era"
        >
          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold whitespace-nowrap shrink-0 mr-0.5">
            Era:
          </span>
          {eraPresets.map((era, index) => {
            const active = activeEra === era.id;
            const shortcutHint = index === 0 ? '0' : `Shift+${index}`;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => onSelectEra(era.id)}
                aria-pressed={active}
                title={`${era.label} (${era.dateRange}) · Shortcut: ${shortcutHint}`}
                className={`px-2 py-1 rounded-lg text-[11.5px] font-medium border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'text-[var(--color-inverted-text)]'
                    : 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-text)]'
                }`}
                style={
                  active
                    ? { backgroundColor: era.accent, borderColor: era.accent }
                    : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: active
                      ? 'var(--color-inverted-text)'
                      : era.accent,
                  }}
                />
                <span>{era.label}</span>
              </button>
            );
          })}
        </div>

        <div className="shrink-0 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="kbd-cap hidden md:inline-block">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Open keyboard shortcuts guide (press ?)"
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] border border-transparent hover:border-[var(--color-border)] hover:bg-[var(--color-bg)] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Keyboard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Shortcuts</span>
            <kbd className="kbd-cap">?</kbd>
          </button>
        </div>
      </div>
    </div>
  );
}
