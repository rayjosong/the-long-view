import { useEffect, useMemo, useState } from 'react';
import type {
  EraPresetId,
  HistoryModuleConfig,
  HistoryModuleId,
  ThreadCategoryId,
} from '../types/history.ts';
import { EAST_ASIA_CHURCH_STOPS } from '../data/eastAsiaChurchThread.ts';
import {
  filterConceptGraph,
  traceNodeConnections,
} from '../utils/graphFilter.ts';
import { isEditableTarget } from '../utils/keyboard.ts';
import { WoodcutDefs } from './diagrams/WoodcutDefs.tsx';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpLeft,
  Compass,
  MapPin,
} from 'lucide-react';

interface ConceptGraphViewProps {
  moduleConfig: HistoryModuleConfig;
  activeThread: ThreadCategoryId | 'all';
  onChangeThread: (thread: ThreadCategoryId | 'all') => void;
  activeEra: EraPresetId;
  onResetEra: () => void;
  onOpenChapter: (chapterNumber: number) => void;
  onJumpCrossModule: (
    moduleId: HistoryModuleId,
    chapterNumber: number
  ) => void;
  initialEastAsiaStopId?: string | null;
  keyboardEnabled: boolean;
}

function wrapGraphTitle(title: string, maxChars = 20): string[] {
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function ConceptGraphView({
  moduleConfig,
  activeThread,
  onChangeThread,
  activeEra,
  onResetEra,
  onOpenChapter,
  onJumpCrossModule,
  initialEastAsiaStopId,
  keyboardEnabled,
}: ConceptGraphViewProps) {
  const {
    conceptNodes,
    conceptEdges,
    threads,
    eraPresets,
    chapters,
    defaultConceptNodeId,
  } = moduleConfig;

  const isEastAsiaThreadActive =
    moduleConfig.id === 'church' && activeThread === 'east-asia-church';

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    defaultConceptNodeId
  );
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [selectedStopId, setSelectedStopId] = useState<string>(
    initialEastAsiaStopId ?? EAST_ASIA_CHURCH_STOPS[0].id
  );

  // Reset default selection when switching modules
  useEffect(() => {
    setSelectedNodeId(defaultConceptNodeId);
    setHoveredNodeId(null);
  }, [moduleConfig.id, defaultConceptNodeId]);

  useEffect(() => {
    if (initialEastAsiaStopId) {
      setSelectedStopId(initialEastAsiaStopId);
    }
  }, [initialEastAsiaStopId]);

  const getModuleChapter = (num: number) =>
    chapters.find((c) => c.number === num) ?? chapters[0];

  const activeEraPreset = useMemo(
    () => eraPresets.find((e) => e.id === activeEra) ?? eraPresets[0],
    [eraPresets, activeEra]
  );

  const nodeEraMap = useMemo(
    () =>
      new Map(
        conceptNodes.map((n) => [n.id, getModuleChapter(n.chapterNumber).era])
      ),
    [conceptNodes, chapters]
  );

  const isNodeInEra = (nodeId: string): boolean =>
    activeEra === 'all' || nodeEraMap.get(nodeId) === activeEra;

  const filtered = useMemo(
    () => filterConceptGraph(conceptNodes, conceptEdges, activeThread),
    [conceptNodes, conceptEdges, activeThread]
  );

  const eraFilteredNodes = useMemo(
    () => filtered.nodes.filter((n) => isNodeInEra(n.id)),
    [filtered.nodes, activeEra, nodeEraMap]
  );

  const steppableNodes = useMemo(() => {
    const source =
      eraFilteredNodes.length > 0 ? eraFilteredNodes : filtered.nodes;
    return [...source].sort((a, b) => a.x - b.x || a.y - b.y);
  }, [eraFilteredNodes, filtered.nodes]);

  // Keep selected node inside active era when global era changes
  useEffect(() => {
    if (isEastAsiaThreadActive) return;
    if (activeEra === 'all') return;
    if (nodeEraMap.get(selectedNodeId) === activeEra) return;
    if (eraFilteredNodes.length > 0) {
      setSelectedNodeId(eraFilteredNodes[0].id);
    } else {
      const anyEraNode = conceptNodes.find(
        (n) => nodeEraMap.get(n.id) === activeEra
      );
      if (anyEraNode) setSelectedNodeId(anyEraNode.id);
    }
  }, [
    isEastAsiaThreadActive,
    activeEra,
    eraFilteredNodes,
    nodeEraMap,
    selectedNodeId,
    conceptNodes,
  ]);

  const selectedNode = useMemo(() => {
    const exact = conceptNodes.find((n) => n.id === selectedNodeId);
    if (exact) return exact;
    return eraFilteredNodes[0] ?? filtered.nodes[0] ?? conceptNodes[0];
  }, [conceptNodes, filtered.nodes, eraFilteredNodes, selectedNodeId]);

  const hoveredNode = useMemo(
    () =>
      hoveredNodeId
        ? conceptNodes.find((n) => n.id === hoveredNodeId)
        : undefined,
    [hoveredNodeId, conceptNodes]
  );

  const trace = useMemo(() => {
    if (!selectedNode) {
      return {
        upstream: [],
        downstream: [],
        connectedNodeIds: new Set<string>(),
      };
    }
    return traceNodeConnections(selectedNode.id, conceptNodes, conceptEdges);
  }, [selectedNode, conceptNodes, conceptEdges]);

  const selectedEastAsiaStop = useMemo(
    () =>
      EAST_ASIA_CHURCH_STOPS.find((s) => s.id === selectedStopId) ??
      EAST_ASIA_CHURCH_STOPS[0],
    [selectedStopId]
  );

  // Keyboard stepping across Concept Graph nodes OR East Asia 10 stops
  useEffect(() => {
    if (!keyboardEnabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (isEastAsiaThreadActive) {
        if (
          e.key === 'ArrowRight' ||
          e.key === 'ArrowLeft' ||
          e.key === 'ArrowDown' ||
          e.key === 'ArrowUp'
        ) {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
          const idx = EAST_ASIA_CHURCH_STOPS.findIndex(
            (s) => s.id === selectedEastAsiaStop.id
          );
          const safeIdx = idx === -1 ? 0 : idx;
          const nextStop =
            EAST_ASIA_CHURCH_STOPS[
              (safeIdx + dir + EAST_ASIA_CHURCH_STOPS.length) %
                EAST_ASIA_CHURCH_STOPS.length
            ];
          setSelectedStopId(nextStop.id);
          return;
        }
        if (e.key === 'Enter') {
          const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
          if (activeTag === 'BUTTON' || activeTag === 'A') return;
          e.preventDefault();
          onOpenChapter(selectedEastAsiaStop.churchChapter);
        }
        return;
      }

      if (
        (e.key === 'ArrowRight' ||
          e.key === 'ArrowLeft' ||
          e.key === 'ArrowDown' ||
          e.key === 'ArrowUp') &&
        steppableNodes.length > 0
      ) {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
        const idx = selectedNode
          ? steppableNodes.findIndex((n) => n.id === selectedNode.id)
          : 0;
        const safeIdx = idx === -1 ? 0 : idx;
        const next =
          steppableNodes[
            (safeIdx + dir + steppableNodes.length) % steppableNodes.length
          ];
        setSelectedNodeId(next.id);
        return;
      }

      if (e.key === 'Enter' && selectedNode) {
        const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        e.preventDefault();
        onOpenChapter(selectedNode.chapterNumber);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    keyboardEnabled,
    isEastAsiaThreadActive,
    selectedEastAsiaStop,
    steppableNodes,
    selectedNode,
    onOpenChapter,
  ]);

  const nodeById = useMemo(
    () => new Map(conceptNodes.map((n) => [n.id, n])),
    [conceptNodes]
  );

  const graphThreads = useMemo(
    () => threads.filter((t) => t.id !== 'east-asia-church'),
    [threads]
  );

  const getThreadColor = (thread: ThreadCategoryId): string =>
    threads.find((t) => t.id === thread)?.color ?? 'var(--color-text)';

  // Map 1000x520 source coordinates onto a spacious 1080x580 canvas so full wrapped titles fit cleanly
  const mapX = (x: number) => 20 + (x / 1000) * 1040;
  const mapY = (y: number) => 16 + (y / 520) * 548;

  // Compute each graph thread's lane Y directly from its nodes so 4-row and 5-row modules both align crisply
  const threadLanePositions = useMemo(() => {
    return graphThreads.map((thread, idx) => {
      const tNodes = conceptNodes.filter((n) => n.thread === thread.id);
      const avgY =
        tNodes.length > 0
          ? tNodes.reduce((sum, n) => sum + n.y, 0) / tNodes.length
          : 78 + idx * 100;
      return { thread, rowY: mapY(avgY) };
    });
  }, [graphThreads, conceptNodes]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <div className="pb-5 border-b border-[var(--color-border)]">
        <p
          className="text-[11px] uppercase tracking-[0.18em] font-semibold tabular-dates"
          style={{ color: activeEraPreset.accent }}
        >
          {moduleConfig.label} · Connected Threads · {threads.length} Threads ·{' '}
          {conceptNodes.length} Breakthroughs
          {moduleConfig.id === 'church' ? ' + 10 East Asia Stops' : ''}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[var(--color-text)] mt-1 tracking-tight">
          {moduleConfig.id === 'little-history'
            ? 'How One Breakthrough Reshapes Centuries Later'
            : moduleConfig.threadsHeading}
        </h1>
        <p className="text-sm sm:text-[15px] text-[var(--color-text-muted)] mt-1.5 max-w-3xl leading-relaxed">
          {moduleConfig.threadsSubheading}
        </p>

        {/* Thread Filter Buttons */}
        <div
          className="mt-4 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter connected threads"
        >
          <button
            type="button"
            onClick={() => onChangeThread('all')}
            aria-pressed={activeThread === 'all'}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              activeThread === 'all'
                ? 'bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] border-[var(--color-inverted-bg)]'
                : 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-border-ink)]'
            }`}
          >
            All {graphThreads.length} Threads ({conceptNodes.length})
          </button>
          {threads.map((t) => {
            const active = activeThread === t.id;
            const isEastAsia = t.id === 'east-asia-church';
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeThread(t.id)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'text-[var(--color-inverted-text)]'
                    : isEastAsia
                    ? 'bg-[var(--color-ochre-soft)] text-[var(--color-text)] border-[var(--color-ochre)] hover:bg-[var(--color-ochre)] hover:text-[var(--color-inverted-text)]'
                    : 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-border-ink)]'
                }`}
                style={
                  active
                    ? { backgroundColor: t.color, borderColor: t.color }
                    : undefined
                }
              >
                {isEastAsia && <Compass className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>
                  {t.label}
                  {isEastAsia ? ' (10 Stops · Cross-Module)' : ''}
                </span>
              </button>
            );
          })}
        </div>

        {activeEra !== 'all' && !isEastAsiaThreadActive && (
          <div className="mt-3.5 px-3.5 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--color-text)]">
              <span
                className="font-semibold"
                style={{ color: activeEraPreset.accent }}
              >
                {activeEraPreset.label}:
              </span>{' '}
              Highlighting{' '}
              <span className="tabular-dates font-semibold">
                {eraFilteredNodes.length}
              </span>{' '}
              in-era breakthrough{eraFilteredNodes.length === 1 ? '' : 's'} while keeping other centuries readable for cross-era links.
            </span>
            <button
              type="button"
              onClick={onResetEra}
              className="text-[var(--color-slate)] hover:underline font-medium whitespace-nowrap cursor-pointer"
            >
              Show All Eras
            </button>
          </div>
        )}
      </div>

      {/* DEDICATED CROSS-CUTTING THREAD VIEW: CHURCH IN EAST ASIA (10 STOPS, 635 CE – PRESENT) */}
      {isEastAsiaThreadActive ? (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] overflow-hidden">
          {/* Left 7 Cols: 10-Stop Interactive Engraved Route & Stop Selector */}
          <div className="lg:col-span-7 p-4 sm:p-5 bg-[var(--color-bg)] border-b lg:border-b-0 lg:border-r border-[var(--color-border-ink)] space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[var(--color-border)]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-ochre)] font-semibold">
                  Cross-Cutting Thread · 635 CE – Present
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[var(--color-text)] mt-0.5">
                  Church in East Asia: Ten Turning Points
                </h2>
              </div>
              <span className="text-xs text-[var(--color-text-muted)] tabular-dates">
                Links Church History ↔ China ↔ Korea
              </span>
            </div>

            {/* Visual Two-Row Serpentine 10-Stop SVG Journey */}
            <svg
              viewBox="0 0 820 286"
              className="w-full h-auto block rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]"
              role="img"
              aria-label="Ten chronological stops of the Church in East Asia from 635 CE to the present"
            >
              <WoodcutDefs />
              {/* Two-Row Serpentine Path (Stops 1 -> 5 -> 6 -> 10) */}
              <path
                d="M 82 76 L 738 76 Q 785 76 785 140 Q 785 204 738 204 L 82 204"
                fill="none"
                stroke="var(--color-border-strong)"
                strokeWidth="2.4"
                strokeDasharray="6 4"
              />
              {EAST_ASIA_CHURCH_STOPS.map((stop, idx) => {
                const isFirstRow = idx < 5;
                const col = isFirstRow ? idx : 9 - idx;
                const cx = 82 + col * 164;
                const cy = isFirstRow ? 76 : 204;
                const isSelected = stop.id === selectedEastAsiaStop.id;
                const conciseLinesByNumber: Record<number, [string, string]> = {
                  1: ['Nestorians reach', 'Tang Chang’an'],
                  2: ['The Xi’an', 'Stele'],
                  3: ['Franciscans in', 'Yuan Beijing'],
                  4: ['Matteo Ricci in', 'Ming China'],
                  5: ['Books bring faith', 'to Joseon Korea'],
                  6: ['Yi Seung-hun', 'baptised (Beijing)'],
                  7: ['Andrew Kim,', '1st Korean priest'],
                  8: ['Protestant', 'missions in Korea'],
                  9: ['Pyongyang', 'Revival'],
                  10: ['House churches', '& Korean growth'],
                };
                const shortTitle =
                  conciseLinesByNumber[stop.number] ??
                  wrapGraphTitle(stop.title, 18).slice(0, 2);
                return (
                  <g
                    key={stop.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Stop ${stop.number}: ${stop.title} (${stop.dateLabel})`}
                    aria-pressed={isSelected}
                    className="svg-node"
                    onClick={() => setSelectedStopId(stop.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedStopId(stop.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <rect
                        x={cx - 64}
                        y={cy - 42}
                        width={128}
                        height={104}
                        rx={8}
                        fill="var(--color-surface)"
                        stroke="var(--color-border-ink)"
                        strokeWidth={1.6}
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 18 : 15}
                      fill={isSelected ? 'var(--color-accent)' : 'var(--color-bg)'}
                      stroke={isSelected ? 'var(--color-border-ink)' : 'var(--color-ochre)'}
                      strokeWidth={isSelected ? 2.4 : 1.6}
                    />
                    <text
                      x={cx}
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      className="tabular-dates"
                      fill={isSelected ? 'var(--color-accent-text)' : 'var(--color-text)'}
                    >
                      {String(stop.number).padStart(2, '0')}
                    </text>
                    <text
                      x={cx}
                      y={cy - 25}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      className="tabular-dates"
                      fill={isSelected ? 'var(--color-accent)' : 'var(--color-text-muted)'}
                    >
                      {stop.dateLabel}
                    </text>
                    <text
                      x={cx}
                      y={cy + 35}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={isSelected ? '700' : '600'}
                      fill="var(--color-text)"
                    >
                      {shortTitle.map((line, lIdx) => (
                        <tspan key={lIdx} x={cx} dy={lIdx === 0 ? 0 : 12.5}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Full Accessible 10-Stop List (Zero Truncation, Mobile & Desktop Friendly) */}
            <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
              {EAST_ASIA_CHURCH_STOPS.map((stop) => {
                const active = stop.id === selectedEastAsiaStop.id;
                return (
                  <button
                    key={`list-${stop.id}`}
                    type="button"
                    onClick={() => setSelectedStopId(stop.id)}
                    aria-pressed={active}
                    className={`w-full text-left px-3.5 py-2.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)]'
                        : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`tabular-dates text-xs font-bold pt-0.5 shrink-0 ${
                          active
                            ? 'text-[var(--color-ochre-highlight)]'
                            : 'text-[var(--color-ochre)]'
                        }`}
                      >
                        {String(stop.number).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-semibold leading-snug">
                          {stop.title}
                        </div>
                        <div
                          className={`text-[11px] tabular-dates mt-0.5 ${
                            active
                              ? 'text-[var(--color-selected-muted)]'
                              : 'text-[var(--color-text-muted)]'
                          }`}
                        >
                          {stop.dateLabel} · {stop.cityName} · China Ch.{stop.chinaChapter} · Korea Ch.{stop.koreaChapter}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] shrink-0 pt-0.5 ${
                        active
                          ? 'text-[var(--color-ochre-highlight)]'
                          : 'text-[var(--color-text-subtle)]'
                      }`}
                    >
                      {active ? 'Viewing' : 'Inspect →'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Stop Inspector + "Meanwhile in China & Korea" Cross-Module Bridge */}
          <div className="lg:col-span-5 p-5 bg-[var(--color-surface)] flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-semibold text-[var(--color-ochre)] tabular-dates">
                  <span>
                    Stop {selectedEastAsiaStop.number} of {EAST_ASIA_CHURCH_STOPS.length}
                  </span>
                  <span>·</span>
                  <span>{selectedEastAsiaStop.dateLabel}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    {selectedEastAsiaStop.cityName}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[var(--color-text)] mt-1.5 leading-snug">
                  {selectedEastAsiaStop.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)]">
                  {selectedEastAsiaStop.summary}
                </p>
                <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold">
                    Why This Stop Mattered
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {selectedEastAsiaStop.significance}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenChapter(selectedEastAsiaStop.churchChapter)}
                  className="mt-4 w-full inline-flex items-center justify-between gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
                >
                  <span className="text-left leading-snug">
                    Read Church History Ch. {selectedEastAsiaStop.churchChapter}:{' '}
                    {getModuleChapter(selectedEastAsiaStop.churchChapter).title}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              {/* MEANWHILE IN CHINA & KOREA — Direct Cross-Module Jump Links */}
              <div className="pt-4 border-t border-[var(--color-border)] space-y-3">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold">
                  Meanwhile in China & Korea
                </p>

                {/* China Parallel Card */}
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[var(--color-accent)]">
                      China · Chapter {selectedEastAsiaStop.chinaChapter}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpCrossModule('china', selectedEastAsiaStop.chinaChapter)
                      }
                      className="text-xs font-medium text-[var(--color-accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open China Ch. {selectedEastAsiaStop.chinaChapter}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[var(--color-text)] leading-relaxed">
                    {selectedEastAsiaStop.chinaParallel}
                  </p>
                </div>

                {/* Korea Parallel Card */}
                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[var(--color-slate)]">
                      Korea · Chapter {selectedEastAsiaStop.koreaChapter}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpCrossModule('korea', selectedEastAsiaStop.koreaChapter)
                      }
                      className="text-xs font-medium text-[var(--color-slate)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open Korea Ch. {selectedEastAsiaStop.koreaChapter}</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[var(--color-text)] leading-relaxed">
                    {selectedEastAsiaStop.koreaParallel}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
              <button
                type="button"
                onClick={() => {
                  const idx = EAST_ASIA_CHURCH_STOPS.findIndex(
                    (s) => s.id === selectedEastAsiaStop.id
                  );
                  const prev =
                    EAST_ASIA_CHURCH_STOPS[
                      (idx - 1 + EAST_ASIA_CHURCH_STOPS.length) %
                        EAST_ASIA_CHURCH_STOPS.length
                    ];
                  setSelectedStopId(prev.id);
                }}
                className="hover:text-[var(--color-text)] underline underline-offset-4 cursor-pointer"
              >
                ← Previous stop
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = EAST_ASIA_CHURCH_STOPS.findIndex(
                    (s) => s.id === selectedEastAsiaStop.id
                  );
                  const next =
                    EAST_ASIA_CHURCH_STOPS[
                      (idx + 1) % EAST_ASIA_CHURCH_STOPS.length
                    ];
                  setSelectedStopId(next.id);
                }}
                className="hover:text-[var(--color-text)] underline underline-offset-4 cursor-pointer"
              >
                Next stop →
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD TWO-ZONE CONCEPT GRAPH & CAUSAL INSPECTOR */
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] overflow-hidden">
          {/* Left 8 Cols: Interactive SVG Node-and-Edge Graph */}
          <div className="lg:col-span-8 p-4 sm:p-5 bg-[var(--color-bg)] border-b lg:border-b-0 lg:border-r border-[var(--color-border-ink)]">
            {/* Live Hover Full-Title Preview Bar */}
            <div className="mb-3 px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-2 text-xs min-h-[36px]">
              {hoveredNode ? (
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span
                    className="font-semibold uppercase tracking-[0.1em] text-[10.5px] tabular-dates"
                    style={{ color: getThreadColor(hoveredNode.thread) }}
                  >
                    Ch.{hoveredNode.chapterNumber} · {hoveredNode.yearLabel}
                  </span>
                  <span className="font-editorial font-semibold text-[var(--color-text)] text-sm">
                    {hoveredNode.title}
                  </span>
                  <span className="text-[var(--color-text-muted)]">
                    — {hoveredNode.breakthrough}
                  </span>
                </div>
              ) : (
                <span className="text-[var(--color-text-muted)]">
                  Hover any breakthrough card to preview its full title and impact, or click to inspect causal links.
                </span>
              )}
            </div>

            <svg
              viewBox="0 0 1080 580"
              className="w-full h-auto block"
              role="img"
              aria-label={`Interactive concept graph of ${graphThreads.length} thematic threads and ${conceptNodes.length} historical breakthroughs`}
            >
              <WoodcutDefs />
              <rect
                x="4"
                y="4"
                width="1072"
                height="572"
                rx="8"
                fill="var(--color-bg)"
                stroke="var(--color-border)"
                strokeWidth="1"
              />

              {/* Thread Lane Dividers — Keep non-filtered threads clearly legible (0.55 opacity) */}
              {threadLanePositions.map(({ thread, rowY }) => {
                const dimmed =
                  activeThread !== 'all' && activeThread !== thread.id;
                return (
                  <g key={thread.id} opacity={dimmed ? 0.55 : 1}>
                    <line
                      x1="18"
                      y1={rowY}
                      x2="1062"
                      y2={rowY}
                      stroke={thread.color}
                      strokeWidth="0.9"
                      strokeDasharray="3 5"
                      opacity="0.4"
                    />
                    <text
                      x="22"
                      y={rowY - 37}
                      fontSize="10.5"
                      fontWeight="700"
                      fill={thread.color}
                      letterSpacing="1"
                    >
                      {thread.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {/* Edges (solid intra-thread, dashed cross-thread arcs) */}
              {conceptEdges.map((edge) => {
                const fromNode = nodeById.get(edge.from);
                const toNode = nodeById.get(edge.to);
                if (!fromNode || !toNode) return null;

                const inFilter =
                  activeThread === 'all' ||
                  edge.thread === activeThread ||
                  fromNode.thread === activeThread ||
                  toNode.thread === activeThread;

                const isConnectedToSelection =
                  selectedNode &&
                  (edge.from === selectedNode.id ||
                    edge.to === selectedNode.id);

                const isCrossThread = fromNode.thread !== toNode.thread;
                const fx = mapX(fromNode.x);
                const fy = mapY(fromNode.y);
                const tx = mapX(toNode.x);
                const ty = mapY(toNode.y);
                const midX = (fx + tx) / 2;
                const midY = (fy + ty) / 2 + (isCrossThread ? 30 : -16);
                const color = getThreadColor(edge.thread);

                return (
                  <g
                    key={edge.id}
                    opacity={
                      isConnectedToSelection ? 1 : !inFilter ? 0.28 : 0.52
                    }
                  >
                    <path
                      d={`M ${fx} ${fy} Q ${midX} ${midY} ${tx} ${ty}`}
                      fill="none"
                      stroke={isConnectedToSelection ? 'var(--color-accent)' : color}
                      strokeWidth={
                        isConnectedToSelection ? 2.8 : isCrossThread ? 2.0 : 1.5
                      }
                      strokeDasharray={isCrossThread ? '6 4' : undefined}
                    />
                  </g>
                );
              })}

              {/* Clickable Concept Nodes */}
              {conceptNodes.map((node) => {
                const inThread =
                  activeThread === 'all' || node.thread === activeThread;
                const inEra = isNodeInEra(node.id);
                const isSelected = selectedNode?.id === node.id;
                const isHovered = hoveredNodeId === node.id;
                const isLinked = trace.connectedNodeIds.has(node.id);
                const color = getThreadColor(node.thread);
                const cx = mapX(node.x);
                const cy = mapY(node.y);
                const cardW = 176;
                const cardH = 58;

                // Readable contrast even when dimmed by thread or era filter (minimum 0.54)
                const nodeOpacity =
                  isSelected || isHovered
                    ? 1
                    : !inThread
                    ? isLinked
                      ? 0.78
                      : 0.54
                    : inEra
                    ? 1
                    : isLinked
                    ? 0.8
                    : 0.56;

                const titleLines = wrapGraphTitle(node.title, 21);

                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.title}, Chapter ${node.chapterNumber}, ${node.yearLabel}`}
                    aria-pressed={isSelected}
                    className="svg-node"
                    opacity={nodeOpacity}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() =>
                      setHoveredNodeId((prev) =>
                        prev === node.id ? null : prev
                      )
                    }
                    onFocus={() => setHoveredNodeId(node.id)}
                    onBlur={() =>
                      setHoveredNodeId((prev) =>
                        prev === node.id ? null : prev
                      )
                    }
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                  >
                    <title>{`${node.title} (Ch. ${node.chapterNumber}, ${node.yearLabel}) — ${node.breakthrough}`}</title>
                    <rect
                      x={cx - cardW / 2}
                      y={cy - cardH / 2}
                      width={cardW}
                      height={cardH}
                      rx="6"
                      fill={
                        isSelected
                          ? 'var(--color-selected-bg)'
                          : isHovered || isLinked
                          ? 'var(--color-ochre-soft)'
                          : 'var(--color-bg)'
                      }
                      stroke={isSelected || isHovered ? 'var(--color-accent)' : color}
                      strokeWidth={
                        isSelected ? 2.6 : isHovered || isLinked ? 2 : 1.3
                      }
                    />
                    <rect
                      x={cx - cardW / 2}
                      y={cy - cardH / 2}
                      width="6"
                      height={cardH}
                      rx="3"
                      fill={color}
                    />
                    <text
                      x={cx - cardW / 2 + 13}
                      y={titleLines.length > 1 ? cy - 11 : cy - 3}
                      fontSize="10.8"
                      fontWeight="600"
                      fill={
                        isSelected
                          ? 'var(--color-selected-text)'
                          : 'var(--color-text)'
                      }
                    >
                      {titleLines.slice(0, 2).map((line, i) => (
                        <tspan
                          key={i}
                          x={cx - cardW / 2 + 13}
                          dy={i === 0 ? 0 : 13}
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                    <text
                      x={cx - cardW / 2 + 13}
                      y={cy + 20}
                      fontSize="9.5"
                      className="tabular-dates"
                      fill={
                        isSelected
                          ? 'var(--color-ochre-highlight)'
                          : 'var(--color-text-muted)'
                      }
                    >
                      Ch.{node.chapterNumber} · {node.yearLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="mt-2.5 text-xs text-[var(--color-text-muted)]">
              Dashed arcs mark cross-thread leaps where a breakthrough in one theme reshaped another centuries later.
            </p>
            {moduleConfig.id === 'church' && (
              <div className="mt-3 px-3.5 py-2.5 rounded-lg border border-[var(--color-ochre)]/60 bg-[var(--color-ochre-soft)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[var(--color-text)]">
                  <span className="font-semibold text-[var(--color-ochre)]">
                    Cross-Module Bridge:
                  </span>{' '}
                  Trace the 10-stop{' '}
                  <span className="font-semibold">Church in East Asia</span>{' '}
                  thread (635 CE – present) with parallel chapters in China and Korea.
                </span>
                <button
                  type="button"
                  onClick={() => onChangeThread('east-asia-church')}
                  className="px-2.5 py-1 rounded-md bg-[var(--color-ochre)] text-[var(--color-inverted-text)] font-medium hover:bg-[var(--color-inverted-bg)] transition-colors cursor-pointer"
                >
                  Open East Asia Thread →
                </button>
              </div>
            )}
          </div>

          {/* Right 4 Cols: Selected Breakthrough Causal Inspector */}
          <div className="lg:col-span-4 p-5 bg-[var(--color-surface)] flex flex-col justify-between gap-5">
            {selectedNode && (
              <div className="space-y-5">
                <div>
                  <p
                    className="text-[11px] uppercase tracking-[0.15em] font-semibold tabular-dates"
                    style={{ color: getThreadColor(selectedNode.thread) }}
                  >
                    Chapter {String(selectedNode.chapterNumber).padStart(2, '0')} ·{' '}
                    {selectedNode.yearLabel}
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[var(--color-text)] mt-1">
                    {selectedNode.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)]">
                    {selectedNode.summary}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold">
                      Why It Mattered
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {selectedNode.breakthrough}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChapter(selectedNode.chapterNumber)}
                    className="mt-4 w-full inline-flex items-center justify-between gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[var(--color-accent)] text-[var(--color-accent-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] transition-colors cursor-pointer"
                  >
                    <span className="text-left leading-snug">
                      Open Chapter {selectedNode.chapterNumber}:{' '}
                      {getModuleChapter(selectedNode.chapterNumber).title}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                {/* Upstream & Downstream Causal Trace */}
                <div className="space-y-3 pt-3 border-t border-[var(--color-border)]">
                  {trace.upstream.length > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold flex items-center gap-1.5 mb-1.5">
                        <ArrowUpLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        Built Upon Earlier
                      </p>
                      <div className="space-y-1.5">
                        {trace.upstream.map((item) => (
                          <button
                            key={item.node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(item.node.id)}
                            className="w-full text-left p-2.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-border-ink)] cursor-pointer"
                          >
                            <div className="text-xs font-semibold text-[var(--color-text)]">
                              Ch.{item.node.chapterNumber}: {item.node.title}
                            </div>
                            <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                              {item.edgeLabel}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {trace.downstream.length > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] font-semibold flex items-center gap-1.5 mb-1.5">
                        <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                        Reshaped Later
                      </p>
                      <div className="space-y-1.5">
                        {trace.downstream.map((item) => (
                          <button
                            key={item.node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(item.node.id)}
                            className="w-full text-left p-2.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-border-ink)] cursor-pointer"
                          >
                            <div className="text-xs font-semibold text-[var(--color-text)]">
                              Ch.{item.node.chapterNumber}: {item.node.title}
                            </div>
                            <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5">
                              {item.edgeLabel}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
