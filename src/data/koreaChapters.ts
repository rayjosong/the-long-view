import type { ChapterData } from '../types/history.ts';

/**
 * 14 chapters tracing Korean history from Bronze Age Gojoseon through
 * late twentieth-century democratisation.
 * Structural spine & date verification: Michael J. Seth,
 * "A History of Korea: From Antiquity to the Present" (2011).
 * All summaries, narratives, and diagram notes are original prose.
 */
export const KOREA_CHAPTERS: ReadonlyArray<ChapterData> = [
  {
    number: 1,
    title: 'Gojoseon and Dangun',
    dateLabel: '2333 BCE (traditional) – 108 BCE',
    startYear: -2333,
    endYear: -108,
    era: 'kr-ancient-three-kingdoms',
    primaryRegion: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief'],
    summary:
      'Korea’s earliest state, Gojoseon, emerged in northern Korea and southern Manchuria alongside Bronze Age dolmens and lute-shaped daggers. Later medieval chronicles traced its founding to the mythical ancestor Dangun in 2333 BCE—a traditional date rather than an archaeologically verified one.',
    narrativeBlocks: [
      {
        heading: 'Bronze Age Settlements and the Dangun Founding Tradition',
        body: 'Archaeologists find farming villages, massive stone dolmen tombs, and distinctive mandolin-shaped bronze daggers across the Liaodong region and the Taedong River basin by the first millennium BCE. Centuries later, the thirteenth-century *Samguk Yusa* recorded the founding legend of Dangun, son of Heaven’s lord Hwanung and a bear transformed into a woman, setting his accession at 2333 BCE. Historians treat 2333 BCE as a traditional founding symbol rather than a verified historical date, while recognizing Gojoseon as a real Bronze and early Iron Age polity by the fourth century BCE.',
      },
      {
        heading: 'Wiman Joseon and the Clash with Han China',
        body: 'As iron tools and weapons spread from China during the Warring States turbulence, refugees crossed into Gojoseon. Around 194 BCE, a northern military leader named Wiman seized the throne at Wanggeom-seong near modern Pyongyang and expanded trade between southern Korean polities and China. Alarmed by Gojoseon’s growing control over northeastern trade routes and potential alliance with steppe nomads, Emperor Wu of Han China launched land and sea invasions, toppling the kingdom in 108 BCE.',
      },
    ],
    pullQuote: {
      text: 'Hongik Ingan — “Broadly benefit all humanity.”',
      context: 'Founding motto associated with the Dangun tradition in the Samguk Yusa (13th century)',
      attribution: 'Samguk Yusa tradition',
    },
    keyQuestions: [
      {
        question: 'Why do historians mark 2333 BCE as a traditional date?',
        answer:
          'No contemporary written records survive from the third millennium BCE on the peninsula; the 2333 BCE date was calculated centuries later in medieval chronicles to give Korea an antiquity rivaling China’s legendary Sage Kings. Archaeological state formation in Gojoseon becomes clearly visible in the first millennium BCE.',
      },
      {
        question: 'What physical artifacts prove Gojoseon’s distinct Bronze Age culture?',
        answer:
          'Thousands of stone dolmen burials—more than half of all known dolmens in the world—along with uniquely shaped lute bronze daggers and coarse-lined bronze mirrors mark a regional culture stretching across Liaodong and northern Korea.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Bronze Age Villages to the Fall of Gojoseon',
    diagramSubtitle:
      'Click each stage to see how archaeological evidence and founding tradition intersect in early Korean statehood.',
    diagramNodes: [
      {
        id: 'kr1-dolmens',
        label: 'Dolmen & Bronze Culture',
        sublabel: 'Megalithic tombs & daggers',
        yearLabel: 'c. 1000–400 BCE',
        accent: 'ochre',
        explanation:
          'Chiefdoms across northern Korea and Manchuria erected giant stone dolmens and cast lute-shaped bronze daggers, signaling organized labor and social hierarchy.',
        gombrichDetail:
          'Moving capstones weighing tens of tons required coordinated village leadership well before written chronicles appeared.',
      },
      {
        id: 'kr1-dangun',
        label: 'Dangun Tradition',
        sublabel: 'Traditional founding date',
        yearLabel: '2333 BCE (trad.)',
        accent: 'terracotta',
        explanation:
          'Recorded in the 1280s during Mongol domination, the Dangun story gave Koreans a shared ancestral origin rooted in Mount Paektu and the ideal of benefiting humanity.',
        gombrichDetail:
          'Traditional date only—not archaeologically verified—yet central to Korean cultural memory for over seven centuries.',
      },
      {
        id: 'kr1-wiman',
        label: 'Wiman Joseon & Iron',
        sublabel: 'Trade broker near Pyongyang',
        yearLabel: '194–108 BCE',
        accent: 'slate',
        explanation:
          'Armed with iron weaponry and controlling intermediary trade with Han China, Wiman’s Gojoseon grew wealthy enough to provoke Han Emperor Wu’s armies.',
        gombrichDetail:
          'Gojoseon’s Eight Prohibitions—punishing murder, injury, and theft—reveal an already stratified society with private property.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Archaeological bronze chiefdoms and iron trade power stood behind the legendary memory of Dangun.',
      nodes: [],
    },
    connectedThreads: ['kr-unification-division'],
  },
  {
    number: 2,
    title: 'Han Commanderies and the Proto-Three Kingdoms',
    dateLabel: '108 BCE – 1st century BCE',
    startYear: -108,
    endYear: -1,
    era: 'kr-ancient-three-kingdoms',
    primaryRegion: 'war-foreign-powers',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    summary:
      'After conquering Gojoseon in 108 BCE, the Chinese Han Empire established four military commanderies in the north, notably Lelang near Pyongyang. Contact with Lelang’s bureaucracy, Chinese writing, and ironworking catalyzed southern confederacies—Mahan, Jinhan, and Byeonhan—into early Korean states.',
    narrativeBlocks: [
      {
        heading: 'Lelang as an Imperial Outpost and Cultural Conduit',
        body: 'Three of the four Han commanderies quickly folded or retreated under local resistance, leaving Lelang near the Taedong River as China’s durable foothold until 313 CE. Excavated wooden tombs in Lelang hold lacquered bowls, bronze seals, and fine textiles sent from the Han heartland. Even while resisting Chinese military rule, indigenous elites absorbed classical Chinese writing, administrative habits, and luxury metallurgy through trade and diplomacy with Lelang.',
      },
      {
        heading: 'The Samhan Confederacies and Northern Buyeo',
        body: 'Beyond Han control, vibrant Korean-speaking federations took shape. In Manchuria and the northern highlands, Buyeo and the horse-riding warriors of early Goguryeo formed walled towns along river valleys. Across the southern half of the peninsula, three loose leagues—Mahan in the southwest, Jinhan in the southeast, and iron-rich Byeonhan along the south coast—traded iron ingots as currency to Lelang and early Japan.',
      },
    ],
    pullQuote: {
      text: 'The Byeonhan south exported iron ingots as both metal and money across the Yellow Sea and Korea Strait.',
      context: 'Based on 3rd-century Chinese Wei Chronicle observations of southern Korea',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'How did Chinese commanderies paradoxically strengthen native Korean states?',
        answer:
          'Confronting Han garrisons forced local chiefs to band together militarily, while trade with Lelang supplied literacy, iron technology, and diplomatic models that local rulers adapted to build independent kingdoms.',
      },
      {
        question: 'Why was southern Korea’s iron output so strategically important?',
        answer:
          'Rich iron deposits in Byeonhan (later Gaya) gave southern federations both superior agricultural plows and prized export ingots traded to Han commanderies and Wa communities in Japan.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'North–South Pressures of the Proto-Three Kingdoms',
    diagramSubtitle:
      'Inspect how Han outposts in the north and iron-producing leagues in the south set the stage for full kingdoms.',
    diagramNodes: [
      {
        id: 'kr2-lelang',
        label: 'Lelang Commandery',
        sublabel: 'Han outpost near Pyongyang',
        yearLabel: '108 BCE – 313 CE',
        accent: 'slate',
        explanation:
          'An administrative and trading enclave staffed by Han officials that introduced classical Chinese script, coinage, and bronze mirrors into the peninsula.',
        gombrichDetail:
          'Its presence lasted four centuries until Goguryeo overran Lelang in 313 CE.',
      },
      {
        id: 'kr2-buyeo',
        label: 'Buyeo & Early Goguryeo',
        sublabel: 'Northern cavalry confederacies',
        yearLabel: '1st c. BCE',
        accent: 'terracotta',
        explanation:
          'Mountain-fortress states along the Yalu and Sungari basins resisted Han expansion and forged the warrior traditions of Goguryeo.',
        gombrichDetail:
          'Goguryeo’s rugged terrain made cavalry warfare and stone mountain citadels its signature defense.',
      },
      {
        id: 'kr2-samhan',
        label: 'Samhan Leagues',
        sublabel: 'Mahan, Jinhan, Byeonhan',
        yearLabel: '1st c. BCE – 3rd c. CE',
        accent: 'forest',
        explanation:
          'Dozens of walled farming chiefdoms in southern Korea separated sacred ritual leaders from political chiefs and traded iron ingots across East Asia.',
        gombrichDetail:
          'From Mahan grew Baekje, from Jinhan grew Silla, and from Byeonhan grew the Gaya confederacy.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Foreign commanderies in the north and iron-rich leagues in the south evolved directly into the Three Kingdoms.',
      nodes: [],
    },
    connectedThreads: ['kr-unification-division', 'kr-writing-printing'],
  },
  {
    number: 3,
    title: 'Three Kingdoms: Goguryeo, Baekje, Silla, and Gaya',
    dateLabel: '57 BCE – 668 CE',
    startYear: -57,
    endYear: 668,
    era: 'kr-ancient-three-kingdoms',
    primaryRegion: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief', 'inventions-scripts'],
    summary:
      'For seven centuries, three centralized monarchies—Goguryeo in the north, Baekje in the southwest, and Silla in the southeast—alongside the iron-working Gaya confederacy competed for supremacy while adopting Buddhism, Chinese law codes, and royal tomb artistry.',
    narrativeBlocks: [
      {
        heading: 'Four Polities, One Fierce Rivalry',
        body: 'Goguryeo conquered Lelang in 313 CE and under King Gwanggaeto (r. 391–413) expanded deep into Manchuria, moving its capital to Pyongyang in 427. Maritime Baekje dominated the Han River basin and served as a crucial bridge transmitting Buddhism, Chinese classics, and architecture to Japan. Southeast Silla centralized more slowly around Gyeongju, organizing its aristocracy through the hereditary “bone-rank” system and absorbing the iron-rich Gaya states by 562.',
      },
      {
        heading: 'Buddhism, Statecraft, and Monumental Defense',
        body: 'Each kingdom welcomed Mahayana Buddhism between the late fourth and early sixth centuries to legitimize royal authority above rival noble clans. Goguryeo painted vivid astronomical and hunting murals inside stone tombs; Baekje sculpted serene gilt-bronze Buddhas; Silla buried rulers under gold crowns adorned with comma-shaped jade. When Sui and Tang China launched colossal invasions against Goguryeo in the seventh century, General Eulji Mundeok’s triumph at the Salsu River (612) proved how formidable peninsular defense could be.',
      },
    ],
    pullQuote: {
      text: 'The three kingdoms fought over the Han River valley because whoever held its middle course controlled direct sea lanes to China.',
      context: 'Key geopolitical dynamic of the Three Kingdoms era (4th–7th centuries)',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why did kings across all three states actively sponsor Buddhism?',
        answer:
          'Unlike local clan spirits tied to rival noble lineages, Buddhism offered a universal cosmic law with the monarch framed as its righteous protector, helping kings centralize taxes, laws, and loyalty.',
      },
      {
        question: 'What was Silla’s “bone-rank” (golpum) system?',
        answer:
          'A strict hereditary status hierarchy centered in Gyeongju that determined everything from which court offices a family could hold to the size of their house and color of their robes.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Four Rival Powers of Early Korea',
    diagramSubtitle:
      'Inspect how Goguryeo, Baekje, Silla, and Gaya balanced warfare, diplomacy, and cultural exchange.',
    diagramNodes: [
      {
        id: 'kr3-goguryeo',
        label: 'Goguryeo',
        sublabel: 'Northern martial power',
        yearLabel: '37 BCE – 668 CE',
        accent: 'terracotta',
        explanation:
          'Stretched from Pyongyang across southern Manchuria; repelled massive Sui Chinese invasions (612) and left dramatic tomb murals.',
        gombrichDetail:
          'King Gwanggaeto’s 6-meter stele (414 CE) remains one of East Asia’s richest primary inscriptions.',
      },
      {
        id: 'kr3-baekje',
        label: 'Baekje',
        sublabel: 'Maritime & cultural bridge',
        yearLabel: '18 BCE – 660 CE',
        accent: 'slate',
        explanation:
          'Rooted in the fertile southwest, Baekje cultivated close maritime ties with southern China and transmitted Buddhist scriptures and craftsmanship to Japan.',
        gombrichDetail:
          'Its gilt-bronze incense burner reveals extraordinary refinement in metalwork and Daoist-Buddhist symbolism.',
      },
      {
        id: 'kr3-silla',
        label: 'Silla',
        sublabel: 'Gyeongju gold-crown court',
        yearLabel: '57 BCE – 935 CE',
        accent: 'ochre',
        explanation:
          'Shielded behind mountains in the southeast, Silla built a cohesive aristocratic military youth corps (hwarang) and ultimately forged the winning alliance with Tang China.',
        gombrichDetail:
          'Gyeongju’s Cheomseongdae observatory (7th century) still stands as East Asia’s oldest surviving stone astronomical tower.',
      },
      {
        id: 'kr3-gaya',
        label: 'Gaya Confederacy',
        sublabel: 'Iron armor & sea trade',
        yearLabel: '1st c. – 562 CE',
        accent: 'forest',
        explanation:
          'A federation of southern iron-producing states famous for iron lamellar armor, fine stoneware, and the gayageum zither before absorption by Silla.',
        gombrichDetail:
          'Gaya’s decentralized league never unified into one monarchy, leaving it vulnerable to Silla’s expansion.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Competition among Goguryeo, Baekje, Silla, and Gaya forged enduring Korean art, Buddhism, and state institutions.',
      nodes: [],
    },
    connectedThreads: ['kr-unification-division', 'kr-buddhism-confucianism'],
  },
  {
    number: 4,
    title: 'Unification under Silla and Balhae in the North',
    dateLabel: '668 – 935 CE',
    startYear: 668,
    endYear: 935,
    era: 'kr-silla-goryeo',
    primaryRegion: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    summary:
      'Allying with Tang China, Silla defeated Baekje (660) and Goguryeo (668), then drove out Tang armies by 676 to rule most of the peninsula. To the north, former Goguryeo general Dae Joyeong founded Balhae (698–926), creating Korea’s Northern and Southern States era.',
    narrativeBlocks: [
      {
        heading: 'Silla’s Victory and Gyeongju’s Buddhist Golden Age',
        body: 'Unification under Silla ended centuries of peninsular civil war and ushered in an extraordinary flowering of Buddhist art and scholarship centered at Gyeongju. Artisans carved the serene granite Buddha of Seokguram Grotto and built Bulguksa Temple, while monks such as Wonhyo popularized Pure Land Buddhism so ordinary villagers could chant and participate. Korean merchants like Jang Bogo patrolled Yellow Sea trade routes linking Tang China, Silla, and Japan.',
      },
      {
        heading: 'Balhae in the North and Late Silla Fracture',
        body: 'In Manchuria and northern Korea, refugees from Goguryeo joined Malgal tribes in 698 to establish Balhae, a prosperous kingdom Chinese chronicles nicknamed the “Flourishing Land in the East.” Yet inside Silla, the rigid bone-rank hierarchy blocked talented lower-rank scholars (such as Choe Chiwon) from top office. By the late ninth century, rural strongmen rebelled and the peninsula briefly broke into the Later Three Kingdoms.',
      },
    ],
    pullQuote: {
      text: 'The Buddha’s truth belongs not to temple scholars alone, but to every villager who sings in the market square.',
      context: 'Spirit of Monk Wonhyo’s inclusive seventh-century teaching in Unified Silla',
      attribution: 'Unified Silla Tradition',
    },
    keyQuestions: [
      {
        question: 'Why do modern historians call 698–926 the “Northern and Southern States” period?',
        answer:
          'Silla united the peninsula only up to the Taedong River, while Balhae—led by Goguryeo elites—controlled northern Korea and Manchuria for over two centuries before falling to the Khitans in 926.',
      },
      {
        question: 'What weakened Unified Silla after two centuries of prosperity?',
        answer:
          'Aristocratic factionalism in Gyeongju, rigid bone-rank barriers that alienated provincial gentry and educated “head-rank six” scholars, and crushing peasant tax burdens triggered regional rebellions.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Northern & Southern States: Unified Silla and Balhae',
    diagramSubtitle:
      'Trace how Silla’s alliance with Tang turned into resistance, cultural fluorescence, and eventual fragmentation.',
    diagramNodes: [
      {
        id: 'kr4-unify',
        label: 'Silla–Tang Wars',
        sublabel: 'Conquest then Tang expulsion',
        yearLabel: '660–676 CE',
        accent: 'terracotta',
        explanation:
          'After jointly toppling Baekje and Goguryeo, Silla fought an eight-year war to expel Tang garrisons and secure independent rule south of the Taedong River.',
        gombrichDetail:
          'Silla’s alliance with Goguryeo and Baekje survivors against Tang laid the foundation for a shared peninsular identity.',
      },
      {
        id: 'kr4-gyeongju',
        label: 'Gyeongju & Seokguram',
        sublabel: 'Buddhist art & woodblock print',
        yearLabel: '8th century',
        accent: 'ochre',
        explanation:
          'Gyeongju grew into a cosmopolitan capital of stone temples, bronze bells, and the Pure Light Dharani Sutra—the world’s oldest surviving woodblock-printed scroll (discovered at Bulguksa).',
        gombrichDetail:
          'Seokguram Grotto’s geometric granite dome aligns so sunrise over the East Sea illuminates the Buddha’s brow.',
      },
      {
        id: 'kr4-balhae',
        label: 'Kingdom of Balhae',
        sublabel: 'Goguryeo successor in north',
        yearLabel: '698–926 CE',
        accent: 'slate',
        explanation:
          'Founded by Dae Joyeong across Manchuria and northern Korea, Balhae traded furs, horses, and scholarship with Tang China and Japan.',
        gombrichDetail:
          'When Khitan Liao armies conquered Balhae in 926, tens of thousands of its elites fled south into the new Goryeo dynasty.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Unified Silla forged a lasting linguistic and cultural core in the south while Balhae carried Goguryeo’s northern legacy.',
      nodes: [],
    },
    connectedThreads: [
      'kr-unification-division',
      'kr-buddhism-confucianism',
      'kr-writing-printing',
    ],
  },
  {
    number: 5,
    title: 'Goryeo',
    dateLabel: '918 – 1392 CE',
    startYear: 918,
    endYear: 1392,
    era: 'kr-silla-goryeo',
    primaryRegion: 'culture-ideas',
    themes: ['inventions-scripts', 'religion-belief', 'empires-conquests'],
    summary:
      'Wang Geon reunified the peninsula as Goryeo (source of the name “Korea”) with its capital at Kaesong. Across nearly five centuries, Goryeo achieved luminous celadon ceramics, carved the 81,000-block Tripitaka Koreana against Mongol invasions, and pioneered cast metal movable type in the early thirteenth century.',
    narrativeBlocks: [
      {
        heading: 'Celadon, the Tripitaka Koreana, and Metal Movable Type',
        body: 'Goryeo aristocracy paired civil service exams with deep Buddhist patronage, producing jade-green *cheongja* celadon pottery famed even in Song China for its inlaid crane-and-cloud designs. When Mongol armies devastated the peninsula after 1231, the Goryeo court retreated to Ganghwa Island and carved the complete Buddhist canon—the *Tripitaka Koreana*—onto more than 81,000 birch woodblocks without a single known error. Even earlier, in the early thirteenth century (recorded in 1234), Goryeo artisans cast movable metal type to print ritual texts, culminating in the surviving 1377 Buddhist anthology *Jikji*—over seventy years before Gutenberg’s press.',
      },
      {
        heading: 'Khitan Wars, Military Rule, and Mongol Entanglement',
        body: 'Positioned beside turbulent northern empires, Goryeo fought off three Khitan invasions (culminating in General Gang Gam-chan’s 1019 victory at Gwiju). After 1170, disenfranchised military generals seized control of the state for a century, guiding fierce resistance against the Mongols. Following peace in 1270, Goryeo survived as a semi-autonomous kingdom tied to Yuan China by royal marriages—opening a corridor through which Neo-Confucianism entered Korea and set the stage for dynastic change.',
      },
    ],
    pullQuote: {
      text: 'The jade-green glaze of Goryeo celadon was praised by Song visitors as “first under heaven.”',
      context: 'From the 12th-century Chinese envoy Xu Jing’s account of Kaesong',
      attribution: 'Xu Jing (1123)',
    },
    keyQuestions: [
      {
        question: 'Why did Goryeo invent cast metal movable type in the early 13th century?',
        answer:
          'Woodblock carving suited massive runs of single classics, but printing smaller editions of administrative codes, medical manuals, and Buddhist texts with reusable bronze characters saved wood and labor when the court was besieged on Ganghwa Island.',
      },
      {
        question: 'Why did the Tripitaka Koreana woodblocks survive nearly eight centuries intact?',
        answer:
          'Craftsmen soaked birch timber in seawater, boiled it in salt water, dried it in shade for years, lacquered the carved blocks against insects, and housed them in Haeinsa Temple’s naturally ventilated wooden halls.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Three Cultural Triumphs of Goryeo Craft & Print',
    diagramSubtitle:
      'Click each breakthrough to examine celadon ceramics, the Tripitaka Koreana, and 13th-century cast metal movable type.',
    diagramNodes: [
      {
        id: 'kr5-celadon',
        label: 'Inlaid Celadon',
        sublabel: 'Jade-green cheongja glaze',
        yearLabel: '11th–13th c.',
        accent: 'forest',
        explanation:
          'Goryeo potters perfected translucent kingfisher-green glazes and invented *sanggam* inlay—carving patterns into clay, filling them with white and black slip, and firing under a clear green glaze.',
        gombrichDetail:
          'Song Chinese connoisseurs ranked Goryeo’s celadon color among the finest aesthetic achievements in East Asia.',
      },
      {
        id: 'kr5-tripitaka',
        label: 'Tripitaka Koreana',
        sublabel: '81,258 carved woodblocks',
        yearLabel: '1236–1251 CE',
        accent: 'ochre',
        explanation:
          'Carved as a spiritual offering for national protection during the Mongol invasions, it remains the most complete and accurate surviving East Asian Buddhist canon.',
        gombrichDetail:
          'Over 52 million classical Chinese characters were engraved in uniform calligraphy and still rest at Haeinsa Temple.',
      },
      {
        id: 'kr5-metal-type',
        label: 'Cast Metal Movable Type',
        sublabel: 'Early 13th c. & Jikji (1377)',
        yearLabel: '1234 & 1377 CE',
        accent: 'terracotta',
        explanation:
          'Goryeo printers cast individual bronze characters in sand molds by 1234 to print court ritual books, and printed *Jikji* in Cheongju in 1377—the world’s oldest extant book printed with movable metal type.',
        gombrichDetail:
          'Because classical Chinese required thousands of distinct characters, woodblocks remained common, yet metal type transformed elite state printing.',
      },
      {
        id: 'kr5-kaesong',
        label: 'Kaesong & International Trade',
        sublabel: 'Origin of the name “Korea”',
        yearLabel: '918–1392 CE',
        accent: 'slate',
        explanation:
          'Arab, Persian, and Chinese merchants trading at Byeongnando port near Kaesong carried the name “Goryeo” westward, giving Europe the modern name “Korea.”',
        gombrichDetail:
          'Goryeo’s cosmopolitan port linked the peninsula directly into the maritime Silk Road.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Even under Khitan and Mongol invasions, Goryeo artisans set world landmarks in ceramics and printing.',
      nodes: [],
    },
    connectedThreads: [
      'kr-writing-printing',
      'kr-buddhism-confucianism',
      'kr-unification-division',
    ],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (Franciscans in Yuan era, 1294)',
        description:
          'See how Goryeo’s Yuan-era connection paralleled Franciscan envoys reaching Beijing.',
      },
    ],
  },
  {
    number: 6,
    title: 'Joseon, a Confucian Kingdom',
    dateLabel: '1392 – 1897 CE',
    startYear: 1392,
    endYear: 1897,
    era: 'kr-joseon',
    primaryRegion: 'religion-society',
    themes: ['philosophy-ideas', 'empires-conquests', 'religion-belief'],
    summary:
      'General Yi Seong-gye and Neo-Confucian reformers overthrew Goryeo in 1392, moving the capital to Hanseong (Seoul) and founding the five-century Joseon dynasty. Joseon replaced Buddhist dominance with a deeply Neo-Confucian scholar-official order led by the *yangban* elite.',
    narrativeBlocks: [
      {
        heading: 'A New Capital and a Confucian Blueprint',
        body: 'When Ming China replaced the Mongols, General Yi Seong-gye turned his army back from the Yalu River, seized power, and founded Joseon in 1392—choosing the ancient name of Gojoseon to signal renewal. Planners built Hanseong (modern Seoul) nestled between Bukhansan Mountain and the Han River, anchored by Gyeongbokgung Palace, royal ancestral shrines, and four grand gates named for Confucian virtues.',
      },
      {
        heading: 'Yangban Examinations, Scholarly Debates, and Social Order',
        body: 'Joseon’s founders stripped wealthy monasteries of land and elevated Zhu Xi’s Neo-Confucianism as state orthodoxy. Male aristocrats (*yangban*) competed in rigorous civil and military examinations (*gwageo*) to enter government, while independent censorial offices checked royal power. Over centuries, Neo-Confucian family rituals reshaped inheritance, ancestor veneration, and village academies (*seowon*), giving Korea extraordinary institutional stability—alongside rigid status divisions and fierce court factionalism.',
      },
    ],
    pullQuote: {
      text: 'A kingdom endures not by the strength of its spears alone, but by the righteousness of its laws and the learning of its ministers.',
      context: 'Core principle of Jeong Do-jeon’s constitutional design for early Joseon',
      attribution: 'Early Joseon Statecraft',
    },
    keyQuestions: [
      {
        question: 'Why did early Joseon reformers displace Buddhism with Neo-Confucianism?',
        answer:
          'Reformers blamed wealthy, tax-exempt Goryeo temples for draining state revenue and saw Neo-Confucian ethics as a practical framework for land reform, honest administration, and moral family order.',
      },
      {
        question: 'How were Joseon monarchs checked by their own officials?',
        answer:
          'Three specialized censorial offices held the constitutional duty to criticize royal policy, audit appointments, and keep daily Veritable Records (*Joseon Wangjo Sillok*) that even the king was forbidden to read.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Institutional Architecture of Confucian Joseon',
    diagramSubtitle:
      'Inspect the four pillars that sustained the Joseon dynasty for more than five hundred years.',
    diagramNodes: [
      {
        id: 'kr6-hanseong',
        label: 'Hanseong (Seoul)',
        sublabel: 'Planned geomantic capital',
        yearLabel: '1394 CE',
        accent: 'terracotta',
        explanation:
          'Built along geomantic principles with mountains to the north and the Han River to the south, organizing palaces, markets, and Confucian academies in clear spatial order.',
        gombrichDetail:
          'Four main gates—Heunginjimun, Donuimun, Sungnyemun, and Sukjeongmun—embodied benevolence, righteousness, propriety, and wisdom.',
      },
      {
        id: 'kr6-yangban',
        label: 'Yangban & Exams',
        sublabel: 'Civil & military scholar elite',
        yearLabel: '1392–1894',
        accent: 'slate',
        explanation:
          'Hereditary aristocratic status combined with fierce classical civil-service exams (*gwageo*) produced a highly literate governing bureaucracy.',
        gombrichDetail:
          'Mastery of Confucian classics opened office, while specialized technical classes (*jungin*) handled medicine, astronomy, and translation.',
      },
      {
        id: 'kr6-sillok',
        label: 'Censors & Veritable Records',
        sublabel: 'Independent historical check',
        yearLabel: '1413–1865',
        accent: 'ochre',
        explanation:
          'Royal historians recorded court debates verbatim and stored copies in four remote mountain archives so neither fire nor monarchs could erase the record.',
        gombrichDetail:
          'The *Joseon Wangjo Sillok* spans 472 years and remains one of the longest continuous historical records in the world.',
      },
      {
        id: 'kr6-seowon',
        label: 'Seowon & Moral Order',
        sublabel: 'Neo-Confucian academies',
        yearLabel: '16th–19th c.',
        accent: 'forest',
        explanation:
          'Private provincial academies trained scholars in ethics and metaphysics—most famously led by Yi Hwang (Toegye) and Yi I (Yulgok)—shaping rural society deeply.',
        gombrichDetail:
          'Later in Joseon, Practical Learning (*Silhak*) scholars also used Chinese-translated books to question rigid orthodoxy.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'A tightly woven balance of king, scholar-officials, independent historians, and local academies anchored Joseon for 505 years.',
      nodes: [],
    },
    connectedThreads: ['kr-buddhism-confucianism', 'kr-writing-printing'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (Books reach Joseon scholars, early 1600s)',
        description:
          'Explore how Joseon envoys returning from Beijing introduced European science and Christian texts to Silhak thinkers.',
      },
    ],
  },
  {
    number: 7,
    title: 'King Sejong and Hangul',
    dateLabel: '1418 – 1450 CE · Hangul proclaimed 1446',
    startYear: 1418,
    endYear: 1450,
    era: 'kr-joseon',
    primaryRegion: 'culture-ideas',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    summary:
      'King Sejong the Great turned his court’s Hall of Worthies into an engine of scientific and literary innovation—sponsoring rain gauges, sundials, and astronomy. His crowning achievement was Hangul, a phonetic alphabet invented in 1443 and proclaimed in 1446 so ordinary Koreans could read and write their own language.',
    narrativeBlocks: [
      {
        heading: 'Why Sejong Designed a Brand-New Alphabet',
        body: 'For over a thousand years, Koreans spoke Korean yet wrote in classical Chinese characters (*hanja*), a foreign grammar requiring years of aristocratic study. Commoners could not read laws, farming manuals, or petitions. Working secretly with scholars of the Hall of Worthies (*Jiphyeonjeon*), King Sejong created a rational 28-letter phonetic alphabet (*Hunminjeongeum*, “The Proper Sounds for the Instruction of the People”), completed in late 1443 and officially promulgated in 1446 despite sharp protest from conservative ministers who feared losing elite literary monopoly.',
      },
      {
        heading: 'Phonetic Science and Practical Invention',
        body: 'Hangul is unique among world scripts because its basic consonant shapes visually depict the position of the tongue, lips, teeth, and throat when pronouncing each sound, while vowels combine dots and lines symbolizing heaven, earth, and humanity. Letters assemble neatly into compact syllable blocks. Alongside Hangul, Sejong backed low-born engineer Jang Yeong-sil to build water clocks, armillary spheres, and the *cheugugi*—standardized cylindrical rain gauges placed nationwide to measure harvests accurately.',
      },
    ],
    pullQuote: {
      text: 'The sounds of our country’s language differ from China’s, so many common people cannot express their thoughts; out of compassion I have newly made twenty-eight letters, wishing everyone to learn them easily.',
      context: 'Preface to the Hunminjeongeum, proclaimed by King Sejong in 1446 (paraphrased from public-domain original)',
      attribution: 'King Sejong, Hunminjeongeum (1446)',
    },
    keyQuestions: [
      {
        question: 'What makes Hangul’s letter shapes linguistically revolutionary?',
        answer:
          'Unlike alphabets inherited by historical accident, Hangul’s consonants are featural diagrams of the vocal organs—adding a stroke marks aspiration or stronger airflow—allowing an adult to grasp the script’s logic in hours.',
      },
      {
        question: 'Why did senior Confucian scholars initially oppose Hangul?',
        answer:
          'Conservative ministers like Choe Malli argued that abandoning Chinese characters would distance Korea from civilized Confucian learning and blur social hierarchy; yet Hangul quietly flourished among women, poets, and commoners until becoming Korea’s universal script.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How Hangul Works & Sejong’s Scientific Court',
    diagramSubtitle:
      'Click each component to explore how speech anatomy, syllable blocks, and state science converged under Sejong.',
    diagramNodes: [
      {
        id: 'kr7-problem',
        label: 'The Literacy Gap',
        sublabel: 'Spoken Korean vs. Hanja',
        yearLabel: 'Before 1443',
        accent: 'slate',
        explanation:
          'Korean grammar and polysyllabic words did not match classical Chinese characters, locking peasants and women out of legal codes and everyday writing.',
        gombrichDetail:
          'Sejong noted that falsely accused villagers could not even write down their own defense.',
      },
      {
        id: 'kr7-shapes',
        label: 'Articulatory Letter Shapes',
        sublabel: 'Tongue, lips & throat geometry',
        yearLabel: '1443 CE',
        accent: 'terracotta',
        explanation:
          'Basic consonants mirror speech organs (ㄱ models the back of the tongue blocking the throat; ㅁ models the mouth), while vowels derive from cosmic symbols (•, ㅡ, ㅣ).',
        gombrichDetail:
          'Linguists still regard Hangul as one of the most scientifically designed writing systems in human history.',
      },
      {
        id: 'kr7-promulgate',
        label: 'Hunminjeongeum Proclaimed',
        sublabel: 'Syllable-block alphabet',
        yearLabel: '1446 CE',
        accent: 'ochre',
        explanation:
          'Letters group into tidy consonant-vowel(-consonant) syllable squares, enabling rapid visual reading and practical printing for manuals, songs, and translations.',
        gombrichDetail:
          'South Korea celebrates Hangul Day every October 9 to commemorate the 1446 proclamation.',
      },
      {
        id: 'kr7-science',
        label: 'Rain Gauges & Astronomy',
        sublabel: 'Jang Yeong-sil’s instruments',
        yearLabel: '1430s–1440s',
        accent: 'forest',
        explanation:
          'Sejong promoted talented engineer Jang Yeong-sil from slave status to design self-striking water clocks, Seoul-calibrated calendars, and nationwide rain gauges (*cheugugi*).',
        gombrichDetail:
          'Standardized rainfall measurements helped Joseon courts adjust farm taxes fairly during drought.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Compassionate statecraft and empirical science united in 1446 to give Korea one of the world’s clearest scripts.',
      nodes: [],
    },
    connectedThreads: ['kr-writing-printing', 'kr-buddhism-confucianism'],
  },
  {
    number: 8,
    title: 'Imjin War and Admiral Yi Sun-sin',
    dateLabel: '1592 – 1598 CE',
    startYear: 1592,
    endYear: 1598,
    era: 'kr-joseon',
    primaryRegion: 'war-foreign-powers',
    themes: ['empires-conquests', 'inventions-scripts'],
    summary:
      'In 1592, Japanese warlord Toyotomi Hideyoshi invaded Korea with over 150,000 seasoned troops as a stepping-stone to conquer Ming China. Though Seoul fell in weeks, Korean irregular militias, Ming allied armies, and Admiral Yi Sun-sin’s undefeated naval fleet shattered Japanese supply lines and forced a final withdrawal in 1598.',
    narrativeBlocks: [
      {
        heading: 'Blitz Invasion and Righteous Armies',
        body: 'Fresh from unifying Japan and armed with matchlock muskets, Hideyoshi’s forces stormed Busan in spring 1592 and raced north to Hanseong and Pyongyang while King Seonjo fled toward the Chinese border. Yet Japanese planners miscalculated Korean resistance: local Confucian scholars, peasants, and Buddhist warrior monks organized “Righteous Armies” (*uibyeong*) to harass garrisons, while Ming China sent massive relief armies south across the Yalu.',
      },
      {
        heading: 'Admiral Yi Sun-sin and Mastery of the Southern Sea',
        body: 'The war’s decisive hinge turned at sea. Admiral Yi Sun-sin drilled his southern fleet in heavy cannon fire, mastered narrow coastal tides, and deployed iron-spiked covered warships—the famous turtle ships (*geobukseon*)—as shock vessels. At Hansan Island (1592), his Crane-Wing formation annihilated the Japanese armada, cutting off maritime resupply to troops in northern Korea. Even after court intrigue briefly imprisoned him, Yi returned with just thirteen ships to defeat over a hundred enemy vessels at Myeongnyang (1597) before dying in the war’s victorious final sea battle at Noryang (1598).',
      },
    ],
    pullQuote: {
      text: 'The battle is at its height; do not announce my death.',
      context: 'Admiral Yi Sun-sin’s final command at the Battle of Noryang, 1598 (from Nanjung Ilgi tradition)',
      attribution: 'Admiral Yi Sun-sin (1598)',
    },
    keyQuestions: [
      {
        question: 'Why did Yi Sun-sin’s naval victories decide a mostly land war?',
        answer:
          'Japanese forces in northern Korea depended on coastal grain and ammunition convoys sailing around the southwest coast. By sealing the sea lanes, Yi starved Hideyoshi’s advance and prevented an invasion of Ming China.',
      },
      {
        question: 'What long-term devastation did the Imjin War leave on Korea?',
        answer:
          'Farmland, palaces, temples, and tax registers were burned across the peninsula, populations fell sharply, and skilled Korean potters were abducted to Japan—yet Joseon survived and rebuilt for three more centuries.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How Korea Turned Back the Imjin Invasions (1592–1598)',
    diagramSubtitle:
      'Inspect the three-part defense—naval blockade, guerrilla militias, and Ming alliance—that defeated Hideyoshi’s campaign.',
    diagramNodes: [
      {
        id: 'kr8-landing',
        label: 'Busan Landing & Advance',
        sublabel: 'Matchlock muskets march north',
        yearLabel: 'Spring 1592',
        accent: 'terracotta',
        explanation:
          'Hideyoshi’s veterans rapidly captured Busan, Hanseong, and Pyongyang, expecting quick surrender and an open road to Beijing.',
        gombrichDetail:
          'Joseon had enjoyed two centuries of peace and lacked large standing musket regiments at the war’s outset.',
      },
      {
        id: 'kr8-yi',
        label: 'Yi Sun-sin’s Sea Blockade',
        sublabel: 'Hansan (1592) & Myeongnyang (1597)',
        yearLabel: '1592–1598',
        accent: 'slate',
        explanation:
          'Combining broadside cannon warships (*panokseon*), spiked turtle ships (*geobukseon*), and tidal knowledge, Yi remained undefeated across 23 engagements.',
        gombrichDetail:
          'His wartime *Nanjung Ilgi* diary records meticulous shipbuilding, intelligence, and unyielding devotion to his sailors.',
      },
      {
        id: 'kr8-uibyeong',
        label: 'Righteous Armies & Ming Aid',
        sublabel: 'Guerrillas & regional alliance',
        yearLabel: '1592–1598',
        accent: 'forest',
        explanation:
          'Peasant militias, monk-soldiers under Seosan, and Ming expeditionary armies retook Pyongyang and pinned Japanese troops to southern coastal forts.',
        gombrichDetail:
          'Following Hideyoshi’s death in 1598 and the Battle of Noryang, Japanese armies evacuated the peninsula completely.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Sea power, local militias, and regional diplomacy turned near-collapse in 1592 into strategic survival in 1598.',
      nodes: [],
    },
    connectedThreads: ['kr-resistance-independence', 'kr-unification-division'],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 10,
        label: 'Meanwhile in China: Late Ming Dynasty (Ch. 10)',
        description:
          'See how Ming China’s costly intervention in Korea strained imperial finances alongside Matteo Ricci’s arrival in Beijing.',
      },
    ],
  },
  {
    number: 9,
    title: 'Isolation, Reform, and Opening',
    dateLabel: '1637 – 1897 CE',
    startYear: 1637,
    endYear: 1897,
    era: 'kr-joseon',
    primaryRegion: 'religion-society',
    themes: ['philosophy-ideas', 'religion-belief', 'trade-migrations'],
    summary:
      'After devastating Manchu invasions (1627, 1636–1637), Joseon tightened border controls and earned the Western nickname “Hermit Kingdom.” Beneath the surface, Practical Learning (*Silhak*) thinkers, Korea’s self-started Catholic community, and Donghak peasant reformers wrestled with rapid change before unequal treaties forced Korea’s ports open after 1876.',
    narrativeBlocks: [
      {
        heading: 'Silhak Reformers and Korea’s Indigenous Catholic Birth',
        body: 'Recovering under capable eighteenth-century monarchs Yeongjo and Jeongjo, Joseon enjoyed agricultural recovery and bold intellectual ferment. *Silhak* (“Practical Learning”) scholars such as Jeong Yak-yong (Dasan) urged land reform, commerce, and empirical engineering rather than sterile court factionalism. Remarkably, Korean scholars studying European books brought back from Beijing founded Korea’s Catholic community themselves—sending Yi Seung-hun to be baptized in Beijing in 1784—sparking waves of tragic royal persecution at sites like Jeoldusan because Catholic teaching rejected ancestral spirit tablets.',
      },
      {
        heading: 'Gunboat Treaties, Donghak Uprising, and Gabo Reforms',
        body: 'In the 1860s, the regent Daewongun repelled French and American naval expeditions while enforcing strict isolation. In 1876, however, modernizing Meiji Japan used gunboat diplomacy to impose the Treaty of Ganghwa, opening Busan and other ports to foreign powers. Caught between Qing China, Japan, and Russia, Korean peasants rose in the anti-foreign, egalitarian Donghak Rebellion (1894), triggering the First Sino-Japanese War on Korean soil and sweeping Gabo Reforms that formally abolished slavery and the old class system.',
      },
    ],
    pullQuote: {
      text: 'Humanity is Heaven itself — treat every person as sacred.',
      context: 'Core egalitarian teaching (*Innaecheon*) of the nineteenth-century Donghak movement',
      attribution: 'Donghak Tradition',
    },
    keyQuestions: [
      {
        question: 'Why was the arrival of Catholicism in Korea historically unusual?',
        answer:
          'Rather than arriving first with foreign missionaries or gunboats, Christianity took root in Korea when Korean Confucian scholars read translated Christian books from China and sent one of their own, Yi Seung-hun, to Beijing in 1784 to bring back baptism.',
      },
      {
        question: 'How did the 1876 Treaty of Ganghwa change Korea’s place in East Asia?',
        answer:
          'It ended Joseon’s long policy of regulated seclusion, declared Korea outside China’s traditional tribute orbit so Japan could expand influence, and opened Korean ports to unequal foreign trade treaties.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Internal Ferment Meets Imperial Opening (1637–1897)',
    diagramSubtitle:
      'Click each current to see how Silhak thought, early Korean Catholics, Donghak peasants, and foreign treaties collided.',
    diagramNodes: [
      {
        id: 'kr9-silhak',
        label: 'Silhak Practical Learning',
        sublabel: 'Dasan & empirical reform',
        yearLabel: '18th–early 19th c.',
        accent: 'forest',
        explanation:
          'Reform-minded scholars urged scientific farming, pulley cranes for Hwaseong Fortress, fair land distribution, and learning useful technology from Qing China and the West.',
        gombrichDetail:
          'King Jeongjo patronized Silhak thinkers and founded the Kyujanggak royal library to train pragmatic officials.',
      },
      {
        id: 'kr9-catholic',
        label: 'Early Korean Church',
        sublabel: '1784 Beijing baptism & martyrs',
        yearLabel: '1784–1866',
        accent: 'terracotta',
        explanation:
          'Korean lay scholars formed a vibrant Catholic community decades before foreign priests arrived; thousands later died for their faith, including Father Andrew Kim Taegon (1846) and martyrs at Jeoldusan (1866).',
        gombrichDetail:
          'Because Hangul was easy to learn, Catholic catechisms and Protestant Bibles later spread rapidly in Hangul among commoners.',
      },
      {
        id: 'kr9-ganghwa',
        label: 'Treaty of Ganghwa',
        sublabel: 'Forced opening of ports',
        yearLabel: '1876 CE',
        accent: 'slate',
        explanation:
          'Japan forced Joseon to sign an unequal treaty opening Busan, Wonsan, and Incheon, soon followed by treaties with the United States (1882) and European powers.',
        gombrichDetail:
          'Opening also allowed Protestant medical and educational missionaries to establish Korea’s first modern hospitals and schools in 1884–1885.',
      },
      {
        id: 'kr9-donghak',
        label: 'Donghak & Gabo Reforms',
        sublabel: 'Peasant uprising & class end',
        yearLabel: '1894–1895',
        accent: 'ochre',
        explanation:
          'Peasant rebels demanding social equality and expulsion of foreign armies sparked the Sino-Japanese War; amidst crisis, Gabo reformers legally ended slavery and hereditary *yangban* privilege.',
        gombrichDetail:
          'After Japan’s victory over Qing China in 1895, Korea became the prize contested between Japan and Russia.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Long before gunboats arrived, Korean thinkers, believers, and peasants were already debating how to remake society.',
      nodes: [],
    },
    connectedThreads: [
      'kr-buddhism-confucianism',
      'kr-resistance-independence',
      'kr-writing-printing',
    ],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (1784 Baptism, 1846 Martyrdom, 1884–1885 Missions)',
        description:
          'Follow the dedicated 10-stop thread linking Beijing, Joseon scholars, Jeoldusan, and modern Korean Christianity.',
      },
    ],
  },
  {
    number: 10,
    title: 'Korean Empire and the End of Joseon',
    dateLabel: '1897 – 1910 CE',
    startYear: 1897,
    endYear: 1910,
    era: 'kr-empire-colonial',
    primaryRegion: 'peninsula-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'inventions-scripts'],
    summary:
      'In 1897, King Gojong proclaimed the Great Korean Empire (*Daehan Jeguk*) to assert equal sovereignty with China, Japan, and Russia, launching streetcars, telegraphs, and modern schools. Yet after Japan defeated Russia in 1905, Tokyo imposed a protectorate and formally annexed Korea in 1910.',
    narrativeBlocks: [
      {
        heading: 'The Great Korean Empire and Civic Awakening',
        body: 'Following the 1895 assassination of Queen Min (Empress Myeongseong) by Japanese agents, Gojong proclaimed himself Emperor of the Great Korean Empire in 1897 to declare full independence from all foreign overlords. Reformers in the Independence Club erected the Independence Gate in Seoul and published *The Independent* (*Dongnip Sinmun*)—Korea’s first modern newspaper printed entirely in Hangul and English to reach ordinary citizens.',
      },
      {
        heading: 'From the 1905 Protectorate to 1910 Annexation',
        body: 'Korea’s modernization drive ran out of time against imperial geopolitics. After defeating Russia in the Russo-Japanese War (1904–1905) and securing quiet diplomatic acquiescence from Britain and the United States, Japan forced the Eulsa Protectorate Treaty (1905), stripping Korea of its foreign ministry. Emperor Gojong’s secret envoys to the 1907 Hague Peace Conference were turned away, Japan disbanded the Korean army—sparking nationwide Righteous Army guerrilla resistance—and in August 1910 coerced the Treaty of Annexation, ending five centuries of Joseon rule.',
      },
    ],
    pullQuote: {
      text: 'The Independence Newspaper chose pure Hangul so every farmer, merchant, and woman could read the nation’s news directly.',
      context: 'Launch of Dongnip Sinmun (The Independent) in Seoul, 1896',
      attribution: 'Korean Reform Press',
    },
    keyQuestions: [
      {
        question: 'Why did King Gojong elevate Joseon into the “Korean Empire” in 1897?',
        answer:
          'In East Asian diplomacy, only an emperor stood as an equal sovereign rather than a tributary king; the title signaled Korea’s determination to join the modern international system as an independent state.',
      },
      {
        question: 'Why did the 1907 Hague secret mission fail to stop Japanese annexation?',
        answer:
          'Major Western powers prioritized imperial bargains with rising Japan—such as the Taft-Katsura understanding and Anglo-Japanese Alliance—over Korean sovereignty, refusing to seat Gojong’s delegates.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Countdown to Annexation: 1897 to 1910',
    diagramSubtitle:
      'Follow the swift sequence from sovereign empire and Hangul newspapers to protectorate and 1910 annexation.',
    diagramNodes: [
      {
        id: 'kr10-empire',
        label: 'Great Korean Empire',
        sublabel: 'Modernization & Hangul press',
        yearLabel: '1897–1904',
        accent: 'forest',
        explanation:
          'Emperor Gojong sponsored electric streetcars in Seoul, telegraphs, land surveys, and modern schools while civic activists championed Hangul literacy and constitutional reform.',
        gombrichDetail:
          'The name *Daehan* (“Great Han”) introduced in 1897 still lives in South Korea’s official name, *Daehan Minguk*.',
      },
      {
        id: 'kr10-eulsa',
        label: 'Eulsa Protectorate Treaty',
        sublabel: 'Foreign policy seized by Japan',
        yearLabel: '1905 CE',
        accent: 'ochre',
        explanation:
          'After Japan beat Russia at Tsushima, Ito Hirobumi coerced Korean ministers into signing away diplomatic sovereignty without Emperor Gojong’s seal.',
        gombrichDetail:
          'In 1909, Korean independence activist An Jung-geun assassinated Ito Hirobumi at Harbin railway station.',
      },
      {
        id: 'kr10-hague',
        label: 'Hague Mission & Guerrillas',
        sublabel: 'Army disbanded; resistance grows',
        yearLabel: '1907–1909',
        accent: 'terracotta',
        explanation:
          'When Gojong appealed to world powers at The Hague, Japan forced his abdication and dissolved the Korean army; disbanded soldiers joined tens of thousands of Righteous Army fighters.',
        gombrichDetail:
          'That same year, 1907, the Pyongyang Revival swept Korean Protestant churches, deepening networks that later fueled civic resilience.',
      },
      {
        id: 'kr10-annex',
        label: 'Annexation Treaty',
        sublabel: 'End of Joseon sovereignty',
        yearLabel: 'August 1910',
        accent: 'slate',
        explanation:
          'Japan formally annexed the Korean peninsula into its empire, establishing the Government-General in Seoul and initiating thirty-five years of colonial rule.',
        gombrichDetail:
          'Patriotic schools, newspapers, and churches became vital sanctuaries of Korean language and memory.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Civic awakening and modernization grew briskly after 1897, yet could not outpace great-power empire building.',
      nodes: [],
    },
    connectedThreads: ['kr-resistance-independence', 'kr-writing-printing'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (1907 Pyongyang Revival)',
        description:
          'See how the 1907 Pyongyang Revival unfolded in the very year Japan forced Emperor Gojong’s abdication.',
      },
    ],
  },
  {
    number: 11,
    title: 'Japanese Rule',
    dateLabel: '1910 – 1945 CE',
    startYear: 1910,
    endYear: 1945,
    era: 'kr-empire-colonial',
    primaryRegion: 'war-foreign-powers',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'For thirty-five years (1910–1945), Korea was governed by the Japanese Government-General through shifting phases of military policing, managed cultural accommodation, and harsh wartime assimilation. Colonial railways and factories expanded extraction for Japan’s empire while stripping Koreans of political freedom, language rights, and wartime labor.',
    narrativeBlocks: [
      {
        heading: 'Military Policing, Land Surveys, and Colonial Extraction',
        body: 'In the 1910s, Japan ruled Korea under strict “military police” administration: Korean newspapers were closed, public gatherings banned, and even schoolteachers wore swords. A sweeping cadastral land survey clarified modern property titles in ways that concentrated farmland among Japanese development companies and large landlords, pushing many Korean farmers into tenancy or migration to Manchuria and Japan. Railways, ports, and northern hydroelectric plants were built primarily to ship Korean rice, minerals, and later munitions into Japan’s imperial economy.',
      },
      {
        heading: 'Wartime Mobilization and Cultural Assimilation (1937–1945)',
        body: 'After invading China in 1937 and entering the Pacific War in 1941, Tokyo shifted to coercive assimilation (*naisen ittai*). Authorities phased Korean language out of schools and newspapers, pressured Koreans to adopt Japanese-style surnames (*soshi-kaimei*), demanded Shinto shrine attendance, and conscripted millions of Korean men and women into factories, mines, imperial military units, and wartime sexual slavery (“comfort women”). Liberation came abruptly with Japan’s surrender in August 1945.',
      },
    ],
    pullQuote: {
      text: 'Colonial infrastructure modernized rails and ports for imperial extraction while denying Koreans control over their own language and future.',
      context: 'Core paradox of the 1910–1945 colonial period',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'What were the three main phases of Japanese colonial administration?',
        answer:
          'First, harsh military policing (1910–1919); second, a somewhat looser “Cultural Policy” permitting Korean-language papers and civic groups after the 1919 uprising (1920–1936); and third, total wartime mobilization and forced cultural assimilation (1937–1945).',
      },
      {
        question: 'Why did the 1937–1945 assimilation campaign leave such deep historical scars?',
        answer:
          'Attempting to erase Korean names, suppress the Korean language in schools, coerce Shinto worship, and forcibly mobilize millions of laborers and women struck directly at personal and national identity.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Three Phases of Japanese Colonial Rule (1910–1945)',
    diagramSubtitle:
      'Inspect how colonial governance shifted from military rule to cultural containment and total wartime mobilization.',
    diagramNodes: [
      {
        id: 'kr11-military',
        label: 'Military Police Rule',
        sublabel: 'Land survey & press ban',
        yearLabel: '1910–1919',
        accent: 'slate',
        explanation:
          'Military gendarmes enforced colonial order without Korean political rights; land surveys boosted rice exports to Japan while swelling rural tenancy.',
        gombrichDetail:
          'Repression boiled over nationwide in the peaceful March First uprising of 1919.',
      },
      {
        id: 'kr11-cultural',
        label: '“Cultural Policy” Era',
        sublabel: 'Controlled press & surveillance',
        yearLabel: '1920–1936',
        accent: 'ochre',
        explanation:
          'Shaken by 1919, Tokyo permitted Korean newspapers (*Dong-A Ilbo*, *Chosun Ilbo*) and limited civic associations while tripling its civilian police surveillance network.',
        gombrichDetail:
          'Korean linguists, writers, and educators used this narrow opening to standardize modern Hangul spelling and literacy.',
      },
      {
        id: 'kr11-wartime',
        label: 'Wartime Assimilation',
        sublabel: 'Language ban & conscription',
        yearLabel: '1937–1945',
        accent: 'terracotta',
        explanation:
          'During Japan’s wars in China and the Pacific, authorities suppressed Korean in schools, pushed name changes, required Shinto shrine bows, and mobilized millions for war labor.',
        gombrichDetail:
          'Japan’s surrender on August 15, 1945 ended colonial rule overnight—yet brought unexpected Allied division.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Colonial rule reshaped Korea’s economy and cities while provoking resolute efforts to safeguard Korean language and dignity.',
      nodes: [],
    },
    connectedThreads: ['kr-resistance-independence', 'kr-writing-printing'],
  },
  {
    number: 12,
    title: 'March First Movement and Independence',
    dateLabel: '1919 – 1945 CE',
    startYear: 1919,
    endYear: 1945,
    era: 'kr-empire-colonial',
    primaryRegion: 'religion-society',
    themes: ['philosophy-ideas', 'religion-belief', 'empires-conquests'],
    summary:
      'On March 1, 1919, thirty-three Korean religious and civic leaders signed a Declaration of Independence, igniting peaceful nationwide demonstrations by up to two million Koreans. Though brutally suppressed, the movement birthed the Korean Provisional Government in Shanghai and sustained diverse cultural, diplomatic, and armed independence struggles until 1945.',
    narrativeBlocks: [
      {
        heading: 'March 1, 1919: A Peaceful Nationwide Awakening',
        body: 'Inspired by global calls for self-determination after World War I and grieving the sudden death of former Emperor Gojong, Cheondogyo (successor to Donghak), Christian, and Buddhist leaders united to draft the Declaration of Independence. On March 1, 1919, students read it aloud in Seoul’s Pagoda Park and crowds marched shouting “Manse!” (“Long live Korean independence!”). Over the following months, more than 1,500 demonstrations swept cities and rural market towns—including teenage organizer Yu Gwan-sun, who died in prison after leading protests in her home province.',
      },
      {
        heading: 'Exile Government, Language Defense, and Armed Struggle',
        body: 'Within weeks of March First, Korean exiles formed the Provisional Government of the Republic of Korea in Shanghai (choosing a democratic republic rather than restoring monarchy), led at different times by Syngman Rhee and Kim Gu. At home, scholars of the Korean Language Society (*Joseoneo Hakhoe*) risked arrest compiling a comprehensive Korean dictionary to defend Hangul, while Korean guerrilla units fought Japanese troops along the Manchurian border—though ideological splits between nationalists and communists foreshadowed postwar division.',
      },
    ],
    pullQuote: {
      text: 'We hereby declare that Korea is an independent state and that Koreans are a self-governing people.',
      context: 'Opening sentence of the Korean Declaration of Independence, March 1, 1919 (public domain)',
      attribution: 'Declaration of Independence (1919)',
    },
    keyQuestions: [
      {
        question: 'Why was the March First Movement a turning point even though it did not immediately end colonial rule?',
        answer:
          'It forged a cross-class, inter-religious modern national consciousness, inspired the republican Provisional Government in Shanghai, forced Japan to abandon overt military policing, and echoed across Asia—including China’s May Fourth Movement two months later.',
      },
      {
        question: 'How did defending Hangul become an act of independence resistance?',
        answer:
          'When colonial schools restricted Korean, linguists standardized Hangul orthography and secretly compiled a master dictionary—resulting in the 1942 arrest and torture of Korean Language Society scholars.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Four Fronts of the Korean Independence Movement',
    diagramSubtitle:
      'Explore how civic demonstrations, exile diplomacy, language preservation, and border resistance sustained hope from 1919 to 1945.',
    diagramNodes: [
      {
        id: 'kr12-march1',
        label: 'March First Uprising',
        sublabel: '2 million peaceful marchers',
        yearLabel: 'March 1, 1919',
        accent: 'terracotta',
        explanation:
          'Cheondogyo, Christian, and Buddhist signatories organized nonviolent nationwide marches demanding Korean independence before the world.',
        gombrichDetail:
          'Women students, farmers, and clergy played unprecedented public leadership roles across every province.',
      },
      {
        id: 'kr12-shanghai',
        label: 'Provisional Government',
        sublabel: 'Republican exile cabinet',
        yearLabel: '1919–1945',
        accent: 'slate',
        explanation:
          'Established in Shanghai (later Chongqing), the Provisional Government drafted Korea’s first republican constitution and lobbied Allied powers for liberation.',
        gombrichDetail:
          'South Korea’s modern constitution traces its democratic lineage directly back to the 1919 Provisional Government.',
      },
      {
        id: 'kr12-language',
        label: 'Hangul & Cultural Defense',
        sublabel: 'Dictionary & literacy drives',
        yearLabel: '1920s–1942',
        accent: 'ochre',
        explanation:
          'Scholars such as Ju Si-gyeong’s disciples unified modern Hangul spelling and ran rural literacy campaigns to preserve national identity.',
        gombrichDetail:
          'Hidden dictionary manuscripts survived the 1942 arrests in a Seoul rail depot and were published immediately after liberation.',
      },
      {
        id: 'kr12-armed',
        label: 'Manchurian Armed Resistance',
        sublabel: 'Nationalist & partisan units',
        yearLabel: '1920s–1945',
        accent: 'forest',
        explanation:
          'Independence fighters won early victories like Cheongsanri (1920) and later formed both the Provisional Government’s Liberation Army and leftist guerrilla detachments.',
        gombrichDetail:
          'Rival ideological wings in exile—right-wing nationalists and northern communists—later hardened into two separate states.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'March First united Korea’s modern civic identity and planted the republican ideal decades before 1945 liberation.',
      nodes: [],
    },
    connectedThreads: ['kr-resistance-independence', 'kr-writing-printing'],
  },
  {
    number: 13,
    title: 'Division and the Korean War',
    dateLabel: '1945 – 1953 CE',
    startYear: 1945,
    endYear: 1953,
    era: 'kr-modern-korea',
    primaryRegion: 'war-foreign-powers',
    themes: ['empires-conquests', 'philosophy-ideas'],
    summary:
      'Liberation from Japan in August 1945 was immediately overshadowed when the United States and the Soviet Union hastily divided Korea along the 38th parallel, hardening into two rival states in 1948. On June 25, 1950, North Korea invaded the South, unleashing a devastating three-year international war ended only by the 1953 armistice.',
    narrativeBlocks: [
      {
        heading: 'The 38th Parallel and Two Rival Republics (1945–1948)',
        body: 'In the final week of World War II, American planners proposed the 38th parallel as a temporary line for accepting Japan’s surrender, with Soviet forces occupying the north and U.S. forces the south. As the Cold War froze cooperation, temporary occupation zones solidified into opposing regimes in 1948: the Republic of Korea in Seoul under President Syngman Rhee and the Democratic People’s Republic of Korea in Pyongyang under Kim Il-sung—each claiming sovereignty over the entire peninsula.',
      },
      {
        heading: 'Three Years of Total War and the 1953 Armistice',
        body: 'Backed by Soviet armor and Stalin’s approval, North Korean armies crossed the 38th parallel on June 25, 1950, capturing Seoul within days and driving South Korean and United Nations forces into the southeastern Busan Perimeter. General MacArthur’s amphibious landing at Incheon (September 1950) reversed the front and pushed UN troops toward the Yalu River, prompting massive Chinese People’s Volunteer armies to enter the war. Two years of grueling trench stalemate near the 38th parallel followed until the July 27, 1953 armistice drew the Demilitarized Zone (DMZ)—leaving millions dead or displaced and Korea still divided.',
      },
    ],
    pullQuote: {
      text: 'A line sketched overnight in 1945 as a temporary surrender boundary became the most heavily fortified frontier of the Cold War.',
      context: 'Origins of the 38th parallel and Demilitarized Zone',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why did a peninsular civil conflict rapidly become a global Cold War battleground?',
        answer:
          'United Nations forces led by the United States intervened to roll back the North Korean invasion, while newly established People’s Republic of China troops entered when UN forces approached the Yalu River border, backed by Soviet air support.',
      },
      {
        question: 'Why is the 1953 agreement called an armistice rather than a peace treaty?',
        answer:
          'Signed by military commanders (UN Command, North Korea, and China—without South Korea’s signature), the armistice halted fighting and created the DMZ but left the two Koreas technically still at war.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From 1945 Liberation to the 1953 Armistice',
    diagramSubtitle:
      'Step through the four dramatic swings of Korea’s division and the 1950–1953 Korean War.',
    diagramNodes: [
      {
        id: 'kr13-divide',
        label: '38th Parallel Division',
        sublabel: 'Two Koreas established',
        yearLabel: '1945–1948',
        accent: 'slate',
        explanation:
          'Soviet and U.S. occupation zones solidified into rival Cold War states in 1948, severing a peninsula united since the seventh century.',
        gombrichDetail:
          'Millions of northern refugees—including many Christians—fled south before and during the war.',
      },
      {
        id: 'kr13-busan',
        label: 'Invasion & Busan Perimeter',
        sublabel: 'North pushes to southeast tip',
        yearLabel: 'June–Aug 1950',
        accent: 'terracotta',
        explanation:
          'North Korean armored divisions captured Seoul and overran nearly the entire peninsula until South Korean and UN defenders held the Nakdong River line around Busan.',
        gombrichDetail:
          'Busan served as South Korea’s wartime provisional capital, absorbing hundreds of thousands of refugees.',
      },
      {
        id: 'kr13-incheon',
        label: 'Incheon & Chinese Entry',
        sublabel: 'Rapid swing north then south',
        yearLabel: 'Sept–Nov 1950',
        accent: 'ochre',
        explanation:
          'The daring Incheon landing cut enemy lines and retook Seoul, but advancing toward the Yalu triggered massive Chinese intervention that drove the front back near the 38th parallel.',
        gombrichDetail:
          'Seoul changed hands four times in under a year, reducing much of both capitals to rubble.',
      },
      {
        id: 'kr13-dmz',
        label: 'Panmunjom Armistice',
        sublabel: 'Ceasefire & 4 km DMZ',
        yearLabel: 'July 27, 1953',
        accent: 'forest',
        explanation:
          'After two years of stalemate and prisoner-of-war negotiations, the armistice froze the front along the Demilitarized Zone, separating millions of family members.',
        gombrichDetail:
          'The war claimed roughly three million Korean civilian and military lives and reshaped East Asian alliances.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Within eight years of liberation, Cold War rivalry turned temporary occupation lines into a lasting continental divide.',
      nodes: [],
    },
    connectedThreads: ['kr-unification-division', 'kr-resistance-independence'],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 16,
        label: 'Meanwhile in China: Mao and the People’s Republic (Ch. 16)',
        description:
          'See how China’s 1950 entry into the Korean War shaped the early People’s Republic.',
      },
    ],
  },
  {
    number: 14,
    title: 'Miracle on the Han and Democratisation',
    dateLabel: '1953 – 1987 CE',
    startYear: 1953,
    endYear: 1987,
    era: 'kr-modern-korea',
    primaryRegion: 'peninsula-politics',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'From the ruins of 1953, South Korea achieved one of history’s fastest economic transformations—the “Miracle on the Han River”—through universal education, export manufacturing, and heavy industry. Simultaneously, citizens, students, workers, and churches struggled across decades of authoritarian rule until the June 1987 Democratic Uprising won direct presidential elections.',
    narrativeBlocks: [
      {
        heading: 'The Miracle on the Han River',
        body: 'In 1953, South Korea was one of the poorest countries in the world, lacking natural resources and scarred by war. Early land reform broke traditional landlord power and freed rural families to invest fiercely in their children’s education. Beginning in the 1960s under President Park Chung-hee’s state-guided export strategy, South Korea progressed from textiles and wigs to steel, shipbuilding, automobiles, and semiconductors—lifting millions from poverty and laying the foundations for a global technological and cultural powerhouse.',
      },
      {
        heading: 'From April 1960 and Gwangju 1980 to June 1987 Democracy',
        body: 'Economic transformation was paired with unyielding civic courage. Students toppled Syngman Rhee’s autocracy in the April 1960 Revolution; later, workers, journalists, Catholic and Protestant leaders, and students resisted Park’s Yushin dictatorship and Chun Doo-hwan’s military coup—paying a tragic price during the May 1980 Gwangju Uprising. In June 1987, millions of white-collar workers, students, and citizens flooded streets nationwide until the regime conceded direct presidential elections, establishing South Korea’s durable constitutional democracy just ahead of the 1988 Seoul Olympics.',
      },
    ],
    pullQuote: {
      text: 'South Korea proved that rapid industrial transformation and hard-won constitutional democracy could both be built within a single lifetime.',
      context: 'Legacy of the post-1953 reconstruction and the June 1987 Democratic Uprising',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'What foundations enabled South Korea’s rapid post-1953 industrial growth?',
        answer:
          'Postwar land reform, massive household and state investment in universal literacy and technical schooling, disciplined export-led industrial planning, and relentless labor transformed a war-torn agrarian society within one generation.',
      },
      {
        question: 'Why did the June 1987 Democratic Uprising succeed where earlier protests were crushed?',
        answer:
          'Outrage over the torture death of student Park Jong-chul united university students with middle-class office workers, labor unions, and religious communities nationwide—making military crackdown unthinkable on the eve of the 1988 Seoul Olympics.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Twin Transformations: Economic Miracle & Democratic Breakthrough',
    diagramSubtitle:
      'Trace how South Korea’s industrial climb and citizen-led democracy converged between 1953 and 1987.',
    diagramNodes: [
      {
        id: 'kr14-rebuild',
        label: 'Land Reform & Education',
        sublabel: 'Postwar social foundation',
        yearLabel: '1950s',
        accent: 'forest',
        explanation:
          'Breaking old landlord estates created small family farms and unleashed extraordinary parental investment in universal primary, secondary, and technical schooling.',
        gombrichDetail:
          'Literacy surged dramatically thanks to Hangul’s accessibility and rapid school expansion.',
      },
      {
        id: 'kr14-han',
        label: 'Miracle on the Han',
        sublabel: 'Export & heavy industry leap',
        yearLabel: '1962–1980s',
        accent: 'ochre',
        explanation:
          'Five-Year Economic Plans propelled South Korea from light textiles to world-leading steel mills, shipyards, electronics, and global infrastructure exports.',
        gombrichDetail:
          'Meanwhile, North Korea pursued self-reliant (*Juche*) command planning that stagnated sharply by the 1980s, widening the peninsular gap.',
      },
      {
        id: 'kr14-gwangju',
        label: 'Gwangju Uprising',
        sublabel: 'Courage under martial law',
        yearLabel: 'May 1980',
        accent: 'terracotta',
        explanation:
          'Citizens of Gwangju stood against martial law troops following Chun Doo-hwan’s coup; their sacrifice became the moral touchstone for Korea’s democratic movement.',
        gombrichDetail:
          'Testimonies smuggled abroad and kept alive by civic groups ensured Gwangju could never be erased.',
      },
      {
        id: 'kr14-june87',
        label: 'June Democratic Uprising',
        sublabel: 'Direct elections won',
        yearLabel: 'June 1987',
        accent: 'slate',
        explanation:
          'Millions of citizens—students, office workers, clergy, and families—marched in Seoul and Busan until the government accepted the June 29 Declaration restoring direct democratic presidential elections.',
        gombrichDetail:
          'Just one year later, a newly democratic South Korea welcomed the world at the 1988 Seoul Summer Olympics.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Economic rise and civic persistence converged in June 1987, turning a war-devastated country into a vibrant Asian democracy.',
      nodes: [],
    },
    connectedThreads: ['kr-resistance-independence', 'kr-unification-division'],
    crossModuleLinks: [
      {
        moduleId: 'church',
        threadId: 'east-asia-church',
        label: 'Trace Church in East Asia (Growth of the Korean Church, 1949–present)',
        description:
          'Explore how rapid postwar church growth intertwined with education, social service, and Korea’s democratic movement.',
      },
    ],
  },
];
