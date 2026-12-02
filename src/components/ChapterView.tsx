import { useEffect, useMemo, useState } from 'react';
import type {
  ChapterData,
  CrossModuleLink,
  EraPresetId,
  HistoryModuleConfig,
  ThreadCategoryId,
} from '../types/history.ts';
import {
  THEME_META,
  getChaptersForEra,
  getEraPreset,
  getRegionLabel,
} from '../utils/timelineMath.ts';
import { isEditableTarget } from '../utils/keyboard.ts';
import { buildChapterShareUrl, copyTextToClipboard } from '../utils/chapterLink.ts';
import { peopleFirstAppearingIn } from '../data/people.ts';
import { PeopleRichProse } from '../utils/personText.tsx';
import { ChapterDiagramStage } from './diagrams/ChapterDiagramStage.tsx';
import { PersonPortrait } from './PersonPortrait.tsx';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  GitFork,
  HelpCircle,
  List,
  Maximize2,
  Minimize2,
  PenLine,
  Share2,
  Users,
  X,
} from 'lucide-react';

interface ChapterViewProps {
  moduleConfig: HistoryModuleConfig;
  chapter: ChapterData;
  activeEra: EraPresetId;
  onResetEra: () => void;
  exploredChapters: number[];
  inspectedNodeIds: string[];
  noteText: string;
  onSelectChapter: (chapterNumber: number) => void;
  onToggleExplored: (chapterNumber: number) => void;
  onInspectDiagramNode: (chapterNumber: number, nodeId: string) => void;
  onUpdateNote: (chapterNumber: number, text: string) => void;
  onJumpToThread: (threadId: ThreadCategoryId) => void;
  onJumpCrossModule: (link: CrossModuleLink) => void;
  onOpenPerson: (personId: string) => void;
  focusedReading: boolean;
  onToggleFocusedReading: () => void;
  keyboardEnabled: boolean;
}

export function ChapterView({
  moduleConfig,
  chapter,
  activeEra,
  onResetEra,
  exploredChapters,
  inspectedNodeIds,
  noteText,
  onSelectChapter,
  onToggleExplored,
  onInspectDiagramNode,
  onUpdateNote,
  onJumpToThread,
  onJumpCrossModule,
  onOpenPerson,
  focusedReading,
  onToggleFocusedReading,
  keyboardEnabled,
}: ChapterViewProps) {
  const { chapters: allChapters, eraPresets, lanes, threads } = moduleConfig;
  const totalChapters = allChapters.length;

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    chapter.diagramNodes[0]?.id ?? ''
  );
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setLinkCopied(false);
  }, [moduleConfig.id, chapter.number]);

  useEffect(() => {
    if (!linkCopied) return;
    const timer = window.setTimeout(() => setLinkCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [linkCopied]);

  const handleShareChapter = async () => {
    if (typeof window === 'undefined') return;
    const shareUrl = buildChapterShareUrl(
      window.location.href,
      moduleConfig.id,
      chapter.number
    );
    const copied = await copyTextToClipboard(shareUrl);
    if (copied) {
      setLinkCopied(true);
    }
  };

  const visibleChapters = useMemo(
    () => getChaptersForEra(allChapters, activeEra),
    [allChapters, activeEra]
  );

  const activeEraPreset = useMemo(
    () => eraPresets.find((e) => e.id === activeEra) ?? eraPresets[0],
    [eraPresets, activeEra]
  );

  const chapterEraPreset = useMemo(
    () => getEraPreset(chapter.era, eraPresets),
    [chapter.era, eraPresets]
  );

  const currentChapterIndex = useMemo(
    () => visibleChapters.findIndex((c) => c.number === chapter.number),
    [visibleChapters, chapter.number]
  );

  const prevChapter =
    currentChapterIndex > 0
      ? visibleChapters[currentChapterIndex - 1]
      : chapter.number > 1
      ? allChapters[chapter.number - 2]
      : undefined;

  const nextChapter =
    currentChapterIndex >= 0 && currentChapterIndex < visibleChapters.length - 1
      ? visibleChapters[currentChapterIndex + 1]
      : currentChapterIndex === -1 && chapter.number < totalChapters
      ? allChapters[chapter.number]
      : undefined;

  // Auto-select first diagram node AND count it as inspected immediately on chapter open
  useEffect(() => {
    const firstId = chapter.diagramNodes[0]?.id ?? '';
    setSelectedNodeId(firstId);
    if (firstId) {
      onInspectDiagramNode(chapter.number, firstId);
    }
  }, [moduleConfig.id, chapter.number, chapter.diagramNodes, onInspectDiagramNode]);

  const isExplored = exploredChapters.includes(chapter.number);
  const regionLabel = getRegionLabel(chapter.primaryRegion, lanes);

  const newPeople = useMemo(
    () => peopleFirstAppearingIn(moduleConfig.id, chapter.number),
    [moduleConfig.id, chapter.number]
  );

  const newHereCard =
    newPeople.length > 0 ? (
      <div
        className="rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5"
        data-testid="new-here-card"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold">
          <Users className="w-4 h-4" aria-hidden="true" />
          <span>
            New here — {newPeople.length} {newPeople.length === 1 ? 'person' : 'people'}
          </span>
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mt-1.5">
          First introduced in this chapter. Tap a name for the short version.
        </p>
        <div
          className={`mt-3.5 flex flex-nowrap gap-3 overflow-x-auto archival-scroll pb-2 sm:pb-0 sm:overflow-visible sm:grid ${
            focusedReading ? 'sm:grid-cols-4 md:grid-cols-5' : 'sm:grid-cols-3'
          }`}
        >
          {newPeople.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenPerson(p.id)}
              className="group w-[124px] shrink-0 sm:w-auto sm:shrink flex flex-col text-left p-2 rounded-[2px] bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
            >
              <PersonPortrait name={p.name} image={p.image} size="sm" />
              <span className="mt-2 block font-editorial text-[13px] font-semibold text-[var(--color-text)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                {p.name}
              </span>
              <span className="mt-0.5 block text-[11px] text-[var(--color-text-muted)] tabular-dates leading-tight">
                {p.dates}
              </span>
            </button>
          ))}
        </div>
      </div>
    ) : null;

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    onInspectDiagramNode(chapter.number, nodeId);
  };

  // Keyboard stepping for Chapters view: ←/→ chapters, ↑/↓ diagram nodes, M toggle explored
  useEffect(() => {
    if (!keyboardEnabled || mobileIndexOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === 'ArrowRight' && nextChapter) {
        e.preventDefault();
        onSelectChapter(nextChapter.number);
        return;
      }
      if (e.key === 'ArrowLeft' && prevChapter) {
        e.preventDefault();
        onSelectChapter(prevChapter.number);
        return;
      }
      if (
        (e.key === 'ArrowDown' || e.key === 'ArrowUp') &&
        chapter.diagramNodes.length > 0
      ) {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const idx = chapter.diagramNodes.findIndex((n) => n.id === selectedNodeId);
        const safeIdx = idx === -1 ? 0 : idx;
        const nextNode =
          chapter.diagramNodes[
            (safeIdx + dir + chapter.diagramNodes.length) %
              chapter.diagramNodes.length
          ];
        if (nextNode) {
          setSelectedNodeId(nextNode.id);
          onInspectDiagramNode(chapter.number, nextNode.id);
        }
        return;
      }
      if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggleExplored(chapter.number);
        return;
      }
      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        onToggleFocusedReading();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    keyboardEnabled,
    mobileIndexOpen,
    nextChapter,
    prevChapter,
    onSelectChapter,
    chapter.diagramNodes,
    chapter.number,
    selectedNodeId,
    onInspectDiagramNode,
    onToggleExplored,
    onToggleFocusedReading,
  ]);

  const renderTocItems = () => (
    <>
      {activeEra !== 'all' && (
        <div className="px-3.5 py-2 border-b border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex items-center justify-between gap-2 text-[11px]">
          <span className="text-[var(--color-text)] font-medium">
            {visibleChapters.length} in {activeEraPreset.label}
          </span>
          <button
            type="button"
            onClick={onResetEra}
            className="text-[var(--color-accent)] hover:underline whitespace-nowrap shrink-0 font-medium cursor-pointer"
          >
            Show All {totalChapters}
          </button>
        </div>
      )}
      <div className="flex-1 overflow-y-auto archival-scroll divide-y divide-[var(--color-border-subtle)]">
        {visibleChapters.map((item) => {
          const active = item.number === chapter.number;
          const done = exploredChapters.includes(item.number);
          const itemEraAccent = getEraPreset(item.era, eraPresets).accent;
          return (
            <button
              key={item.number}
              type="button"
              onClick={() => {
                onSelectChapter(item.number);
                setMobileIndexOpen(false);
              }}
              aria-current={active ? 'true' : undefined}
              className={`w-full text-left px-3.5 py-2.5 transition-colors flex items-start gap-2.5 cursor-pointer ${
                active
                  ? 'bg-[var(--color-selected-bg)] text-[var(--color-selected-text)]'
                  : 'text-[var(--color-text)] hover:bg-[var(--color-surface-elevated)]'
              }`}
            >
              <span
                className={`tabular-dates text-[11px] pt-0.5 shrink-0 font-semibold ${
                  active ? 'text-[var(--color-ochre-highlight)]' : 'text-[var(--color-text-subtle)]'
                }`}
              >
                {String(item.number).padStart(2, '0')}
              </span>
              <span className="flex-1 min-w-0">
                {/* Full wrapped chapter title — NEVER truncated */}
                <span className="block text-xs font-medium leading-snug break-words">
                  {item.title}
                </span>
                <span
                  className={`mt-1 flex flex-wrap items-center gap-x-1.5 text-[10.5px] tabular-dates ${
                    active ? 'text-[var(--color-selected-muted)]' : 'text-[var(--color-text-subtle)]'
                  }`}
                >
                  <span>{item.dateLabel}</span>
                  <span>·</span>
                  <span
                    className="font-medium"
                    style={{
                      color: active ? 'var(--color-ochre-highlight)' : itemEraAccent,
                    }}
                  >
                    Illustrated
                  </span>
                </span>
              </span>
              {done && (
                <Check
                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                    active ? 'text-[var(--color-ochre-highlight)]' : 'text-[var(--color-forest)]'
                  }`}
                  aria-label="Chapter explored"
                />
              )}
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div
      className={
        focusedReading
          ? 'w-full min-h-screen bg-[var(--color-bg)]'
          : 'max-w-[1400px] mx-auto px-4 sm:px-6 py-6 sm:py-8'
      }
    >
      {/* Minimal Distraction-Free Top Bar in Focused Reading Mode */}
      {focusedReading && (
        <div
          role="region"
          aria-label="Focused Reading Mode controls"
          className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-sm"
        >
          <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-10 lg:px-14 h-12 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: chapterEraPreset.accent }}
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-[var(--color-text-muted)] truncate tabular-dates">
                {moduleConfig.label} · Ch. {String(chapter.number).padStart(2, '0')} of {totalChapters}
              </span>
              <div className="hidden sm:inline-flex items-center gap-1 ml-1">
                <button
                  type="button"
                  disabled={!prevChapter}
                  onClick={() => prevChapter && onSelectChapter(prevChapter.number)}
                  aria-label="Previous chapter"
                  title="Previous chapter (←)"
                  className="p-1 rounded border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-border-strong)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!nextChapter}
                  onClick={() => nextChapter && onSelectChapter(nextChapter.number)}
                  aria-label="Next chapter"
                  title="Next chapter (→)"
                  className="p-1 rounded border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-border-strong)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleShareChapter}
                aria-label={
                  linkCopied
                    ? 'Chapter link copied to clipboard'
                    : `Share direct link to Chapter ${chapter.number}`
                }
                title="Copy direct link to this chapter"
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  linkCopied
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                    : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                }`}
              >
                {linkCopied ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{linkCopied ? 'Copied' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleExplored(chapter.number)}
                aria-pressed={isExplored}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isExplored
                    ? 'bg-[var(--color-forest)] text-[var(--color-inverted-text)] border-[var(--color-forest)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border-strong)] hover:border-[var(--color-border-ink)]'
                }`}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {isExplored ? 'Explored' : 'Mark Explored'}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleFocusedReading}
                aria-pressed={true}
                title="Exit Focused Reading Mode (Esc or F)"
                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--color-border-ink)] bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exit Focused Reading</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Chapter Index Overlay Trigger (hidden in Focused Reading Mode) */}
      {!focusedReading && (
        <div className="lg:hidden mb-4">
          <button
            type="button"
            onClick={() => setMobileIndexOpen(true)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--color-border-ink)] bg-[var(--color-surface)] text-sm font-medium text-[var(--color-text)] flex items-center justify-between gap-2 cursor-pointer"
          >
            <span className="flex items-center gap-2 text-left">
              <List className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {activeEra === 'all'
                  ? `Contents (${totalChapters} Chapters) · Ch. ${chapter.number}`
                  : `${visibleChapters.length} ${activeEraPreset.label} Chapters · Ch. ${chapter.number}`}
              </span>
            </span>
            <span className="text-xs text-[var(--color-accent)] font-semibold shrink-0">
              Browse
            </span>
          </button>
        </div>
      )}

      {/* Mobile Overlay Drawer for Contents List (390px friendly) */}
      {!focusedReading && mobileIndexOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[var(--color-backdrop)] backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Chapters table of contents"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileIndexOpen(false);
          }}
        >
          <div className="w-full max-w-sm bg-[var(--color-surface)] border-r border-[var(--color-border-ink)] h-full flex flex-col">
            <div className="px-4 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-bg)] flex items-center justify-between">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[var(--color-accent)] font-semibold">
                  {moduleConfig.label} · Contents
                </p>
                <p className="text-xs text-[var(--color-text-muted)] tabular-dates">
                  {exploredChapters.length}/{totalChapters} explored · All Illustrated
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileIndexOpen(false)}
                aria-label="Close chapters contents"
                className="p-1.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderTocItems()}
          </div>
        </div>
      )}

      <div
        className={
          focusedReading
            ? 'w-full max-w-[1160px] mx-auto px-5 sm:px-10 lg:px-14 py-8 sm:py-12'
            : 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start'
        }
      >
        {/* Desktop Left Sidebar: Full Table of Contents (hidden in Focused Reading Mode) */}
        {!focusedReading && (
          <aside
            aria-label="Chapters index"
            className="hidden lg:flex lg:flex-col lg:col-span-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] lg:sticky lg:top-20 max-h-[82vh] overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg)] flex items-center justify-between shrink-0">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-subtle)] font-semibold">
                {moduleConfig.label}
              </span>
              <span className="tabular-dates text-[11px] text-[var(--color-text-muted)]">
                {exploredChapters.length}/{totalChapters} explored
              </span>
            </div>
            {renderTocItems()}
          </aside>
        )}

        {/* Right Main Editorial Reading & Interactive Diagram Canvas */}
        <article
          className={
            focusedReading
              ? 'w-full space-y-9 min-w-0'
              : 'lg:col-span-9 space-y-7 min-w-0'
          }
        >
          {/* Chapter Masthead */}
          <header className="pb-5 border-b border-[var(--color-border)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold tabular-dates">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: chapterEraPreset.accent }}
                  aria-hidden="true"
                />
                <span style={{ color: chapterEraPreset.accent }}>
                  Chapter {String(chapter.number).padStart(2, '0')} of {totalChapters} ·{' '}
                  {chapter.dateLabel} · {regionLabel}
                </span>
              </div>

              {!focusedReading && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShareChapter}
                    aria-label={
                      linkCopied
                        ? 'Chapter link copied to clipboard'
                        : `Share direct link to Chapter ${chapter.number}`
                    }
                    title="Copy direct link to this chapter"
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      linkCopied
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                        : 'border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    {linkCopied ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{linkCopied ? 'Copied' : 'Share'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleFocusedReading}
                    aria-pressed={false}
                    title="Expand reading area and hide navigation chrome (Shortcut: F)"
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Focused Reading
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleExplored(chapter.number)}
                    aria-pressed={isExplored}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isExplored
                        ? 'bg-[var(--color-forest)] text-[var(--color-inverted-text)] border-[var(--color-forest)]'
                        : 'bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border-ink)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    {isExplored ? 'Chapter Explored' : 'Mark Explored'}
                  </button>
                </div>
              )}
            </div>

            <h1
              className={`font-editorial font-semibold text-[var(--color-text)] mt-2.5 tracking-tight leading-tight ${
                focusedReading ? 'text-3xl sm:text-5xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              {chapter.title}
            </h1>
            <p
              className={`mt-3 text-[var(--color-text-muted)] leading-relaxed ${
                focusedReading ? 'text-lg max-w-none' : 'text-base max-w-3xl'
              }`}
            >
              {chapter.summary}
            </p>
            {!focusedReading && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span
                  className="px-2.5 py-0.5 rounded text-[11px] font-medium border"
                  style={{
                    backgroundColor: chapterEraPreset.softBg,
                    borderColor: chapterEraPreset.accent,
                    color: chapterEraPreset.accent,
                  }}
                >
                  {chapterEraPreset.label} ({chapterEraPreset.dateRange})
                </span>
                {chapter.themes.map((tId) => {
                  const meta = THEME_META.find((t) => t.id === tId);
                  if (!meta) return null;
                  return (
                    <span
                      key={tId}
                      className="px-2 py-0.5 rounded text-[11px] bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                    >
                      <span style={{ color: meta.accent }} className="mr-1" aria-hidden="true">
                        {meta.symbol}
                      </span>
                      {meta.label}
                    </span>
                  );
                })}
              </div>
            )}
          </header>

          {/* Interactive Chapter Visual Explainer (above text in normal mode) */}
          {!focusedReading && (
            <ChapterDiagramStage
              chapter={chapter}
              selectedNodeId={selectedNodeId}
              inspectedIds={inspectedNodeIds}
              onSelectNode={handleSelectNode}
              noteLabel={moduleConfig.diagramNoteLabel}
            />
          )}

          {/* Editorial Narrative (Full-Width in Focused Reading Mode; Asymmetric 7/5 Grid in Normal Mode) */}
          <div
            className={
              focusedReading
                ? 'w-full space-y-8'
                : 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start'
            }
          >
            {/* Primary Reading Prose & Authentic Pull Quote */}
            <div className={focusedReading ? 'w-full space-y-8' : 'lg:col-span-7 space-y-6'}>
              {chapter.narrativeBlocks.map((block, idx) => (
                <section key={block.heading}>
                  <h2
                    className={`font-editorial font-semibold text-[var(--color-text)] ${
                      focusedReading ? 'text-2xl' : 'text-xl'
                    }`}
                  >
                    {block.heading}
                  </h2>
                  <p
                    className={`mt-2.5 text-[var(--color-text)] ${
                      focusedReading
                        ? 'text-[17px] sm:text-[18px] leading-[1.88]'
                        : 'text-[15.5px] leading-[1.78]'
                    } ${
                      idx === 0
                        ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:leading-[0.9] first-letter:text-[var(--color-accent)]'
                        : ''
                    }`}
                  >
                    <PeopleRichProse
                      text={block.body}
                      moduleId={moduleConfig.id}
                      chapterNumber={chapter.number}
                      onOpenPerson={onOpenPerson}
                    />
                  </p>
                </section>
              ))}

              {/* Authentic Pull Quote */}
              <figure
                className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] ${
                  focusedReading ? 'my-9 py-7 px-7 sm:px-9' : 'my-7 py-6 px-5'
                }`}
              >
                <blockquote className="font-editorial italic text-xl sm:text-2xl leading-snug text-[var(--color-text)]">
                  “{chapter.pullQuote.text}”
                </blockquote>
                <figcaption className="mt-3 text-xs text-[var(--color-text-muted)] uppercase tracking-[0.12em]">
                  — {chapter.pullQuote.attribution ?? moduleConfig.defaultQuoteAttribution} ·{' '}
                  {chapter.pullQuote.context}
                </figcaption>
              </figure>

              {/* New here card in Focused Reading Mode (margin column is hidden there) */}
              {focusedReading && newHereCard}
            </div>

            {/* Right Margin Column: Key Questions, Connected Threads & Notes (hidden in Focused Reading Mode) */}
            {!focusedReading && (
            <div className="lg:col-span-5 space-y-5">
              {/* People first introduced in this chapter */}
              {newHereCard}

              {/* Key Questions Callout */}
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                  <span>“How Did That Happen?” — Key Questions</span>
                </div>
                <div className="mt-3 divide-y divide-[var(--color-border)]">
                  {chapter.keyQuestions.map((kq) => (
                    <div key={kq.question} className="py-3 first:pt-1 last:pb-0">
                      <h3 className="font-editorial text-sm font-semibold text-[var(--color-text)]">
                        {kq.question}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--color-text-muted)]">
                        <PeopleRichProse
                          text={kq.answer}
                          moduleId={moduleConfig.id}
                          chapterNumber={chapter.number}
                          onOpenPerson={onOpenPerson}
                        />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Threads Jump Links */}
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-slate)] font-semibold">
                  <GitFork className="w-4 h-4" aria-hidden="true" />
                  <span>Connected Breakthrough Threads</span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1.5">
                  Trace how this chapter’s ideas ripple forward and backward across history:
                </p>
                <div className="mt-3 flex flex-col divide-y divide-[var(--color-border-subtle)] border-t border-[var(--color-border-subtle)]">
                  {chapter.connectedThreads.map((tId) => {
                    const meta = threads.find((t) => t.id === tId);
                    if (!meta) return null;
                    return (
                      <button
                        key={tId}
                        type="button"
                        onClick={() => onJumpToThread(tId)}
                        className="py-2.5 text-left flex items-center justify-between gap-2 text-xs font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] cursor-pointer"
                      >
                        <span>{meta.label}</span>
                        <span className="text-[var(--color-text-muted)] shrink-0">Trace thread →</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cross-Module Connections (when chapter bridges Korea, China, and Church History) */}
              {chapter.crossModuleLinks && chapter.crossModuleLinks.length > 0 && (
                <div className="rounded-xl border border-[var(--color-accent)]/50 bg-[var(--color-accent-soft)]/50 p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-accent)] font-semibold">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Parallel History Across Modules</span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1.5">
                    Jump directly to connected chapters and threads in other history modules:
                  </p>
                  <div className="mt-3 space-y-2">
                    {chapter.crossModuleLinks.map((link) => (
                      <button
                        key={`${link.moduleId}-${link.chapterNumber ?? link.threadId ?? link.label}`}
                        type="button"
                        onClick={() => onJumpCrossModule(link)}
                        className="w-full text-left p-2.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--color-text)]">
                          <span>{link.label}</span>
                          <span className="text-[var(--color-accent)] shrink-0">Jump →</span>
                        </div>
                        {link.description && (
                          <p className="mt-1 text-[11px] text-[var(--color-text-muted)] leading-relaxed">
                            {link.description}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Browser-Persisted Personal Study Notes */}
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-5">
                <label
                  htmlFor={`chapter-note-${chapter.number}`}
                  className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-[var(--color-text)] font-semibold"
                >
                  <span className="flex items-center gap-1.5">
                    <PenLine className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    Margin Notes (Saved Locally)
                  </span>
                  <span
                    className={`text-[11px] font-medium normal-case tracking-normal ${
                      noteText.trim().length > 0 ? 'text-[var(--color-forest)]' : 'text-[var(--color-text-subtle)]'
                    }`}
                  >
                    {noteText.trim().length > 0 ? 'Saved' : 'Optional'}
                  </span>
                </label>
                <textarea
                  id={`chapter-note-${chapter.number}`}
                  rows={4}
                  value={noteText}
                  onChange={(e) => onUpdateNote(chapter.number, e.target.value)}
                  placeholder="Jot down a visual connection, parallel date, or question from this chapter..."
                  className="mt-2.5 w-full rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] p-2.5 text-xs sm:text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-accent)] resize-y"
                />
              </div>
            </div>
            )}
          </div>

          {/* Interactive Chapter Diagram tucked cleanly below prose in Focused Reading Mode */}
          {focusedReading && (
            <div className="pt-2">
              <ChapterDiagramStage
                chapter={chapter}
                selectedNodeId={selectedNodeId}
                inspectedIds={inspectedNodeIds}
                onSelectNode={handleSelectNode}
                noteLabel={moduleConfig.diagramNoteLabel}
              />
            </div>
          )}

          {/* Chapter Footer Navigation */}
          <footer className="pt-5 border-t border-[var(--color-border)] flex items-center justify-between gap-4">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.number)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--color-border-ink)] bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-[var(--color-inverted-bg)] hover:text-[var(--color-inverted-text)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous: Ch. {prevChapter.number}</span>
              </button>
            ) : (
              <span />
            )}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.number)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-[var(--color-inverted-bg)] bg-[var(--color-inverted-bg)] text-[var(--color-inverted-text)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)] transition-colors cursor-pointer"
              >
                <span>Next: Ch. {nextChapter.number}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="text-xs text-[var(--color-text-muted)] italic">
                {activeEra === 'all'
                  ? `End of ${moduleConfig.label} (${totalChapters} chapters)`
                  : `End of ${activeEraPreset.label}`}
              </span>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
}
