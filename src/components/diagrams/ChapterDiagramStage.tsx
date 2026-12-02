import type { ChapterData, DiagramNodeInfo } from '../../types/history.ts';
import { AncientDiagrams } from './AncientDiagrams.tsx';
import { ClassicalAndModernDiagrams } from './ClassicalAndModernDiagrams.tsx';
import { ACCENT_HEX, WoodcutDefs, nodeInteractiveProps } from './WoodcutDefs.tsx';
import { CheckCircle2, MousePointerClick } from 'lucide-react';

interface ChapterDiagramStageProps {
  chapter: ChapterData;
  selectedNodeId: string;
  inspectedIds: string[];
  onSelectNode: (nodeId: string) => void;
  noteLabel?: string;
}

const ANCIENT_KINDS = new Set([
  'ch1-deep-time',
  'ch2-stone-to-bronze',
  'ch3-egypt-span-hieroglyphs',
  'ch4-mesopotamia-week',
  'ch5-palestine-crossroads',
  'ch6-phoenician-alphabet',
  'ch7-crete-mycenae-migrations',
  'ch8-persian-wars-chain',
]);

/**
 * Word-wraps SVG text cleanly across multiple <tspan> lines so text is NEVER
 * clipped or truncated with an ellipsis.
 */
function wrapSvgLines(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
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

function StructuredMechanismSvg({
  chapter,
  selectedId,
  onSelect,
}: {
  chapter: ChapterData;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const nodes = chapter.diagramNodes;
  const layout = chapter.mechanismFlow?.layout ?? 'chain';
  const titleLines = wrapSvgLines(chapter.diagramTitle, 64);
  const captionLines = chapter.mechanismFlow?.caption
    ? wrapSvgLines(chapter.mechanismFlow.caption, 86)
    : [];

  return (
    <svg
      viewBox="0 0 800 450"
      className="w-full h-auto block"
      role="img"
      aria-label={chapter.diagramTitle}
    >
      <WoodcutDefs />
      <rect
        x="8"
        y="8"
        width="784"
        height="434"
        rx="8"
        fill="var(--color-bg)"
        stroke="var(--color-border-ink)"
        strokeWidth="1.5"
      />
      <rect
        x="15"
        y="15"
        width="770"
        height="420"
        rx="5"
        fill="none"
        stroke="var(--color-border)"
        strokeWidth="1"
      />
      <text
        x="400"
        y={titleLines.length > 1 ? 36 : 46}
        textAnchor="middle"
        className="font-editorial"
        fontSize="17"
        fontWeight="600"
        fill="var(--color-text)"
      >
        {titleLines.map((line, i) => (
          <tspan key={i} x="400" dy={i === 0 ? 0 : 20}>
            {line}
          </tspan>
        ))}
      </text>

      {layout === 'comparison' ? (
        <>
          {nodes.map((node, idx) => {
            const cols = nodes.length === 3 ? 3 : 2;
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const w = cols === 3 ? 236 : 362;
            const h = nodes.length === 3 ? 290 : 152;
            const x = cols === 3 ? 32 + col * 250 : 30 + col * 378;
            const y = cols === 3 ? 74 : 74 + row * 166;
            const palette = ACCENT_HEX[node.accent ?? 'slate'];
            const active = selectedId === node.id;
            const maxLabelChars = cols === 3 ? 22 : 34;
            const maxSubChars = cols === 3 ? 28 : 44;
            const labelLines = wrapSvgLines(node.label, maxLabelChars);
            const subLines = node.sublabel
              ? wrapSvgLines(node.sublabel, maxSubChars)
              : [];
            const yearY = y + 36 + labelLines.length * 19;
            const subY = yearY + (node.yearLabel ? 20 : 4);

            return (
              <g
                key={node.id}
                {...nodeInteractiveProps(node.id, node.label, selectedId, onSelect)}
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="6"
                  fill={active ? palette.soft : 'var(--color-bg)'}
                  stroke={active ? palette.stroke : 'var(--color-border-ink)'}
                  strokeWidth={active ? 2.4 : 1.3}
                />
                <rect x={x} y={y} width={w} height="7" rx="3" fill={palette.fill} />
                <text
                  x={x + 16}
                  y={y + 34}
                  className="font-editorial"
                  fontSize="15"
                  fontWeight="600"
                  fill="var(--color-text)"
                >
                  {labelLines.map((line, i) => (
                    <tspan key={i} x={x + 16} dy={i === 0 ? 0 : 19}>
                      {line}
                    </tspan>
                  ))}
                </text>
                {node.yearLabel && (
                  <text
                    x={x + 16}
                    y={yearY}
                    fontSize="11.5"
                    fontWeight="600"
                    fill={palette.stroke}
                    className="tabular-dates"
                  >
                    {node.yearLabel}
                  </text>
                )}
                {subLines.length > 0 && (
                  <text x={x + 16} y={subY} fontSize="12" fill="var(--color-text-muted)">
                    {subLines.map((line, i) => (
                      <tspan key={i} x={x + 16} dy={i === 0 ? 0 : 16}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                )}
                <text
                  x={x + 16}
                  y={y + h - 16}
                  fontSize="10.5"
                  fontWeight="600"
                  fill={palette.stroke}
                >
                  {active ? '● INSPECTING' : 'CLICK TO INSPECT →'}
                </text>
              </g>
            );
          })}
        </>
      ) : (
        <>
          {/* Chain / Radial / Scale Flow with full multi-line wrapped text */}
          {nodes.map((node, idx) => {
            const count = nodes.length;
            const gap = count >= 4 ? 18 : 24;
            const totalAvail = 744;
            const w = Math.floor((totalAvail - gap * (count - 1)) / count);
            const x = 28 + idx * (w + gap);
            const palette = ACCENT_HEX[node.accent ?? 'terracotta'];
            const active = selectedId === node.id;
            const labelMaxChars = count >= 4 ? 17 : 22;
            const subMaxChars = count >= 4 ? 20 : 26;
            const labelLines = wrapSvgLines(node.label, labelMaxChars);
            const subLines = node.sublabel
              ? wrapSvgLines(node.sublabel, subMaxChars)
              : [];
            const labelStartY = 166;
            const yearY = labelStartY + labelLines.length * 18 + 8;
            const subStartY = yearY + (node.yearLabel ? 22 : 4);

            return (
              <g key={node.id}>
                {idx < count - 1 && (
                  <line
                    x1={x + w}
                    y1="226"
                    x2={x + w + gap - 3}
                    y2="226"
                    stroke="var(--color-text)"
                    strokeWidth="2"
                    markerEnd="url(#arrow-ink)"
                  />
                )}
                <g {...nodeInteractiveProps(node.id, node.label, selectedId, onSelect)}>
                  <rect
                    x={x}
                    y="80"
                    width={w}
                    height="294"
                    rx="6"
                    fill={active ? palette.soft : 'var(--color-bg)'}
                    stroke={active ? palette.stroke : 'var(--color-border-ink)'}
                    strokeWidth={active ? 2.4 : 1.3}
                  />
                  <rect x={x} y="80" width={w} height="8" rx="3" fill={palette.fill} />
                  <circle
                    cx={x + w / 2}
                    cy="122"
                    r="18"
                    fill={palette.soft}
                    stroke={palette.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x={x + w / 2}
                    y="127"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill={palette.stroke}
                    className="tabular-dates"
                  >
                    0{idx + 1}
                  </text>
                  <text
                    x={x + w / 2}
                    y={labelStartY}
                    textAnchor="middle"
                    className="font-editorial"
                    fontSize="13.5"
                    fontWeight="600"
                    fill="var(--color-text)"
                  >
                    {labelLines.map((line, i) => (
                      <tspan key={i} x={x + w / 2} dy={i === 0 ? 0 : 18}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                  {node.yearLabel && (
                    <text
                      x={x + w / 2}
                      y={yearY}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill={palette.stroke}
                      className="tabular-dates"
                    >
                      {node.yearLabel}
                    </text>
                  )}
                  {subLines.length > 0 && (
                    <text
                      x={x + w / 2}
                      y={subStartY}
                      textAnchor="middle"
                      fontSize="11.5"
                      fill="var(--color-text-muted)"
                    >
                      {subLines.map((line, i) => (
                        <tspan key={i} x={x + w / 2} dy={i === 0 ? 0 : 16}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  )}
                  <text
                    x={x + w / 2}
                    y="354"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill={palette.stroke}
                  >
                    {active ? '● SELECTED' : 'INSPECT'}
                  </text>
                </g>
              </g>
            );
          })}
        </>
      )}

      {captionLines.length > 0 && (
        <text
          x="400"
          y={captionLines.length > 1 ? 404 : 414}
          textAnchor="middle"
          fontSize="12"
          fill="var(--color-text-muted)"
          fontStyle="italic"
        >
          {captionLines.map((line, i) => (
            <tspan key={i} x="400" dy={i === 0 ? 0 : 16}>
              {line}
            </tspan>
          ))}
        </text>
      )}
    </svg>
  );
}

export function ChapterDiagramStage({
  chapter,
  selectedNodeId,
  inspectedIds,
  onSelectNode,
  noteLabel = 'Gombrich’s Story Note',
}: ChapterDiagramStageProps) {
  const activeNode: DiagramNodeInfo =
    chapter.diagramNodes.find((n) => n.id === selectedNodeId) ??
    chapter.diagramNodes[0];

  const isAncient = ANCIENT_KINDS.has(chapter.diagramKind);
  const isStructured = chapter.diagramKind === 'structured-mechanism';

  return (
    <section
      aria-label="Interactive Chapter Diagram"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden"
    >
      {/* Diagram Header Strip */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--color-border)] px-5 py-3.5 bg-[var(--color-bg)]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-subtle)] tabular-dates">
            Fig. {String(chapter.number).padStart(2, '0')} · Interactive Mechanism Diagram
          </p>
          <h3 className="font-editorial text-xl font-semibold text-[var(--color-text)] mt-0.5">
            {chapter.diagramTitle}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] tabular-dates">
          <MousePointerClick className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
          <span>
            {inspectedIds.length} / {chapter.diagramNodes.length} nodes inspected
          </span>
        </div>
      </div>

      {/* Two-Zone Educational Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-4 sm:p-5 bg-[var(--color-bg)] border-b lg:border-b-0 lg:border-r border-[var(--color-border)]">
          {isStructured ? (
            <StructuredMechanismSvg
              chapter={chapter}
              selectedId={activeNode.id}
              onSelect={onSelectNode}
            />
          ) : isAncient ? (
            <AncientDiagrams
              kind={chapter.diagramKind}
              selectedId={activeNode.id}
              onSelect={onSelectNode}
            />
          ) : (
            <ClassicalAndModernDiagrams
              kind={chapter.diagramKind}
              selectedId={activeNode.id}
              onSelect={onSelectNode}
            />
          )}
          <p className="mt-2.5 text-xs text-[var(--color-text-muted)] italic">
            {chapter.diagramSubtitle}
          </p>
        </div>

        {/* Concept Inspector Deck */}
        <div className="lg:col-span-4 p-5 flex flex-col justify-between bg-[var(--color-surface)]">
          <div>
            {/* Node Selector List — Full wrapped labels, never truncated */}
            <div className="mb-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] mb-2">
                Select Diagram Node
              </p>
              <div className="flex flex-col divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {chapter.diagramNodes.map((node) => {
                  const isActive = node.id === activeNode.id;
                  const isSeen = inspectedIds.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => onSelectNode(node.id)}
                      className={`w-full text-left px-2.5 py-2 text-xs flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)] font-semibold'
                          : 'bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
                      }`}
                    >
                      <span className="leading-snug break-words">{node.label}</span>
                      <span className="flex items-center gap-1.5 shrink-0 tabular-dates text-[10.5px] opacity-85 pt-0.5">
                        {node.yearLabel}
                        {isSeen && (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 ${
                              isActive
                                ? 'text-[var(--color-ochre-highlight)]'
                                : 'text-[var(--color-forest)]'
                            }`}
                            aria-label="Inspected"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Node Explanation */}
            <div className="pt-1">
              <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)] font-semibold tabular-dates">
                {activeNode.yearLabel ? `${activeNode.yearLabel} · ` : ''}
                {activeNode.sublabel ?? 'Mechanism Detail'}
              </div>
              <h4 className="font-editorial text-lg font-semibold text-[var(--color-text)] mt-1">
                {activeNode.label}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text)]">
                {activeNode.explanation}
              </p>
              {activeNode.gombrichDetail && (
                <div className="mt-3.5 pt-3 border-t border-[var(--color-border)]">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-subtle)] mb-1">
                    {noteLabel}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                    {activeNode.gombrichDetail}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
            <button
              type="button"
              onClick={() => {
                const idx = chapter.diagramNodes.findIndex(
                  (n) => n.id === activeNode.id
                );
                const prev =
                  chapter.diagramNodes[
                    (idx - 1 + chapter.diagramNodes.length) %
                      chapter.diagramNodes.length
                  ];
                onSelectNode(prev.id);
              }}
              className="hover:text-[var(--color-text)] underline underline-offset-4 cursor-pointer"
            >
              ← Previous node
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = chapter.diagramNodes.findIndex(
                  (n) => n.id === activeNode.id
                );
                const next =
                  chapter.diagramNodes[(idx + 1) % chapter.diagramNodes.length];
                onSelectNode(next.id);
              }}
              className="hover:text-[var(--color-text)] underline underline-offset-4 cursor-pointer"
            >
              Next node →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
