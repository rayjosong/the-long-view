import { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import landAtlas from 'world-atlas/land-110m.json';
import type { EraPresetId, HistoryModuleConfig } from '../types/history.ts';
import { getAtlasStopMatchForEra } from '../utils/timelineMath.ts';
import { isEditableTarget } from '../utils/keyboard.ts';
import { ACCENT_HEX, WoodcutDefs } from './diagrams/WoodcutDefs.tsx';
import {
  ArrowRight,
  Compass,
  Focus,
  Move,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface AtlasViewProps {
  moduleConfig: HistoryModuleConfig;
  activeEra: EraPresetId;
  stopIndex: number;
  onChangeStopIndex: (index: number) => void;
  onResetEra: () => void;
  onOpenChapter: (chapterNumber: number) => void;
  keyboardEnabled: boolean;
}

type SelectedMapItem =
  | { kind: 'route'; id: string }
  | { kind: 'city'; id: string }
  | { kind: 'territory'; id: string };

const MAP_W = 1000;
const MAP_H = 520;

// Build real world coastline GeoJSON once from Natural Earth 110m TopoJSON
type TopoInput = Parameters<typeof feature>[0];
type TopoObjInput = Parameters<typeof feature>[1];
const worldTopology = landAtlas as unknown as {
  objects: { land: TopoObjInput };
};
const LAND_GEO = feature(
  worldTopology as unknown as TopoInput,
  worldTopology.objects.land
);
const PROJECTION = geoNaturalEarth1().fitExtent(
  [
    [14, 14],
    [MAP_W - 14, MAP_H - 14],
  ],
  LAND_GEO
);
const GEO_PATH = geoPath(PROJECTION);
const LAND_PATH_D = GEO_PATH(LAND_GEO) ?? '';
const GRATICULE_PATH_D = GEO_PATH(geoGraticule10()) ?? '';

// Major river accents in real [lon, lat] coordinates
const NILE_PATH_D =
  GEO_PATH({
    type: 'LineString',
    coordinates: [
      [31.2, 31.2],
      [31.2, 29.8],
      [32.6, 25.7],
      [32.9, 24.0],
      [32.5, 15.6],
    ],
  }) ?? '';
const EUPHRATES_PATH_D =
  GEO_PATH({
    type: 'LineString',
    coordinates: [
      [38.5, 37.5],
      [39.0, 35.8],
      [44.4, 32.5],
      [47.8, 30.5],
    ],
  }) ?? '';

function clampPan(
  pan: { x: number; y: number },
  zoom: number
): { x: number; y: number } {
  const vbW = MAP_W / zoom;
  const vbH = MAP_H / zoom;
  return {
    x: Math.max(0, Math.min(MAP_W - vbW, pan.x)),
    y: Math.max(0, Math.min(MAP_H - vbH, pan.y)),
  };
}

function computeCameraForDefault(defaultView: {
  coords?: [number, number];
  zoom: number;
}): { zoom: number; pan: { x: number; y: number } } {
  const zoom = Math.max(1, Math.min(3.4, Number(defaultView.zoom.toFixed(2))));
  if (!defaultView.coords || zoom <= 1) {
    return { zoom: 1, pan: { x: 0, y: 0 } };
  }
  const center = PROJECTION(defaultView.coords) ?? [MAP_W / 2, MAP_H / 2];
  const vbW = MAP_W / zoom;
  const vbH = MAP_H / zoom;
  return {
    zoom,
    pan: clampPan({ x: center[0] - vbW / 2, y: center[1] - vbH / 2 }, zoom),
  };
}

export function AtlasView({
  moduleConfig,
  activeEra,
  stopIndex,
  onChangeStopIndex,
  onResetEra,
  onOpenChapter,
  keyboardEnabled,
}: AtlasViewProps) {
  const {
    atlasStops,
    atlasCities,
    atlasRoutes,
    atlasTerritories,
    eraPresets,
    chapters,
    atlasFocusButton,
    atlasDefaultView,
  } = moduleConfig;

  const getModuleChapterTitle = (chapterNumber: number): string =>
    (chapters.find((c) => c.number === chapterNumber) ?? chapters[0])?.title ??
    `Chapter ${chapterNumber}`;

  const eraMatch = useMemo(
    () => getAtlasStopMatchForEra(atlasStops, activeEra, eraPresets),
    [atlasStops, activeEra, eraPresets]
  );
  const activeEraPreset = useMemo(
    () => eraPresets.find((e) => e.id === activeEra) ?? eraPresets[0],
    [eraPresets, activeEra]
  );

  const safeStopIndex = Math.max(
    0,
    Math.min(atlasStops.length - 1, stopIndex)
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<SelectedMapItem | null>(
    null
  );
  const initialCamera = computeCameraForDefault(atlasDefaultView);
  const [mapZoom, setMapZoom] = useState<number>(initialCamera.zoom);
  const [mapPan, setMapPan] = useState<{ x: number; y: number }>(
    initialCamera.pan
  );

  const svgRef = useRef<SVGSVGElement | null>(null);
  const panDragRef = useRef<{
    active: boolean;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
    moved: boolean;
  }>({
    active: false,
    startClientX: 0,
    startClientY: 0,
    startPanX: 0,
    startPanY: 0,
    moved: false,
  });

  const prevEraRef = useRef<EraPresetId>(activeEra);
  const prevModuleIdRef = useRef(moduleConfig.id);

  // Reframe map cleanly whenever user switches between Little History, Korea, China, Church History
  useEffect(() => {
    if (prevModuleIdRef.current !== moduleConfig.id) {
      prevModuleIdRef.current = moduleConfig.id;
      prevEraRef.current = activeEra;
      setIsPlaying(false);
      setSelectedItem(null);
      const nextCam = computeCameraForDefault(atlasDefaultView);
      setMapZoom(nextCam.zoom);
      setMapPan(nextCam.pan);
    }
  }, [moduleConfig.id, atlasDefaultView, activeEra]);

  useEffect(() => {
    if (prevEraRef.current !== activeEra) {
      prevEraRef.current = activeEra;
      setIsPlaying(false);
      onChangeStopIndex(eraMatch.defaultIndex);
      setSelectedItem(null);
    }
  }, [activeEra, eraMatch.defaultIndex, onChangeStopIndex]);

  const currentStop = atlasStops[safeStopIndex] ?? atlasStops[0];
  const currentYear = currentStop.year;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      if (safeStopIndex >= atlasStops.length - 1) {
        setIsPlaying(false);
      } else {
        onChangeStopIndex(safeStopIndex + 1);
      }
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying, safeStopIndex, atlasStops.length, onChangeStopIndex]);

  const activeTerritories = useMemo(
    () =>
      atlasTerritories.filter(
        (t) => currentYear >= t.activeFrom && currentYear <= t.activeTo
      ),
    [atlasTerritories, currentYear]
  );

  const activeRoutes = useMemo(
    () =>
      atlasRoutes.filter(
        (r) => currentYear >= r.activeFrom && currentYear <= r.activeTo
      ),
    [atlasRoutes, currentYear]
  );

  const activeCities = useMemo(
    () =>
      atlasCities.filter(
        (c) => currentYear >= c.activeFrom && currentYear <= c.activeTo
      ),
    [atlasCities, currentYear]
  );

  // Project territories, routes, and cities dynamically onto the real world coastline projection
  const projectedTerritories = useMemo(
    () =>
      activeTerritories.map((terr) => ({
        terr,
        pathD:
          GEO_PATH({
            type: 'Polygon',
            coordinates: [terr.polygon],
          }) ?? '',
      })),
    [activeTerritories]
  );

  const projectedRoutes = useMemo(
    () =>
      activeRoutes.map((route) => {
        const pathD =
          GEO_PATH({
            type: 'LineString',
            coordinates: route.waypoints,
          }) ?? '';
        const labelPt = PROJECTION(route.labelCoords) ?? [500, 260];
        return { route, pathD, labelPt };
      }),
    [activeRoutes]
  );

  const projectedCities = useMemo(
    () =>
      activeCities.map((city) => {
        const pt = PROJECTION(city.coords) ?? [500, 260];
        return { city, x: pt[0], y: pt[1] };
      }),
    [activeCities]
  );

  // Zoom / Pan helpers
  const applyZoom = (nextZoom: number, focusCenter?: { x: number; y: number }) => {
    const clampedZoom = Math.max(1, Math.min(3.4, Number(nextZoom.toFixed(2))));
    const prevVbW = MAP_W / mapZoom;
    const prevVbH = MAP_H / mapZoom;
    const center = focusCenter ?? {
      x: mapPan.x + prevVbW / 2,
      y: mapPan.y + prevVbH / 2,
    };
    const nextVbW = MAP_W / clampedZoom;
    const nextVbH = MAP_H / clampedZoom;
    setMapZoom(clampedZoom);
    setMapPan(
      clampPan(
        {
          x: center.x - nextVbW / 2,
          y: center.y - nextVbH / 2,
        },
        clampedZoom
      )
    );
  };

  const focusModuleRegion = () => {
    const center = PROJECTION(atlasFocusButton.coords) ?? [545, 160];
    applyZoom(atlasFocusButton.zoom, { x: center[0], y: center[1] });
  };

  const resetMapCamera = () => {
    setMapZoom(1);
    setMapPan({ x: 0, y: 0 });
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mapZoom <= 1) return;
    if ((e.target as HTMLElement).closest('[data-map-interactive="true"]')) return;
    panDragRef.current = {
      active: true,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: mapPan.x,
      startPanY: mapPan.y,
      moved: false,
    };
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!panDragRef.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const vbW = MAP_W / mapZoom;
    const vbH = MAP_H / mapZoom;
    const dx = ((e.clientX - panDragRef.current.startClientX) / rect.width) * vbW;
    const dy = ((e.clientY - panDragRef.current.startClientY) / rect.height) * vbH;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      panDragRef.current.moved = true;
    }
    setMapPan(
      clampPan(
        {
          x: panDragRef.current.startPanX - dx,
          y: panDragRef.current.startPanY - dy,
        },
        mapZoom
      )
    );
  };

  const handleSvgPointerUp = () => {
    panDragRef.current.active = false;
  };

  // Resolve currently inspected feature
  const inspectedFeature = useMemo(() => {
    if (selectedItem?.kind === 'route') {
      const r = activeRoutes.find((item) => item.id === selectedItem.id);
      if (r) {
        return {
          badge: `HISTORICAL ${r.kind.toUpperCase()} · ${r.dateLabel}`,
          title: r.name,
          summary: r.summary,
          chapterNumber: r.chapterNumber,
          color: ACCENT_HEX[r.color].stroke,
        };
      }
    }
    if (selectedItem?.kind === 'city') {
      const c = activeCities.find((item) => item.id === selectedItem.id);
      if (c) {
        return {
          badge: 'HISTORICAL CITY',
          title: c.name,
          summary: c.summary,
          chapterNumber: c.chapterNumber,
          color: 'var(--color-text)',
        };
      }
    }
    if (selectedItem?.kind === 'territory') {
      const t = activeTerritories.find((item) => item.id === selectedItem.id);
      if (t) {
        return {
          badge: 'HISTORICAL REGION / EMPIRE',
          title: t.name,
          summary: t.summary,
          chapterNumber: t.chapterNumber,
          color: ACCENT_HEX[t.color].stroke,
        };
      }
    }
    const fallbackRoute =
      activeRoutes.find((r) =>
        currentStop.highlightChapters.includes(r.chapterNumber)
      ) ?? activeRoutes[activeRoutes.length - 1];
    if (fallbackRoute) {
      return {
        badge: `HISTORICAL ${fallbackRoute.kind.toUpperCase()} · ${fallbackRoute.dateLabel}`,
        title: fallbackRoute.name,
        summary: fallbackRoute.summary,
        chapterNumber: fallbackRoute.chapterNumber,
        color: ACCENT_HEX[fallbackRoute.color].stroke,
      };
    }
    return null;
  }, [
    selectedItem,
    activeRoutes,
    activeCities,
    activeTerritories,
    currentStop.highlightChapters,
  ]);

  // Keyboard controls for Atlas
  useEffect(() => {
    if (!keyboardEnabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIsPlaying(false);
        setSelectedItem(null);
        onChangeStopIndex(Math.min(atlasStops.length - 1, safeStopIndex + 1));
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        setSelectedItem(null);
        onChangeStopIndex(Math.max(0, safeStopIndex - 1));
        return;
      }
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyZoom(mapZoom + 0.4);
        return;
      }
      if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        applyZoom(mapZoom - 0.4);
        return;
      }
      if (e.key === ' ' || e.code === 'Space') {
        const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        e.preventDefault();
        setIsPlaying((playing) => {
          if (!playing && safeStopIndex >= atlasStops.length - 1) {
            onChangeStopIndex(0);
          }
          return !playing;
        });
        return;
      }
      if (e.key === 'Enter' && inspectedFeature) {
        const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        e.preventDefault();
        onOpenChapter(inspectedFeature.chapterNumber);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    keyboardEnabled,
    atlasStops.length,
    safeStopIndex,
    inspectedFeature,
    onOpenChapter,
    onChangeStopIndex,
    mapZoom,
    mapPan,
  ]);

  const vbW = MAP_W / mapZoom;
  const vbH = MAP_H / mapZoom;
  // Scale markers and labels gracefully when zoomed in
  const invScale = 1 / Math.pow(mapZoom, 0.72);
  const offsetScale = 1 / Math.pow(mapZoom, 0.78);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[var(--color-border)]">
        <div>
          <p
            className="text-[11px] uppercase tracking-[0.18em] font-semibold tabular-dates"
            style={{ color: activeEraPreset.accent }}
          >
            {moduleConfig.label} · Historical Atlas & Movement Map
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--color-text)] mt-1 tracking-tight">
            {moduleConfig.id === 'little-history'
              ? 'Where Empires, Trade & Migrations Moved'
              : moduleConfig.atlasHeading}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] mt-1.5 max-w-2xl leading-relaxed">
            {moduleConfig.atlasSubheading}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (!isPlaying && safeStopIndex >= atlasStops.length - 1) {
                onChangeStopIndex(0);
              }
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--color-inverted-bg)] bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                Pause Centuries
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                Play Through History
              </>
            )}
          </button>
        </div>
      </div>

      {/* Active Global Era Context Banner on Atlas */}
      {activeEra !== 'all' && (
        <div className="mt-4 px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-[var(--color-text)]">
            <span className="font-semibold" style={{ color: activeEraPreset.accent }}>
              Synced to {activeEraPreset.label}:
            </span>{' '}
            <span className="text-[var(--color-text-muted)]">
              {eraMatch.preRecordedNote ??
                `Highlighting ${eraMatch.matchingIndices.length} matching epoch${
                  eraMatch.matchingIndices.length === 1 ? '' : 's'
                } on the time scrubber.`}
            </span>
          </div>
          <button
            type="button"
            onClick={onResetEra}
            className="text-[var(--color-slate)] hover:underline font-medium whitespace-nowrap cursor-pointer"
          >
            Show All Eras
          </button>
        </div>
      )}

      {/* Main Two-Zone Atlas Stage */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] overflow-hidden">
        {/* Left 8 Cols: Interactive Real-Coastline World Map */}
        <div className="lg:col-span-8 p-4 sm:p-5 bg-[var(--color-surface-subtle)] border-b lg:border-b-0 lg:border-r border-[var(--color-border-ink)]">
          {/* Map Zoom & Pan Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              <Move className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              <span>
                {mapZoom > 1
                  ? 'Drag map to pan · Click any city or historical route'
                  : `Zoom in or click ${atlasFocusButton.label} to inspect key regions`}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={focusModuleRegion}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] inline-flex items-center gap-1 cursor-pointer"
              >
                <Focus className="w-3.5 h-3.5" aria-hidden="true" />
                {atlasFocusButton.label}
              </button>
              <div
                className="inline-flex rounded-lg overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg)]"
                role="group"
                aria-label="Atlas map zoom controls"
              >
                <button
                  type="button"
                  onClick={() => applyZoom(mapZoom - 0.4)}
                  disabled={mapZoom <= 1}
                  aria-label="Zoom out atlas map"
                  className="px-2 py-1 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 py-1 text-[11px] tabular-dates text-[var(--color-text-muted)] border-x border-[var(--color-border)]">
                  {Math.round(mapZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => applyZoom(mapZoom + 0.4)}
                  disabled={mapZoom >= 3.4}
                  aria-label="Zoom in atlas map"
                  className="px-2 py-1 text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={resetMapCamera}
                  disabled={mapZoom === 1 && mapPan.x === 0 && mapPan.y === 0}
                  aria-label="Reset atlas map zoom and pan"
                  title="Reset view"
                  className="px-2 py-1 text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)] border-l border-[var(--color-border)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-[var(--color-border-ink)] bg-[var(--color-atlas-ocean)]">
            <svg
              ref={svgRef}
              viewBox={`${mapPan.x} ${mapPan.y} ${vbW} ${vbH}`}
              onPointerDown={handleSvgPointerDown}
              onPointerMove={handleSvgPointerMove}
              onPointerUp={handleSvgPointerUp}
              onPointerLeave={handleSvgPointerUp}
              className={`w-full h-auto block select-none ${
                mapZoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              role="img"
              aria-label={`Interactive real-coastline historical world map for ${currentStop.label}`}
            >
              <WoodcutDefs />

              {/* Real Natural Earth Graticule */}
              <path
                d={GRATICULE_PATH_D}
                fill="none"
                stroke="var(--color-atlas-graticule)"
                strokeWidth={0.65 * invScale}
                strokeDasharray={`${3 * invScale} ${5 * invScale}`}
              />

              {/* Real World Coastlines (Natural Earth 110m Landmasses) */}
              <path
                d={LAND_PATH_D}
                fill="var(--color-atlas-land)"
                stroke="var(--color-atlas-coast)"
                strokeWidth={0.95 * invScale}
                strokeLinejoin="round"
              />

              {/* Major River Accents (Nile & Tigris-Euphrates) */}
              <path
                d={NILE_PATH_D}
                fill="none"
                stroke="var(--color-slate)"
                strokeWidth={1.3 * invScale}
                opacity="0.65"
              />
              <path
                d={EUPHRATES_PATH_D}
                fill="none"
                stroke="var(--color-slate)"
                strokeWidth={1.2 * invScale}
                opacity="0.65"
              />

              {/* Historical Territories */}
              {projectedTerritories.map(({ terr, pathD }) => {
                const palette = ACCENT_HEX[terr.color];
                const isSelected =
                  selectedItem?.kind === 'territory' &&
                  selectedItem.id === terr.id;
                return (
                  <g
                    key={terr.id}
                    data-map-interactive="true"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect historical region: ${terr.name}`}
                    className="svg-node"
                    onClick={() =>
                      setSelectedItem({ kind: 'territory', id: terr.id })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItem({ kind: 'territory', id: terr.id });
                      }
                    }}
                  >
                    <path
                      d={pathD}
                      fill={palette.fill}
                      fillOpacity={isSelected ? 0.28 : 0.14}
                      stroke={palette.stroke}
                      strokeWidth={(isSelected ? 2.0 : 1.0) * invScale}
                      strokeDasharray={
                        isSelected
                          ? undefined
                          : `${4 * invScale} ${3 * invScale}`
                      }
                    />
                  </g>
                );
              })}

              {/* Historical Routes & Frontiers */}
              {projectedRoutes.map(({ route, pathD, labelPt }) => {
                const palette = ACCENT_HEX[route.color];
                const isSelected =
                  selectedItem?.kind === 'route' && selectedItem.id === route.id;
                const pillText = route.shortLabel;
                const pillW = Math.max(92, pillText.length * 5.7 + 14) * invScale;
                const pillH = 16 * invScale;

                return (
                  <g
                    key={route.id}
                    data-map-interactive="true"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect historical route: ${route.name}`}
                    className="svg-node"
                    onClick={() =>
                      setSelectedItem({ kind: 'route', id: route.id })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItem({ kind: 'route', id: route.id });
                      }
                    }}
                  >
                    {/* Wide transparent hit area */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="transparent"
                      strokeWidth={14 * invScale}
                    />
                    <path
                      d={pathD}
                      fill="none"
                      stroke={palette.stroke}
                      strokeWidth={(isSelected ? 3.4 : 2.2) * invScale}
                      strokeDasharray={
                        route.kind === 'frontier'
                          ? `${2.5 * invScale} ${2.5 * invScale}`
                          : route.kind === 'voyage' || route.kind === 'trade'
                          ? `${6 * invScale} ${3.5 * invScale}`
                          : undefined
                      }
                      strokeLinecap="round"
                    />
                    {/* Crisp non-truncated short route label */}
                    <rect
                      x={labelPt[0] - pillW / 2}
                      y={labelPt[1] - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx={3 * invScale}
                      fill={isSelected ? 'var(--color-selected-bg)' : 'var(--color-bg)'}
                      fillOpacity={0.94}
                      stroke={isSelected ? 'var(--color-selected-border)' : palette.stroke}
                      strokeWidth={(isSelected ? 1.4 : 0.85) * invScale}
                    />
                    <text
                      x={labelPt[0]}
                      y={labelPt[1] + 3.2 * invScale}
                      textAnchor="middle"
                      fontSize={9 * invScale}
                      fontWeight="600"
                      fill={isSelected ? 'var(--color-selected-text)' : 'var(--color-text)'}
                    >
                      {pillText}
                    </text>
                  </g>
                );
              })}

              {/* Historical Cities with Leader Lines (prevents Mediterranean label overlap) */}
              {projectedCities.map(({ city, x, y }) => {
                const isSelected =
                  selectedItem?.kind === 'city' && selectedItem.id === city.id;
                const rawDx = city.labelOffset?.[0] ?? 10;
                const rawDy = city.labelOffset?.[1] ?? 4;
                const dx = rawDx * offsetScale;
                const dy = rawDy * offsetScale;
                const lx = x + dx;
                const ly = y + dy;
                const anchor: 'start' | 'end' | 'middle' =
                  rawDx < -12 ? 'end' : rawDx > 12 ? 'start' : 'middle';
                const labelW = (city.name.length * 5.6 + 10) * invScale;
                const labelH = 14.5 * invScale;
                const rectX =
                  anchor === 'end'
                    ? lx - labelW
                    : anchor === 'start'
                    ? lx
                    : lx - labelW / 2;

                return (
                  <g
                    key={city.id}
                    data-map-interactive="true"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect historical city: ${city.name}`}
                    className="svg-node focus:outline-none"
                    onClick={() =>
                      setSelectedItem({ kind: 'city', id: city.id })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedItem({ kind: 'city', id: city.id });
                      }
                    }}
                  >
                    {/* Leader line from city marker to spread callout label */}
                    {city.useLeaderLine && (
                      <line
                        x1={x}
                        y1={y}
                        x2={lx}
                        y2={ly}
                        stroke={isSelected ? 'var(--color-accent)' : 'var(--color-text-muted)'}
                        strokeWidth={(isSelected ? 1.3 : 0.85) * invScale}
                        strokeDasharray={
                          isSelected
                            ? undefined
                            : `${2 * invScale} ${2 * invScale}`
                        }
                      />
                    )}
                    {/* Invisible enlarged click halo for touch accuracy */}
                    <circle
                      cx={x}
                      cy={y}
                      r={10 * invScale}
                      fill="transparent"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={(isSelected ? 6.2 : 4.2) * invScale}
                      fill={isSelected ? 'var(--color-accent)' : 'var(--color-text)'}
                      stroke="var(--color-bg)"
                      strokeWidth={1.6 * invScale}
                    />
                    {/* Crisp parchment backing behind every city label */}
                    <rect
                      x={rectX}
                      y={ly - labelH * 0.72}
                      width={labelW}
                      height={labelH}
                      rx={2.5 * invScale}
                      fill={isSelected ? 'var(--color-accent)' : 'var(--color-bg)'}
                      fillOpacity={0.94}
                      stroke={isSelected ? 'var(--color-border-ink)' : 'var(--color-border-strong)'}
                      strokeWidth={0.75 * invScale}
                    />
                    <text
                      x={
                        anchor === 'end'
                          ? lx - 5 * invScale
                          : anchor === 'start'
                          ? lx + 5 * invScale
                          : lx
                      }
                      y={ly + 1.8 * invScale}
                      textAnchor={anchor}
                      fontSize={9.4 * invScale}
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? 'var(--color-accent-text)' : 'var(--color-text)'}
                    >
                      {city.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Epoch Cartouche — docked cleanly beneath map on mobile 390px, floating bottom-right on desktop */}
            <div className="pointer-events-none sm:absolute sm:bottom-2.5 sm:right-2.5 bg-[var(--color-bg)]/95 border-t sm:border border-[var(--color-border-ink)] sm:rounded-lg px-3 py-1.5 flex items-baseline justify-between sm:justify-start gap-2.5">
              <span className="font-editorial text-sm sm:text-base font-bold text-[var(--color-accent)] tabular-dates">
                {currentStop.label}
              </span>
              <span className="text-[10.5px] text-[var(--color-text-muted)] tabular-dates">
                {activeRoutes.length} historical routes · {activeCities.length} cities
              </span>
            </div>
          </div>

          {/* Time-Scrubber Control Deck directly beneath the map */}
          <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
            <div className="flex items-center justify-between text-xs mb-2">
              <label
                htmlFor="atlas-time-scrubber"
                className="font-semibold text-[var(--color-text)] uppercase tracking-[0.14em]"
              >
                Time Scrubber:{' '}
                <span className="text-[var(--color-accent)] tabular-dates">
                  {currentStop.label}
                </span>
              </label>
              <span className="text-[var(--color-text-muted)] tabular-dates">
                Epoch {safeStopIndex + 1} of {atlasStops.length}
              </span>
            </div>

            <input
              id="atlas-time-scrubber"
              type="range"
              min={0}
              max={Math.max(0, atlasStops.length - 1)}
              step={1}
              value={safeStopIndex}
              onChange={(e) => {
                setIsPlaying(false);
                onChangeStopIndex(Number(e.target.value));
                setSelectedItem(null);
              }}
              aria-valuetext={`${currentStop.label} — ${currentStop.eraTitle}`}
              className="w-full archival-slider"
            />

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {atlasStops.map((stop, idx) => {
                const inEra =
                  activeEra === 'all' || eraMatch.matchingIndices.includes(idx);
                return (
                  <button
                    key={stop.label}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      onChangeStopIndex(idx);
                      setSelectedItem(null);
                    }}
                    aria-pressed={idx === safeStopIndex}
                    className={`px-2.5 py-1 rounded-lg text-[11px] tabular-dates border transition-colors cursor-pointer ${
                      idx === safeStopIndex
                        ? 'bg-[var(--color-accent)] text-[var(--color-accent-text)] border-[var(--color-accent)] font-semibold'
                        : inEra
                        ? 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-border-ink)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-subtle)] border-[var(--color-border-subtle)] opacity-60 hover:opacity-100 hover:border-[var(--color-border-ink)]'
                    }`}
                  >
                    {stop.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Era Summary & Clicked Route/City Inspector */}
        <div className="lg:col-span-4 p-5 flex flex-col justify-between gap-5 bg-[var(--color-bg)]">
          <div className="space-y-5">
            {/* Epoch Overview */}
            <div className="pb-4 border-b border-[var(--color-border)]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold tabular-dates">
                {currentStop.label} Snapshot
              </p>
              <h2 className="font-editorial text-xl font-semibold text-[var(--color-text)] mt-1">
                {currentStop.eraTitle}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                {currentStop.summary}
              </p>
            </div>

            {/* Selected Feature Inspector */}
            {inspectedFeature && (
              <div className="rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] p-4">
                <p
                  className="text-[10.5px] uppercase tracking-[0.15em] font-semibold tabular-dates"
                  style={{ color: inspectedFeature.color }}
                >
                  {inspectedFeature.badge}
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[var(--color-text)] mt-1">
                  {inspectedFeature.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text)]">
                  {inspectedFeature.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenChapter(inspectedFeature.chapterNumber)}
                  className="mt-4 w-full inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg text-xs font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
                >
                  <span className="text-left leading-snug">
                    Read Chapter {inspectedFeature.chapterNumber}:{' '}
                    {getModuleChapterTitle(inspectedFeature.chapterNumber)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Quick List of Historical Routes in this Epoch (NEVER labeled "Active Routes") */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold mb-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                Historical Routes & Frontiers ({activeRoutes.length})
              </p>
              <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {activeRoutes.map((route) => {
                  const isSel =
                    selectedItem?.kind === 'route' &&
                    selectedItem.id === route.id;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() =>
                        setSelectedItem({ kind: 'route', id: route.id })
                      }
                      className={`w-full text-left py-2 px-2 text-xs flex items-start justify-between gap-2 cursor-pointer ${
                        isSel
                          ? 'bg-[var(--color-surface-elevated)] font-semibold text-[var(--color-text)]'
                          : 'text-[var(--color-text)] hover:bg-[var(--color-surface)]'
                      }`}
                    >
                      <span className="leading-snug break-words">{route.name}</span>
                      <span className="tabular-dates text-[10.5px] text-[var(--color-text-muted)] shrink-0 pt-0.5">
                        Ch.{route.chapterNumber}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-[var(--color-text-subtle)] pt-3 border-t border-[var(--color-border)]">
            Click any city marker, historical route, or shaded territory on the map to read its story and jump straight to its chapter in {moduleConfig.label}.
          </p>
        </div>
      </div>
    </div>
  );
}
