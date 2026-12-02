export const ACCENT_HEX: Record<
  'terracotta' | 'ochre' | 'slate' | 'forest' | 'ink',
  { stroke: string; fill: string; soft: string; hatch: string }
> = {
  terracotta: {
    stroke: 'var(--color-accent)',
    fill: 'var(--color-accent)',
    soft: 'var(--color-accent-soft)',
    hatch: 'url(#hatch-terracotta)',
  },
  ochre: {
    stroke: 'var(--color-ochre)',
    fill: 'var(--color-ochre)',
    soft: 'var(--color-ochre-soft)',
    hatch: 'url(#hatch-ochre)',
  },
  slate: {
    stroke: 'var(--color-slate)',
    fill: 'var(--color-slate)',
    soft: 'var(--color-slate-soft)',
    hatch: 'url(#hatch-slate)',
  },
  forest: {
    stroke: 'var(--color-forest)',
    fill: 'var(--color-forest)',
    soft: 'var(--color-forest-soft)',
    hatch: 'url(#hatch-forest)',
  },
  ink: {
    stroke: 'var(--color-text)',
    fill: 'var(--color-text)',
    soft: 'var(--color-ink-soft)',
    hatch: 'url(#hatch-ink)',
  },
};

export function WoodcutDefs() {
  return (
    <defs>
      <pattern
        id="hatch-ink"
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-text)" strokeWidth="0.7" opacity="0.14" />
      </pattern>
      <pattern
        id="hatch-terracotta"
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-accent)" strokeWidth="0.8" opacity="0.2" />
      </pattern>
      <pattern
        id="hatch-ochre"
        width="6"
        height="6"
        patternTransform="rotate(-45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-ochre)" strokeWidth="0.8" opacity="0.2" />
      </pattern>
      <pattern
        id="hatch-slate"
        width="6"
        height="6"
        patternTransform="rotate(45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-slate)" strokeWidth="0.8" opacity="0.2" />
      </pattern>
      <pattern
        id="hatch-forest"
        width="6"
        height="6"
        patternTransform="rotate(-45 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-forest)" strokeWidth="0.8" opacity="0.2" />
      </pattern>
      <marker
        id="arrow-ink"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--color-text)" />
      </marker>
      <marker
        id="arrow-terracotta"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--color-accent)" />
      </marker>
      <marker
        id="arrow-slate"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--color-slate)" />
      </marker>
    </defs>
  );
}

export function nodeInteractiveProps(
  id: string,
  label: string,
  selectedId: string,
  onSelect: (id: string) => void
) {
  const isSelected = selectedId === id;
  return {
    role: 'button' as const,
    tabIndex: 0,
    'aria-label': `Inspect diagram node: ${label}`,
    'aria-pressed': isSelected,
    className: 'svg-node focus:outline-none',
    onClick: () => onSelect(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(id);
      }
    },
  };
}
