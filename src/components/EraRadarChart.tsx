import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import type { EraPresetId } from '../types/history.ts';
import type { EraExplorationStat } from '../utils/progressStore.ts';

interface EraRadarChartProps {
  data: ReadonlyArray<EraExplorationStat>;
  moduleLabel: string;
  selectedEraId: EraPresetId | null;
  onSelectEra: (eraId: EraPresetId) => void;
}

const CHART_WIDTH = 380;
const CHART_HEIGHT = 312;
const CENTER_X = CHART_WIDTH / 2;
const CENTER_Y = 158;
const OUTER_RADIUS = 84;
const GRID_LEVELS = [25, 50, 75, 100] as const;

/**
 * Splits an era title into compact, balanced lines (max 2-3 lines) so
 * radial axis labels never clip or crowd outside the radar perimeter.
 */
function wrapEraLabel(label: string, maxCharsPerLine = 15): string[] {
  const words = label.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  if (lines.length <= 2) return lines;
  // Re-balance into at most 2 concise lines when feasible, otherwise cap at 3
  if (lines.length === 3 && `${lines[0]} ${lines[1]}`.length <= maxCharsPerLine + 4) {
    return [`${lines[0]} ${lines[1]}`, lines[2]];
  }
  return lines.slice(0, 3);
}

export function EraRadarChart({
  data,
  moduleLabel,
  selectedEraId,
  onSelectEra,
}: EraRadarChartProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const onSelectEraRef = useRef(onSelectEra);
  onSelectEraRef.current = onSelectEra;

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl || data.length === 0) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const axisCount = data.length;
    const angleSlice = (Math.PI * 2) / axisCount;

    const radiusScale = d3
      .scaleLinear()
      .domain([0, 100])
      .range([0, OUTER_RADIUS]);

    // Closed polygonal line generator using polar (angle, radius) coordinates.
    // d3.lineRadial places angle=0 at 12 o'clock moving clockwise.
    const radialPolygon = d3
      .lineRadial<number>()
      .angle((_, i) => i * angleSlice)
      .radius((value) => radiusScale(value))
      .curve(d3.curveLinearClosed);

    const root = svg
      .append('g')
      .attr('transform', `translate(${CENTER_X}, ${CENTER_Y})`);

    // 1. Concentric polygonal grid rings (100% down to 25% so outer fill sits underneath)
    const gridGroup = root.append('g').attr('class', 'radar-grid');

    [...GRID_LEVELS].reverse().forEach((level) => {
      const ringValues = Array.from({ length: axisCount }, () => level);
      const isOuter = level === 100;

      gridGroup
        .append('path')
        .datum(ringValues)
        .attr('d', radialPolygon)
        .attr('fill', isOuter ? 'var(--color-bg)' : 'none')
        .attr('fill-opacity', isOuter ? 0.6 : 0)
        .attr(
          'stroke',
          isOuter ? 'var(--color-border-strong)' : 'var(--color-border)'
        )
        .attr('stroke-width', isOuter ? 1.15 : 0.85)
        .attr('stroke-dasharray', isOuter ? 'none' : '2,2');
    });

    // Subtle concentric scale labels along the 12 o'clock spoke
    const scaleLabelGroup = root
      .append('g')
      .attr('class', 'radar-scale-labels')
      .attr('pointer-events', 'none');

    GRID_LEVELS.forEach((level) => {
      const y = -radiusScale(level);
      scaleLabelGroup
        .append('text')
        .attr('x', level === 100 ? 11 : 6)
        .attr('y', y + 3)
        .attr('text-anchor', 'start')
        .attr('fill', 'var(--color-text-subtle)')
        .style('font-family', 'var(--font-mono)')
        .style('font-size', '8.5px')
        .style('font-variant-numeric', 'tabular-nums')
        .text(`${level}%`);
    });

    // 2. Radial axis spokes
    const axesGroup = root.append('g').attr('class', 'radar-axes');

    data.forEach((datum, i) => {
      const angle = i * angleSlice;
      const x2 = OUTER_RADIUS * Math.sin(angle);
      const y2 = -OUTER_RADIUS * Math.cos(angle);
      const isSelected = datum.eraId === selectedEraId;

      axesGroup
        .append('line')
        .attr('x1', 0)
        .attr('y1', 0)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr(
          'stroke',
          isSelected ? datum.accent : 'var(--color-border)'
        )
        .attr('stroke-width', isSelected ? 1.5 : 0.9)
        .attr('stroke-opacity', isSelected ? 0.85 : 0.9);
    });

    // 3. Explored percentage radar polygon
    const hasAnyExplored = data.some((d) => d.percent > 0);
    const dataGroup = root.append('g').attr('class', 'radar-data');

    if (hasAnyExplored) {
      const percents = data.map((d) => d.percent);

      dataGroup
        .append('path')
        .datum(percents)
        .attr('d', radialPolygon)
        .attr('fill', 'var(--color-accent)')
        .attr('fill-opacity', 0.22)
        .attr('stroke', 'var(--color-accent)')
        .attr('stroke-width', 2)
        .attr('stroke-linejoin', 'round');
    } else {
      // Clear archival center marker when 0% explored across all eras
      dataGroup
        .append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', 4.5)
        .attr('fill', 'var(--color-surface-elevated)')
        .attr('stroke', 'var(--color-accent)')
        .attr('stroke-width', 1.75);
    }

    // 4. Interactive data vertices on each era spoke
    const verticesGroup = root.append('g').attr('class', 'radar-vertices');

    data.forEach((datum, i) => {
      const angle = i * angleSlice;
      const r = radiusScale(datum.percent);
      const vx = r * Math.sin(angle);
      const vy = -r * Math.cos(angle);
      const isSelected = datum.eraId === selectedEraId;

      const vertexG = verticesGroup
        .append('g')
        .attr('role', 'button')
        .attr('tabindex', '0')
        .attr(
          'aria-label',
          `${datum.label}: ${datum.exploredCount} of ${datum.totalCount} chapters explored (${datum.percent}%)`
        )
        .style('cursor', 'pointer')
        .on('click', () => onSelectEraRef.current(datum.eraId))
        .on('mouseenter', () => onSelectEraRef.current(datum.eraId))
        .on('keydown', (event: KeyboardEvent) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelectEraRef.current(datum.eraId);
          }
        });

      if (isSelected) {
        vertexG
          .append('circle')
          .attr('cx', vx)
          .attr('cy', vy)
          .attr('r', 9.5)
          .attr('fill', datum.accent)
          .attr('fill-opacity', 0.22)
          .attr('stroke', datum.accent)
          .attr('stroke-width', 1.25);
      }

      vertexG
        .append('circle')
        .attr('cx', vx)
        .attr('cy', vy)
        .attr('r', isSelected ? 5.2 : datum.percent > 0 ? 4.2 : 3.2)
        .attr('fill', datum.percent > 0 || isSelected ? datum.accent : 'var(--color-surface)')
        .attr(
          'stroke',
          datum.percent > 0 || isSelected
            ? 'var(--color-surface)'
            : 'var(--color-border-strong)'
        )
        .attr('stroke-width', 1.75);

      // Generous invisible pointer target around vertex
      vertexG
        .append('circle')
        .attr('cx', vx)
        .attr('cy', vy)
        .attr('r', 15)
        .attr('fill', 'transparent');
    });

    // 5. Multi-line wrapped outer era axis labels with percentage readout
    const labelsGroup = root.append('g').attr('class', 'radar-labels');

    data.forEach((datum, i) => {
      const angle = i * angleSlice;
      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const isSelected = datum.eraId === selectedEraId;

      const labelRadius = OUTER_RADIUS + 18;
      let lx = labelRadius * sinA;
      let ly = -labelRadius * cosA;

      let textAnchor: 'start' | 'middle' | 'end' = 'middle';
      if (sinA > 0.22) {
        textAnchor = 'start';
        lx += 2;
      } else if (sinA < -0.22) {
        textAnchor = 'end';
        lx -= 2;
      }

      const lines = wrapEraLabel(datum.label, 14);
      const lineHeight = 11.5;

      // Vertical alignment adjustment based on top / middle / bottom quadrant
      let startY = ly;
      if (cosA > 0.72) {
        // Top axis (12 o'clock): lift multi-line block upward above spoke tip
        startY = ly - lines.length * lineHeight - 2;
      } else if (cosA < -0.72) {
        // Bottom axis (6 o'clock): start just below spoke tip
        startY = ly + 10;
      } else {
        // Side axes: vertically center the text block + percent line
        const totalBlockHeight = (lines.length + 1) * lineHeight;
        startY = ly - totalBlockHeight / 2 + 9;
      }

      const labelG = labelsGroup
        .append('g')
        .style('cursor', 'pointer')
        .on('click', () => onSelectEraRef.current(datum.eraId))
        .on('mouseenter', () => onSelectEraRef.current(datum.eraId));

      const textEl = labelG
        .append('text')
        .attr('x', lx)
        .attr('y', startY)
        .attr('text-anchor', textAnchor)
        .attr(
          'fill',
          isSelected ? 'var(--color-text)' : 'var(--color-text-muted)'
        )
        .style('font-family', 'var(--font-sans)')
        .style('font-size', '10px')
        .style('font-weight', isSelected ? '700' : '500');

      lines.forEach((line, lineIdx) => {
        textEl
          .append('tspan')
          .attr('x', lx)
          .attr('dy', lineIdx === 0 ? '0' : `${lineHeight}px`)
          .text(line);
      });

      // Tabular percentage readout directly beneath each era title
      textEl
        .append('tspan')
        .attr('x', lx)
        .attr('dy', `${lineHeight + 1.5}px`)
        .attr(
          'fill',
          datum.percent > 0 || isSelected
            ? datum.accent
            : 'var(--color-text-subtle)'
        )
        .style('font-family', 'var(--font-mono)')
        .style('font-size', '9.5px')
        .style('font-weight', '600')
        .style('font-variant-numeric', 'tabular-nums')
        .text(`${datum.percent}%`);
    });
  }, [data, selectedEraId]);

  const ariaSummary = data
    .map((d) => `${d.label} ${d.percent}% (${d.exploredCount} of ${d.totalCount})`)
    .join(', ');

  return (
    <div className="w-full flex flex-col items-center">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="w-full max-w-[380px] h-auto block select-none overflow-visible"
        role="img"
        aria-label={`Radar chart of chapters explored by historical era for ${moduleLabel}: ${ariaSummary}`}
      />
    </div>
  );
}
