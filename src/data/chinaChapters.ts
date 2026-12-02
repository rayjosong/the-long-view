import type { ChapterData } from '../types/history.ts';

/**
 * 18 chapters tracing Chinese history from Bronze Age Shang & Zhou through the present.
 * Structural spine & date verification:
 *   - John Keay, "China: A History" (2009)
 *   - Jonathan D. Spence, "The Search for Modern China" (late Ming to present)
 * All summaries, narratives, and diagram notes are original prose.
 */
export const CHINA_CHAPTERS: ReadonlyArray<ChapterData> = [
  {
    number: 1,
    title: 'Shang and Zhou: Bronze, Oracle Bones, and the Mandate of Heaven',
    dateLabel: 'c. 1600 BCE – 221 BCE',
    startYear: -1600,
    endYear: -221,
    era: 'cn-ancient-classical',
    primaryRegion: 'dynasties-politics',
    themes: ['inventions-scripts', 'empires-conquests', 'religion-belief'],
    summary:
      'Along the Yellow River, Shang kings cast intricate bronze ritual vessels and inscribed China’s earliest known writing onto ox bones and turtle shells for divination. When the Zhou toppled the Shang around 1046 BCE, they introduced the “Mandate of Heaven”—the enduring principle that rulers keep legitimacy only while governing justly.',
    narrativeBlocks: [
      {
        heading: 'Oracle Bones and Bronze Craft of the Shang',
        body: 'Before archaeological excavations at Anyang in the early twentieth century, many doubted the Shang dynasty had really existed. Unearthed royal tombs and tens of thousands of inscribed “oracle bones” proved otherwise: Shang diviners heated ox shoulder blades and tortoise plastrons with bronze pins, interpreted the cracks as ancestors’ answers on harvests, weather, and war, and carved the results in an archaic script directly ancestral to modern Chinese characters.',
      },
      {
        heading: 'The Zhou Conquest and the Mandate of Heaven',
        body: 'Around 1046 BCE, the western Zhou defeated the Shang and justified their overthrow with a political idea that echoed across three millennia: Heaven (*Tian*) grants the right to rule not by blood alone, but to virtuous sovereigns who care for the people; when a dynasty grows corrupt, Heaven withdraws its Mandate. As Zhou royal power fragmented after 771 BCE into the Spring and Autumn and Warring States eras, competing regional states forged iron plows, crossbows, and professional bureaucracies.',
      },
    ],
    pullQuote: {
      text: 'Heaven sees as the people see; Heaven hears as the people hear.',
      context: 'Classical Zhou formulation of the Mandate of Heaven from the Book of Documents (public domain)',
      attribution: 'Book of Documents (Shujing)',
    },
    keyQuestions: [
      {
        question: 'Why are Shang oracle bones so valuable to historians?',
        answer:
          'They provide the earliest verified corpus of Chinese writing—confirming Shang king lists, solar eclipses, agriculture, and royal rituals while showing the unbroken lineage of Chinese script.',
      },
      {
        question: 'How did the Mandate of Heaven shape Chinese political history?',
        answer:
          'It created a moral theory of dynastic change: rebellions could claim Heaven’s backing if a ruler failed, yet once a new dynasty restored peace, it claimed the Mandate to demand loyalty.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Foundations of Early China: Shang & Zhou',
    diagramSubtitle:
      'Click each stage to see how writing, bronze ritual, and the Mandate of Heaven anchored Chinese civilization.',
    diagramNodes: [
      {
        id: 'cn1-oracle',
        label: 'Oracle Bone Script',
        sublabel: 'Anyang royal divination',
        yearLabel: 'c. 1250–1046 BCE',
        accent: 'ochre',
        explanation:
          'Inscriptions on ox scapulae and turtle plastrons preserve over 4,000 early Chinese characters—recording wars, royal births, and ancestral offerings.',
        gombrichDetail:
          'Scholars first spotted oracle bones in 1899 being sold as “dragon bones” in Beijing apothecaries.',
      },
      {
        id: 'cn1-bronze',
        label: 'Piece-Mold Bronzes',
        sublabel: 'Ritual ding & wine vessels',
        yearLabel: 'c. 1600–771 BCE',
        accent: 'terracotta',
        explanation:
          'Shang and Zhou foundries cast monumental ritual tripods (*ding*) using sectional clay molds, turning metallurgy into symbols of royal authority.',
        gombrichDetail:
          'Later Zhou bronzes carried long cast inscriptions recording land grants and treaties.',
      },
      {
        id: 'cn1-mandate',
        label: 'Mandate of Heaven',
        sublabel: 'Moral legitimacy of rule',
        yearLabel: 'c. 1046 BCE',
        accent: 'slate',
        explanation:
          'Zhou founders explained their conquest by arguing Heaven shifts sovereignty away from cruel rulers toward righteous ones—launching China’s recurring dynastic cycle.',
        gombrichDetail:
          'Famines, floods, and peasant uprisings were routinely read as signs that a dynasty was losing the Mandate.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Bronze-age ritual, written characters, and moral political legitimacy outlasted every individual dynasty.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-invention-trade'],
  },
  {
    number: 2,
    title: 'Confucius, Laozi, and the Hundred Schools',
    dateLabel: '551 BCE – 221 BCE',
    startYear: -551,
    endYear: -221,
    era: 'cn-ancient-classical',
    primaryRegion: 'thought-religion',
    themes: ['philosophy-ideas', 'religion-belief'],
    summary:
      'As the Zhou realm fractured into relentless Warring States battles, rival philosophers wandered from court to court asking how to restore peace and order. Out of this creative ferment—the “Hundred Schools of Thought”—emerged Confucianism, Daoism, Mohism, and Legalism, shaping East Asian ethics and statecraft for millennia.',
    narrativeBlocks: [
      {
        heading: 'Confucius and the Way of Moral Cultivation',
        body: 'Born in the small state of Lu (551–479 BCE), Kong Qiu—known in the West as Confucius—never won the high ministerial post he sought, yet became China’s most influential teacher. In the *Analects*, he argued that lasting peace begins not with harsh punishments but with humane empathy (*ren*), respectful ritual (*li*), filial devotion, and education open to anyone regardless of birth. A century later, Mencius argued human nature leans toward goodness, while Xunzi stressed disciplined learning.',
      },
      {
        heading: 'Daoism, Mohism, and Legalism',
        body: 'Other thinkers challenged Confucius sharply. The classic *Daodejing*, attributed to the elusive sage Laozi, and the witty parables of Zhuangzi urged harmony with the *Dao* (the Way of nature) through unforced simplicity (*wuwei*) rather than ambition and status. Mozi preached universal impartial love and condemned aggressive war, while Legalists like Shang Yang and Han Feizi dismissed moral persuasion altogether—advocating strict uniform laws, agricultural discipline, and absolute state power.',
      },
    ],
    pullQuote: {
      text: 'Do not impose on others what you yourself do not desire.',
      context: 'Confucius, Analects 15.24 (public domain)',
      attribution: 'Confucius (Analects)',
    },
    keyQuestions: [
      {
        question: 'Why did China’s greatest burst of philosophy happen during a time of constant war?',
        answer:
          'Competing Warring States dukes hired talented advisors regardless of aristocratic birth, creating an open marketplace of ideas debating how to govern justly and survive.',
      },
      {
        question: 'How did Confucianism, Daoism, and Legalism offer three different cures for disorder?',
        answer:
          'Confucians relied on moral education and social reciprocity; Daoists urged stepping back into natural simplicity; Legalists relied on clear written laws, strict rewards, and stern punishments.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Four Rival Answers of the Hundred Schools',
    diagramSubtitle:
      'Compare how Confucian, Daoist, Mohist, and Legalist thinkers diagnosed the Warring States crisis.',
    diagramNodes: [
      {
        id: 'cn2-confucius',
        label: 'Confucianism',
        sublabel: 'Humane ethics & education',
        yearLabel: '551–479 BCE',
        accent: 'terracotta',
        explanation:
          'Confucius and Mencius taught that virtuous rulers, educated officials, and loving families create social harmony without tyranny.',
        gombrichDetail:
          'Confucius opened teaching to poor and wealthy students alike—seeding China’s future examination culture.',
      },
      {
        id: 'cn2-daoism',
        label: 'Daoism (Laozi & Zhuangzi)',
        sublabel: 'Harmony with the natural Way',
        yearLabel: '5th–3rd c. BCE',
        accent: 'forest',
        explanation:
          'Questioning artificial rank and rigid striving, Daoist classics celebrate water’s yielding strength, spontaneity, and alignment with nature (*wuwei*).',
        gombrichDetail:
          'Later generations often practiced Confucian duty in public office and Daoist reflection in private retirement.',
      },
      {
        id: 'cn2-mohism',
        label: 'Mohism (Mozi)',
        sublabel: 'Universal love & defense craft',
        yearLabel: 'c. 470–391 BCE',
        accent: 'ochre',
        explanation:
          'Mozi advocated impartial care for all people, frugal living, logical rigor, and defensive siege engineering to stop wars of aggression.',
        gombrichDetail:
          'Mohist engineers even built specialized counter-siege devices to defend weak cities under attack.',
      },
      {
        id: 'cn2-legalism',
        label: 'Legalism (Han Feizi)',
        sublabel: 'Uniform law & state power',
        yearLabel: '4th–3rd c. BCE',
        accent: 'slate',
        explanation:
          'Legalists designed centralized administration, clear legal statutes, and merit-based military ranks—the exact blueprint the state of Qin used to conquer all rivals.',
        gombrichDetail:
          'Qin conquered China by Legalism, yet subsequent empires blended Legalist institutions with Confucian ideals.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'The Warring States philosophical debate created the intellectual vocabulary of China, Korea, Japan, and Vietnam.',
      nodes: [],
    },
    connectedThreads: ['cn-three-teachings', 'cn-dynasty-cycle'],
  },
  {
    number: 3,
    title: 'Qin Unification and the First Emperor',
    dateLabel: '221 BCE – 206 BCE',
    startYear: -221,
    endYear: -206,
    era: 'cn-early-imperial',
    primaryRegion: 'dynasties-politics',
    themes: ['empires-conquests', 'inventions-scripts'],
    summary:
      'In 221 BCE, King Ying Zheng of Qin conquered the last rival Warring States and took the title Qin Shi Huang—China’s First Emperor. In just fifteen brutal years, his Legalist regime abolished feudal domains, standardized writing, weights, coins, and axle widths, linked northern border walls, and built his vast terracotta-guarded tomb before collapsing in rebellion.',
    narrativeBlocks: [
      {
        heading: 'Standardizing an Empire from Scratch',
        body: 'Guided by chief minister Li Si, Qin Shi Huang swept away rival hereditary kingdoms and divided China into centrally appointed commanderies and counties. To bind diverse regions into one realm, Qin unified Chinese characters into a single small-seal script, standardized bronze coinage, weights, measures, and even chariot axle widths so carts fit the new highway ruts—a unifying template that gave China its Western name (“Qin” → China) and outlasted the dynasty by two thousand years.',
      },
      {
        heading: 'Megaprojects, Censorship, and Swift Collapse',
        body: 'The human price was staggering. Hundreds of thousands of conscripted peasants linked earlier northern earthen ramparts into the first Great Wall against Xiongnu nomads, dug canals, and sculpted an underground army of roughly 8,000 life-sized Terracotta Warriors near Xi’an to guard the emperor’s mausoleum. Infamously, Qin ordered non-utilitarian history and philosophical books burned (213 BCE) to silence dissent. Within four years of the First Emperor’s death in 210 BCE, crushed peasants led by Chen Sheng and rival generals toppled the Qin.',
      },
    ],
    pullQuote: {
      text: 'All carts now share one axle gauge; all books share one script.',
      context: 'Classic summary of Qin Shi Huang’s unifying decrees (221 BCE)',
      attribution: 'Imperial Qin Policy',
    },
    keyQuestions: [
      {
        question: 'Why did the Qin dynasty last only fifteen years despite building an unstoppable army?',
        answer:
          'Extreme Legalist punishments, crushing forced labor on walls and palaces, and ruthless suppression of scholars alienated both peasants and elites the moment the iron-willed First Emperor died.',
      },
      {
        question: 'What Qin reforms survived even after the dynasty was hated and overthrown?',
        answer:
          'Centralized provincial bureaucracy (instead of feudal fiefs), a single standardized written script, and uniform weights and coinage became the permanent skeleton of imperial China.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How the First Emperor Unified China in Fifteen Years',
    diagramSubtitle:
      'Inspect the standardized institutions and immense labor projects that built—and broke—the Qin Empire.',
    diagramNodes: [
      {
        id: 'cn3-unify',
        label: 'End of Warring States',
        sublabel: 'Centralized counties replace fiefs',
        yearLabel: '221 BCE',
        accent: 'terracotta',
        explanation:
          'Qin conquered six rival states and replaced hereditary nobles with salaried governors appointed directly by the imperial court.',
        gombrichDetail:
          'Ying Zheng coined the title *Huangdi* (“August Sovereign Emperor”), used by Chinese rulers until 1912.',
      },
      {
        id: 'cn3-standards',
        label: 'One Script, Coin & Gauge',
        sublabel: 'Cultural & economic glue',
        yearLabel: '221–215 BCE',
        accent: 'ochre',
        explanation:
          'Standardizing characters meant officials speaking mutually unintelligible dialects could read the exact same laws and literature nationwide.',
        gombrichDetail:
          'Standardized writing remained China’s most powerful unifying force across centuries of later division.',
      },
      {
        id: 'cn3-walls',
        label: 'Early Wall & Terracotta Army',
        sublabel: 'Conscripted megaprojects',
        yearLabel: '215–210 BCE',
        accent: 'slate',
        explanation:
          'Massive labor drafts linked northern frontier walls against steppe cavalry and crafted thousands of individualized clay soldiers near modern Xi’an.',
        gombrichDetail:
          'Book burnings (213 BCE) and harsh death penalties for late conscripts triggered the revolt of 209 BCE.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Qin built the imperial frame in record time, proving that raw Legalist coercion could conquer an empire—but not hold it.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-invention-trade'],
  },
  {
    number: 4,
    title: 'Han Dynasty: Empire, Silk Road, and Paper',
    dateLabel: '206 BCE – 220 CE',
    startYear: -206,
    endYear: 220,
    era: 'cn-early-imperial',
    primaryRegion: 'technology-trade',
    themes: ['inventions-scripts', 'trade-migrations', 'empires-conquests'],
    summary:
      'Founded by peasant-born rebel Liu Bang in 206 BCE, the Han dynasty tempered Qin’s bureaucracy with Confucian ethics to govern China for four golden centuries. From Chang’an and Luoyang, Han China opened the overland Silk Road to Central Asia and Rome, recorded history with Sima Qian, and invented practical papermaking.',
    narrativeBlocks: [
      {
        heading: 'Confucian Statecraft and the Silk Road Opening',
        body: 'Learning from Qin’s collapse, early Han emperors lowered farm taxes and restored Confucian scholarship, with Emperor Wu (r. 141–87 BCE) opening an Imperial Academy to train officials in the Five Classics. Determined to outflank the steppe Xiongnu confederacy, Emperor Wu dispatched envoy Zhang Qian westward in 138 BCE. Zhang Qian returned with news of Ferghana “heavenly horses,” Persia, and India—pioneering the caravan networks later called the Silk Road, carrying Chinese silk west and grapes, glass, and eventually Buddhism east.',
      },
      {
        heading: 'Paper, Seismoscopes, and Sima Qian’s History',
        body: 'Han ingenuity reshaped global knowledge. Court official Cai Lun refined papermaking around 105 CE from mulberry bark, hemp, and rags—replacing heavy bamboo slips and costly silk scrolls with lightweight, affordable writing sheets. Astronomer Zhang Heng built the world’s earliest known seismoscope to detect distant earthquakes, while Grand Historian Sima Qian authored the monumental *Records of the Grand Historian* (*Shiji*), setting the narrative standard for East Asian historiography. Today, China’s majority ethnicity still calls itself *Han*.',
      },
    ],
    pullQuote: {
      text: 'The Han conquered on horseback, yet learned they could only govern by moral learning and fair administration.',
      context: 'Core lesson drawn by early Han advisor Lu Jia for Emperor Gaozu (Liu Bang)',
      attribution: 'Early Han Statecraft',
    },
    keyQuestions: [
      {
        question: 'How did Han China succeed where Qin collapsed so quickly?',
        answer:
          'Han kept Qin’s efficient centralized administration but softened its cruelty—cutting peasant taxes, championing Confucian moral education, and building broad elite consensus.',
      },
      {
        question: 'Why was the Han refinement of papermaking around 105 CE world-changing?',
        answer:
          'Paper was far cheaper than silk and far lighter than bamboo strips, allowing libraries, tax records, maps, and literature to expand rapidly—and later spreading via Central Asia and the Islamic world to Europe.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Four Achievements of the Han Imperial Golden Age',
    diagramSubtitle:
      'Click each breakthrough from Chang’an’s Silk Road caravans to Cai Lun’s paper and Confucian academies.',
    diagramNodes: [
      {
        id: 'cn4-confucian',
        label: 'Confucian Imperial Academy',
        sublabel: 'Scholar-official blueprint',
        yearLabel: '124 BCE',
        accent: 'slate',
        explanation:
          'Emperor Wu established state-sponsored study of the Confucian classics to recruit moral, literate administrators across the empire.',
        gombrichDetail:
          'Han also established the four northern commanderies on the Korean peninsula (108 BCE), notably Lelang.',
      },
      {
        id: 'cn4-silkroad',
        label: 'Zhang Qian & Silk Road',
        sublabel: 'Caravans link Chang’an to West',
        yearLabel: '138–119 BCE',
        accent: 'terracotta',
        explanation:
          'Han diplomacy and military outposts in the Gansu Corridor opened overland trade connecting Chang’an through oasis kingdoms all the way to Parthia and Rome.',
        gombrichDetail:
          'Roman elites prized Chinese silk so highly that Seneca complained of Rome’s silver draining eastward.',
      },
      {
        id: 'cn4-shiji',
        label: 'Sima Qian’s Shiji',
        sublabel: 'Model of Chinese history',
        yearLabel: 'c. 94 BCE',
        accent: 'ochre',
        explanation:
          'Enduring severe punishment rather than abandoning his manuscript, Sima Qian completed a 130-chapter universal history combining annals, biographies, and economic treatises.',
        gombrichDetail:
          'Every subsequent Chinese dynasty compiled an official history modeled on Sima Qian’s design.',
      },
      {
        id: 'cn4-paper',
        label: 'Papermaking & Science',
        sublabel: 'Cai Lun & Zhang Heng',
        yearLabel: 'c. 105–132 CE',
        accent: 'forest',
        explanation:
          'Standardized plant-fiber paper revolutionized record-keeping and book production, while Zhang Heng crafted armillary spheres and an earthquake detector.',
        gombrichDetail:
          'Papermaking slowly reached Korea, Japan, Samarkand (8th century), Baghdad, and finally medieval Europe.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Parallel in scale and span to the Roman Empire, Han China forged the enduring cultural identity of the Chinese people.',
      nodes: [],
    },
    connectedThreads: [
      'cn-invention-trade',
      'cn-outside-world',
      'cn-dynasty-cycle',
    ],
  },
  {
    number: 5,
    title: 'Disunion and the Arrival of Buddhism',
    dateLabel: '220 – 589 CE',
    startYear: 220,
    endYear: 589,
    era: 'cn-early-imperial',
    primaryRegion: 'thought-religion',
    themes: ['religion-belief', 'trade-migrations', 'philosophy-ideas'],
    summary:
      'When the Han Empire fractured in 220 CE into the famed Three Kingdoms and nearly four centuries of Northern and Southern dynasties, political chaos shook confidence in Confucian order alone. Into that restless world arrived Mahayana Buddhism along the Silk Road, transforming Chinese art, language, cave sculpture, and spiritual life.',
    narrativeBlocks: [
      {
        heading: 'Three Kingdoms, Northern Nomads, and Southern Courts',
        body: 'The fall of Han launched the heroic yet bloody Three Kingdoms rivalry (Wei, Shu, and Wu—immortalized in later novels) and a short-lived Jin unification before steppe peoples swept across northern China in 316. Millions of northern families fled south across the Yangtze River, accelerating rice farming, poetry, and calligraphy in Nanjing’s southern courts while northern steppe rulers like the Tuoba Wei blended nomadic cavalry with Chinese governance.',
      },
      {
        heading: 'Buddhism Becomes Chinese',
        body: 'In an age of war and broken families, Buddhism’s promise of compassion and release from suffering captivated both northern nomad kings and southern aristocrats. Master translators such as Kumarajiva (d. 413) in Chang’an rendered Sanskrit sutras into luminous Chinese, and Chinese pilgrim Faxian trekked overland to India and sailed home to bring back texts. Artisans carved thousands of serene Buddhas into the cliffside grottoes of Yungang and Longmen, while Daoism also matured into an organized religion with rich poetry and alchemy.',
      },
    ],
    pullQuote: {
      text: 'Out of three and a half centuries of political fracture grew China’s deepest spiritual and artistic synthesis.',
      context: 'Cultural vitality of the Age of Disunion (220–589 CE)',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why did Buddhism take deep root in China during the centuries after Han collapsed?',
        answer:
          'Traditional Confucianism seemed unable to prevent warlord chaos; Buddhism offered universal solace across ethnic lines, appealed to non-Han northern rulers seeking non-Confucian legitimacy, and adapted into vivid Chinese vocabulary.',
      },
      {
        question: 'How did the Age of Disunion transform southern China?',
        answer:
          'Massive southward migration across the Yangtze developed rich paddy agriculture, vibrant river trade around Nanjing, and a lasting shift of China’s demographic gravity toward the south.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'North–South Division and the Silk Road Flowering of Buddhism',
    diagramSubtitle:
      'Inspect how migration, translation bureaus, and cliffside art turned an era of division into cultural renewal.',
    diagramNodes: [
      {
        id: 'cn5-3k',
        label: 'Three Kingdoms & Migration',
        sublabel: 'Shift south to the Yangtze',
        yearLabel: '220–317 CE',
        accent: 'terracotta',
        explanation:
          'Regional warlords fractured the Han realm; after northern capitals fell in 316, elite families and farmers settled the fertile lower Yangtze around Nanjing.',
        gombrichDetail:
          'Southern courts produced legendary calligrapher Wang Xizhi and nature poet Tao Yuanming.',
      },
      {
        id: 'cn5-translate',
        label: 'Kumarajiva & Faxian',
        sublabel: 'Sutras translated into Chinese',
        yearLabel: '399–414 CE',
        accent: 'ochre',
        explanation:
          'Central Asian monk Kumarajiva led state-backed translation teams in Chang’an while Chinese monk Faxian walked across deserts to India to gather scriptures.',
        gombrichDetail:
          'Early translators initially borrowed Daoist terms (*Dao*, *wuwei*) so Chinese readers could grasp Buddhist concepts.',
      },
      {
        id: 'cn5-grottoes',
        label: 'Yungang & Longmen Caves',
        sublabel: 'Silk Road sculpture meets China',
        yearLabel: '460–530s CE',
        accent: 'forest',
        explanation:
          'Northern Wei rulers carved colossal stone Buddhas into sandstone cliffs, blending Indian Gandharan drapery with flowing Chinese linear aesthetics.',
        gombrichDetail:
          'This Chinese Mahayana Buddhism soon crossed into Korea’s Three Kingdoms and onward to Japan.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Even without one emperor, trade, translation, and migration wove northern steppe vigor, southern wealth, and Buddhist devotion together.',
      nodes: [],
    },
    connectedThreads: ['cn-three-teachings', 'cn-outside-world'],
  },
  {
    number: 6,
    title: 'Sui Reunification and the Grand Canal',
    dateLabel: '581 – 618 CE',
    startYear: 581,
    endYear: 618,
    era: 'cn-medieval-golden',
    primaryRegion: 'technology-trade',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Like the Qin eight centuries earlier, the brief Sui dynasty (581–618) ended centuries of division and built infrastructure that powered China for a millennium—most notably the 1,100-mile Grand Canal linking southern rice bowls to northern capitals. Overreach in three catastrophic campaigns against Korea’s Goguryeo and crushing labor levies toppled the Sui within thirty-seven years.',
    narrativeBlocks: [
      {
        heading: 'Reuniting North and South by Water',
        body: 'Northern general Yang Jian (Emperor Wen) reunited China in 589 after 360 years of split rule, restoring standardized laws, land redistribution (*equal-field* system), and early civil service examinations. His ambitious son Emperor Yang directed millions of conscripted men and women to link existing riverways into the Grand Canal—connecting Hangzhou on the rich Yangtze delta directly to Luoyang and northern border garrisons near Beijing.',
      },
      {
        heading: 'Overreach Against Goguryeo and Legacy for the Tang',
        body: 'The Grand Canal solved imperial China’s central economic dilemma: political and military capitals lay in the arid north near the steppe frontier, while agricultural surplus increasingly came from the lush south. Yet Emperor Yang pushed too hard too fast. Repeated disastrous invasions of northern Korea’s Goguryeo (including the 612 defeat at the Salsu River) combined with flooded canal levees and conscription rebellions destroyed the Sui in 618—handing a newly stitched empire straight to the Tang dynasty.',
      },
    ],
    pullQuote: {
      text: 'The Grand Canal turned two separate river worlds—the Yellow River north and the Yangtze south—into one integrated economic empire.',
      context: 'Long-term strategic impact of Sui engineering (605–611 CE)',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why is the Sui dynasty constantly compared to the Qin dynasty?',
        answer:
          'Both ended centuries of division, created enduring unifying structures (Qin’s script and counties; Sui’s Grand Canal and revived exams), exhausted the population with immense labor drafts, and fell quickly—paving the way for a long golden age (Han after Qin; Tang after Sui).',
      },
      {
        question: 'Why was the Grand Canal economically indispensable for later dynasties?',
        answer:
          'China’s great rivers flow west-to-east, leaving no natural north-south water highway; the Grand Canal carried southern rice tax grain cheaply north to feed imperial capitals and frontier armies.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Sui Bargain: Grand Canal Triumph & Imperial Overreach',
    diagramSubtitle:
      'Click each stage to see how Sui engineering united China’s economy even as military overreach ended the dynasty.',
    diagramNodes: [
      {
        id: 'cn6-reunify',
        label: 'Emperor Wen Reunites China',
        sublabel: 'Equal-field land & exam start',
        yearLabel: '581–589 CE',
        accent: 'slate',
        explanation:
          'After conquering the southern Chen state in 589, Sui rebuilt granaries, reformed coinage, and began recruiting bureaucrats via written exams.',
        gombrichDetail:
          'Sui also laid out a grand gridded capital at Daxing—which became Tang Chang’an.',
      },
      {
        id: 'cn6-canal',
        label: 'The Grand Canal',
        sublabel: '1,100 miles linking Yangtze & North',
        yearLabel: '605–611 CE',
        accent: 'forest',
        explanation:
          'Connecting Hangzhou, Yangzhou, Luoyang, and the northern frontier, the canal lowered grain transport costs dramatically and stimulated national commerce.',
        gombrichDetail:
          'Expanded under Yuan and Ming, sections of the Grand Canal still carry barges today.',
      },
      {
        id: 'cn6-goguryeo',
        label: 'Goguryeo Campaigns & Fall',
        sublabel: 'Three failed northern invasions',
        yearLabel: '612–618 CE',
        accent: 'terracotta',
        explanation:
          'Emperor Yang marched over a million troops and porters against Korean Goguryeo; shattered armies and exhausted peasant laborers ignited nationwide mutinies.',
        gombrichDetail:
          'Sui general Li Yuan seized Chang’an in 618 and founded the Tang dynasty.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Sui paid the brutal upfront cost of reunification and north–south water transit; Tang reaped three centuries of brilliance.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-invention-trade'],
  },
  {
    number: 7,
    title: 'Tang Dynasty: Cosmopolitan Empire',
    dateLabel: '618 – 907 CE',
    startYear: 618,
    endYear: 907,
    era: 'cn-medieval-golden',
    primaryRegion: 'technology-trade',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    summary:
      'Often celebrated as China’s most cosmopolitan golden age, the Tang dynasty made its million-person capital Chang’an (Xi’an) the magnetic crossroads of Eurasia. Persian merchants, Korean Silla scholars, Japanese envoys, Buddhist monks, and Nestorian Christians (635 CE; Xi’an Stele 781) mingled amid woodblock printing, glazed ceramics, and the timeless poetry of Li Bai and Du Fu.',
    narrativeBlocks: [
      {
        heading: 'Chang’an: Crossroads of Silk Road Faiths and Poetry',
        body: 'Under capable Emperor Taizong (r. 626–649) and China’s sole female emperor, Wu Zetian (r. 690–705), Tang influence stretched deep into Central Asia while welcoming foreign visitors with remarkable openness. Chang’an’s walled checkerboard wards hosted Zoroastrian fire temples, mosques, Buddhist monasteries, and the Syriac “Luminous Religion” (*Jingjiao*) church approved by Taizong in 635 and honored on the 781 Xi’an Stele. Monk Xuanzang journeyed sixteen years to India and returned with Sanskrit texts, while poets Li Bai, Du Fu, and Wang Wei perfected classical lyric verse—and woodblock printing produced the world’s earliest dated printed book, the 868 *Diamond Sutra*.',
      },
      {
        heading: 'The An Lushan Rebellion and Late Tang Transformation',
        body: 'Tang’s dazzling confidence fractured in 755 when frontier general An Lushan launched a devastating eight-year civil war that depopulated northern plains and broke central control over regional military governors. Though Tang survived another 150 years, the empire turned more inward: in 845 Emperor Wuzong suppressed wealthy Buddhist monasteries and foreign faiths (including Nestorian Christianity) to reclaim tax revenue, and by 907 regional warlords ended the dynasty.',
      },
    ],
    pullQuote: {
      text: 'Before my bed the bright moon shines—I gaze up at the bright moon, then bow my head and think of home.',
      context: 'Li Bai’s “Quiet Night Thought” (8th century Tang lyric, public domain)',
      attribution: 'Li Bai (Tang Dynasty)',
    },
    keyQuestions: [
      {
        question: 'What made Tang Chang’an the most cosmopolitan city in the eighth-century world?',
        answer:
          'Home to roughly one million residents inside ordered rectangular wards and vibrant East and West Markets, Chang’an attracted Central Asian musicians, Persian artisans, Arab traders, Korean and Japanese students, and religious scholars from across Eurasia.',
      },
      {
        question: 'How did the 755 An Lushan Rebellion permanently change Tang China?',
        answer:
          'It broke the old equal-field tax system, forced the court to rely on southern commercial taxes and salt monopolies, empowered provincial warlords, and cooled Tang’s earlier openness toward foreign communities.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Cosmopolitan Tang: Openness, Print & Turning Point',
    diagramSubtitle:
      'Click each landmark from Silk Road Chang’an and the 781 Xi’an Stele to the 868 printed Diamond Sutra.',
    diagramNodes: [
      {
        id: 'cn7-changan',
        label: 'Cosmopolitan Chang’an',
        sublabel: 'Global hub of 1 million',
        yearLabel: '618–755 CE',
        accent: 'ochre',
        explanation:
          'Tang’s planned capital inspired the layouts of Japan’s Nara and Kyoto and welcomed Silla Korean students, Xuanzang’s Buddhist translators, and Silk Road envoys.',
        gombrichDetail:
          'In 635, Emperor Taizong welcomed Bishop Alopen’s Syriac Christians—honored on the 781 Xi’an Stele.',
      },
      {
        id: 'cn7-poetry',
        label: 'Li Bai, Du Fu & Wu Zetian',
        sublabel: 'Cultural zenith & exams',
        yearLabel: '690–770 CE',
        accent: 'terracotta',
        explanation:
          'Empress Wu Zetian expanded civil service examinations beyond aristocratic clans, while Tang poetry, tricolor ceramics, and calligraphy reached classic heights.',
        gombrichDetail:
          'Candidates were expected to compose polished poetry right inside the imperial examination halls.',
      },
      {
        id: 'cn7-anlushan',
        label: 'An Lushan Rebellion',
        sublabel: 'Catastrophic watershed',
        yearLabel: '755–763 CE',
        accent: 'slate',
        explanation:
          'Mutinous frontier armies shattered northern prosperity and forced a long shift toward private commerce, tea culture, and southern economic leadership.',
        gombrichDetail:
          'Du Fu’s moving war poems captured the human grief of ordinary families caught in the rebellion.',
      },
      {
        id: 'cn7-diamond',
        label: 'Woodblock Diamond Sutra',
        sublabel: 'Earliest dated printed book',
        yearLabel: '868 CE',
        accent: 'forest',
        explanation:
          'Discovered in the Dunhuang oasis cave library, this crisp woodblock-printed Buddhist scroll proves mass printing was thriving in Tang China centuries before Europe.',
        gombrichDetail:
          'Woodblock printing exploded in the following Song dynasty, slashing book prices across China.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Tang made China the cultural beacon of East Asia, leaving a legacy of poetry, woodblock print, and Silk Road memory.',
      nodes: [],
    },
    connectedThreads: [
      'cn-outside-world',
      'cn-three-teachings',
      'cn-invention-trade',
    ],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (635 Chang’an & 781 Xi’an Stele)',
        description:
          'Explore Stops 1 and 2 of the cross-module thread linking Tang Chang’an to the Church of the East.',
      },
    ],
  },
  {
    number: 8,
    title: 'Song Dynasty: Printing, Gunpowder, and the Examination System',
    dateLabel: '960 – 1279 CE',
    startYear: 960,
    endYear: 1279,
    era: 'cn-medieval-golden',
    primaryRegion: 'technology-trade',
    themes: ['inventions-scripts', 'philosophy-ideas', 'trade-migrations'],
    summary:
      'Militarily smaller than Han or Tang, the Song dynasty sparked an astonishing commercial, scientific, and urban revolution. Woodblock and movable-type printing, the magnetic mariner’s compass, gunpowder weapons, paper money, vibrant merchant cities at Kaifeng and Hangzhou, and Zhu Xi’s Neo-Confucian civil service exams reshaped East Asia—and eventually the whole world.',
    narrativeBlocks: [
      {
        heading: 'Meritocratic Exams and an Urban Commercial Revolution',
        body: 'Determined to curb rogue generals after Tang’s fall, Song founders placed civilian scholar-officials firmly above the military and expanded anonymous, strictly graded civil service examinations. Affordable woodblock-printed books—and Bi Sheng’s clay movable type (c. 1040s)—flooded bookstores in Kaifeng and Hangzhou. Fast-ripening Champa rice doubled harvests, iron foundries burned coal at industrial scale, and Sichuan merchants pioneered the world’s first paper currency (*jiaozi*) to finance bustling night markets and canal shipping.',
      },
      {
        heading: 'Compass, Gunpowder, Neo-Confucianism, and Southern Song',
        body: 'Song polymaths like Shen Kuo described magnetic needle compasses for sea navigation, while military engineers developed gunpowder bombs, fire-lances, and rockets against northern Liao, Jin, and Mongol cavalry. Even after Jurchen Jin armies captured Kaifeng in 1127, the Southern Song rebuilt an even wealthier maritime capital at Hangzhou. Simultaneously, philosopher Zhu Xi synthesized Confucian ethics with Buddhist and Daoist metaphysics into Neo-Confucianism—becoming the core examination orthodoxy across China and later Joseon Korea for seven centuries.',
      },
    ],
    pullQuote: {
      text: 'Printing, gunpowder, and the magnetic compass—all brought to practical power in Song China—would go on to transform the entire globe.',
      context: 'Echoing Francis Bacon’s later recognition of the three world-changing inventions',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'How did the Song examination system keep grading remarkably fair?',
        answer:
          'Examiners sealed applicants’ names and had clerks recopy every essay in neutral handwriting so wealthy families could not bribe graders or signal identity through calligraphy.',
      },
      {
        question: 'Why did Hangzhou thrive even after the Song lost all of northern China in 1127?',
        answer:
          'Anchored on the rich Yangtze delta and sea lanes to Southeast Asia and the Indian Ocean, Southern Song shifted from Silk Road caravans to compass-guided maritime trade in porcelain, silk, and tea.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Song Revolution in Technology, Economy & Thought',
    diagramSubtitle:
      'Click each breakthrough to inspect how print, navigation, gunpowder, paper money, and exams converged.',
    diagramNodes: [
      {
        id: 'cn8-print',
        label: 'Printing & Examinations',
        sublabel: 'Woodblock boom & Bi Sheng',
        yearLabel: '960–1279 CE',
        accent: 'ochre',
        explanation:
          'Widespread printing democratized classics, farming manuals, and medical texts while anonymous civil exams built a literate scholar-official meritocracy.',
        gombrichDetail:
          'Bi Sheng’s ceramic movable type (c. 1041–1048) preceded Goryeo Korea’s bronze movable type by nearly two centuries.',
      },
      {
        id: 'cn8-money',
        label: 'Paper Money & Cities',
        sublabel: 'Kaifeng & Hangzhou markets',
        yearLabel: '11th–13th c.',
        accent: 'forest',
        explanation:
          'Government-backed paper notes (*jiaozi*), double-cropped Champa rice, and coal-fired steel smelters fueled million-person commercial metropolises.',
        gombrichDetail:
          'Zhang Zeduan’s famous scroll *Along the River During the Qingming Festival* captures Kaifeng’s vibrant bridge shops and restaurants.',
      },
      {
        id: 'cn8-weapons',
        label: 'Compass & Gunpowder',
        sublabel: 'Ocean ships & fire weapons',
        yearLabel: '11th–13th c.',
        accent: 'terracotta',
        explanation:
          'Watertight-bulkhead junks guided by magnetic compasses traded to the Persian Gulf, while Song defenders deployed gunpowder bombs and early gun barrels against Mongol sieges.',
        gombrichDetail:
          'Mongol conquests carried Song gunpowder formulas rapidly westward to the Middle East and Europe.',
      },
      {
        id: 'cn8-zhuxi',
        label: 'Zhu Xi’s Neo-Confucianism',
        sublabel: 'Four Books orthodoxy',
        yearLabel: '1130–1200 CE',
        accent: 'slate',
        explanation:
          'Zhu Xi reinterpreted Confucian self-cultivation around cosmic principle (*li*) and vital energy (*qi*), selecting the Four Books as China’s examination canon.',
        gombrichDetail:
          'Neo-Confucianism also became the ideological foundation of Korea’s Joseon dynasty after 1392.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Song China pioneered the technological and commercial building blocks of the early modern world.',
      nodes: [],
    },
    connectedThreads: [
      'cn-invention-trade',
      'cn-three-teachings',
      'cn-dynasty-cycle',
    ],
  },
  {
    number: 9,
    title: 'Yuan Dynasty: Mongol Rule',
    dateLabel: '1271 – 1368 CE',
    startYear: 1271,
    endYear: 1368,
    era: 'cn-medieval-golden',
    primaryRegion: 'war-foreign-contact',
    themes: ['empires-conquests', 'trade-migrations', 'religion-belief'],
    summary:
      'After decades of fierce Song resistance, Kublai Khan conquered all of China and proclaimed the Yuan dynasty from Dadu (modern Beijing), integrating China into the vast trans-Eurasian Mongol Empire. Under this *Pax Mongolica*, paper money, postal relays, blue-and-white porcelain, and dramatic theater flourished alongside travelers from across Eurasia—including Marco Polo, Ibn Battuta, and Franciscan friars in 1294.',
    narrativeBlocks: [
      {
        heading: 'Kublai Khan, Beijing, and the Pax Mongolica',
        body: 'Grandson of Genghis Khan, Kublai adopted Chinese dynastic rituals in 1271, finally toppled Southern Song in 1279, and built a magnificent northern capital at Dadu (today’s Beijing), extending the Grand Canal straight to its gates. Because Mongol khanates spanned from Korea to Russia and Persia, merchants, Persian astronomers, Arab physicians, Venetian Marco Polo, Moroccan Ibn Battuta, and Franciscan archbishop John of Montecorvino (arriving 1294) traveled safely along imperial horse-relay highways (*yam*).',
      },
      {
        heading: 'Ethnic Hierarchy, Vernacular Drama, and Red Turban Revolt',
        body: 'Yet Mongol rule never fully healed ethnic resentment. Yuan officials organized society into four legal tiers—placing Mongols and Central/West Asian administrators (*Semu*) above northern Chinese and southern former Song subjects—and suspended civil service exams for decades. Sidelined Chinese scholars poured their brilliance into vernacular novels and Yuan *zaju* musical theater. By the 1350s, Yellow River floods, paper-money inflation, plague outbreaks, and Red Turban peasant armies swept the Yuan back onto the steppe in 1368.',
      },
    ],
    pullQuote: {
      text: 'The Khan’s sealed mulberry-bark paper notes pass everywhere as freely as pure gold.',
      context: 'Based on thirteenth-century travelers’ awe at Yuan national paper currency',
      attribution: 'Yuan Era Accounts',
    },
    keyQuestions: [
      {
        question: 'How did Mongol rule paradoxically connect China more closely to Europe and the Islamic world?',
        answer:
          'Unified Mongol security across Eurasia opened overland caravan and diplomatic corridors, carrying Chinese printing, gunpowder, and cobalt-glazed porcelain west while bringing Persian astronomy, Islam, and Franciscan Christians to Beijing.',
      },
      {
        question: 'Why did Yuan China experience a golden age of popular theater despite political tension?',
        answer:
          'When civil service exams were suspended until 1315, educated Chinese writers turned from official essays to lively urban stage plays (*zaju*) written in everyday spoken language.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'China Inside the Trans-Eurasian Mongol Empire (1271–1368)',
    diagramSubtitle:
      'Inspect how Beijing’s rise, Eurasian travel, and ethnic tensions shaped the century of Yuan rule.',
    diagramNodes: [
      {
        id: 'cn9-dadu',
        label: 'Kublai & Dadu (Beijing)',
        sublabel: 'New northern imperial capital',
        yearLabel: '1271–1279',
        accent: 'terracotta',
        explanation:
          'Kublai Khan unified north and south China for the first time in three centuries and made Beijing the political anchor of China for most of the next 750 years.',
        gombrichDetail:
          'He extended the Grand Canal directly north to supply Beijing with southern rice.',
      },
      {
        id: 'cn9-travelers',
        label: 'Pax Mongolica Crossroads',
        sublabel: 'Marco Polo & 1294 Franciscans',
        yearLabel: '1275–1345',
        accent: 'ochre',
        explanation:
          'Imperial relay stations welcomed Venetian merchants, Persian scientists, and Franciscan John of Montecorvino, who built churches in Beijing in 1294.',
        gombrichDetail:
          'Persian cobalt imported along Mongol networks enabled Jingdezhen kilns to invent iconic blue-and-white porcelain.',
      },
      {
        id: 'cn9-culture',
        label: 'Four Tiers & Yuan Drama',
        sublabel: 'Social hierarchy & stage art',
        yearLabel: '1280s–1350s',
        accent: 'slate',
        explanation:
          'Legal preferences for Mongols and Central Asians bred resentment, yet sidelined Chinese literati created beloved operas and early vernacular fiction.',
        gombrichDetail:
          'Mongol failures in naval invasions of Japan (1274, 1281) and Java also strained Yuan treasuries.',
      },
      {
        id: 'cn9-fall',
        label: 'Floods & Red Turbans',
        sublabel: 'Inflation & peasant rebellion',
        yearLabel: '1351–1368',
        accent: 'forest',
        explanation:
          'Crippling Yellow River floods, unchecked paper-money printing, and millenarian rebellions collapsed Yuan rule; rebel monk-soldier Zhu Yuanzhang founded Ming in 1368.',
        gombrichDetail:
          'Mongol remnants retreated north as the Northern Yuan, remaining a frontier challenge throughout the Ming era.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Yuan rule linked China across Eurasia as never before—and set Beijing permanently at the center of Chinese statecraft.',
      nodes: [],
    },
    connectedThreads: ['cn-outside-world', 'cn-dynasty-cycle'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (1294 Franciscans in Yuan Beijing)',
        description:
          'Follow Stop 3 of the cross-module thread detailing John of Montecorvino’s mission to Beijing.',
      },
    ],
  },
  {
    number: 10,
    title: 'Ming Dynasty: Restoration and the Treasure Fleets',
    dateLabel: '1368 – 1644 CE',
    startYear: 1368,
    endYear: 1644,
    era: 'cn-late-imperial',
    primaryRegion: 'dynasties-politics',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Orphaned peasant rebel Zhu Yuanzhang drove out the Mongols to establish the native Han Ming dynasty (1368–1644). Ming emperors built the Forbidden City and the stone Great Wall we see today, dispatched Admiral Zheng He’s colossal Indian Ocean Treasure Fleets (1405–1433), and later navigated global silver trade and intellectual encounters with Jesuit Matteo Ricci before falling to rebellion and Manchu conquest.',
    narrativeBlocks: [
      {
        heading: 'From Nanjing to Beijing and Zheng He’s Ocean Voyages',
        body: 'Ming founder Zhu Yuanzhang (Hongwu Emperor) restored Confucian exams and farm recovery from Nanjing; his son, the Yongle Emperor, moved the capital back to Beijing, raising the majestic Forbidden City. Between 1405 and 1433, Yongle sent Muslim eunuch admiral Zheng He on seven breathtaking Indian Ocean expeditions—commanding hundreds of multi-masted ships and 27,000 sailors to Southeast Asia, India, Arabia, and East Africa, returning with diplomats and a giraffe. Soon after, facing renewed Mongol raids along the northern steppe, Ming courts halted costly ocean fleets and fortified the brick-and-stone Great Wall.',
      },
      {
        heading: 'Global Silver, Matteo Ricci, and Late Ming Crisis',
        body: 'Even without state armadas, sixteenth-century Ming China stood at the engine-room of the emerging global economy: silver mined in Japan and Spanish America (via Manila) flowed into China to pay for Ming porcelain, silk, and tea, fueling printing, novels (*Journey to the West*), and philosopher Wang Yangming’s teachings. In 1601, Italian Jesuit Matteo Ricci won imperial permission to settle in Beijing, sharing European astronomy and world maps—books soon carried onward to Korea. Yet Little Ice Age droughts, fiscal exhaustion after defending Korea in the 1592–1598 Imjin War, and peasant rebel Li Zicheng’s capture of Beijing ended Ming in 1644.',
      },
    ],
    pullQuote: {
      text: 'We have traversed more than one hundred thousand li of immense water spaces and beheld waves like mountains rising to the sky.',
      context: 'Admiral Zheng He’s 1431 Changle inscription commemorating the Treasure Voyages (public domain)',
      attribution: 'Zheng He (1431)',
    },
    keyQuestions: [
      {
        question: 'Why did the Ming court cancel Zheng He’s voyages after 1433?',
        answer:
          'Unlike European voyages chasing spices or colonies, Zheng He’s state fleets were costly diplomatic prestige missions; once Mongol threats surged on the northern frontier and the Grand Canal was repaired, Confucian officials redirected funds to northern land defense.',
      },
      {
        question: 'How was late Ming China tied into global trade despite official sea bans?',
        answer:
          'China converted taxes into silver (“Single Whip” reform), drawing enormous flows of Japanese and New World silver into coastal Fujian and Guangzhou in exchange for Ming silk and Jingdezhen porcelain.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Ming Grandeur: Ocean Voyages, Great Wall & Global Silver',
    diagramSubtitle:
      'Click each landmark from Zheng He’s fleets and the Forbidden City to Matteo Ricci and 1644.',
    diagramNodes: [
      {
        id: 'cn10-zhenghe',
        label: 'Zheng He’s Treasure Fleets',
        sublabel: 'Seven Indian Ocean voyages',
        yearLabel: '1405–1433',
        accent: 'forest',
        explanation:
          'Huge Ming armadas sailed to Malacca, Calicut, Hormuz, and East Africa—nearly a century before Vasco da Gama entered the Indian Ocean.',
        gombrichDetail:
          'After 1433, the Ming court shifted decisively from maritime projection to landward frontier security.',
      },
      {
        id: 'cn10-wall',
        label: 'Forbidden City & Stone Wall',
        sublabel: 'Beijing’s monumental frame',
        yearLabel: '1420–1600s',
        accent: 'terracotta',
        explanation:
          'Yongle constructed Beijing’s Forbidden City, while later Ming rulers rebuilt the northern border defenses in durable brick and watchtowers.',
        gombrichDetail:
          'Almost all of the dramatic crenellated Great Wall standing near Beijing today is Ming stonework.',
      },
      {
        id: 'cn10-ricci',
        label: 'Silver Trade & Matteo Ricci',
        sublabel: 'Global economy & science dialogue',
        yearLabel: '1570–1610',
        accent: 'ochre',
        explanation:
          'Global silver fueled commercial cities and popular novels, while Jesuit Matteo Ricci collaborated with Ming scholar Xu Guangqi on Euclid’s geometry and astronomy.',
        gombrichDetail:
          'Korean envoys brought Ricci’s Chinese treatises home from Beijing in the early 1600s.',
      },
      {
        id: 'cn10-1644',
        label: 'Crisis & Fall of Ming',
        sublabel: 'Drought, rebel & Manchu entry',
        yearLabel: '1644 CE',
        accent: 'slate',
        explanation:
          'Imjin War debts, severe droughts, and tax riots let rebel Li Zicheng enter Beijing; Ming general Wu Sangui then opened Shanhai Pass to Manchu armies.',
        gombrichDetail:
          'Ming’s fall launched China’s final imperial dynasty—the Manchu Qing.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Ming China combined maritime reach, monumental architecture, and booming private commerce before climatic and fiscal storms broke it.',
      nodes: [],
    },
    connectedThreads: [
      'cn-outside-world',
      'cn-dynasty-cycle',
      'cn-invention-trade',
    ],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (Matteo Ricci 1582–1601 & Books to Korea)',
        description:
          'Explore Stops 4 and 5 connecting Ming Beijing directly to Joseon Korea’s Silhak scholars.',
      },
      {
        moduleId: 'korea',
        chapterNumber: 8,
        label: 'Meanwhile in Korea: Imjin War & Admiral Yi Sun-sin (Ch. 8)',
        description:
          'See Ming China’s huge military intervention defending Korea against Hideyoshi (1592–1598).',
      },
    ],
  },
  {
    number: 11,
    title: 'Qing Dynasty: The Last Empire',
    dateLabel: '1644 – 1911 CE',
    startYear: 1644,
    endYear: 1911,
    era: 'cn-late-imperial',
    primaryRegion: 'dynasties-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'trade-migrations'],
    summary:
      'In 1644, disciplined Manchu Banner armies from northeast Manchuria entered Beijing and built China’s final and largest land empire—the Qing dynasty. Under the remarkable Kangxi, Yongzheng, and Qianlong emperors, Qing China doubled its territory across Inner Asia, tripled its population past 300 million, and stood as the world’s largest economy before nineteenth-century crises hit.',
    narrativeBlocks: [
      {
        heading: 'The High Qing Zenith: Kangxi, Yongzheng, and Qianlong',
        body: 'Balancing Manchu military vigor with respectful mastery of Confucian governance, the three great eighteenth-century rulers—Kangxi (r. 1661–1722), Yongzheng (r. 1722–1735), and Qianlong (r. 1735–1796)—oversaw nearly 140 years of internal peace and expansion. Qing armies brought Taiwan, Mongolia, Tibet, and Xinjiang into a vast multi-ethnic empire, while scholars compiled monumental encyclopedias and Cao Xueqin penned *Dream of the Red Chamber*. New World crops like sweet potatoes, maize, and peanuts fed a soaring population.',
      },
      {
        heading: 'Canton Trade, Inner Strains, and the 1793 Turning Point',
        body: 'In 1793, when British envoy Lord Macartney sailed to Beijing requesting expanded trade and a permanent embassy, the aging Qianlong Emperor politely replied that China already possessed everything it needed and kept European merchants restricted to Guangzhou’s licensed Canton system. Yet beneath that glittering surface, corruption under court favorite Heshen, shrinking farmland per peasant, and White Lotus uprisings signaled looming strain—just as industrializing Europe began shifting global military power.',
      },
    ],
    pullQuote: {
      text: 'Our Celestial Empire possesses all things in prolific abundance and lacks no product within its own borders.',
      context: 'Qianlong Emperor’s 1793 letter to Britain’s King George III (public domain)',
      attribution: 'Qianlong Emperor (1793)',
    },
    keyQuestions: [
      {
        question: 'How did a relatively small Manchu minority successfully govern hundreds of millions of Han Chinese?',
        answer:
          'Qing emperors kept distinct Manchu Banner garrisons and required the queue hairstyle as a loyalty symbol, yet simultaneously mastered classical Chinese, patronized Neo-Confucian exams, kept taxes moderate, and shared cabinet posts between Manchus and Han officials.',
      },
      {
        question: 'Why did rapid eighteenth-century population growth eventually strain the Qing state?',
        answer:
          'China’s population tripled from roughly 150 million to over 400 million by 1850 without a matching expansion in official bureaucracy or arable land—leaving millions vulnerable to floods, landlessness, and rebellion.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Multi-Ethnic Architecture of High Qing China',
    diagramSubtitle:
      'Click each pillar to see how Manchu rulers expanded China’s modern borders and managed prosperity—and hidden pressure.',
    diagramNodes: [
      {
        id: 'cn11-manchu',
        label: 'Manchu–Han Dual Rule',
        sublabel: 'Banners & Confucian exams',
        yearLabel: '1644–1722',
        accent: 'slate',
        explanation:
          'Kangxi won over skeptical Chinese scholars by sponsoring massive dictionaries, touring the Grand Canal, and keeping Ming administrative stability intact.',
        gombrichDetail:
          'Kangxi also welcomed Jesuit astronomers at court—until the papal Chinese Rites ban strained relations.',
      },
      {
        id: 'cn11-frontier',
        label: 'Inner Asian Expansion',
        sublabel: 'Taiwan, Tibet, Mongolia, Xinjiang',
        yearLabel: '1683–1759',
        accent: 'terracotta',
        explanation:
          'Qing rulers governed flexibly as Confucian emperors to Han subjects, Khans to Mongols, and Buddhist patrons to Tibet—shaping the geographic outline of modern China.',
        gombrichDetail:
          'The 1689 Treaty of Nerchinsk with Russia was China’s first diplomatic border treaty with a European power.',
      },
      {
        id: 'cn11-boom',
        label: '300M+ Demographic Boom',
        sublabel: 'New crops & Canton trade',
        yearLabel: '1700–1796',
        accent: 'forest',
        explanation:
          'Maize, sweet potatoes, peaceful markets, and booming tea and porcelain exports from Guangzhou made High Qing the world’s largest single economy.',
        gombrichDetail:
          'In 1784, Korean scholar Yi Seung-hun traveled to Qing Beijing and brought Catholic baptism back to Joseon.',
      },
      {
        id: 'cn11-strain',
        label: 'Hidden Cracks After 1796',
        sublabel: 'Land hunger & White Lotus',
        yearLabel: '1796–1838',
        accent: 'ochre',
        explanation:
          'Overpopulation, silted Yellow River dikes, bureaucratic corruption, and silver outflows from illegal opium imports eroded Qing resilience right before 1839.',
        gombrichDetail:
          'Within one generation of Qianlong’s confident 1793 letter, British steam gunboats would shatter Canton’s walls.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'High Qing built China’s vast multi-ethnic scale, yet its very population boom and fiscal rigidity left it exposed to industrial imperialism.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-outside-world'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (1784 Yi Seung-hun baptised in Qing Beijing)',
        description:
          'See Stop 6 showing how Korean envoys in Qing Beijing sparked Korea’s first Catholic community.',
      },
    ],
  },
  {
    number: 12,
    title: 'Opium Wars and the Unequal Treaties',
    dateLabel: '1839 – 1860 CE',
    startYear: 1839,
    endYear: 1860,
    era: 'cn-late-imperial',
    primaryRegion: 'war-foreign-contact',
    themes: ['empires-conquests', 'trade-migrations'],
    summary:
      'To reverse Britain’s silver deficit buying Chinese tea, British merchants smuggled huge quantities of Indian-grown opium into Guangzhou. When Commissioner Lin Zexu destroyed 20,000 chests of illegal opium in 1839, Britain launched the First Opium War (1839–1842), imposing the Treaty of Nanjing—opening treaty ports, ceding Hong Kong, and beginning China’s “Century of Humiliation.”',
    narrativeBlocks: [
      {
        heading: 'Silver, Opium, and Iron Steam Gunboats (1839–1842)',
        body: 'British appetite for Chinese tea drained British silver reserves into Guangzhou until the East India Company and private traders began selling Indian opium along China’s coast. By the 1830s, addiction spread across every social class and silver drained out of China, disrupting peasant taxes. Appointed to halt the drug trade, upright official Lin Zexu appealed morally to Queen Victoria and dissolved over a thousand tons of confiscated opium in lime-salt trenches at Humen (1839). Britain responded with steam-powered ironclad warships like the *Nemesis*, outranging Qing coastal forts and forcing the 1842 Treaty of Nanjing.',
      },
      {
        heading: 'Treaty Ports, the Second Opium War, and the Summer Palace',
        body: 'The Treaty of Nanjing ceded Hong Kong Island to Britain, opened five treaty ports (including Shanghai and Guangzhou), capped China’s own customs tariffs, and granted foreigners “extraterritoriality” (immunity from Chinese courts). When disputes escalated into the Second Opium War (1856–1860), British and French forces marched into Beijing, looted and burned the magnificent Old Summer Palace (*Yuanmingyuan*), legalized the opium trade, and forced Qing China to open interior rivers and diplomatic legations in Beijing.',
      },
    ],
    pullQuote: {
      text: 'Suppose merchants from another country brought opium to sell in Britain—would your sovereign permit it?',
      context: 'From Commissioner Lin Zexu’s famous 1839 open letter to Queen Victoria (paraphrased)',
      attribution: 'Lin Zexu (1839)',
    },
    keyQuestions: [
      {
        question: 'Why are the 1842 and 1858–1860 agreements known as “Unequal Treaties”?',
        answer:
          'China granted one-sided concessions—fixed low tariffs, foreign legal immunity (extraterritoriality), ceded territory like Hong Kong, and automatic “most-favored-nation” privileges to every Western power—while receiving no reciprocal rights abroad.',
      },
      {
        question: 'How did the Opium Wars expose a sudden military gap between Britain and Qing China?',
        answer:
          'Industrial steam-powered shallow-draft gunboats and rifled artillery allowed a relatively small British expeditionary fleet to sail straight up the Yangtze River and cut the Grand Canal grain lifeline.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Tea Deficit to the Unequal Treaty System (1839–1860)',
    diagramSubtitle:
      'Trace the economic chain reaction that shattered Qing China’s maritime sovereignty.',
    diagramNodes: [
      {
        id: 'cn12-opium',
        label: 'Tea vs. Opium Trade',
        sublabel: 'Silver flow reverses',
        yearLabel: '1820s–1838',
        accent: 'ochre',
        explanation:
          'Illegal Indian opium sales reversed Britain’s silver deficit, causing widespread addiction and severe monetary inflation inside Qing China.',
        gombrichDetail:
          'Peasants paid taxes in silver while earning copper coins—so silver outflows doubled real farm tax burdens.',
      },
      {
        id: 'cn12-lin',
        label: 'Lin Zexu at Humen',
        sublabel: '20,000 chests destroyed',
        yearLabel: 'June 1839',
        accent: 'forest',
        explanation:
          'Commissioner Lin confiscated foreign opium stockpiles and destroyed them publicly—prompting British Parliament to vote narrowly for war.',
        gombrichDetail:
          'Lin also quietly commissioned translations of Western geography to understand the outside world.',
      },
      {
        id: 'cn12-nanjing',
        label: 'Treaty of Nanjing',
        sublabel: 'Hong Kong & 5 treaty ports',
        yearLabel: '1842 CE',
        accent: 'terracotta',
        explanation:
          'China ceded Hong Kong, paid heavy indemnities, surrendered tariff autonomy, and opened Shanghai—soon becoming East Asia’s largest international port.',
        gombrichDetail:
          'The United States and France quickly negotiated matching unequal treaties in 1844.',
      },
      {
        id: 'cn12-1860',
        label: 'Second War & Summer Palace',
        sublabel: 'Beijing entered; interior opened',
        yearLabel: '1856–1860',
        accent: 'slate',
        explanation:
          'Anglo-French troops burned the Old Summer Palace and imposed the Treaties of Tianjin and Beijing, opening inland waterways and permanent embassies.',
        gombrichDetail:
          'Simultaneously, Russia leveraged Qing weakness to annex vast lands north of the Amur River.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Industrial naval firepower turned a trade conflict into a century-long crisis of Chinese sovereignty.',
      nodes: [],
    },
    connectedThreads: ['cn-outside-world', 'cn-dynasty-cycle'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (1846 Martyrdom amid Opium War turbulence)',
        description:
          'Compare Qing China’s Opium War treaties with Joseon Korea’s simultaneous fear of foreign intrusion.',
      },
    ],
  },
  {
    number: 13,
    title: 'Taiping Rebellion and Self-Strengthening',
    dateLabel: '1850 – 1895 CE',
    startYear: 1850,
    endYear: 1895,
    era: 'cn-late-imperial',
    primaryRegion: 'war-foreign-contact',
    themes: ['religion-belief', 'empires-conquests', 'inventions-scripts'],
    summary:
      'While facing foreign gunboats, Qing China was nearly toppled from within by the Taiping Rebellion (1850–1864)—history’s deadliest civil war, led by vision-inspired failed exam candidate Hong Xiuquan, claiming 20 million or more lives. After crushing the Taipings, regional statesmen like Zeng Guofan and Li Hongzhang launched the “Self-Strengthening” drive to build shipyards and factories—until defeat by Meiji Japan in 1895 exposed its limits.',
    narrativeBlocks: [
      {
        heading: 'The Taiping Heavenly Kingdom (1850–1864)',
        body: 'Disillusioned after repeatedly failing the Confucian exams, Guangxi schoolteacher Hong Xiuquan read Christian missionary tracts, experienced ecstatic visions, and proclaimed himself the younger brother of Jesus called to overthrow the “Manchu demons.” His Taiping movement rallied landless peasants with radical pledges—equal land sharing, bans on footbinding and opium, and women’s military units—capturing Nanjing in 1853 as its capital. After fourteen catastrophic years of total war across central China, Han provincial armies led by Zeng Guofan finally retook Nanjing in 1864.',
      },
      {
        heading: 'Self-Strengthening and the Shock of 1895',
        body: 'Shaken by both internal revolt and foreign artillery, Qing reformers Zeng Guofan, Li Hongzhang, and Zuo Zongtang launched the “Self-Strengthening Movement” (*Ziqiang*), guided by the motto “Chinese learning as essence, Western learning for practical use.” They founded Jiangnan Arsenal, Fuzhou Shipyard, telegraph lines, coal mines, and the Beiyang Steam Fleet while sending young Chinese students to America. Yet court conservatism under Empress Dowager Cixi and fragmented provincial finances meant China’s new navy was crushed in the 1894–1895 First Sino-Japanese War—ceding Taiwan to Japan and shattering confidence in partial reform.',
      },
    ],
    pullQuote: {
      text: 'Chinese learning for fundamental principles; Western learning for practical application.',
      context: 'Guiding slogan (*ti-yong*) of China’s late-Qing Self-Strengthening reformers',
      attribution: 'Self-Strengthening Motto',
    },
    keyQuestions: [
      {
        question: 'Why was the Taiping Rebellion such a devastating turning point for the Qing dynasty?',
        answer:
          'It killed at least 20 million people, devastated China’s richest Yangtze provinces, and forced Beijing to rely on regional Han armies and local commercial taxes—permanently shifting military power away from the Manchu center.',
      },
      {
        question: 'Why did Japan defeat China in 1895 even though China had built modern warships?',
        answer:
          'Meiji Japan transformed its entire educational, fiscal, and political system into a unified nation-state, whereas Qing Self-Strengthening built isolated arsenals without national political reform or unified military command.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Civil Cataclysm and Partial Modernization (1850–1895)',
    diagramSubtitle:
      'Trace how the Taiping war forced industrial experiments that met their ultimate test in 1895.',
    diagramNodes: [
      {
        id: 'cn13-taiping',
        label: 'Taiping Heavenly Kingdom',
        sublabel: 'Nanjing capital & radical vision',
        yearLabel: '1850–1864',
        accent: 'terracotta',
        explanation:
          'Hong Xiuquan’s mass movement blended biblical ideas with anti-Manchu revolt and egalitarian land proposals, holding China’s rich Yangtze heartland for eleven years.',
        gombrichDetail:
          'Its suppression by Zeng Guofan’s Xiang Army saved the Qing throne at tremendous human and financial cost.',
      },
      {
        id: 'cn13-arsenals',
        label: 'Self-Strengthening Arsenals',
        sublabel: 'Shipyards, telegraphs & mines',
        yearLabel: '1861–1894',
        accent: 'forest',
        explanation:
          'Reform officials built modern arsenals in Shanghai and Fuzhou, translated Western science textbooks, and launched steamship shipping lines.',
        gombrichDetail:
          'However, court politics diverted naval modernization funds—even to renovate Beijing’s Summer Palace.',
      },
      {
        id: 'cn13-1895',
        label: 'Sino-Japanese War Shock',
        sublabel: 'Treaty of Shimonoseki',
        yearLabel: '1894–1895',
        accent: 'slate',
        explanation:
          'Fought over influence in Korea, the war ended with Japan destroying the Beiyang Fleet, taking Taiwan, and demanding a massive indemnity.',
        gombrichDetail:
          'Defeat by smaller neighbor Japan shocked Chinese intellectuals far more deeply than earlier Western wars—igniting calls for constitutional and revolutionary change.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Buying ships and rifles without reforming politics proved insufficient when tested in 1895.',
      nodes: [],
    },
    connectedThreads: ['cn-outside-world', 'cn-dynasty-cycle', 'cn-three-teachings'],
    crossModuleLinks: [
      {
        moduleId: 'korea',
        chapterNumber: 9,
        label: 'Meanwhile in Korea: Donghak Uprising & Opening (Ch. 9)',
        description:
          'See how Korea’s 1894 Donghak peasant rebellion triggered the First Sino-Japanese War.',
      },
    ],
  },
  {
    number: 14,
    title: 'Fall of the Empire and the Republic',
    dateLabel: '1895 – 1928 CE',
    startYear: 1895,
    endYear: 1928,
    era: 'cn-modern-china',
    primaryRegion: 'dynasties-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    summary:
      'After the aborted Hundred Days’ Reform (1898) and the Boxer Uprising (1900), Qing China abolished its 1,300-year examination system in 1905—yet reform came too late. The 1911 Xinhai Revolution toppled two millennia of imperial monarchy, launching the Republic of China, followed by warlord fragmentation and the electrifying 1919 May Fourth cultural awakening.',
    narrativeBlocks: [
      {
        heading: 'From the Boxer Crisis to the 1911 Xinhai Revolution',
        body: 'In 1898, young Guangxu Emperor and scholar Kang Youwei attempted a sweeping Hundred Days’ Reform until Empress Dowager Cixi halted it by palace coup. Two years later, anti-foreign Boxer militias besieged Beijing’s legations, triggering an Eight-Nation foreign occupation and crushing indemnities. Desperate, the Qing belatedly abolished classical civil exams in 1905 and drafted constitutional assemblies. Yet when an accidental bomb blast sparked an army mutiny in Wuchang on October 10, 1911, province after province declared independence; the boy emperor Puyi abdicated in February 1912, and revolutionary visionary Sun Yat-sen briefly became provisional president of the new Republic.',
      },
      {
        heading: 'Warlords, May Fourth, and New Ideologies',
        body: 'To prevent civil war, Sun yielded the presidency to strongman general Yuan Shikai, whose failed bid to crown himself emperor plunged China into a decade of competing regional warlords after 1916. Out of frustration surged a brilliant intellectual renaissance: on May 4, 1919, Beijing students marched against the Versailles Treaty’s transfer of German-held Shandong to Japan—championing “Mr. Science and Mr. Democracy,” plain spoken vernacular writing (*baihua*) led by Hu Shi and novelist Lu Xun, women’s rights, and two rival modern parties: the restructured Nationalist Party (GMD) and the newly founded Chinese Communist Party (1921).',
      },
    ],
    pullQuote: {
      text: 'The revolution has not yet succeeded; comrades must still strive onward.',
      context: 'Sun Yat-sen’s 1925 political testament on the unfinished quest for a unified republic',
      attribution: 'Sun Yat-sen (1925)',
    },
    keyQuestions: [
      {
        question: 'Why was abolishing the imperial examinations in 1905 a point of no return for the Qing?',
        answer:
          'For over a millennium, the exams tied China’s educated gentry directly to the throne; ending them created a new generation of modern-school students and officers who looked to nationalism and republics rather than imperial loyalty.',
      },
      {
        question: 'What made the 1919 May Fourth Movement both political and cultural?',
        answer:
          'Triggered by foreign betrayal at Versailles, it also transformed everyday Chinese culture—replacing archaic classical prose with modern vernacular literature (*baihua*), questioning patriarchal norms, and launching modern student activism.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'End of Two Millennia of Emperors (1895–1928)',
    diagramSubtitle:
      'Follow the dramatic arc from the 1900 Boxer crisis and 1911 Revolution to May Fourth and the Northern Expedition.',
    diagramNodes: [
      {
        id: 'cn14-boxer',
        label: '1898 Reform & 1900 Boxers',
        sublabel: 'Imperial authority crumbles',
        yearLabel: '1898–1905',
        accent: 'terracotta',
        explanation:
          'After conservative backlash and the Eight-Nation intervention in Beijing, the Qing court belatedly ended the 1,300-year examination system in 1905.',
        gombrichDetail:
          'Young Chinese reformers flocked to Tokyo, Europe, and modern Shanghai newspapers to debate constitutional futures.',
      },
      {
        id: 'cn14-1911',
        label: '1911 Xinhai Revolution',
        sublabel: 'Sun Yat-sen & Republic born',
        yearLabel: '1911–1912',
        accent: 'ochre',
        explanation:
          'Wuchang’s garrison uprising toppled the Qing dynasty, ending imperial monarchy begun by Qin Shi Huang in 221 BCE.',
        gombrichDetail:
          'Sun Yat-sen’s “Three Principles of the People” articulated nationalism, democracy, and people’s livelihood.',
      },
      {
        id: 'cn14-may4',
        label: 'May Fourth Awakening',
        sublabel: 'Vernacular literature & activism',
        yearLabel: 'May 4, 1919',
        accent: 'forest',
        explanation:
          'Protesting Versailles just two months after Korea’s March First Movement, Chinese students championed science, democracy, women’s emancipation, and vernacular writing.',
        gombrichDetail:
          'Lu Xun’s sharp short stories exposed the weight of stale custom while giving modern Chinese fiction its voice.',
      },
      {
        id: 'cn14-north',
        label: 'Northern Expedition',
        sublabel: 'GMD & CCP split in 1927',
        yearLabel: '1926–1928',
        accent: 'slate',
        explanation:
          'Chiang Kai-shek’s Nationalist army defeated major warlords to set a new capital at Nanjing—but violently purged its Communist allies in Shanghai in 1927.',
        gombrichDetail:
          'Surviving Communists retreated to rural mountains, where Mao Zedong forged a peasant-based revolution.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Ending the dynasty in 1911 proved far easier than building a unified, sovereign modern republic.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-outside-world'],
    crossModuleLinks: [
      {
        moduleId: 'korea',
        chapterNumber: 12,
        label: 'Meanwhile in Korea: March First Movement (Ch. 12)',
        description:
          'Korea’s March 1, 1919 uprising and China’s May 4, 1919 protests echoed each other across East Asia.',
      },
    ],
  },
  {
    number: 15,
    title: 'War with Japan and Civil War',
    dateLabel: '1928 – 1949 CE',
    startYear: 1928,
    endYear: 1949,
    era: 'cn-modern-china',
    primaryRegion: 'war-foreign-contact',
    themes: ['empires-conquests', 'philosophy-ideas'],
    summary:
      'Just as Chiang Kai-shek’s Nationalist government began modernizing from Nanjing, Japanese imperialism seized Manchuria (1931) and launched full-scale invasion in 1937—inflicting immense suffering across eight years of war, including the Nanjing Massacre. Emerging from World War II exhausted and hyperinflated, the Nationalists lost the ensuing Civil War (1945–1949) to Mao Zedong’s Communist armies.',
    narrativeBlocks: [
      {
        heading: 'The Long March and Eight Years of War Against Japan',
        body: 'In the early 1930s, Nationalist encirclement campaigns forced the Red Army onto the grueling 6,000-mile Long March (1934–1935) to Yan’an in Shaanxi—where Mao Zedong consolidated leadership. After Japan seized Manchuria (1931) and opened all-out war at Beijing’s Marco Polo Bridge in July 1937, Nationalists and Communists forged a tense United Front. Nationalist armies bore the brunt of pitched battles at Shanghai and Wuhan before relocating the wartime capital upriver to Chongqing, enduring terrible atrocities like the December 1937 Nanjing Massacre, while Communist guerrillas expanded rural bases across northern China.',
      },
      {
        heading: 'Civil War and the Founding of the PRC (1949)',
        body: 'Japan’s surrender in August 1945 brought only brief hope of coalition peace. By 1946, full-scale civil war erupted. Runaway inflation, official corruption, and exhausted urban morale eroded Nationalist authority, whereas Communist land reform won vital northern peasant backing and disciplined People’s Liberation Army campaigns swept Manchuria and the Huaihai plain. On October 1, 1949, Mao Zedong stood atop Tiananmen Gate in Beijing to proclaim the People’s Republic of China, while Chiang Kai-shek’s Republic of China government retreated across the strait to Taiwan.',
      },
    ],
    pullQuote: {
      text: 'Eight years of total war against foreign invasion reshaped China’s countryside and decided which movement would inherit the nation.',
      context: 'Turning point of the 1937–1945 War of Resistance and 1946–1949 Civil War',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'How did the 1937–1945 war with Japan change the balance between Nationalists and Communists?',
        answer:
          'Japanese invasions stripped the Nationalists of their wealthy coastal tax base and decimated their best divisions, while allowing the Communists in Yan’an to organize millions of northern villagers in patriotic guerrilla resistance.',
      },
      {
        question: 'What was the human scale of China’s World War II struggle?',
        answer:
          'Historians estimate 14 to 20 million Chinese civilians and soldiers perished and tens of millions became refugees—tying down over a million Japanese troops across East Asia from 1937 to 1945.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Two Decades of Crucible: 1928 to 1949',
    diagramSubtitle:
      'Step through the Nanjing Decade, the Long March, the War of Resistance, and the 1949 turning point.',
    diagramNodes: [
      {
        id: 'cn15-longmarch',
        label: 'Manchuria & Long March',
        sublabel: 'Japan expands; Mao rises',
        yearLabel: '1931–1935',
        accent: 'ochre',
        explanation:
          'Japan occupied Manchuria in 1931 while Chiang pursued Communist bases; surviving Red Army fighters reached Yan’an in 1935 with Mao as chief strategist.',
        gombrichDetail:
          'The 1936 Xi’an Incident finally persuaded Chiang to pause civil war and unite against Japan.',
      },
      {
        id: 'cn15-war',
        label: 'War of Resistance',
        sublabel: 'Nanjing tragedy & Chongqing stand',
        yearLabel: '1937–1945',
        accent: 'terracotta',
        explanation:
          'China fought Japan alone for four years before Pearl Harbor—suffering the Nanjing Massacre and relentless bombing of Chongqing yet refusing surrender.',
        gombrichDetail:
          'Universities packed libraries onto trucks and trekked thousands of miles southwest to Kunming to keep teaching.',
      },
      {
        id: 'cn15-civilwar',
        label: 'Civil War & Hyperinflation',
        sublabel: 'Rural mobilization wins',
        yearLabel: '1946–1949',
        accent: 'slate',
        explanation:
          'Soaring prices ruined Nationalist cities while Communist land redistribution and decisive Manchurian and Huaihai victories turned the tide.',
        gombrichDetail:
          'Over a million Nationalist soldiers and civilians evacuated to Taiwan in 1949.',
      },
      {
        id: 'cn15-1949',
        label: 'October 1, 1949',
        sublabel: 'People’s Republic proclaimed',
        yearLabel: '1949 CE',
        accent: 'forest',
        explanation:
          'Mao Zedong proclaimed the People’s Republic of China in Beijing, ending a century of foreign concessions and civil war—while opening a new era of revolutionary rule.',
        gombrichDetail:
          'Just one year later, PRC armies crossed the Yalu River into the Korean War.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Total war against Japan and decisive civil war remade mainland China and left two rival Chinese governments across the Taiwan Strait.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-outside-world'],
  },
  {
    number: 16,
    title: 'Mao and the People’s Republic',
    dateLabel: '1949 – 1976 CE',
    startYear: 1949,
    endYear: 1976,
    era: 'cn-modern-china',
    primaryRegion: 'dynasties-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'religion-belief'],
    summary:
      'Under Mao Zedong (1949–1976), the People’s Republic ended warlordism, raised basic literacy and life expectancy dramatically, and enacted sweeping land and marriage reforms. Yet ideological campaigns—above all the Great Leap Forward (1958–1962), which triggered catastrophic famine, and the chaotic Cultural Revolution (1966–1976)—inflicted immense suffering on tens of millions of Chinese citizens.',
    narrativeBlocks: [
      {
        heading: 'Social Transformation and the Great Leap Forward',
        body: 'In its early years, the PRC curbed inflation, redistributed farmland, outlawed arranged child marriage under the 1950 Marriage Law, expanded rural clinics and literacy, and fought U.S.-led UN forces to a stalemate in the Korean War (1950–1953). Impatient for rapid industrialization, however, Mao launched the Great Leap Forward (1958), merging farms into giant People’s Communes and urging backyard steel furnaces. Inflated harvest quotas, misguided farming orders, and political fear caused a devastating famine (1959–1961) that killed tens of millions of rural citizens.',
      },
      {
        heading: 'The Cultural Revolution and the 1972 Diplomatic Opening',
        body: 'Seeking to purge perceived “capitalist roaders” and revive revolutionary fervor, Mao unleashed the Great Proletarian Cultural Revolution in 1966. Student Red Guards attacked teachers, officials, traditional temples, churches, and ancient artifacts (“Four Olds”); universities closed for years and millions of urban youth were sent down to remote villages. Ironically, amid bitter rivalry with the Soviet Union, Mao and Premier Zhou Enlai welcomed U.S. President Richard Nixon to Beijing in 1972—reopening diplomatic doors before Mao’s death in September 1976.',
      },
    ],
    pullQuote: {
      text: 'Two realities lived side by side in the Mao era: dramatic gains in basic literacy and public health, alongside catastrophic human cost from ideological mass campaigns.',
      context: 'Balanced historical assessment of 1949–1976',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why did the Great Leap Forward lead to such a terrible famine?',
        answer:
          'Local officials terrified of being labeled “rightists” wildly overstated grain harvests, causing the state to requisition food peasants did not have while labor was diverted from farming to useless backyard smelters.',
      },
      {
        question: 'How did the Cultural Revolution affect education and religious communities?',
        answer:
          'Universities halted normal admissions for a decade, temples and churches were shut or repurposed, and believers practiced quietly underground—laying unexpected roots for China’s postwar house-church movement.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Transformations and Upheavals of the Mao Era (1949–1976)',
    diagramSubtitle:
      'Click each stage from early social reforms and the Great Leap Forward to the Cultural Revolution and 1972.',
    diagramNodes: [
      {
        id: 'cn16-early',
        label: 'Land, Health & Literacy',
        sublabel: 'Early PRC state building',
        yearLabel: '1949–1957',
        accent: 'forest',
        explanation:
          'Expanded rural schooling, “barefoot doctor” vaccination drives, and women’s legal rights in marriage, raising average life expectancy sharply over three decades.',
        gombrichDetail:
          'Meanwhile, political campaigns silenced independent press and brought all churches under state patriotic associations.',
      },
      {
        id: 'cn16-leap',
        label: 'Great Leap Forward',
        sublabel: 'Communes & catastrophic famine',
        yearLabel: '1958–1962',
        accent: 'terracotta',
        explanation:
          'Forced collectivization and unrealistic production targets collapsed food output, costing tens of millions of lives in one of modern history’s worst famines.',
        gombrichDetail:
          'Pragmatists Liu Shaoqi and Deng Xiaoping briefly restored household incentives to halt the starvation.',
      },
      {
        id: 'cn16-cr',
        label: 'Cultural Revolution',
        sublabel: 'Red Guards & “Lost Generation”',
        yearLabel: '1966–1976',
        accent: 'slate',
        explanation:
          'Ten years of ideological upheaval tore apart schools, families, heritage sites, and Party institutions until Mao’s death and the arrest of the Gang of Four in 1976.',
        gombrichDetail:
          'Closing public churches paradoxically decentralized Chinese Christianity into resilient home fellowships.',
      },
      {
        id: 'cn16-1972',
        label: '1972 Beijing Opening',
        sublabel: 'UN seat & Nixon visit',
        yearLabel: '1971–1972',
        accent: 'ochre',
        explanation:
          'Following the Sino-Soviet split, the PRC took China’s UN seat (1971) and hosted Richard Nixon (1972), setting the diplomatic stage for economic opening.',
        gombrichDetail:
          'Premier Zhou Enlai quietly shielded key heritage sites and diplomatic channels during the turmoil.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'By 1976, China was unified and more literate than in 1949, yet economically exhausted and yearning for pragmatic renewal.',
      nodes: [],
    },
    connectedThreads: ['cn-dynasty-cycle', 'cn-three-teachings'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (House Churches in China, 1949–present)',
        description:
          'See Stop 10 exploring how Chinese Christians persisted through closed churches into rapid post-1979 growth.',
      },
    ],
  },
  {
    number: 17,
    title: 'Reform and Opening under Deng',
    dateLabel: '1976 – 1989 CE',
    startYear: 1976,
    endYear: 1989,
    era: 'cn-modern-china',
    primaryRegion: 'technology-trade',
    themes: ['trade-migrations', 'philosophy-ideas', 'inventions-scripts'],
    summary:
      'Returning from political exile after Mao’s death, pragmatic leader Deng Xiaoping launched “Reform and Opening” in December 1978—decollectivizing family farms, restoring university exams, and creating coastal Special Economic Zones like Shenzhen. Rapid economic growth lifted hundreds of millions out of poverty, yet rising inflation and demands for political openness collided tragically at Tiananmen Square in June 1989.',
    narrativeBlocks: [
      {
        heading: 'Household Farms, Shenzhen, and Crossing the River by Feeling Stones',
        body: 'Rejecting ideological dogma in favor of results (“seek truth from facts”), Deng Xiaoping and reform partners Hu Yaobang and Zhao Ziyang began in the countryside. Farmers who quietly contracted plots back to families (the Household Responsibility System) boosted grain harvests dramatically, freeing millions of rural workers for township enterprises. Along the southern coast near Hong Kong, tiny fishing town Shenzhen became China’s flagship Special Economic Zone—welcoming foreign factories, diaspora investment, and export trade while reopened universities (*gaokao* exams) trained a new generation of engineers and scientists.',
      },
      {
        heading: 'Cultural Thaw and the Spring of 1989',
        body: 'The 1980s buzzed with literary, artistic, and intellectual debate—alongside reopened temples, mosques, and churches. Yet rapid transition also brought steep inflation and official corruption. In spring 1989, mourning reformist leader Hu Yaobang, hundreds of thousands of students and Beijing citizens gathered peacefully in Tiananmen Square calling for press freedom, accountability, and an end to corruption. On the night of June 3–4, 1989, Party elders sent troops and tanks to clear Beijing’s avenues—ending hopes for rapid political liberalization even as economic reform later resumed.',
      },
    ],
    pullQuote: {
      text: 'Cross the river by feeling for the stones.',
      context: 'Pragmatic gradualist maxim guiding China’s post-1978 economic experiments',
      attribution: 'Reform Era Maxim',
    },
    keyQuestions: [
      {
        question: 'Why did China’s post-1978 reforms succeed economically where Soviet reforms later faltered?',
        answer:
          'China began by unleashing family agriculture and small rural enterprises while testing market zones like Shenzhen step by step, generating immediate food and consumer gains before restructuring state industry.',
      },
      {
        question: 'What was at stake during the spring 1989 Tiananmen Square demonstrations?',
        answer:
          'Students, workers, and intellectuals asked whether economic opening would be accompanied by political transparency, press freedom, and anti-corruption checks; the June 4 crackdown reaffirmed single-party political control.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How Reform and Opening Transformed China (1978–1989)',
    diagramSubtitle:
      'Inspect the four engines of Deng’s pragmatic turnaround and the 1989 political crossroads.',
    diagramNodes: [
      {
        id: 'cn17-farms',
        label: 'Household Responsibility',
        sublabel: 'Family farming returns',
        yearLabel: '1978–1982',
        accent: 'forest',
        explanation:
          'Allowing village families to sell surplus crops above state quotas sparked an immediate surge in farm income and rural enterprise.',
        gombrichDetail:
          'The reform actually started as a secret pact signed in red thumbprints by eighteen starving farmers in Xiaogang village.',
      },
      {
        id: 'cn17-sez',
        label: 'Special Economic Zones',
        sublabel: 'Shenzhen & coastal opening',
        yearLabel: '1980 onward',
        accent: 'ochre',
        explanation:
          'Shenzhen, Zhuhai, Shantou, and Xiamen tested market pricing, foreign joint ventures, and export factories—turning Shenzhen into a megacity within decades.',
        gombrichDetail:
          'Overseas Chinese entrepreneurs from Hong Kong and Taiwan supplied crucial early capital and manufacturing know-how.',
      },
      {
        id: 'cn17-gaokao',
        label: 'Universities & Cultural Thaw',
        sublabel: 'Gaokao restored & study abroad',
        yearLabel: '1977–1988',
        accent: 'slate',
        explanation:
          'Restoring competitive university entrance exams and sending students abroad rebuilt science, literature, and religious freedom relative to the Mao years.',
        gombrichDetail:
          'Reopened registered churches and growing independent house churches expanded rapidly during the 1980s.',
      },
      {
        id: 'cn17-1989',
        label: 'Tiananmen Square Crossroads',
        sublabel: 'Economic opening, political line',
        yearLabel: 'June 1989',
        accent: 'terracotta',
        explanation:
          'Mass calls for clean government and political reform met military suppression in June 1989—setting China’s path of market dynamism under firm Party rule.',
        gombrichDetail:
          'Deng’s 1992 Southern Tour reaffirmed market reform, accelerating China’s next three decades of global economic rise.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Between 1978 and 1989, China pivoted decisively toward global markets while drawing a firm boundary on political power.',
      nodes: [],
    },
    connectedThreads: ['cn-outside-world', 'cn-invention-trade'],
  },
  {
    number: 18,
    title: 'China after 1989 to the Present',
    dateLabel: '1989 – present',
    startYear: 1989,
    endYear: 2025,
    era: 'cn-modern-china',
    primaryRegion: 'technology-trade',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    summary:
      'Following Deng Xiaoping’s 1992 Southern Tour and China’s 2001 entry into the World Trade Organization, China experienced the largest poverty reduction and urban buildout in human history—becoming the world’s second-largest economy and a leader in high-speed rail, clean energy, and digital technology. Today, China navigates profound twenty-first-century questions: an aging population, tighter domestic governance, global trade tensions, and its evolving place in the world.',
    narrativeBlocks: [
      {
        heading: 'WTO Integration, Megacities, and Technological Leap',
        body: 'In 1992, Deng’s Southern Tour to Shenzhen restarted rapid market growth; Hong Kong returned to Chinese sovereignty in 1997, and joining the World Trade Organization in 2001 transformed coastal China into the workshop of the world. Hundreds of millions of rural migrants moved into towering cities like Shanghai, Beijing, Guangzhou, and Shenzhen, connected by the planet’s largest high-speed rail network. By the 2020s, China had lifted roughly 800 million people out of extreme poverty and moved from low-cost assembly into electric vehicles, solar panels, space exploration, and digital payments.',
      },
      {
        heading: 'Global Ambitions and Twenty-First-Century Challenges',
        body: 'As China’s stature rose—symbolized by the 2008 Beijing Olympics and the Belt and Road infrastructure initiative across Eurasia and Africa—leadership under Xi Jinping (since 2012) centralized Party authority, tightened oversight over civil society, media, and religious groups, and projected greater assertiveness in East Asia. Simultaneously, China faces deep structural tests: slowing economic growth, an aging and shrinking population after decades of the One-Child Policy, environmental restoration, and managing strategic competition with the United States and neighbors.',
      },
    ],
    pullQuote: {
      text: 'Within a single human lifespan, China moved from rural scarcity to high-speed trains, orbital stations, and the center of the twenty-first-century global economy.',
      context: 'Historical arc of post-1989 China',
      attribution: 'Contemporary Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why was China’s 2001 accession to the World Trade Organization a global watershed?',
        answer:
          'Integrating China’s massive skilled workforce into global supply chains lowered manufactured goods prices worldwide, spurred unprecedented Chinese urbanization and wealth, and made China the top trading partner of more than 120 nations.',
      },
      {
        question: 'What are the major long-term challenges facing China in the mid-twenty-first century?',
        answer:
          'Shifting from real-estate and export growth to domestic consumption, caring for a rapidly aging society, tackling climate and pollution pressures, and balancing domestic control with open innovation and peaceful international ties.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'China’s Contemporary Transformation (1989–Present)',
    diagramSubtitle:
      'Inspect the economic, infrastructural, social, and geopolitical forces shaping twenty-first-century China.',
    diagramNodes: [
      {
        id: 'cn18-wto',
        label: '1992 Tour & 2001 WTO',
        sublabel: 'Global supply-chain hub',
        yearLabel: '1992–2008',
        accent: 'forest',
        explanation:
          'Joining the WTO integrated Shanghai, Shenzhen, and Guangzhou into global commerce, lifting hundreds of millions out of poverty at historic speed.',
        gombrichDetail:
          'The 2008 Beijing Olympics showcased China’s transformed urban skyline to the world.',
      },
      {
        id: 'cn18-infra',
        label: 'High-Speed Rail & Tech',
        sublabel: 'Urbanization & green industry',
        yearLabel: '2008–Present',
        accent: 'ochre',
        explanation:
          'China built over 45,000 kilometers of high-speed rail, mobile-first digital ecosystems, and world-leading solar and electric-vehicle manufacturing.',
        gombrichDetail:
          'For the first time in China’s five-millennia history, more than sixty percent of citizens live in cities.',
      },
      {
        id: 'cn18-bri',
        label: 'Belt & Road & Governance',
        sublabel: 'New Silk Roads & Party state',
        yearLabel: '2012–Present',
        accent: 'slate',
        explanation:
          'Reviving overland and maritime Silk Road imagery, China financed global ports and railways while strengthening centralized Party leadership at home.',
        gombrichDetail:
          'Both state-registered and independent Christian, Buddhist, and traditional communities continue to navigate shifting regulatory space.',
      },
      {
        id: 'cn18-future',
        label: 'Demographics & Global Role',
        sublabel: 'Aging society & multipolar world',
        yearLabel: '2020s onward',
        accent: 'terracotta',
        explanation:
          'An aging workforce, environmental transition, and strategic rivalry with the West define the next chapter of China’s long story.',
        gombrichDetail:
          'From Shang oracle bones to quantum satellites, China’s unbroken cultural memory continues to evolve.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Contemporary China stands simultaneously as an ancient civilization and a rapidly modernizing global superpower.',
      nodes: [],
    },
    connectedThreads: ['cn-outside-world', 'cn-invention-trade'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (House Churches & Korean Church Today)',
        description:
          'See Stop 10 tracing Christianity’s contemporary landscape across China and South Korea.',
      },
    ],
  },
];
