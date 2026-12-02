export interface ShortcutItem {
  keys: string[];
  label: string;
}

export interface ShortcutGroup {
  id: string;
  title: string;
  items: ShortcutItem[];
}

export const SHORTCUT_GROUPS: ReadonlyArray<ShortcutGroup> = [
  {
    id: 'navigation',
    title: 'Views, Search & Overlays',
    items: [
      { keys: ['Ctrl', 'K'], label: 'Open Global Search (chapters, milestones, themes, notes)' },
      { keys: ['1'], label: 'Open Parallel Timeline' },
      { keys: ['2'], label: 'Open Chapter Explainers' },
      { keys: ['3'], label: 'Open Historical Atlas' },
      { keys: ['4'], label: 'Open Connected Threads' },
      { keys: ['J'], label: 'Toggle Reading Journal' },
      { keys: ['?'], label: 'Open or close this Shortcut Guide' },
      { keys: ['Esc'], label: 'Close open search, drawer, or modal' },
    ],
  },
  {
    id: 'global-eras',
    title: 'Global Era Filter (All Views)',
    items: [
      { keys: ['0'], label: 'Reset to Full History' },
      { keys: ['Shift', '1–6'], label: 'Jump directly to Eras 1–6' },
      { keys: ['E'], label: 'Step to next historical era' },
      { keys: ['Shift', 'E'], label: 'Step to previous historical era' },
    ],
  },
  {
    id: 'timeline-axis',
    title: 'Timeline Axes & Zoom',
    items: [
      { keys: ['H'], label: 'Switch to Horizontal tracks' },
      { keys: ['V'], label: 'Switch to Vertical parallel columns' },
      { keys: ['S'], label: 'Toggle Deep Time ↔ Chapter Pace scale' },
      { keys: ['+'], label: 'Zoom in timeline axis' },
      { keys: ['-'], label: 'Zoom out timeline axis' },
      { keys: ['R'], label: 'Reset timeline filters, era & zoom' },
    ],
  },
  {
    id: 'active-view',
    title: 'Active View Stepping',
    items: [
      { keys: ['←', '→'], label: 'Step milestones, chapters, map stops, or thread nodes' },
      { keys: ['↑', '↓'], label: 'Step diagram nodes (Chapters) or lanes (Timeline)' },
      { keys: ['Enter'], label: 'Open selected milestone, route, or node chapter' },
      { keys: ['Space'], label: 'Play or pause centuries on Historical Atlas' },
      { keys: ['M'], label: 'Mark current chapter explored (Chapters)' },
      { keys: ['F'], label: 'Toggle Focused Reading Mode (Chapters)' },
    ],
  },
];

/**
 * Returns true when keyboard focus is inside a text input, textarea, select,
 * or contenteditable element so single-key shortcuts never interrupt typing.
 */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof target !== 'object') return false;
  const el = target as {
    tagName?: string;
    isContentEditable?: boolean;
    getAttribute?: (name: string) => string | null;
  };
  const tag = (el.tagName ?? '').toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return true;
  }
  if (el.isContentEditable) return true;
  if (typeof el.getAttribute === 'function' && el.getAttribute('contenteditable') === 'true') {
    return true;
  }
  return false;
}

/**
 * Resolves global era shortcut keys:
 * - `0` or `Shift+0` -> index 0 ('all' / Full History)
 * - `Shift+1` .. `Shift+6` (by physical key code Digit1..Digit6) -> index 1..6
 */
export function resolveEraShortcutIndex(e: {
  key: string;
  code?: string;
  shiftKey: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
}): number | null {
  if (e.ctrlKey || e.metaKey || e.altKey) return null;
  if (e.key === '0' || (e.shiftKey && e.code === 'Digit0')) {
    return 0;
  }
  if (e.shiftKey && e.code && /^Digit[1-6]$/.test(e.code)) {
    return Number(e.code.slice(5));
  }
  return null;
}
