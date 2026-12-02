import type {
  ChapterData,
  EastAsiaStop,
  HistoryModuleConfig,
  HistoryModuleId,
  ThemeId,
  TimelineEvent,
  UserProgressState,
} from '../types/history.ts';
import { THEME_META, getRegionLabel } from './timelineMath.ts';
import { PEOPLE } from '../data/people.ts';
import { getModuleConfig } from '../data/modules.ts';

export type GlobalSearchResult =
  | {
      kind: 'note';
      id: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'chapter';
      id: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'milestone';
      id: string;
      eventId: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'theme';
      id: string;
      themeId: ThemeId;
      title: string;
      subtitle: string;
      snippet: string;
    };

export type MultiModuleSearchResult =
  | {
      kind: 'note';
      id: string;
      moduleId: HistoryModuleId;
      moduleLabel: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'chapter';
      id: string;
      moduleId: HistoryModuleId;
      moduleLabel: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'milestone';
      id: string;
      moduleId: HistoryModuleId;
      moduleLabel: string;
      eventId: string;
      chapterNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'theme';
      id: string;
      moduleId: HistoryModuleId;
      moduleLabel: string;
      themeId: ThemeId;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'east-asia';
      id: string;
      moduleId: 'church';
      moduleLabel: string;
      stopId: string;
      stopNumber: number;
      title: string;
      subtitle: string;
      snippet: string;
    }
  | {
      kind: 'person';
      id: string;
      moduleId: HistoryModuleId;
      moduleLabel: string;
      personId: string;
      title: string;
      subtitle: string;
      snippet: string;
    };

export function runGlobalSearch(
  rawQuery: string,
  chapters: ReadonlyArray<ChapterData>,
  events: ReadonlyArray<TimelineEvent>,
  notes: Record<number, string>
): GlobalSearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results: GlobalSearchResult[] = [];

  // 1. Margin Notes (highest personal relevance)
  for (const [chKey, noteText] of Object.entries(notes)) {
    const chNum = Number(chKey);
    if (!noteText || !noteText.trim()) continue;
    const ch = chapters.find((c) => c.number === chNum);
    if (!ch) continue;
    const haystack = `${noteText} ${ch.title} chapter ${chNum} ch.${chNum}`.toLowerCase();
    if (haystack.includes(query)) {
      results.push({
        kind: 'note',
        id: `note-${chNum}`,
        chapterNumber: chNum,
        title: `Margin Note · Ch. ${chNum}: ${ch.title}`,
        subtitle: ch.dateLabel,
        snippet: noteText.trim(),
      });
    }
  }

  // 2. Themes
  for (const theme of THEME_META) {
    if (theme.label.toLowerCase().includes(query) || theme.id.includes(query)) {
      const count = events.filter((e) => e.themes.includes(theme.id)).length;
      results.push({
        kind: 'theme',
        id: `theme-${theme.id}`,
        themeId: theme.id,
        title: theme.label,
        subtitle: `Theme Filter · ${count} milestones`,
        snippet: `Filter the parallel timeline to ${theme.label}.`,
      });
    }
  }

  // 3. Chapters (all 40)
  for (const ch of chapters) {
    const chPadded = String(ch.number).padStart(2, '0');
    const haystack = [
      ch.title,
      ch.dateLabel,
      ch.summary,
      ch.pullQuote.text,
      `chapter ${ch.number}`,
      `ch.${ch.number}`,
      `ch. ${ch.number}`,
      `ch.${chPadded}`,
      getRegionLabel(ch.primaryRegion),
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(query)) {
      results.push({
        kind: 'chapter',
        id: `chapter-${ch.number}`,
        chapterNumber: ch.number,
        title: `Ch. ${ch.number}: ${ch.title}`,
        subtitle: `${ch.dateLabel} · ${getRegionLabel(ch.primaryRegion)} · Illustrated`,
        snippet: ch.summary,
      });
    }
  }

  // 4. Timeline Milestones (all 40)
  for (const ev of events) {
    const haystack = [
      ev.title,
      ev.shortLabel,
      ev.dateLabel,
      ev.summary,
      ev.gombrichHook,
      ev.simultaneousNote,
      getRegionLabel(ev.region),
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(query)) {
      results.push({
        kind: 'milestone',
        id: `milestone-${ev.id}`,
        eventId: ev.id,
        chapterNumber: ev.chapterNumber,
        title: ev.title,
        subtitle: `Timeline · ${ev.dateLabel} · ${getRegionLabel(ev.region)} · Ch. ${ev.chapterNumber}`,
        snippet: ev.summary,
      });
    }
  }

  return results.slice(0, 24);
}

export function runMultiModuleSearch(
  rawQuery: string,
  modules: ReadonlyArray<HistoryModuleConfig>,
  progressByModule: Record<HistoryModuleId, UserProgressState>,
  eastAsiaStops: ReadonlyArray<EastAsiaStop>,
  activeModuleId: HistoryModuleId = 'little-history'
): MultiModuleSearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const noteResults: MultiModuleSearchResult[] = [];
  const eastAsiaResults: MultiModuleSearchResult[] = [];
  const themeResults: MultiModuleSearchResult[] = [];
  const personResults: Array<{ score: number; item: MultiModuleSearchResult }> = [];
  const chapterResults: Array<{ score: number; item: MultiModuleSearchResult }> = [];
  const milestoneResults: Array<{ score: number; item: MultiModuleSearchResult }> = [];

  // Order modules so active module results appear first on equal relevance
  const orderedModules = [...modules].sort((a, b) =>
    a.id === activeModuleId ? -1 : b.id === activeModuleId ? 1 : 0
  );

  // 1. Margin notes across all modules
  for (const mod of orderedModules) {
    const notes = progressByModule[mod.id]?.notes ?? {};
    for (const [chKey, noteText] of Object.entries(notes)) {
      const chNum = Number(chKey);
      if (!noteText || !noteText.trim()) continue;
      const ch = mod.chapters.find((c) => c.number === chNum);
      if (!ch) continue;
      const haystack = `${noteText} ${ch.title} ${mod.label} chapter ${chNum} ch.${chNum}`.toLowerCase();
      if (haystack.includes(query)) {
        noteResults.push({
          kind: 'note',
          id: `note-${mod.id}-${chNum}`,
          moduleId: mod.id,
          moduleLabel: mod.shortLabel,
          chapterNumber: chNum,
          title: `Margin Note · Ch. ${chNum}: ${ch.title}`,
          subtitle: `${mod.label} · ${ch.dateLabel}`,
          snippet: noteText.trim(),
        });
      }
    }
  }

  // 2. Cross-cutting East Asia Church stops
  for (const stop of eastAsiaStops) {
    const haystack = [
      stop.title,
      stop.dateLabel,
      stop.summary,
      stop.significance,
      stop.chinaParallel,
      stop.koreaParallel,
      stop.cityName,
      'church in east asia',
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(query)) {
      eastAsiaResults.push({
        kind: 'east-asia',
        id: `east-asia-${stop.id}`,
        moduleId: 'church',
        moduleLabel: 'Church · East Asia',
        stopId: stop.id,
        stopNumber: stop.number,
        title: `Stop ${stop.number}: ${stop.title}`,
        subtitle: `Church in East Asia Thread · ${stop.dateLabel} · ${stop.cityName}`,
        snippet: stop.summary,
      });
    }
  }

  // 3. Themes (apply to active module)
  const activeMod = modules.find((m) => m.id === activeModuleId) ?? modules[0];
  for (const theme of THEME_META) {
    if (theme.label.toLowerCase().includes(query) || theme.id.includes(query)) {
      const count = activeMod.timelineEvents.filter((e) =>
        e.themes.includes(theme.id)
      ).length;
      themeResults.push({
        kind: 'theme',
        id: `theme-${activeMod.id}-${theme.id}`,
        moduleId: activeMod.id,
        moduleLabel: activeMod.shortLabel,
        themeId: theme.id,
        title: theme.label,
        subtitle: `Theme Filter in ${activeMod.label} · ${count} milestones`,
        snippet: `Filter the ${activeMod.label} timeline to ${theme.label}.`,
      });
    }
  }

  // 4. People (names, aliases, roles)
  for (const p of PEOPLE) {
    const nameLower = p.name.toLowerCase();
    const aliasHit = p.aliases.some((a) => a.toLowerCase().includes(query));
    const roleHit = p.role.toLowerCase().includes(query);
    if (!nameLower.includes(query) && !aliasHit && !roleHit) continue;
    const firstChapter = p.appearances
      .filter((a) => a.kind === 'chapter')
      .sort((a, b) => a.chapterNumber - b.chapterNumber)[0];
    const homeModuleId = firstChapter?.moduleId ?? p.appearances[0]?.moduleId ?? activeModuleId;
    const homeConfig = getModuleConfig(homeModuleId);
    const score = nameLower.startsWith(query) ? 2 : nameLower.includes(query) ? 1 : 0;
    personResults.push({
      score,
      item: {
        kind: 'person',
        id: `person-${p.id}`,
        moduleId: homeModuleId,
        moduleLabel: homeConfig.shortLabel,
        personId: p.id,
        title: p.name,
        subtitle: `${p.role} · ${p.dates}`,
        snippet: p.summary,
      },
    });
  }
  personResults.sort((a, b) => b.score - a.score);

  // 5. Chapters across all modules
  for (const mod of orderedModules) {
    for (const ch of mod.chapters) {
      const chPadded = String(ch.number).padStart(2, '0');
      const regionLabel = getRegionLabel(ch.primaryRegion, mod.lanes);
      const titleLower = ch.title.toLowerCase();
      const haystack = [
        ch.title,
        ch.dateLabel,
        ch.summary,
        ch.pullQuote.text,
        mod.label,
        `chapter ${ch.number}`,
        `ch.${ch.number}`,
        `ch. ${ch.number}`,
        `ch.${chPadded}`,
        regionLabel,
      ]
        .join(' ')
        .toLowerCase();

      if (haystack.includes(query)) {
        const titleHit = titleLower.includes(query) ? 2 : 0;
        const activeBoost = mod.id === activeModuleId ? 1 : 0;
        chapterResults.push({
          score: titleHit + activeBoost,
          item: {
            kind: 'chapter',
            id: `chapter-${mod.id}-${ch.number}`,
            moduleId: mod.id,
            moduleLabel: mod.shortLabel,
            chapterNumber: ch.number,
            title: `Ch. ${ch.number}: ${ch.title}`,
            subtitle: `${mod.label} · ${ch.dateLabel} · ${regionLabel} · Illustrated`,
            snippet: ch.summary,
          },
        });
      }
    }
  }

  // 6. Milestones across all modules
  for (const mod of orderedModules) {
    for (const ev of mod.timelineEvents) {
      const regionLabel = getRegionLabel(ev.region, mod.lanes);
      const titleLower = ev.title.toLowerCase();
      const haystack = [
        ev.title,
        ev.shortLabel,
        ev.dateLabel,
        ev.summary,
        ev.gombrichHook,
        ev.simultaneousNote,
        mod.label,
        regionLabel,
      ]
        .join(' ')
        .toLowerCase();

      if (haystack.includes(query)) {
        const titleHit = titleLower.includes(query) ? 2 : 0;
        const activeBoost = mod.id === activeModuleId ? 1 : 0;
        milestoneResults.push({
          score: titleHit + activeBoost,
          item: {
            kind: 'milestone',
            id: `milestone-${mod.id}-${ev.id}`,
            moduleId: mod.id,
            moduleLabel: mod.shortLabel,
            eventId: ev.id,
            chapterNumber: ev.chapterNumber,
            title: ev.title,
            subtitle: `${mod.label} Timeline · ${ev.dateLabel} · ${regionLabel} · Ch. ${ev.chapterNumber}`,
            snippet: ev.summary,
          },
        });
      }
    }
  }

  chapterResults.sort((a, b) => b.score - a.score);
  milestoneResults.sort((a, b) => b.score - a.score);

  return [
    ...noteResults,
    ...eastAsiaResults,
    ...themeResults,
    ...personResults.slice(0, 6).map((r) => r.item),
    ...chapterResults.map((r) => r.item),
    ...milestoneResults.map((r) => r.item),
  ].slice(0, 30);
}
