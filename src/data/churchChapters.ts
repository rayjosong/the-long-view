import type { ChapterData } from '../types/history.ts';

/**
 * 16 chapters tracing Christian history from Pentecost to global Christianity today.
 * Structural spine & date verification:
 *   1. Bruce Shelley, "Church History in Plain Language"
 *   2. Justo L. González, "The Story of Christianity" (Vols. 1 & 2)
 *   3. Diarmaid MacCulloch, "Christianity: The First Three Thousand Years"
 * All summaries, narratives, and diagram notes are original prose.
 */
export const CHURCH_CHAPTERS: ReadonlyArray<ChapterData> = [
  {
    number: 1,
    title: 'Pentecost and the Early Church',
    dateLabel: 'c. 30 – 100 CE',
    startYear: 30,
    endYear: 100,
    era: 'ch-early-imperial',
    primaryRegion: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Beginning with a small Jewish band of Jesus’s followers in Jerusalem around 30 CE, the Jesus movement spread rapidly across Roman roads and Greek-speaking synagogues from Antioch to Rome. Letters by Paul and the four Gospels turned an oral eyewitness message into durable writings for house churches across the Mediterranean.',
    narrativeBlocks: [
      {
        heading: 'From Jerusalem House Gatherings to Antioch’s Gentile Mission',
        body: 'In the weeks after Jesus’s crucifixion and the disciples’ proclamation of his resurrection, believers gathered in Jerusalem for prayer, shared meals, and care for widows. Soon Greek-speaking believers scattered by local opposition carried the message to Syrian Antioch—where followers were first called “Christians.” At the Jerusalem meeting around 49 CE, apostles including Peter, James, and Paul agreed that Gentile converts did not need to adopt Jewish ceremonial law, transforming a Galilean renewal movement into a cross-cultural faith.',
      },
      {
        heading: 'Paul’s Journeys, Roman Roads, and Written Gospels',
        body: 'Using the Roman Empire’s stone roads, safe sea lanes, and common Greek language (*Koine*), Paul planted urban house churches across Asia Minor and Greece, writing pastoral letters that became the earliest New Testament documents. After the Roman destruction of Jerusalem’s Temple in 70 CE, the four Gospels preserved Jesus’s life and teachings in compact codex notebooks—a book format early Christians championed over bulky scrolls.',
      },
    ],
    pullQuote: {
      text: 'The disciples were first called Christians in Antioch.',
      context: 'Acts 11:26 — marking the movement’s emergence across Jewish and Greek worlds',
      attribution: 'New Testament, Acts 11:26',
    },
    keyQuestions: [
      {
        question: 'Why did the Roman Empire unintentionally help Christianity spread so quickly?',
        answer:
          'Roman peace (*Pax Romana*) provided paved roads, maritime trade networks, urban diaspora synagogues, and universal *Koine* Greek, enabling letters and travelers to link distant house churches.',
      },
      {
        question: 'What made the Jerusalem Council (c. 49 CE) a decisive turning point?',
        answer:
          'Deciding that Gentiles could enter the church without circumcision prevented Christianity from remaining a strictly ethnic sect and opened it to every language and culture.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How a Jerusalem Movement Became a Mediterranean Network',
    diagramSubtitle:
      'Click each stage to trace the movement from Pentecost to Antioch, Paul’s letters, and the written Gospels.',
    diagramNodes: [
      {
        id: 'ch1-pentecost',
        label: 'Jerusalem & Pentecost',
        sublabel: 'Eyewitness Jewish community',
        yearLabel: 'c. 30 CE',
        accent: 'terracotta',
        explanation:
          'Disciples proclaimed Jesus’s resurrection in Jerusalem, meeting in temple courts and homes to break bread and share resources.',
        gombrichDetail:
          'James the brother of Jesus and Peter anchored the early Jerusalem leadership.',
      },
      {
        id: 'ch1-antioch',
        label: 'Antioch & Council of 49',
        sublabel: 'Opening to Gentile believers',
        yearLabel: 'c. 40–49 CE',
        accent: 'forest',
        explanation:
          'Syrian Antioch emerged as a mixed Jewish-Gentile hub that launched missionary voyages and spurred the Jerusalem agreement welcoming non-Jews.',
        gombrichDetail:
          'Antioch remained one of Christianity’s great eastern patriarchates for centuries.',
      },
      {
        id: 'ch1-paul',
        label: 'Paul’s Letters & Roads',
        sublabel: 'House churches in Greek cities',
        yearLabel: 'c. 48–64 CE',
        accent: 'slate',
        explanation:
          'Paul traveled across Anatolia, Corinth, Ephesus, and Rome, stitching far-flung house congregations together through epistles read aloud in worship.',
        gombrichDetail:
          'Early Christians preferred leaf-bound *codices* over scrolls so they could flip quickly between passages.',
      },
      {
        id: 'ch1-gospels',
        label: 'Written Gospels & 70 CE',
        sublabel: 'Memory anchored after Temple fall',
        yearLabel: 'c. 65–100 CE',
        accent: 'ochre',
        explanation:
          'As the first eyewitness generation passed and Rome destroyed Jerusalem’s Temple in 70 CE, Matthew, Mark, Luke, and John fixed the story of Jesus in writing.',
        gombrichDetail:
          'Shared scriptures allowed scattered communities to stay recognizable across three continents.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Within one lifetime, a small Galilean fellowship grew into an interconnected network of Greek- and Syriac-speaking churches.',
      nodes: [],
    },
    connectedThreads: ['ch-translation-mission', 'ch-doctrine-decided'],
  },
  {
    number: 2,
    title: 'Persecution and Martyrs',
    dateLabel: '100 – 313 CE',
    startYear: 100,
    endYear: 313,
    era: 'ch-early-imperial',
    primaryRegion: 'empire-politics',
    themes: ['religion-belief', 'empires-conquests', 'philosophy-ideas'],
    summary:
      'For two centuries, Christians lived as an unlawful minority suspected of disloyalty for refusing sacrifice to Roman gods and the emperor’s genius. Local outbreaks and later empire-wide crackdowns under Decius and Diocletian tested the church, yet steady courage, care for the sick, and written apologies won widespread respect.',
    narrativeBlocks: [
      {
        heading: 'Why Rome Feared a Nonviolent Minority',
        body: 'Roman authorities tolerated dozens of local religions so long as citizens joined civic sacrifices that secured the empire’s favor with the gods. Because Christians worshipped one God exclusively, officials viewed them as stubborn “atheists” threatening public order. For much of the second century, persecution remained sporadic and local—Governor Pliny asked Emperor Trajan around 112 CE how to handle accusations—producing celebrated witnesses like Polycarp of Smyrna, Blandina in Lyons, and Perpetua in Carthage.',
      },
      {
        heading: 'Imperial Crackdowns, Apologists, and Endurance',
        body: 'When third-century crises shook Rome, Emperors Decius (250) and Diocletian (303–311) launched empire-wide campaigns demanding certificates of sacrifice, burning scriptures, and arresting clergy. Yet persecution did not extinguish the faith. Thinkers like Justin Martyr and Tertullian defended Christianity in public letters, bishops clarified the core New Testament books against rival Gnostic teachers, and ordinary believers nursed plague victims abandoned in Roman cities—convincing neighbors that the church’s solidarity outlasted imperial decrees.',
      },
    ],
    pullQuote: {
      text: 'The blood of the martyrs is the seed of the church.',
      context: 'Tertullian’s Apology (c. 197 CE), reflecting on persecution in Roman North Africa',
      attribution: 'Tertullian (c. 197 CE)',
    },
    keyQuestions: [
      {
        question: 'Was Roman persecution constant across all two centuries?',
        answer:
          'No—until 250 CE persecution was mostly local and episodic, triggered by regional unrest or governors; systematic empire-wide campaigns occurred mainly under Decius (250), Valerian (257), and Diocletian (303–311).',
      },
      {
        question: 'How did the second-century church answer rival Gnostic teachings?',
        answer:
          'Bishops like Irenaeus of Lyons appealed to three safeguards: the recognized apostolic writings (the emerging New Testament canon), concise baptismal creeds, and public succession of teaching in historic churches.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Pressure and Resilience in the Age of Martyrs',
    diagramSubtitle:
      'Inspect why Rome clashed with Christians and how the underground church matured in doctrine and charity.',
    diagramNodes: [
      {
        id: 'ch2-pliny',
        label: 'Local Trials & Pliny’s Policy',
        sublabel: '“Do not hunt them out”',
        yearLabel: '112–249 CE',
        accent: 'slate',
        explanation:
          'Emperor Trajan advised governors not to seek out Christians actively, yet to punish anyone formally accused who refused to offer incense to Roman gods.',
        gombrichDetail:
          'Perpetua’s prison diary in Carthage (203 CE) is one of the earliest surviving texts written by a Christian woman.',
      },
      {
        id: 'ch2-apologists',
        label: 'Apologists & Canon',
        sublabel: 'Justin, Irenaeus, Tertullian',
        yearLabel: 'c. 150–220 CE',
        accent: 'ochre',
        explanation:
          'Educated converts explained Christian ethics to Roman rulers and defined authentic scripture and apostolic teaching against Gnostic and Marcionite movements.',
        gombrichDetail:
          'Alexandria and Carthage emerged alongside Rome and Antioch as vibrant intellectual centers.',
      },
      {
        id: 'ch2-diocletian',
        label: 'The Great Persecution',
        sublabel: 'Diocletian’s empire-wide edict',
        yearLabel: '303–311 CE',
        accent: 'terracotta',
        explanation:
          'Diocletian ordered churches demolished, scriptures burned, and citizens forced to sacrifice—yet the campaign collapsed as exhaustion spread across the empire.',
        gombrichDetail:
          'Even after toleration, debates over readmitting believers who had lapsed under torture sparked major North African controversies.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Two centuries of intermittent persecution forged a disciplined, literate, and surprisingly resilient urban community.',
      nodes: [],
    },
    connectedThreads: ['ch-church-state', 'ch-doctrine-decided'],
  },
  {
    number: 3,
    title: 'Constantine and the Christian Empire',
    dateLabel: '313 – 380 CE',
    startYear: 313,
    endYear: 380,
    era: 'ch-early-imperial',
    primaryRegion: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief'],
    summary:
      'In a breathtaking reversal, Emperor Constantine legalised Christianity with the Edict of Milan (313), built grand basilicas in Rome, Jerusalem, and his new eastern capital Constantinople, and summoned bishops to settle disputes. By 380, Emperor Theodosius declared Nicene Christianity the Roman Empire’s official faith.',
    narrativeBlocks: [
      {
        heading: 'From Milvian Bridge to the Edict of Milan (313)',
        body: 'Before defeating his rival Maxentius at Rome’s Milvian Bridge in 312, Constantine reportedly painted a Christian monogram (*Chi-Rho*) on his soldiers’ shields. The following year, he and eastern co-emperor Licinius issued the Edict of Milan (313), restoring confiscated church property and guaranteeing religious freedom. Almost overnight, a persecuted fellowship received imperial patronage, tax exemptions for clergy, Sunday as a public rest day, and spacious Roman civic halls—basilicas—reimagined as churches.',
      },
      {
        heading: 'Constantinople and the Double-Edged Gift of Power',
        body: 'In 330, Constantine dedicated Constantinople on the Bosphorus as a Christian “New Rome” free of ancient pagan temples. Half a century later, Emperor Theodosius I’s Edict of Thessalonica (380) made Nicene Christianity the official religion of the empire, gradually closing traditional pagan shrines. Imperial backing brought legal protection and monumental art, yet it also tangled church leadership with court politics, military aims, and coercion of dissenters—a tension that reshaped Christianity for over a millennium.',
      },
    ],
    pullQuote: {
      text: 'Grant both to Christians and to all others full authority to follow whatever worship each person desires.',
      context: 'Edict of Milan, 313 CE — ending imperial persecution of Christianity (paraphrased from public-domain text)',
      attribution: 'Edict of Milan (313 CE)',
    },
    keyQuestions: [
      {
        question: 'Did Constantine make Christianity the mandatory state religion in 313?',
        answer:
          'No—the 313 Edict of Milan granted legal toleration to Christians and non-Christians alike. It was Emperor Theodosius I in 380 who made Nicene Christianity the official imperial religion.',
      },
      {
        question: 'Why did many earnest Christians feel uneasy about imperial favor?',
        answer:
          'When baptism became socially advantageous, nominal converts flooded churches and emperors began intervening in theological disputes—prompting thousands to flee worldly compromise into the desert monastic movement.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Outlawed Minority to Official Imperial Faith',
    diagramSubtitle:
      'Trace the rapid seventy-year transformation from the Edict of Milan (313) to Theodosius’s decree (380).',
    diagramNodes: [
      {
        id: 'ch3-milan',
        label: 'Edict of Milan',
        sublabel: 'Legal toleration & restitution',
        yearLabel: '313 CE',
        accent: 'forest',
        explanation:
          'Constantine and Licinius halted persecution, returned seized buildings, and placed Christianity on equal legal footing across the Roman Empire.',
        gombrichDetail:
          'Constantine himself postponed baptism until shortly before his death in 337, a common fourth-century practice.',
      },
      {
        id: 'ch3-basilicas',
        label: 'Constantinople & Basilicas',
        sublabel: 'Public architecture & patronage',
        yearLabel: '324–330 CE',
        accent: 'ochre',
        explanation:
          'Constantine funded Jerusalem’s Church of the Holy Sepulchre, St. Peter’s in Rome, and his new capital Constantinople—anchoring eastern Christendom for a thousand years.',
        gombrichDetail:
          'Worship shifted from intimate house dining rooms to grand public processions and liturgy.',
      },
      {
        id: 'ch3-theodosius',
        label: 'Edict of Thessalonica',
        sublabel: 'Official imperial religion',
        yearLabel: '380 CE',
        accent: 'terracotta',
        explanation:
          'Emperor Theodosius I established Nicene Christianity as Rome’s state faith—and ten years later, Bishop Ambrose of Milan famously forced Theodosius to do public penance after a massacre in Thessalonica.',
        gombrichDetail:
          'Ambrose’s confrontation signaled that even Christian emperors stood under moral accountability.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Imperial embrace ended martyrdom in Rome, built Constantinople, and opened a thousand-year debate over church and state.',
      nodes: [],
    },
    connectedThreads: ['ch-church-state'],
  },
  {
    number: 4,
    title: 'Councils: Nicaea 325 and Chalcedon 451',
    dateLabel: '325 – 451 CE',
    startYear: 325,
    endYear: 451,
    era: 'ch-early-imperial',
    primaryRegion: 'doctrine-councils',
    themes: ['philosophy-ideas', 'religion-belief'],
    summary:
      'Once Christianity was legal, intense debates erupted over how Jesus could be both truly God and truly human while maintaining monotheism. Four landmark ecumenical councils—especially Nicaea (325) and Chalcedon (451)—forged the classic Trinitarian and Christological creeds still recited across Catholic, Orthodox, and Protestant churches.',
    narrativeBlocks: [
      {
        heading: 'Nicaea (325) and the Trinity',
        body: 'In Alexandria, a popular presbyter named Arius taught that Christ was God’s highest created being—“there was a time when he was not.” Alarmed by the split, Constantine summoned over 300 bishops (many still bearing scars of persecution) to Nicaea in 325. Championed over decades of exile by Athanasius of Alexandria and refined at Constantinople (381), the Nicene Creed affirmed that the Son is *homoousios*—“of the same substance” with the Father—and that Father, Son, and Holy Spirit are one God in three persons.',
      },
      {
        heading: 'Chalcedon (451) and Costly Divisions',
        body: 'Once Christ’s divinity was affirmed, bishops debated how his divine and human natures united. After tense councils at Ephesus (431) and Chalcedon (451), the Council of Chalcedon crafted a balanced boundary formula: Christ is one person in two natures, “without confusion, without change, without division, without separation.” While Chalcedon became standard in Rome and Constantinople, large churches in Egypt, Syria, Armenia, and Ethiopia rejected its phrasing—creating ancient Oriental Orthodox communions that endure to this day.',
      },
    ],
    pullQuote: {
      text: 'One and the same Christ… acknowledged in two natures, without confusion, without change, without division, without separation.',
      context: 'Definition of the Council of Chalcedon, 451 CE (public domain)',
      attribution: 'Council of Chalcedon (451 CE)',
    },
    keyQuestions: [
      {
        question: 'Why did a single Greek word (*homoousios*) matter so intensely at Nicaea?',
        answer:
          'Athanasius argued that if Christ were merely a creature rather than fully God, he could not truly reconcile humanity to God; “of one substance” safeguarded both salvation and worship.',
      },
      {
        question: 'Did Chalcedon bring universal agreement across the whole church?',
        answer:
          'No—linguistic misunderstandings between Greek, Syriac, and Coptic terms, mixed with rivalry between Alexandria, Antioch, and Constantinople, led Coptic, Syriac, Armenian, and Ethiopian churches to walk separate paths.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'How the Great Councils Defined Core Christian Doctrine',
    diagramSubtitle:
      'Click each council to see the question it faced, the formula it adopted, and the churches it shaped.',
    diagramNodes: [
      {
        id: 'ch4-nicaea',
        label: 'Council of Nicaea',
        sublabel: 'Christ “of one substance”',
        yearLabel: '325 CE',
        accent: 'terracotta',
        explanation:
          'Rejected Arianism and declared the Son fully divine, “begotten, not made, of one substance (*homoousios*) with the Father.”',
        gombrichDetail:
          'Athanasius spent seventeen years across five exiles defending Nicaea before it won broad acceptance.',
      },
      {
        id: 'ch4-constantinople',
        label: 'Constantinople I',
        sublabel: 'Full Trinity & Spirit affirmed',
        yearLabel: '381 CE',
        accent: 'ochre',
        explanation:
          'Guided by the Cappadocian Fathers (Basil, Gregory of Nazianzus, Gregory of Nyssa), this council expanded the Nicene Creed to affirm the full divinity of the Holy Spirit.',
        gombrichDetail:
          'The 381 Nicene-Constantinopolitan Creed remains the most widely shared Christian confession worldwide.',
      },
      {
        id: 'ch4-ephesus',
        label: 'Council of Ephesus',
        sublabel: 'Unity of Christ’s person',
        yearLabel: '431 CE',
        accent: 'slate',
        explanation:
          'Affirmed Mary as *Theotokos* (“God-bearer”) to emphasize Christ’s unity, while condemning Nestorius—driving followers eastward into Persia and Asia.',
        gombrichDetail:
          'The Church of the East in Persia later carried its Syriac liturgy all the way to Tang China.',
      },
      {
        id: 'ch4-chalcedon',
        label: 'Council of Chalcedon',
        sublabel: 'One person, two full natures',
        yearLabel: '451 CE',
        accent: 'forest',
        explanation:
          'Set protective guardrails affirming Christ is both truly divine and truly human—yet sparked lasting separation with Coptic, Syriac, and Armenian churches.',
        gombrichDetail:
          'Modern dialogues in the 20th century recognized that many 451 disputes stemmed from differing vocabulary rather than conflicting faith.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Between 325 and 451, bishops hashed out the creedal vocabulary of the Trinity and Incarnation—and witnessed the first major lasting schisms.',
      nodes: [],
    },
    connectedThreads: ['ch-doctrine-decided', 'ch-reform-split'],
  },
  {
    number: 5,
    title: 'Monasticism and the Desert Fathers',
    dateLabel: '300 – 600 CE',
    startYear: 300,
    endYear: 600,
    era: 'ch-monastic-eastern',
    primaryRegion: 'reform-renewal',
    themes: ['religion-belief', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'Just as Christianity gained imperial wealth and respectability, thousands of men and women withdrew into the deserts of Egypt and Syria seeking radical simplicity and prayer. From Anthony’s solitude and Pachomius’s communes grew Basil’s eastern rules and Benedict of Nursia’s Western monasteries, which preserved literacy and charity through Rome’s Western collapse.',
    narrativeBlocks: [
      {
        heading: 'Flight to the Egyptian Desert',
        body: 'Around 270 CE, a young Egyptian farmer named Anthony gave away his estate and retreated into the barren desert to battle temptation through fasting, manual labor, and unceasing prayer. Thousands followed—both Desert Fathers and Desert Mothers (*ammas* like Syncletica)—creating an informal counterculture whenever imperial churches grew cozy. Soon Pachomius organized scattered hermits into disciplined walled communities (*cenobitic* monasticism) combining shared meals, weaving, hospitality, and scripture study.',
      },
      {
        heading: 'Basil, Benedict, and the Monastic Lifeline',
        body: 'In Asia Minor, Basil of Caesarea anchored monasteries near towns so monks could run hospitals, orphanages, and soup kitchens. In sixth-century Italy, as Western Roman cities crumbled under invasions, Benedict of Nursia wrote a remarkably humane *Rule* balancing prayer, study, and manual work (*ora et labora*). Simultaneously, Irish monks like Columba and Columbanus copied manuscripts with luminous artistry and re-evangelized rural Europe—making monasteries the libraries, clinics, and agricultural schools of the early Middle Ages.',
      },
    ],
    pullQuote: {
      text: 'Idleness is the enemy of the soul; therefore the brothers should have specified periods for manual labor as well as for prayerful reading.',
      context: 'Rule of Saint Benedict, Chapter 48 (c. 530 CE, public domain)',
      attribution: 'Benedict of Nursia (c. 530 CE)',
    },
    keyQuestions: [
      {
        question: 'Why did monasticism explode immediately after Constantine legalized Christianity?',
        answer:
          'When martyrdom ceased and churches grew wealthy, devout believers sought a “white martyrdom” of daily self-denial, prayer, and freedom from imperial compromise.',
      },
      {
        question: 'How did Benedict’s Rule reshape Western European society?',
        answer:
          'Its balanced rhythm of eight daily prayer offices, reading, copying manuscripts, and farming created stable self-sustaining communities that preserved ancient books and taught practical crafts across centuries of upheaval.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Egyptian Solitude to Europe’s Scriptoria',
    diagramSubtitle:
      'Follow how desert asceticism evolved into organized communities of worship, healthcare, and book preservation.',
    diagramNodes: [
      {
        id: 'ch5-anthony',
        label: 'Desert Fathers & Mothers',
        sublabel: 'Anthony & solitary prayer',
        yearLabel: 'c. 270–356 CE',
        accent: 'ochre',
        explanation:
          'Hermits in Egypt and Syria practiced radical poverty and honest self-examination, leaving pithy spiritual proverbs (*Apophthegmata*) read for centuries.',
        gombrichDetail:
          'Athanasius’s *Life of Anthony* became a bestseller across the Mediterranean, directly inspiring Augustine’s conversion in Milan.',
      },
      {
        id: 'ch5-pachomius',
        label: 'Communal Monasteries',
        sublabel: 'Pachomius & Basil’s clinics',
        yearLabel: '320–380 CE',
        accent: 'forest',
        explanation:
          'Pachomius introduced shared work and literacy in Egypt, while Basil of Caesarea linked eastern monasticism to public hospitals and care for the poor.',
        gombrichDetail:
          'Basil’s “Basiliad” complex in Cappadocia is often cited as the first organized public hospital system.',
      },
      {
        id: 'ch5-benedict',
        label: 'Benedict’s Rule',
        sublabel: '“Pray and work” (Ora et labora)',
        yearLabel: 'c. 530 CE',
        accent: 'slate',
        explanation:
          'Rejecting extreme self-punishment, Benedict prescribed moderation, stability, hospitality to strangers, manual labor, and daily reading.',
        gombrichDetail:
          'Monastic scriptoria hand-copied both Christian scriptures and surviving Latin classics like Virgil and Cicero.',
      },
      {
        id: 'ch5-celtic',
        label: 'Irish & Celtic Monks',
        sublabel: 'Missionary scholars of the North',
        yearLabel: '5th–7th c. CE',
        accent: 'terracotta',
        explanation:
          'From Patrick’s Ireland to Iona and Lindisfarne, monastic centers illuminated manuscripts and carried learning back to mainland Europe.',
        gombrichDetail:
          'Without monastic copying rooms, much of ancient Mediterranean literature would have perished forever.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'A protest against worldly comfort became the durable cultural engine that preserved books, healthcare, and devotion.',
      nodes: [],
    },
    connectedThreads: ['ch-reform-split', 'ch-translation-mission'],
  },
  {
    number: 6,
    title: 'The Church in the East: Syria, Egypt, Ethiopia, and the Silk Road',
    dateLabel: '400 – 800 CE',
    startYear: 400,
    endYear: 800,
    era: 'ch-monastic-eastern',
    primaryRegion: 'missions-expansion',
    themes: ['trade-migrations', 'religion-belief', 'inventions-scripts'],
    summary:
      'Long before Western Europe was fully Christianized, flourishing churches thrived across Africa and Asia—Coptic Egypt, Aksumite Ethiopia, Syriac Mesopotamia, South India, and Central Asia. Traveling east along the Silk Road, Syriac-speaking Christians of the Church of the East reached Tang China’s capital Chang’an in 635 CE and erected the famous Xi’an Stele in 781.',
    narrativeBlocks: [
      {
        heading: 'African and Syriac Christianity Beyond Rome',
        body: 'Early Christianity was never solely European. In the fourth century, King Ezana of Aksum adopted Christianity in Ethiopia, where Ge’ez scripture translations and later rock-hewn churches at Lalibela sustained a proud African Christian tradition. Egypt’s Coptic Church and Syria’s poetic Syriac churches—led by hymn-writers like Ephrem the Syrian—thrived across the Nile and Euphrates, continuing as resilient communities even after the rise of Islam in the seventh century.',
      },
      {
        heading: 'The Silk Road Mission to Tang China',
        body: 'Centered in Persian Mesopotamia outside Roman borders, the Church of the East (often loosely labeled Nestorian) became history’s most far-reaching early missionary network. Merchants, doctors, and monks carried Syriac liturgy across oasis cities like Merv and Samarkand to India’s Malabar Coast and all the way to Chang’an (Xi’an), cosmopolitan capital of Tang China. Welcomed by Emperor Taizong in 635, Bishop Alopen translated scriptures into Chinese as the “Luminous Religion” (*Jingjiao*), commemorated on the bilingual Chinese-Syriac Xi’an Stele of 781.',
      },
    ],
    pullQuote: {
      text: 'The Luminous Way has no single fixed name; its teachings were brought to Chang’an and translated in the imperial library.',
      context: 'Inscription on the bilingual Xi’an (Nestorian) Stele erected in Tang China, 781 CE (paraphrased)',
      attribution: 'Xi’an Stele (781 CE)',
    },
    keyQuestions: [
      {
        question: 'Why is the Church of the East’s Silk Road reach often overlooked in Western accounts?',
        answer:
          'Centered outside the Roman Empire in Persia and Central Asia, its bishoprics stretched from Baghdad to Beijing by the 8th century, yet later upheavals in Tang China and Timur’s 14th-century conquests erased most of its Asian dioceses.',
      },
      {
        question: 'How did Christians in Chang’an communicate their faith to Tang Chinese readers?',
        answer:
          'Using familiar Daoist and Buddhist philosophical vocabulary, translators styled Christianity the “Luminous Teaching” (*Jingjiao*) and paired the cross with a carved lotus blossom on the 781 Xi’an Stele.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Christianity’s Ancient African & Asian Arc (400–800 CE)',
    diagramSubtitle:
      'Inspect the thriving eastern and African churches that stretched from the Horn of Africa to Tang China.',
    diagramNodes: [
      {
        id: 'ch6-africa',
        label: 'Egypt & Aksum Ethiopia',
        sublabel: 'Coptic & Ge’ez Christian roots',
        yearLabel: '4th–8th c. CE',
        accent: 'forest',
        explanation:
          'Egypt’s Coptic Church and Ethiopia’s Aksumite kingdom developed distinct African liturgies, Bible translations, and monastic traditions centuries before Northern Europe.',
        gombrichDetail:
          'Ethiopia remained an unbroken Christian kingdom in Africa across more than sixteen centuries.',
      },
      {
        id: 'ch6-syria',
        label: 'Syriac Mesopotamia & India',
        sublabel: 'Church of the East headquarters',
        yearLabel: '5th–8th c. CE',
        accent: 'ochre',
        explanation:
          'Operating under Sassanian Persia and later the Abbasid Caliphate, Syriac schools translated Greek science and sent bishops to Kerala in southern India.',
        gombrichDetail:
          'Syriac Christian translators in Baghdad later helped spark the Islamic Golden Age of philosophy and medicine.',
      },
      {
        id: 'ch6-alopen',
        label: 'Alopen in Chang’an',
        sublabel: 'Tang Emperor Taizong’s welcome',
        yearLabel: '635 CE',
        accent: 'terracotta',
        explanation:
          'Syriac bishop Alopen arrived at the Tang capital with scriptures; after imperial review, Taizong permitted monasteries across Chinese provinces.',
        gombrichDetail:
          'This arrival marks Stop 1 of the cross-module Church in East Asia thread.',
      },
      {
        id: 'ch6-stele',
        label: 'The Xi’an Stele',
        sublabel: 'Chinese-Syriac stone monument',
        yearLabel: '781 CE',
        accent: 'slate',
        explanation:
          'A nine-foot limestone tablet carved in Chinese and Syriac chronicling 150 years of the “Luminous Religion” in Tang China—rediscovered in 1625.',
        gombrichDetail:
          'Its rediscovery stunned seventeenth-century Jesuits and proved Christianity had reached East Asia nearly a millennium earlier.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'For its first millennium, Christianity’s geographic center spanned Africa, the Middle East, and the Asian Silk Road as much as Europe.',
      nodes: [],
    },
    connectedThreads: ['ch-translation-mission', 'east-asia-church'],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 7,
        label: 'Meanwhile in China: Tang Dynasty Cosmopolitan Empire (Ch. 7)',
        description:
          'See Chang’an as the vibrant Tang capital welcoming Silk Road envoys, monks, and scholars.',
      },
      {
        moduleId: 'korea',
        chapterNumber: 4,
        label: 'Meanwhile in Korea: Unified Silla & Balhae (Ch. 4)',
        description:
          'Korean students and monks studied in Tang Chang’an during the very century the Xi’an Stele was erected.',
      },
    ],
  },
  {
    number: 7,
    title: 'The Medieval Church and the Papacy',
    dateLabel: '800 – 1054 CE',
    startYear: 800,
    endYear: 1054,
    era: 'ch-medieval-schism',
    primaryRegion: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief', 'inventions-scripts'],
    summary:
      'When Pope Leo III crowned Charlemagne on Christmas Day 800, the Western papacy stepped out of Constantinople’s shadow into an intimate partnership with European kings. Over the next two centuries, Benedictine schools, Slavic missions by Cyril and Methodius, and Cluniac monastic reforms reshaped Latin and Byzantine Christendom alike.',
    narrativeBlocks: [
      {
        heading: 'Charlemagne’s Coronation and Western Christendom',
        body: 'Cut off from weak Byzantine protection by Lombard invasions and Islamic conquests around the Mediterranean, Roman popes looked north to Frankish kings. On Christmas Day 800, Pope Leo III crowned Charlemagne Emperor in Rome—cementing the ideal of a unified Latin “Christendom” governed jointly by emperor and pope. Charlemagne’s palace schools standardized clear lowercase writing (Carolingian minuscule) and monastic education across France and Germany.',
      },
      {
        heading: 'Slavic Missions and the Cluniac Reform Wave',
        body: 'In Eastern Europe, Byzantine brothers Cyril and Methodius devised an alphabet (forerunner of Cyrillic) to translate the Bible and liturgy into Slavonic, paving the way for the 988 baptism of Kievan Rus’ under Prince Vladimir. Meanwhile, when feudal lords in the West treated bishoprics and even the papacy as family prizes, the abbey of Cluny (founded 910) sparked a fierce reform wave demanding independent clergy, celibacy, and papal freedom from lay control.',
      },
    ],
    pullQuote: {
      text: 'Cyril and Methodius insisted that Slavic peoples had every right to hear scripture and sing liturgy in their own mother tongue.',
      context: 'Ninth-century Moravian mission and creation of Slavonic script',
      attribution: 'Byzantine Mission Tradition',
    },
    keyQuestions: [
      {
        question: 'Why did Charlemagne’s 800 coronation strain relations with Constantinople?',
        answer:
          'Byzantine rulers considered themselves the sole unbroken Roman emperors; crowning a Frankish emperor in Rome signaled that Western Christendom was forging its own political and religious center.',
      },
      {
        question: 'What were the Cluniac reformers trying to fix?',
        answer:
          'They fought *simony* (buying church offices) and lay lords appointing unqualified relatives as bishops, preparing the ground for the assertive papal monarchy of the eleventh century.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Twin Pillars of Medieval Christendom (800–1054)',
    diagramSubtitle:
      'Explore how Carolingian kings, Slavic translators, and Cluniac reformers reshaped Europe.',
    diagramNodes: [
      {
        id: 'ch7-charlemagne',
        label: 'Charlemagne Crowned',
        sublabel: 'Pope & Emperor partnership',
        yearLabel: '800 CE',
        accent: 'terracotta',
        explanation:
          'Pope Leo III crowned the Frankish king Emperor in Rome, forging the Western medieval ideal of intertwined spiritual and royal authority.',
        gombrichDetail:
          'Who held ultimate authority—pope or emperor—would ignite dramatic conflicts over the next three centuries.',
      },
      {
        id: 'ch7-cyril',
        label: 'Cyril, Methodius & Rus’',
        sublabel: 'Slavonic script & 988 baptism',
        yearLabel: '863–988 CE',
        accent: 'forest',
        explanation:
          'Byzantine missionaries created a script for Slavonic worship; a century later, Prince Vladimir of Kyiv aligned Rus’ with Constantinople’s Orthodox beauty.',
        gombrichDetail:
          'Eastern Orthodoxy embraced vernacular liturgies while Western Europe unified around Latin.',
      },
      {
        id: 'ch7-cluny',
        label: 'Cluny & Papal Reform',
        sublabel: 'Freeing church from feudal lords',
        yearLabel: '910–1054 CE',
        accent: 'slate',
        explanation:
          'Reporting directly to the pope rather than local dukes, Cluny’s network of disciplined monasteries inspired reform popes to clean up church appointments.',
        gombrichDetail:
          'Stronger papal claims to universal jurisdiction soon collided head-on with the Patriarch of Constantinople.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'By 1054, Latin West and Byzantine East had each expanded deeply northward—while growing steadily apart.',
      nodes: [],
    },
    connectedThreads: ['ch-church-state', 'ch-translation-mission'],
  },
  {
    number: 8,
    title: 'East-West Schism (1054) and the Crusades',
    dateLabel: '1054 – 1291 CE',
    startYear: 1054,
    endYear: 1291,
    era: 'ch-medieval-schism',
    primaryRegion: 'empire-politics',
    themes: ['religion-belief', 'empires-conquests', 'trade-migrations'],
    summary:
      'Centuries of growing linguistic, theological, and jurisdictional estrangement between Latin Rome and Greek Constantinople erupted in the mutual excommunications of 1054. Forty years later, Pope Urban II launched the Crusades (1095–1291)—armed pilgrimages that captured Jerusalem briefly, deepened Muslim-Christian bitterness, and tragically shattered East-West unity when Western Crusaders sacked Constantinople in 1204.',
    narrativeBlocks: [
      {
        heading: 'The 1054 Break Between Rome and Constantinople',
        body: 'Eastern Orthodox and Western Catholic Christians had drifted apart for centuries over language (Greek vs. Latin), clerical marriage, leavened vs. unleavened communion bread, the Western addition of *filioque* (“and the Son”) to the Nicene Creed, and Rome’s claim of supreme papal authority over the other ancient patriarchates. In July 1054, papal envoy Cardinal Humbert laid a bull of excommunication on Hagia Sophia’s altar and Patriarch Michael Cerularius answered in kind—symbolizing a lasting rift between Catholic and Orthodox worlds.',
      },
      {
        heading: 'The Crusades and the Tragedy of 1204',
        body: 'Responding to Byzantine appeals against Seljuk Turk advances and longing to reopen pilgrimage routes, Pope Urban II preached the First Crusade in 1095. Knights captured Jerusalem in 1099 amid terrible bloodshed, yet Muslim commander Saladin retook the city in 1187. Worse still for Christian unity, the Fourth Crusade diverted in 1204 to plunder Christian Constantinople itself, burning libraries and stripping relics—turning the 1054 diplomatic quarrel into a deep, centuries-long wound.',
      },
    ],
    pullQuote: {
      text: 'The sack of Christian Constantinople by Fourth Crusaders in 1204 sealed the East-West split far more deeply than the parchment bulls of 1054.',
      context: 'Historical turning point between Eastern Orthodoxy and Western Catholicism',
      attribution: 'Historical Synthesis',
    },
    keyQuestions: [
      {
        question: 'What were the core disagreements behind the 1054 East-West Schism?',
        answer:
          'The chief friction was governance—whether the Bishop of Rome held direct authority over all churches or stood as “first among equals” alongside Constantinople, Alexandria, Antioch, and Jerusalem—paired with the Western *filioque* addition to the Creed.',
      },
      {
        question: 'What unintended consequences followed the Crusades?',
        answer:
          'They left bitter scars among Muslims, Jews, and Eastern Christians, weakened the Byzantine Empire fatally, yet also boosted Mediterranean trade and brought Arabic translations of Aristotle and medicine into Western universities.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Schism and Crusades: Why Christendom Fractured',
    diagramSubtitle:
      'Inspect the theological, political, and military turning points between 1054 and 1291.',
    diagramNodes: [
      {
        id: 'ch8-1054',
        label: 'East-West Schism',
        sublabel: 'Rome vs. Constantinople',
        yearLabel: '1054 CE',
        accent: 'slate',
        explanation:
          'Disputes over papal supremacy, the *filioque* clause, and liturgical customs boiled over into mutual excommunications in Hagia Sophia.',
        gombrichDetail:
          'Pope Paul VI and Patriarch Athenagoras formally lifted the 1054 excommunications nine centuries later, in 1965.',
      },
      {
        id: 'ch8-first-crusade',
        label: 'First Crusade & Jerusalem',
        sublabel: 'Armed pilgrimage to Levant',
        yearLabel: '1095–1099',
        accent: 'terracotta',
        explanation:
          'Thousands of knights and peasants marched east after Pope Urban II’s Clermont speech, seizing Jerusalem in 1099 and establishing fragile Crusader states.',
        gombrichDetail:
          'Saladin’s disciplined recapture of Jerusalem in 1187 ended nearly ninety years of Latin rule.',
      },
      {
        id: 'ch8-1204',
        label: 'Sack of Constantinople',
        sublabel: 'Fourth Crusade disaster',
        yearLabel: '1204 CE',
        accent: 'ochre',
        explanation:
          'Indebted to Venice, Fourth Crusaders stormed and looted the Byzantine capital instead of reaching Egypt, crippling Eastern Christendom’s shield.',
        gombrichDetail:
          'Though Byzantines retook Constantinople in 1261, the empire never regained its former strength before falling to the Ottomans in 1453.',
      },
      {
        id: 'ch8-acre',
        label: 'Fall of Acre',
        sublabel: 'End of Crusader states',
        yearLabel: '1291 CE',
        accent: 'forest',
        explanation:
          'Mamluk armies captured the last mainland Crusader stronghold at Acre, ending two centuries of Latin military presence in the Holy Land.',
        gombrichDetail:
          'Figures like Francis of Assisi had already modeled an alternative path by crossing battle lines unarmed in 1219 to speak peaceably with Sultan al-Kamil.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'A split that began in cathedral politics in 1054 was cemented in blood by 1204 and reshaped Mediterranean relations permanently.',
      nodes: [],
    },
    connectedThreads: ['ch-reform-split', 'ch-church-state'],
  },
  {
    number: 9,
    title: 'Scholasticism and Reform before the Reformation',
    dateLabel: '1200 – 1517 CE',
    startYear: 1200,
    endYear: 1517,
    era: 'ch-medieval-schism',
    primaryRegion: 'doctrine-councils',
    themes: ['philosophy-ideas', 'religion-belief', 'inventions-scripts'],
    summary:
      'High medieval Europe saw Gothic cathedrals, the birth of universities, and Thomas Aquinas’s grand synthesis of faith and Aristotelian reason alongside Francis of Assisi’s embrace of radical poverty. Yet papal scandals in the fourteenth century stirred bold pre-Reformation voices—John Wycliffe, Jan Hus, and Renaissance humanists like Erasmus—demanding scripture in everyday languages.',
    narrativeBlocks: [
      {
        heading: 'Friars, Universities, and Thomas Aquinas',
        body: 'As European towns boomed after 1200, Francis of Assisi and Dominic launched mendicant orders of wandering friars who lived among urban poor rather than behind rural monastery walls—with Franciscans even reaching Yuan Beijing by 1294. In new universities at Paris, Oxford, and Bologna, scholastic masters led by Thomas Aquinas (*Summa Theologiae*) argued that genuine reason and divine revelation never contradict, harmonizing rediscovered Aristotelian philosophy with Christian theology.',
      },
      {
        heading: 'Crisis of the Papacy and Early Voices of Reform',
        body: 'In the fourteenth century, the papacy’s move to Avignon (1309–1377) and the scandal of rival popes during the Western Schism (1378–1417) badly bruised trust in Rome. Oxford scholar John Wycliffe urged English Bible translation and questioned papal wealth; Bohemian preacher Jan Hus echoed him and was burned at the Council of Constance (1415). A century later, Dutch humanist Desiderius Erasmus published a fresh printed Greek New Testament (1516), giving reformers the exact textual tools that ignited 1517.',
      },
    ],
    pullQuote: {
      text: 'I wish the farmworker might sing scripture at the plow and the weaver hum it to the shuttle’s beat.',
      context: 'Desiderius Erasmus, preface to his 1516 printed Greek New Testament (paraphrased)',
      attribution: 'Desiderius Erasmus (1516)',
    },
    keyQuestions: [
      {
        question: 'How did friars like Francis and Dominic differ from older Benedictine monks?',
        answer:
          'Instead of vowing stability in a rural abbey, mendicant friars begged for daily bread, preached in bustling town plazas, taught in universities, and traveled on global missions.',
      },
      {
        question: 'Why are Wycliffe and Hus called “forerunners of the Reformation”?',
        answer:
          'A full century before Luther, both insisted on the supreme authority of scripture, advocated vernacular Bibles and preaching, and criticized corruption and indulgences.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Medieval Synthesis and the Stirrings of Reform (1200–1517)',
    diagramSubtitle:
      'Click each landmark from Francis and Aquinas to Wycliffe, Hus, and Erasmus’s printed Greek Testament.',
    diagramNodes: [
      {
        id: 'ch9-friars',
        label: 'Francis & Dominic',
        sublabel: 'Urban renewal & missions',
        yearLabel: '1209–1226',
        accent: 'forest',
        explanation:
          'Franciscans embraced gospel poverty and care for lepers; Dominicans trained scholarly preachers. Both orders soon sent missionaries along Silk Road trade routes to Asia.',
        gombrichDetail:
          'Franciscan John of Montecorvino arrived in Yuan Beijing in 1294 and translated the New Testament and Psalms into local tongues.',
      },
      {
        id: 'ch9-aquinas',
        label: 'Thomas Aquinas',
        sublabel: 'Faith & reason in universities',
        yearLabel: '1225–1274',
        accent: 'slate',
        explanation:
          'In his monumental *Summa Theologiae*, Aquinas showed how disciplined Aristotelian logic could serve theology inside Europe’s emerging universities.',
        gombrichDetail:
          'Scholastic disputation trained students to state an opponent’s strongest arguments fairly before answering them.',
      },
      {
        id: 'ch9-wycliffe-hus',
        label: 'Wycliffe & Jan Hus',
        sublabel: 'Vernacular Bible & critique',
        yearLabel: '1380s–1415',
        accent: 'terracotta',
        explanation:
          'Wycliffe’s circle translated the Bible into English; Jan Hus preached reform in Prague before his execution at Constance sparked the Hussite movement.',
        gombrichDetail:
          'Without movable-type printing, their writings spread slowly by hand—unlike Luther’s pamphlets a century later.',
      },
      {
        id: 'ch9-erasmus',
        label: 'Erasmus & Printed Greek',
        sublabel: 'Humanism & Gutenberg press',
        yearLabel: '1516 CE',
        accent: 'ochre',
        explanation:
          'Combining Gutenberg’s printing press with Renaissance scholarship (“back to the sources”), Erasmus published a widely circulated Greek New Testament.',
        gombrichDetail:
          'Luther translated the German New Testament directly from Erasmus’s Greek edition just six years later.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'University scholarship, papal crises, early dissenters, and printed scriptures stacked the kindling for 1517.',
      nodes: [],
    },
    connectedThreads: [
      'ch-doctrine-decided',
      'ch-reform-split',
      'ch-translation-mission',
      'east-asia-church',
    ],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 9,
        label: 'Meanwhile in China: Yuan Dynasty Mongol Rule (Ch. 9)',
        description:
          'See how the Pax Mongolica carried Franciscan friars from Europe all the way to Beijing in 1294.',
      },
    ],
  },
  {
    number: 10,
    title: 'The Reformation: Luther, Calvin, and the English Reformation',
    dateLabel: '1517 – 1600 CE',
    startYear: 1517,
    endYear: 1600,
    era: 'ch-reformation-missions',
    primaryRegion: 'reform-renewal',
    themes: ['religion-belief', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'In 1517, German monk Martin Luther protested the sale of indulgences in Wittenberg, setting off a print-powered earthquake that split Western Christianity. Alongside Lutheranism, Ulrich Zwingli and John Calvin shaped Reformed churches from Zurich and Geneva, Radical Anabaptists championed believer’s baptism and church-state separation, and England forged its Anglican via media.',
    narrativeBlocks: [
      {
        heading: 'Luther’s Breakthrough and the Printing Press',
        body: 'Tormented by guilt and outraged by hawkers selling papal indulgences to fund St. Peter’s Basilica, Martin Luther posted his Ninety-Five Theses in October 1517. Within weeks, Gutenberg’s printing presses carried his ideas across Germany. Defying imperial and papal summons at the Diet of Worms (1521), Luther taught justification by grace through faith alone (*sola fide*), the final authority of scripture (*sola scriptura*), and the priesthood of all believers—translating the Bible into vivid everyday German while in hiding at Wartburg Castle.',
      },
      {
        heading: 'Geneva, Anabaptists, and the English Reformation',
        body: 'Reformation quickly branched into distinct streams. In Zurich and then Geneva, Ulrich Zwingli and French exile John Calvin emphasized God’s sovereignty, disciplined congregational elders, and civic schools—spreading Presbyterian and Reformed churches to Scotland, the Netherlands, France, and later America. Radical Anabaptists went further, rejecting infant baptism and state coercion of faith at the cost of persecution from both Catholics and Protestants. Meanwhile, England’s break under Henry VIII matured through Thomas Cranmer’s *Book of Common Prayer* and Elizabeth I’s settlement into the Anglican tradition.',
      },
    ],
    pullQuote: {
      text: 'My conscience is captive to the Word of God. Here I stand, I can do no other.',
      context: 'Martin Luther’s famous defense before Emperor Charles V at the Diet of Worms, 1521 (traditional wording)',
      attribution: 'Martin Luther (1521)',
    },
    keyQuestions: [
      {
        question: 'Why did Luther’s protest succeed where Wycliffe and Hus had been contained?',
        answer:
          'Movable-type printing multiplied Luther’s short German pamphlets into hundreds of thousands of copies within months, while sympathetic German princes shielded him from imperial arrest.',
      },
      {
        question: 'How did the four main Protestant streams differ in the 16th century?',
        answer:
          'Lutherans kept historic liturgy not contradicting scripture; Reformed/Calvinist churches pursued simplified worship and presbyterial governance; Anglicans retained bishops alongside Protestant theology; and Anabaptists advocated voluntary adult-baptism churches wholly separate from the state.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Four Streams of the Sixteenth-Century Reformation',
    diagramSubtitle:
      'Compare how Wittenberg, Geneva, Radical Anabaptism, and England reshaped Western Christianity.',
    diagramNodes: [
      {
        id: 'ch10-luther',
        label: 'Luther & Wittenberg',
        sublabel: 'Grace, scripture & German Bible',
        yearLabel: '1517–1546',
        accent: 'terracotta',
        explanation:
          'Martin Luther’s 95 Theses, German Bible translation, and congregational hymns transformed worship and spread across Germany and Scandinavia.',
        gombrichDetail:
          'Luther’s hymn “A Mighty Fortress Is Our God” turned theological conviction into memorable music.',
      },
      {
        id: 'ch10-calvin',
        label: 'Calvin & Geneva',
        sublabel: 'Institutes & Reformed churches',
        yearLabel: '1536–1564',
        accent: 'slate',
        explanation:
          'John Calvin organized Geneva as a model Reformed academy, training pastors who carried Presbyterian and Reformed churches across Europe and North America.',
        gombrichDetail:
          'Refugees from France, England, and Scotland studied in Geneva and carried its catechisms home.',
      },
      {
        id: 'ch10-anabaptist',
        label: 'Radical Anabaptists',
        sublabel: 'Believer’s baptism & nonviolence',
        yearLabel: '1525 onward',
        accent: 'forest',
        explanation:
          'Swiss Brethren and Mennonites insisted faith could not be forced by kings, pioneering modern ideals of religious liberty and church-state separation.',
        gombrichDetail:
          'Persecuted across Europe, Anabaptist ideas profoundly influenced later Baptist and Quaker movements.',
      },
      {
        id: 'ch10-england',
        label: 'English Reformation',
        sublabel: 'Book of Common Prayer',
        yearLabel: '1534–1559',
        accent: 'ochre',
        explanation:
          'Triggered politically by Henry VIII, England’s church gained enduring liturgical voice through William Tyndale’s English Bible and Cranmer’s *Book of Common Prayer*.',
        gombrichDetail:
          'Elizabeth I’s 1559 settlement blended Protestant doctrine with historic episcopal structure.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Within four decades of 1517, print and vernacular Bibles redrew Europe’s religious map forever.',
      nodes: [],
    },
    connectedThreads: [
      'ch-reform-split',
      'ch-translation-mission',
      'ch-doctrine-decided',
    ],
  },
  {
    number: 11,
    title: 'Counter-Reformation and the Council of Trent',
    dateLabel: '1545 – 1700 CE',
    startYear: 1545,
    endYear: 1700,
    era: 'ch-reformation-missions',
    primaryRegion: 'doctrine-councils',
    themes: ['religion-belief', 'philosophy-ideas', 'empires-conquests'],
    summary:
      'Far from passively accepting Protestant expansion, the Catholic Church launched a vigorous internal renewal. The Council of Trent (1545–1563) cleaned up clerical abuses, built seminaries, and clearly defined Catholic doctrine, while Ignatius of Loyola’s new Jesuit order and mystics like Teresa of Ávila revitalized Catholic education, spirituality, and global missions.',
    narrativeBlocks: [
      {
        heading: 'The Council of Trent and Internal Housecleaning',
        body: 'Meeting intermittently over eighteen years (1545–1563), the Council of Trent undertook sweeping moral reform: outlawing the sale of indulgences, requiring bishops to reside in their own dioceses, and establishing seminaries to educate priests properly. Theologically, Trent drew a firm line against Protestant *sola scriptura* and *sola fide*, affirming that both Scripture and Tradition transmit revelation, that faith works alongside grace-empowered charity, and that seven sacraments anchor Catholic life.',
      },
      {
        heading: 'The Jesuits, Catholic Mystics, and Wars of Religion',
        body: 'Equally transformative was the Society of Jesus (Jesuits), founded by former Spanish soldier Ignatius of Loyola and approved in 1540. Combining rigorous classical schools, spiritual exercises, and direct obedience to the pope, Jesuits slowed Protestantism in Central Europe and dispatched brilliant scholar-missionaries to India, Japan, China, and the Americas. Alongside them, Spanish mystics Teresa of Ávila and John of the Cross renewed devotional life—even as devastating European Wars of Religion climaxed in the Thirty Years’ War (1618–1648), forcing Europe toward the Peace of Westphalia.',
      },
    ],
    pullQuote: {
      text: 'Reform must begin with disciplined pastors, honest seminaries, and prayerful renewal from within.',
      context: 'Core pastoral impulse of the Council of Trent and Catholic Renewal (1545–1563)',
      attribution: 'Catholic Renewal Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why do historians speak of both “Counter-Reformation” and “Catholic Reformation”?',
        answer:
          'The movement both countered Protestant advances (through Trent’s definitions, the Roman Inquisition, and Jesuit debates) and grew out of genuine internal Catholic desires for moral and spiritual renewal that predated 1517.',
      },
      {
        question: 'How did the 1648 Peace of Westphalia alter Europe’s religious conflicts?',
        answer:
          'Exhausted by thirty years of catastrophic warfare in Germany, European rulers accepted that neither Catholic nor Protestant armies could erase the other, establishing territorial coexistence and modern state diplomacy.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Engines of the Catholic Renewal (1545–1700)',
    diagramSubtitle:
      'Inspect how Trent, the Jesuits, devotional mystics, and the Peace of Westphalia reshaped early modern Europe.',
    diagramNodes: [
      {
        id: 'ch11-trent',
        label: 'Council of Trent',
        sublabel: 'Seminaries & clear doctrine',
        yearLabel: '1545–1563',
        accent: 'terracotta',
        explanation:
          'Reformed clerical education and discipline, abolished indulgence sales, standardized the Latin Mass, and defined Catholic doctrine for the next four centuries.',
        gombrichDetail:
          'Trent’s seminary system dramatically raised literacy and pastoral training across Catholic parishes.',
      },
      {
        id: 'ch11-jesuits',
        label: 'Ignatius & the Jesuits',
        sublabel: 'Schools & global scholarship',
        yearLabel: '1540 onward',
        accent: 'slate',
        explanation:
          'Ignatius of Loyola’s Society of Jesus founded Europe’s finest network of colleges and sent pioneers like Francis Xavier and Matteo Ricci across Asia.',
        gombrichDetail:
          'Jesuit astronomers, cartographers, and linguists became bridges of scientific exchange with Ming and Qing China.',
      },
      {
        id: 'ch11-mystics',
        label: 'Teresa & Baroque Devotion',
        sublabel: 'Interior prayer & sacred art',
        yearLabel: '1560s–1650s',
        accent: 'ochre',
        explanation:
          'Teresa of Ávila reformed Carmelite convents and wrote classics of contemplative prayer, while Baroque art and music stirred emotional devotion.',
        gombrichDetail:
          'Both Catholic and Protestant traditions soon produced extraordinary sacred music, from Palestrina to J. S. Bach.',
      },
      {
        id: 'ch11-westphalia',
        label: 'Peace of Westphalia',
        sublabel: 'End of Thirty Years’ War',
        yearLabel: '1648 CE',
        accent: 'forest',
        explanation:
          'Recognized Catholic, Lutheran, and Reformed confessions across the Holy Roman Empire, closing Europe’s major era of confessional wars.',
        gombrichDetail:
          'Weariness with religious war encouraged Enlightenment philosophers to argue for broader religious toleration.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Trent’s reforms and Jesuit energy transformed Catholicism into a disciplined, global early modern force.',
      nodes: [],
    },
    connectedThreads: ['ch-reform-split', 'ch-doctrine-decided'],
  },
  {
    number: 12,
    title: 'Missions and Colonial Expansion',
    dateLabel: '1500 – 1800 CE',
    startYear: 1500,
    endYear: 1800,
    era: 'ch-reformation-missions',
    primaryRegion: 'missions-expansion',
    themes: ['trade-migrations', 'religion-belief', 'empires-conquests'],
    summary:
      'Ocean voyages carried Christianity across the Americas, the Philippines, India, Japan, and China—entangling gospel preaching with Iberian colonialism. While conquest inflicted terrible suffering on Indigenous peoples, voices like Bartolomé de las Casas defended Indigenous human dignity, and scholars like Matteo Ricci in Ming China pioneered respectful cultural dialogue that eventually reached Joseon Korea through Chinese books.',
    narrativeBlocks: [
      {
        heading: 'Empire, Conscience, and Latin American Christianity',
        body: 'Under Portuguese and Spanish royal patronage (*patronato*), Franciscan, Dominican, and Jesuit missionaries sailed alongside conquistadors across Latin America and the Philippines. Colonial forced labor and Old World diseases devastated Indigenous societies, prompting Dominican friar Bartolomé de las Casas to champion Indigenous human rights before the Spanish crown. Over generations, Indigenous and African believers shaped a vibrant, locally rooted Latin American Catholicism symbolized by Our Lady of Guadalupe.',
      },
      {
        heading: 'Cultural Adaptation in Asia: Xavier, Ricci, and Korea’s Book Bridge',
        body: 'In Asia, where powerful empires could not be conquered by small European fleets, mission required persuasion and cultural humility. Francis Xavier reached India and Japan (1549), and Italian Jesuit Matteo Ricci mastered classical Chinese, dressed as a Confucian scholar, and entered Ming Beijing (1601) bearing mechanical clocks, world maps, and *The True Meaning of the Lord of Heaven*. Remarkably, Korean envoys carried Ricci’s Chinese books home to Joseon in the early 1600s—planting the seed that led Korean scholar Yi Seung-hun to seek baptism in Beijing in 1784.',
      },
    ],
    pullQuote: {
      text: 'All the peoples of the world are human beings, endowed with understanding and free will.',
      context: 'Bartolomé de las Casas defending Indigenous dignity before the Spanish court at Valladolid, 1550',
      attribution: 'Bartolomé de las Casas (1550)',
    },
    keyQuestions: [
      {
        question: 'How did Matteo Ricci’s strategy in China differ from colonial missions in the Americas?',
        answer:
          'Instead of demanding European dress or political control, Ricci mastered classical Chinese, respected Confucian ethics, shared European astronomy and cartography, and presented Christianity as fulfilling ancient Chinese reverence for Heaven.',
      },
      {
        question: 'What was the Chinese Rites Controversy and why did it hurt Asian missions?',
        answer:
          'When rival orders objected to Ricci’s tolerance of traditional ancestral veneration ceremonies and Rome ruled against them in 1704–1715, the Qing Kangxi Emperor felt insulted and restricted Christian missions across China.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Global Encounters: Colonial Tension & Cultural Dialogue',
    diagramSubtitle:
      'Click each landmark from Latin America to Ming Beijing and early Joseon Korea.',
    diagramNodes: [
      {
        id: 'ch12-lascasas',
        label: 'Las Casas & Americas',
        sublabel: 'Conscience amid conquest',
        yearLabel: '1514–1566',
        accent: 'terracotta',
        explanation:
          'Bartolomé de las Casas exposed colonial brutality against Indigenous peoples, inspiring early international human-rights arguments in Spanish law.',
        gombrichDetail:
          'Jesuit *reducciones* in Paraguay also shielded Guarani communities from slave raiders for over a century.',
      },
      {
        id: 'ch12-ricci',
        label: 'Matteo Ricci in China',
        sublabel: 'Confucian scholar & world map',
        yearLabel: '1582–1610',
        accent: 'ochre',
        explanation:
          'Partnering with Ming statesman Xu Guangqi, Ricci translated Euclid’s geometry into Chinese and authored Christian classics read across East Asia.',
        gombrichDetail:
          'His *Kunyu Wanguo Quantu* (1602) integrated European and Chinese geography on one grand world map.',
      },
      {
        id: 'ch12-books-korea',
        label: 'Books Reach Korea',
        sublabel: 'Joseon envoys carry Ricci’s texts',
        yearLabel: 'Early 1600s',
        accent: 'forest',
        explanation:
          'Joseon diplomatic missions to Beijing brought Ricci’s Chinese treatises home to Korean Silhak scholars, sparking a century of quiet intellectual study.',
        gombrichDetail:
          'This unique literary bridge led directly to the self-founded Korean Catholic community of 1784.',
      },
      {
        id: 'ch12-1784',
        label: 'Yi Seung-hun Baptised',
        sublabel: 'First Korean Catholic community',
        yearLabel: '1784 CE',
        accent: 'slate',
        explanation:
          'Korean scholar Yi Seung-hun traveled to Beijing, received baptism as Peter, and returned to Seoul to baptize fellow scholars—launching Korea’s church before any foreign priest arrived.',
        gombrichDetail:
          'Follow all 10 stops of this remarkable story in the Church in East Asia thread.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Early modern globalization made Christianity a transoceanic faith—stained by empire yet deepened by courageous translation and local initiative.',
      nodes: [],
    },
    connectedThreads: [
      'ch-translation-mission',
      'ch-church-state',
      'east-asia-church',
    ],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 10,
        label: 'Meanwhile in China: Ming Dynasty & Matteo Ricci (Ch. 10)',
        description:
          'Explore Ming Beijing’s intellectual world during Ricci’s partnership with Xu Guangqi.',
      },
      {
        moduleId: 'korea',
        chapterNumber: 9,
        label: 'Meanwhile in Korea: Silhak & Early Korean Catholics (Ch. 9)',
        description:
          'See how Chinese-translated Christian books sparked Korea’s self-started 1784 Catholic community.',
      },
    ],
  },
  {
    number: 13,
    title: 'Revivals and the Evangelical Movement',
    dateLabel: '1700 – 1900 CE',
    startYear: 1700,
    endYear: 1900,
    era: 'ch-modern-global',
    primaryRegion: 'reform-renewal',
    themes: ['religion-belief', 'philosophy-ideas', 'trade-migrations'],
    summary:
      'Amid Enlightenment rationalism and industrial factories, waves of heart-centered renewal—German Pietism, John and Charles Wesley’s Methodism, and the Great Awakenings in North America—revitalized Protestant life. Evangelical conviction fueled Sunday schools, the abolition of the British slave trade, Black independent churches, and a vast nineteenth-century Protestant missionary movement.',
    narrativeBlocks: [
      {
        heading: 'Pietism, Methodism, and the Great Awakenings',
        body: 'In Germany, Pietists and Moravian communities under Count Zinzendorf stressed warm personal devotion, small-group Bible study, and pioneer overseas missions to the Caribbean and Greenland. Inspired by Moravians, English brothers John and Charles Wesley preached outdoors to coal miners and mill workers, pairing vigorous hymns with disciplined small “class meetings.” Across the Atlantic, Jonathan Edwards and George Whitefield sparked the Great Awakening, while African American leaders like Richard Allen founded independent Black churches that became pillars of dignity and freedom.',
      },
      {
        heading: 'Social Reform and the Modern Missionary Century',
        body: 'Evangelical revival did not stop at personal conversion—it propelled public conscience. Parliamentarian William Wilberforce, former slave trader John Newton (“Amazing Grace”), and formerly enslaved author Olaudah Equiano campaigned tirelessly until Britain abolished its slave trade in 1807 and slavery in 1833. Simultaneously, cobbler-turned-linguist William Carey sailed to India (1793), launching a century of Bible societies, medical missions, and women’s educational societies across Asia and Africa.',
      },
    ],
    pullQuote: {
      text: 'I look upon all the world as my parish.',
      context: 'John Wesley, journal entry of June 11, 1739, defending open-air preaching beyond church walls',
      attribution: 'John Wesley (1739)',
    },
    keyQuestions: [
      {
        question: 'What connected eighteenth-century revivals to the abolition of slavery?',
        answer:
          'Revival preaching stressed the equal worth of every human soul before God; Quakers, Methodists, evangelical Anglicans, and Black Christians built mass petition campaigns that made the transatlantic slave trade morally indefensible.',
      },
      {
        question: 'Why did William Carey’s 1792 pamphlet transform Protestant missions?',
        answer:
          'Carey challenged the passive view that God would convert distant nations without human effort, organizing voluntary missionary societies that prioritized local-language Bible translation, printing presses, and colleges.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Personal Renewal to Global Reform (1700–1900)',
    diagramSubtitle:
      'Trace how Pietism and Methodism flowed into abolitionism, Black churches, and modern Bible translation.',
    diagramNodes: [
      {
        id: 'ch13-pietism',
        label: 'Pietism & Moravians',
        sublabel: 'Small groups & first missions',
        yearLabel: '1700–1740s',
        accent: 'forest',
        explanation:
          'German Pietists and Moravians at Herrnhut revived heartfelt devotion, orphanages, and voluntary overseas missions.',
        gombrichDetail:
          'Moravian courage during an Atlantic storm directly led John Wesley to rethink his own faith.',
      },
      {
        id: 'ch13-wesley',
        label: 'Wesley & Great Awakening',
        sublabel: 'Open-air preaching & hymns',
        yearLabel: '1738–1791',
        accent: 'ochre',
        explanation:
          'John Wesley rode 250,000 miles on horseback while Charles Wesley wrote over 6,000 hymns, bringing church life to Britain’s new industrial working towns.',
        gombrichDetail:
          'In America, revivals fueled vibrant Baptist, Methodist, and independent African American denominations like the AME Church.',
      },
      {
        id: 'ch13-abolition',
        label: 'Abolition & Social Conscience',
        sublabel: 'Ending the British slave trade',
        yearLabel: '1787–1833',
        accent: 'terracotta',
        explanation:
          'Quakers, Black abolitionists, and William Wilberforce’s Clapham circle waged a decades-long moral and parliamentary struggle ending British slavery.',
        gombrichDetail:
          'Revivalists also pioneered free Sunday schools, prison reform, and famine relief.',
      },
      {
        id: 'ch13-carey',
        label: 'Modern Missionary Societies',
        sublabel: 'Translation & medical work',
        yearLabel: '1793–1900',
        accent: 'slate',
        explanation:
          'William Carey in India, Robert Morrison in China, and thousands of women educators established printing presses, schools, and clinics worldwide.',
        gombrichDetail:
          'Translating scripture into hundreds of vernacular languages unintentionally became a catalyst for modern literacy and local pride.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Voluntary societies, hymns, and translated Bibles turned evangelical revivals into a global civic and missionary force.',
      nodes: [],
    },
    connectedThreads: ['ch-reform-split', 'ch-translation-mission'],
  },
  {
    number: 14,
    title: 'The Church in Asia and Africa',
    dateLabel: '1800 – 1950 CE',
    startYear: 1800,
    endYear: 1950,
    era: 'ch-modern-global',
    primaryRegion: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Although nineteenth-century missions often arrived under Western colonial flags, Christianity’s deepest roots in Asia and Africa were planted by local evangelists, translators, martyrs, and independent leaders. From Samuel Ajayi Crowther in West Africa to Korea’s Andrew Kim Taegon, 1884–1885 medical-educational pioneers, and the 1907 Pyongyang Revival, indigenous leadership transformed Christianity into a truly non-Western faith.',
    narrativeBlocks: [
      {
        heading: 'African Leadership and Vernacular Scripture',
        body: 'In West Africa, Samuel Ajayi Crowther—rescued as a boy from a slave ship—translated the Bible into Yoruba and became the Anglican Church’s first African bishop (1864). Across southern and eastern Africa, African catechists and independent African Initiated Churches carried Christianity far beyond foreign mission stations, weaving biblical stories into local music, healing, and resistance to colonial paternalism. In Uganda, young royal pages martyred in 1886 inspired rapid East African church growth.',
      },
      {
        heading: 'East Asian Roots: Martyrdom, Hospitals, and the 1907 Pyongyang Revival',
        body: 'In East Asia, Korean believers proved especially resilient. Ordained in 1845 as Korea’s first native Catholic priest, Andrew Kim Taegon was martyred in 1846 during Joseon persecutions. After treaties opened Korea, Protestant pioneers Horace Allen, Horace Underwood, and Henry Appenzeller arrived in 1884–1885, founding Korea’s first modern hospital (Severance) and schools—including Ewha for women—while translating the Bible into accessible Hangul. Guided by the “Nevius Method” of self-supporting local congregations, Korean churches experienced the transformative 1907 Pyongyang Revival, forging an indigenous church deeply intertwined with Korea’s 1919 independence movement.',
      },
    ],
    pullQuote: {
      text: 'When the Bible spoke in Yoruba, Swahili, Chinese, and Hangul, believers recognized the faith not as a foreign import but as their own.',
      context: 'Core insight of Lamin Sanneh and modern historians of World Christianity',
      attribution: 'World Christianity Synthesis',
    },
    keyQuestions: [
      {
        question: 'Why did Christianity grow so differently in Korea compared to neighboring colonized nations?',
        answer:
          'Korea was colonized by non-Christian Japan rather than a Western Christian power—so Korean churches, Hangul Bibles, and mission schools became allies of Korean literacy, women’s education, and national independence rather than tools of the colonizer.',
      },
      {
        question: 'What was the “Nevius Method” practiced in Korean Protestant churches?',
        answer:
          'A strategy encouraging new congregations to be self-governing, self-supporting, and self-propagating from the start, paired with intensive lay Bible study conferences.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Indigenous Roots Across Africa and Asia (1800–1950)',
    diagramSubtitle:
      'Inspect how African bishops, Korean martyrs, Hangul schools, and the 1907 Pyongyang Revival indigenized global Christianity.',
    diagramNodes: [
      {
        id: 'ch14-crowther',
        label: 'Samuel Ajayi Crowther',
        sublabel: 'Yoruba Bible & African bishop',
        yearLabel: '1840s–1891',
        accent: 'forest',
        explanation:
          'Former enslaved boy turned linguist and Nigeria’s first African Anglican bishop, proving African leadership belonged at the heart of the church.',
        gombrichDetail:
          'Local African evangelists—not foreign missionaries—carried the gospel into most interior villages.',
      },
      {
        id: 'ch14-kim',
        label: 'Andrew Kim Taegon',
        sublabel: 'First Korean Catholic priest',
        yearLabel: '1846 CE',
        accent: 'terracotta',
        explanation:
          'After studying theology in Macau, Father Kim secretly returned to serve Korea’s persecuted Catholics and was executed near Seoul at age twenty-five.',
        gombrichDetail:
          'Over 10,000 Korean Catholics died in nineteenth-century persecutions, including martyrs commemorated at Jeoldusan.',
      },
      {
        id: 'ch14-1884',
        label: 'Korean Hospitals & Hangul',
        sublabel: 'Protestant schools & clinics',
        yearLabel: '1884–1885',
        accent: 'slate',
        explanation:
          'Medical doctor Horace Allen and educators Underwood, Appenzeller, and Mary Scranton established Korea’s first modern hospital, co-ed and women’s schools, and Hangul Bible translations.',
        gombrichDetail:
          'Printing the New Testament in Hangul (first translated in Manchuria by John Ross and Korean helpers in 1882–1887) boosted mass literacy.',
      },
      {
        id: 'ch14-pyongyang',
        label: 'Pyongyang Revival',
        sublabel: 'Indigenous spiritual awakening',
        yearLabel: '1907 CE',
        accent: 'ochre',
        explanation:
          'At Jangdaehyeon Church in Pyongyang, a wave of public repentance, dawn prayer (*saebyeok gido*), and unity swept across the peninsula—shaping Korean Christianity’s distinct ethos.',
        gombrichDetail:
          'Sixteen of the thirty-three signers of Korea’s 1919 Declaration of Independence were Korean Christians.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Vernacular scriptures and local martyrs turned a once-European missionary wave into deeply rooted Asian and African churches.',
      nodes: [],
    },
    connectedThreads: ['ch-translation-mission', 'east-asia-church'],
    crossModuleLinks: [
      {
        moduleId: 'korea',
        chapterNumber: 10,
        label: 'Meanwhile in Korea: Korean Empire & End of Joseon (Ch. 10)',
        description:
          'See Korea’s political crisis in 1907 during the very year of the Pyongyang Revival.',
      },
      {
        moduleId: 'china',
        chapterNumber: 13,
        label: 'Meanwhile in China: Taiping & Self-Strengthening (Ch. 13)',
        description:
          'Compare Korea’s reception of Christianity with late Qing China’s turbulent decades.',
      },
    ],
  },
  {
    number: 15,
    title: 'World Wars, Persecution, and the Global South',
    dateLabel: '1900 – 1989 CE',
    startYear: 1900,
    endYear: 1989,
    era: 'ch-modern-global',
    primaryRegion: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief', 'philosophy-ideas'],
    summary:
      'The twentieth century brought Christianity’s deadliest persecutions under totalitarian regimes—Nazi Germany, Stalin’s Soviet Union, and Mao’s Cultural Revolution—alongside profound renewal. Dietrich Bonhoeffer’s resistance, the Second Vatican Council (1962–1965), the U.S. Civil Rights movement, Pentecostalism’s rise, and the explosive growth of Chinese house churches and Korean congregations shifted the center of Christianity permanently southward.',
    narrativeBlocks: [
      {
        heading: 'Conscience Under Totalitarianism and Civil Rights',
        body: 'Two world wars shattered illusions of European “Christian civilization.” In Nazi Germany, while many compromised, the Confessing Church and pastor-theologian Dietrich Bonhoeffer resisted Hitler’s ideology—paying with Bonhoeffer’s execution in 1945. Across the Soviet Union, Eastern Europe, and Mao-era China, millions of Orthodox, Catholic, and Protestant believers endured prison and closed churches, yet faith survived quietly in families and underground house churches. In the United States, Baptist pastor Martin Luther King Jr. drew directly on Black church scripture and prayer to lead the nonviolent Civil Rights movement.',
      },
      {
        heading: 'Vatican II, Pentecostalism, and the Rise of the Global South',
        body: 'Two sweeping renewals reshaped modern worship. First, the 1906 Azusa Street Revival in Los Angeles—led by Black preacher William Seymour—catalyzed global Pentecostalism, now numbering hundreds of millions across Latin America, Africa, and Asia. Second, Pope John XXIII’s Second Vatican Council (1962–1965) authorized Catholic Mass in local languages, affirmed religious freedom, and opened ecumenical dialogue with Orthodox, Protestant, and Jewish neighbors. By 1989, the majority of the world’s Christians lived outside Europe and North America for the first time in a millennium.',
      },
    ],
    pullQuote: {
      text: 'Silence in the face of evil is itself evil; not to speak is to speak.',
      context: 'Moral conviction associated with the Confessing Church resistance in Nazi Germany',
      attribution: 'Confessing Church Witness',
    },
    keyQuestions: [
      {
        question: 'What were the most visible changes enacted by the Second Vatican Council (1962–1965)?',
        answer:
          'Vatican II shifted Catholic worship from Latin into everyday vernacular languages, encouraged lay Bible reading, rejected antisemitism in *Nostra Aetate*, affirmed religious liberty, and embraced dialogue with other Christian communions.',
      },
      {
        question: 'How did Chinese Christianity survive the expulsion of foreign missionaries after 1949?',
        answer:
          'Though churches were closed during the Cultural Revolution (1966–1976), Chinese Christians met secretly in homes and rural villages—emerging after 1979 as one of the fastest-growing Christian populations on earth.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Twentieth-Century Trials and Global Shift (1900–1989)',
    diagramSubtitle:
      'Inspect four turning points that tested Christian conscience and moved the church’s gravity toward the Global South.',
    diagramNodes: [
      {
        id: 'ch15-azusa',
        label: 'Azusa Street & Pentecostalism',
        sublabel: 'Global Spirit-led movement',
        yearLabel: '1906 onward',
        accent: 'ochre',
        explanation:
          'William Seymour’s interracial revival in Los Angeles sparked a decentralized movement emphasizing healing, worship music, and lay empowerment worldwide.',
        gombrichDetail:
          'Pentecostal and charismatic churches grew especially swiftly across Africa, Latin America, and South Korea.',
      },
      {
        id: 'ch15-confessing',
        label: 'Bonhoeffer & Totalitarianism',
        sublabel: 'Resistance under Nazi & Soviet rule',
        yearLabel: '1933–1989',
        accent: 'terracotta',
        explanation:
          'Under Nazi, Soviet, and Maoist repression, courageous witnesses like Bonhoeffer, Maximilian Kolbe, and unnamed house-church pastors kept moral conscience alive.',
        gombrichDetail:
          'In 1989, peaceful candlelit church prayer vigils in Leipzig helped topple the East German regime.',
      },
      {
        id: 'ch15-vatican2',
        label: 'Vatican II & Civil Rights',
        sublabel: 'Vernacular Mass & justice',
        yearLabel: '1955–1968',
        accent: 'slate',
        explanation:
          'While Vatican II renewed global Catholicism in local languages, Martin Luther King Jr. and Archbishop Desmond Tutu later mobilized Christian conscience against racial segregation.',
        gombrichDetail:
          'Vatican II also opened historic reconciliation between Rome and Eastern Orthodoxy.',
      },
      {
        id: 'ch15-eastasia',
        label: 'Chinese & Korean Growth',
        sublabel: 'House churches & postwar revival',
        yearLabel: '1949–1989',
        accent: 'forest',
        explanation:
          'Chinese house churches endured persecution to multiply dramatically after 1979, while South Korean churches expanded into vibrant civic, educational, and missionary centers.',
        gombrichDetail:
          'Explore this remarkable parallel in Stop 10 of the Church in East Asia thread.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Tested by twentieth-century dictatorships, Christianity emerged smaller in Western Europe yet far larger and more diverse globally.',
      nodes: [],
    },
    connectedThreads: [
      'ch-church-state',
      'ch-reform-split',
      'east-asia-church',
    ],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 16,
        label: 'Meanwhile in China: Mao and the People’s Republic (Ch. 16)',
        description:
          'See how PRC religious policies and the Cultural Revolution shaped China’s independent house churches.',
      },
      {
        moduleId: 'korea',
        chapterNumber: 14,
        label: 'Meanwhile in Korea: Miracle on the Han & Democratisation (Ch. 14)',
        description:
          'See how South Korea’s rapid modernization and June 1987 democratic movement intersected with Korean churches.',
      },
    ],
  },
  {
    number: 16,
    title: 'The Church Today: Global Christianity',
    dateLabel: '1989 – present',
    startYear: 1989,
    endYear: 2025,
    era: 'ch-modern-global',
    primaryRegion: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'philosophy-ideas'],
    summary:
      'In the twenty-first century, Christianity has returned to its multi-continental beginnings: over two-thirds of the world’s roughly 2.4 billion Christians now live in Africa, Latin America, and Asia. South Korea has become one of the world’s largest missionary-sending nations, African and Latin American voices shape global theology, and diaspora congregations link every hemisphere.',
    narrativeBlocks: [
      {
        heading: 'A Demographic Sea Change Toward Africa, Asia, and Latin America',
        body: 'At the start of the twentieth century, more than eighty percent of Christians lived in Europe and North America. Today, Sub-Saharan Africa has overtaken Europe as the continent with the largest Christian population, Latin America hosts vibrant Catholic and Pentecostal communities, and Asia—led by the Philippines, China, India, and South Korea—accounts for hundreds of millions of believers. Even the Catholic papacy reflected this global shift with the 2013 election of Pope Francis from Argentina.',
      },
      {
        heading: 'Reverse Mission, Digital Translation, and Shared Challenges',
        body: 'Mission no longer flows from West to East; today “from everywhere to everywhere” describes reality. Nigerian, Brazilian, Filipino, and Korean pastors plant congregations in London, Seoul, and New York, while Bible translators use digital tools to complete scriptures in thousands of minority languages. At the same time, global churches confront urgent twenty-first-century questions: secularization in the West, religious freedom pressures in parts of Asia and the Middle East, ecological stewardship, and caring for displaced migrants.',
      },
    ],
    pullQuote: {
      text: 'The typical twenty-first-century Christian is no longer a European gentleman, but a young woman praying in Lagos, São Paulo, Manila, or Seoul.',
      context: 'Demographic observation widely noted by historians of World Christianity',
      attribution: 'World Christianity Synthesis',
    },
    keyQuestions: [
      {
        question: 'How does twenty-first-century Christianity resemble the first-century church?',
        answer:
          'Like the earliest centuries—when Christianity spanned Syria, Egypt, Ethiopia, Persia, and the Mediterranean—today’s church has no single cultural capital and thrives in hundreds of languages across the Global South.',
      },
      {
        question: 'Why has South Korea played an outsized role in contemporary global Christianity?',
        answer:
          'Combining deep local roots since 1784 and 1884, strong lay prayer traditions, and global economic links, Korean churches became one of the world’s largest senders of cross-cultural educators, medical workers, and pastors.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Map of Twenty-First-Century Global Christianity',
    diagramSubtitle:
      'Inspect the four global hubs shaping Christian life, translation, and dialogue since 1989.',
    diagramNodes: [
      {
        id: 'ch16-africa',
        label: 'Sub-Saharan Africa',
        sublabel: 'Fastest-growing Christian hub',
        yearLabel: '1989–Present',
        accent: 'forest',
        explanation:
          'Home to over 700 million Christians across Catholic, Anglican, Orthodox (Ethiopia), Protestant, and African Initiated churches.',
        gombrichDetail:
          'African theologians and choirs are reshaping global Christian liturgy and scholarship.',
      },
      {
        id: 'ch16-asia',
        label: 'East & South Asia',
        sublabel: 'Korea, China, Philippines, India',
        yearLabel: '1989–Present',
        accent: 'terracotta',
        explanation:
          'From Manila’s historic cathedrals and Seoul’s urban congregations to China’s house and registered churches, Asian Christianity is diverse and deeply resilient.',
        gombrichDetail:
          'East Asia’s two-century Korean story and fourteen-century Chinese story anchor our cross-module thread.',
      },
      {
        id: 'ch16-latam',
        label: 'Latin America',
        sublabel: 'Catholic renewal & Pentecostals',
        yearLabel: '1989–Present',
        accent: 'ochre',
        explanation:
          'Vibrant Catholic parishes and fast-growing evangelical/Pentecostal churches make Latin America a dynamic center of social concern and worship.',
        gombrichDetail:
          'Election of Argentine Pope Francis in 2013 marked the first pope from the Americas.',
      },
      {
        id: 'ch16-diaspora',
        label: 'Diaspora & Translation',
        sublabel: '“From everywhere to everywhere”',
        yearLabel: '21st Century',
        accent: 'slate',
        explanation:
          'Migrant congregations rejuvenate churches in Europe and North America while digital translation brings scripture to over 3,600 languages.',
        gombrichDetail:
          'Christianity’s enduring strength remains its ability to speak natively in every culture without losing its historic core.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'Two thousand years after Pentecost, Christianity is once again a polycentric, multilingual global family.',
      nodes: [],
    },
    connectedThreads: ['ch-translation-mission', 'east-asia-church'],
    crossModuleLinks: [
      {
        moduleId: 'china',
        chapterNumber: 18,
        label: 'Meanwhile in China: China after 1989 to the Present (Ch. 18)',
        description:
          'See the contemporary social landscape in which registered and house churches live in China today.',
      },
    ],
  },
];
