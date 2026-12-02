import type { ChapterData } from '../types/history.ts';

export const CHAPTERS_PART_2: ChapterData[] = [
  {
    number: 16,
    title: 'The Good News',
    dateLabel: 'c. 1 – 70 CE',
    startYear: 1,
    endYear: 70,
    era: 'classical-world',
    primaryRegion: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests'],
    summary:
      'Born in Palestine under Emperor Augustus, Jesus preached mercy for the weak and poor—a message carried across the empire by Paul, tested by Nero’s persecution in 60 CE, and outlasting the destruction of Jerusalem in 70 CE.',
    narrativeBlocks: [
      {
        heading: 'A Message of Mercy Inside a Hard Empire',
        body: 'While Rome celebrated triumphant power, Jesus of Nazareth taught that God loved the humble, the poor, and the merciful. Executed under Roman rule, his followers proclaimed the "Good News" (Gospel) far beyond Palestine.',
      },
      {
        heading: 'Paul, Nero’s Fire, and Catacombs',
        body: 'The apostle Paul wrote letters—such as to the Corinthians on love—bringing Christianity to Greek and Roman cities. Around 60 CE, cruel Emperor Nero blamed Christians for the great Fire of Rome; believers hid and buried martyrs in underground catacombs. In 70 CE, Roman general Titus destroyed Jerusalem and scattered the Jewish people across the world.',
      },
    ],
    pullQuote: {
      text: 'Blessed are the merciful, for they shall obtain mercy.',
      context: 'Chapter 16 — The radical inversion of Roman values preached in the Gospels',
    },
    keyQuestions: [
      {
        question: 'Why did Roman emperors persecute early Christians?',
        answer:
          'Christians refused to burn incense to the Emperor’s statue as a god, which Roman authorities treated as treason against the state.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Galilee to the Roman Empire (1–70 CE)',
    diagramSubtitle:
      'Click each stage to trace how a quiet provincial teaching spread across imperial roads despite persecution.',
    diagramNodes: [
      {
        id: 'ch16-galilee',
        label: 'Jesus & Sermon of Mercy',
        sublabel: 'Under Augustus',
        yearLabel: 'c. 1–30 CE',
        explanation:
          'In Roman-ruled Palestine, Jesus taught compassion, forgiveness, and love for the poor—challenging both wealth and brute force.',
        accent: 'forest',
      },
      {
        id: 'ch16-paul',
        label: 'Paul’s Letters & Roads',
        sublabel: 'To the Corinthians',
        yearLabel: 'c. 50 CE',
        explanation:
          'Traveling Roman roads and sea lanes, Paul carried the Good News to Greeks and Romans alike, writing his famous words on love to Corinth.',
        accent: 'slate',
      },
      {
        id: 'ch16-nero',
        label: 'Nero & The Catacombs',
        sublabel: 'Fire of Rome',
        yearLabel: 'c. 60 CE',
        explanation:
          'Emperor Nero blamed Christians for burning Rome, unleashing savage persecutions that drove believers into subterranean catacombs yet strengthened their resolve.',
        accent: 'terracotta',
      },
      {
        id: 'ch16-titus',
        label: 'Titus Destroys Jerusalem',
        sublabel: 'Diaspora Begins',
        yearLabel: '70 CE',
        explanation:
          'After a Jewish revolt, Titus razed Jerusalem and its Temple in 70 CE, scattering the Jewish people across distant lands.',
        accent: 'ochre',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Spread of Christianity and the fall of Jerusalem within a single century.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'roads-walls'],
  },
  {
    number: 17,
    title: 'Life in the Empire and at Its Frontiers',
    dateLabel: '70 – 395 CE',
    startYear: 70,
    endYear: 395,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief'],
    summary:
      'Inside Rome’s stone cities rose public baths and the Colosseum; along the northern forests stood the Limes frontier guarded by soldier-emperor Marcus Aurelius—until Constantine made Christianity free (313) and founded Constantinople.',
    narrativeBlocks: [
      {
        heading: 'Baths, Colosseum, and the Limes Frontier',
        body: 'Roman cities boasted heated public baths (*thermae*) and the towering Colosseum. Beyond the Rhine and Danube lived free Germanic tribes who had smashed three legions under Arminius in the Teutoburg Forest; Romans built the fortified *Limes* palisade to hold the border, while Trajan conquered Dacia (Romania).',
      },
      {
        heading: 'Marcus Aurelius, Constantine, and Two Empires',
        body: 'Philosopher-emperor Marcus Aurelius (161–180 CE) wrote quiet meditations in his army tent at Vindobona (Vienna) while defending the Danube. Later Diocletian (284) tightened imperial rule, Constantine granted Christians freedom (313) and built Constantinople as a new eastern capital, Christianity became the state religion in 380, and in 395 CE the Empire permanently split into West and East.',
      },
    ],
    pullQuote: {
      text: 'Even in his soldier’s tent on the cold frontier at Vienna, Emperor Marcus Aurelius wrote quiet reflections on duty and kindness.',
      context: 'Chapter 17 — Remembering the philosopher-emperor guarding the Danube',
    },
    keyQuestions: [
      {
        question: 'What was the Roman Limes?',
        answer:
          'A long frontier line of ditches, wooden palisades, watchtowers, and stone forts stretching between the Rhine and Danube rivers to keep Germanic tribes out of the empire.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Holding the Frontier & Shifting East (70–395 CE)',
    diagramSubtitle:
      'Inspect the pressure points that moved Rome’s center of gravity from Italy to Constantinople.',
    diagramNodes: [
      {
        id: 'ch17-limes',
        label: 'Teutoburg & The Limes',
        sublabel: 'Rhine–Danube Palisade',
        yearLabel: '1st–2nd C. CE',
        explanation:
          'After Arminius ambushed legions in Teutoburg Forest, Rome fortified the Limes border while Trajan expanded north into Dacia (Romania).',
        accent: 'slate',
      },
      {
        id: 'ch17-marcus',
        label: 'Marcus Aurelius at Vienna',
        sublabel: 'Philosopher on Frontier',
        yearLabel: '161–180 CE',
        explanation:
          'Spending years in camp at Vindobona (Vienna) fighting northern invasions, Marcus Aurelius penned Stoic meditations on self-mastery.',
        accent: 'ochre',
      },
      {
        id: 'ch17-constantine',
        label: 'Constantine & Constantinople',
        sublabel: 'Edict of 313 CE',
        yearLabel: '313–330 CE',
        explanation:
          'Constantine ended Christian persecution in 313 CE and built a grand Christian capital at Byzantium—renamed Constantinople.',
        accent: 'forest',
      },
      {
        id: 'ch17-split',
        label: 'Empire Splits West & East',
        sublabel: 'State Church 380 · Split 395',
        yearLabel: '380–395 CE',
        explanation:
          'Christianity became the Empire’s official faith in 380 CE; in 395 CE the vast realm split into Western (Rome) and Eastern (Constantinople) halves.',
        accent: 'terracotta',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'From frontier defense to the permanent 395 CE division of Rome.',
      nodes: [],
    },
    connectedThreads: ['roads-walls', 'religion-reform'],
  },
  {
    number: 18,
    title: 'The Storm',
    dateLabel: '375 – 586 CE',
    startYear: 375,
    endYear: 586,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['trade-migrations', 'empires-conquests'],
    summary:
      'Blocked by China’s Great Wall, fierce Hun horsemen swept west across the Asian steppes, setting off a continental domino effect that pushed Visigoths, Vandals, and Franks across Rome’s frontiers until the Western Empire collapsed in 476 CE.',
    narrativeBlocks: [
      {
        heading: 'The Steppe Domino Effect',
        body: 'Gombrich traces the Great Migrations all the way back to Shih Huang-ti’s Great Wall in Chapter 14: deflected westward, nomadic Hun horsemen slammed into Germanic tribes on the Black Sea. Terrified Visigoths begged to cross the Danube into Roman lands—and when mistreated, turned on Rome itself, sacking the city under Alaric in 410 CE.',
      },
      {
        heading: 'Attila, 476 CE, and Justinian’s Eastern Splendor',
        body: 'Franks, Vandals, and Alemanni poured over the broken borders. In 444 CE, Attila the Hun built a vast timber court until checked at the Catalaunian Plains (451) and turned from Rome by Pope Leo. In 476 CE, Odoacer deposed the last Western boy-emperor, Romulus Augustulus. Yet the Eastern Empire shone under Justinian (527 CE), who raised Hagia Sophia and compiled Roman law in the Pandects before the Lombards entered Italy in 586.',
      },
    ],
    pullQuote: {
      text: 'Because a Chinese emperor had built a wall to keep out wild horsemen, those horsemen rode west—and centuries later, the Roman Empire fell.',
      context: 'Chapter 18 — Gombrich’s famous continental cause-and-effect chain',
    },
    keyQuestions: [
      {
        question: 'How did the Great Wall of China connect to the fall of Western Rome in 476 CE?',
        answer:
          'Barred from raiding China, steppe horsemen—the Huns—moved westward, driving Germanic peoples like the Visigoths across the Roman frontier in a vast migration chain.',
      },
      {
        question: 'Did the entire Roman Empire end in 476 CE?',
        answer:
          'Only the Western Empire fell when Odoacer deposed Romulus Augustulus; the Eastern Empire at Constantinople flourished for another thousand years, notably under Justinian (527 CE).',
      },
    ],
    diagramKind: 'ch18-steppe-domino',
    diagramTitle: 'The Steppe Domino Effect: From China’s Wall to Rome’s Fall',
    diagramSubtitle:
      'Click each falling domino to follow Gombrich’s Eurasia-wide chain reaction from the Great Wall to 476 CE and Justinian.',
    diagramNodes: [
      {
        id: 'domino-wall',
        label: '1. China’s Great Wall',
        sublabel: 'Steppe Tribes Deflected',
        yearLabel: 'Ch. 14 Link',
        explanation:
          'Shih Huang-ti’s fortified northern barrier blocked nomadic horsemen from China’s rich plains, redirecting their migrations westward across Central Asia.',
        gombrichDetail:
          'History across Eurasia moves like linked dominoes—even empires thousands of miles apart push one another.',
        accent: 'ochre',
      },
      {
        id: 'domino-huns',
        label: '2. Huns Sweep West',
        sublabel: 'Attila (444–451 CE)',
        yearLabel: '375–451 CE',
        explanation:
          'Swift Hun cavalry terrified settled tribes across the steppes; later Attila (444) raided deep into Europe until checked at the Catalaunian Plains (451) and met by Pope Leo.',
        gombrichDetail:
          'Romans marveled that Hun riders seemed to live, eat, and sleep on horseback.',
        accent: 'terracotta',
      },
      {
        id: 'domino-goths',
        label: '3. Visigoths & Alaric',
        sublabel: 'Sack of Rome',
        yearLabel: '410 CE',
        explanation:
          'Pushed by the Huns, Visigoths crossed the Danube into Roman territory; provoked by broken promises, King Alaric captured and plundered Rome in 410 CE.',
        gombrichDetail:
          'Soon Franks, Vandals, and Alemanni carved kingdoms out of Roman Gaul, Spain, and North Africa.',
        accent: 'slate',
      },
      {
        id: 'domino-476',
        label: '4. Fall of Western Rome',
        sublabel: 'Odoacer Deposes Boy-Emperor',
        yearLabel: '476 CE',
        explanation:
          'In 476 CE, Germanic commander Odoacer removed the last Western Emperor—ironically named Romulus Augustulus—ending ancient rule in the West.',
        gombrichDetail:
          'Ostrogoth King Theodoric later ruled Italy thoughtfully from Ravenna.',
        accent: 'ink',
      },
      {
        id: 'domino-justinian',
        label: '5. Justinian in the East',
        sublabel: 'Hagia Sophia & Pandects',
        yearLabel: '527 CE',
        explanation:
          'Constantinople stood firm: Emperor Justinian built the luminous dome of Hagia Sophia and collected centuries of Roman law into the Pandects.',
        gombrichDetail:
          'Meanwhile in Italy, the Lombards arrived in 586 CE—giving Lombardy its name.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['roads-walls', 'laws-governance'],
    featuredInDepth: true,
  },
  {
    number: 19,
    title: 'The Starry Night Begins',
    dateLabel: '496 – 754 CE',
    startYear: 496,
    endYear: 754,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['religion-belief', 'inventions-scripts'],
    summary:
      'Gombrich refuses to call the early Middle Ages a pitch-black Dark Age—instead he calls it a "starry night," where Benedictine monks copied ancient books by candlelight ("Pray and work") and missionaries like Boniface carried faith north.',
    narrativeBlocks: [
      {
        heading: 'Clovis & The Monasteries of St Benedict',
        body: 'In 496 CE, Frankish King Clovis adopted Christianity. While eastern hermits like the Stylites sat atop tall pillars, St Benedict founded practical Western monasteries guided by the motto "Pray and work"—farming fields, tending the sick, and painstakingly hand-copying Greek and Latin manuscripts.',
      },
      {
        heading: 'Boniface and the Sacred Oak (754 CE)',
        body: 'Missionaries ventured into northern forests to convert Germanic tribes. St Boniface famously chopped down a sacred oak dedicated to Thor—and when no lightning struck, onlookers listened to the Gospel, before Boniface died a martyr in 754 CE.',
      },
    ],
    pullQuote: {
      text: 'The Middle Ages were not a pitch-dark night, but a starry night—and the brightest stars were the monasteries.',
      context: 'Chapter 19 — Defending the quiet craft and preservation of early medieval monks',
    },
    keyQuestions: [
      {
        question: 'Why do we still possess ancient Roman books after the Western Empire fell?',
        answer:
          'Benedictine monks spent lifetimes copying fragile scrolls and parchments by hand inside monastery scriptoria, keeping classical learning alive through turbulent centuries.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How Monasteries Kept the Light Burning (496–754 CE)',
    diagramSubtitle:
      'Inspect the four pillars of St Benedict’s "Pray and work" world during Europe’s "starry night."',
    diagramNodes: [
      {
        id: 'ch19-clovis',
        label: 'Clovis Converts',
        sublabel: 'Kingdom of the Franks',
        yearLabel: '496 CE',
        explanation:
          'Frankish King Clovis embraced Christianity in 496 CE, uniting Roman and Germanic subjects in what would become France.',
        accent: 'terracotta',
      },
      {
        id: 'ch19-benedict',
        label: 'St Benedict: Pray & Work',
        sublabel: 'Active Monasteries',
        yearLabel: '6th Century',
        explanation:
          'Rejecting extreme pillar-sitting isolation, Benedictine monks combined prayer with clearing forests, farming, teaching, and sheltering travelers.',
        accent: 'forest',
      },
      {
        id: 'ch19-scriptorium',
        label: 'Copying Ancient Classics',
        sublabel: 'Handwritten Parchment',
        yearLabel: 'Scriptorium',
        explanation:
          'Monks copied Bibles alongside Virgil and Cicero letter by letter—serving as the fragile bridge between antiquity and the Renaissance.',
        accent: 'ochre',
      },
      {
        id: 'ch19-boniface',
        label: 'Boniface & The Sacred Oak',
        sublabel: 'Northern Missions',
        yearLabel: '754 CE',
        explanation:
          'By felling the sacred oak tree unharmed, Boniface persuaded Germanic tribes to hear Christian preaching before his martyrdom in 754 CE.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption: 'Monasteries linked faith, agriculture, learning, and northern missions.',
      nodes: [],
    },
    connectedThreads: ['printing-books', 'religion-reform'],
  },
  {
    number: 20,
    title: 'There Is No God but Allah, and Muhammad Is His Prophet',
    dateLabel: '622 – 732 CE',
    startYear: 622,
    endYear: 732,
    era: 'middle-ages',
    primaryRegion: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests', 'inventions-scripts'],
    summary:
      'From Arabia’s desert caravans rose Muhammad and Islam (622 CE Hegira), spreading swiftly across Persia, Egypt, and Spain while transmitting paper from China, place-value numerals from India, and Aristotle’s philosophy.',
    narrativeBlocks: [
      {
        heading: 'Mecca, Medina, and Rapid Expansion',
        body: 'In Mecca, the merchant Muhammad preached strict devotion to one God, Allah. Driven out in 622 CE—the *Hegira* to Medina that begins the Islamic calendar—he united Arabia before his death in 632. Within a century, Arab armies swept across Persia, Egypt, North Africa, and Spain, halted in France by Charles Martel at Tours/Poitiers in 732 CE.',
      },
      {
        heading: 'Arabesques, Paper, Numerals, and Aristotle',
        body: 'Because Islam forbade images of God or people in mosques, artists crafted dazzling geometric arabesques. Arab scholars translated Greek thinkers like Aristotle, adopted paper-making from China, and carried India’s place-value numerals—our "Arabic numerals"—to Europe.',
      },
    ],
    pullQuote: {
      text: 'Not only did Arab scholars preserve Greek wisdom like Aristotle, they brought us paper from China and our numerals from India.',
      context: 'Chapter 20 — Highlighting the Islamic world as a bridge of global knowledge',
    },
    keyQuestions: [
      {
        question: 'What three world-changing ideas did Islamic scholars transmit to Europe?',
        answer:
          'Paper-making learned from China, Indian place-value numerals (making arithmetic vastly easier than Roman numerals), and translations of ancient Greek science and Aristotle.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Islamic Bridge of Faith & Knowledge (622–732 CE)',
    diagramSubtitle:
      'Click each node to see how the Islamic world linked China, India, Greece, and medieval Europe.',
    diagramNodes: [
      {
        id: 'ch20-hegira',
        label: 'Hegira: Mecca → Medina',
        sublabel: 'Islamic Calendar Begins',
        yearLabel: '622–632 CE',
        explanation:
          'Muhammad’s flight from Mecca to Medina in 622 CE launched the Islamic era; by his death in 632, Arabia stood united in Islam.',
        accent: 'forest',
      },
      {
        id: 'ch20-expansion',
        label: 'Persia, Egypt & Spain',
        sublabel: 'Halted at Tours/Poitiers',
        yearLabel: '632–732 CE',
        explanation:
          'Arab conquests stretched from Persia to Spain until Frankish leader Charles Martel halted their northern advance at Tours/Poitiers in 732 CE.',
        accent: 'terracotta',
      },
      {
        id: 'ch20-bridge',
        label: 'Paper & Arabic Numerals',
        sublabel: 'China + India → Europe',
        yearLabel: '8th Century+',
        explanation:
          'Connecting East and West, Muslim scholars carried Chinese paper and Indian zero-and-place-value numbers across the Mediterranean.',
        accent: 'ochre',
      },
      {
        id: 'ch20-aristotle',
        label: 'Aristotle & Arabesques',
        sublabel: 'Translation & Geometry',
        yearLabel: 'Baghdad & Córdoba',
        explanation:
          'Translating Aristotle and medicine into Arabic while creating intricate arabesque art, centers like Baghdad and Spain led world scholarship.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption: 'Cross-cultural exchange flowing through the early Islamic caliphates.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'printing-books', 'writing-systems'],
  },
  {
    number: 21,
    title: 'A Conqueror Who Knows How to Rule',
    dateLabel: '768 – 814 CE',
    startYear: 768,
    endYear: 850,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'King Charlemagne united Western Europe from the Pyrenees to the Elbe, was crowned Emperor on Christmas Eve 800 CE, traded gifts with Caliph Harun al-Rashid, and built schools—before his grandsons split the empire into three.',
    narrativeBlocks: [
      {
        heading: 'Crowned Emperor on Christmas Eve, 800 CE',
        body: 'Ruling the Franks from 768 CE, Charlemagne subdued Lombards, Avars, and Saxons while championing schools, clear handwriting, and orderly laws. On Christmas Eve 800 CE in Rome, the Pope crowned him Emperor—reviving the Western Roman title. Caliph Harun al-Rashid in Baghdad even sent him a white elephant and a chiming water clock.',
      },
      {
        heading: 'Three Kingdoms & Viking Longships',
        body: 'After Charlemagne died in 814 CE, his empire split into three parts—sowing the seeds of France and Germany—while fierce Viking (Norman) sailors raided Europe’s coasts and rivers.',
      },
    ],
    pullQuote: {
      text: 'Charlemagne wanted not merely to conquer lands, but to rule them wisely, establish schools, and learn to write himself.',
      context: 'Chapter 21 — On Charlemagne’s devotion to order and education',
    },
    keyQuestions: [
      {
        question: 'What did Caliph Harun al-Rashid’s gift of an elephant and water clock symbolize?',
        answer:
          'Respect between the two great rulers of Europe and Baghdad—and the technical brilliance of the eastern Islamic court compared with early medieval Europe.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Charlemagne’s Empire & Division (768–814 CE)',
    diagramSubtitle:
      'Inspect how Charlemagne forged Western Christendom and how his 814 legacy fractured.',
    diagramNodes: [
      {
        id: 'ch21-campaigns',
        label: 'Lombards, Avars & Saxons',
        sublabel: 'United West',
        yearLabel: '768–800 CE',
        explanation:
          'Through decades of campaigns and royal messengers, Charlemagne brought France, Germany, and northern Italy under one Christian crown.',
        accent: 'terracotta',
      },
      {
        id: 'ch21-crown',
        label: 'Christmas Eve Coronation',
        sublabel: 'Emperor in Rome',
        yearLabel: '800 CE',
        explanation:
          'Crowned Emperor by the Pope in Rome in 800 CE, Charlemagne linked Roman imperial dignity with Christian kingship.',
        accent: 'ochre',
      },
      {
        id: 'ch21-harun',
        label: 'Harun al-Rashid’s Gifts',
        sublabel: 'Elephant & Water Clock',
        yearLabel: 'Baghdad Embassy',
        explanation:
          'Friendly envoys from Baghdad brought Charlemagne a live elephant and a mechanical water clock that struck the hours.',
        accent: 'forest',
      },
      {
        id: 'ch21-split',
        label: 'Split into Three & Vikings',
        sublabel: 'Seeds of France & Germany',
        yearLabel: 'After 814 CE',
        explanation:
          'Divided among his heirs after 814, the realm fractured into future France and Germany just as Viking longships raided European shores.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Rise, coronation, diplomacy, and division of the Carolingian Empire.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'religion-reform'],
  },
  {
    number: 22,
    title: 'A Struggle to Become Lord of Christendom',
    dateLabel: '955 – 1077 CE',
    startYear: 955,
    endYear: 1085,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief'],
    summary:
      'While Tang China composed delicate poetry, feudal Europe fought off Magyars under Otto the Great (955) and exploded into the Investiture Controversy—a high-stakes power triangle among Pope Gregory VII, Emperor Henry IV, and German princes.',
    narrativeBlocks: [
      {
        heading: 'Tang China’s Peace vs. Feudal Europe',
        body: 'Gombrich glances east to remind us that while Europe struggled through raids and feudal serfdom, Tang China enjoyed cultured cities and poetry. In Europe, Otto the Great defeated Hungarian Magyar riders in 955 CE and became Emperor in 962, while Normans conquered England at Hastings in 1066.',
      },
      {
        heading: 'Canossa & The Power Triangle (1073–1077)',
        body: 'Because kings relied on bishops to administer lands, both Emperor and Pope claimed the right to appoint ("invest") them. In 1073, austere Pope Gregory VII forbade lay investiture and excommunicated Emperor Henry IV—freeing rebellious German princes from their oaths. To break the princes’ coalition, Henry crossed the wintry Alps and stood barefoot in the snow at Canossa until Gregory lifted the ban.',
      },
    ],
    pullQuote: {
      text: 'Who was the true head of Christendom—the Pope in Rome who ruled souls, or the Emperor who bore the sword?',
      context: 'Chapter 22 — The core riddle of the Investiture Controversy',
    },
    keyQuestions: [
      {
        question: 'Why did Emperor Henry IV stand barefoot in the snow at Canossa?',
        answer:
          'Pope Gregory VII’s excommunication gave rebellious German princes an excuse to depose Henry; by humbly seeking priestly forgiveness at Canossa, Henry forced Gregory to absolve him and outmaneuvered the princes.',
      },
      {
        question: 'Why did Emperors care so much about appointing bishops?',
        answer:
          'Unlike feudal dukes who passed lands to their sons, bishops had no heirs—so kings granted them fiefs to keep loyal administrators inside the empire.',
      },
    ],
    diagramKind: 'ch22-investiture-triangle',
    diagramTitle: 'The Investiture Controversy Power Triangle (1073–1077)',
    diagramSubtitle:
      'Click each corner of the medieval power struggle—Pope, Emperor, or German Princes—to see how every move pulled the other two.',
    diagramNodes: [
      {
        id: 'tri-pope',
        label: 'Pope Gregory VII',
        sublabel: 'Spiritual Authority (1073)',
        yearLabel: 'Rome & Canossa',
        explanation:
          'Reformer Pope Gregory VII insisted the Church must be free of kings, banning rulers from appointing bishops and wielding excommunication to release subjects from obedience.',
        gombrichDetail:
          'As a priest, Gregory could not refuse forgiveness when Henry appeared as a barefoot penitent in the snow at Canossa.',
        accent: 'forest',
      },
      {
        id: 'tri-emperor',
        label: 'Emperor Henry IV',
        sublabel: 'Imperial Crown',
        yearLabel: 'Holy Roman Empire',
        explanation:
          'Needing loyal bishop-administrators to counterbalance hereditary dukes, Henry defied Gregory—then executed his dramatic winter penitence at Canossa to save his throne.',
        gombrichDetail:
          'Once restored, Henry resumed the struggle, eventually driving Gregory into exile.',
        accent: 'terracotta',
      },
      {
        id: 'tri-princes',
        label: 'German Princes & Feudal Lords',
        sublabel: 'Landed Aristocracy',
        yearLabel: 'Feudal Leverage',
        explanation:
          'Feudal dukes and barons guarded their own local independence; whenever the Pope excommunicated the Emperor, princes threatened to elect a rival king.',
        gombrichDetail:
          'Their ambition kept Germany fragmented for centuries, unlike unified kingdoms elsewhere.',
        accent: 'slate',
      },
      {
        id: 'tri-tang-hastings',
        label: 'Meanwhile: Tang China & 1066',
        sublabel: 'Parallel World',
        yearLabel: '955–1066 CE',
        explanation:
          'Otto the Great halted Magyars (955) and Normans won Hastings (1066)—while far east in China, refined Tang poets wrote beside quiet gardens.',
        gombrichDetail:
          'Gombrich loves setting Tang China’s calm beside Europe’s feudal turmoil.',
        accent: 'ochre',
      },
    ],
    connectedThreads: ['laws-governance', 'religion-reform'],
    featuredInDepth: true,
  },
  {
    number: 23,
    title: 'Chivalrous Knights',
    dateLabel: '1096 – 1200 CE',
    startYear: 1096,
    endYear: 1200,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    summary:
      'Stone castles, pages and squires, jousting tournaments, and heroic epics like the Song of the Nibelungen defined knighthood—which marched east in the First Crusade (1096), unexpectedly bringing Arabic learning and Aristotle back to Europe.',
    narrativeBlocks: [
      {
        heading: 'From Page to Dubbed Knight',
        body: 'In drafty hill castles, noble boys trained as pages at seven, served as squires at fourteen, and knelt to be dubbed knights sworn to defend the weak and honor chivalry. Minnesingers sang courtly songs and epics such as the *Song of the Nibelungen*.',
      },
      {
        heading: 'The First Crusade (1096) & Unexpected Returns',
        body: 'Called to reclaim Jerusalem, knights led by Godfrey of Bouillon marched east in 1096 in a harsh, bloody campaign. Yet living in the East opened European eyes to silk, spices, fine medicine, and Arab translations of Aristotle.',
      },
    ],
    pullQuote: {
      text: 'The knights went east to fight—and returned home amazed by a world of fine fabrics, medicine, and the rediscovered books of Aristotle.',
      context: 'Chapter 23 — The unintended cultural awakening of the Crusades',
    },
    keyQuestions: [
      {
        question: 'How did the Crusades ironically enrich European learning?',
        answer:
          'Contact with refined Islamic cities exposed Western knights and merchants to Eastern science, spices, architecture, and Greek philosophy preserved in Arabic.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Training of a Knight & The First Crusade (1096)',
    diagramSubtitle:
      'Trace the ladder of chivalry and the two-way cultural encounter of the Crusades.',
    diagramNodes: [
      {
        id: 'ch23-ladder',
        label: 'Page → Squire → Knight',
        sublabel: 'Castle Upbringing',
        yearLabel: 'Age 7 → 14 → 21',
        explanation:
          'Noble youths learned manners as pages, armor and horsemanship as squires, and swore chivalric vows at their dubbing ceremony.',
        accent: 'slate',
      },
      {
        id: 'ch23-epics',
        label: 'Tournaments & Nibelungen',
        sublabel: 'Courtly Culture',
        yearLabel: '12th Century',
        explanation:
          'Mock jousts honed battle skill while poets performed minstrel songs and tales like the Song of the Nibelungen in castle halls.',
        accent: 'ochre',
      },
      {
        id: 'ch23-crusade',
        label: '1096 First Crusade',
        sublabel: 'Godfrey of Bouillon',
        yearLabel: '1096–1099 CE',
        explanation:
          'Thousands marched across Anatolia to capture Jerusalem in 1099, setting up short-lived Crusader kingdoms in the Levant.',
        accent: 'terracotta',
      },
      {
        id: 'ch23-aristotle',
        label: 'Aristotle Returns to Europe',
        sublabel: 'East Meets West',
        yearLabel: '12th–13th C.',
        explanation:
          'Crusaders and Italian merchants brought back Eastern goods and Arabic texts of Aristotle, sparking medieval universities.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'From castle training to the First Crusade and intellectual return.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'printing-books'],
  },
  {
    number: 24,
    title: 'Emperors in the Age of Chivalry',
    dateLabel: '1152 – 1273 CE',
    startYear: 1152,
    endYear: 1273,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Red-bearded Barbarossa clashed with booming Italian merchant cities powered by coined money rather than barter; dazzling Frederick II ruled Sicily as "wonder of the world"; England signed Magna Carta (1215), and Mongols rode all the way to Breslau (1241).',
    narrativeBlocks: [
      {
        heading: 'Barter Estates vs. Coin-Powered Italian Cities',
        body: 'In feudal countryside, lords and peasants relied on barter—trading grain, eggs, and labor directly. Across the Alps, Italian cities grew rich through Mediterranean trade and shiny gold and silver coins, letting them hire soldiers and defy Emperor Frederick Barbarossa—who shone at the Feast of Mainz (1181) before drowning on the Third Crusade (1189).',
      },
      {
        heading: 'Frederick II, Magna Carta, Mongols & Rudolf',
        body: 'Barbarossa’s grandson Frederick II (*stupor mundi*) spoke six languages, traded ideas with Muslim scholars, and battled Pope Innocent III’s successors. Meanwhile England limited royal power in Magna Carta (1215), Genghis Khan’s Mongol horsemen thundered as far west as Breslau (1241), and after chaotic "fist-law" years (and legends of Barbarossa sleeping in Mount Kyffhäuser), Rudolf of Habsburg restored order in 1273.',
      },
    ],
    pullQuote: {
      text: 'With money you could buy anything—weapons, soldiers, spices, or freedom—and that was what made the Italian towns so mighty.',
      context: 'Chapter 24 — Explaining why coinage broke the old feudal barter economy',
    },
    keyQuestions: [
      {
        question: 'Why did coined money give Italian cities an advantage over feudal emperors?',
        answer:
          'Barter ties wealth to bulky crops and seasonal peasant service; coins can be stored, transported, taxed, and spent immediately to build walls, ships, and standing forces.',
      },
      {
        question: 'What landmark English charter was signed during this same era in 1215?',
        answer:
          'Magna Carta ("Great Charter"), forcing the English king to obey the law and consult nobles—laying an early foundation for parliamentary rights.',
      },
    ],
    diagramKind: 'ch24-barter-vs-coinage',
    diagramTitle: 'Comparative Economy: Feudal Barter vs. Town Coinage',
    diagramSubtitle:
      'Compare how feudal manors exchanged goods in kind against how coin-circulating cities reshaped imperial power.',
    diagramNodes: [
      {
        id: 'econ-barter',
        label: 'Feudal Barter Web',
        sublabel: 'Grain · Labor · Land',
        yearLabel: 'Rural Manors',
        explanation:
          'Peasants owed days of labor and sacks of grain in exchange for a lord’s protection; knights owed forty days of sword service in exchange for land fiefs.',
        gombrichDetail:
          'Without liquid money, even a mighty German Emperor struggled to keep armies in the field long.',
        accent: 'ochre',
      },
      {
        id: 'econ-coinage',
        label: 'Town Coinage Circulation',
        sublabel: 'Gold & Silver Currency',
        yearLabel: 'Italian Cities',
        explanation:
          'Merchant towns traded across seas using portable coins—allowing taxes, wages, banking, ships, and fortified walls that withstood Barbarossa.',
        gombrichDetail:
          'Coinage shifted real leverage from rural castles toward bustling walled cities.',
        accent: 'forest',
      },
      {
        id: 'econ-frederick',
        label: 'Barbarossa & Frederick II',
        sublabel: 'Mainz 1181 · Stupor Mundi',
        yearLabel: '1181–1250 CE',
        explanation:
          'Barbarossa led the Third Crusade (1189); brilliant Frederick II ruled cosmopolitan Sicily, studied science, and clashed relentlessly with the Papacy.',
        gombrichDetail:
          'In 1215 England also sealed Magna Carta, curbing arbitrary royal power.',
        accent: 'terracotta',
      },
      {
        id: 'econ-mongols',
        label: 'Mongols 1241 & Rudolf 1273',
        sublabel: 'Breslau & End of Fist-Law',
        yearLabel: '1241–1273 CE',
        explanation:
          'Genghis Khan’s Mongol armies swept from China to Breslau in 1241; after years of German "fist-law" chaos, Rudolf of Habsburg was elected king in 1273.',
        gombrichDetail:
          'Folk tales insisted Barbarossa was only asleep inside Mount Kyffhäuser, waiting to return.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['laws-governance', 'roads-walls'],
    featuredInDepth: true,
  },
  {
    number: 25,
    title: 'Cities and Citizens',
    dateLabel: '1250 – 1450 CE',
    startYear: 1250,
    endYear: 1450,
    era: 'middle-ages',
    primaryRegion: 'mediterranean-europe',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    summary:
      'Behind stone walls where "city air brings freedom," craftsmen organized guilds, masons lifted soaring Gothic cathedrals, universities opened in Paris and Prague (1348), and Joan of Arc rallied France during the Hundred Years War.',
    narrativeBlocks: [
      {
        heading: 'Guilds, Cathedrals, and Shadows in the Streets',
        body: 'If a serf lived inside a free town for a year and a day, "city air brings freedom." Craftsmen progressed from apprentice to journeyman to master inside strict guilds, while whole towns united to raise sky-piercing Gothic cathedrals. Yet fear and intolerance also fueled cruel persecutions of Jews and heretics.',
      },
      {
        heading: 'Universities, Avignon, and Joan of Arc',
        body: 'Scholars gathered at new universities like Paris and Prague (1348). Meanwhile the Papacy moved to Avignon (1305–1376), and England and France waged the devastating Hundred Years War (from 1337)—turned by the young peasant maiden Joan of Arc before she was burned at the stake in 1431.',
      },
    ],
    pullQuote: {
      text: 'City air brings freedom.',
      context: 'Chapter 25 — The medieval proverb celebrating independent townsmen',
    },
    keyQuestions: [
      {
        question: 'How did a young person become a master craftsman in a medieval city?',
        answer:
          'By serving years as an apprentice in a master’s workshop, traveling as a journeyman to learn new techniques, and finally creating a "masterpiece" approved by the guild.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Inside the Late Medieval City (1250–1450)',
    diagramSubtitle:
      'Inspect the institutions that reshaped Europe inside walled towns: guilds, Gothic spires, universities, and national wars.',
    diagramNodes: [
      {
        id: 'ch25-guilds',
        label: 'Guild Ladder',
        sublabel: 'Apprentice → Journeyman → Master',
        yearLabel: 'Town Craft',
        explanation:
          'Strict craft guilds guaranteed quality and fair wages, turning towns into proud hubs of skilled artisans and merchants.',
        accent: 'ochre',
      },
      {
        id: 'ch25-gothic',
        label: 'Gothic Cathedrals & Universities',
        sublabel: 'Paris & Prague (1348)',
        yearLabel: '13th–14th C.',
        explanation:
          'Pointed arches and stained glass lifted stone toward heaven, while universities trained thinkers across Europe.',
        accent: 'slate',
      },
      {
        id: 'ch25-shadows',
        label: 'Avignon Papacy & Persecution',
        sublabel: '1305–1376',
        yearLabel: '14th Century',
        explanation:
          'Church prestige suffered during the Avignon exile, while superstition led to tragic violence against Jews and alleged heretics.',
        accent: 'ink',
      },
      {
        id: 'ch25-joan',
        label: 'Hundred Years War & Joan of Arc',
        sublabel: '1337 → 1431',
        yearLabel: '1431 CE',
        explanation:
          'Shepherd girl Joan of Arc inspired France against English invaders before her capture and execution in 1431.',
        accent: 'terracotta',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption: 'Forces transforming late medieval towns and kingdoms.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'printing-books'],
  },
  {
    number: 26,
    title: 'A New Age',
    dateLabel: '1420 – 1519 CE',
    startYear: 1420,
    endYear: 1519,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['inventions-scripts', 'empires-conquests'],
    summary:
      'In Florence around 1420, artists and scholars awakened to "using your own eyes" in the Renaissance; around 1450 Gutenberg’s movable metal type multiplied books overnight; and gunpowder toppled medieval knights forever.',
    narrativeBlocks: [
      {
        heading: 'Florence, The Medici & Leonardo da Vinci',
        body: 'In wealthy Florence around 1420, the Renaissance ("rebirth") rediscovered ancient Greece and Rome—and more importantly, taught people to look directly at nature with their own eyes. Backed by the Medici family, universal genius Leonardo da Vinci (1452–1519) studied anatomy, flight, engineering, and painting alike.',
      },
      {
        heading: 'Gutenberg’s Printing Press (c. 1450) & Gunpowder',
        body: 'In Mainz around 1450, Johannes Gutenberg cast individual movable metal letters that could be inked, pressed onto paper, and rearranged for any page—turning rare monastery manuscripts into thousands of affordable books. Meanwhile gunpowder cannons shattered stone castles and doomed armored chivalry (as Charles the Bold discovered in 1476), leaving Emperor Maximilian the "Last Knight," painted by Albrecht Dürer.',
      },
    ],
    pullQuote: {
      text: 'At last people dared to open their own eyes and look at the real world around them, instead of only reading what old books said.',
      context: 'Chapter 26 — Capturing the spirit of Florence and Leonardo da Vinci',
    },
    keyQuestions: [
      {
        question: 'Why was Gutenberg’s movable metal type such a leap beyond woodblock printing?',
        answer:
          'A carved woodblock could print only one fixed page; Gutenberg’s durable individual metal letters could be assembled into any page, printed rapidly, and reused for the next book.',
      },
      {
        question: 'What ended the military power of medieval knights and castles?',
        answer:
          'Gunpowder and disciplined foot soldiers—piercing heavy armor and blasting apart castle walls, as seen in Charles the Bold’s defeat in 1476.',
      },
    ],
    diagramKind: 'ch26-printing-renaissance',
    diagramTitle: 'Three Engines of the New Age: Eyes, Type & Gunpowder',
    diagramSubtitle:
      'Compare hand-copying with Gutenberg’s movable metal type, and inspect how Renaissance observation and gunpowder ended the Middle Ages.',
    diagramNodes: [
      {
        id: 'ren-eyes',
        label: 'Florence & "Own Eyes"',
        sublabel: 'Medici & Leonardo (1452–1519)',
        yearLabel: 'From 1420 CE',
        explanation:
          'Florentine artists and scholars revived classical beauty and direct observation of nature—embodied by Leonardo da Vinci’s notebooks on anatomy, light, and flying machines.',
        gombrichDetail:
          'Renaissance means "rebirth"—not merely copying antiquity, but waking up to human curiosity.',
        accent: 'forest',
      },
      {
        id: 'ren-handcopy',
        label: 'Before: Hand-Copied Scrolls',
        sublabel: 'Months per Single Book',
        yearLabel: 'Pre-1450',
        explanation:
          'For a thousand years, producing one single Bible or classic required a scribe’s painstaking labor over months—making books priceless treasures.',
        gombrichDetail:
          'Paper brought earlier via China and the Arab world made the coming printing revolution possible.',
        accent: 'slate',
      },
      {
        id: 'ren-gutenberg',
        label: 'Gutenberg Movable Type',
        sublabel: 'Reusable Cast Metal Letters',
        yearLabel: 'c. 1450 CE',
        explanation:
          'Gutenberg cast sturdy individual metal letters aligned in a press, letting workshops print hundreds of clean copies rapidly and spread ideas across Europe in weeks.',
        gombrichDetail:
          'Without Gutenberg’s press, neither the Renaissance nor the Reformation could have traveled so fast.',
        accent: 'ochre',
      },
      {
        id: 'ren-gunpowder',
        label: 'Gunpowder & The Last Knight',
        sublabel: 'Charles the Bold 1476 · Maximilian',
        yearLabel: '1476–1519',
        explanation:
          'Cannons and firearms ended the knight’s invincibility; Charles the Bold fell to Swiss foot soldiers in 1476, and Emperor Maximilian—portrayed by Dürer—stood as the "Last Knight."',
        gombrichDetail:
          'New ideas, new books, and new weapons closed the medieval chapter for good.',
        accent: 'terracotta',
      },
    ],
    connectedThreads: ['printing-books', 'writing-systems'],
    featuredInDepth: true,
  },
  {
    number: 27,
    title: 'A New World',
    dateLabel: '1492 – 1521 CE',
    startYear: 1492,
    endYear: 1525,
    era: 'discovery-reform',
    primaryRegion: 'americas-global',
    themes: ['trade-migrations', 'empires-conquests', 'inventions-scripts'],
    summary:
      'Guided by the magnetic compass learned from China via the Arabs, Portuguese sailors rounded Africa to India while Christopher Columbus sailed west in 1492—stumbling upon the Americas, where Spanish conquistadors like Cortez soon toppled Montezuma’s Mexico.',
    narrativeBlocks: [
      {
        heading: 'The Compass & Columbus’s 1492 Gamble',
        body: 'Using the Chinese compass transmitted via Arab sailors, Portuguese navigators sought an ocean route around Africa to India’s spices. Convinced the earth was round—though underestimating its size—Christopher Columbus won Queen Isabella’s backing and sailed west in 1492, reaching Caribbean islands he mistook for the Indies.',
      },
      {
        heading: 'Cortez, Montezuma & A Shattered Continent',
        body: 'Soon explorers realized they had found a vast New World. In 1519, Hernán Cortez landed in Mexico with horses and cannons; Aztec Emperor Montezuma’s gleaming island capital fell to Spanish ambition and cruelty, pouring silver and tragedy across the Atlantic.',
      },
    ],
    pullQuote: {
      text: 'Columbus died believing he had reached India—never knowing he had stumbled upon an entire New World.',
      context: 'Chapter 27 — On the irony of the 1492 Atlantic crossing',
    },
    keyQuestions: [
      {
        question: 'What earlier eastern invention allowed European ships to sail out of sight of land?',
        answer:
          'The magnetic compass, invented in China and passed to Mediterranean sailors through the Arab world.',
      },
      {
        question: 'Why did Gombrich describe the conquest of Mexico with sadness?',
        answer:
          'Cortez’s greed for gold destroyed the thriving, intricate civilization of Montezuma’s Aztecs and brought immense suffering to indigenous peoples.',
      },
    ],
    diagramKind: 'ch27-new-world-voyages',
    diagramTitle: 'Expected Indies vs. Actual Globe (1492–1519)',
    diagramSubtitle:
      'Click each navigational milestone to see how the compass, Portuguese African voyages, and Columbus’s westwards gamble redrew the world map.',
    diagramNodes: [
      {
        id: 'nw-compass',
        label: 'Chinese Compass via Arabs',
        sublabel: 'Open-Ocean Navigation',
        yearLabel: 'Pre-1492',
        explanation:
          'Earlier sailors hugged coastlines; the compass needle pointed north even under cloudy skies, unlocking true Atlantic and Indian Ocean crossings.',
        gombrichDetail:
          'A quiet Chinese discovery reshaped the balance of continents centuries later.',
        accent: 'ochre',
      },
      {
        id: 'nw-portugal',
        label: 'Portuguese Route Around Africa',
        sublabel: 'Direct to India’s Spices',
        yearLabel: '1498 CE',
        explanation:
          'Sailing steadily south past Africa’s cape, Portuguese vessels reached India directly by sea—bypassing overland spice tolls.',
        gombrichDetail:
          'Competition between Portugal and Spain drove daring voyages in opposite directions.',
        accent: 'forest',
      },
      {
        id: 'nw-columbus',
        label: 'Columbus Sails West (1492)',
        sublabel: 'Backed by Queen Isabella',
        yearLabel: '1492 CE',
        explanation:
          'Believing Asia lay just across the Atlantic, Columbus landed in the Americas in October 1492—calling its inhabitants "Indians" to the end of his life.',
        gombrichDetail:
          'His calculation of Earth’s circumference was far too small, yet his courage opened the Atlantic.',
        accent: 'slate',
      },
      {
        id: 'nw-cortez',
        label: 'Cortez & Montezuma (1519)',
        sublabel: 'Conquest of Mexico',
        yearLabel: '1519–1521',
        explanation:
          'Armed with steel, horses, and gunpowder, Cortez toppled Montezuma’s Aztec empire in Mexico—launching a ruthless era of Spanish colonial extraction.',
        gombrichDetail:
          'Gombrich does not hide the cruelty and greed that accompanied Europe’s age of discovery.',
        accent: 'terracotta',
      },
    ],
    connectedThreads: ['roads-walls', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 28,
    title: 'A New Faith',
    dateLabel: '1517 – 1533 CE',
    startYear: 1517,
    endYear: 1535,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['religion-belief', 'inventions-scripts'],
    summary:
      'Outraged by the sale of indulgences to fund St Peter’s in Rome, Martin Luther posted his 95 Theses in 1517, stood firm at the Diet of Worms (1521), and translated the Bible into German—sparking the Protestant Reformation alongside Zwingli, Calvin, and Henry VIII.',
    narrativeBlocks: [
      {
        heading: 'Luther, 1517, and the Printed Bible',
        body: 'A century after Jan Hus was burned (1415), German monk Martin Luther protested the selling of pardons (indulgences) in 1517. Gutenberg’s printing presses spread his pamphlets everywhere. Summoned before Emperor Charles V at the Diet of Worms (1521), Luther refused to recant, then hid at Wartburg Castle translating the Bible into vivid German.',
      },
      {
        heading: 'Reformation Splits Europe & Ottomans Reach Vienna',
        body: 'Reformers Zwingli in Zurich and stern Calvin in Geneva pushed further, while England’s Henry VIII broke with Rome in 1533. Meanwhile, Ottoman Turks surged into Europe and besieged Vienna in 1529.',
      },
    ],
    pullQuote: {
      text: 'Here I stand, I can do no other. God help me. Amen.',
      context: 'Chapter 28 — Martin Luther before Emperor Charles V at the Diet of Worms (1521)',
    },
    keyQuestions: [
      {
        question: 'Why did Luther’s protest succeed where Jan Hus’s had been crushed in 1415?',
        answer:
          'Gutenberg’s printing press carried Luther’s 95 Theses and German Bible across Germany in weeks, and sympathetic German princes protected him from imperial arrest.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Reformation Break (1517–1533)',
    diagramSubtitle:
      'Trace how printing amplified Luther’s protest into a lasting split across Western Christianity.',
    diagramNodes: [
      {
        id: 'ch28-theses',
        label: '1517: 95 Theses',
        sublabel: 'Against Indulgences',
        yearLabel: '1517 CE',
        explanation:
          'Protesting money-raising indulgences for St Peter’s, Luther argued salvation came through faith and conscience alone.',
        accent: 'terracotta',
      },
      {
        id: 'ch28-worms',
        label: 'Diet of Worms & Wartburg',
        sublabel: 'German Bible',
        yearLabel: '1521 CE',
        explanation:
          'Defying Emperor Charles V, Luther hid in Wartburg Castle and translated the Bible into vigorous everyday German.',
        accent: 'ochre',
      },
      {
        id: 'ch28-spread',
        label: 'Zwingli, Calvin & Henry VIII',
        sublabel: 'Multiple Reformations',
        yearLabel: '1520s–1533',
        explanation:
          'Switzerland embraced Zwingli and Calvin’s austere reforms while Henry VIII severed England’s Church from Rome in 1533.',
        accent: 'slate',
      },
      {
        id: 'ch28-vienna',
        label: 'Ottomans at Vienna',
        sublabel: 'First Siege',
        yearLabel: '1529 CE',
        explanation:
          'While Christian princes quarreled, Ottoman armies reached the gates of Vienna in 1529 before withdrawing.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'From Wittenberg protest to Europe’s religious divide.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'printing-books'],
  },
  {
    number: 29,
    title: 'The Church at War',
    dateLabel: '1540 – 1588 CE',
    startYear: 1540,
    endYear: 1595,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['religion-belief', 'empires-conquests', 'trade-migrations'],
    summary:
      'The Catholic Church rallied through Ignatius of Loyola’s Jesuits (1540) and the Council of Trent (1545–1563), triggering bitter religious wars across France and the Netherlands until Queen Elizabeth’s ships broke Spain’s Armada in 1588.',
    narrativeBlocks: [
      {
        heading: 'Jesuits, Trent, and Wars of Religion',
        body: 'Former soldier Ignatius of Loyola founded the disciplined Jesuit order (1540), and the Council of Trent (1545–1563) renewed Catholic doctrine. Soon religious hatred exploded: Christian fleets defeated the Ottomans at Lepanto (1571), French Protestants were massacred on St Bartholomew’s Day (1572), and the Dutch fought Spain to win independence (1579).',
      },
      {
        heading: 'Elizabeth I, The Spanish Armada & Global Trade',
        body: 'When Catholic Spain sent its vast Armada against Protestant England in 1588, nimble English ships under Elizabeth I and fierce storms wrecked it—opening the oceans to English and Dutch East India trading companies.',
      },
    ],
    pullQuote: {
      text: 'Both sides fought with terrible fury, convinced they were serving God—forgetting the mercy Christ had actually taught.',
      context: 'Chapter 29 — Gombrich’s lament over the Wars of Religion',
    },
    keyQuestions: [
      {
        question: 'How did the defeat of the Spanish Armada in 1588 shift global sea power?',
        answer:
          'It broke Spain’s monopoly over the oceans, enabling English and Dutch merchant fleets and East India Companies to build worldwide maritime trade.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Counter-Reformation & Ocean Shift (1540–1588)',
    diagramSubtitle:
      'Inspect the religious and maritime turning points from the Jesuits to the Spanish Armada.',
    diagramNodes: [
      {
        id: 'ch29-jesuits',
        label: 'Jesuits & Council of Trent',
        sublabel: 'Catholic Renewal',
        yearLabel: '1540–1563',
        explanation:
          'Ignatius of Loyola’s Jesuits built top schools and missions worldwide while Trent tightened Church discipline.',
        accent: 'forest',
      },
      {
        id: 'ch29-wars',
        label: 'Lepanto & St Bartholomew',
        sublabel: 'Faith & Bloodshed',
        yearLabel: '1571–1572',
        explanation:
          'Sea victory over the Ottomans at Lepanto (1571) was followed by the horrific massacre of French Huguenots in 1572.',
        accent: 'terracotta',
      },
      {
        id: 'ch29-dutch',
        label: 'Dutch Liberation',
        sublabel: 'Defying Spain',
        yearLabel: '1579 CE',
        explanation:
          'Northern Dutch provinces broke free of Spanish rule, becoming a beacon of shipping, art, and freer thought.',
        accent: 'ochre',
      },
      {
        id: 'ch29-armada',
        label: '1588 Spanish Armada',
        sublabel: 'Elizabeth I & Trade',
        yearLabel: '1588 CE',
        explanation:
          'Nimble English ships and storms shattered Philip II’s Armada, launching English and Dutch East India trading ventures.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Counter-Reformation, religious conflict, and maritime ascent.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'roads-walls'],
  },
  {
    number: 30,
    title: 'Terrible Times',
    dateLabel: '1618 – 1648 CE',
    startYear: 1618,
    endYear: 1648,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'The Defenestration of Prague (1618) unleashed the Thirty Years War that devastated Germany until 1648 amid tragic witch hunts—yet in that very darkness, Galileo uncovered mathematical laws of nature and whispered of Earth’s motion (1632).',
    narrativeBlocks: [
      {
        heading: 'The Thirty Years War & Witch Hunts',
        body: 'Beginning when Protestant nobles threw imperial officials out a Prague castle window (1618), the Thirty Years War saw armies under Wallenstein and Sweden’s Gustavus Adolphus trample German villages until the Peace of Westphalia (1648). Superstition also raged in cruel witch trials.',
      },
      {
        heading: 'Galileo’s Telescope & Mathematical Nature (1632)',
        body: 'Amid ruin, a quiet revolution dawned: scientists tested nature by experiment and mathematics. Italian astronomer Galileo Galilei proved Earth orbits the Sun; forced to recant in 1632, legend says he muttered: "And yet it moves!"',
      },
    ],
    pullQuote: {
      text: 'And yet it moves!',
      context: 'Chapter 30 — The defiant words attributed to Galileo after his 1632 trial',
    },
    keyQuestions: [
      {
        question: 'What bright breakthrough emerged during the darkest century of European war?',
        answer:
          'Modern experimental science—led by Galileo applying mathematics and observation to discover universal laws of nature.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'War’s Darkness vs. Science’s Light (1618–1648)',
    diagramSubtitle:
      'Contrast the devastation of the Thirty Years War with the birth of mathematical natural science.',
    diagramNodes: [
      {
        id: 'ch30-prague',
        label: '1618 Defenestration of Prague',
        sublabel: 'Thirty Years War',
        yearLabel: '1618 CE',
        explanation:
          'A Protestant revolt in Prague escalated into a continent-wide war fought across ruined German lands.',
        accent: 'terracotta',
      },
      {
        id: 'ch30-generals',
        label: 'Wallenstein & Gustavus',
        sublabel: 'Peace of Westphalia',
        yearLabel: '1630–1648',
        explanation:
          'Mercenary armies starved cities until exhausted powers signed the Peace of Westphalia in 1648, leaving Germany shattered.',
        accent: 'ink',
      },
      {
        id: 'ch30-witches',
        label: 'Witch Trials',
        sublabel: 'Fear & Superstition',
        yearLabel: '17th Century',
        explanation:
          'Panic and ignorance led courts to persecute thousands of innocent women as witches—a grim shadow of the era.',
        accent: 'ochre',
      },
      {
        id: 'ch30-galileo',
        label: 'Galileo & Laws of Nature',
        sublabel: '"And yet it moves!"',
        yearLabel: '1632 CE',
        explanation:
          'Galileo turned telescopes to the skies and mathematics to falling bodies, launching modern physics despite his 1632 trial.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption: 'Devastating religious war unfolding alongside the birth of modern science.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'printing-books'],
  },
  {
    number: 31,
    title: 'An Unlucky King and a Lucky King',
    dateLabel: '1643 – 1715 CE',
    startYear: 1643,
    endYear: 1715,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'England’s Charles I clashed with Parliament and lost his head (1649) under Oliver Cromwell, while across the Channel France’s "Sun King" Louis XIV (1643–1715) built glittering Versailles at the expense of overburdened peasants.',
    narrativeBlocks: [
      {
        heading: 'England: Parliament & Charles I (1649)',
        body: 'In England, kings could not tax without Parliament. When Charles I tried to rule absolutely, civil war erupted; Puritan general Oliver Cromwell defeated him, Charles was beheaded in 1649, and England ultimately secured parliamentary liberty.',
      },
      {
        heading: 'France: Louis XIV & The Splendor of Versailles',
        body: 'Prepared by Cardinal Richelieu’s centralization, Louis XIV ruled France for seventy-two years (1643–1715) as the dazzling "Sun King." Nobles competed to hand him his shirt at his morning *lever* in Versailles, while crushing taxes drained ordinary French farmers.',
      },
    ],
    pullQuote: {
      text: 'All the gold and mirrors of Versailles were paid for by the sweat and hunger of French peasants who never saw the palace.',
      context: 'Chapter 31 — Exposing the hidden cost of Louis XIV’s absolutism',
    },
    keyQuestions: [
      {
        question: 'How did England and France take opposite political paths in the 1600s?',
        answer:
          'England curbed royal absolutism through Parliament after Charles I’s downfall, whereas France perfected absolute monarchy under Louis XIV—storing up rage that later erupted in 1789.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Two Monarchies: Parliamentary England vs. Absolute France',
    diagramSubtitle:
      'Compare Charles I’s clash with Parliament against Louis XIV’s Sun King court at Versailles.',
    diagramNodes: [
      {
        id: 'ch31-charles',
        label: 'Charles I & Parliament',
        sublabel: 'Beheaded 1649',
        yearLabel: '1649 CE',
        explanation:
          'Trying to govern without Parliament sparked civil war; Oliver Cromwell’s forces prevailed and executed the king.',
        accent: 'slate',
      },
      {
        id: 'ch31-richelieu',
        label: 'Cardinal Richelieu',
        sublabel: 'Centralizing France',
        yearLabel: '1624–1642',
        explanation:
          'Richelieu broke noble independence and laid the administrative foundation for supreme royal power in France.',
        accent: 'ochre',
      },
      {
        id: 'ch31-louis',
        label: 'Louis XIV: The Sun King',
        sublabel: 'Versailles & Morning Lever',
        yearLabel: '1643–1715',
        explanation:
          'Holding glittering court at Versailles, Louis XIV made himself Europe’s model of absolute monarchy, style, and endless war.',
        accent: 'terracotta',
      },
      {
        id: 'ch31-peasants',
        label: 'Crushed Peasantry',
        sublabel: 'Seeds of 1789',
        yearLabel: 'Tax Burden',
        explanation:
          'Exempt nobles danced at Versailles while heavily taxed peasants starved—setting the fuse for the French Revolution.',
        accent: 'ink',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption: 'Diverging political paths of 17th-century England and France.',
      nodes: [],
    },
    connectedThreads: ['laws-governance'],
  },
  {
    number: 32,
    title: 'Meanwhile, Looking Eastwards...',
    dateLabel: '1683 – 1709 CE',
    startYear: 1683,
    endYear: 1725,
    era: 'discovery-reform',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'In 1683 Polish King Jan Sobieski relieved Vienna from the Ottoman siege while Prince Eugene pushed back Turkish rule; meanwhile Tsar Peter the Great dragged Russia into the modern world, founding St Petersburg (1703) and beating Sweden at Poltava (1709).',
    narrativeBlocks: [
      {
        heading: 'Vienna 1683 & Prince Eugene',
        body: 'In 1683, Ottoman armies again surrounded Vienna until Polish King Jan Sobieski charged down from the hills to save the city; brilliant general Prince Eugene then won Hungary back for Austria.',
      },
      {
        heading: 'Peter the Great’s Window to the West',
        body: 'Long isolated under fierce Tsars like Ivan the Terrible, Russia transformed under giant, energetic Peter the Great (from 1689). Working incognito in Dutch shipyards, he sheared nobles’ beards, raised St Petersburg on northern marshes in 1703, and defeated Sweden’s bold King Charles XII at Poltava (1709).',
      },
    ],
    pullQuote: {
      text: 'Peter the Great worked with hammer and saw in Dutch shipyards himself so he could force Russia open toward Europe.',
      context: 'Chapter 32 — On Peter the Great’s relentless modernization of Russia',
    },
    keyQuestions: [
      {
        question: 'Why did Peter the Great build St Petersburg on cold northern swamps in 1703?',
        answer:
          'To open a year-round maritime "window to the West" on the Baltic Sea, linking Russia directly to European ships, trade, and technology.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Eastern Shifts: Vienna Saved & Russia Modernized (1683–1709)',
    diagramSubtitle:
      'Inspect how Ottoman power receded while Russia rose as a major European force.',
    diagramNodes: [
      {
        id: 'ch32-vienna',
        label: '1683 Relief of Vienna',
        sublabel: 'Sobieski & Prince Eugene',
        yearLabel: '1683 CE',
        explanation:
          'Polish King Jan Sobieski broke the Turkish siege of Vienna, and Prince Eugene went on to secure Central Europe.',
        accent: 'terracotta',
      },
      {
        id: 'ch32-ivan',
        label: 'Old Muscovy & Ivan',
        sublabel: 'Isolated Tsardom',
        yearLabel: '16th–17th C.',
        explanation:
          'Ruled autocratically since Ivan the Terrible, Russia remained largely cut off from Western ships and sciences.',
        accent: 'ink',
      },
      {
        id: 'ch32-peter',
        label: 'Peter the Great & St Petersburg',
        sublabel: 'Window to the West',
        yearLabel: '1689–1703',
        explanation:
          'Learning shipbuilding firsthand in Holland, Peter modernized Russia’s navy and built St Petersburg in 1703.',
        accent: 'slate',
      },
      {
        id: 'ch32-poltava',
        label: 'Battle of Poltava',
        sublabel: 'Charles XII Defeated',
        yearLabel: '1709 CE',
        explanation:
          'Defeating warrior-king Charles XII of Sweden in 1709 confirmed Russia as a new great power in Europe.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'The retreat of Ottoman rule and the rise of Petrine Russia.',
      nodes: [],
    },
    connectedThreads: ['roads-walls', 'laws-governance'],
  },
  {
    number: 33,
    title: 'A Truly New Age',
    dateLabel: '1740 – 1776 CE',
    startYear: 1740,
    endYear: 1785,
    era: 'revolutions-modern',
    primaryRegion: 'americas-global',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    summary:
      'The Enlightenment championed three luminous ideals—Tolerance, Reason, and Humanity—inspiring reforms from Austria’s Joseph II to Benjamin Franklin and the 1776 Declaration of American Independence.',
    narrativeBlocks: [
      {
        heading: 'Tolerance, Reason, and Humanity',
        body: 'Eighteenth-century thinkers declared that superstition, torture, and religious hatred must yield to Tolerance, Reason, and Humanity. Even rivals Frederick the Great of Prussia and Empress Maria Theresa of Austria (who fought from 1740 through the Seven Years War) felt its breath—and Maria Theresa’s son Joseph II abolished serfdom and preached religious toleration.',
      },
      {
        heading: '1776: A Free Republic Across the Atlantic',
        body: 'In North America, colonists refused to pay British taxes without representation. Guided by practical Enlightenment thinkers like Benjamin Franklin (inventor of the lightning rod), they proclaimed human equality and independence in 1776—building the first modern republic.',
      },
    ],
    pullQuote: {
      text: 'The three great watchwords of the Enlightenment were simple and noble: Tolerance, Reason, and Humanity.',
      context: 'Chapter 33 — Gombrich’s deep admiration for Enlightenment ideals',
    },
    keyQuestions: [
      {
        question: 'What did the American Independence of 1776 prove to Europeans?',
        answer:
          'That Enlightenment ideals of equal human rights and self-government were not mere philosophers’ dreams—they could be written into law and lived by a real nation.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Three Pillars of the Enlightenment (1740–1776)',
    diagramSubtitle:
      'Click each ideal and historical leap from Central Europe to the 1776 United States.',
    diagramNodes: [
      {
        id: 'ch33-ideals',
        label: 'Tolerance · Reason · Humanity',
        sublabel: 'Age of Enlightenment',
        yearLabel: '18th Century',
        explanation:
          'Thinkers challenged witch hunts, torture, censorship, and intolerance, insisting laws must rest on reason and human dignity.',
        accent: 'forest',
      },
      {
        id: 'ch33-prussia-austria',
        label: 'Frederick II & Maria Theresa',
        sublabel: 'Seven Years War',
        yearLabel: '1740–1763',
        explanation:
          'Prussia and Austria battled over Silesia, yet both monarchs modernized schools, courts, and statecraft.',
        accent: 'terracotta',
      },
      {
        id: 'ch33-joseph',
        label: 'Emperor Joseph II',
        sublabel: 'Abolishes Serfdom',
        yearLabel: '1780s',
        explanation:
          'A passionate reformer, Joseph II freed Austrian peasants from serfdom and granted freedom of worship—though moving too fast for entrenched elites.',
        accent: 'ochre',
      },
      {
        id: 'ch33-1776',
        label: '1776 American Independence',
        sublabel: 'Benjamin Franklin',
        yearLabel: '1776 CE',
        explanation:
          'Rejecting taxation without representation, American colonists declared equal human rights and built an independent republic.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption: 'Enlightenment ideals reshaping European monarchs and inspiring 1776 America.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'religion-reform'],
  },
  {
    number: 34,
    title: 'A Very Violent Revolution',
    dateLabel: '1789 – 1795 CE',
    startYear: 1789,
    endYear: 1795,
    era: 'revolutions-modern',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'philosophy-ideas'],
    summary:
      'Bankrupt and starving under Louis XVI and Marie Antoinette, France erupted in 1789: storming the Bastille, proclaiming the Rights of Man, and spiraling into the Jacobin Reign of Terror and the guillotine until the 1795 Directorate.',
    narrativeBlocks: [
      {
        heading: '1789: Estates-General & Storming the Bastille',
        body: 'After Louis XV’s extravagances, kindly but indecisive Louis XVI and Marie Antoinette faced an empty treasury. Summoned in 1789, commoners led by Mirabeau formed the National Assembly, Paris crowds stormed the Bastille on July 14, and feudal privileges vanished overnight.',
      },
      {
        heading: 'Jacobins, Guillotine & The Reign of Terror',
        body: 'When European monarchies attacked revolutionary France, fear radicalized Paris. Jacobins executed the king and queen, and Robespierre unleashed the bloody Reign of Terror—guillotining even fellow revolutionary Danton before meeting the blade himself, leaving France exhausted under the 1795 Directorate.',
      },
    ],
    pullQuote: {
      text: 'Liberty, Equality, Fraternity began in bright hope—yet terror soon proved that violence devours even its own children.',
      context: 'Chapter 34 — On the tragic descent from 1789 ideals to the Reign of Terror',
    },
    keyQuestions: [
      {
        question: 'How did the hopeful National Assembly of 1789 turn into the Reign of Terror?',
        answer:
          'Foreign invasion, food shortages, and paranoia drove radical Jacobins under Robespierre to treat every critic as a traitor, feeding thousands to the guillotine.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Arc of the French Revolution (1789–1795)',
    diagramSubtitle:
      'Follow the swift escalation from royal bankruptcy to Bastille, Terror, and Directorate.',
    diagramNodes: [
      {
        id: 'ch34-bastille',
        label: '1789: Estates & Bastille',
        sublabel: 'Mirabeau & Assembly',
        yearLabel: 'July 14, 1789',
        explanation:
          'Third Estate delegates formed the National Assembly while Parisian crowds stormed the Bastille fortress, toppling feudal privilege.',
        accent: 'ochre',
      },
      {
        id: 'ch34-war',
        label: 'Monarchs Invade France',
        sublabel: 'Republic Proclaimed',
        yearLabel: '1792–1793',
        explanation:
          'Threatened by Austria and Prussia, revolutionaries deposed and executed Louis XVI and Marie Antoinette.',
        accent: 'slate',
      },
      {
        id: 'ch34-terror',
        label: 'Robespierre & Guillotine',
        sublabel: 'Reign of Terror',
        yearLabel: '1793–1794',
        explanation:
          'Jacobin rule executed nobles, priests, ordinary citizens, and rival Danton alike until terrified lawmakers sent Robespierre himself to the guillotine.',
        accent: 'terracotta',
      },
      {
        id: 'ch34-directorate',
        label: '1795 Directorate',
        sublabel: 'Exhausted France',
        yearLabel: '1795 CE',
        explanation:
          'Weary of chaos and bloodshed, France settled under a corrupt five-man Directorate—ready for a decisive general.',
        accent: 'ink',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Four rapid phases of the French Revolution.',
      nodes: [],
    },
    connectedThreads: ['laws-governance'],
  },
  {
    number: 35,
    title: 'The Last Conqueror',
    dateLabel: '1796 – 1815 CE',
    startYear: 1796,
    endYear: 1821,
    era: 'revolutions-modern',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'Corsican artillery officer Napoleon Bonaparte conquered Europe, wrote the clear Code Napoléon, dissolved the ancient Holy Roman Empire (1806), froze in his 1812 Russian retreat, and fell finally at Waterloo (1815) before the Congress of Vienna.',
    narrativeBlocks: [
      {
        heading: 'From Toulon to Emperor & Code Napoléon',
        body: 'Rising from Toulon, young Napoleon (1769–1821) dazzled in Italy (1796) and Egypt (1798), became Consul (1799), gave France an orderly legal code (*Code Napoléon*), and crowned himself Emperor (1804). In 1805 he triumphed on land at Austerlitz even as Britain ruled the waves at Trafalgar, ending the thousand-year Holy Roman Empire in 1806.',
      },
      {
        heading: 'Moscow 1812, Leipzig, Vienna & Waterloo',
        body: 'Trying to starve Britain via the Continental System, Napoleon invaded Russia in 1812—only to watch Moscow burn and winter destroy his Grand Army. Nations rallied to beat him at Leipzig (1813); after escaping Elba, he lost finally at Waterloo (1815) and died on lonely St Helena while Metternich’s Congress of Vienna redrew Europe.',
      },
    ],
    pullQuote: {
      text: 'Napoleon gave Europe equal laws with one hand while conquering it with the other—awakening nations to fight for their own freedom.',
      context: 'Chapter 35 — The paradox of Napoleon’s imperial legacy',
    },
    keyQuestions: [
      {
        question: 'What stopped Napoleon from conquering Britain and Russia?',
        answer:
          'British naval mastery won at Trafalgar (1805) protected the sea, while Russia’s vast distances, scorched earth, and brutal winter shattered his 1812 invasion.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Rise and Fall of Napoleon (1796–1815)',
    diagramSubtitle:
      'Trace the lightning campaigns, lasting legal code, and winter collapse of Europe’s last conqueror.',
    diagramNodes: [
      {
        id: 'ch35-rise',
        label: 'Italy, Egypt & Code Napoléon',
        sublabel: 'Consul 1799 · Emperor 1804',
        yearLabel: '1796–1804',
        explanation:
          'Swift victories brought Napoleon to power; his Code Napoléon codified equal citizenship before the law across much of Europe.',
        accent: 'ochre',
      },
      {
        id: 'ch35-austerlitz',
        label: 'Austerlitz & Trafalgar',
        sublabel: '1806 End of HRE',
        yearLabel: '1805–1806',
        explanation:
          'Master of the continent after Austerlitz yet blocked at sea after Trafalgar, Napoleon dissolved the Holy Roman Empire in 1806.',
        accent: 'terracotta',
      },
      {
        id: 'ch35-moscow',
        label: '1812 Moscow Retreat',
        sublabel: 'Winter Destroys Army',
        yearLabel: '1812–1813',
        explanation:
          'Invading Russia over the Continental System led to catastrophic frostbite retreat and national defeat at Leipzig (1813).',
        accent: 'slate',
      },
      {
        id: 'ch35-waterloo',
        label: 'Vienna & Waterloo (1815)',
        sublabel: 'Metternich & St Helena',
        yearLabel: '1814–1815',
        explanation:
          'Defeated finally at Waterloo in 1815, Napoleon ended his days on St Helena while Metternich’s Congress of Vienna restored old thrones.',
        accent: 'ink',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Napoleon’s rapid ascent, continental peak, Russian disaster, and final exile.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'roads-walls'],
  },
  {
    number: 36,
    title: 'Men and Machines',
    dateLabel: '1769 – 1848 CE',
    startYear: 1769,
    endYear: 1848,
    era: 'revolutions-modern',
    primaryRegion: 'mediterranean-europe',
    themes: ['inventions-scripts', 'trade-migrations', 'philosophy-ideas'],
    summary:
      'Steam engines (Watt 1769), steamships (Fulton 1807), locomotives (Stephenson 1814/1825), and Morse’s telegraph (1837) transformed human labor faster than any conquest—replacing guild workshops with noisy factories and sparking both Liberalism and Karl Marx’s Socialism (1848).',
    narrativeBlocks: [
      {
        heading: 'Steam, Iron Rails, and Lightning Messages',
        body: 'While quiet Biedermeier parlors enjoyed peace after Napoleon, machines remade the planet. James Watt’s steam engine (1769) powered mechanical looms, Robert Fulton’s steamship (1807) sailed against wind, George Stephenson’s locomotive (1814) opened public railways (1825), and Samuel Morse’s electric telegraph (1837) sent words at lightning speed.',
      },
      {
        heading: 'Weavers’ Misery, Luddites, Liberalism & Marx (1848)',
        body: 'Hand-weavers could not compete with steam looms; starving families worked brutal hours in dark factories, and desperate Luddites smashed machines. Thinkers split on the cure: Liberals demanded free speech and constitutions (sparking revolutions in 1830 and 1848), while Socialists—most famously Karl Marx’s 1848 *Communist Manifesto*—urged workers to abolish private factory ownership.',
      },
    ],
    pullQuote: {
      text: 'The steam engine changed human life more deeply than all the battles of Alexander or Napoleon put together.',
      context: 'Chapter 36 — Measuring the true scale of the Industrial Revolution',
    },
    keyQuestions: [
      {
        question: 'Why did machines that produced more cloth actually make hand-weavers poorer at first?',
        answer:
          'Because one steam-driven factory loom produced cloth far cheaper and faster than dozens of skilled craftsmen, driving hand-weavers into unemployment or grim low-wage factory shifts.',
      },
      {
        question: 'What two rival political movements answered the machine age in 1848?',
        answer:
          'Liberalism (pushing for constitutional freedoms and free enterprise) and Socialism (led by Karl Marx calling for workers to take collective ownership of factories).',
      },
    ],
    diagramKind: 'ch36-steam-factory',
    diagramTitle: 'From Guild Loom to Steam Factory & Telegraph (1769–1848)',
    diagramSubtitle:
      'Compare handcraft workshops against steam-powered industry and inspect the inventions and social movements they triggered.',
    diagramNodes: [
      {
        id: 'ind-guild-loom',
        label: 'Before: Hand-Weaver’s Loom',
        sublabel: 'Muscle, Water & Wind',
        yearLabel: 'Pre-1769',
        explanation:
          'For millennia, goods moved at horse or sail speed and artisans owned their looms at home—slow, personal, and bound to local craft traditions.',
        gombrichDetail:
          'No human had ever traveled faster than a galloping horse before the nineteenth century.',
        accent: 'ochre',
      },
      {
        id: 'ind-watt-rail',
        label: 'Watt, Fulton & Stephenson',
        sublabel: 'Steam, Ships & Railways',
        yearLabel: '1769–1825',
        explanation:
          'Watt’s steam engine (1769) drove factory looms, Fulton’s steamship (1807) conquered rivers, and Stephenson’s railway (1814/1825) linked cities with iron tracks.',
        gombrichDetail:
          'Soon Samuel Morse’s telegraph (1837) sent messages across continents in seconds.',
        accent: 'terracotta',
      },
      {
        id: 'ind-factory-misery',
        label: 'Factories & Luddites',
        sublabel: 'Weavers’ Hardship',
        yearLabel: 'Early 1800s',
        explanation:
          'Crowded industrial towns forced men, women, and children into exhausting factory shifts; desperate hand-weavers (Luddites) smashed mechanical looms in protest.',
        gombrichDetail:
          'Enormous new wealth stood side by side with desperate urban poverty.',
        accent: 'ink',
      },
      {
        id: 'ind-1848-ideas',
        label: 'Liberalism & Marx (1848)',
        sublabel: 'Revolutions & Manifesto',
        yearLabel: '1830 & 1848',
        explanation:
          'Liberals fought for constitutions and voting rights in 1830 and 1848, while Karl Marx published the Communist Manifesto (1848) calling workers to unite.',
        gombrichDetail:
          'The arguments born beside smoky nineteenth-century mills shaped the entire twentieth century.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['roads-walls', 'laws-governance', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 37,
    title: 'Across the Seas',
    dateLabel: '1793 – 1865 CE',
    startYear: 1793,
    endYear: 1865,
    era: 'revolutions-modern',
    primaryRegion: 'south-east-asia',
    themes: ['trade-migrations', 'empires-conquests'],
    summary:
      'European steamships forced open proud China in the Opium War (1839) and sacked Peking’s Summer Palace (1860); Japan responded by rapidly modernizing under the Mikado (from 1850s); while across the Pacific Abraham Lincoln fought the American Civil War (1861–1865) to end slavery.',
    narrativeBlocks: [
      {
        heading: 'China’s Opium War vs. Japan’s Rapid Modernization',
        body: 'In 1793 Emperor Ch’ien-Lung politely told Britain China needed no foreign trinkets. When China banned British opium imports, steam gunboats crushed China in the Opium War (1839), followed by the Taiping Rebellion and the 1860 burning of Peking’s Summer Palace. Seeing China’s humiliation, Japan chose a startlingly different path after 1850: rallying around the Mikado to master Western railways, factories, and fleets in a single generation.',
      },
      {
        heading: 'Abraham Lincoln & The American Civil War (1861–1865)',
        body: 'Meanwhile in the United States, northern industrial states and southern slave plantations clashed over human bondage. President Abraham Lincoln held the Union together through a bitter four-year Civil War (1861–1865) and abolished slavery before an assassin’s bullet took his life.',
      },
    ],
    pullQuote: {
      text: 'Seeing how European guns humbled proud China, Japan resolved to learn every European machine and skill—and did so in astonishing speed.',
      context: 'Chapter 37 — Contrasting China’s and Japan’s 19th-century encounters with the West',
    },
    keyQuestions: [
      {
        question: 'Why did China and Japan react so differently to nineteenth-century Western steamships?',
        answer:
          'China clung to ancient pride until defeated in the Opium War (1839), whereas Japan quickly reformed its government, schools, and industry under the Mikado to stay independent.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Pacific & Atlantic Turning Points (1793–1865)',
    diagramSubtitle:
      'Compare China’s forced opening, Japan’s modernization, and Lincoln’s abolition of slavery.',
    diagramNodes: [
      {
        id: 'ch37-china',
        label: 'China: 1793 → Opium War',
        sublabel: '1839 & Summer Palace 1860',
        yearLabel: '1793–1860',
        explanation:
          'After Ch’ien-Lung declined British trade, British gunboats forced open ports in the Opium War (1839), while Taiping rebels and 1860 invaders weakened the empire.',
        accent: 'terracotta',
      },
      {
        id: 'ch37-japan',
        label: 'Japan Modernizes',
        sublabel: 'Under the Mikado',
        yearLabel: '1850s+',
        explanation:
          'Rather than suffer China’s fate, Japan swiftly adopted Western science, railways, and industry while keeping its independence.',
        accent: 'ochre',
      },
      {
        id: 'ch37-lincoln',
        label: 'Lincoln & Civil War',
        sublabel: 'Slavery Abolished',
        yearLabel: '1861–1865',
        explanation:
          'Abraham Lincoln preserved the American Union and freed enslaved people across the South at immense human cost.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption: 'Three mid-19th-century transformations across Asia and America.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'roads-walls'],
  },
  {
    number: 38,
    title: 'Two New States in Europe',
    dateLabel: '1859 – 1871 CE',
    startYear: 1859,
    endYear: 1875,
    era: 'revolutions-modern',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'While Russia freed its serfs in 1861, two long-divided lands forged modern nation-states: Cavour and Garibaldi unified Italy (1859–1870), and Prussia’s "blood and iron" chancellor Bismarck united Germany at Versailles after defeating Austria (1866) and France (1870).',
    narrativeBlocks: [
      {
        heading: 'Italy United by Cavour & Garibaldi',
        body: 'In a Europe shaped by Austria’s Franz Josef and France’s Napoleon III (while Russia abolished serfdom in 1861), shrewd statesman Cavour and bold red-shirted patriot Garibaldi united Italy’s patchwork kingdoms between 1859 and 1870.',
      },
      {
        heading: 'Bismarck’s "Blood and Iron" German Empire',
        body: 'Prussian minister Otto von Bismarck declared great questions were decided not by speeches, but by "blood and iron." Defeating Austria at Königgrätz (1866) and France at Sedan (1870)—sparking the Paris Commune—he proclaimed the German Empire in Versailles’s Hall of Mirrors, later introducing Europe’s first social insurance for workers.',
      },
    ],
    pullQuote: {
      text: 'The great questions of the day will not be settled by speeches and majority votes, but by blood and iron.',
      context: 'Chapter 38 — Otto von Bismarck’s stark creed of Prussian unification',
    },
    keyQuestions: [
      {
        question: 'How did Bismarck win worker loyalty even while opposing socialists?',
        answer:
          'He introduced pioneering state social insurance for sickness, workplace accidents, and old age—showing governments could protect working families.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Unifying Italy & Germany (1859–1871)',
    diagramSubtitle:
      'Trace the diplomatic and military steps that created two new central European nation-states.',
    diagramNodes: [
      {
        id: 'ch38-serfs',
        label: '1861 Russian Serfs Freed',
        sublabel: 'Reforming East',
        yearLabel: '1861 CE',
        explanation:
          'Russia finally abolished serfdom in 1861, though deep social grievances lingered beneath Tsarism.',
        accent: 'forest',
      },
      {
        id: 'ch38-italy',
        label: 'Cavour & Garibaldi',
        sublabel: 'United Italy',
        yearLabel: '1859–1870',
        explanation:
          'Combining Cavour’s diplomacy with Garibaldi’s volunteers, Italy overcame Austrian rule and united around Rome.',
        accent: 'ochre',
      },
      {
        id: 'ch38-bismarck',
        label: 'Königgrätz (1866) & Sedan (1870)',
        sublabel: 'Bismarck’s Wars',
        yearLabel: '1866–1870',
        explanation:
          'Prussia defeated Austria and then Napoleon III’s France, igniting the Paris Commune and crowning the German Kaiser at Versailles.',
        accent: 'terracotta',
      },
      {
        id: 'ch38-welfare',
        label: 'Social Insurance',
        sublabel: 'Worker Protection',
        yearLabel: '1880s',
        explanation:
          'To ease factory misery and undercut revolutionary anger, Bismarck created state insurance for illness and old age.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption: 'Nation-building in Italy and Germany alongside Russian emancipation.',
      nodes: [],
    },
    connectedThreads: ['laws-governance', 'roads-walls'],
  },
  {
    number: 39,
    title: 'Dividing Up the World',
    dateLabel: '1880 – 1918 CE',
    startYear: 1880,
    endYear: 1918,
    era: 'revolutions-modern',
    primaryRegion: 'americas-global',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Factories outpaced home buyers, triggering a fierce colonial scramble for markets and raw materials—until the 1914 assassination in Sarajevo ignited World War I’s trenches, gas, tanks, and the 1917 Russian Revolution.',
    narrativeBlocks: [
      {
        heading: 'Overproduction & The Scramble for Colonies',
        body: 'Industrial nations produced more goods than their own populations could buy, driving European powers—and newly modernized Japan, which stunned Russia in 1905—to carve up Africa and Asia into rival colonial empires.',
      },
      {
        heading: '1914–1918: The Great War & Time Seen from an Aeroplane',
        body: 'In 1914 an assassination in Sarajevo set rival alliances ablaze. Millions suffered in muddy trenches under poison gas and steel tanks; Russia erupted in Lenin’s 1917 Revolution; and fighting ended in 1918 with the bitter Treaty of Versailles. Closing his original 1935 book, Gombrich pictures history as a broad river viewed from an aeroplane—gliding past bends toward an unknown sea.',
      },
    ],
    pullQuote: {
      text: 'Like looking down from an aeroplane at a great winding river, we see the stretches we have passed—yet cannot see around the next bend.',
      context: 'Chapter 39 — Gombrich’s original 1935 closing image of the river of time',
    },
    keyQuestions: [
      {
        question: 'How did industrial factories fuel colonial rivalry before 1914?',
        answer:
          'Factories needed both cheap raw materials from abroad and captive overseas buyers for surplus goods, turning economic competition into a dangerous arms race.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Colonial Scramble to World War I (1880–1918)',
    diagramSubtitle:
      'Follow the causal pressures from industrial overproduction to Sarajevo, trenches, and 1918.',
    diagramNodes: [
      {
        id: 'ch39-colonies',
        label: 'Scramble for Colonies',
        sublabel: 'Markets & Raw Materials',
        yearLabel: '1880–1905',
        explanation:
          'Industrial rivalries drove empires to carve up continents; Japan’s 1905 victory over Russia showed Asia’s new strength.',
        accent: 'ochre',
      },
      {
        id: 'ch39-sarajevo',
        label: '1914 Sarajevo Spark',
        sublabel: 'Alliances Ignite',
        yearLabel: '1914 CE',
        explanation:
          'An assassination in Sarajevo pulled tangled European alliances into a catastrophic global war.',
        accent: 'terracotta',
      },
      {
        id: 'ch39-trenches',
        label: 'Trenches, Gas & 1917 Russia',
        sublabel: 'Industrialized Warfare',
        yearLabel: '1914–1918',
        explanation:
          'Machine guns, poison gas, and tanks turned war into slaughter, while exhaustion triggered Lenin’s 1917 Russian Revolution.',
        accent: 'ink',
      },
      {
        id: 'ch39-river',
        label: '1918 Versailles & The River',
        sublabel: 'View from an Aeroplane',
        yearLabel: '1918 CE',
        explanation:
          'Peace came in 1918 under the harsh Versailles terms—leaving Gombrich’s river of time curving into an uncertain future.',
        accent: 'slate',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption: 'Industrial competition escalating into global war.',
      nodes: [],
    },
    connectedThreads: ['roads-walls', 'laws-governance'],
  },
  {
    number: 40,
    title: 'The Small Part of the History of the World Which I Have Lived Through Myself: Looking Back',
    dateLabel: '1918 – 1989 CE',
    startYear: 1918,
    endYear: 1989,
    era: 'revolutions-modern',
    primaryRegion: 'americas-global',
    themes: ['philosophy-ideas', 'inventions-scripts', 'empires-conquests'],
    summary:
      'Added by Gombrich decades later, the final chapter reflects on the twentieth century he lived through: world population surging from 2 to 4.5 billion, Hitler’s intolerance and the Holocaust, atomic weapons, medical miracles, the 1989 fall of the Berlin Wall, and hope in international compassion.',
    narrativeBlocks: [
      {
        heading: 'A Shrinking Globe & A Darker Storm',
        body: 'In Gombrich’s own lifetime, humanity grew from 2 billion to 4.5 billion people—enough, he calculated, to wrap around the equator in an endless queue—while radio, airliners, and electronics shrank the planet. Correcting his earlier account of Woodrow Wilson, he confronts the darkest abyss of all: Hitler’s propaganda and intolerance plunging the world into World War II (1939–1945), the Holocaust, and the atomic bombs over Hiroshima and Nagasaki.',
      },
      {
        heading: 'Science’s Blessings, 1989, and Reasons for Hope',
        body: 'Yet Gombrich refuses despair. Medicine conquered once-fatal plagues, people finally tore down the Berlin Wall in 1989 as Communism collapsed, and across borders ordinary people sent international aid to strangers in disaster—proving that humanity’s story still holds room for decency and hope.',
      },
    ],
    pullQuote: {
      text: 'Intolerance and hatred brought the darkest horrors of our century; only kindness, reason, and international help give us hope for tomorrow.',
      context: 'Chapter 40 — Gombrich’s final reflection looking back on the twentieth century',
    },
    keyQuestions: [
      {
        question: 'What visual image does Gombrich use to show twentieth-century population growth?',
        answer:
          'World population rising from 2 billion to 4.5 billion—pictured as a human queue stretching many times around the Earth’s equator on a rapidly shrinking globe.',
      },
      {
        question: 'Where does Gombrich find genuine hope at the very end of the book?',
        answer:
          'In the peaceful collapse of the Berlin Wall in 1989, life-saving medical science, and global humanitarian aid sent across borders whenever disaster strikes.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Gombrich’s Living Century: Peril & Hope (1918–1989)',
    diagramSubtitle:
      'Inspect the twin forces of the twentieth century—destructive intolerance and life-giving solidarity.',
    diagramNodes: [
      {
        id: 'ch40-globe',
        label: '2B → 4.5B Shrinking Globe',
        sublabel: 'Equator Queue Metaphor',
        yearLabel: '20th Century',
        explanation:
          'Population doubled past 4.5 billion while flights and broadcasts turned distant continents into immediate neighbors.',
        accent: 'ochre',
      },
      {
        id: 'ch40-ww2',
        label: 'WWII, Holocaust & Atom Bomb',
        sublabel: 'Peril of Intolerance',
        yearLabel: '1939–1945',
        explanation:
          'Hitler’s propaganda and hatred unleashed World War II, the murder of millions in the Holocaust, and atomic destruction at Hiroshima and Nagasaki.',
        accent: 'terracotta',
      },
      {
        id: 'ch40-science',
        label: 'Blessings of Medicine',
        sublabel: 'Science for Life',
        yearLabel: 'Modern Era',
        explanation:
          'The same scientific intellect that built weapons also wiped out plagues, eased pain, and extended human life.',
        accent: 'slate',
      },
      {
        id: 'ch40-1989',
        label: '1989 Berlin Wall & Global Aid',
        sublabel: 'Gombrich’s Hope',
        yearLabel: '1989 CE',
        explanation:
          'The fall of the Berlin Wall and worldwide compassion during disasters show humanity can still choose tolerance and care.',
        accent: 'forest',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption: 'Weighing the twentieth century’s darkest warnings against its brightest hopes.',
      nodes: [],
    },
    connectedThreads: ['religion-reform', 'printing-books', 'laws-governance'],
  },
];
