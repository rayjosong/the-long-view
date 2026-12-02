import type {
  AppView,
  ChapterData,
  EraPreset,
  EraPresetId,
  HistoryModuleConfig,
  HistoryModuleId,
  RegionalLaneId,
  ThemeId,
  ThreadCategoryId,
  TimelineOrientation,
  TimelineScaleMode,
  UserProgressState,
  UserViewState,
} from '../types/history.ts';

export const ACTIVE_MODULE_STORAGE_KEY = 'little_history_active_module_v1';
export const PROGRESS_STORAGE_KEY = 'gombrich_little_history_progress_v1';
export const VIEW_STATE_STORAGE_KEY = 'gombrich_little_history_view_v1';
export const MAX_RECENT_CHAPTERS = 3;
export const DEFAULT_WEEKLY_GOAL = 5;
export const MIN_WEEKLY_GOAL = 1;
export const MAX_WEEKLY_GOAL = 40;
export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const VALID_MODULES = new Set<HistoryModuleId>([
  'little-history',
  'korea',
  'china',
  'church',
  'north-america',
]);

export function getProgressStorageKey(moduleId: HistoryModuleId): string {
  if (moduleId === 'little-history') return PROGRESS_STORAGE_KEY;
  return `history_companion_progress_v1_${moduleId}`;
}

export function getViewStateStorageKey(moduleId: HistoryModuleId): string {
  if (moduleId === 'little-history') return VIEW_STATE_STORAGE_KEY;
  return `history_companion_view_v1_${moduleId}`;
}

export function parseActiveModule(raw: string | null): HistoryModuleId {
  if (raw && VALID_MODULES.has(raw as HistoryModuleId)) {
    return raw as HistoryModuleId;
  }
  return 'little-history';
}

const VALID_VIEWS = new Set<AppView>(['timeline', 'chapters', 'atlas', 'threads']);
const VALID_ERAS = new Set<EraPresetId>([
  'all',
  'cosmic-prehistory',
  'ancient-rivers',
  'classical-world',
  'middle-ages',
  'discovery-reform',
  'revolutions-modern',
]);
const VALID_THEMES = new Set<ThemeId>([
  'inventions-scripts',
  'empires-conquests',
  'religion-belief',
  'philosophy-ideas',
  'trade-migrations',
]);
const VALID_REGIONS = new Set<RegionalLaneId>([
  'mediterranean-europe',
  'egypt-near-east',
  'south-east-asia',
  'americas-global',
]);
const VALID_THREADS = new Set<ThreadCategoryId | 'all'>([
  'all',
  'writing-systems',
  'laws-governance',
  'roads-walls',
  'printing-books',
  'religion-reform',
]);

export function createInitialProgress(): UserProgressState {
  return {
    exploredChapters: [],
    exploredTimestamps: {},
    inspectedDiagrams: {},
    notes: {},
    lastVisitedChapter: 1,
    recentChapters: [],
    weeklyGoal: DEFAULT_WEEKLY_GOAL,
  };
}

export function createDefaultViewState(isCompactViewport = false): UserViewState {
  return {
    activeView: 'timeline',
    activeEra: 'all',
    activeThemes: [],
    activeRegions: [],
    timelineOrientation: isCompactViewport ? 'vertical' : 'horizontal',
    timelineScale: 'chronological',
    timelineZoom: 1,
    selectedEventId: 'ev-ch10-buddha',
    activeChapterNumber: 1,
    focusedThread: 'all',
    atlasStopIndex: 2,
  };
}

export function createDefaultViewStateForModule(
  moduleConfig: HistoryModuleConfig,
  isCompactViewport = false
): UserViewState {
  return {
    activeView: 'timeline',
    activeEra: 'all',
    activeThemes: [],
    activeRegions: [],
    timelineOrientation: isCompactViewport ? 'vertical' : 'horizontal',
    timelineScale: 'chronological',
    timelineZoom: 1,
    selectedEventId: moduleConfig.defaultEventId,
    activeChapterNumber: 1,
    focusedThread: 'all',
    atlasStopIndex: moduleConfig.defaultAtlasStopIndex,
  };
}

export function parseViewStateForModule(
  raw: string | null,
  moduleConfig: HistoryModuleConfig,
  isCompactViewport = false
): UserViewState {
  const defaults = createDefaultViewStateForModule(moduleConfig, isCompactViewport);
  if (!raw) return defaults;

  const validEras = new Set<EraPresetId>(moduleConfig.eraPresets.map((e) => e.id));
  const validRegions = new Set<RegionalLaneId>(moduleConfig.lanes.map((l) => l.id));
  const validThreads = new Set<ThreadCategoryId | 'all'>([
    'all',
    ...moduleConfig.threads.map((t) => t.id),
  ]);
  const validEventIds = new Set<string>(moduleConfig.timelineEvents.map((e) => e.id));
  const maxChapters = moduleConfig.chapters.length;
  const maxAtlasIdx = Math.max(0, moduleConfig.atlasStops.length - 1);

  try {
    const parsed = JSON.parse(raw) as Partial<UserViewState>;
    const activeView: AppView =
      parsed.activeView && VALID_VIEWS.has(parsed.activeView)
        ? parsed.activeView
        : defaults.activeView;
    const activeEra: EraPresetId =
      parsed.activeEra && validEras.has(parsed.activeEra)
        ? parsed.activeEra
        : defaults.activeEra;
    const activeThemes: ThemeId[] = Array.isArray(parsed.activeThemes)
      ? Array.from(
          new Set(
            parsed.activeThemes.filter((t): t is ThemeId =>
              VALID_THEMES.has(t as ThemeId)
            )
          )
        )
      : defaults.activeThemes;
    const activeRegions: RegionalLaneId[] = Array.isArray(parsed.activeRegions)
      ? Array.from(
          new Set(
            parsed.activeRegions.filter((r): r is RegionalLaneId =>
              validRegions.has(r as RegionalLaneId)
            )
          )
        )
      : defaults.activeRegions;
    const timelineOrientation: TimelineOrientation =
      parsed.timelineOrientation === 'horizontal' ||
      parsed.timelineOrientation === 'vertical'
        ? parsed.timelineOrientation
        : defaults.timelineOrientation;
    const timelineScale: TimelineScaleMode =
      parsed.timelineScale === 'chronological' ||
      parsed.timelineScale === 'chapter-pace'
        ? parsed.timelineScale
        : defaults.timelineScale;
    const timelineZoom =
      typeof parsed.timelineZoom === 'number' &&
      Number.isFinite(parsed.timelineZoom)
        ? Math.max(1, Math.min(2.8, Number(parsed.timelineZoom.toFixed(2))))
        : defaults.timelineZoom;
    const selectedEventId =
      typeof parsed.selectedEventId === 'string' &&
      validEventIds.has(parsed.selectedEventId)
        ? parsed.selectedEventId
        : defaults.selectedEventId;
    const activeChapterNumber =
      typeof parsed.activeChapterNumber === 'number' &&
      Number.isInteger(parsed.activeChapterNumber) &&
      parsed.activeChapterNumber >= 1 &&
      parsed.activeChapterNumber <= maxChapters
        ? parsed.activeChapterNumber
        : defaults.activeChapterNumber;
    const focusedThread: ThreadCategoryId | 'all' =
      parsed.focusedThread && validThreads.has(parsed.focusedThread)
        ? parsed.focusedThread
        : defaults.focusedThread;
    const atlasStopIndex =
      typeof parsed.atlasStopIndex === 'number' &&
      Number.isInteger(parsed.atlasStopIndex) &&
      parsed.atlasStopIndex >= 0 &&
      parsed.atlasStopIndex <= maxAtlasIdx
        ? parsed.atlasStopIndex
        : defaults.atlasStopIndex;

    return {
      activeView,
      activeEra,
      activeThemes,
      activeRegions,
      timelineOrientation,
      timelineScale,
      timelineZoom,
      selectedEventId,
      activeChapterNumber,
      focusedThread,
      atlasStopIndex,
    };
  } catch {
    return defaults;
  }
}

export function parseViewState(
  raw: string | null,
  isCompactViewport = false
): UserViewState {
  const defaults = createDefaultViewState(isCompactViewport);
  if (!raw) return defaults;
  try {
    const parsed = JSON.parse(raw) as Partial<UserViewState>;
    const activeView: AppView =
      parsed.activeView && VALID_VIEWS.has(parsed.activeView)
        ? parsed.activeView
        : defaults.activeView;
    const activeEra: EraPresetId =
      parsed.activeEra && VALID_ERAS.has(parsed.activeEra)
        ? parsed.activeEra
        : defaults.activeEra;
    const activeThemes: ThemeId[] = Array.isArray(parsed.activeThemes)
      ? Array.from(
          new Set(
            parsed.activeThemes.filter((t): t is ThemeId =>
              VALID_THEMES.has(t as ThemeId)
            )
          )
        )
      : defaults.activeThemes;
    const activeRegions: RegionalLaneId[] = Array.isArray(parsed.activeRegions)
      ? Array.from(
          new Set(
            parsed.activeRegions.filter((r): r is RegionalLaneId =>
              VALID_REGIONS.has(r as RegionalLaneId)
            )
          )
        )
      : defaults.activeRegions;
    const timelineOrientation: TimelineOrientation =
      parsed.timelineOrientation === 'horizontal' ||
      parsed.timelineOrientation === 'vertical'
        ? parsed.timelineOrientation
        : defaults.timelineOrientation;
    const timelineScale: TimelineScaleMode =
      parsed.timelineScale === 'chronological' ||
      parsed.timelineScale === 'chapter-pace'
        ? parsed.timelineScale
        : defaults.timelineScale;
    const timelineZoom =
      typeof parsed.timelineZoom === 'number' &&
      Number.isFinite(parsed.timelineZoom)
        ? Math.max(1, Math.min(2.8, Number(parsed.timelineZoom.toFixed(2))))
        : defaults.timelineZoom;
    const selectedEventId =
      typeof parsed.selectedEventId === 'string' &&
      parsed.selectedEventId.trim().length > 0
        ? parsed.selectedEventId
        : defaults.selectedEventId;
    const activeChapterNumber =
      typeof parsed.activeChapterNumber === 'number' &&
      Number.isInteger(parsed.activeChapterNumber) &&
      parsed.activeChapterNumber >= 1 &&
      parsed.activeChapterNumber <= 40
        ? parsed.activeChapterNumber
        : defaults.activeChapterNumber;
    const focusedThread: ThreadCategoryId | 'all' =
      parsed.focusedThread && VALID_THREADS.has(parsed.focusedThread)
        ? parsed.focusedThread
        : defaults.focusedThread;
    const atlasStopIndex =
      typeof parsed.atlasStopIndex === 'number' &&
      Number.isInteger(parsed.atlasStopIndex) &&
      parsed.atlasStopIndex >= 0 &&
      parsed.atlasStopIndex <= 9
        ? parsed.atlasStopIndex
        : defaults.atlasStopIndex;

    return {
      activeView,
      activeEra,
      activeThemes,
      activeRegions,
      timelineOrientation,
      timelineScale,
      timelineZoom,
      selectedEventId,
      activeChapterNumber,
      focusedThread,
      atlasStopIndex,
    };
  } catch {
    return defaults;
  }
}

export function parseProgressState(
  raw: string | null,
  maxChapters = 40
): UserProgressState {
  if (!raw) return createInitialProgress();
  try {
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const exploredChapters = Array.isArray(parsed.exploredChapters)
      ? Array.from(
          new Set(
            parsed.exploredChapters.filter(
              (n): n is number =>
                typeof n === 'number' &&
                Number.isInteger(n) &&
                n >= 1 &&
                n <= maxChapters
            )
          )
        ).sort((a, b) => a - b)
      : [];

    const inspectedDiagrams: Record<number, string[]> = {};
    if (parsed.inspectedDiagrams && typeof parsed.inspectedDiagrams === 'object') {
      for (const [key, val] of Object.entries(parsed.inspectedDiagrams)) {
        const ch = Number(key);
        if (
          Number.isInteger(ch) &&
          ch >= 1 &&
          ch <= maxChapters &&
          Array.isArray(val)
        ) {
          inspectedDiagrams[ch] = Array.from(
            new Set(val.filter((s): s is string => typeof s === 'string'))
          );
        }
      }
    }

    const notes: Record<number, string> = {};
    if (parsed.notes && typeof parsed.notes === 'object') {
      for (const [key, val] of Object.entries(parsed.notes)) {
        const ch = Number(key);
        if (
          Number.isInteger(ch) &&
          ch >= 1 &&
          ch <= maxChapters &&
          typeof val === 'string'
        ) {
          notes[ch] = val;
        }
      }
    }

    const lastVisitedChapter =
      typeof parsed.lastVisitedChapter === 'number' &&
      Number.isInteger(parsed.lastVisitedChapter) &&
      parsed.lastVisitedChapter >= 1 &&
      parsed.lastVisitedChapter <= maxChapters
        ? parsed.lastVisitedChapter
        : 1;

    const recentChapters: number[] = [];
    if (Array.isArray(parsed.recentChapters)) {
      for (const n of parsed.recentChapters) {
        if (
          typeof n === 'number' &&
          Number.isInteger(n) &&
          n >= 1 &&
          n <= maxChapters &&
          !recentChapters.includes(n)
        ) {
          recentChapters.push(n);
          if (recentChapters.length >= MAX_RECENT_CHAPTERS) break;
        }
      }
    }

    const exploredTimestamps: Record<number, number> = {};
    if (
      parsed.exploredTimestamps &&
      typeof parsed.exploredTimestamps === 'object'
    ) {
      for (const [key, val] of Object.entries(parsed.exploredTimestamps)) {
        const ch = Number(key);
        if (
          Number.isInteger(ch) &&
          ch >= 1 &&
          ch <= maxChapters &&
          typeof val === 'number' &&
          Number.isFinite(val) &&
          val > 0
        ) {
          exploredTimestamps[ch] = val;
        }
      }
    }

    const goalCap = Math.max(MIN_WEEKLY_GOAL, maxChapters);
    const weeklyGoal =
      typeof parsed.weeklyGoal === 'number' && Number.isFinite(parsed.weeklyGoal)
        ? Math.max(
            MIN_WEEKLY_GOAL,
            Math.min(goalCap, Math.round(parsed.weeklyGoal))
          )
        : Math.min(DEFAULT_WEEKLY_GOAL, goalCap);

    return {
      exploredChapters,
      exploredTimestamps,
      inspectedDiagrams,
      notes,
      lastVisitedChapter,
      recentChapters,
      weeklyGoal,
    };
  } catch {
    return createInitialProgress();
  }
}

export function recordChapterVisit(
  state: UserProgressState,
  chapterNumber: number,
  maxChapters = 40
): UserProgressState {
  if (
    !Number.isInteger(chapterNumber) ||
    chapterNumber < 1 ||
    chapterNumber > maxChapters
  ) {
    return state;
  }
  const recentChapters = [
    chapterNumber,
    ...state.recentChapters.filter((n) => n !== chapterNumber),
  ].slice(0, MAX_RECENT_CHAPTERS);

  return {
    ...state,
    lastVisitedChapter: chapterNumber,
    recentChapters,
  };
}

export function toggleChapterExplored(
  state: UserProgressState,
  chapterNumber: number,
  nowMs = Date.now()
): UserProgressState {
  const exists = state.exploredChapters.includes(chapterNumber);
  const exploredChapters = exists
    ? state.exploredChapters.filter((n) => n !== chapterNumber)
    : [...state.exploredChapters, chapterNumber].sort((a, b) => a - b);

  const exploredTimestamps = { ...state.exploredTimestamps };
  if (exists) {
    delete exploredTimestamps[chapterNumber];
  } else {
    exploredTimestamps[chapterNumber] = nowMs;
  }

  return {
    ...state,
    exploredChapters,
    exploredTimestamps,
  };
}

export function updateWeeklyGoal(
  state: UserProgressState,
  targetChapters: number,
  maxChapters = MAX_WEEKLY_GOAL
): UserProgressState {
  if (!Number.isFinite(targetChapters)) return state;
  const clamped = Math.max(
    MIN_WEEKLY_GOAL,
    Math.min(maxChapters, Math.round(targetChapters))
  );
  return {
    ...state,
    weeklyGoal: clamped,
  };
}

export function getWeeklyGoalProgress(
  state: UserProgressState,
  nowMs = Date.now(),
  maxChapters = MAX_WEEKLY_GOAL
): {
  goal: number;
  completedThisWeek: number;
  remaining: number;
  percent: number;
  goalMet: boolean;
} {
  const goal = Math.max(
    MIN_WEEKLY_GOAL,
    Math.min(maxChapters, Math.round(state.weeklyGoal || DEFAULT_WEEKLY_GOAL))
  );

  let completedThisWeek = 0;
  for (const chNum of state.exploredChapters) {
    const ts = state.exploredTimestamps[chNum];
    if (ts === undefined || nowMs - ts <= WEEK_MS) {
      completedThisWeek += 1;
    }
  }

  const remaining = Math.max(0, goal - completedThisWeek);
  const percent = Math.min(100, Math.round((completedThisWeek / goal) * 100));

  return {
    goal,
    completedThisWeek,
    remaining,
    percent,
    goalMet: completedThisWeek >= goal,
  };
}

export function recordDiagramInspection(
  state: UserProgressState,
  chapterNumber: number,
  nodeId: string
): UserProgressState {
  const existing = state.inspectedDiagrams[chapterNumber] ?? [];
  if (existing.includes(nodeId)) return state;
  return {
    ...state,
    inspectedDiagrams: {
      ...state.inspectedDiagrams,
      [chapterNumber]: [...existing, nodeId],
    },
  };
}

export function updateChapterNote(
  state: UserProgressState,
  chapterNumber: number,
  noteText: string
): UserProgressState {
  const nextNotes = { ...state.notes };
  if (noteText.trim().length === 0) {
    delete nextNotes[chapterNumber];
  } else {
    nextNotes[chapterNumber] = noteText;
  }
  return {
    ...state,
    notes: nextNotes,
  };
}

export function getRecentlyReadChapters(
  state: UserProgressState,
  limit = MAX_RECENT_CHAPTERS,
  maxChapters = 40
): number[] {
  const result: number[] = [];
  const pushUnique = (ch: number) => {
    if (
      Number.isInteger(ch) &&
      ch >= 1 &&
      ch <= maxChapters &&
      !result.includes(ch) &&
      result.length < limit
    ) {
      result.push(ch);
    }
  };

  for (const ch of state.recentChapters) {
    pushUnique(ch);
  }

  const hasLoggedActivity =
    state.recentChapters.length > 0 ||
    state.exploredChapters.length > 0 ||
    Object.keys(state.inspectedDiagrams).length > 0 ||
    Object.keys(state.notes).length > 0;

  if (result.length < limit && hasLoggedActivity) {
    pushUnique(state.lastVisitedChapter);
    for (const key of Object.keys(state.notes).reverse()) {
      pushUnique(Number(key));
    }
    for (const key of Object.keys(state.inspectedDiagrams).reverse()) {
      pushUnique(Number(key));
    }
    for (const ch of [...state.exploredChapters].reverse()) {
      pushUnique(ch);
    }
  }

  return result;
}

export function getProgressSummary(state: UserProgressState): {
  exploredCount: number;
  inspectedChaptersCount: number;
  totalInspectedNodes: number;
  notesCount: number;
} {
  const inspectedEntries = Object.values(state.inspectedDiagrams).filter(
    (arr) => arr.length > 0
  );
  const totalInspectedNodes = inspectedEntries.reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  return {
    exploredCount: state.exploredChapters.length,
    inspectedChaptersCount: inspectedEntries.length,
    totalInspectedNodes,
    notesCount: Object.keys(state.notes).length,
  };
}

export function getReadingStats(
  state: UserProgressState,
  chapters: ReadonlyArray<Pick<ChapterData, 'number' | 'connectedThreads'>>,
  allThreadIds: ReadonlyArray<ThreadCategoryId>
): {
  exploredCount: number;
  totalChapters: number;
  exploredPercent: number;
  unlockedThreads: ThreadCategoryId[];
  unlockedThreadCount: number;
  totalThreadCount: number;
} {
  const totalChapters = chapters.length;
  const exploredCount = state.exploredChapters.length;
  const exploredPercent =
    totalChapters > 0 ? Math.round((exploredCount / totalChapters) * 100) : 0;

  const engagedChapterSet = new Set<number>(state.exploredChapters);
  for (const [key, nodes] of Object.entries(state.inspectedDiagrams)) {
    if (Array.isArray(nodes) && nodes.length > 0) {
      engagedChapterSet.add(Number(key));
    }
  }
  for (const [key, text] of Object.entries(state.notes)) {
    if (typeof text === 'string' && text.trim().length > 0) {
      engagedChapterSet.add(Number(key));
    }
  }

  const unlockedSet = new Set<ThreadCategoryId>();
  for (const chapter of chapters) {
    if (engagedChapterSet.has(chapter.number)) {
      for (const threadId of chapter.connectedThreads) {
        unlockedSet.add(threadId);
      }
    }
  }

  const unlockedThreads = allThreadIds.filter((id) => unlockedSet.has(id));

  return {
    exploredCount,
    totalChapters,
    exploredPercent,
    unlockedThreads,
    unlockedThreadCount: unlockedThreads.length,
    totalThreadCount: allThreadIds.length,
  };
}

export function matchesJournalQuery(
  chapter: Pick<ChapterData, 'number' | 'title' | 'dateLabel' | 'summary'>,
  query: string,
  noteText?: string
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const chPadded = String(chapter.number).padStart(2, '0');
  const haystack = [
    chapter.title,
    chapter.dateLabel,
    chapter.summary,
    `chapter ${chapter.number}`,
    `ch.${chapter.number}`,
    `ch. ${chapter.number}`,
    `ch.${chPadded}`,
    noteText ?? '',
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalized);
}

export interface EraExplorationStat {
  eraId: EraPresetId;
  label: string;
  dateRange: string;
  accent: string;
  softBg: string;
  exploredCount: number;
  totalCount: number;
  percent: number;
  chapterNumbers: number[];
  exploredChapterNumbers: number[];
}

export function getEraExplorationBreakdown(
  state: UserProgressState,
  chapters: ReadonlyArray<Pick<ChapterData, 'number' | 'era'>>,
  eraPresets: ReadonlyArray<EraPreset>
): EraExplorationStat[] {
  const exploredSet = new Set<number>(state.exploredChapters);

  return eraPresets
    .filter((preset) => preset.id !== 'all')
    .map((preset) => {
      const eraChapters = chapters
        .filter((ch) => ch.era === preset.id)
        .map((ch) => ch.number)
        .sort((a, b) => a - b);
      const exploredInEra = eraChapters.filter((num) => exploredSet.has(num));
      const totalCount = eraChapters.length;
      const exploredCount = exploredInEra.length;
      const percent =
        totalCount > 0 ? Math.round((exploredCount / totalCount) * 100) : 0;

      return {
        eraId: preset.id,
        label: preset.label,
        dateRange: preset.dateRange,
        accent: preset.accent,
        softBg: preset.softBg,
        exploredCount,
        totalCount,
        percent,
        chapterNumbers: eraChapters,
        exploredChapterNumbers: exploredInEra,
      };
    });
}

