import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  EraPresetId,
  HistoryModuleConfig,
  RegionalLaneId,
  ThemeId,
  TimelineEvent,
  TimelineOrientation,
  TimelineScaleMode,
} from '../types/history.ts';
import {
  THEME_META,
  eventToAxisPosition,
  filterTimelineEvents,
  findSimultaneousEvents,
  getAxisTicks,
  getEraAxisRange,
  getEraPreset,
  getRegionLabel,
} from '../utils/timelineMath.ts';
import { isEditableTarget } from '../utils/keyboard.ts';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Columns3,
  MoveHorizontal,
  RotateCcw,
  Rows3,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface TimelineViewProps {
  moduleConfig: HistoryModuleConfig;
  activeEra: EraPresetId;
  onSelectEra: (eraId: EraPresetId) => void;
  activeThemes: ThemeId[];
  onChangeThemes: (themes: ThemeId[]) => void;
  activeRegions: RegionalLaneId[];
  onChangeRegions: (regions: RegionalLaneId[]) => void;
  orientation: TimelineOrientation;
  onChangeOrientation: (orientation: TimelineOrientation) => void;
  scaleMode: TimelineScaleMode;
  onChangeScaleMode: (scaleMode: TimelineScaleMode) => void;
  zoom: number;
  onChangeZoom: (zoom: number) => void;
  selectedEventId: string;
  onSelectEventId: (eventId: string) => void;
  exploredChapters: number[];
  onOpenChapter: (chapterNumber: number) => void;
  keyboardEnabled: boolean;
}

export function TimelineView({
  moduleConfig,
  activeEra,
  onSelectEra,
  activeThemes,
  onChangeThemes,
  activeRegions,
  onChangeRegions,
  orientation,
  onChangeOrientation,
  scaleMode,
  onChangeScaleMode,
  zoom,
  onChangeZoom,
  selectedEventId,
  onSelectEventId,
  exploredChapters,
  onOpenChapter,
  keyboardEnabled,
}: TimelineViewProps) {
  const {
    timelineEvents,
    eraPresets,
    lanes,
    timeAnchors,
    ticks,
    chapters,
  } = moduleConfig;
  const totalChapters = chapters.length;
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [viewportTrackWidth, setViewportTrackWidth] = useState<number>(1120);
  const nodeButtonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const dragStateRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  // Measure the horizontal track container so zoom = 1 fits 100% cleanly with zero right-edge clipping
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) {
        setViewportTrackWidth(el.clientWidth);
      }
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [orientation]);

  const eraEventsUnfiltered = useMemo(
    () =>
      filterTimelineEvents(timelineEvents, {
        eraId: activeEra,
        activeThemes: [],
        activeRegions: [],
        presets: eraPresets,
      }),
    [timelineEvents, activeEra, eraPresets]
  );

  // Keep ALL lanes' era+theme events rendered so non-focused lanes stay visible (dimmed/collapsed)
  const eraAndThemeEvents = useMemo(
    () =>
      filterTimelineEvents(timelineEvents, {
        eraId: activeEra,
        activeThemes,
        activeRegions: [],
        presets: eraPresets,
      }),
    [timelineEvents, activeEra, activeThemes, eraPresets]
  );

  const cosmicEvent = useMemo(
    () => eraAndThemeEvents.find((ev) => ev.region === 'cosmic'),
    [eraAndThemeEvents]
  );

  // Events in focused lanes (or all lanes if no lane filter is active) for keyboard stepping & count
  const focusedEvents = useMemo(() => {
    const regional = eraAndThemeEvents.filter((ev) => {
      if (ev.region === 'cosmic') {
        return activeRegions.length === 0;
      }
      return activeRegions.length === 0 || activeRegions.includes(ev.region);
    });
    if (scaleMode === 'chapter-pace') {
      return [...regional].sort(
        (a, b) => a.chapterNumber - b.chapterNumber || a.year - b.year
      );
    }
    return [...regional].sort(
      (a, b) => a.year - b.year || a.chapterNumber - b.chapterNumber
    );
  }, [eraAndThemeEvents, activeRegions, scaleMode]);

  const orderedAllLaneEvents = useMemo(() => {
    const copy = eraAndThemeEvents.filter((ev) => ev.region !== 'cosmic');
    if (scaleMode === 'chapter-pace') {
      copy.sort((a, b) => a.chapterNumber - b.chapterNumber || a.year - b.year);
    } else {
      copy.sort((a, b) => a.year - b.year || a.chapterNumber - b.chapterNumber);
    }
    return copy;
  }, [eraAndThemeEvents, scaleMode]);

  const selectedEvent: TimelineEvent | undefined = useMemo(() => {
    const exactInAll = eraAndThemeEvents.find((ev) => ev.id === selectedEventId);
    if (exactInAll) return exactInAll;
    return focusedEvents[0] ?? eraAndThemeEvents[0];
  }, [eraAndThemeEvents, focusedEvents, selectedEventId]);

  const simultaneousEvents = useMemo(() => {
    if (!selectedEvent) return [];
    return findSimultaneousEvents(selectedEvent, timelineEvents, 65, timeAnchors);
  }, [selectedEvent, timelineEvents, timeAnchors]);

  const eraRange = useMemo(
    () =>
      getEraAxisRange(
        activeEra,
        scaleMode,
        eraEventsUnfiltered,
        eraPresets,
        timeAnchors,
        totalChapters
      ),
    [activeEra, scaleMode, eraEventsUnfiltered, eraPresets, timeAnchors, totalChapters]
  );

  const activeEraPreset = useMemo(
    () => eraPresets.find((p) => p.id === activeEra) ?? eraPresets[0],
    [eraPresets, activeEra]
  );

  const visibleTicks = useMemo(
    () =>
      getAxisTicks(
        activeEra,
        scaleMode,
        eraRange,
        ticks,
        timeAnchors,
        totalChapters
      ),
    [activeEra, scaleMode, eraRange, ticks, timeAnchors, totalChapters]
  );

  // At default zoom (1.0), trackWidth equals exact container width so nothing overflows right edge
  const trackWidth = Math.max(
    viewportTrackWidth,
    Math.round(viewportTrackWidth * zoom)
  );
  const verticalTrackHeight = Math.round(
    Math.max(540, (activeEra === 'all' ? 1120 : 620) * (0.65 + zoom * 0.35))
  );
  const posRangeSpan = Math.max(1, eraRange.endPos - eraRange.startPos);

  const posToNormalized = (pos: number): number => {
    const normalized = (pos - eraRange.startPos) / posRangeSpan;
    return Math.max(0.02, Math.min(0.98, normalized));
  };

  // Safe inner margin so left/right markers and edge-aligned labels never clip
  const horizontalPad = 28;
  const getHorizontalXFromPos = (pos: number): number =>
    horizontalPad + posToNormalized(pos) * Math.max(200, trackWidth - horizontalPad * 2);

  const getVerticalYFromPos = (pos: number): number =>
    36 + posToNormalized(pos) * (verticalTrackHeight - 72);

  const getEventX = (ev: TimelineEvent): number =>
    getHorizontalXFromPos(
      eventToAxisPosition(ev, scaleMode, timeAnchors, totalChapters)
    );

  const getEventY = (ev: TimelineEvent): number =>
    getVerticalYFromPos(
      eventToAxisPosition(ev, scaleMode, timeAnchors, totalChapters)
    );

  const toggleTheme = (id: ThemeId) => {
    onChangeThemes(
      activeThemes.includes(id)
        ? activeThemes.filter((t) => t !== id)
        : [...activeThemes, id]
    );
  };

  const toggleRegion = (id: RegionalLaneId) => {
    onChangeRegions(
      activeRegions.includes(id)
        ? activeRegions.filter((r) => r !== id)
        : [...activeRegions, id]
    );
  };

  const handleResetAll = () => {
    onSelectEra('all');
    onChangeThemes([]);
    onChangeRegions([]);
    onChangeZoom(1);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollEventIntoView = (evId: string) => {
    const btn = nodeButtonRefs.current.get(evId);
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  // View-local keyboard shortcuts
  useEffect(() => {
    if (!keyboardEnabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      const lower = e.key.toLowerCase();

      if (lower === 'h') {
        e.preventDefault();
        onChangeOrientation('horizontal');
        return;
      }
      if (lower === 'v') {
        e.preventDefault();
        onChangeOrientation('vertical');
        return;
      }
      if (lower === 's') {
        e.preventDefault();
        onChangeScaleMode(
          scaleMode === 'chronological' ? 'chapter-pace' : 'chronological'
        );
        return;
      }
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        onChangeZoom(Math.min(2.8, Number((zoom + 0.35).toFixed(2))));
        return;
      }
      if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        onChangeZoom(Math.max(1, Number((zoom - 0.35).toFixed(2))));
        return;
      }
      if (lower === 'r') {
        e.preventDefault();
        handleResetAll();
        return;
      }

      if (focusedEvents.length === 0) return;

      const currentIdx = selectedEvent
        ? focusedEvents.findIndex((ev) => ev.id === selectedEvent.id)
        : 0;
      const safeIdx = currentIdx === -1 ? 0 : currentIdx;

      if (
        e.key === 'ArrowRight' ||
        (orientation === 'vertical' && e.key === 'ArrowDown')
      ) {
        e.preventDefault();
        const next = focusedEvents[(safeIdx + 1) % focusedEvents.length];
        onSelectEventId(next.id);
        scrollEventIntoView(next.id);
        return;
      }

      if (
        e.key === 'ArrowLeft' ||
        (orientation === 'vertical' && e.key === 'ArrowUp')
      ) {
        e.preventDefault();
        const prev =
          focusedEvents[(safeIdx - 1 + focusedEvents.length) % focusedEvents.length];
        onSelectEventId(prev.id);
        scrollEventIntoView(prev.id);
        return;
      }

      if (
        orientation === 'horizontal' &&
        (e.key === 'ArrowDown' || e.key === 'ArrowUp') &&
        selectedEvent
      ) {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const laneIdx = lanes.findIndex((r) => r.id === selectedEvent.region);
        const startLaneIdx = laneIdx === -1 ? 0 : laneIdx;
        const targetPos = eventToAxisPosition(
          selectedEvent,
          scaleMode,
          timeAnchors,
          totalChapters
        );

        for (let step = 1; step <= lanes.length; step++) {
          const candidateLane =
            lanes[(startLaneIdx + dir * step + lanes.length) % lanes.length];
          const laneEvents = orderedAllLaneEvents.filter(
            (ev) => ev.region === candidateLane.id
          );
          if (laneEvents.length > 0) {
            let nearest = laneEvents[0];
            let bestDist = Infinity;
            for (const ev of laneEvents) {
              const dist = Math.abs(
                eventToAxisPosition(ev, scaleMode, timeAnchors, totalChapters) -
                  targetPos
              );
              if (dist < bestDist) {
                bestDist = dist;
                nearest = ev;
              }
            }
            onSelectEventId(nearest.id);
            scrollEventIntoView(nearest.id);
            return;
          }
        }
        return;
      }

      if (e.key === 'Enter' && selectedEvent) {
        const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        e.preventDefault();
        onOpenChapter(selectedEvent.chapterNumber);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    keyboardEnabled,
    onChangeOrientation,
    onChangeScaleMode,
    onChangeZoom,
    zoom,
    scaleMode,
    focusedEvents,
    orderedAllLaneEvents,
    selectedEvent,
    orientation,
    onOpenChapter,
    onSelectEra,
    onSelectEventId,
  ]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: container.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !scrollContainerRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    scrollContainerRef.current.scrollLeft = dragStateRef.current.startScroll - dx;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const selectedX =
    selectedEvent && selectedEvent.region !== 'cosmic'
      ? getEventX(selectedEvent)
      : null;
  const selectedY =
    selectedEvent && selectedEvent.region !== 'cosmic'
      ? getEventY(selectedEvent)
      : null;

  // Collision-free vertical node placements across all 4 swimlane columns
  const verticalColumnPlacements = useMemo(() => {
    const map = new Map<
      RegionalLaneId,
      Array<{ ev: TimelineEvent; exactY: number; cardY: number }>
    >();
    const minCardGap = 62;

    for (const lane of lanes) {
      const laneEvents = orderedAllLaneEvents.filter((ev) => ev.region === lane.id);
      const placed: Array<{ ev: TimelineEvent; exactY: number; cardY: number }> = [];
      let lastBottom = -Infinity;

      for (const ev of laneEvents) {
        const exactY = getEventY(ev);
        const cardY = Math.max(exactY, lastBottom + minCardGap);
        lastBottom = cardY;
        placed.push({ ev, exactY, cardY });
      }
      map.set(lane.id, placed);
    }
    return map;
  }, [lanes, orderedAllLaneEvents, verticalTrackHeight, scaleMode, eraRange, timeAnchors, totalChapters]);

  const resolvedVerticalHeight = useMemo(() => {
    let maxY = verticalTrackHeight;
    verticalColumnPlacements.forEach((items) => {
      const last = items[items.length - 1];
      if (last && last.cardY + 64 > maxY) {
        maxY = last.cardY + 64;
      }
    });
    return maxY;
  }, [verticalColumnPlacements, verticalTrackHeight]);

  const setNodeRef = (id: string) => (el: HTMLButtonElement | null) => {
    if (el) {
      nodeButtonRefs.current.set(id, el);
    } else {
      nodeButtonRefs.current.delete(id);
    }
  };

  const isLaneDimmed = (laneId: RegionalLaneId): boolean =>
    activeRegions.length > 0 && !activeRegions.includes(laneId);

  const selectedEraAccent = selectedEvent
    ? getEraPreset(selectedEvent.era, eraPresets).accent
    : activeEraPreset.accent;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Editorial Section Header + Dual Axis & Zoom Controls */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
        <div>
          <p
            className="text-[11px] uppercase tracking-[0.18em] font-semibold tabular-dates"
            style={{ color: activeEraPreset.accent }}
          >
            {moduleConfig.label} · Parallel Chronology · {totalChapters} Chapters
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--color-text)] mt-1 tracking-tight">
            {moduleConfig.id === 'little-history'
              ? '“When Did That Happen?”'
              : moduleConfig.timelineHeading}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] mt-1.5 max-w-2xl leading-relaxed">
            {moduleConfig.timelineSubheading}
          </p>
        </div>

        {/* Dual Axis Toggles (Orientation + Scale) & Zoom Deck */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Axis 1: Orientation */}
          <div
            className="inline-flex rounded-lg overflow-hidden border border-[var(--color-border-ink)] bg-[var(--color-bg)]"
            role="group"
            aria-label="Timeline orientation axis"
          >
            <button
              type="button"
              onClick={() => onChangeOrientation('horizontal')}
              aria-pressed={orientation === 'horizontal'}
              title="Horizontal tracks (Shortcut: H)"
              className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                orientation === 'horizontal'
                  ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" aria-hidden="true" />
              Horizontal
            </button>
            <button
              type="button"
              onClick={() => onChangeOrientation('vertical')}
              aria-pressed={orientation === 'vertical'}
              title="Vertical parallel columns (Shortcut: V)"
              className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-l border-[var(--color-border-ink)] transition-colors ${
                orientation === 'vertical'
                  ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" aria-hidden="true" />
              Vertical
            </button>
          </div>

          {/* Axis 2: Time Scale */}
          <div
            className="inline-flex rounded-lg overflow-hidden border border-[var(--color-border-ink)] bg-[var(--color-bg)]"
            role="group"
            aria-label="Timeline scale axis"
          >
            <button
              type="button"
              onClick={() => onChangeScaleMode('chronological')}
              aria-pressed={scaleMode === 'chronological'}
              title="Chronological time scale (Shortcut: S)"
              className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                scaleMode === 'chronological'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {moduleConfig.id === 'little-history' ? 'Deep Time' : 'Chronological'}
            </button>
            <button
              type="button"
              onClick={() => onChangeScaleMode('chapter-pace')}
              aria-pressed={scaleMode === 'chapter-pace'}
              title={`Evenly spaced across all ${totalChapters} chapters (Shortcut: S)`}
              className={`px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer border-l border-[var(--color-border-ink)] transition-colors ${
                scaleMode === 'chapter-pace'
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Chapter Pace
            </button>
          </div>

          {/* Zoom & Reset */}
          <div
            className="inline-flex rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg)]"
            role="group"
            aria-label="Timeline zoom"
          >
            <button
              type="button"
              onClick={() =>
                onChangeZoom(Math.max(1, Number((zoom - 0.35).toFixed(2))))
              }
              disabled={zoom <= 1}
              aria-label="Zoom out timeline (Shortcut: -)"
              title="Zoom out (-)"
              className="px-2.5 py-1.5 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 py-1.5 text-xs tabular-dates text-[var(--color-text-muted)] border-x border-[var(--color-border)]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() =>
                onChangeZoom(Math.min(2.8, Number((zoom + 0.35).toFixed(2))))
              }
              disabled={zoom >= 2.8}
              aria-label="Zoom in timeline (Shortcut: +)"
              title="Zoom in (+)"
              className="px-2.5 py-1.5 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              aria-label="Reset timeline filters, era, and zoom (Shortcut: R)"
              title="Reset all filters & zoom (R)"
              className="px-2.5 py-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] border-l border-[var(--color-border)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Theme & Swimlane Secondary Filter Row */}
      <div className="py-3.5 border-b border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by historical theme"
        >
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] mr-1">
            Themes:
          </span>
          {THEME_META.map((theme) => {
            const active = activeThemes.includes(theme.id);
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => toggleTheme(theme.id)}
                aria-pressed={active}
                className={`px-2.5 py-1 rounded-lg text-xs border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] border-[var(--color-inverted-bg)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-border-ink)]'
                }`}
              >
                <span
                  style={{
                    color: active ? 'var(--color-inverted-text)' : theme.accent,
                  }}
                  aria-hidden="true"
                >
                  {theme.symbol}
                </span>
                {theme.label}
              </button>
            );
          })}
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Focus regional swimlanes"
        >
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] mr-1">
            Lanes:
          </span>
          {lanes.map((lane) => {
            const active = activeRegions.includes(lane.id);
            return (
              <button
                key={lane.id}
                type="button"
                onClick={() => toggleRegion(lane.id)}
                aria-pressed={active}
                title="Focus this lane while keeping other parallel lanes visible"
                className={`px-2.5 py-1 rounded-lg text-xs border transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[var(--color-inverted-text)] font-medium'
                    : 'bg-[var(--color-bg)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-border-ink)]'
                }`}
                style={
                  active
                    ? { backgroundColor: lane.accent, borderColor: lane.accent }
                    : undefined
                }
              >
                {lane.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Era & Scale Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs text-[var(--color-text-muted)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: activeEraPreset.accent }}
            aria-hidden="true"
          />
          <span className="font-semibold text-[var(--color-text)]">{activeEraPreset.label}</span>
          <span className="text-[var(--color-border-strong)]">·</span>
          <span className="tabular-dates">{activeEraPreset.dateRange}</span>
          <span className="text-[var(--color-border-strong)]">·</span>
          <span>
            {scaleMode === 'chronological'
              ? moduleConfig.id === 'little-history'
                ? 'Compressed Deep Time axis'
                : 'Chronological axis'
              : `Evenly paced Chapters 1–${totalChapters} axis`}
          </span>
          {activeRegions.length > 0 && (
            <>
              <span className="text-[var(--color-border-strong)]">·</span>
              <span className="text-[var(--color-accent)] font-medium">
                Focused on {activeRegions.length} of {lanes.length} lanes (other lanes dimmed)
              </span>
            </>
          )}
        </div>
        <div className="flex items-center gap-3 tabular-dates">
          <span>
            {focusedEvents.length} of {timelineEvents.length} chapters in focus
          </span>
          {orientation === 'horizontal' ? (
            <span className="hidden sm:inline-flex items-center gap-1 text-[var(--color-text-subtle)]">
              <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              {zoom > 1 ? 'Drag, scroll, or use ← →' : 'Full span fitted · + to zoom'}
            </span>
          ) : (
            <span className="hidden sm:inline text-[var(--color-text-subtle)]">
              Parallel columns · Use ↑ ↓ to step
            </span>
          )}
        </div>
      </div>

      {/* COSMIC ORIGIN BANNER (Chapter 1 — Deep Time belongs to the whole cosmos, NOT Americas & Global) */}
      {cosmicEvent && (
        <div className="mb-3">
          <button
            type="button"
            ref={setNodeRef(cosmicEvent.id)}
            onClick={() => onSelectEventId(cosmicEvent.id)}
            aria-pressed={selectedEvent?.id === cosmicEvent.id}
            className={`w-full text-left rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors cursor-pointer ${
              selectedEvent?.id === cosmicEvent.id
                ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)] border-[var(--color-selected-border)]'
                : 'bg-[var(--color-plum-soft)] text-[var(--color-text)] border-[var(--color-border-strong)] hover:border-[var(--color-plum)]'
            } ${activeRegions.length > 0 ? 'opacity-65' : ''}`}
          >
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10.5px] uppercase tracking-[0.14em] font-semibold ${
                  selectedEvent?.id === cosmicEvent.id
                    ? 'bg-[var(--color-plum)] text-[var(--color-inverted-text)]'
                    : 'bg-[var(--color-bg)] text-[var(--color-plum)] border border-[var(--color-border-strong)]'
                }`}
              >
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Cosmic Origin · Ch. 01
              </span>
              <span className="font-editorial text-sm sm:text-base font-semibold">
                {cosmicEvent.title}
              </span>
              <span
                className={`text-xs tabular-dates ${
                  selectedEvent?.id === cosmicEvent.id
                    ? 'text-[var(--color-ochre-highlight)]'
                    : 'text-[var(--color-text-muted)]'
                }`}
              >
                ({cosmicEvent.dateLabel})
              </span>
            </div>
            <span
              className={`text-xs shrink-0 ${
                selectedEvent?.id === cosmicEvent.id
                  ? 'text-[var(--color-selected-muted)]'
                  : 'text-[var(--color-plum)] font-medium'
              }`}
            >
              Shared Earth before regional lanes →
            </span>
          </button>
        </div>
      )}

      {/* EMPTY FILTER STATE */}
      {eraAndThemeEvents.length === 0 ? (
        <div className="rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] p-8 text-center">
          <p className="font-editorial text-xl font-semibold text-[var(--color-text)]">
            No milestones match this combination of era and theme.
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
            Clear a theme filter or return to {eraPresets[0].label} to view all {totalChapters} chapter milestones.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Filters & Era (R)
          </button>
        </div>
      ) : orientation === 'horizontal' ? (
        /* HORIZONTAL PARALLEL TIMELINE MODE */
        <div className="rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-bg)] flex overflow-hidden">
          {/* Fixed Left Swimlane Labels — All 4 parallel lanes ALWAYS remain present */}
          <div className="w-36 sm:w-48 shrink-0 border-r border-[var(--color-border-ink)] bg-[var(--color-surface)] z-10">
            <div className="h-10 border-b border-[var(--color-border)] px-3 flex items-center text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] tabular-dates">
              {scaleMode === 'chronological' ? 'Lane / Year' : 'Lane / Ch.'}
            </div>
            {lanes.map((lane) => {
              const dimmed = isLaneDimmed(lane.id);
              return (
                <button
                  key={lane.id}
                  type="button"
                  onClick={() => toggleRegion(lane.id)}
                  title={
                    dimmed
                      ? `Click to focus ${lane.label}`
                      : `Toggle focus on ${lane.label}`
                  }
                  className={`w-full text-left border-b last:border-b-0 border-[var(--color-border)] px-3 flex flex-col justify-center transition-all cursor-pointer hover:bg-[var(--color-surface-elevated)] ${
                    dimmed ? 'h-16 opacity-55' : 'h-28'
                  }`}
                >
                  <span
                    className="w-5 h-[2px] mb-1"
                    style={{ backgroundColor: lane.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-editorial text-xs sm:text-[13.5px] font-semibold text-[var(--color-text)] leading-snug">
                    {lane.label}
                  </span>
                  {dimmed && (
                    <span className="text-[10px] text-[var(--color-text-subtle)] mt-0.5">
                      Dimmed · click to focus
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scrollable / Pannable Horizontal Parallel Track */}
          <div
            ref={scrollContainerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`flex-1 archival-scroll select-none ${
              zoom > 1
                ? 'overflow-x-auto cursor-grab active:cursor-grabbing'
                : 'overflow-x-hidden'
            }`}
          >
            <div
              className="relative"
              style={{ width: zoom <= 1 ? '100%' : `${trackWidth}px` }}
            >
              {/* Top Chronology or Chapter Tick Axis (edge-aware so labels never clip at left/right edge) */}
              <div className="h-10 border-b border-[var(--color-border)] relative bg-[var(--color-bg)]">
                {visibleTicks.map((tick, idx) => {
                  const norm = posToNormalized(tick.pos);
                  const x = getHorizontalXFromPos(tick.pos);
                  // Keep tick density clean at 100% zoom
                  if (zoom <= 1 && visibleTicks.length > 9 && idx % 2 === 1 && idx !== visibleTicks.length - 1) {
                    return (
                      <div
                        key={tick.label}
                        className="absolute bottom-0 w-px h-1.5 bg-[var(--color-border-strong)] pointer-events-none"
                        style={{ left: `${x}px` }}
                      />
                    );
                  }
                  const edgeClass =
                    norm < 0.08
                      ? 'translate-x-0 items-start'
                      : norm > 0.92
                      ? '-translate-x-full items-end'
                      : '-translate-x-1/2 items-center';
                  return (
                    <div
                      key={tick.label}
                      className={`absolute top-0 bottom-0 flex flex-col justify-between pointer-events-none ${edgeClass}`}
                      style={{ left: `${x}px` }}
                    >
                      <span className="pt-2 text-[10.5px] font-medium text-[var(--color-text-muted)] tabular-dates whitespace-nowrap">
                        {tick.label}
                      </span>
                      <span className="w-px h-2 bg-[var(--color-border-ink)]" />
                    </div>
                  );
                })}
              </div>

              {/* Simultaneous Vertical Highlight Band across all 4 swimlanes */}
              {selectedX !== null && (
                <div
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 w-9 -translate-x-1/2 bg-[var(--color-accent)]/12 border-x border-[var(--color-accent)]/35 pointer-events-none z-0"
                  style={{ left: `${selectedX}px` }}
                />
              )}

              {/* All 4 Swimlanes — Dimmed lanes compact gracefully instead of disappearing */}
              {lanes.map((lane) => {
                const dimmed = isLaneDimmed(lane.id);
                const laneEvents = orderedAllLaneEvents.filter(
                  (e) => e.region === lane.id
                );
                let lastTopRight = -Infinity;
                let lastBottomRight = -Infinity;
                const placements = laneEvents.map((ev) => {
                  const pos = eventToAxisPosition(
                    ev,
                    scaleMode,
                    timeAnchors,
                    totalChapters
                  );
                  const norm = posToNormalized(pos);
                  const x = getHorizontalXFromPos(pos);
                  const fullHalfW = Math.max(44, (ev.shortLabel.length + 5) * 3.3);
                  const compactHalfW = 20;
                  const fitsFullTop = x - fullHalfW > lastTopRight + 6;
                  const fitsFullBottom = x - fullHalfW > lastBottomRight + 6;
                  const fitsCompactTop = x - compactHalfW > lastTopRight + 4;
                  const fitsCompactBottom = x - compactHalfW > lastBottomRight + 4;

                  let placeTop = true;
                  let compact = false;

                  if (fitsFullTop && !fitsFullBottom) {
                    placeTop = true;
                  } else if (!fitsFullTop && fitsFullBottom) {
                    placeTop = false;
                  } else if (fitsFullTop && fitsFullBottom) {
                    placeTop = lastTopRight <= lastBottomRight;
                  } else {
                    // Dense region at low zoom: use compact Ch.N pill so zero text overlaps; full label expands on hover/selection
                    compact = true;
                    if (fitsCompactTop && !fitsCompactBottom) {
                      placeTop = true;
                    } else if (!fitsCompactTop && fitsCompactBottom) {
                      placeTop = false;
                    } else {
                      placeTop = lastTopRight <= lastBottomRight;
                    }
                  }

                  const usedHalfW = compact ? compactHalfW : fullHalfW;
                  if (placeTop) {
                    lastTopRight = Math.max(lastTopRight, x + usedHalfW);
                  } else {
                    lastBottomRight = Math.max(lastBottomRight, x + usedHalfW);
                  }
                  return { ev, x, norm, placeTop, compact };
                });

                return (
                  <div
                    key={lane.id}
                    className={`border-b last:border-b-0 border-[var(--color-border)] relative transition-all ${
                      dimmed ? 'h-16 opacity-50' : 'h-28'
                    }`}
                    style={{ backgroundColor: lane.bgTint }}
                  >
                    <div
                      className="absolute left-0 right-0 top-1/2 h-px bg-[var(--color-border)]"
                      aria-hidden="true"
                    />
                    {visibleTicks.map((tick) => (
                      <div
                        key={`${lane.id}-${tick.label}`}
                        className="absolute top-0 bottom-0 w-px bg-[var(--color-border)]/45 pointer-events-none"
                        style={{ left: `${getHorizontalXFromPos(tick.pos)}px` }}
                      />
                    ))}

                    {placements.map(({ ev, x, norm, placeTop, compact }) => {
                      const isSelected = selectedEvent?.id === ev.id;
                      const isExplored = exploredChapters.includes(ev.chapterNumber);
                      const eraAccent = getEraPreset(ev.era, eraPresets).accent;
                      const labelAlignClass =
                        norm < 0.1
                          ? 'left-0 translate-x-0'
                          : norm > 0.88
                          ? 'right-0 translate-x-0'
                          : 'left-1/2 -translate-x-1/2';

                      return (
                        <button
                          key={ev.id}
                          ref={setNodeRef(ev.id)}
                          type="button"
                          onClick={() => onSelectEventId(ev.id)}
                          aria-pressed={isSelected}
                          aria-label={`${ev.title} (${ev.dateLabel}, Chapter ${ev.chapterNumber})`}
                          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:z-40 hover:z-40 ${
                            isSelected ? 'z-30' : 'z-10'
                          }`}
                          style={{ left: `${x}px` }}
                        >
                          <span
                            className={`block w-3.5 h-3.5 rotate-45 border-2 transition-transform ${
                              isSelected
                                ? 'scale-125 border-[var(--color-text)]'
                                : isExplored
                                ? 'bg-[var(--color-forest)] border-[var(--color-text)] group-hover:scale-125'
                                : 'bg-[var(--color-bg)] border-[var(--color-text)] group-hover:scale-125 group-hover:bg-[var(--color-ochre-soft)]'
                            }`}
                            style={isSelected ? { backgroundColor: eraAccent } : undefined}
                          />
                          {(!dimmed || isSelected) && (
                            <span
                              className={`absolute whitespace-nowrap px-1.5 py-0.5 rounded text-[10.5px] leading-tight border transition-colors ${labelAlignClass} ${
                                placeTop ? 'bottom-4' : 'top-4'
                              } ${
                                isSelected
                                  ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)] border-[var(--color-selected-border)] font-semibold'
                                  : 'bg-[var(--color-bg)]/95 text-[var(--color-text)] border-[var(--color-border)] group-hover:bg-[var(--color-selected-bg)] group-hover:text-[var(--color-selected-text)] group-hover:border-[var(--color-selected-border)]'
                              }`}
                            >
                              <span className="tabular-dates text-[9.5px] opacity-80">
                                Ch.{ev.chapterNumber}
                              </span>
                              <span
                                className={
                                  compact && !isSelected
                                    ? 'hidden group-hover:inline group-focus-visible:inline ml-1'
                                    : 'ml-1'
                                }
                              >
                                {ev.shortLabel}
                              </span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* VERTICAL PARALLEL SWIMLANE MATRIX (Multi-column on Desktop, Clean Stream on Mobile) */
        <>
          {/* Desktop Multi-Column Vertical Parallel Matrix — all 4 lanes stay visible */}
          <div className="hidden md:block rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-bg)] overflow-hidden">
            {/* Column Headers */}
            <div
              className="grid border-b border-[var(--color-border-ink)] bg-[var(--color-surface)]"
              style={{
                gridTemplateColumns: '96px repeat(4, minmax(0, 1fr))',
              }}
            >
              <div className="px-3 py-3 border-r border-[var(--color-border-ink)] flex items-center text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] tabular-dates">
                {scaleMode === 'chronological' ? 'Epoch' : 'Chapter'}
              </div>
              {lanes.map((lane) => {
                const dimmed = isLaneDimmed(lane.id);
                return (
                  <button
                    key={lane.id}
                    type="button"
                    onClick={() => toggleRegion(lane.id)}
                    className={`text-left px-3.5 py-3 border-r last:border-r-0 border-[var(--color-border)] cursor-pointer hover:bg-[var(--color-surface-elevated)] transition-opacity ${
                      dimmed ? 'opacity-50' : ''
                    }`}
                  >
                    <span
                      className="block w-6 h-[2px] mb-1.5"
                      style={{ backgroundColor: lane.accent }}
                      aria-hidden="true"
                    />
                    <span className="font-editorial text-sm font-semibold text-[var(--color-text)] leading-snug">
                      {lane.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Parallel Vertical Swimlane Canvas */}
            <div className="max-h-[680px] overflow-y-auto archival-scroll">
              <div
                className="grid relative"
                style={{
                  gridTemplateColumns: '96px repeat(4, minmax(0, 1fr))',
                  height: `${resolvedVerticalHeight}px`,
                }}
              >
                {/* Horizontal Simultaneous Band across all 4 columns */}
                {selectedY !== null && (
                  <div
                    aria-hidden="true"
                    className="absolute left-24 right-0 h-11 -translate-y-1/2 bg-[var(--color-accent)]/12 border-y border-[var(--color-accent)]/35 pointer-events-none z-0"
                    style={{ top: `${selectedY}px` }}
                  />
                )}

                {/* Left Chronological / Chapter Tick Spine */}
                <div className="relative border-r border-[var(--color-border-ink)] bg-[var(--color-surface)]/80">
                  {visibleTicks.map((tick) => {
                    const y = getVerticalYFromPos(tick.pos);
                    return (
                      <div
                        key={`v-tick-${tick.label}`}
                        className="absolute left-0 right-0 -translate-y-1/2 flex items-center justify-end pr-2 gap-1.5 pointer-events-none"
                        style={{ top: `${y}px` }}
                      >
                        <span className="text-[10.5px] font-medium text-[var(--color-text-muted)] tabular-dates whitespace-nowrap">
                          {tick.label}
                        </span>
                        <span className="w-2 h-px bg-[var(--color-border-ink)]" />
                      </div>
                    );
                  })}
                </div>

                {/* All 4 Vertical Swimlane Columns */}
                {lanes.map((lane) => {
                  const dimmed = isLaneDimmed(lane.id);
                  const placed = verticalColumnPlacements.get(lane.id) ?? [];
                  return (
                    <div
                      key={`v-col-${lane.id}`}
                      className={`relative border-r last:border-r-0 border-[var(--color-border)] transition-opacity ${
                        dimmed ? 'opacity-45' : ''
                      }`}
                      style={{ backgroundColor: lane.bgTint }}
                    >
                      <div
                        className="absolute top-0 bottom-0 left-4 w-px bg-[var(--color-border)]"
                        aria-hidden="true"
                      />
                      {visibleTicks.map((tick) => (
                        <div
                          key={`v-grid-${lane.id}-${tick.label}`}
                          className="absolute left-0 right-0 h-px bg-[var(--color-border)]/50 pointer-events-none"
                          style={{ top: `${getVerticalYFromPos(tick.pos)}px` }}
                        />
                      ))}

                      {placed.map(({ ev, cardY }) => {
                        const isSelected = selectedEvent?.id === ev.id;
                        const isExplored = exploredChapters.includes(ev.chapterNumber);
                        return (
                          <button
                            key={ev.id}
                            ref={setNodeRef(ev.id)}
                            type="button"
                            onClick={() => onSelectEventId(ev.id)}
                            aria-pressed={isSelected}
                            aria-label={`${ev.title} (${ev.dateLabel}, Chapter ${ev.chapterNumber})`}
                            className={`absolute left-2.5 right-2.5 -translate-y-1/2 flex items-center gap-2 text-left group cursor-pointer ${
                              isSelected ? 'z-30' : 'z-10 hover:z-20'
                            }`}
                            style={{ top: `${cardY}px` }}
                          >
                            <span
                              className={`w-3 h-3 rotate-45 border-2 shrink-0 transition-transform ${
                                isSelected
                                  ? 'scale-125 bg-[var(--color-accent)] border-[var(--color-text)]'
                                  : isExplored
                                  ? 'bg-[var(--color-forest)] border-[var(--color-text)] group-hover:scale-125'
                                  : 'bg-[var(--color-bg)] border-[var(--color-text)] group-hover:scale-125'
                              }`}
                            />
                            <span
                              className={`flex-1 min-w-0 px-2 py-1 rounded border text-[11px] leading-snug transition-colors ${
                                isSelected
                                  ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)] border-[var(--color-selected-border)]'
                                  : 'bg-[var(--color-bg)]/95 text-[var(--color-text)] border-[var(--color-border)] group-hover:border-[var(--color-border-ink)]'
                              }`}
                            >
                              <span className="block font-medium">
                                {ev.shortLabel}
                              </span>
                              <span
                                className={`block text-[10px] tabular-dates mt-0.5 ${
                                  isSelected
                                    ? 'text-[var(--color-ochre-highlight)]'
                                    : 'text-[var(--color-text-muted)]'
                                }`}
                              >
                                Ch.{ev.chapterNumber} · {ev.dateLabel}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Vertical Chronological Stream (Default on 390px screens) */}
          <div className="md:hidden rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-bg)] divide-y divide-[var(--color-border)] overflow-hidden">
            {orderedAllLaneEvents.map((ev) => {
              const lane = lanes.find((r) => r.id === ev.region) ?? lanes[0];
              const dimmed =
                ev.region !== 'cosmic' && isLaneDimmed(ev.region);
              const isSelected = selectedEvent?.id === ev.id;
              const isExplored = exploredChapters.includes(ev.chapterNumber);
              return (
                <div
                  key={ev.id}
                  className={`p-4 flex flex-col gap-1.5 transition-colors ${
                    isSelected ? 'bg-[var(--color-surface)]' : ''
                  } ${dimmed ? 'opacity-50' : ''}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="tabular-dates font-semibold text-[var(--color-text)]">
                      {ev.dateLabel} · Ch. {ev.chapterNumber}
                      {isExplored ? ' · Explored' : ''}
                    </span>
                    <span className="text-[11px] font-medium" style={{ color: lane.accent }}>
                      {lane.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectEventId(ev.id)}
                    className="text-left font-editorial text-lg font-semibold text-[var(--color-text)] hover:text-[var(--color-accent)] leading-snug cursor-pointer"
                  >
                    {ev.title}
                  </button>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{ev.summary}</p>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* INLINE VISUAL PREVIEW CARD FOR SELECTED TIMELINE NODE */}
      {selectedEvent && (
        <section
          aria-label="Selected timeline milestone preview"
          className="mt-5 rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <div
                className="text-xs tabular-dates uppercase tracking-[0.14em] font-semibold"
                style={{ color: selectedEraAccent }}
              >
                Chapter {String(selectedEvent.chapterNumber).padStart(2, '0')} ·{' '}
                {selectedEvent.dateLabel} · {getRegionLabel(selectedEvent.region, lanes)}
              </div>
              <h2 className="font-editorial text-2xl font-semibold text-[var(--color-text)] mt-1">
                {selectedEvent.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--color-text)]">
                {selectedEvent.summary}
              </p>
              <p className="mt-3 pt-3 border-t border-[var(--color-border)] font-editorial italic text-[15px] text-[var(--color-text-muted)]">
                “{selectedEvent.gombrichHook}”
              </p>

              {/* Accurate Theme Tags for this Milestone */}
              <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                {selectedEvent.themes.map((tId) => {
                  const meta = THEME_META.find((t) => t.id === tId);
                  if (!meta) return null;
                  return (
                    <span
                      key={tId}
                      className="px-2 py-0.5 rounded text-[11px] bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                    >
                      <span style={{ color: meta.accent }} className="mr-1" aria-hidden="true">
                        {meta.symbol}
                      </span>
                      {meta.label}
                    </span>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChapter(selectedEvent.chapterNumber)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--color-accent)] text-[var(--color-accent-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] transition-colors cursor-pointer"
                >
                  <span>
                    Explore Chapter {selectedEvent.chapterNumber} & Interactive Diagram
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Parallel "Meanwhile Across the World" Panel — Real context for EVERY milestone */}
            <div className="lg:col-span-5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold">
                Meanwhile Across the World
              </p>
              <p className="text-xs sm:text-[13px] text-[var(--color-text)] mt-2 leading-relaxed">
                {selectedEvent.simultaneousNote}
              </p>
              {simultaneousEvents.length > 0 && (
                <ul className="mt-3.5 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                  {simultaneousEvents.slice(0, 3).map((sim) => {
                    const simLane = lanes.find((r) => r.id === sim.region);
                    return (
                      <li
                        key={sim.id}
                        className="py-2.5 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onSelectEventId(sim.id)}
                            className="text-left text-xs font-semibold text-[var(--color-text)] hover:text-[var(--color-accent)] cursor-pointer"
                          >
                            {sim.title}
                          </button>
                          <div className="text-[11px] text-[var(--color-text-muted)] tabular-dates mt-0.5">
                            {sim.dateLabel} · {simLane?.label ?? getRegionLabel(sim.region, lanes)} · Ch.{' '}
                            {sim.chapterNumber}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(sim.chapterNumber)}
                          className="text-[11px] text-[var(--color-slate)] hover:underline shrink-0 cursor-pointer"
                        >
                          Read →
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
