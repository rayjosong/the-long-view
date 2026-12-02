import type {
  AtlasEraStop,
  ChapterData,
  EraPreset,
  EraPresetId,
  RegionalLaneId,
  RegionId,
  ThemeId,
  TimelineEvent,
  TimelineScaleMode,
} from '../types/history.ts';

/**
 * Piecewise non-linear historical time scale mapping cosmic deep time,
 * prehistory, ancient millennia, classical centuries, and modern centuries
 * onto a normalized [0, 1000] axis without crushing recent eras.
 */
export const TIME_ANCHORS: ReadonlyArray<{ year: number; pos: number }> = [
  { year: -4500000000, pos: 0 },
  { year: -200000000, pos: 35 },
  { year: -500000, pos: 72 },
  { year: -10000, pos: 118 },
  { year: -4000, pos: 155 },
  { year: -3100, pos: 195 },
  { year: -1200, pos: 295 },
  { year: -500, pos: 410 },
  { year: 1, pos: 515 },
  { year: 500, pos: 605 },
  { year: 1000, pos: 690 },
  { year: 1450, pos: 785 },
  { year: 1750, pos: 875 },
  { year: 1995, pos: 1000 },
];

export const ERA_PRESETS: ReadonlyArray<EraPreset> = [
  {
    id: 'all',
    label: 'Full History',
    dateRange: 'Deep Time – 1989 CE',
    startYear: -4500000000,
    endYear: 1995,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'From the bottomless well of cosmic memory to the end of the twentieth century.',
  },
  {
    id: 'cosmic-prehistory',
    label: 'Cosmic & Prehistory',
    dateRange: 'Deep Time – 4000 BCE',
    startYear: -4500000000,
    endYear: -3500,
    accent: 'var(--color-plum)',
    softBg: 'var(--color-plum-soft)',
    description:
      'Swirling gas and dust, giant lizards, Stone Age toolmakers, fire, language, and bronze.',
  },
  {
    id: 'ancient-rivers',
    label: 'Ancient River Civilizations',
    dateRange: '3100 – 800 BCE',
    startYear: -3300,
    endYear: -750,
    accent: 'var(--color-ochre)',
    softBg: 'var(--color-ochre-soft)',
    description:
      'Nile pyramids, Tigris-Euphrates clay tablets, Palestine, Phoenician letters, and Homer.',
  },
  {
    id: 'classical-world',
    label: 'Classical World',
    dateRange: '800 BCE – 476 CE',
    startYear: -800,
    endYear: 480,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'Greece, Persia, Buddha, Confucius, Alexander, Shih Huang-ti, Han China, and Rome.',
  },
  {
    id: 'middle-ages',
    label: 'Middle Ages',
    dateRange: '400 – 1450 CE',
    startYear: 380,
    endYear: 1450,
    accent: 'var(--color-slate)',
    softBg: 'var(--color-slate-soft)',
    description:
      'The Great Migrations, Monasteries, Islam, Charlemagne, Knights, Cities, and Guilds.',
  },
  {
    id: 'discovery-reform',
    label: 'Discovery & Reform',
    dateRange: '1420 – 1750 CE',
    startYear: 1410,
    endYear: 1755,
    accent: 'var(--color-forest)',
    softBg: 'var(--color-forest-soft)',
    description:
      'Renaissance, Printing, Voyages to the New World, Reformation, Galileo, and Versailles.',
  },
  {
    id: 'revolutions-modern',
    label: 'Revolutions & Modern Era',
    dateRange: '1750 – 1989 CE',
    startYear: 1740,
    endYear: 1995,
    accent: 'var(--color-burgundy)',
    softBg: 'var(--color-burgundy-soft)',
    description:
      'Enlightenment, French Revolution, Napoleon, Steam Machines, World Wars, and the Berlin Wall.',
  },
];

export const REGION_LANES: ReadonlyArray<{
  id: RegionalLaneId;
  label: string;
  shortLabel: string;
  accent: string;
  bgTint: string;
}> = [
  {
    id: 'mediterranean-europe',
    label: 'Europe and Mediterranean',
    shortLabel: 'Europe & Med.',
    accent: 'var(--color-slate)',
    bgTint: 'var(--color-lane-slate-tint)',
  },
  {
    id: 'egypt-near-east',
    label: 'Africa and Middle East',
    shortLabel: 'Africa & Mid. East',
    accent: 'var(--color-accent)',
    bgTint: 'var(--color-lane-terracotta-tint)',
  },
  {
    id: 'south-east-asia',
    label: 'South and East Asia',
    shortLabel: 'South & East Asia',
    accent: 'var(--color-ochre)',
    bgTint: 'var(--color-lane-ochre-tint)',
  },
  {
    id: 'americas-global',
    label: 'Americas and Global',
    shortLabel: 'Americas & Global',
    accent: 'var(--color-forest)',
    bgTint: 'var(--color-lane-forest-tint)',
  },
];

export function getRegionLabel(
  region: RegionId,
  lanes: ReadonlyArray<{ id: RegionalLaneId; label: string }> = REGION_LANES
): string {
  if (region === 'cosmic') return 'Cosmic Origin (Shared Earth)';
  return lanes.find((r) => r.id === region)?.label ?? region;
}

export function getEraPreset(
  eraId: EraPresetId,
  presets: ReadonlyArray<EraPreset> = ERA_PRESETS
): EraPreset {
  return presets.find((e) => e.id === eraId) ?? presets[0];
}

export const THEME_META: ReadonlyArray<{
  id: ThemeId;
  label: string;
  accent: string;
  symbol: string;
}> = [
  { id: 'inventions-scripts', label: 'Inventions & Scripts', accent: 'var(--color-ochre)', symbol: '◆' },
  { id: 'empires-conquests', label: 'Empires & Conquests', accent: 'var(--color-accent)', symbol: '▲' },
  { id: 'religion-belief', label: 'Religion & Faith', accent: 'var(--color-forest)', symbol: '●' },
  { id: 'philosophy-ideas', label: 'Philosophy & Ideas', accent: 'var(--color-plum)', symbol: '✦' },
  { id: 'trade-migrations', label: 'Trade & Migrations', accent: 'var(--color-slate)', symbol: '■' },
];

export const TIMELINE_TICKS: ReadonlyArray<{ year: number; label: string }> = [
  { year: -4500000000, label: 'Deep Time' },
  { year: -500000, label: 'Ice Age' },
  { year: -4000, label: '4000 BCE' },
  { year: -3100, label: '3100 BCE' },
  { year: -2000, label: '2000 BCE' },
  { year: -1200, label: '1200 BCE' },
  { year: -500, label: '500 BCE' },
  { year: 1, label: '1 CE' },
  { year: 500, label: '500 CE' },
  { year: 1000, label: '1000 CE' },
  { year: 1450, label: '1450 CE' },
  { year: 1750, label: '1750 CE' },
  { year: 1989, label: '1989 CE' },
];

/**
 * Converts a historical year into a smooth piecewise-linear position in [0, 1000].
 */
export function yearToPosition(
  year: number,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS
): number {
  if (year <= anchors[0].year) return anchors[0].pos;
  const last = anchors[anchors.length - 1];
  if (year >= last.year) return last.pos;

  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (year >= a.year && year <= b.year) {
      const t = (year - a.year) / (b.year - a.year);
      return a.pos + t * (b.pos - a.pos);
    }
  }
  return last.pos;
}

/**
 * Converts a chapter number (1..totalChapters) onto a normalized [0, 1000] axis
 * for even chapter-paced reading spacing.
 */
export function chapterToPosition(
  chapterNumber: number,
  totalChapters = 40
): number {
  const safeTotal = Math.max(2, totalChapters);
  const clamped = Math.max(1, Math.min(safeTotal, chapterNumber));
  return ((clamped - 1) / (safeTotal - 1)) * 1000;
}

/**
 * Maps a timeline event onto [0, 1000] according to the active scale mode.
 */
export function eventToAxisPosition(
  event: Pick<TimelineEvent, 'year' | 'chapterNumber'>,
  scaleMode: TimelineScaleMode,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS,
  totalChapters = 40
): number {
  if (scaleMode === 'chapter-pace') {
    return chapterToPosition(event.chapterNumber, totalChapters);
  }
  return yearToPosition(event.year, anchors);
}

/**
 * Returns the normalized [startPos, endPos] span (0..1000) for an era preset
 * in chronological mode.
 */
export function getEraPositionRange(
  eraId: EraPresetId,
  presets: ReadonlyArray<EraPreset> = ERA_PRESETS,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS
): {
  startPos: number;
  endPos: number;
} {
  const preset = presets.find((e) => e.id === eraId) ?? presets[0];
  return {
    startPos: yearToPosition(preset.startYear, anchors),
    endPos: yearToPosition(preset.endYear, anchors),
  };
}

/**
 * Returns the normalized [startPos, endPos] span (0..1000) for an era preset
 * in either Chronological or Chapter Pace scale mode.
 */
export function getEraAxisRange(
  eraId: EraPresetId,
  scaleMode: TimelineScaleMode,
  eventsInEra?: ReadonlyArray<Pick<TimelineEvent, 'chapterNumber'>>,
  presets: ReadonlyArray<EraPreset> = ERA_PRESETS,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS,
  totalChapters = 40
): { startPos: number; endPos: number } {
  if (scaleMode === 'chronological') {
    return getEraPositionRange(eraId, presets, anchors);
  }
  if (eraId === 'all' || !eventsInEra || eventsInEra.length === 0) {
    return { startPos: 0, endPos: 1000 };
  }
  const safeTotal = Math.max(2, totalChapters);
  let minCh = safeTotal;
  let maxCh = 1;
  for (const ev of eventsInEra) {
    if (ev.chapterNumber < minCh) minCh = ev.chapterNumber;
    if (ev.chapterNumber > maxCh) maxCh = ev.chapterNumber;
  }
  const padStart = Math.max(1, minCh - 0.5);
  const padEnd = Math.min(safeTotal, maxCh + 0.5);
  const startPos = ((padStart - 1) / (safeTotal - 1)) * 1000;
  const endPos = ((padEnd - 1) / (safeTotal - 1)) * 1000;
  return endPos > startPos ? { startPos, endPos } : { startPos: 0, endPos: 1000 };
}

/**
 * Returns axis tick marks in [0, 1000] coordinates for either scale mode.
 */
export function getAxisTicks(
  eraId: EraPresetId,
  scaleMode: TimelineScaleMode,
  eraRange: { startPos: number; endPos: number },
  ticks: ReadonlyArray<{ year: number; label: string }> = TIMELINE_TICKS,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS,
  totalChapters = 40
): Array<{ pos: number; label: string }> {
  if (scaleMode === 'chronological') {
    return ticks
      .map((tick) => ({
        pos: yearToPosition(tick.year, anchors),
        label: tick.label,
      }))
      .filter(
        (tick) => tick.pos >= eraRange.startPos - 5 && tick.pos <= eraRange.endPos + 5
      );
  }

  let chapterSteps: number[];
  if (eraId !== 'all') {
    chapterSteps = Array.from({ length: totalChapters }, (_, i) => i + 1);
  } else if (totalChapters === 40) {
    chapterSteps = [1, 5, 10, 15, 20, 25, 30, 35, 40];
  } else {
    const step = totalChapters > 20 ? 4 : 2;
    const set = new Set<number>([1, totalChapters]);
    for (let ch = 1; ch <= totalChapters; ch += step) {
      set.add(ch);
    }
    chapterSteps = Array.from(set).sort((a, b) => a - b);
  }

  return chapterSteps
    .map((ch) => ({ pos: chapterToPosition(ch, totalChapters), label: `Ch. ${ch}` }))
    .filter(
      (tick) => tick.pos >= eraRange.startPos - 8 && tick.pos <= eraRange.endPos + 8
    );
}

/**
 * Filters timeline events by selected themes, regions, and optional era preset.
 */
export function filterTimelineEvents(
  events: ReadonlyArray<TimelineEvent>,
  options: {
    activeThemes: ReadonlyArray<ThemeId>;
    activeRegions: ReadonlyArray<RegionId>;
    eraId?: EraPresetId;
    presets?: ReadonlyArray<EraPreset>;
  }
): TimelineEvent[] {
  const {
    activeThemes,
    activeRegions,
    eraId = 'all',
    presets = ERA_PRESETS,
  } = options;
  const preset = presets.find((e) => e.id === eraId) ?? presets[0];

  return events
    .filter((ev) => {
      const regionMatch =
        activeRegions.length === 0 || activeRegions.includes(ev.region);
      const themeMatch =
        activeThemes.length === 0 ||
        ev.themes.some((t) => activeThemes.includes(t));
      const eraMatch =
        eraId === 'all' ||
        ev.era === eraId ||
        (ev.year >= preset.startYear && ev.year <= preset.endYear);
      return regionMatch && themeMatch && eraMatch;
    })
    .sort((a, b) => a.year - b.year || a.chapterNumber - b.chapterNumber);
}

/**
 * Filters chapters by global era preset.
 */
export function getChaptersForEra(
  chapters: ReadonlyArray<ChapterData>,
  eraId: EraPresetId
): ChapterData[] {
  if (eraId === 'all') return [...chapters];
  return chapters.filter((ch) => ch.era === eraId);
}

/**
 * Maps a global era preset to matching Historical Atlas epoch stops.
 */
export function getAtlasStopMatchForEra(
  stops: ReadonlyArray<AtlasEraStop>,
  eraId: EraPresetId,
  presets: ReadonlyArray<EraPreset> = ERA_PRESETS
): {
  defaultIndex: number;
  matchingIndices: number[];
  preRecordedNote?: string;
} {
  if (eraId === 'all') {
    return {
      defaultIndex: Math.min(2, stops.length - 1),
      matchingIndices: stops.map((_, i) => i),
    };
  }
  if (eraId === 'cosmic-prehistory') {
    return {
      defaultIndex: 0,
      matchingIndices: [0],
      preRecordedNote:
        'Recorded territorial borders on the map begin around 2500 BCE; showing the earliest river cradles.',
    };
  }

  const preset = presets.find((e) => e.id === eraId) ?? presets[0];
  const matchingIndices: number[] = [];
  stops.forEach((stop, idx) => {
    if (stop.year >= preset.startYear && stop.year <= preset.endYear) {
      matchingIndices.push(idx);
    }
  });

  if (matchingIndices.length > 0) {
    return {
      defaultIndex: matchingIndices[0],
      matchingIndices,
    };
  }

  // Fallback to nearest stop by midpoint year
  const mid = (preset.startYear + preset.endYear) / 2;
  let closestIdx = 0;
  let closestDist = Infinity;
  stops.forEach((stop, idx) => {
    const dist = Math.abs(stop.year - mid);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = idx;
    }
  });
  return {
    defaultIndex: closestIdx,
    matchingIndices: [closestIdx],
  };
}

/**
 * Cycles forward or backward through era presets for keyboard era stepping.
 */
export function getAdjacentEra(
  current: EraPresetId,
  direction: 1 | -1,
  presets: ReadonlyArray<EraPreset> = ERA_PRESETS
): EraPresetId {
  const idx = presets.findIndex((e) => e.id === current);
  const safeIdx = idx === -1 ? 0 : idx;
  const nextIdx = (safeIdx + direction + presets.length) % presets.length;
  return presets[nextIdx].id;
}

/**
 * Finds other events occurring within a close chronological window across
 * different regional swimlanes so visual learners see simultaneous history.
 */
export function findSimultaneousEvents(
  target: TimelineEvent,
  allEvents: ReadonlyArray<TimelineEvent>,
  maxPositionDistance = 42,
  anchors: ReadonlyArray<{ year: number; pos: number }> = TIME_ANCHORS
): TimelineEvent[] {
  const targetPos = yearToPosition(target.year, anchors);
  return allEvents
    .filter(
      (ev) =>
        ev.id !== target.id &&
        ev.region !== target.region &&
        ev.region !== 'cosmic' &&
        Math.abs(yearToPosition(ev.year, anchors) - targetPos) <= maxPositionDistance
    )
    .sort(
      (a, b) =>
        Math.abs(yearToPosition(a.year, anchors) - targetPos) -
        Math.abs(yearToPosition(b.year, anchors) - targetPos)
    );
}

/**
 * Computes a human-readable date string from a numeric year.
 */
export function formatHistoricalYear(year: number): string {
  if (year <= -1000000000) return 'Deep Time';
  if (year <= -1000000) return `${Math.round(Math.abs(year) / 1000000)}M BCE`;
  if (year <= -10000) return `${Math.round(Math.abs(year) / 1000)}k BCE`;
  if (year < 0) return `${Math.abs(year)} BCE`;
  if (year === 0) return '1 CE';
  return `${year} CE`;
}
