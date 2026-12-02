import test from 'node:test';
import assert from 'node:assert/strict';
import {
  THREAD_META,
  filterConceptGraph,
  traceNodeConnections,
} from './graphFilter.ts';
import { CONCEPT_EDGES, CONCEPT_NODES } from '../data/conceptGraphData.ts';
import { ALL_CHAPTERS } from '../data/chapters.ts';
import { TIMELINE_EVENTS } from '../data/timelineEvents.ts';
import { runGlobalSearch, runMultiModuleSearch } from './search.ts';
import { HISTORY_MODULES, HISTORY_MODULE_LIST, MODULE_ORDER } from '../data/modules.ts';
import { EAST_ASIA_CHURCH_STOPS } from '../data/eastAsiaChurchThread.ts';
import {
  PROGRESS_STORAGE_KEY,
  VIEW_STATE_STORAGE_KEY,
  WEEK_MS,
  createDefaultViewState,
  createInitialProgress,
  getEraExplorationBreakdown,
  getProgressStorageKey,
  getProgressSummary,
  getReadingStats,
  getRecentlyReadChapters,
  getViewStateStorageKey,
  getWeeklyGoalProgress,
  matchesJournalQuery,
  parseActiveModule,
  parseProgressState,
  parseViewState,
  parseViewStateForModule,
  recordChapterVisit,
  recordDiagramInspection,
  toggleChapterExplored,
  updateChapterNote,
  updateWeeklyGoal,
} from './progressStore.ts';

test('filterConceptGraph covers 5 threads and 25 breakthroughs and retains valid edges', () => {
  assert.equal(THREAD_META.length, 5);
  assert.equal(CONCEPT_NODES.length, 25);

  const writing = filterConceptGraph(
    CONCEPT_NODES,
    CONCEPT_EDGES,
    'writing-systems'
  );
  assert.equal(writing.nodes.length, 5);
  assert.ok(writing.nodes.every((n) => n.thread === 'writing-systems'));
  assert.ok(writing.edges.length >= 4);
});

test('traceNodeConnections links Phoenician Alphabet (Ch. 6) to Gutenberg Press (Ch. 26)', () => {
  const trace = traceNodeConnections(
    'cn-ch6-phoenician',
    CONCEPT_NODES,
    CONCEPT_EDGES
  );
  assert.ok(
    trace.upstream.some((item) => item.node.id === 'cn-ch3-hieroglyphs'),
    'Phoenician alphabet should connect upstream to Hieroglyphs & Cuneiform'
  );
  assert.ok(
    trace.downstream.some((item) => item.node.id === 'cn-ch26-gutenberg'),
    'Phoenician alphabet should connect downstream to Gutenberg Press (Ch. 26)'
  );
});

test('parseViewState persists and restores full view state and defaults compact screens to vertical', () => {
  const desktopDefault = createDefaultViewState(false);
  assert.equal(desktopDefault.timelineZoom, 1);
  assert.equal(desktopDefault.timelineOrientation, 'horizontal');

  const mobileDefault = createDefaultViewState(true);
  assert.equal(mobileDefault.timelineZoom, 1);
  assert.equal(mobileDefault.timelineOrientation, 'vertical');

  const custom = {
    activeView: 'atlas',
    activeEra: 'classical-world',
    activeThemes: ['religion-belief', 'empires-conquests'],
    activeRegions: ['south-east-asia'],
    timelineOrientation: 'vertical',
    timelineScale: 'chapter-pace',
    timelineZoom: 1.7,
    selectedEventId: 'ev-ch10-buddha',
    activeChapterNumber: 28,
    focusedThread: 'religion-reform',
    atlasStopIndex: 4,
  };
  const restored = parseViewState(JSON.stringify(custom), false);
  assert.deepEqual(restored, custom);

  // Invalid JSON safely falls back to defaults
  assert.deepEqual(parseViewState('{broken', true), mobileDefault);
});

test('runGlobalSearch indexes chapters, milestones, themes, and personal margin notes', () => {
  const notes = {
    28: 'Check how Gutenberg pamphlets amplified Wittenberg theses',
  };

  const noteMatches = runGlobalSearch('Wittenberg', ALL_CHAPTERS, TIMELINE_EVENTS, notes);
  assert.ok(noteMatches.some((r) => r.kind === 'note' && r.chapterNumber === 28));

  const buddhaMatches = runGlobalSearch('Buddha', ALL_CHAPTERS, TIMELINE_EVENTS, notes);
  assert.ok(buddhaMatches.some((r) => r.kind === 'chapter' && r.chapterNumber === 10));
  assert.ok(buddhaMatches.some((r) => r.kind === 'milestone' && r.eventId === 'ev-ch10-buddha'));

  const themeMatches = runGlobalSearch('Religion', ALL_CHAPTERS, TIMELINE_EVENTS, notes);
  assert.ok(themeMatches.some((r) => r.kind === 'theme' && r.themeId === 'religion-belief'));
});

test('progressStore safely parses, updates, and summarizes progress state', () => {
  assert.deepEqual(parseProgressState('not-valid-json{'), createInitialProgress());
  assert.deepEqual(getRecentlyReadChapters(createInitialProgress()), []);

  const threadIds = THREAD_META.map((t) => t.id);
  const emptyStats = getReadingStats(createInitialProgress(), ALL_CHAPTERS, threadIds);
  assert.equal(emptyStats.exploredPercent, 0);
  assert.equal(emptyStats.unlockedThreadCount, 0);
  assert.equal(emptyStats.totalThreadCount, 5);

  let state = createInitialProgress();
  state = toggleChapterExplored(state, 3);
  state = toggleChapterExplored(state, 8);
  state = recordDiagramInspection(state, 3, 'rebus-osiris');
  state = recordDiagramInspection(state, 3, 'rebus-osiris'); // idempotent
  state = updateChapterNote(state, 8, 'Remember Salamis naval trap!');
  assert.deepEqual(getRecentlyReadChapters(state), [1, 8, 3]);

  state = recordChapterVisit(state, 3);
  state = recordChapterVisit(state, 8);
  state = recordChapterVisit(state, 12);
  state = recordChapterVisit(state, 18);
  state = recordChapterVisit(state, 8);

  const serialized = JSON.stringify(state);
  const restored = parseProgressState(serialized);
  assert.deepEqual(restored.exploredChapters, [3, 8]);
  assert.deepEqual(restored.inspectedDiagrams[3], ['rebus-osiris']);
  assert.equal(restored.notes[8], 'Remember Salamis naval trap!');
  assert.deepEqual(restored.recentChapters, [8, 18, 12]);
  assert.deepEqual(getRecentlyReadChapters(restored), [8, 18, 12]);
  assert.equal(restored.lastVisitedChapter, 8);

  const summary = getProgressSummary(restored);
  assert.equal(summary.exploredCount, 2);
  assert.equal(summary.inspectedChaptersCount, 1);
  assert.equal(summary.totalInspectedNodes, 1);
  assert.equal(summary.notesCount, 1);

  const stats = getReadingStats(restored, ALL_CHAPTERS, threadIds);
  assert.equal(stats.exploredPercent, 5);
  assert.ok(stats.unlockedThreadCount >= 2);
  assert.ok(stats.unlockedThreads.includes('writing-systems'));

  const ch8 = ALL_CHAPTERS[7];
  assert.equal(matchesJournalQuery(ch8, ''), true);
  assert.equal(matchesJournalQuery(ch8, ch8.title.slice(0, 6)), true);
  assert.equal(matchesJournalQuery(ch8, 'ch.08'), true);
  assert.equal(matchesJournalQuery(ch8, 'salamis', 'Remember Salamis naval trap!'), true);
  assert.equal(matchesJournalQuery(ch8, 'quantum computing', 'Remember Salamis'), false);

  const now = 1_750_000_000_000;
  let goalState = createInitialProgress();
  goalState = updateWeeklyGoal(goalState, 0);
  assert.equal(goalState.weeklyGoal, 1);
  goalState = updateWeeklyGoal(goalState, 99);
  assert.equal(goalState.weeklyGoal, 40);
  goalState = updateWeeklyGoal(goalState, 4);
  assert.equal(getWeeklyGoalProgress(goalState, now).remaining, 4);

  goalState = toggleChapterExplored(goalState, 1, now - 10 * 24 * 60 * 60 * 1000);
  goalState = toggleChapterExplored(goalState, 2, now - 2 * 24 * 60 * 60 * 1000);
  goalState = toggleChapterExplored(goalState, 3, now - 1000);
  const midWeek = getWeeklyGoalProgress(goalState, now);
  assert.equal(midWeek.completedThisWeek, 2);
  assert.equal(midWeek.remaining, 2);
  assert.equal(midWeek.percent, 50);
  assert.equal(midWeek.goalMet, false);

  goalState = updateWeeklyGoal(goalState, 2);
  const reached = getWeeklyGoalProgress(goalState, now);
  assert.equal(reached.remaining, 0);
  assert.equal(reached.percent, 100);
  assert.equal(reached.goalMet, true);

  const restoredGoal = parseProgressState(JSON.stringify(goalState));
  assert.equal(restoredGoal.weeklyGoal, 2);
  assert.equal(getWeeklyGoalProgress(restoredGoal, now + WEEK_MS + 1000).completedThisWeek, 0);
});

test('per-module localStorage keys preserve Little History originals and isolate other modules', () => {
  assert.equal(getProgressStorageKey('little-history'), PROGRESS_STORAGE_KEY);
  assert.equal(getViewStateStorageKey('little-history'), VIEW_STATE_STORAGE_KEY);

  const progressKeys = new Set(MODULE_ORDER.map((id) => getProgressStorageKey(id)));
  const viewKeys = new Set(MODULE_ORDER.map((id) => getViewStateStorageKey(id)));
  assert.equal(progressKeys.size, 5);
  assert.equal(viewKeys.size, 5);

  assert.equal(parseActiveModule('korea'), 'korea');
  assert.equal(parseActiveModule('church'), 'church');
  assert.equal(parseActiveModule('china'), 'china');
  assert.equal(parseActiveModule('north-america'), 'north-america');
  assert.equal(parseActiveModule('unknown-id'), 'little-history');

  // Module-scoped view state clamps chapter numbers to module length
  const koreaMod = HISTORY_MODULES.korea;
  const sampleKoreaEra = koreaMod.eraPresets[2].id;
  const restoredKoreaView = parseViewStateForModule(
    JSON.stringify({
      activeView: 'chapters',
      activeEra: sampleKoreaEra,
      activeChapterNumber: 7,
      selectedEventId: koreaMod.timelineEvents[6].id,
      atlasStopIndex: 2,
    }),
    koreaMod,
    false
  );
  assert.equal(restoredKoreaView.activeChapterNumber, 7);
  assert.equal(restoredKoreaView.activeEra, sampleKoreaEra);
  assert.equal(restoredKoreaView.atlasStopIndex, 2);

  // Module-scoped progress state bounds chapters to module max
  const koreaProgress = parseProgressState(
    JSON.stringify({ exploredChapters: [1, 7, 14, 39], weeklyGoal: 20 }),
    koreaMod.chapters.length
  );
  assert.deepEqual(koreaProgress.exploredChapters, [1, 7, 14]);
  assert.equal(koreaProgress.weeklyGoal, 14);
});

test('all new module concept graphs have valid node/edge integrity and cross-module search indexes all modules + East Asia thread', () => {
  for (const modId of MODULE_ORDER) {
    const mod = HISTORY_MODULES[modId];
    const nodeIds = new Set(mod.conceptNodes.map((n) => n.id));
    assert.ok(mod.conceptNodes.length >= 12, `${modId} should have at least 12 concept nodes`);
    for (const edge of mod.conceptEdges) {
      assert.ok(nodeIds.has(edge.from), `${modId} edge.from ${edge.from} must exist`);
      assert.ok(nodeIds.has(edge.to), `${modId} edge.to ${edge.to} must exist`);
    }
  }

  const progressByModule = {
    'little-history': updateChapterNote(createInitialProgress(), 28, 'Wittenberg note'),
    korea: updateChapterNote(createInitialProgress(), 7, 'Sejong Hangul phonetic system note'),
    china: updateChapterNote(createInitialProgress(), 8, 'Song movable type and paper money'),
    church: updateChapterNote(createInitialProgress(), 3, 'Nicaea creed note'),
    'north-america': updateChapterNote(createInitialProgress(), 2, 'Cahokia Monks Mound and river trade'),
  };

  const hangulResults = runMultiModuleSearch('Hangul', HISTORY_MODULE_LIST, progressByModule, EAST_ASIA_CHURCH_STOPS, 'little-history');
  assert.ok(hangulResults.some((r) => r.kind === 'chapter' && r.moduleId === 'korea' && r.chapterNumber === 7));

  const ricciResults = runMultiModuleSearch('Matteo Ricci', HISTORY_MODULE_LIST, progressByModule, EAST_ASIA_CHURCH_STOPS, 'little-history');
  assert.ok(ricciResults.some((r) => r.kind === 'east-asia' && r.moduleId === 'church'));

  const nicaeaResults = runMultiModuleSearch('Nicaea', HISTORY_MODULE_LIST, progressByModule, EAST_ASIA_CHURCH_STOPS, 'little-history');
  assert.ok(nicaeaResults.some((r) => r.moduleId === 'church'));

  const songResults = runMultiModuleSearch('Song', HISTORY_MODULE_LIST, progressByModule, EAST_ASIA_CHURCH_STOPS, 'little-history');
  assert.ok(songResults.some((r) => r.moduleId === 'china'));

  const cahokiaResults = runMultiModuleSearch('Cahokia', HISTORY_MODULE_LIST, progressByModule, EAST_ASIA_CHURCH_STOPS, 'little-history');
  assert.ok(cahokiaResults.some((r) => r.kind === 'chapter' && r.moduleId === 'north-america' && r.chapterNumber === 2));
  assert.ok(cahokiaResults.some((r) => r.kind === 'note' && r.moduleId === 'north-america' && r.chapterNumber === 2));
});

test('getEraExplorationBreakdown computes accurate per-era exploration percentages for all 4 modules', () => {
  // Little History has 6 concrete eras covering all 40 chapters
  const lhConfig = HISTORY_MODULES['little-history'];
  const emptyBreakdown = getEraExplorationBreakdown(
    createInitialProgress(),
    lhConfig.chapters,
    lhConfig.eraPresets
  );
  assert.equal(emptyBreakdown.length, 6);
  assert.equal(
    emptyBreakdown.reduce((sum, item) => sum + item.totalCount, 0),
    lhConfig.chapters.length
  );
  assert.ok(emptyBreakdown.every((item) => item.percent === 0 && item.exploredCount === 0));

  // Mark every chapter in Cosmic & Prehistory (Ch. 1 & Ch. 2) and half of Ancient River Civilizations
  let lhProgress = createInitialProgress();
  const cosmicEra = emptyBreakdown.find((e) => e.eraId === 'cosmic-prehistory');
  assert.ok(cosmicEra && cosmicEra.totalCount >= 2);
  for (const chNum of cosmicEra.chapterNumbers) {
    lhProgress = toggleChapterExplored(lhProgress, chNum);
  }
  const classicalEra = emptyBreakdown.find((e) => e.eraId === 'classical-world');
  assert.ok(classicalEra && classicalEra.totalCount >= 2);
  lhProgress = toggleChapterExplored(lhProgress, classicalEra.chapterNumbers[0]);

  const partialBreakdown = getEraExplorationBreakdown(
    lhProgress,
    lhConfig.chapters,
    lhConfig.eraPresets
  );
  const updatedCosmic = partialBreakdown.find((e) => e.eraId === 'cosmic-prehistory');
  const updatedClassical = partialBreakdown.find((e) => e.eraId === 'classical-world');
  assert.equal(updatedCosmic?.percent, 100);
  assert.equal(updatedCosmic?.exploredCount, updatedCosmic?.totalCount);
  assert.equal(
    updatedClassical?.percent,
    Math.round((1 / (classicalEra.totalCount)) * 100)
  );

  // Korea, China, Church History, and North America each have 5 concrete eras covering 100% of their chapters
  for (const modId of ['korea', 'china', 'church', 'north-america'] as const) {
    const mod = HISTORY_MODULES[modId];
    const modBreakdown = getEraExplorationBreakdown(
      createInitialProgress(),
      mod.chapters,
      mod.eraPresets
    );
    assert.equal(modBreakdown.length, 5, `${modId} should have 5 concrete historical eras`);
    assert.equal(
      modBreakdown.reduce((sum, item) => sum + item.totalCount, 0),
      mod.chapters.length,
      `${modId} eras should sum to all chapters`
    );
  }
});


