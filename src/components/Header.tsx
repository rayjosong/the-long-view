import type {
  AppView,
  HistoryModuleConfig,
  HistoryModuleId,
} from '../types/history.ts';
import type { ThemeMode } from '../utils/theme.ts';
import { BookMarked, Compass, GitFork, Layers, Map, Users } from 'lucide-react';

interface HeaderProps {
  activeModule: HistoryModuleId;
  modules: ReadonlyArray<HistoryModuleConfig>;
  onChangeModule: (moduleId: HistoryModuleId) => void;
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  exploredCount: number;
  totalChapters: number;
  onOpenJournal: () => void;
  onOpenPeople: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: AppView;
  label: string;
  icon: typeof Layers;
}> = [
  { id: 'timeline', label: 'Timeline', icon: Layers },
  { id: 'chapters', label: 'Chapters', icon: Compass },
  { id: 'atlas', label: 'Atlas', icon: Map },
  { id: 'threads', label: 'Threads', icon: GitFork },
];

export function Header({
  activeModule,
  modules,
  onChangeModule,
  activeView,
  onChangeView,
  exploredCount,
  totalChapters,
  onOpenJournal,
  onOpenPeople,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 bg-[var(--color-bg)]/95 backdrop-blur-xs border-b border-[var(--color-border)]">
      <div className="max-w-[1400px] mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-3">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangeView('timeline')}
          className="flex items-center gap-2 text-left shrink-0 cursor-pointer group"
          aria-label="The Long View, return to timeline"
        >
          <svg
            viewBox="0 0 28 28"
            className="w-7 h-7 shrink-0"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="24"
              height="24"
              fill="var(--color-surface)"
              stroke="var(--color-text)"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="14" r="7" fill="none" stroke="var(--color-accent)" strokeWidth="1.4" />
            <line x1="14" y1="4" x2="14" y2="24" stroke="var(--color-text)" strokeWidth="1" />
            <line x1="4" y1="14" x2="24" y2="14" stroke="var(--color-text)" strokeWidth="1" />
            <circle cx="14" cy="14" r="2.2" fill="var(--color-accent)" />
          </svg>
          <span className="hidden xl:inline font-editorial text-lg font-semibold tracking-tight text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors whitespace-nowrap">
            The Long View
          </span>
        </button>

        {/* Zone 2: Module Selector + Primary Section Navigation */}
        <div className="flex items-center gap-2 lg:gap-3 min-w-0">
          {/* Desktop Module Selector inline next to Timeline / Chapters / Atlas / Threads */}
          <div
            role="group"
            aria-label="History module selector"
            className="hidden lg:inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 shrink-0"
          >
            {modules.map((mod) => {
              const isSelected = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onChangeModule(mod.id)}
                  aria-pressed={isSelected}
                  className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg)]/70'
                  }`}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="hidden lg:block h-5 w-px bg-[var(--color-border)] shrink-0"
          />

          <nav
            aria-label="Primary sections"
            className="flex items-center gap-0.5 sm:gap-1.5 min-w-0"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeView(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-1 sm:px-3 py-2 text-[11px] sm:text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--color-text)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0 hidden md:inline" aria-hidden="true" />
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1 right-1 sm:left-2.5 sm:right-2.5 h-[2px] bg-[var(--color-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Zone 3: Theme Toggle + Reading Journal CTA */}
        <div className="shrink-0 flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={
              isDark
                ? 'Dark mode active — switch to light mode'
                : 'Light mode active — switch to dark mode'
            }
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center gap-1.5 h-7 w-7 sm:h-8 sm:w-auto sm:px-2.5 rounded-lg text-xs font-medium border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors whitespace-nowrap cursor-pointer"
          >
            {isDark ? (
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M16.2 12.2A6.5 6.5 0 0 1 7.8 3.8a6.5 6.5 0 1 0 8.4 8.4Z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <circle cx="10" cy="10" r="3.5" />
                <line x1="10" y1="2.2" x2="10" y2="4.1" />
                <line x1="10" y1="15.9" x2="10" y2="17.8" />
                <line x1="2.2" y1="10" x2="4.1" y2="10" />
                <line x1="15.9" y1="10" x2="17.8" y2="10" />
                <line x1="4.5" y1="4.5" x2="5.85" y2="5.85" />
                <line x1="14.15" y1="14.15" x2="15.5" y2="15.5" />
                <line x1="15.5" y1="4.5" x2="14.15" y2="5.85" />
                <line x1="5.85" y1="14.15" x2="4.5" y2="15.5" />
              </svg>
            )}
            <span className="hidden xl:inline">{isDark ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPeople}
            aria-label="Open People index"
            title="People index"
            className="inline-flex items-center gap-1 sm:gap-2 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">People</span>
          </button>

          <button
            type="button"
            onClick={onOpenJournal}
            aria-label={`Open Reading Journal (${exploredCount} of ${totalChapters} chapters explored)`}
            className="inline-flex items-center gap-1 sm:gap-2 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-[var(--color-inverted-bg)] bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
          >
            <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Journal</span>
            <span className="tabular-dates text-[11px] opacity-90">
              {exploredCount}/{totalChapters}
            </span>
          </button>
        </div>
      </div>

      {/* Compact Mobile & Tablet Module Selector Strip */}
      <div className="lg:hidden border-t border-[var(--color-border-soft)] bg-[var(--color-surface)]/90 px-3 py-1.5">
        <div
          role="group"
          aria-label="History module selector"
          className="max-w-[1400px] mx-auto flex items-center justify-start gap-1.5 overflow-x-auto archival-scroll"
        >
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold whitespace-nowrap shrink-0 mr-0.5">
            History:
          </span>
          {modules.map((mod) => {
            const isSelected = activeModule === mod.id;
            return (
              <button
                key={`mobile-${mod.id}`}
                type="button"
                onClick={() => onChangeModule(mod.id)}
                aria-pressed={isSelected}
                className={`px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)]'
                    : 'bg-[var(--color-bg)] text-[var(--color-text)] border border-[var(--color-border)]'
                }`}
              >
                {mod.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
