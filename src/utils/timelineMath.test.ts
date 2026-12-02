import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ERA_PRESETS,
  chapterToPosition,
  eventToAxisPosition,
  filterTimelineEvents,
  findSimultaneousEvents,
  formatHistoricalYear,
  getAdjacentEra,
  getAtlasStopMatchForEra,
  getAxisTicks,
  getChaptersForEra,
  getEraAxisRange,
  getEraPositionRange,
  yearToPosition,
} from './timelineMath.ts';
import { isEditableTarget, resolveEraShortcutIndex } from './keyboard.ts';
import { TIMELINE_EVENTS } from '../data/timelineEvents.ts';
import { ALL_CHAPTERS } from '../data/chapters.ts';
import { ATLAS_ERA_STOPS } from '../data/atlasData.ts';
import { HISTORY_MODULES, MODULE_ORDER } from '../data/modules.ts';
import { EAST_ASIA_CHURCH_STOPS } from '../data/eastAsiaChurchThread.ts';

test('yearToPosition is strictly monotonic from Deep Time to 1989 CE', () => {
  const sampleYears = [
    -4500000000, -500000, -4000, -3100, -1700, -1000, -500, -214, 1, 476, 800,
    1450, 1492, 1776, 1825, 1914, 1989,
  ];
  for (let i = 1; i < sampleYears.length; i++) {
    const prev = yearToPosition(sampleYears[i - 1]);
    const curr = yearToPosition(sampleYears[i]);
    assert.ok(
      curr > prev,
      `Expected position(${sampleYears[i]})=${curr} > position(${sampleYears[i - 1]})=${prev}`
    );
  }
  assert.equal(yearToPosition(-4500000000), 0);
  assert.ok(yearToPosition(1989) > 990 && yearToPosition(1989) <= 1000);
});

test('chapterToPosition and eventToAxisPosition space chapters 1..40 evenly', () => {
  assert.equal(chapterToPosition(1), 0);
  assert.equal(chapterToPosition(40), 1000);
  assert.ok(chapterToPosition(20) > 480 && chapterToPosition(20) < 500);

  const ev = { year: -500, chapterNumber: 10 };
  assert.equal(eventToAxisPosition(ev, 'chronological'), yearToPosition(-500));
  assert.equal(eventToAxisPosition(ev, 'chapter-pace'), chapterToPosition(10));
});

test('timeline contains exactly 40 milestones (one per chapter) with accurate anchors and real Meanwhile context', () => {
  assert.equal(TIMELINE_EVENTS.length, 40);
  const chNums = new Set(TIMELINE_EVENTS.map((e) => e.chapterNumber));
  assert.equal(chNums.size, 40);

  // Every single milestone must carry real simultaneousNote context
  for (const ev of TIMELINE_EVENTS) {
    assert.ok(
      ev.simultaneousNote && ev.simultaneousNote.trim().length > 25,
      `Milestone ${ev.id} missing substantive simultaneousNote`
    );
  }

  // Anchor checks
  const ch1 = TIMELINE_EVENTS.find((e) => e.chapterNumber === 1)!;
  assert.equal(ch1.region, 'cosmic'); // Deep Time is cosmic, NOT americas-global
  assert.equal(ALL_CHAPTERS[0].primaryRegion, 'cosmic');

  const ch10 = TIMELINE_EVENTS.find((e) => e.chapterNumber === 10)!;
  assert.equal(ch10.title, 'Prince Gautama Awakens as the Buddha');
  assert.equal(ch10.region, 'south-east-asia');
  assert.match(ch10.dateLabel, /500 BCE/);

  const ch28 = TIMELINE_EVENTS.find((e) => e.chapterNumber === 28)!;
  assert.match(ch28.title, /Reformation|Luther/i);

  const ch40 = TIMELINE_EVENTS.find((e) => e.chapterNumber === 40)!;
  assert.match(ch40.dateLabel, /1918.*1989/);

  // Content accuracy: Ch. 5, Ch. 16, Ch. 17 are empire & religion history, NOT philosophy
  for (const chNum of [5, 16, 17]) {
    const ch = ALL_CHAPTERS.find((c) => c.number === chNum)!;
    const ev = TIMELINE_EVENTS.find((e) => e.chapterNumber === chNum)!;
    assert.ok(ch.themes.includes('religion-belief'), `Ch ${chNum} should include religion-belief`);
    assert.ok(ch.themes.includes('empires-conquests'), `Ch ${chNum} should include empires-conquests`);
    assert.equal(ch.themes.includes('philosophy-ideas'), false, `Ch ${chNum} must not be tagged philosophy-ideas`);
    assert.equal(ev.themes.includes('philosophy-ideas'), false, `Timeline Ch ${chNum} must not be tagged philosophy-ideas`);
  }
});

test('era zoom presets produce ordered valid ranges in both Deep Time and Chapter Pace', () => {
  for (const preset of ERA_PRESETS) {
    const chronoRange = getEraPositionRange(preset.id);
    assert.ok(chronoRange.startPos >= 0 && chronoRange.endPos <= 1000);
    assert.ok(chronoRange.endPos > chronoRange.startPos);

    const eraEvents = filterTimelineEvents(TIMELINE_EVENTS, {
      eraId: preset.id,
      activeRegions: [],
      activeThemes: [],
    });
    const chapterRange = getEraAxisRange(preset.id, 'chapter-pace', eraEvents);
    assert.ok(chapterRange.startPos >= 0 && chapterRange.endPos <= 1000);
    assert.ok(chapterRange.endPos > chapterRange.startPos);

    const ticks = getAxisTicks(preset.id, 'chapter-pace', chapterRange);
    assert.ok(ticks.length > 0, `Expected chapter ticks for ${preset.id}`);
  }
});

test('filterTimelineEvents respects era, region, and accurate religion/philosophy theme filters', () => {
  const classicalAsiaPhilosophy = filterTimelineEvents(TIMELINE_EVENTS, {
    eraId: 'classical-world',
    activeRegions: ['south-east-asia'],
    activeThemes: ['philosophy-ideas'],
  });
  assert.ok(classicalAsiaPhilosophy.length >= 2);
  assert.ok(classicalAsiaPhilosophy.every((ev) => ev.region === 'south-east-asia'));
  assert.ok(classicalAsiaPhilosophy.some((ev) => ev.chapterNumber === 10));
  assert.ok(classicalAsiaPhilosophy.some((ev) => ev.chapterNumber === 11));
});

test('global era helpers synchronize chapters, atlas stops, and era cycling', () => {
  assert.equal(getChaptersForEra(ALL_CHAPTERS, 'all').length, 40);
  const classicalChapters = getChaptersForEra(ALL_CHAPTERS, 'classical-world');
  assert.ok(classicalChapters.length > 0);
  assert.ok(classicalChapters.every((ch) => ch.era === 'classical-world'));

  const prehistoryAtlas = getAtlasStopMatchForEra(ATLAS_ERA_STOPS, 'cosmic-prehistory');
  assert.equal(prehistoryAtlas.defaultIndex, 0);
  assert.ok(prehistoryAtlas.preRecordedNote);

  const discoveryAtlas = getAtlasStopMatchForEra(ATLAS_ERA_STOPS, 'discovery-reform');
  assert.equal(ATLAS_ERA_STOPS[discoveryAtlas.defaultIndex].year, 1515);

  assert.equal(getAdjacentEra('all', 1), 'cosmic-prehistory');
  assert.equal(getAdjacentEra('all', -1), 'revolutions-modern');
});

test('keyboard helpers guard editable fields and resolve era shortcuts safely', () => {
  assert.equal(isEditableTarget({ tagName: 'TEXTAREA' } as unknown as EventTarget), true);
  assert.equal(isEditableTarget({ tagName: 'INPUT' } as unknown as EventTarget), true);
  assert.equal(isEditableTarget({ tagName: 'BUTTON' } as unknown as EventTarget), false);
  assert.equal(isEditableTarget({ tagName: 'DIV', isContentEditable: true } as unknown as EventTarget), true);

  assert.equal(resolveEraShortcutIndex({ key: '0', code: 'Digit0', shiftKey: false }), 0);
  assert.equal(resolveEraShortcutIndex({ key: '!', code: 'Digit1', shiftKey: true }), 1);
  assert.equal(resolveEraShortcutIndex({ key: '^', code: 'Digit6', shiftKey: true }), 6);
  assert.equal(resolveEraShortcutIndex({ key: '1', code: 'Digit1', shiftKey: false }), null);
  assert.equal(
    resolveEraShortcutIndex({ key: '!', code: 'Digit1', shiftKey: true, ctrlKey: true }),
    null
  );
});

test('findSimultaneousEvents surfaces ~500 BCE parallel events across regions and excludes cosmic', () => {
  const buddha = TIMELINE_EVENTS.find((ev) => ev.id === 'ev-ch10-buddha');
  assert.ok(buddha, 'Buddha timeline event must exist');
  const simultaneous = findSimultaneousEvents(buddha, TIMELINE_EVENTS, 42);
  assert.ok(simultaneous.some((ev) => ev.id === 'ev-ch8-persian-wars'));
  assert.ok(simultaneous.every((ev) => ev.region !== buddha.region && ev.region !== 'cosmic'));
});

test('formatHistoricalYear handles deep time, BCE, and CE cleanly', () => {
  assert.equal(formatHistoricalYear(-4500000000), 'Deep Time');
  assert.equal(formatHistoricalYear(-3100), '3100 BCE');
  assert.equal(formatHistoricalYear(1450), '1450 CE');
});

test('all five history modules have exact chapter counts, valid milestones, diagrams, and atlas markers', () => {
  assert.deepEqual(MODULE_ORDER, [
    'little-history',
    'korea',
    'china',
    'church',
    'north-america',
  ]);

  const expectedCounts = {
    'little-history': 40,
    korea: 14,
    church: 16,
    china: 18,
    'north-america': 18,
  } as const;

  for (const modId of MODULE_ORDER) {
    const mod = HISTORY_MODULES[modId];
    assert.equal(mod.chapters.length, expectedCounts[modId], `${modId} chapter count`);
    assert.equal(mod.timelineEvents.length, expectedCounts[modId], `${modId} timeline count`);

    // Every chapter has an interactive diagram with clickable nodes
    for (const ch of mod.chapters) {
      assert.ok(ch.diagramKind && ch.diagramTitle, `${modId} Ch ${ch.number} missing diagram metadata`);
      assert.ok(
        ch.diagramNodes.length >= 3,
        `${modId} Ch ${ch.number} must have at least 3 clickable diagram nodes`
      );
      for (const node of ch.diagramNodes) {
        assert.ok(node.id && node.label && node.explanation, `${modId} Ch ${ch.number} node incomplete`);
      }
    }

    // Every milestone has real simultaneousNote context and valid monotonic position
    for (const ev of mod.timelineEvents) {
      assert.ok(
        ev.simultaneousNote && ev.simultaneousNote.trim().length > 25,
        `${modId} milestone ${ev.id} missing substantive simultaneousNote`
      );
      const pos = yearToPosition(ev.year, mod.timeAnchors);
      assert.ok(pos >= 0 && pos <= 1000, `${modId} milestone ${ev.id} position ${pos} out of bounds`);
    }

    // Every era preset yields a valid range
    for (const preset of mod.eraPresets) {
      const range = getEraPositionRange(preset.id, mod.eraPresets, mod.timeAnchors);
      assert.ok(range.startPos >= 0 && range.endPos <= 1000, `${modId} era ${preset.id} out of bounds`);
      assert.ok(range.endPos > range.startPos, `${modId} era ${preset.id} range not positive`);
    }
  }

  // Korea module specific accuracy checks
  const korea = HISTORY_MODULES.korea;
  assert.match(korea.chapters[0].dateLabel, /2333 BCE.*traditional/i);
  const goryeoText = [
    korea.chapters[4].summary,
    ...korea.chapters[4].narrativeBlocks.map((b) => `${b.heading} ${b.body}`),
  ].join(' ');
  assert.match(goryeoText, /celadon/i);
  assert.match(goryeoText, /Tripitaka Koreana/i);
  assert.match(goryeoText, /movable type/i);
  assert.match(korea.chapters[6].dateLabel, /1446/);
  assert.equal(korea.lanes.length, 4);
  assert.equal(korea.atlasCities.length, 6);
  assert.equal(korea.threads.length, 4);

  // Church History module specific checks
  const church = HISTORY_MODULES.church;
  assert.equal(church.lanes.length, 4);
  assert.equal(church.atlasCities.length, 9);
  assert.equal(church.threads.length, 5);
  assert.ok(church.threads.some((t) => t.id === 'east-asia-church'));

  // China module specific checks
  const china = HISTORY_MODULES.china;
  assert.equal(china.lanes.length, 4);
  assert.equal(china.atlasCities.length, 8);
  assert.equal(china.threads.length, 4);

  // North America module specific checks (18 chapters, 4 lanes, 13 cities, 4 threads)
  const na = HISTORY_MODULES['north-america'];
  assert.match(na.chapters[0].dateLabel, /15000 BCE.*approx/i);
  assert.match(na.chapters[1].title, /Cahokia.*Maya.*Aztec/i);
  assert.match(na.chapters[9].title, /Louisiana Purchase.*Trail of Tears/i);
  assert.match(na.chapters[13].title, /Canada: Confederation/i);
  assert.equal(na.lanes.length, 4);
  assert.equal(na.atlasCities.length, 13);
  assert.equal(na.threads.length, 4);

  // Church in East Asia cross-cutting thread (10 stops linking Church, China, and Korea)
  assert.equal(EAST_ASIA_CHURCH_STOPS.length, 10);
  for (const stop of EAST_ASIA_CHURCH_STOPS) {
    assert.ok(stop.churchChapter >= 1 && stop.churchChapter <= 16);
    assert.ok(stop.chinaChapter >= 1 && stop.chinaChapter <= 18);
    assert.ok(stop.koreaChapter >= 1 && stop.koreaChapter <= 14);
    assert.ok(stop.chinaParallel.trim().length > 20);
    assert.ok(stop.koreaParallel.trim().length > 20);
  }
});

