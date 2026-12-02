import type {
  ChapterData,
  EraPreset,
  HistoryModuleConfig,
  HistoryModuleId,
  LaneConfig,
  ThreadMetaItem,
} from '../types/history.ts';
import { ALL_CHAPTERS } from './chapters.ts';
import { KOREA_CHAPTERS } from './koreaChapters.ts';
import { CHURCH_CHAPTERS } from './churchChapters.ts';
import { CHINA_CHAPTERS } from './chinaChapters.ts';
import { NORTH_AMERICA_CHAPTERS } from './northAmericaChapters.ts';
import {
  TIMELINE_EVENTS,
  KOREA_TIMELINE_EVENTS,
  CHURCH_TIMELINE_EVENTS,
  CHINA_TIMELINE_EVENTS,
  NORTH_AMERICA_TIMELINE_EVENTS,
} from './timelineEvents.ts';
import {
  ATLAS_ERA_STOPS,
  ATLAS_CITIES,
  ATLAS_ROUTES,
  ATLAS_TERRITORIES,
  KOREA_ATLAS_STOPS,
  KOREA_ATLAS_CITIES,
  KOREA_ATLAS_ROUTES,
  KOREA_ATLAS_TERRITORIES,
  CHURCH_ATLAS_STOPS,
  CHURCH_ATLAS_CITIES,
  CHURCH_ATLAS_ROUTES,
  CHURCH_ATLAS_TERRITORIES,
  CHINA_ATLAS_STOPS,
  CHINA_ATLAS_CITIES,
  CHINA_ATLAS_ROUTES,
  CHINA_ATLAS_TERRITORIES,
  NORTH_AMERICA_ATLAS_STOPS,
  NORTH_AMERICA_ATLAS_CITIES,
  NORTH_AMERICA_ATLAS_ROUTES,
  NORTH_AMERICA_ATLAS_TERRITORIES,
} from './atlasData.ts';
import {
  CONCEPT_NODES,
  CONCEPT_EDGES,
  KOREA_CONCEPT_NODES,
  KOREA_CONCEPT_EDGES,
  CHURCH_CONCEPT_NODES,
  CHURCH_CONCEPT_EDGES,
  CHINA_CONCEPT_NODES,
  CHINA_CONCEPT_EDGES,
  NORTH_AMERICA_CONCEPT_NODES,
  NORTH_AMERICA_CONCEPT_EDGES,
} from './conceptGraphData.ts';
import {
  ERA_PRESETS,
  REGION_LANES,
  TIME_ANCHORS,
  TIMELINE_TICKS,
} from '../utils/timelineMath.ts';
import { THREAD_META } from '../utils/graphFilter.ts';

// ── Korea Module Metadata ────────────────────────────────────────────────────

const KOREA_ERA_PRESETS: ReadonlyArray<EraPreset> = [
  {
    id: 'all',
    label: 'Full Korean History',
    dateRange: '2333 BCE (trad.) – 1987 CE',
    startYear: -2333,
    endYear: 1990,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'From Gojoseon and the Three Kingdoms through Goryeo, Joseon, colonial resistance, and democratization.',
  },
  {
    id: 'kr-ancient-three-kingdoms',
    label: 'Ancient & Three Kingdoms',
    dateRange: '2333 BCE (trad.) – 668 CE',
    startYear: -2333,
    endYear: 668,
    accent: 'var(--color-ochre)',
    softBg: 'var(--color-ochre-soft)',
    description:
      'Gojoseon, Han commanderies, and the rival states of Goguryeo, Baekje, Silla, and Gaya.',
  },
  {
    id: 'kr-silla-goryeo',
    label: 'Unified Silla & Goryeo',
    dateRange: '668 – 1392 CE',
    startYear: 668,
    endYear: 1392,
    accent: 'var(--color-slate)',
    softBg: 'var(--color-slate-soft)',
    description:
      'Northern and Southern States (Silla and Balhae), Goryeo celadon, Tripitaka Koreana, and metal movable type.',
  },
  {
    id: 'kr-joseon',
    label: 'Joseon Dynasty',
    dateRange: '1392 – 1897 CE',
    startYear: 1392,
    endYear: 1897,
    accent: 'var(--color-forest)',
    softBg: 'var(--color-forest-soft)',
    description:
      'Neo-Confucian statecraft, King Sejong and Hangul (1446), Admiral Yi Sun-sin, Silhak, and treaty ports.',
  },
  {
    id: 'kr-empire-colonial',
    label: 'Empire & Colonial Era',
    dateRange: '1897 – 1945 CE',
    startYear: 1897,
    endYear: 1945,
    accent: 'var(--color-plum)',
    softBg: 'var(--color-plum-soft)',
    description:
      'The Korean Empire, Japanese annexation, the March First Movement, and exile resistance.',
  },
  {
    id: 'kr-modern-korea',
    label: 'Division & Modern Korea',
    dateRange: '1945 – 1987 CE',
    startYear: 1945,
    endYear: 1990,
    accent: 'var(--color-burgundy)',
    softBg: 'var(--color-burgundy-soft)',
    description:
      'Liberation, division at the 38th parallel, the Korean War, rapid industrialization, and the 1987 June Uprising.',
  },
];

const KOREA_LANES: ReadonlyArray<LaneConfig> = [
  {
    id: 'peninsula-politics',
    label: 'Peninsula Politics',
    shortLabel: 'Peninsula Politics',
    accent: 'var(--color-slate)',
    bgTint: 'var(--color-lane-slate-tint)',
  },
  {
    id: 'culture-ideas',
    label: 'Culture and Ideas',
    shortLabel: 'Culture & Ideas',
    accent: 'var(--color-ochre)',
    bgTint: 'var(--color-lane-ochre-tint)',
  },
  {
    id: 'war-foreign-powers',
    label: 'War and Foreign Powers',
    shortLabel: 'War & Foreign',
    accent: 'var(--color-accent)',
    bgTint: 'var(--color-lane-terracotta-tint)',
  },
  {
    id: 'religion-society',
    label: 'Religion and Society',
    shortLabel: 'Religion & Society',
    accent: 'var(--color-forest)',
    bgTint: 'var(--color-lane-forest-tint)',
  },
];

const KOREA_TIME_ANCHORS: ReadonlyArray<{ year: number; pos: number }> = [
  { year: -2333, pos: 0 },
  { year: -108, pos: 115 },
  { year: 57, pos: 205 },
  { year: 668, pos: 335 },
  { year: 918, pos: 435 },
  { year: 1392, pos: 555 },
  { year: 1592, pos: 675 },
  { year: 1897, pos: 805 },
  { year: 1945, pos: 910 },
  { year: 1990, pos: 1000 },
];

const KOREA_TICKS: ReadonlyArray<{ year: number; label: string }> = [
  { year: -2333, label: '2333 BCE (trad.)' },
  { year: -108, label: '108 BCE' },
  { year: 57, label: '57 CE' },
  { year: 668, label: '668 CE' },
  { year: 918, label: '918 CE' },
  { year: 1392, label: '1392 CE' },
  { year: 1592, label: '1592 CE' },
  { year: 1897, label: '1897 CE' },
  { year: 1945, label: '1945 CE' },
  { year: 1987, label: '1987 CE' },
];

const KOREA_THREADS: ReadonlyArray<ThreadMetaItem> = [
  {
    id: 'kr-unification-division',
    label: 'Unification and Division',
    color: 'var(--color-slate)',
    description:
      'From rival Three Kingdoms through Unified Silla, Goryeo, and Joseon to twentieth-century partition along the 38th parallel.',
  },
  {
    id: 'kr-writing-printing',
    label: 'Writing and Printing',
    color: 'var(--color-ochre)',
    description:
      'Classical Chinese scholarship, the Tripitaka Koreana woodblocks, early 13th-century cast metal movable type, and King Sejong’s Hangul.',
  },
  {
    id: 'kr-buddhism-confucianism',
    label: 'Buddhism to Confucianism',
    color: 'var(--color-forest)',
    description:
      'How royal Buddhism shaped Silla and Goryeo before Joseon Neo-Confucianism, Silhak, and new religious movements remade Korean society.',
  },
  {
    id: 'kr-resistance-independence',
    label: 'Resistance and Independence',
    color: 'var(--color-accent)',
    description:
      'Naval and righteous-army defense in the Imjin War, the 1919 March First uprising, liberation struggles, and the 1987 democratic movement.',
  },
];

// ── Church History Module Metadata ───────────────────────────────────────────

const CHURCH_ERA_PRESETS: ReadonlyArray<EraPreset> = [
  {
    id: 'all',
    label: 'Full Church History',
    dateRange: 'c. 30 CE – Present',
    startYear: 30,
    endYear: 2025,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'From Jerusalem and Antioch through imperial councils, East-West schism, Reformation, and global Christianity.',
  },
  {
    id: 'ch-early-imperial',
    label: 'Early & Imperial Church',
    dateRange: '30 – 451 CE',
    startYear: 30,
    endYear: 460,
    accent: 'var(--color-ochre)',
    softBg: 'var(--color-ochre-soft)',
    description:
      'Pentecost, martyrs under Rome, Constantine, and the creedal councils from Nicaea to Chalcedon.',
  },
  {
    id: 'ch-monastic-eastern',
    label: 'Monastic & Eastern Expansion',
    dateRange: '300 – 800 CE',
    startYear: 300,
    endYear: 810,
    accent: 'var(--color-forest)',
    softBg: 'var(--color-forest-soft)',
    description:
      'Desert monks, Benedictine communities, Augustine, Syriac missions to Tang Chang’an, and Ethiopian and Coptic churches.',
  },
  {
    id: 'ch-medieval-schism',
    label: 'Medieval & Schism',
    dateRange: '800 – 1517 CE',
    startYear: 800,
    endYear: 1517,
    accent: 'var(--color-slate)',
    softBg: 'var(--color-slate-soft)',
    description:
      'The 1054 Great Schism, medieval papacy, universities, friars, and late-medieval calls for reform.',
  },
  {
    id: 'ch-reformation-missions',
    label: 'Reformation & Missions',
    dateRange: '1500 – 1800 CE',
    startYear: 1500,
    endYear: 1800,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'Luther, Zwingli, Calvin, Anabaptists, the Catholic Reformation, and global Jesuit and Protestant missions.',
  },
  {
    id: 'ch-modern-global',
    label: 'Modern & Global Church',
    dateRange: '1700 – Present',
    startYear: 1700,
    endYear: 2025,
    accent: 'var(--color-burgundy)',
    softBg: 'var(--color-burgundy-soft)',
    description:
      'Revivals, abolition, modern mission movements, twentieth-century upheaval, and Christianity’s shift to the Global South.',
  },
];

const CHURCH_LANES: ReadonlyArray<LaneConfig> = [
  {
    id: 'doctrine-councils',
    label: 'Doctrine and Councils',
    shortLabel: 'Doctrine & Councils',
    accent: 'var(--color-plum)',
    bgTint: 'var(--color-lane-plum-tint)',
  },
  {
    id: 'empire-politics',
    label: 'Empire and Politics',
    shortLabel: 'Empire & Politics',
    accent: 'var(--color-accent)',
    bgTint: 'var(--color-lane-terracotta-tint)',
  },
  {
    id: 'missions-expansion',
    label: 'Missions and Expansion',
    shortLabel: 'Missions & Expansion',
    accent: 'var(--color-slate)',
    bgTint: 'var(--color-lane-slate-tint)',
  },
  {
    id: 'reform-renewal',
    label: 'Reform and Renewal',
    shortLabel: 'Reform & Renewal',
    accent: 'var(--color-forest)',
    bgTint: 'var(--color-lane-forest-tint)',
  },
];

const CHURCH_TIME_ANCHORS: ReadonlyArray<{ year: number; pos: number }> = [
  { year: 30, pos: 0 },
  { year: 100, pos: 85 },
  { year: 325, pos: 225 },
  { year: 451, pos: 335 },
  { year: 800, pos: 450 },
  { year: 1054, pos: 545 },
  { year: 1517, pos: 685 },
  { year: 1648, pos: 785 },
  { year: 1800, pos: 875 },
  { year: 2025, pos: 1000 },
];

const CHURCH_TICKS: ReadonlyArray<{ year: number; label: string }> = [
  { year: 30, label: '30 CE' },
  { year: 100, label: '100 CE' },
  { year: 325, label: '325 Nicaea' },
  { year: 451, label: '451 CE' },
  { year: 800, label: '800 CE' },
  { year: 1054, label: '1054 Schism' },
  { year: 1517, label: '1517 CE' },
  { year: 1800, label: '1800 CE' },
  { year: 2020, label: 'Today' },
];

const CHURCH_THREADS: ReadonlyArray<ThreadMetaItem> = [
  {
    id: 'ch-doctrine-decided',
    label: 'How Doctrine Was Decided',
    color: 'var(--color-plum)',
    description:
      'From apostolic letters and early rules of faith through Nicaea, Chalcedon, scholastic theology, and confessional statements.',
  },
  {
    id: 'ch-church-state',
    label: 'Church and State',
    color: 'var(--color-accent)',
    description:
      'From persecuted minority to Constantinian patronage, papal-imperial rivalry, state churches, and modern disestablishment.',
  },
  {
    id: 'ch-translation-mission',
    label: 'Translation and Mission',
    color: 'var(--color-slate)',
    description:
      'How vernacular scriptures and cross-cultural witnesses carried Christianity across Syriac, Latin, Slavic, Asian, and African worlds.',
  },
  {
    id: 'ch-reform-split',
    label: 'Reform and Split',
    color: 'var(--color-forest)',
    description:
      'Monastic renewals, the 1054 Great Schism, the sixteenth-century Reformations, revivals, and ecumenical dialogue.',
  },
  {
    id: 'east-asia-church',
    label: 'Church in East Asia',
    color: 'var(--color-ochre)',
    description:
      'Cross-cutting 10-stop journey from 635 CE Tang Chang’an to modern China and Korea, linking parallel chapters across modules.',
  },
];

// ── China Module Metadata ────────────────────────────────────────────────────

const CHINA_ERA_PRESETS: ReadonlyArray<EraPreset> = [
  {
    id: 'all',
    label: 'Full Chinese History',
    dateRange: 'c. 1600 BCE – Present',
    startYear: -1600,
    endYear: 2025,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'From Shang oracle bones and Hundred Schools through Qin, Han, Tang, Song, Ming, Qing, and modern China.',
  },
  {
    id: 'cn-ancient-classical',
    label: 'Shang, Zhou & Classical Thought',
    dateRange: '1600 – 221 BCE',
    startYear: -1600,
    endYear: -221,
    accent: 'var(--color-ochre)',
    softBg: 'var(--color-ochre-soft)',
    description:
      'Oracle bones, ritual bronzes, the Mandate of Heaven, Confucius, Laozi, and the Warring States.',
  },
  {
    id: 'cn-early-imperial',
    label: 'Qin, Han & Division',
    dateRange: '221 BCE – 589 CE',
    startYear: -221,
    endYear: 589,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'First imperial unification, standardized script, the Silk Road, papermaking, and Buddhism’s arrival in China.',
  },
  {
    id: 'cn-medieval-golden',
    label: 'Sui, Tang, Song & Yuan',
    dateRange: '581 – 1368 CE',
    startYear: 581,
    endYear: 1368,
    accent: 'var(--color-slate)',
    softBg: 'var(--color-slate-soft)',
    description:
      'The Grand Canal, cosmopolitan Chang’an, Song printing and paper money, and Mongol rule under Kublai Khan.',
  },
  {
    id: 'cn-late-imperial',
    label: 'Ming & Qing Empires',
    dateRange: '1368 – 1911 CE',
    startYear: 1368,
    endYear: 1911,
    accent: 'var(--color-forest)',
    softBg: 'var(--color-forest-soft)',
    description:
      'Zheng He’s fleets, the Forbidden City, High Qing expansion, the Opium Wars, and the Taiping crisis.',
  },
  {
    id: 'cn-modern-china',
    label: 'Republic & Modern China',
    dateRange: '1895 – Present',
    startYear: 1895,
    endYear: 2025,
    accent: 'var(--color-burgundy)',
    softBg: 'var(--color-burgundy-soft)',
    description:
      'The 1911 Revolution, war and civil war, Mao’s People’s Republic, Reform and Opening, and global ascent.',
  },
];

const CHINA_LANES: ReadonlyArray<LaneConfig> = [
  {
    id: 'dynasties-politics',
    label: 'Dynasties and Politics',
    shortLabel: 'Dynasties & Politics',
    accent: 'var(--color-accent)',
    bgTint: 'var(--color-lane-terracotta-tint)',
  },
  {
    id: 'thought-religion',
    label: 'Thought and Religion',
    shortLabel: 'Thought & Religion',
    accent: 'var(--color-plum)',
    bgTint: 'var(--color-lane-plum-tint)',
  },
  {
    id: 'technology-trade',
    label: 'Technology and Trade',
    shortLabel: 'Tech & Trade',
    accent: 'var(--color-ochre)',
    bgTint: 'var(--color-lane-ochre-tint)',
  },
  {
    id: 'war-foreign-contact',
    label: 'War and Foreign Contact',
    shortLabel: 'War & Contact',
    accent: 'var(--color-slate)',
    bgTint: 'var(--color-lane-slate-tint)',
  },
];

const CHINA_TIME_ANCHORS: ReadonlyArray<{ year: number; pos: number }> = [
  { year: -1600, pos: 0 },
  { year: -551, pos: 130 },
  { year: -221, pos: 240 },
  { year: 220, pos: 365 },
  { year: 618, pos: 485 },
  { year: 960, pos: 585 },
  { year: 1368, pos: 700 },
  { year: 1839, pos: 825 },
  { year: 1949, pos: 930 },
  { year: 2025, pos: 1000 },
];

const CHINA_TICKS: ReadonlyArray<{ year: number; label: string }> = [
  { year: -1600, label: '1600 BCE' },
  { year: -551, label: '551 BCE' },
  { year: -221, label: '221 BCE' },
  { year: 220, label: '220 CE' },
  { year: 618, label: '618 Tang' },
  { year: 960, label: '960 Song' },
  { year: 1368, label: '1368 Ming' },
  { year: 1839, label: '1839 CE' },
  { year: 1949, label: '1949 CE' },
  { year: 2020, label: 'Present' },
];

const CHINA_THREADS: ReadonlyArray<ThreadMetaItem> = [
  {
    id: 'cn-dynasty-cycle',
    label: 'The Dynasty Cycle',
    color: 'var(--color-accent)',
    description:
      'How the Mandate of Heaven, imperial bureaucracies, fragmentation, and renewal structured three millennia of Chinese statecraft.',
  },
  {
    id: 'cn-three-teachings',
    label: 'Confucianism, Buddhism, Daoism',
    color: 'var(--color-plum)',
    description:
      'The enduring interplay of Confucian ethics, Daoist spontaneity, and Chinese Buddhism from the Zhou court to Neo-Confucian orthodoxy.',
  },
  {
    id: 'cn-invention-trade',
    label: 'Invention and Trade',
    color: 'var(--color-ochre)',
    description:
      'Silk, paper, the Grand Canal, woodblock and movable printing, gunpowder, the compass, paper currency, and maritime commerce.',
  },
  {
    id: 'cn-outside-world',
    label: 'China and the Outside World',
    color: 'var(--color-slate)',
    description:
      'From Silk Road caravans, Tang Chang’an, and Zheng He’s voyages to the Opium Wars, twentieth-century revolutions, and global integration.',
  },
];

// ── North America Module Metadata ───────────────────────────────────────────

const NORTH_AMERICA_ERA_PRESETS: ReadonlyArray<EraPreset> = [
  {
    id: 'all',
    label: 'Full North American History',
    dateRange: 'c. 15000 BCE (approx.) – Present',
    startYear: -15000,
    endYear: 2025,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'From First Peoples across Beringia through Cahokia and Tenochtitlan, colonial empires, revolutions, Confederation, civil rights, and today.',
  },
  {
    id: 'na-indigenous-americas',
    label: 'Indigenous North America',
    dateRange: 'c. 15000 BCE (approx.) – 1521',
    startYear: -15000,
    endYear: 1521,
    accent: 'var(--color-ochre)',
    softBg: 'var(--color-ochre-soft)',
    description:
      'Beringia migrations, Three Sisters agriculture, Cahokia, Maya scholarship, and the Aztec island metropolis of Tenochtitlan.',
  },
  {
    id: 'na-colonial-atlantic',
    label: 'Colonies & Atlantic World',
    dateRange: '1492 – 1763',
    startYear: 1492,
    endYear: 1763,
    accent: 'var(--color-accent)',
    softBg: 'var(--color-accent-soft)',
    description:
      'Columbus and Cortés, New Spain, New France, Jamestown and Plymouth, Caribbean and mainland slavery, and the Seven Years’ War.',
  },
  {
    id: 'na-revolutions-nations',
    label: 'Revolutions & New Nations',
    dateRange: '1763 – 1850',
    startYear: 1763,
    endYear: 1850,
    accent: 'var(--color-slate)',
    softBg: 'var(--color-slate-soft)',
    description:
      'American independence and Constitution, Louisiana Purchase, the Trail of Tears, Mexican independence, Texas, and the 1848 treaty.',
  },
  {
    id: 'na-civil-war-confederation',
    label: 'Civil War, Industry & Confederation',
    dateRange: '1861 – 1914',
    startYear: 1861,
    endYear: 1914,
    accent: 'var(--color-forest)',
    softBg: 'var(--color-forest-soft)',
    description:
      'The U.S. Civil War and Reconstruction, Gilded Age industry and immigration, and Canadian Confederation and western railways.',
  },
  {
    id: 'na-modern-continent',
    label: 'World Wars to Today',
    dateRange: '1914 – Present',
    startYear: 1914,
    endYear: 2025,
    accent: 'var(--color-burgundy)',
    softBg: 'var(--color-burgundy-soft)',
    description:
      'World Wars, New Deal, Cold War and Civil Rights, digital technology, NAFTA, Indigenous reconciliation, and contemporary North America.',
  },
];

const NORTH_AMERICA_LANES: ReadonlyArray<LaneConfig> = [
  {
    id: 'indigenous-peoples',
    label: 'Indigenous Peoples',
    shortLabel: 'Indigenous Peoples',
    accent: 'var(--color-ochre)',
    bgTint: 'var(--color-lane-ochre-tint)',
  },
  {
    id: 'colonies-empires',
    label: 'Colonies and Empires',
    shortLabel: 'Colonies & Empires',
    accent: 'var(--color-accent)',
    bgTint: 'var(--color-lane-terracotta-tint)',
  },
  {
    id: 'nations-politics',
    label: 'Nations and Politics',
    shortLabel: 'Nations & Politics',
    accent: 'var(--color-slate)',
    bgTint: 'var(--color-lane-slate-tint)',
  },
  {
    id: 'war-migration-society',
    label: 'War, Migration and Society',
    shortLabel: 'War, Migration & Society',
    accent: 'var(--color-forest)',
    bgTint: 'var(--color-lane-forest-tint)',
  },
];

const NORTH_AMERICA_TIME_ANCHORS: ReadonlyArray<{ year: number; pos: number }> = [
  { year: -15000, pos: 0 },
  { year: 900, pos: 80 },
  { year: 1492, pos: 165 },
  { year: 1607, pos: 270 },
  { year: 1754, pos: 385 },
  { year: 1787, pos: 495 },
  { year: 1848, pos: 615 },
  { year: 1885, pos: 740 },
  { year: 1945, pos: 855 },
  { year: 2025, pos: 1000 },
];

const NORTH_AMERICA_TICKS: ReadonlyArray<{ year: number; label: string }> = [
  { year: -15000, label: 'c. 15000 BCE' },
  { year: 1200, label: '1200 CE' },
  { year: 1492, label: '1492' },
  { year: 1607, label: '1607' },
  { year: 1754, label: '1754' },
  { year: 1787, label: '1787' },
  { year: 1848, label: '1848' },
  { year: 1885, label: '1885' },
  { year: 1945, label: '1945' },
  { year: 2015, label: 'Present' },
];

const NORTH_AMERICA_THREADS: ReadonlyArray<ThreadMetaItem> = [
  {
    id: 'na-indigenous-continuity',
    label: 'Indigenous Continuity',
    color: 'var(--color-ochre)',
    description:
      'From Beringia, Cahokia, and Tenochtitlan through colonial diplomacy, Removal, and treaties to twenty-first-century sovereignty and reconciliation.',
  },
  {
    id: 'na-expansion-borders',
    label: 'Expansion and Borders',
    color: 'var(--color-accent)',
    description:
      'How competing empires, 1763, Louisiana (1803), the 1848 U.S.–Mexico border, Canadian Confederation (1867), and NAFTA drew the continent’s map.',
  },
  {
    id: 'na-slavery-freedom',
    label: 'Slavery and Freedom',
    color: 'var(--color-slate)',
    description:
      'From 1619 and the Caribbean sugar world through the U.S. Constitution, abolition in Mexico and Canada, Civil War emancipation, and the Civil Rights Movement.',
  },
  {
    id: 'na-immigration-continent',
    label: 'Immigration and the Making of a Continent',
    color: 'var(--color-forest)',
    description:
      'How Indigenous peoples, Atlantic settlers, Loyalists, Gilded Age immigrants, exclusion struggles, and post-1965 pluralism built modern North America.',
  },
];

// ── Module Registry ──────────────────────────────────────────────────────────

export const MODULE_ORDER: ReadonlyArray<HistoryModuleId> = [
  'little-history',
  'korea',
  'china',
  'church',
  'north-america',
];

export const HISTORY_MODULES: Record<HistoryModuleId, HistoryModuleConfig> = {
  'little-history': {
    id: 'little-history',
    label: 'World History',
    shortLabel: 'World History',
    subtitle: 'After E. H. Gombrich, 40 Chapters, Deep Time to 1989 CE',
    spineCredit:
      "Structured after E. H. Gombrich's A Little History of the World, translated by Caroline Mustill. Chapter summaries are original paraphrases, not the book text.",
    defaultQuoteAttribution: 'Ernst H. Gombrich',
    diagramNoteLabel: 'Gombrich’s Story Note',
    timelineHeading: 'Parallel Chronology of the World',
    timelineSubheading:
      'All 40 chapters of the World History module arranged across four regional swimlanes from Deep Time to 1989 CE.',
    atlasHeading: 'Historical World Atlas',
    atlasSubheading:
      'Trace empires, migrations, and trade routes across ten historical epochs on a real coastline map.',
    threadsHeading: 'Thematic Threads & Breakthroughs',
    threadsSubheading:
      'Five long-arc ideas connecting 25 turning points across the 40 chapters of the World History module.',
    chapters: ALL_CHAPTERS,
    timelineEvents: TIMELINE_EVENTS,
    eraPresets: ERA_PRESETS,
    lanes: REGION_LANES,
    timeAnchors: TIME_ANCHORS,
    ticks: TIMELINE_TICKS,
    atlasStops: ATLAS_ERA_STOPS,
    atlasCities: ATLAS_CITIES,
    atlasRoutes: ATLAS_ROUTES,
    atlasTerritories: ATLAS_TERRITORIES,
    atlasFocusButton: {
      label: 'Mediterranean',
      coords: [20, 38],
      zoom: 2.4,
    },
    atlasDefaultView: {
      zoom: 1,
    },
    threads: THREAD_META,
    conceptNodes: CONCEPT_NODES,
    conceptEdges: CONCEPT_EDGES,
    defaultEventId: 'ev-ch10-buddha',
    defaultAtlasStopIndex: 2,
    defaultConceptNodeId: CONCEPT_NODES[0]?.id ?? 'node-hieroglyphs',
  },

  korea: {
    id: 'korea',
    label: 'Korea',
    shortLabel: 'Korea',
    subtitle: '14 Chapters · Gojoseon to Democratisation (1987)',
    spineCredit:
      'Structured along Michael J. Seth, A History of Korea: From Antiquity to the Present (14 chapters, original summaries).',
    defaultQuoteAttribution: 'Korean Historical Record',
    diagramNoteLabel: 'Historical Context',
    timelineHeading: 'Parallel Chronology of Korea',
    timelineSubheading:
      'All 14 chapters arranged across Peninsula Politics, Culture and Ideas, War and Foreign Powers, and Religion and Society.',
    atlasHeading: 'Historical Atlas of Korea',
    atlasSubheading:
      'Explore Gyeongju, Kaesong, Hanseong (Seoul), Pyongyang, Busan, and Jeoldusan across six turning-point epochs.',
    threadsHeading: 'Korean Historical Threads',
    threadsSubheading:
      'Four thematic arcs linking unification, Hangul and printing, Buddhism to Confucianism, and independence.',
    chapters: KOREA_CHAPTERS,
    timelineEvents: KOREA_TIMELINE_EVENTS,
    eraPresets: KOREA_ERA_PRESETS,
    lanes: KOREA_LANES,
    timeAnchors: KOREA_TIME_ANCHORS,
    ticks: KOREA_TICKS,
    atlasStops: KOREA_ATLAS_STOPS,
    atlasCities: KOREA_ATLAS_CITIES,
    atlasRoutes: KOREA_ATLAS_ROUTES,
    atlasTerritories: KOREA_ATLAS_TERRITORIES,
    atlasFocusButton: {
      label: 'Korean Peninsula',
      coords: [127.0, 37.2],
      zoom: 3.4,
    },
    atlasDefaultView: {
      coords: [127.0, 37.2],
      zoom: 3.2,
    },
    threads: KOREA_THREADS,
    conceptNodes: KOREA_CONCEPT_NODES,
    conceptEdges: KOREA_CONCEPT_EDGES,
    defaultEventId:
      KOREA_TIMELINE_EVENTS[6]?.id ?? KOREA_TIMELINE_EVENTS[0].id,
    defaultAtlasStopIndex: 2,
    defaultConceptNodeId: KOREA_CONCEPT_NODES[0]?.id ?? 'kr-node-three-kingdoms',
  },

  china: {
    id: 'china',
    label: 'China',
    shortLabel: 'China',
    subtitle: '18 Chapters · Shang & Zhou to the Present',
    spineCredit:
      'Structured along John Keay, China: A History, and Jonathan Spence, The Search for Modern China (18 chapters, original summaries).',
    defaultQuoteAttribution: 'Chinese Historical Record',
    diagramNoteLabel: 'Historical Context',
    timelineHeading: 'Parallel Chronology of China',
    timelineSubheading:
      'All 18 chapters arranged across Dynasties and Politics, Thought and Religion, Technology and Trade, and War and Foreign Contact.',
    atlasHeading: 'Historical Atlas of China',
    atlasSubheading:
      'Trace Xi’an (Chang’an), Luoyang, Kaifeng, Beijing, Nanjing, Hangzhou, Shanghai, and Guangzhou from Shang to modern China.',
    threadsHeading: 'Chinese Historical Threads',
    threadsSubheading:
      'Four long-arc threads tracing the dynasty cycle, the Three Teachings, invention and trade, and China’s ties with the outside world.',
    chapters: CHINA_CHAPTERS,
    timelineEvents: CHINA_TIMELINE_EVENTS,
    eraPresets: CHINA_ERA_PRESETS,
    lanes: CHINA_LANES,
    timeAnchors: CHINA_TIME_ANCHORS,
    ticks: CHINA_TICKS,
    atlasStops: CHINA_ATLAS_STOPS,
    atlasCities: CHINA_ATLAS_CITIES,
    atlasRoutes: CHINA_ATLAS_ROUTES,
    atlasTerritories: CHINA_ATLAS_TERRITORIES,
    atlasFocusButton: {
      label: 'China & East Asia',
      coords: [111.5, 33.5],
      zoom: 2.3,
    },
    atlasDefaultView: {
      coords: [111.5, 33.5],
      zoom: 2.2,
    },
    threads: CHINA_THREADS,
    conceptNodes: CHINA_CONCEPT_NODES,
    conceptEdges: CHINA_CONCEPT_EDGES,
    defaultEventId:
      CHINA_TIMELINE_EVENTS[6]?.id ?? CHINA_TIMELINE_EVENTS[0].id,
    defaultAtlasStopIndex: 2,
    defaultConceptNodeId: CHINA_CONCEPT_NODES[0]?.id ?? 'cn-node-mandate',
  },

  church: {
    id: 'church',
    label: 'Church History',
    shortLabel: 'Church History',
    subtitle: '16 Chapters · Pentecost to Global Christianity',
    spineCredit:
      'Structured along Bruce Shelley, Justo González, and Diarmaid MacCulloch (16 chapters, original summaries, plus the Church in East Asia thread).',
    defaultQuoteAttribution: 'Christian Historical Record',
    diagramNoteLabel: 'Historical Context',
    timelineHeading: 'Parallel Chronology of Church History',
    timelineSubheading:
      'All 16 chapters arranged across Doctrine and Councils, Empire and Politics, Missions and Expansion, and Reform and Renewal.',
    atlasHeading: 'Historical Atlas of Church History',
    atlasSubheading:
      'Follow Christianity from Jerusalem, Antioch, Alexandria, Constantinople, and Rome to Wittenberg, Geneva, Xi’an, and Seoul.',
    threadsHeading: 'Church History Threads & East Asia Bridge',
    threadsSubheading:
      'Four core threads plus the cross-cutting 10-stop Church in East Asia journey linking China and Korea.',
    chapters: CHURCH_CHAPTERS,
    timelineEvents: CHURCH_TIMELINE_EVENTS,
    eraPresets: CHURCH_ERA_PRESETS,
    lanes: CHURCH_LANES,
    timeAnchors: CHURCH_TIME_ANCHORS,
    ticks: CHURCH_TICKS,
    atlasStops: CHURCH_ATLAS_STOPS,
    atlasCities: CHURCH_ATLAS_CITIES,
    atlasRoutes: CHURCH_ATLAS_ROUTES,
    atlasTerritories: CHURCH_ATLAS_TERRITORIES,
    atlasFocusButton: {
      label: 'Med. & Europe',
      coords: [20, 41],
      zoom: 2.1,
    },
    atlasDefaultView: {
      zoom: 1,
    },
    threads: CHURCH_THREADS,
    conceptNodes: CHURCH_CONCEPT_NODES,
    conceptEdges: CHURCH_CONCEPT_EDGES,
    defaultEventId:
      CHURCH_TIMELINE_EVENTS[3]?.id ?? CHURCH_TIMELINE_EVENTS[0].id,
    defaultAtlasStopIndex: 1,
    defaultConceptNodeId: CHURCH_CONCEPT_NODES[0]?.id ?? 'ch-node-nicaea',
  },

  'north-america': {
    id: 'north-america',
    label: 'North America',
    shortLabel: 'North America',
    subtitle: '18 Chapters · First Peoples to Contemporary Continent',
    spineCredit:
      'Structured along Alan Taylor, American Colonies, and Jill Lepore, These Truths, covering Indigenous nations, Mexico, the United States, Canada, and the Caribbean (18 chapters, original summaries).',
    defaultQuoteAttribution: 'North American Historical Record',
    diagramNoteLabel: 'Historical Context',
    timelineHeading: 'Parallel Chronology of North America',
    timelineSubheading:
      'All 18 chapters arranged across Indigenous Peoples, Colonies and Empires, Nations and Politics, and War, Migration and Society.',
    atlasHeading: 'Historical Atlas of North America',
    atlasSubheading:
      'Explore Cahokia, Tenochtitlan and Mexico City, Jamestown, Plymouth, Boston, Philadelphia, Montreal, Quebec City, Ottawa, Washington DC, New Orleans, Chicago, and San Francisco.',
    threadsHeading: 'North American Historical Threads',
    threadsSubheading:
      'Four continental arcs tracing Indigenous continuity, expansion and borders, slavery and freedom, and immigration.',
    chapters: NORTH_AMERICA_CHAPTERS,
    timelineEvents: NORTH_AMERICA_TIMELINE_EVENTS,
    eraPresets: NORTH_AMERICA_ERA_PRESETS,
    lanes: NORTH_AMERICA_LANES,
    timeAnchors: NORTH_AMERICA_TIME_ANCHORS,
    ticks: NORTH_AMERICA_TICKS,
    atlasStops: NORTH_AMERICA_ATLAS_STOPS,
    atlasCities: NORTH_AMERICA_ATLAS_CITIES,
    atlasRoutes: NORTH_AMERICA_ATLAS_ROUTES,
    atlasTerritories: NORTH_AMERICA_ATLAS_TERRITORIES,
    atlasFocusButton: {
      label: 'North America',
      coords: [-94.0, 38.5],
      zoom: 2.25,
    },
    atlasDefaultView: {
      coords: [-94.0, 38.5],
      zoom: 2.25,
    },
    threads: NORTH_AMERICA_THREADS,
    conceptNodes: NORTH_AMERICA_CONCEPT_NODES,
    conceptEdges: NORTH_AMERICA_CONCEPT_EDGES,
    defaultEventId:
      NORTH_AMERICA_TIMELINE_EVENTS[7]?.id ?? NORTH_AMERICA_TIMELINE_EVENTS[0].id,
    defaultAtlasStopIndex: 3,
    defaultConceptNodeId:
      NORTH_AMERICA_CONCEPT_NODES[0]?.id ?? 'na-g-01-first-peoples',
  },
};

export const HISTORY_MODULE_LIST: ReadonlyArray<HistoryModuleConfig> =
  MODULE_ORDER.map((id) => HISTORY_MODULES[id]);

export function getModuleConfig(id: HistoryModuleId): HistoryModuleConfig {
  return HISTORY_MODULES[id] ?? HISTORY_MODULES['little-history'];
}

export function getChapterForModule(
  moduleId: HistoryModuleId,
  chapterNumber: number
): ChapterData {
  const mod = getModuleConfig(moduleId);
  return (
    mod.chapters.find((c) => c.number === chapterNumber) ?? mod.chapters[0]
  );
}
