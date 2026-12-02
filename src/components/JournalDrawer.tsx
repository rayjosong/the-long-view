import { useEffect, useState } from 'react';
import type {
  EraPresetId,
  HistoryModuleConfig,
  HistoryModuleId,
  ThreadCategoryId,
  UserProgressState,
} from '../types/history.ts';
import {
  getEraExplorationBreakdown,
  getProgressSummary,
  getReadingStats,
  getRecentlyReadChapters,
  getWeeklyGoalProgress,
  matchesJournalQuery,
} from '../utils/progressStore.ts';
import { EraRadarChart } from './EraRadarChart.tsx';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Layers,
  Lock,
  Minus,
  Plus,
  Search,
  Target,
  Trash2,
  X,
} from 'lucide-react';

type JournalTab = 'journal' | 'insights';

interface JournalDrawerProps {
  open: boolean;
  activeModule: HistoryModuleId;
  moduleConfig: HistoryModuleConfig;
  modules: ReadonlyArray<HistoryModuleConfig>;
  progressByModule: Record<HistoryModuleId, UserProgressState>;
  onSelectModule: (moduleId: HistoryModuleId) => void;
  onSelectEra?: (eraId: EraPresetId) => void;
  onClose: () => void;
  onJumpToChapter: (chapterNumber: number) => void;
  onJumpToThread?: (threadId: ThreadCategoryId) => void;
  onUpdateWeeklyGoal: (targetChapters: number) => void;
  onResetProgress: () => void;
}

const GOAL_PRESETS = [3, 5, 7, 10] as const;

export function JournalDrawer({
  open,
  activeModule,
  moduleConfig,
  modules,
  progressByModule,
  onSelectModule,
  onSelectEra,
  onClose,
  onJumpToChapter,
  onJumpToThread,
  onUpdateWeeklyGoal,
  onResetProgress,
}: JournalDrawerProps) {
  const [activeTab, setActiveTab] = useState<JournalTab>('journal');
  const [selectedEraId, setSelectedEraId] = useState<EraPresetId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!open) {
      setSearchQuery('');
      setConfirmClear(false);
      setActiveTab('journal');
      setSelectedEraId(null);
    }
  }, [open]);

  useEffect(() => {
    setSelectedEraId(null);
  }, [activeModule]);

  if (!open) return null;

  const progress = progressByModule[activeModule];
  const { chapters, threads, eraPresets } = moduleConfig;
  const totalChapters = chapters.length;
  const getModuleChapter = (num: number) =>
    chapters.find((c) => c.number === num) ?? chapters[0];

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const summary = getProgressSummary(progress);
  const weeklyGoalProgress = getWeeklyGoalProgress(
    progress,
    Date.now(),
    totalChapters
  );
  const readingStats = getReadingStats(
    progress,
    chapters,
    threads.map((t) => t.id)
  );
  const recentlyReadChapters = getRecentlyReadChapters(
    progress,
    3,
    totalChapters
  );
  const eraStats = getEraExplorationBreakdown(progress, chapters, eraPresets);
  const strongestEra =
    eraStats.reduce<(typeof eraStats)[number] | null>((best, item) => {
      if (item.exploredCount === 0) return best;
      if (!best || item.percent > best.percent || (item.percent === best.percent && item.exploredCount > best.exploredCount)) {
        return item;
      }
      return best;
    }, null);
  const nextSuggestedEra =
    eraStats
      .filter((item) => item.exploredCount < item.totalCount)
      .sort((a, b) => a.percent - b.percent || a.exploredCount - b.exploredCount)[0] ??
    null;
  const focusedEra =
    eraStats.find((e) => e.eraId === selectedEraId) ??
    strongestEra ??
    eraStats[0] ??
    null;
  const focusedNextChapter = focusedEra
    ? focusedEra.chapterNumbers.find(
        (num) => !focusedEra.exploredChapterNumbers.includes(num)
      ) ?? focusedEra.chapterNumbers[0]
    : null;
  const noteEntries = Object.entries(progress.notes)
    .map(([k, v]) => ({ chapterNumber: Number(k), text: v }))
    .sort((a, b) => a.chapterNumber - b.chapterNumber);

  const filteredRecentChapters = recentlyReadChapters.filter((chNum) =>
    matchesJournalQuery(
      getModuleChapter(chNum),
      trimmedQuery,
      progress.notes[chNum]
    )
  );
  const filteredExploredChapters = progress.exploredChapters.filter((chNum) =>
    matchesJournalQuery(
      getModuleChapter(chNum),
      trimmedQuery,
      progress.notes[chNum]
    )
  );
  const filteredNoteEntries = noteEntries.filter((entry) =>
    matchesJournalQuery(
      getModuleChapter(entry.chapterNumber),
      trimmedQuery,
      entry.text
    )
  );

  const totalMatches =
    filteredRecentChapters.length +
    filteredExploredChapters.length +
    filteredNoteEntries.length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--color-backdrop)] backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Reading Journal and Progress"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[var(--color-bg)] border-l border-[var(--color-border-ink)] h-full flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-surface)]">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
              {moduleConfig.label} · Saved Locally
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[var(--color-text)]">
              Reading Journal
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Reading Journal"
            className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Tab Navigation: Journal | Insights */}
        <div
          role="tablist"
          aria-label="Journal views"
          className="px-5 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
            <button
              type="button"
              role="tab"
              id="journal-tab-journal"
              aria-selected={activeTab === 'journal'}
              aria-controls="journal-panel-journal"
              onClick={() => setActiveTab('journal')}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'journal'
                  ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Journal
            </button>
            <button
              type="button"
              role="tab"
              id="journal-tab-insights"
              aria-selected={activeTab === 'insights'}
              aria-controls="journal-panel-insights"
              onClick={() => setActiveTab('insights')}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'insights'
                  ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              Insights
            </button>
          </div>
        </div>

        {activeTab === 'journal' ? (
          <>
        {/* Drawer Search Bar */}
        <div className="px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="relative flex items-center">
            <Search
              className="w-3.5 h-3.5 text-[var(--color-text-subtle)] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter history, chapters & notes by title or keyword..."
              aria-label="Search reading history, explored chapters, and margin notes"
              className="w-full pl-8 pr-8 py-2 rounded-lg text-xs bg-[var(--color-surface)] border border-[var(--color-border-strong)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-accent)] transition-colors"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear journal search"
                className="absolute right-2 p-1 text-[var(--color-text-subtle)] hover:text-[var(--color-text)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {isSearching && (
            <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--color-text-muted)]">
              <span className="tabular-dates">
                {totalMatches} matching {totalMatches === 1 ? 'entry' : 'entries'} for “{trimmedQuery}”
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[var(--color-accent)] hover:underline font-medium cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 divide-x divide-[var(--color-border)] border-b border-[var(--color-border)] bg-[var(--color-bg)]">
          <div className="p-3.5 text-center">
            <div className="tabular-dates text-xl font-semibold text-[var(--color-text)]">
              {summary.exploredCount}/{totalChapters}
            </div>
            <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Chapters Read</div>
          </div>
          <div className="p-3.5 text-center">
            <div className="tabular-dates text-xl font-semibold text-[var(--color-accent)]">
              {summary.totalInspectedNodes}
            </div>
            <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Nodes Inspected</div>
          </div>
          <div className="p-3.5 text-center">
            <div className="tabular-dates text-xl font-semibold text-[var(--color-forest)]">
              {summary.notesCount}
            </div>
            <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">Margin Notes</div>
          </div>
        </div>

        {/* Body */}
        <div
          id="journal-panel-journal"
          role="tabpanel"
          aria-labelledby="journal-tab-journal"
          className="flex-1 overflow-y-auto archival-scroll p-5 space-y-6"
        >
          {/* Progress Across All 4 History Modules */}
          {!isSearching && (
            <section aria-label="Progress by history module">
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                Progress by Module
              </h3>
              <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                {modules.map((mod) => {
                  const modProg = progressByModule[mod.id];
                  const count = modProg?.exploredChapters.length ?? 0;
                  const total = mod.chapters.length;
                  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                  const isCurrent = mod.id === activeModule;
                  const modNotes = Object.keys(modProg?.notes ?? {}).length;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        onSelectModule(mod.id);
                        setConfirmClear(false);
                      }}
                      aria-pressed={isCurrent}
                      className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)]'
                          : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold">{mod.label}</span>
                        <span
                          className={`tabular-dates font-semibold ${
                            isCurrent
                              ? 'text-[var(--color-ochre-highlight)]'
                              : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {count} of {total}
                          {modNotes > 0 ? ` · ${modNotes} note${modNotes === 1 ? '' : 's'}` : ''}
                        </span>
                      </div>
                      <div
                        className={`mt-1.5 h-1.5 w-full rounded-full overflow-hidden ${
                          isCurrent
                            ? 'bg-[var(--color-selected-text)]/20'
                            : 'bg-[var(--color-bg)] border border-[var(--color-border)]'
                        }`}
                      >
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isCurrent
                              ? 'var(--color-ochre-highlight)'
                              : 'var(--color-accent)',
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {isSearching && totalMatches === 0 && (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center">
              <p className="font-editorial text-base font-semibold text-[var(--color-text)]">
                No matches in your journal
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                No recently read chapters, explored bookmarks, or margin notes in {moduleConfig.label} matched “{trimmedQuery}”.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Weekly Reading Goal Setter & Progress Ring */}
          {!isSearching && (() => {
            const ringRadius = 33;
            const ringCircumference = 2 * Math.PI * ringRadius;
            const ringOffset =
              ringCircumference * (1 - weeklyGoalProgress.percent / 100);
            const ringStroke = weeklyGoalProgress.goalMet
              ? 'var(--color-forest)'
              : 'var(--color-accent)';

            return (
              <section aria-label="Weekly reading goal">
                <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  Reading Goal
                </h3>
                <div className="rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] p-4 space-y-3.5">
                  <div className="flex items-center gap-4">
                    <div
                      className="relative w-20 h-20 shrink-0"
                      role="progressbar"
                      aria-label="Weekly reading goal progress"
                      aria-valuenow={weeklyGoalProgress.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90 block">
                        <circle
                          cx="40"
                          cy="40"
                          r={ringRadius}
                          fill="var(--color-bg)"
                          stroke="var(--color-border)"
                          strokeWidth="6"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r={ringRadius}
                          fill="none"
                          stroke={ringStroke}
                          strokeWidth="6"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                          strokeLinecap="butt"
                          className="transition-[stroke-dashoffset] duration-300"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                        <span className="tabular-dates text-sm font-semibold text-[var(--color-text)] leading-none">
                          {weeklyGoalProgress.percent}%
                        </span>
                        <span className="text-[9.5px] uppercase tracking-[0.1em] text-[var(--color-text-subtle)] mt-0.5">
                          this wk
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      {weeklyGoalProgress.goalMet ? (
                        <p className="font-editorial text-base font-semibold text-[var(--color-forest)] leading-snug">
                          Weekly goal reached
                        </p>
                      ) : (
                        <p className="font-editorial text-base font-semibold text-[var(--color-text)] leading-snug">
                          <span className="tabular-dates text-[var(--color-accent)]">
                            {weeklyGoalProgress.remaining}
                          </span>{' '}
                          {weeklyGoalProgress.remaining === 1 ? 'chapter' : 'chapters'} left to go
                        </p>
                      )}
                      <p className="mt-1 text-xs text-[var(--color-text-muted)] tabular-dates">
                        {weeklyGoalProgress.completedThisWeek} of {weeklyGoalProgress.goal}{' '}
                        explored in the last 7 days
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-[var(--color-text-muted)] font-medium">
                        Weekly target:
                      </span>
                      <div
                        className="inline-flex items-center rounded-lg overflow-hidden border border-[var(--color-border-ink)] bg-[var(--color-bg)]"
                        role="group"
                        aria-label="Adjust weekly chapter goal"
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateWeeklyGoal(weeklyGoalProgress.goal - 1)}
                          disabled={weeklyGoalProgress.goal <= 1}
                          aria-label="Decrease weekly reading goal"
                          className="px-2 py-1 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={totalChapters}
                          value={weeklyGoalProgress.goal}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (Number.isFinite(val) && val >= 1) {
                              onUpdateWeeklyGoal(val);
                            }
                          }}
                          aria-label="Weekly target chapters"
                          className="w-11 text-center text-xs tabular-dates font-semibold text-[var(--color-text)] bg-transparent border-x border-[var(--color-border)] py-1"
                        />
                        <button
                          type="button"
                          onClick={() => onUpdateWeeklyGoal(weeklyGoalProgress.goal + 1)}
                          disabled={weeklyGoalProgress.goal >= totalChapters}
                          aria-label="Increase weekly reading goal"
                          className="px-2 py-1 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div
                      className="inline-flex items-center gap-1"
                      role="group"
                      aria-label="Weekly goal presets"
                    >
                      {GOAL_PRESETS.map((preset) => {
                        const active = weeklyGoalProgress.goal === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => onUpdateWeeklyGoal(preset)}
                            aria-pressed={active}
                            className={`px-2 py-1 rounded text-[11px] tabular-dates border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)] border-[var(--color-accent)] font-semibold'
                                : 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-border-ink)]'
                            }`}
                          >
                            {preset}/wk
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>
            );
          })()}

          {/* Reading Stats Widget */}
          {!isSearching && (
            <section aria-label="Reading stats">
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-[var(--color-slate)]" aria-hidden="true" />
                Reading Stats
              </h3>
              <div className="rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="tabular-dates text-2xl font-semibold text-[var(--color-text)]">
                      {readingStats.exploredPercent}%
                    </div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      Chapters Explored ({readingStats.exploredCount}/{readingStats.totalChapters})
                    </div>
                  </div>
                  <div className="border-l border-[var(--color-border)] pl-4">
                    <div className="tabular-dates text-2xl font-semibold text-[var(--color-accent)]">
                      {readingStats.unlockedThreadCount}/{readingStats.totalThreadCount}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                      Breakthrough Threads Unlocked
                    </div>
                  </div>
                </div>

                <div>
                  <div
                    className="h-2 w-full rounded-full bg-[var(--color-bg)] border border-[var(--color-border-strong)] overflow-hidden"
                    role="progressbar"
                    aria-label="Percentage of chapters explored"
                    aria-valuenow={readingStats.exploredPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full transition-all duration-200"
                      style={{
                        width: `${readingStats.exploredPercent}%`,
                        backgroundColor:
                          readingStats.exploredPercent === 100
                            ? 'var(--color-forest)'
                            : 'var(--color-accent)',
                      }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-border)]">
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold mb-2">
                    Breakthrough Threads
                  </p>
                  <div className="divide-y divide-[var(--color-border-subtle)] rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg)]">
                    {threads.map((thread) => {
                      const unlocked = readingStats.unlockedThreads.includes(thread.id);
                      return (
                        <button
                          key={thread.id}
                          type="button"
                          onClick={() => {
                            if (onJumpToThread) {
                              onJumpToThread(thread.id);
                              onClose();
                            }
                          }}
                          disabled={!onJumpToThread}
                          className="w-full text-left px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[var(--color-surface-elevated)] transition-colors cursor-pointer disabled:cursor-default"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {unlocked ? (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: thread.color }}
                                aria-hidden="true"
                              />
                            ) : (
                              <Lock
                                className="w-3.5 h-3.5 shrink-0 text-[var(--color-text-subtle)]"
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={
                                unlocked
                                  ? 'font-medium text-[var(--color-text)]'
                                  : 'text-[var(--color-text-subtle)]'
                              }
                            >
                              {thread.label}
                            </span>
                          </span>
                          <span
                            className={`text-[10.5px] tabular-dates shrink-0 ${
                              unlocked
                                ? 'text-[var(--color-forest)] font-medium'
                                : 'text-[var(--color-text-subtle)]'
                            }`}
                          >
                            {unlocked ? 'Unlocked' : 'Locked'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Recently Read (Last 3 Accessed Chapters) */}
          {(!isSearching || filteredRecentChapters.length > 0) && (
            <section aria-label="Recently read chapters">
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                Recently Read{isSearching ? ` (${filteredRecentChapters.length})` : ''}
              </h3>
              {filteredRecentChapters.length === 0 ? (
                <p className="text-xs text-[var(--color-text-muted)] rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-3">
                  Open any chapter from the Timeline, Chapters view, Atlas, or Threads and your last 3 chapters will appear here to resume right where you left off.
                </p>
              ) : (
                <nav aria-label="Recently read chapter links" className="space-y-2.5">
                  {(() => {
                    const latestChNum = filteredRecentChapters[0];
                    const latestCh = getModuleChapter(latestChNum);
                    const latestExplored =
                      progress.exploredChapters.includes(latestChNum);
                    const earlierChapters = filteredRecentChapters.slice(1);

                    return (
                      <>
                        <a
                          href={`#chapter-${latestChNum}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onJumpToChapter(latestChNum);
                            onClose();
                          }}
                          className="group block rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-bg)] p-4 transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.15em] font-semibold text-[var(--color-accent)]">
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              Continue Reading
                            </span>
                            <span className="tabular-dates text-[var(--color-text-muted)] font-medium">
                              Ch.{String(latestChNum).padStart(2, '0')} · {latestCh.dateLabel}
                            </span>
                          </div>

                          <div className="font-editorial text-base font-semibold text-[var(--color-text)] mt-1.5 leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                            {latestCh.title}
                          </div>

                          <p className="mt-1 text-xs text-[var(--color-text-muted)] line-clamp-2 leading-relaxed">
                            {latestCh.summary}
                          </p>

                          <div className="mt-3 px-3 py-2 rounded-lg bg-[var(--color-accent)] group-hover:bg-[var(--color-inverted-bg)] text-[var(--color-accent-text)] group-hover:text-[var(--color-inverted-text)] transition-colors flex items-center justify-between gap-2 text-xs font-medium">
                            <span>
                              Continue Reading · Ch. {latestChNum}
                              {latestExplored ? ' (Explored)' : ''}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </div>
                        </a>

                        {earlierChapters.length > 0 && (
                          <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                            {earlierChapters.map((chNum) => {
                              const ch = getModuleChapter(chNum);
                              const isExplored =
                                progress.exploredChapters.includes(chNum);
                              return (
                                <a
                                  key={chNum}
                                  href={`#chapter-${chNum}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    onJumpToChapter(chNum);
                                    onClose();
                                  }}
                                  className="w-full text-left px-3.5 py-2.5 transition-colors hover:bg-[var(--color-surface-elevated)] flex items-start justify-between gap-3 cursor-pointer"
                                >
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-xs font-medium text-[var(--color-text)] leading-snug break-words">
                                      <span className="tabular-dates text-[var(--color-text-subtle)] font-semibold mr-2">
                                        Ch.{String(chNum).padStart(2, '0')}
                                      </span>
                                      {ch.title}
                                    </span>
                                    <span className="block text-[10.5px] text-[var(--color-text-muted)] tabular-dates mt-0.5">
                                      {ch.dateLabel}
                                      {isExplored ? ' · Explored' : ''}
                                    </span>
                                  </span>
                                  <span className="text-[11px] font-medium text-[var(--color-accent)] shrink-0 whitespace-nowrap pt-0.5">
                                    Resume →
                                  </span>
                                </a>
                              );
                            })}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </nav>
              )}
            </section>
          )}

          {/* Explored Chapters */}
          {(!isSearching || filteredExploredChapters.length > 0) && (
            <section>
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-forest)]" aria-hidden="true" />
                Explored Chapters{isSearching ? ` (${filteredExploredChapters.length})` : ''}
              </h3>
              {filteredExploredChapters.length === 0 ? (
                <p className="text-xs text-[var(--color-text-muted)] rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-3">
                  No chapters marked explored yet. Open any chapter and click “Mark Explored” to track your journey across history.
                </p>
              ) : (
                <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                  {filteredExploredChapters.map((chNum) => {
                    const ch = getModuleChapter(chNum);
                    return (
                      <button
                        key={chNum}
                        type="button"
                        onClick={() => {
                          onJumpToChapter(chNum);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-[var(--color-surface-elevated)] flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-medium text-[var(--color-text)] leading-snug break-words">
                          <span className="tabular-dates text-[var(--color-text-subtle)] mr-2">
                            Ch.{String(chNum).padStart(2, '0')}
                          </span>
                          {ch.title}
                        </span>
                        <span className="text-[11px] text-[var(--color-accent)] shrink-0 pt-0.5">
                          Open →
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Saved Margin Notes */}
          {(!isSearching || filteredNoteEntries.length > 0) && (
            <section>
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[var(--color-ochre)]" aria-hidden="true" />
                Personal Margin Notes{isSearching ? ` (${filteredNoteEntries.length})` : ''}
              </h3>
              {filteredNoteEntries.length === 0 ? (
                <p className="text-xs text-[var(--color-text-muted)] rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-3">
                  Your notes written inside any chapter appear here automatically and stay saved in this browser.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredNoteEntries.map((entry) => {
                    const ch = getModuleChapter(entry.chapterNumber);
                    return (
                      <div
                        key={entry.chapterNumber}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--color-border)]">
                          <span className="text-xs font-semibold text-[var(--color-text)] leading-snug">
                            Ch. {entry.chapterNumber}: {ch.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onJumpToChapter(entry.chapterNumber);
                              onClose();
                            }}
                            className="text-[11px] text-[var(--color-slate)] hover:underline shrink-0 cursor-pointer"
                          >
                            Jump →
                          </button>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-text)] whitespace-pre-wrap">
                          {entry.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
          </>
        ) : (
          <div
            id="journal-panel-insights"
            role="tabpanel"
            aria-labelledby="journal-tab-insights"
            className="flex-1 overflow-y-auto archival-scroll p-5 space-y-5"
          >
            {/* Compact Module Switcher inside Insights */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold">
                  Active Module
                </span>
                <span className="tabular-dates text-[11px] font-semibold text-[var(--color-accent)]">
                  {readingStats.exploredCount} of {readingStats.totalChapters} ({readingStats.exploredPercent}%)
                </span>
              </div>
              <div
                className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)]"
                role="group"
                aria-label="Switch history module for Insights"
              >
                {modules.map((mod) => {
                  const isCurrent = mod.id === activeModule;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        onSelectModule(mod.id);
                        setConfirmClear(false);
                      }}
                      aria-pressed={isCurrent}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
                      }`}
                    >
                      {mod.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Era Exploration Radar Chart Card */}
            <section
              aria-label="Historical era exploration radar chart"
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <h3 className="font-editorial text-base font-semibold text-[var(--color-text)] leading-snug">
                    Era Exploration Radar
                  </h3>
                  <p className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                    Percentage of chapters explored across {eraStats.length} historical eras in{' '}
                    <span className="font-medium text-[var(--color-text)]">{moduleConfig.label}</span>
                  </p>
                </div>
              </div>

              <div className="mt-2">
                <EraRadarChart
                  data={eraStats}
                  moduleLabel={moduleConfig.label}
                  selectedEraId={focusedEra?.eraId ?? null}
                  onSelectEra={(eraId) => setSelectedEraId(eraId)}
                />
              </div>

              {/* Focused Era Inspector Callout */}
              {focusedEra && (
                <div className="mt-2 pt-3 border-t border-[var(--color-border)] flex flex-col gap-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: focusedEra.accent }}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold text-[var(--color-text)] leading-snug">
                          {focusedEra.label}
                        </span>
                      </div>
                      <p className="tabular-dates text-[11px] text-[var(--color-text-subtle)] mt-0.5 pl-4">
                        {focusedEra.dateRange}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className="tabular-dates text-sm font-semibold leading-tight"
                        style={{
                          color:
                            focusedEra.percent > 0
                              ? focusedEra.accent
                              : 'var(--color-text-muted)',
                        }}
                      >
                        {focusedEra.percent}%
                      </div>
                      <div className="tabular-dates text-[10.5px] text-[var(--color-text-muted)]">
                        {focusedEra.exploredCount} of {focusedEra.totalCount} ch.
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {focusedNextChapter != null && (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToChapter(focusedNextChapter);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
                      >
                        {focusedEra.exploredCount < focusedEra.totalCount
                          ? `Explore Ch. ${focusedNextChapter}`
                          : `Revisit Ch. ${focusedNextChapter}`}
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    )}
                    {onSelectEra && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectEra(focusedEra.eraId);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                      >
                        Filter View to Era
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* Compact Strongest & Next Focus Summary Tiles */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold">
                  Most Explored
                </p>
                {strongestEra ? (
                  <>
                    <p className="text-xs font-semibold text-[var(--color-text)] mt-1 leading-snug">
                      {strongestEra.label}
                    </p>
                    <p className="tabular-dates text-[11px] text-[var(--color-text-muted)] mt-1">
                      {strongestEra.percent}% · {strongestEra.exploredCount}/{strongestEra.totalCount} chapters
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[var(--color-text-muted)] mt-1 leading-snug">
                    Mark chapters explored to map your era coverage.
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold">
                  Suggested Next
                </p>
                {nextSuggestedEra ? (
                  <button
                    type="button"
                    onClick={() => {
                      const nextCh =
                        nextSuggestedEra.chapterNumbers.find(
                          (n) => !nextSuggestedEra.exploredChapterNumbers.includes(n)
                        ) ?? nextSuggestedEra.chapterNumbers[0];
                      if (nextCh != null) {
                        onJumpToChapter(nextCh);
                        onClose();
                      }
                    }}
                    className="w-full text-left mt-1 group cursor-pointer"
                  >
                    <p className="text-xs font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                      {nextSuggestedEra.label}
                    </p>
                    <p className="tabular-dates text-[11px] text-[var(--color-accent)] mt-1 inline-flex items-center gap-1 font-medium">
                      {nextSuggestedEra.totalCount - nextSuggestedEra.exploredCount} left · Open
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </p>
                  </button>
                ) : (
                  <p className="text-xs font-semibold text-[var(--color-forest)] mt-1 leading-snug">
                    All eras 100% explored
                  </p>
                )}
              </div>
            </div>

            {/* Era-by-Era Breakdown List */}
            <section aria-label="Era exploration breakdown">
              <h3 className="text-xs uppercase tracking-[0.15em] text-[var(--color-text-subtle)] font-semibold mb-2.5 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                Coverage by Era
              </h3>
              <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                {eraStats.map((era) => {
                  const isSelected = focusedEra?.eraId === era.eraId;
                  return (
                    <button
                      key={era.eraId}
                      type="button"
                      onClick={() => setSelectedEraId(era.eraId)}
                      onMouseEnter={() => setSelectedEraId(era.eraId)}
                      aria-pressed={isSelected}
                      className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--color-surface-elevated)]'
                          : 'hover:bg-[var(--color-surface-subtle)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: era.accent }}
                              aria-hidden="true"
                            />
                            <span className="text-xs font-semibold text-[var(--color-text)] leading-snug">
                              {era.label}
                            </span>
                          </div>
                          <p className="tabular-dates text-[10.5px] text-[var(--color-text-subtle)] pl-4 mt-0.5">
                            {era.dateRange}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="tabular-dates text-xs font-semibold text-[var(--color-text)]">
                            {era.percent}%
                          </span>
                          <span className="tabular-dates text-[11px] text-[var(--color-text-muted)] ml-1.5">
                            ({era.exploredCount}/{era.totalCount})
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 ml-4 h-1.5 rounded-full overflow-hidden bg-[var(--color-bg)] border border-[var(--color-border)]">
                        <div
                          className="h-full transition-all duration-300"
                          style={{
                            width: `${era.percent}%`,
                            backgroundColor: era.accent,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Footer with Inline Two-Step Confirmation Before Clearing Saved Progress */}
        <div className="px-5 py-3.5 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          {confirmClear ? (
            <div
              role="alert"
              className="rounded-lg border border-[var(--color-accent)] bg-[var(--color-bg)] p-3 space-y-2.5"
            >
              <div className="flex items-start gap-2 text-xs text-[var(--color-text)]">
                <AlertTriangle
                  className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="leading-snug">
                  Clear all explored chapters, inspected diagram nodes, and saved margin notes for{' '}
                  <span className="font-semibold">{moduleConfig.label}</span>? Other modules remain untouched.
                </p>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-ink)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-accent)] text-[var(--color-accent-text)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  Confirm Clear
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-subtle)] hover:text-[var(--color-accent)] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Clear Saved Progress
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
