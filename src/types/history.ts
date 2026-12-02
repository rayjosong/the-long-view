export type HistoryModuleId =
  | 'little-history'
  | 'korea'
  | 'china'
  | 'church'
  | 'north-america';

export type RegionalLaneId =
  // Little History (Gombrich)
  | 'mediterranean-europe'
  | 'egypt-near-east'
  | 'south-east-asia'
  | 'americas-global'
  // Korea
  | 'peninsula-politics'
  | 'culture-ideas'
  | 'war-foreign-powers'
  | 'religion-society'
  // Church History
  | 'doctrine-councils'
  | 'empire-politics'
  | 'missions-expansion'
  | 'reform-renewal'
  // China
  | 'dynasties-politics'
  | 'thought-religion'
  | 'technology-trade'
  | 'war-foreign-contact'
  // North America
  | 'indigenous-peoples'
  | 'colonies-empires'
  | 'nations-politics'
  | 'war-migration-society';

export type RegionId = RegionalLaneId | 'cosmic';

export type ThemeId =
  | 'inventions-scripts'
  | 'empires-conquests'
  | 'religion-belief'
  | 'philosophy-ideas'
  | 'trade-migrations';

export type EraPresetId =
  | 'all'
  // Little History (Gombrich)
  | 'cosmic-prehistory'
  | 'ancient-rivers'
  | 'classical-world'
  | 'middle-ages'
  | 'discovery-reform'
  | 'revolutions-modern'
  // Korea
  | 'kr-ancient-three-kingdoms'
  | 'kr-silla-goryeo'
  | 'kr-joseon'
  | 'kr-empire-colonial'
  | 'kr-modern-korea'
  // Church History
  | 'ch-early-imperial'
  | 'ch-monastic-eastern'
  | 'ch-medieval-schism'
  | 'ch-reformation-missions'
  | 'ch-modern-global'
  // China
  | 'cn-ancient-classical'
  | 'cn-early-imperial'
  | 'cn-medieval-golden'
  | 'cn-late-imperial'
  | 'cn-modern-china'
  // North America
  | 'na-indigenous-americas'
  | 'na-colonial-atlantic'
  | 'na-revolutions-nations'
  | 'na-civil-war-confederation'
  | 'na-modern-continent';

export type ThreadCategoryId =
  // Little History (Gombrich)
  | 'writing-systems'
  | 'laws-governance'
  | 'roads-walls'
  | 'printing-books'
  | 'religion-reform'
  // Korea
  | 'kr-unification-division'
  | 'kr-writing-printing'
  | 'kr-buddhism-confucianism'
  | 'kr-resistance-independence'
  // Church History
  | 'ch-doctrine-decided'
  | 'ch-church-state'
  | 'ch-translation-mission'
  | 'ch-reform-split'
  | 'east-asia-church'
  // China
  | 'cn-dynasty-cycle'
  | 'cn-three-teachings'
  | 'cn-invention-trade'
  | 'cn-outside-world'
  // North America
  | 'na-indigenous-continuity'
  | 'na-expansion-borders'
  | 'na-slavery-freedom'
  | 'na-immigration-continent';

export type AppView = 'timeline' | 'chapters' | 'atlas' | 'threads';

export type TimelineOrientation = 'horizontal' | 'vertical';

export type TimelineScaleMode = 'chronological' | 'chapter-pace';

export type DiagramKind =
  | 'ch1-deep-time'
  | 'ch2-stone-to-bronze'
  | 'ch3-egypt-span-hieroglyphs'
  | 'ch4-mesopotamia-week'
  | 'ch5-palestine-crossroads'
  | 'ch6-phoenician-alphabet'
  | 'ch7-crete-mycenae-migrations'
  | 'ch8-persian-wars-chain'
  | 'ch9-sparta-vs-athens'
  | 'ch10-buddha-path'
  | 'ch11-chinese-script-sages'
  | 'ch12-alexander-march'
  | 'ch13-rome-carthage-punic'
  | 'ch14-shih-huang-ti-han'
  | 'ch15-roman-imperial-engine'
  | 'ch18-steppe-domino'
  | 'ch22-investiture-triangle'
  | 'ch24-barter-vs-coinage'
  | 'ch26-printing-renaissance'
  | 'ch27-new-world-voyages'
  | 'ch36-steam-factory'
  | 'structured-mechanism';

export interface DiagramNodeInfo {
  id: string;
  label: string;
  sublabel?: string;
  yearLabel?: string;
  explanation: string;
  gombrichDetail?: string;
  accent?: 'terracotta' | 'ochre' | 'slate' | 'forest' | 'ink';
}

export interface ChapterMechanismFlow {
  layout: 'chain' | 'comparison' | 'radial' | 'scale';
  caption: string;
  nodes: DiagramNodeInfo[];
  links?: Array<{ from: string; to: string; label?: string }>;
}

export interface CrossModuleLink {
  moduleId: HistoryModuleId;
  threadId?: ThreadCategoryId;
  chapterNumber?: number;
  label: string;
  description?: string;
}

export interface ChapterData {
  number: number;
  title: string;
  dateLabel: string;
  startYear: number;
  endYear: number;
  era: EraPresetId;
  primaryRegion: RegionId;
  themes: ThemeId[];
  summary: string;
  narrativeBlocks: Array<{
    heading: string;
    body: string;
  }>;
  pullQuote: {
    text: string;
    context: string;
    attribution?: string;
  };
  keyQuestions: Array<{
    question: string;
    answer: string;
  }>;
  diagramKind: DiagramKind;
  diagramTitle: string;
  diagramSubtitle: string;
  diagramNodes: DiagramNodeInfo[];
  mechanismFlow?: ChapterMechanismFlow;
  connectedThreads: ThreadCategoryId[];
  crossModuleLinks?: CrossModuleLink[];
  featuredInDepth?: boolean;
}

export interface TimelineEvent {
  id: string;
  chapterNumber: number;
  title: string;
  shortLabel: string;
  year: number;
  dateLabel: string;
  region: RegionId;
  themes: ThemeId[];
  era: EraPresetId;
  summary: string;
  gombrichHook: string;
  simultaneousNote: string;
}

export interface EraPreset {
  id: EraPresetId;
  label: string;
  dateRange: string;
  startYear: number;
  endYear: number;
  accent: string;
  softBg: string;
  description: string;
}

export interface LaneConfig {
  id: RegionalLaneId;
  label: string;
  shortLabel: string;
  accent: string;
  bgTint: string;
}

export interface ThreadMetaItem {
  id: ThreadCategoryId;
  label: string;
  color: string;
  description: string;
}

export interface AtlasCity {
  id: string;
  name: string;
  coords: [number, number]; // [longitude, latitude]
  labelOffset?: [number, number]; // SVG pixel offset [dx, dy] for leader-line callout
  useLeaderLine?: boolean;
  region: RegionalLaneId;
  chapterNumber: number;
  activeFrom: number;
  activeTo: number;
  summary: string;
}

export interface AtlasRoute {
  id: string;
  name: string;
  shortLabel: string;
  dateLabel: string;
  chapterNumber: number;
  activeFrom: number;
  activeTo: number;
  color: 'terracotta' | 'ochre' | 'slate' | 'forest';
  waypoints: Array<[number, number]>; // [longitude, latitude] pairs
  labelCoords: [number, number]; // [longitude, latitude] for route label
  summary: string;
  kind: 'migration' | 'campaign' | 'trade' | 'frontier' | 'voyage';
}

export interface AtlasTerritory {
  id: string;
  name: string;
  chapterNumber: number;
  activeFrom: number;
  activeTo: number;
  color: 'terracotta' | 'ochre' | 'slate' | 'forest';
  polygon: Array<[number, number]>; // [longitude, latitude] ring
  summary: string;
}

export interface AtlasEraStop {
  year: number;
  label: string;
  eraTitle: string;
  summary: string;
  highlightChapters: number[];
}

export interface ConceptNode {
  id: string;
  title: string;
  chapterNumber: number;
  yearLabel: string;
  thread: ThreadCategoryId;
  x: number;
  y: number;
  summary: string;
  breakthrough: string;
}

export interface ConceptEdge {
  id: string;
  from: string;
  to: string;
  thread: ThreadCategoryId;
  label: string;
}

export interface EastAsiaStop {
  id: string;
  number: number;
  title: string;
  year: number;
  dateLabel: string;
  summary: string;
  significance: string;
  churchChapter: number;
  chinaChapter: number;
  chinaParallel: string;
  koreaChapter: number;
  koreaParallel: string;
  cityName: string;
  coords: [number, number];
}

export interface HistoryModuleConfig {
  id: HistoryModuleId;
  label: string;
  shortLabel: string;
  subtitle: string;
  spineCredit: string;
  defaultQuoteAttribution: string;
  diagramNoteLabel: string;
  timelineHeading: string;
  timelineSubheading: string;
  atlasHeading: string;
  atlasSubheading: string;
  threadsHeading: string;
  threadsSubheading: string;
  chapters: ReadonlyArray<ChapterData>;
  timelineEvents: ReadonlyArray<TimelineEvent>;
  eraPresets: ReadonlyArray<EraPreset>;
  lanes: ReadonlyArray<LaneConfig>;
  timeAnchors: ReadonlyArray<{ year: number; pos: number }>;
  ticks: ReadonlyArray<{ year: number; label: string }>;
  atlasStops: ReadonlyArray<AtlasEraStop>;
  atlasCities: ReadonlyArray<AtlasCity>;
  atlasRoutes: ReadonlyArray<AtlasRoute>;
  atlasTerritories: ReadonlyArray<AtlasTerritory>;
  atlasFocusButton: {
    label: string;
    coords: [number, number];
    zoom: number;
  };
  atlasDefaultView: {
    coords?: [number, number];
    zoom: number;
  };
  threads: ReadonlyArray<ThreadMetaItem>;
  conceptNodes: ReadonlyArray<ConceptNode>;
  conceptEdges: ReadonlyArray<ConceptEdge>;
  defaultEventId: string;
  defaultAtlasStopIndex: number;
  defaultConceptNodeId: string;
}

export interface UserProgressState {
  exploredChapters: number[];
  exploredTimestamps: Record<number, number>;
  inspectedDiagrams: Record<number, string[]>;
  notes: Record<number, string>;
  lastVisitedChapter: number;
  recentChapters: number[];
  weeklyGoal: number;
}

export interface UserViewState {
  activeView: AppView;
  activeEra: EraPresetId;
  activeThemes: ThemeId[];
  activeRegions: RegionalLaneId[];
  timelineOrientation: TimelineOrientation;
  timelineScale: TimelineScaleMode;
  timelineZoom: number;
  selectedEventId: string;
  activeChapterNumber: number;
  focusedThread: ThreadCategoryId | 'all';
  atlasStopIndex: number;
}
