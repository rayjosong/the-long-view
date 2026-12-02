import { useCallback, useEffect, useState } from 'react';
import type {
  AppView,
  CrossModuleLink,
  EraPresetId,
  HistoryModuleId,
  RegionalLaneId,
  ThemeId,
  ThreadCategoryId,
  TimelineOrientation,
  TimelineScaleMode,
  UserProgressState,
  UserViewState,
} from './types/history.ts';
import {
  HISTORY_MODULES,
  HISTORY_MODULE_LIST,
  MODULE_ORDER,
  getChapterForModule,
  getModuleConfig,
} from './data/modules.ts';
import { getAdjacentEra, getChaptersForEra } from './utils/timelineMath.ts';
import { isEditableTarget, resolveEraShortcutIndex } from './utils/keyboard.ts';
import {
  ACTIVE_MODULE_STORAGE_KEY,
  createDefaultViewStateForModule,
  createInitialProgress,
  getProgressStorageKey,
  getViewStateStorageKey,
  parseActiveModule,
  parseProgressState,
  parseViewStateForModule,
  recordChapterVisit,
  recordDiagramInspection,
  toggleChapterExplored,
  updateChapterNote,
  updateWeeklyGoal,
} from './utils/progressStore.ts';
import type { MultiModuleSearchResult } from './utils/search.ts';
import { parseChapterLink } from './utils/chapterLink.ts';
import { getPerson } from './data/people.ts';
import { Header } from './components/Header.tsx';
import { GlobalEraBar } from './components/GlobalEraBar.tsx';
import { TimelineView } from './components/TimelineView.tsx';
import { ChapterView } from './components/ChapterView.tsx';
import { AtlasView } from './components/AtlasView.tsx';
import { ConceptGraphView } from './components/ConceptGraphView.tsx';
import { JournalDrawer } from './components/JournalDrawer.tsx';
import { ShortcutsModal } from './components/ShortcutsModal.tsx';
import { GlobalSearchModal } from './components/GlobalSearchModal.tsx';
import { PeopleIndexModal } from './components/PeopleIndexModal.tsx';
import { PersonModal } from './components/PersonModal.tsx';
import {
  type ThemeMode,
  applyThemeToDocument,
  getStoredTheme,
  persistTheme,
  resolveInitialTheme,
} from './utils/theme.ts';

function loadAllProgress(): Record<HistoryModuleId, UserProgressState> {
  const result = {} as Record<HistoryModuleId, UserProgressState>;
  for (const modId of MODULE_ORDER) {
    const config = HISTORY_MODULES[modId];
    if (typeof window === 'undefined') {
      result[modId] = createInitialProgress();
    } else {
      result[modId] = parseProgressState(
        window.localStorage.getItem(getProgressStorageKey(modId)),
        config.chapters.length
      );
    }
  }
  return result;
}

function getInitialChapterLink() {
  if (typeof window === 'undefined') return null;
  return parseChapterLink(window.location.search);
}

function loadAllViewStates(): Record<HistoryModuleId, UserViewState> {
  const result = {} as Record<HistoryModuleId, UserViewState>;
  const isCompact =
    typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  const directLink = getInitialChapterLink();
  for (const modId of MODULE_ORDER) {
    const config = HISTORY_MODULES[modId];
    if (typeof window === 'undefined') {
      result[modId] = createDefaultViewStateForModule(config, false);
    } else {
      result[modId] = parseViewStateForModule(
        window.localStorage.getItem(getViewStateStorageKey(modId)),
        config,
        isCompact
      );
    }
    if (directLink && directLink.moduleId === modId) {
      result[modId] = {
        ...result[modId],
        activeView: 'chapters',
        activeEra: 'all',
        activeChapterNumber: directLink.chapterNumber,
      };
    }
  }
  return result;
}

export default function App() {
  const [activeModule, setActiveModule] = useState<HistoryModuleId>(() => {
    if (typeof window === 'undefined') return 'little-history';
    const directLink = getInitialChapterLink();
    if (directLink) return directLink.moduleId;
    return parseActiveModule(
      window.localStorage.getItem(ACTIVE_MODULE_STORAGE_KEY)
    );
  });

  const [progressByModule, setProgressByModule] =
    useState<Record<HistoryModuleId, UserProgressState>>(loadAllProgress);

  const [viewStateByModule, setViewStateByModule] =
    useState<Record<HistoryModuleId, UserViewState>>(loadAllViewStates);

  const [eastAsiaStopId, setEastAsiaStopId] = useState<string | null>(null);
  const [journalOpen, setJournalOpen] = useState<boolean>(false);
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [peopleIndexOpen, setPeopleIndexOpen] = useState<boolean>(false);
  const [openPersonId, setOpenPersonId] = useState<string | null>(null);
  const [focusedReading, setFocusedReading] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>(() => resolveInitialTheme());

  // Sync theme attribute to <html> whenever theme changes
  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Follow device prefers-color-scheme only until the user picks a theme manually
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (e: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }
    mediaQuery.addListener(handleSystemChange);
    return () => mediaQuery.removeListener(handleSystemChange);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      persistTheme(next);
      return next;
    });
  }, []);

  const moduleConfig = getModuleConfig(activeModule);
  const progress = progressByModule[activeModule];
  const viewState = viewStateByModule[activeModule];
  const isFocusModeActive =
    focusedReading && viewState.activeView === 'chapters';

  // Exit Focused Reading Mode automatically if user navigates away from Chapters
  useEffect(() => {
    if (viewState.activeView !== 'chapters' && focusedReading) {
      setFocusedReading(false);
    }
  }, [viewState.activeView, focusedReading]);

  // Persist active module selection
  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_MODULE_STORAGE_KEY, activeModule);
    } catch {
      // Ignore storage quota or private-mode restrictions gracefully
    }
  }, [activeModule]);

  // Persist each module's progress independently to its own localStorage key
  useEffect(() => {
    try {
      for (const modId of MODULE_ORDER) {
        window.localStorage.setItem(
          getProgressStorageKey(modId),
          JSON.stringify(progressByModule[modId])
        );
      }
    } catch {
      // Ignore storage quota or private-mode restrictions gracefully
    }
  }, [progressByModule]);

  // Persist each module's view state independently to its own localStorage key
  useEffect(() => {
    try {
      for (const modId of MODULE_ORDER) {
        window.localStorage.setItem(
          getViewStateStorageKey(modId),
          JSON.stringify(viewStateByModule[modId])
        );
      }
    } catch {
      // Ignore storage quota or private-mode restrictions gracefully
    }
  }, [viewStateByModule]);

  const updateActiveViewState = useCallback(
    (updater: (prev: UserViewState) => UserViewState) => {
      setViewStateByModule((prevAll) => ({
        ...prevAll,
        [activeModule]: updater(prevAll[activeModule]),
      }));
    },
    [activeModule]
  );

  const updateActiveProgress = useCallback(
    (updater: (prev: UserProgressState) => UserProgressState) => {
      setProgressByModule((prevAll) => ({
        ...prevAll,
        [activeModule]: updater(prevAll[activeModule]),
      }));
    },
    [activeModule]
  );

  // Keep Recently Read synced whenever a chapter is actively viewed
  useEffect(() => {
    if (viewState.activeView === 'chapters') {
      const maxChapters = moduleConfig.chapters.length;
      setProgressByModule((prevAll) => {
        const current = prevAll[activeModule];
        const next = recordChapterVisit(
          current,
          viewState.activeChapterNumber,
          maxChapters
        );
        if (next === current) return prevAll;
        return { ...prevAll, [activeModule]: next };
      });
    }
  }, [
    activeModule,
    moduleConfig.chapters.length,
    viewState.activeView,
    viewState.activeChapterNumber,
  ]);

  const handleChangeModule = useCallback(
    (nextModule: HistoryModuleId) => {
      if (nextModule === activeModule) return;
      const currentView = viewStateByModule[activeModule].activeView;
      setActiveModule(nextModule);
      setViewStateByModule((prevAll) => ({
        ...prevAll,
        [nextModule]: {
          ...prevAll[nextModule],
          activeView: currentView,
        },
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeModule, viewStateByModule]
  );

  const handleSelectEra = useCallback(
    (eraId: EraPresetId) => {
      const chapters = moduleConfig.chapters;
      updateActiveViewState((prev) => {
        let nextChapter = prev.activeChapterNumber;
        if (eraId !== 'all') {
          const matchingChapters = getChaptersForEra(chapters, eraId);
          if (!matchingChapters.some((ch) => ch.number === nextChapter)) {
            nextChapter = matchingChapters[0]?.number ?? nextChapter;
          }
        }
        return {
          ...prev,
          activeEra: eraId,
          activeChapterNumber: nextChapter,
        };
      });
    },
    [moduleConfig.chapters, updateActiveViewState]
  );

  const handleChangeView = useCallback(
    (view: AppView) => {
      updateActiveViewState((prev) => ({ ...prev, activeView: view }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateActiveViewState]
  );

  const handleOpenChapter = useCallback(
    (chapterNumber: number) => {
      const maxChapters = moduleConfig.chapters.length;
      updateActiveViewState((prev) => ({
        ...prev,
        activeChapterNumber: chapterNumber,
        activeView: 'chapters',
      }));
      updateActiveProgress((prev) =>
        recordChapterVisit(prev, chapterNumber, maxChapters)
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [moduleConfig.chapters.length, updateActiveViewState, updateActiveProgress]
  );

  const handleJumpCrossModuleChapter = useCallback(
    (targetModuleId: HistoryModuleId, chapterNumber: number) => {
      const targetConfig = getModuleConfig(targetModuleId);
      const safeChapter = Math.max(
        1,
        Math.min(targetConfig.chapters.length, chapterNumber)
      );
      setActiveModule(targetModuleId);
      setViewStateByModule((prevAll) => ({
        ...prevAll,
        [targetModuleId]: {
          ...prevAll[targetModuleId],
          activeView: 'chapters',
          activeEra: 'all',
          activeChapterNumber: safeChapter,
        },
      }));
      setProgressByModule((prevAll) => ({
        ...prevAll,
        [targetModuleId]: recordChapterVisit(
          prevAll[targetModuleId],
          safeChapter,
          targetConfig.chapters.length
        ),
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleJumpCrossModuleLink = useCallback(
    (link: CrossModuleLink) => {
      const targetConfig = getModuleConfig(link.moduleId);
      setActiveModule(link.moduleId);
      if (link.threadId) {
        setViewStateByModule((prevAll) => ({
          ...prevAll,
          [link.moduleId]: {
            ...prevAll[link.moduleId],
            activeView: 'threads',
            focusedThread: link.threadId!,
          },
        }));
      } else if (link.chapterNumber) {
        const safeCh = Math.max(
          1,
          Math.min(targetConfig.chapters.length, link.chapterNumber)
        );
        setViewStateByModule((prevAll) => ({
          ...prevAll,
          [link.moduleId]: {
            ...prevAll[link.moduleId],
            activeView: 'chapters',
            activeEra: 'all',
            activeChapterNumber: safeCh,
          },
        }));
        setProgressByModule((prevAll) => ({
          ...prevAll,
          [link.moduleId]: recordChapterVisit(
            prevAll[link.moduleId],
            safeCh,
            targetConfig.chapters.length
          ),
        }));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleSelectSearchResult = useCallback(
    (item: MultiModuleSearchResult) => {
      if (item.kind === 'person') {
        setOpenPersonId(item.personId);
        return;
      }
      const targetConfig = getModuleConfig(item.moduleId);
      setActiveModule(item.moduleId);

      if (item.kind === 'chapter' || item.kind === 'note') {
        const safeCh = Math.max(
          1,
          Math.min(targetConfig.chapters.length, item.chapterNumber)
        );
        setViewStateByModule((prevAll) => ({
          ...prevAll,
          [item.moduleId]: {
            ...prevAll[item.moduleId],
            activeView: 'chapters',
            activeEra: 'all',
            activeChapterNumber: safeCh,
          },
        }));
        setProgressByModule((prevAll) => ({
          ...prevAll,
          [item.moduleId]: recordChapterVisit(
            prevAll[item.moduleId],
            safeCh,
            targetConfig.chapters.length
          ),
        }));
      } else if (item.kind === 'milestone') {
        const ev = targetConfig.timelineEvents.find(
          (e) => e.id === item.eventId
        );
        setViewStateByModule((prevAll) => {
          const prev = prevAll[item.moduleId];
          return {
            ...prevAll,
            [item.moduleId]: {
              ...prev,
              activeView: 'timeline',
              selectedEventId: item.eventId,
              activeEra:
                ev && prev.activeEra !== 'all' && prev.activeEra !== ev.era
                  ? 'all'
                  : prev.activeEra,
              activeThemes:
                ev &&
                prev.activeThemes.length > 0 &&
                !ev.themes.some((t) => prev.activeThemes.includes(t))
                  ? []
                  : prev.activeThemes,
            },
          };
        });
      } else if (item.kind === 'theme') {
        setViewStateByModule((prevAll) => ({
          ...prevAll,
          [item.moduleId]: {
            ...prevAll[item.moduleId],
            activeView: 'timeline',
            activeEra: 'all',
            activeThemes: [item.themeId],
          },
        }));
      } else if (item.kind === 'east-asia') {
        setEastAsiaStopId(item.stopId);
        setViewStateByModule((prevAll) => ({
          ...prevAll,
          church: {
            ...prevAll.church,
            activeView: 'threads',
            focusedThread: 'east-asia-church',
          },
        }));
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleChangeThemes = useCallback(
    (activeThemes: ThemeId[]) => {
      updateActiveViewState((prev) => ({ ...prev, activeThemes }));
    },
    [updateActiveViewState]
  );

  const handleChangeRegions = useCallback(
    (activeRegions: RegionalLaneId[]) => {
      updateActiveViewState((prev) => ({ ...prev, activeRegions }));
    },
    [updateActiveViewState]
  );

  const handleChangeOrientation = useCallback(
    (timelineOrientation: TimelineOrientation) => {
      updateActiveViewState((prev) => ({ ...prev, timelineOrientation }));
    },
    [updateActiveViewState]
  );

  const handleChangeScale = useCallback(
    (timelineScale: TimelineScaleMode) => {
      updateActiveViewState((prev) => ({ ...prev, timelineScale }));
    },
    [updateActiveViewState]
  );

  const handleChangeZoom = useCallback(
    (timelineZoom: number) => {
      updateActiveViewState((prev) => ({ ...prev, timelineZoom }));
    },
    [updateActiveViewState]
  );

  const handleSelectEventId = useCallback(
    (selectedEventId: string) => {
      updateActiveViewState((prev) => ({ ...prev, selectedEventId }));
    },
    [updateActiveViewState]
  );

  const handleChangeAtlasStop = useCallback(
    (atlasStopIndex: number) => {
      updateActiveViewState((prev) => ({ ...prev, atlasStopIndex }));
    },
    [updateActiveViewState]
  );

  const handleChangeThread = useCallback(
    (focusedThread: ThreadCategoryId | 'all') => {
      updateActiveViewState((prev) => ({ ...prev, focusedThread }));
    },
    [updateActiveViewState]
  );

  const handleJumpToThread = useCallback(
    (threadId: ThreadCategoryId) => {
      updateActiveViewState((prev) => ({
        ...prev,
        focusedThread: threadId,
        activeView: 'threads',
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateActiveViewState]
  );

  const handleToggleExplored = useCallback(
    (chapterNumber: number) => {
      updateActiveProgress((prev) => toggleChapterExplored(prev, chapterNumber));
    },
    [updateActiveProgress]
  );

  const handleInspectDiagramNode = useCallback(
    (chapterNumber: number, nodeId: string) => {
      updateActiveProgress((prev) =>
        recordDiagramInspection(prev, chapterNumber, nodeId)
      );
    },
    [updateActiveProgress]
  );

  const handleUpdateNote = useCallback(
    (chapterNumber: number, text: string) => {
      updateActiveProgress((prev) =>
        updateChapterNote(prev, chapterNumber, text)
      );
    },
    [updateActiveProgress]
  );

  const handleResetProgress = useCallback(() => {
    updateActiveProgress(() => createInitialProgress());
  }, [updateActiveProgress]);

  const handleUpdateWeeklyGoal = useCallback(
    (targetChapters: number) => {
      const maxChapters = moduleConfig.chapters.length;
      updateActiveProgress((prev) =>
        updateWeeklyGoal(prev, targetChapters, maxChapters)
      );
    },
    [moduleConfig.chapters.length, updateActiveProgress]
  );

  // Centralized global keyboard shortcuts (including Ctrl+K / Cmd+K cross-module search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setJournalOpen(false);
        setShortcutsOpen(false);
        setSearchOpen((open) => !open);
        return;
      }

      if (e.key === 'Escape') {
        if (openPersonId) {
          e.preventDefault();
          setOpenPersonId(null);
          return;
        }
        if (peopleIndexOpen) {
          e.preventDefault();
          setPeopleIndexOpen(false);
          return;
        }
        if (searchOpen) {
          e.preventDefault();
          setSearchOpen(false);
          return;
        }
        if (shortcutsOpen) {
          e.preventDefault();
          setShortcutsOpen(false);
          return;
        }
        if (journalOpen) {
          e.preventDefault();
          setJournalOpen(false);
          return;
        }
        if (
          document.activeElement instanceof HTMLElement &&
          isEditableTarget(document.activeElement)
        ) {
          document.activeElement.blur();
          return;
        }
        if (isFocusModeActive) {
          e.preventDefault();
          setFocusedReading(false);
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === '?' || (e.shiftKey && e.code === 'Slash')) {
        e.preventDefault();
        setJournalOpen(false);
        setSearchOpen(false);
        setShortcutsOpen((open) => !open);
        return;
      }

      if (e.key.toLowerCase() === 'j' && !e.shiftKey) {
        e.preventDefault();
        setShortcutsOpen(false);
        setSearchOpen(false);
        setJournalOpen((open) => !open);
        return;
      }

      if (shortcutsOpen || journalOpen || searchOpen) return;

      const eraShortcutIndex = resolveEraShortcutIndex(e);
      if (
        eraShortcutIndex !== null &&
        moduleConfig.eraPresets[eraShortcutIndex]
      ) {
        e.preventDefault();
        handleSelectEra(moduleConfig.eraPresets[eraShortcutIndex].id);
        return;
      }

      if (e.key.toLowerCase() === 'e') {
        e.preventDefault();
        handleSelectEra(
          getAdjacentEra(
            viewState.activeEra,
            e.shiftKey ? -1 : 1,
            moduleConfig.eraPresets
          )
        );
        return;
      }

      if (!e.shiftKey) {
        if (e.key === '1') {
          e.preventDefault();
          handleChangeView('timeline');
        } else if (e.key === '2') {
          e.preventDefault();
          handleChangeView('chapters');
        } else if (e.key === '3') {
          e.preventDefault();
          handleChangeView('atlas');
        } else if (e.key === '4') {
          e.preventDefault();
          handleChangeView('threads');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    shortcutsOpen,
    journalOpen,
    searchOpen,
    peopleIndexOpen,
    openPersonId,
    isFocusModeActive,
    viewState.activeEra,
    moduleConfig.eraPresets,
    handleSelectEra,
    handleChangeView,
  ]);

  const currentChapter = getChapterForModule(
    activeModule,
    viewState.activeChapterNumber
  );
  const keyboardEnabled =
    !shortcutsOpen && !journalOpen && !searchOpen && !peopleIndexOpen && openPersonId === null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      {!isFocusModeActive && (
        <>
          <Header
            activeModule={activeModule}
            modules={HISTORY_MODULE_LIST}
            onChangeModule={handleChangeModule}
            activeView={viewState.activeView}
            onChangeView={handleChangeView}
            exploredCount={progress.exploredChapters.length}
            totalChapters={moduleConfig.chapters.length}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenJournal={() => {
              setShortcutsOpen(false);
              setSearchOpen(false);
              setJournalOpen(true);
            }}
            onOpenPeople={() => {
              setShortcutsOpen(false);
              setSearchOpen(false);
              setJournalOpen(false);
              setPeopleIndexOpen(true);
            }}
          />

          <GlobalEraBar
            eraPresets={moduleConfig.eraPresets}
            activeEra={viewState.activeEra}
            onSelectEra={handleSelectEra}
            onOpenSearch={() => {
              setJournalOpen(false);
              setShortcutsOpen(false);
              setSearchOpen(true);
            }}
            onOpenShortcuts={() => {
              setJournalOpen(false);
              setSearchOpen(false);
              setShortcutsOpen(true);
            }}
          />
        </>
      )}

      <main className="flex-1">
        {viewState.activeView === 'timeline' && (
          <TimelineView
            moduleConfig={moduleConfig}
            activeEra={viewState.activeEra}
            onSelectEra={handleSelectEra}
            activeThemes={viewState.activeThemes}
            onChangeThemes={handleChangeThemes}
            activeRegions={viewState.activeRegions}
            onChangeRegions={handleChangeRegions}
            orientation={viewState.timelineOrientation}
            onChangeOrientation={handleChangeOrientation}
            scaleMode={viewState.timelineScale}
            onChangeScaleMode={handleChangeScale}
            zoom={viewState.timelineZoom}
            onChangeZoom={handleChangeZoom}
            selectedEventId={viewState.selectedEventId}
            onSelectEventId={handleSelectEventId}
            exploredChapters={progress.exploredChapters}
            onOpenChapter={handleOpenChapter}
            keyboardEnabled={keyboardEnabled}
          />
        )}

        {viewState.activeView === 'chapters' && (
          <ChapterView
            moduleConfig={moduleConfig}
            chapter={currentChapter}
            activeEra={viewState.activeEra}
            onResetEra={() => handleSelectEra('all')}
            exploredChapters={progress.exploredChapters}
            inspectedNodeIds={
              progress.inspectedDiagrams[currentChapter.number] ?? []
            }
            noteText={progress.notes[currentChapter.number] ?? ''}
            onSelectChapter={handleOpenChapter}
            onToggleExplored={handleToggleExplored}
            onInspectDiagramNode={handleInspectDiagramNode}
            onUpdateNote={handleUpdateNote}
            onJumpToThread={handleJumpToThread}
            onJumpCrossModule={handleJumpCrossModuleLink}
            onOpenPerson={(id) => setOpenPersonId(id)}
            focusedReading={isFocusModeActive}
            onToggleFocusedReading={() => setFocusedReading((prev) => !prev)}
            keyboardEnabled={keyboardEnabled}
          />
        )}

        {viewState.activeView === 'atlas' && (
          <AtlasView
            moduleConfig={moduleConfig}
            activeEra={viewState.activeEra}
            stopIndex={viewState.atlasStopIndex}
            onChangeStopIndex={handleChangeAtlasStop}
            onResetEra={() => handleSelectEra('all')}
            onOpenChapter={handleOpenChapter}
            keyboardEnabled={keyboardEnabled}
          />
        )}

        {viewState.activeView === 'threads' && (
          <ConceptGraphView
            moduleConfig={moduleConfig}
            activeThread={viewState.focusedThread}
            onChangeThread={handleChangeThread}
            activeEra={viewState.activeEra}
            onResetEra={() => handleSelectEra('all')}
            onOpenChapter={handleOpenChapter}
            onJumpCrossModule={handleJumpCrossModuleChapter}
            initialEastAsiaStopId={eastAsiaStopId}
            keyboardEnabled={keyboardEnabled}
          />
        )}
      </main>

      {!isFocusModeActive && (
        <footer className="mt-12 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
            <div>
              <span className="font-editorial font-semibold text-[var(--color-text)]">
                {moduleConfig.label}:
              </span>{' '}
              {moduleConfig.spineCredit}
            </div>
            <div className="tabular-dates text-[var(--color-text-subtle)] flex flex-wrap items-center gap-2 shrink-0">
              <span>
                {moduleConfig.chapters.length} Chapters · Parallel Timeline · Interactive Atlas · Connected Threads
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] underline underline-offset-2 cursor-pointer"
              >
                Press ? for shortcuts
              </button>
            </div>
          </div>
        </footer>
      )}

      <JournalDrawer
        open={journalOpen}
        activeModule={activeModule}
        moduleConfig={moduleConfig}
        modules={HISTORY_MODULE_LIST}
        progressByModule={progressByModule}
        onSelectModule={handleChangeModule}
        onSelectEra={handleSelectEra}
        onClose={() => setJournalOpen(false)}
        onJumpToChapter={handleOpenChapter}
        onJumpToThread={handleJumpToThread}
        onUpdateWeeklyGoal={handleUpdateWeeklyGoal}
        onResetProgress={handleResetProgress}
      />

      <GlobalSearchModal
        open={searchOpen}
        activeModule={activeModule}
        modules={HISTORY_MODULE_LIST}
        progressByModule={progressByModule}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      <PeopleIndexModal
        open={peopleIndexOpen}
        onClose={() => setPeopleIndexOpen(false)}
        onSelectPerson={(id) => {
          setPeopleIndexOpen(false);
          setOpenPersonId(id);
        }}
      />

      <PersonModal
        person={openPersonId ? getPerson(openPersonId) ?? null : null}
        onClose={() => setOpenPersonId(null)}
        onJumpToChapter={handleJumpCrossModuleChapter}
      />

      <ShortcutsModal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />
    </div>
  );
}
