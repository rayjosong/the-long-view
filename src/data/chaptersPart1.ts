import type { ChapterData } from '../types/history.ts';

export const CHAPTERS_PART_1: ChapterData[] = [
  {
    number: 1,
    title: 'Once Upon a Time',
    dateLabel: 'Deep Time – Prehistory',
    startYear: -4500000000,
    endYear: -500000,
    era: 'cosmic-prehistory',
    primaryRegion: 'cosmic',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    summary:
      'Gombrich opens with the oldest story of all: looking down into the bottomless well of the past, where memory acts like a burning scrap of paper lighting the darkness as it falls.',
    narrativeBlocks: [
      {
        heading: 'The Two Mirrors & The Bottomless Well',
        body: 'Ask what came before your earliest memory, and before your parents, and before their parents—like standing between two mirrors, the reflections stretch endlessly back into a dark, bottomless well. History asks two relentless questions: "When did that happen?" and "How exactly did that happen?"',
      },
      {
        heading: 'Archives & A Burning Scrap of Paper',
        body: 'Memory flickers like a lighted piece of paper dropped into a deep well: it illuminates the walls near us, then fades to a tiny spark before vanishing. To remember further back, historians inspect old letters, objects, and archives—even a centuries-old note reading "Dear Mummy, Yesterday we ate some lovely truffles, love from William."',
      },
      {
        heading: 'Deep Time Before Humanity',
        body: 'Long before people existed, giant reptiles like the Diplodocus in the Vienna Natural History Museum walked the earth; earlier still came tiny sea creatures, and before them swirling clouds of glowing gas and dust. One thousand million seconds alone equals roughly thirty-two years—giving a faint sense of how vast deep time truly is.',
      },
    ],
    pullQuote: {
      text: 'All stories begin with "Once upon a time". And that’s just what this story is all about: what happened, once upon a time.',
      context: 'Chapter 1 — Opening the story of human memory and deep time',
    },
    keyQuestions: [
      {
        question: 'How does Gombrich picture human memory reaching into the past?',
        answer:
          'Like dropping a lit scrap of paper into a bottomless well: it brightly illuminates what is near the top, flickers further down, and disappears into darkness unless written records and archives preserve it.',
      },
      {
        question: 'What are the two questions every true history must answer?',
        answer:
          '"Stop! When did that happen?" and "And how exactly did that happen?" Without a time and a real place, a tale remains a fairy story rather than history.',
      },
    ],
    diagramKind: 'ch1-deep-time',
    diagramTitle: 'The Bottomless Well of Memory & Deep Time',
    diagramSubtitle:
      'Click each layer of the well to trace Gombrich’s scale from personal memory back to swirling cosmic dust.',
    diagramNodes: [
      {
        id: 'surface-memory',
        label: 'Living Memory & Letters',
        sublabel: '0 – 100 Years',
        yearLabel: 'Today',
        explanation:
          'At the bright rim of the well sit our own memories and those of parents and grandparents—brightly lit like a flame just dropped from our fingers.',
        gombrichDetail:
          'Gombrich invites us to imagine standing between two facing mirrors, where each reflection recedes further back in time.',
        accent: 'ochre',
      },
      {
        id: 'archives-truffles',
        label: 'Archives & Old Notes',
        sublabel: 'Centuries Ago',
        yearLabel: 'Written History',
        explanation:
          'Where living memory fades, written scraps preserved in archives keep the spark alive—from royal chronicles down to small everyday notes.',
        gombrichDetail:
          'Even an old childhood letter ("Dear Mummy, Yesterday we ate some lovely truffles, love from William") becomes a direct clue to real lives in the past.',
        accent: 'terracotta',
      },
      {
        id: 'giant-lizards',
        label: 'Age of Giant Lizards',
        sublabel: 'Millions of Years Ago',
        yearLabel: 'Pre-Human Earth',
        explanation:
          'Far below human records, fossil skeletons prove that colossal reptiles once roamed forests and swamps where no human voice had yet spoken.',
        gombrichDetail:
          'Gombrich points to the towering Diplodocus skeleton displayed in Vienna’s Natural History Museum to make prehistoric scale tangible.',
        accent: 'forest',
      },
      {
        id: 'swirling-dust',
        label: 'Swirling Gas & Dust',
        sublabel: 'Billions of Years Ago',
        yearLabel: 'Cosmic Origins',
        explanation:
          'In the deepest darkness of the well, the Earth itself had not yet cooled from swirling clouds of star-dust and glowing gas.',
        gombrichDetail:
          'To grasp "a thousand million," Gombrich notes that 1,000,000,000 seconds is already about thirty-two years.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['writing-systems', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 2,
    title: 'The Greatest Inventors of All Time',
    dateLabel: 'Prehistory – c. 4000 BCE',
    startYear: -500000,
    endYear: -4000,
    era: 'cosmic-prehistory',
    primaryRegion: 'mediterranean-europe',
    themes: ['inventions-scripts', 'trade-migrations'],
    summary:
      'Before kings or cities existed, prehistoric people achieved the boldest breakthroughs in human history: taming fire, shaping stone tools, inventing speech, painting mammoths, farming grain, and forging bronze.',
    narrativeBlocks: [
      {
        heading: 'Stone Age Minds & Gombrich’s Apology',
        body: 'Fossils such as the Heidelberg jaw and the Neanderthal skull reveal early humans living through the bitter Ice Age. Gombrich explicitly apologizes to the cavemen for ever thinking them dull: their brains were no smaller than ours, and without a single tool already made, they invented the foundations of civilization.',
      },
      {
        heading: 'Fire, Language, and Hunting Magic',
        body: 'Rubbing two dry sticks together to summon fire kept Ice Age families warm and drove back beasts. Naming things created language, allowing people to share knowledge, while vivid cave paintings of woolly mammoths and bison served as hunting magic deep underground.',
      },
      {
        heading: 'Grain, Pile Dwellings, and the Bronze Leap',
        body: 'When the ice melted, people planted wild grains, ground flour for bread, baked clay pots, and built timber pile dwellings above lakes for safety. Around 4000 BCE, someone heated green copper-bearing stones in a fire, then discovered that mixing melted copper with rare tin produced hard, shining bronze.',
      },
    ],
    pullQuote: {
      text: 'The greatest inventors of all time were those prehistoric people whose names we shall never know.',
      context: 'Chapter 2 — Honoring the nameless innovators of the Stone and Bronze Ages',
    },
    keyQuestions: [
      {
        question: 'Why does Gombrich call Stone Age cave dwellers greater inventors than modern engineers?',
        answer:
          'Modern inventors build upon thousands of existing tools and books, whereas prehistoric humans had to conceive tools, fire-making, language, cooking, and metalworking from nothing at all.',
      },
      {
        question: 'How did the Bronze Age begin around 4000 BCE?',
        answer:
          'People first melted green rocks in fires to extract soft copper, then learned to smelt copper together with rare tin, creating bronze—hard enough for durable blades, axes, and helmets.',
      },
    ],
    diagramKind: 'ch2-stone-to-bronze',
    diagramTitle: 'From Chipped Flint to Smelted Bronze',
    diagramSubtitle:
      'Inspect each breakthrough in prehistoric technology to see how one material unlocked the next.',
    diagramNodes: [
      {
        id: 'stone-tools',
        label: 'Chipped Stone & Hand-Axe',
        sublabel: 'Old Stone Age',
        yearLabel: 'Ice Age',
        explanation:
          'Striking hard flint stones at sharp angles turned ordinary pebbles into scrapers, spearheads, and hand-axes for survival during the Ice Age.',
        gombrichDetail:
          'Because stone survives when wood and hide decay, archaeologists named this vast span the Stone Age.',
        accent: 'ink',
      },
      {
        id: 'fire-speech',
        label: 'Fire, Speech & Cave Art',
        sublabel: 'Warmth & Magic',
        yearLabel: 'Ice Age Caves',
        explanation:
          'Friction-lit fire cooked food and lit dark caverns where hunters painted woolly mammoths and reindeer as hunting magic while naming the world through speech.',
        gombrichDetail:
          'Gombrich pauses to apologize to Neanderthals and cavemen: their minds were fully capable of invention and art.',
        accent: 'terracotta',
      },
      {
        id: 'grain-villages',
        label: 'Grain, Pottery & Pile Dwellings',
        sublabel: 'New Stone Age',
        yearLabel: 'After the Ice',
        explanation:
          'Polished stone tools, farmed grain, baked bread, clay vessels, and lake pile-dwellings ended constant wandering and anchored settled communities.',
        gombrichDetail:
          'Houses built on wooden stilts over lakes could be reached by narrow gangways, shielding families from wild beasts and raiders.',
        accent: 'forest',
      },
      {
        id: 'copper-tin-bronze',
        label: 'Copper + Tin = Bronze',
        sublabel: 'Metallurgy',
        yearLabel: 'c. 4000 BCE',
        explanation:
          'Melting green copper ore in hot embers yielded malleable metal; alloying it with scarce tin created tough, castable bronze tools and weapons.',
        gombrichDetail:
          'Once metal could be poured into moulds and resharpened, stone implements rapidly gave way to the Bronze Age.',
        accent: 'ochre',
      },
    ],
    connectedThreads: ['writing-systems', 'roads-walls'],
    featuredInDepth: true,
  },
  {
    number: 3,
    title: 'The Land by the Nile',
    dateLabel: '3100 – c. 1370 BCE',
    startYear: -3100,
    endYear: -1370,
    era: 'ancient-rivers',
    primaryRegion: 'egypt-near-east',
    themes: ['empires-conquests', 'inventions-scripts', 'religion-belief'],
    summary:
      'With King Menes in 3100 BCE, recorded history begins with an exact when and where. For nearly three thousand years, Egypt flourished along the flooding Nile, raising stone pyramids and writing in picture-sound hieroglyphs.',
    narrativeBlocks: [
      {
        heading: 'Here History Begins: 3100 BCE',
        body: 'Every summer the Nile overflowed its banks, leaving rich black mud across the desert valley. Egyptians sang hymns to the river and obeyed a single god-king, the Pharaoh—starting with King Menes in 3100 BCE. Around 2500 BCE, King Cheops mobilized 100,000 workers over thirty years to raise the Great Pyramid.',
      },
      {
        heading: 'Gods, Mummies, and Strict Rules of Art',
        body: 'Egyptians revered Osiris, Isis, Amon, Anubis, and sacred cats, preserving bodies as mummies so the soul could endure forever. Tomb painters followed unbreakable conventions—profile heads with front-facing eyes—so every part of the person remained complete for eternity.',
      },
      {
        heading: 'Hieroglyphs, Papyrus, and Akhenaton’s Break',
        body: 'Scribes wrote sacred picture-puzzles (hieroglyphs) on reed papyrus scrolls, decoded millennia later through the Rosetta Stone. Egypt lasted nearly 3,000 years—yet faced moments of upheaval, including a rebellion around 2100 BCE ("the land is turning like a potter’s wheel") and Pharaoh Akhenaton’s brief revolution around 1370 BCE worshiping one Sun God and natural art.',
      },
    ],
    pullQuote: {
      text: 'Here History begins. With a when and a where. In 3100 BC—that is, over five thousand years ago—there was a king in Egypt called Menes.',
      context: 'Chapter 3 — Marking the threshold between prehistory and recorded history',
    },
    keyQuestions: [
      {
        question: 'How did Egyptian hieroglyphs work like a picture-puzzle?',
        answer:
          'Scribes combined sound signs with meaning signs: to spell Osiris, they drew a throne ("oos") plus an eye ("iri") plus a small flag showing the name belonged to a god.',
      },
      {
        question: 'Why did Egypt endure for nearly 3,000 years with so little outward change?',
        answer:
          'Deserts guarded the narrow river valley, the Nile renewed crops every year, and priests and pharaohs prized strict preservation of ancient customs—apart from rare shakes like Akhenaton’s reign.',
      },
    ],
    diagramKind: 'ch3-egypt-span-hieroglyphs',
    diagramTitle: 'Egypt’s 3,000-Year Span & The Osiris Hieroglyph Puzzle',
    diagramSubtitle:
      'Compare Egypt’s staggering longevity against later empires, and inspect how Gombrich decodes the name "Osiris" in hieroglyphs.',
    diagramNodes: [
      {
        id: 'menes-3100',
        label: 'King Menes & The Nile',
        sublabel: 'History Begins',
        yearLabel: '3100 BCE',
        explanation:
          'Unifying the Nile valley in 3100 BCE gave history its first anchored date and place. The river’s annual flood fed cities and bound subjects to Pharaoh.',
        gombrichDetail:
          'Egyptians praised the river in hymns as the giver of life who turned burning desert sand into dark fertile soil.',
        accent: 'terracotta',
      },
      {
        id: 'cheops-pyramid',
        label: 'Great Pyramid of Cheops',
        sublabel: '100,000 Workers · 30 Years',
        yearLabel: 'c. 2500 BCE',
        explanation:
          'Built without cranes or iron machines, millions of stone blocks were dragged up ramps to house Pharaoh’s mummy for eternity.',
        gombrichDetail:
          'Gombrich notes that a hundred thousand laborers worked in shifts for thirty years to raise this single royal mountain of stone.',
        accent: 'ochre',
      },
      {
        id: 'rebus-osiris',
        label: 'Hieroglyph Rebus: Osiris',
        sublabel: 'Throne + Eye + God Flag',
        yearLabel: 'Papyrus Scrolls',
        explanation:
          'Hieroglyphs blended phonetic puns with determinative signs: Throne ("Oos") + Eye ("iri") + Flag (God) = Osiris, cracked centuries later via the Rosetta Stone.',
        gombrichDetail:
          'An ancient papyrus reminds scribes: "Wise words are rarer than emeralds, yet they come from the mouths of poor slave girls who turn the millstones."',
        accent: 'slate',
      },
      {
        id: 'akhenaton-1370',
        label: 'Akhenaton’s Sun Revolution',
        sublabel: 'One God & Natural Art',
        yearLabel: 'c. 1370 BCE',
        explanation:
          'Pharaoh Akhenaton rejected the old animal-headed gods to worship the single radiant Sun disc and let artists depict him naturally with his family—until priests restored the old ways after his death.',
        gombrichDetail:
          'Even after earlier turmoil around 2100 BCE ("the land is turning like a potter’s wheel"), Egypt’s tradition snapped right back after Akhenaton.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['writing-systems', 'religion-reform', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 4,
    title: 'Sunday, Monday ...',
    dateLabel: 'c. 3100 – 600 BCE',
    startYear: -3100,
    endYear: -600,
    era: 'ancient-rivers',
    primaryRegion: 'egypt-near-east',
    themes: ['inventions-scripts', 'empires-conquests', 'religion-belief'],
    summary:
      'Between the Tigris and Euphrates rivers lay Mesopotamia, where Sumerians, Babylonians, and Assyrians pressed wedge-shaped cuneiform into wet clay, carved Hammurabi’s laws, watched seven moving heavenly bodies, and gave us the seven-day week.',
    narrativeBlocks: [
      {
        heading: 'Mesopotamia: Clay Mounds Between Two Rivers',
        body: 'Unlike Egypt’s limestone cliffs, Mesopotamia ("between the rivers" Tigris and Euphrates) lacked stone, so cities like Ur, Babylon, and Nineveh rose from sun-baked bricks. Excavating the Royal Tombs of Ur revealed golden headdresses, bull-headed harps, and inlaid board games dating back to c. 3100 BCE.',
      },
      {
        heading: 'Cuneiform Tablets & Hammurabi’s Law',
        body: 'Scribes pressed wedge-shaped reeds into damp clay tablets—cuneiform—recording everything from business receipts to the epic of Gilgamesh. Around 1700 BCE, King Hammurabi of Babylon carved the world’s earliest surviving comprehensive legal code onto stone.',
      },
      {
        heading: 'Ziggurats, Seven Planets, and Our Week',
        body: 'From stepped brick temple-towers (ziggurats), Babylonian star-gazers tracked the Sun, the Moon, and five wandering stars (planets)—seven celestial rulers in total. They dedicated one day to each, creating the seven-day week we still speak every Sunday and Monday. Later kings such as Nebuchadnezzar (c. 600 BCE) paired fierce conquests with grand irrigation canals.',
      },
    ],
    pullQuote: {
      text: 'And so, whenever you say "Sunday" or "Monday", you are really speaking of the Babylonians’ Sun and Moon, from thousands of years ago.',
      context: 'Chapter 4 — Tracing our modern seven-day week to Mesopotamian star-gazers',
    },
    keyQuestions: [
      {
        question: 'Why does every week have seven days instead of five or ten?',
        answer:
          'Babylonian astrologers spotted five bright planets wandering against the fixed stars, plus the Sun and Moon—seven heavenly bodies in all, each given a sacred day of the week.',
      },
      {
        question: 'How did Mesopotamian cities differ physically from Egyptian monuments?',
        answer:
          'Egypt built in enduring stone along the Nile; Mesopotamia built in sun-baked clay brick between the Tigris and Euphrates, leaving vast weathered mounds (tells) and baked clay cuneiform libraries.',
      },
    ],
    diagramKind: 'ch4-mesopotamia-week',
    diagramTitle: 'The Babylonian Seven-Day Planetary Wheel',
    diagramSubtitle:
      'Click the Sun, Moon, wandering planets, or the central Ziggurat to see how Mesopotamian sky-watching shaped our calendar and laws.',
    diagramNodes: [
      {
        id: 'ziggurat-center',
        label: 'Ziggurat & Clay Tablets',
        sublabel: 'Ur · Babylon · Nineveh',
        yearLabel: 'c. 3100 BCE',
        explanation:
          'Stepped brick towers reached toward the desert sky for star-gazing priests, while wedge-shaped cuneiform tablets below recorded trade, Gilgamesh, and royal decrees.',
        gombrichDetail:
          'In the Royal Tombs of Ur, archaeologists uncovered gold headdresses, bull-head harps, and an ancient game resembling chess.',
        accent: 'terracotta',
      },
      {
        id: 'sun-moon',
        label: 'Sun & Moon (Sun · Mon)',
        sublabel: '2 Great Luminaries',
        yearLabel: 'Days 1 & 2',
        explanation:
          'The radiant Sun ruled Sunday and the waxing Moon ruled Monday—the two brightest cycles governing harvests, tides, and temple festivals.',
        gombrichDetail:
          'Babylonians believed the heavens were a readable script foretelling earthly fates—the birth of astrology.',
        accent: 'ochre',
      },
      {
        id: 'five-planets',
        label: '5 Wandering Stars',
        sublabel: 'Mars · Mercury · Jupiter · Venus · Saturn',
        yearLabel: 'Days 3 – 7',
        explanation:
          'Five bright points of light moved independently across the constellations: Mars, Mercury, Jupiter, Venus (Ishtar/Astarte), and Saturn—completing the seven-day week.',
        gombrichDetail:
          'Germanic and English tribes later swapped in their own gods (Tyr, Woden, Thor, Frigg) onto those exact Babylonian planetary slots.',
        accent: 'slate',
      },
      {
        id: 'hammurabi-neb',
        label: 'Hammurabi & Nebuchadnezzar',
        sublabel: 'Law Code & Canals',
        yearLabel: '1700 – 600 BCE',
        explanation:
          'Hammurabi codified strict, uniform laws in Babylon around 1700 BCE; centuries later, Nebuchadnezzar (c. 600 BCE) rebuilt Babylon’s splendor and engineered vital irrigation canals.',
        gombrichDetail:
          'Hammurabi’s code sought to prevent the strong from crushing the weak, though its punishments were unforgiving.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['writing-systems', 'laws-governance', 'religion-reform'],
    featuredInDepth: true,
  },
  {
    number: 5,
    title: 'The One and Only God',
    dateLabel: 'c. 1700 – 538 BCE',
    startYear: -1700,
    endYear: -538,
    era: 'ancient-rivers',
    primaryRegion: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests'],
    summary:
      'Wedged between mighty Egypt and Mesopotamia lay the small hill country of Palestine, where the Hebrews introduced a revolutionary idea: not many competing gods of nature, but one invisible, moral God of all humanity.',
    narrativeBlocks: [
      {
        heading: 'From Ur to Egypt and the Exodus',
        body: 'The story begins with Abraham leaving Ur in Mesopotamia around 1700 BCE—a world that remembered the towering ziggurat of Babylon (Tower of Babel) and a great flood etched on clay tablets. Later, after famine drew the tribes into Egypt, Moses led them out to freedom around 1250 BCE.',
      },
      {
        heading: 'Kings, Solomon’s Empty Sanctuary, and Division',
        body: 'Soon after 1000 BCE, Kings Saul, David, and Solomon forged a kingdom centered on Jerusalem. Inside Solomon’s Temple stood a startling inner chamber—the Holy of Holies—containing no statue at all, only the stone tablets of the Ten Commandments.',
      },
      {
        heading: 'Assyria, Babylon, Prophets, and Return',
        body: 'Caught between rival empires, the kingdom split into Israel and Judah. Assyria destroyed Israel in 722 BCE, and Nebuchadnezzar razed Jerusalem in 586 BCE, carrying the people into Babylonian Captivity. Prophets preached hope in a coming Messiah; when Persian King Cyrus conquered Babylon in 538 BCE and let them return, they wrote down the sacred books of the Old Testament.',
      },
    ],
    pullQuote: {
      text: 'The most important thing about the Jews was not that they had a great empire—they never did—but that they believed in one single, invisible God.',
      context: 'Chapter 5 — Explaining why a small people reshaped human belief',
    },
    keyQuestions: [
      {
        question: 'Why was the innermost chamber of Solomon’s Temple completely empty of statues?',
        answer:
          'Unlike Egypt or Babylon, the Hebrews refused to carve images of their God; the Holy of Holies held only the ark with the Ten Commandments, emphasizing moral duty over idols.',
      },
      {
        question: 'How did captivity in Babylon paradoxically preserve Jewish identity?',
        answer:
          'Stripped of their land and temple in 586 BCE, exiles listened to prophets and gathered their history, songs, and laws into the written scriptures of the Old Testament before returning under Cyrus in 538 BCE.',
      },
    ],
    diagramKind: 'ch5-palestine-crossroads',
    diagramTitle: 'Palestine at the Crossroads of Empires',
    diagramSubtitle:
      'Trace how a small hill land between Egypt and Mesopotamia carried monotheism across exile and return.',
    diagramNodes: [
      {
        id: 'abraham-ur',
        label: 'Abraham Leaves Ur',
        sublabel: 'Mesopotamian Roots',
        yearLabel: 'c. 1700 BCE',
        explanation:
          'Shepherd clans migrated west from Mesopotamia—where ziggurats inspired memories of the Tower of Babel and clay tablets told of a great Flood.',
        gombrichDetail:
          'Gombrich notes how archaeologists found Mesopotamian flood legends echoing the biblical story of Noah.',
        accent: 'ochre',
      },
      {
        id: 'moses-exodus',
        label: 'Exodus Under Moses',
        sublabel: 'Out of Egypt',
        yearLabel: 'c. 1250 BCE',
        explanation:
          'After centuries in Egypt, Moses led the enslaved Hebrews through the desert toward Palestine, binding them to the moral code of the Ten Commandments.',
        gombrichDetail:
          'Instead of worshiping pharaohs or animal gods, the tribes pledged loyalty to one unseen Creator.',
        accent: 'terracotta',
      },
      {
        id: 'solomon-temple',
        label: 'David & Solomon’s Temple',
        sublabel: 'Empty Holy of Holies',
        yearLabel: 'c. 1000 BCE',
        explanation:
          'Under Saul, David, and Solomon, Jerusalem became a capital whose Temple housed no idol—only the tablets of law—before splitting into Israel and Judah.',
        gombrichDetail:
          'Caught geographically between Egypt and Assyria/Babylon, the divided kingdoms could not match their giant neighbors in military force.',
        accent: 'forest',
      },
      {
        id: 'exile-return',
        label: 'Babylonian Exile & Cyrus',
        sublabel: '586 BCE → 538 BCE',
        yearLabel: '586–538 BCE',
        explanation:
          'Assyria crushed Israel (722 BCE) and Nebuchadnezzar destroyed Jerusalem (586 BCE). After Cyrus of Persia freed the exiles in 538 BCE, they returned and preserved the Old Testament.',
        gombrichDetail:
          'During dark years of exile, prophets promised that justice and faith would outlast every conquering empire.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['religion-reform', 'laws-governance', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 6,
    title: 'I C-A-N R-E-A-D',
    dateLabel: 'c. 1000 BCE',
    startYear: -1100,
    endYear: -900,
    era: 'ancient-rivers',
    primaryRegion: 'egypt-near-east',
    themes: ['inventions-scripts', 'trade-migrations'],
    summary:
      'The seafaring Phoenicians of Tyre and Sidon prized trade over giant monuments—and to keep their accounts fast and clear, they invented the revolutionary 26-sign alphabet that lets you read this very sentence.',
    narrativeBlocks: [
      {
        heading: 'Purple Dye & Sea Traders of Tyre and Sidon',
        body: 'North of Palestine along the coast lived the Phoenicians, daring sailors who traded cedarwood, glass, and prized purple cloth dyed from sea-snails. They planted trading posts across North Africa (including Carthage), southern Italy, and Spain.',
      },
      {
        heading: 'Why Merchants Needed a Faster Script',
        body: 'Egyptian hieroglyphs and Babylonian cuneiform required memorizing hundreds or thousands of intricate pictures and syllable signs—fine for full-time temple scribes, far too slow for busy ship captains tallying cargo.',
      },
      {
        heading: 'Twenty-Six Signs for Every Word on Earth',
        body: 'Around 1000 BCE, the Phoenicians broke spoken language down into just twenty-six pure consonant sounds, assigning one simple stroke-sign to each. Greeks and Romans later added vowels, yet our modern letter "B" still looks remarkably close to the Phoenician sign drawn three thousand years ago.',
      },
    ],
    pullQuote: {
      text: 'Just think what it means to be able to write down any word in the world with only twenty-six little signs!',
      context: 'Chapter 6 — Celebrating the Phoenician alphabet breakthrough',
    },
    keyQuestions: [
      {
        question: 'Why did Phoenician merchants invent an alphabet while Egypt and Babylon did not?',
        answer:
          'Phoenicians had no leisure to train elite scribes for years in thousands of picture-signs; sea traders needed a quick, practical script anyone could master in weeks.',
      },
      {
        question: 'How did the Phoenician alphabet spread across Europe?',
        answer:
          'As Phoenician ships traded around the Mediterranean, the Greeks adopted their signs, added vowels, and passed the alphabet onward to Rome and eventually to us.',
      },
    ],
    diagramKind: 'ch6-phoenician-alphabet',
    diagramTitle: 'Script Compression: Thousands of Signs → 26 Letters',
    diagramSubtitle:
      'Compare Egyptian hieroglyphs and Mesopotamian cuneiform against the Phoenician alphabet, and trace how the letter "B" survived 3,000 years.',
    diagramNodes: [
      {
        id: 'hieroglyph-load',
        label: 'Egyptian Hieroglyphs',
        sublabel: '700+ Picture & Sound Signs',
        yearLabel: 'c. 3100 BCE',
        explanation:
          'Beautiful, sacred, and intricate—Egyptian script blended pictorial meaning with phonetic riddles, requiring years of specialized scribal schooling.',
        gombrichDetail:
          'Priests and scribes held high status precisely because mastering hundreds of carvings and reed strokes took a lifetime.',
        accent: 'terracotta',
      },
      {
        id: 'cuneiform-load',
        label: 'Mesopotamian Cuneiform',
        sublabel: '600+ Wedge Syllables',
        yearLabel: 'c. 3100 BCE',
        explanation:
          'Pressed into wet clay with a reed stylus, each cluster of wedges stood for a whole word or syllable—still demanding hundreds of distinct combinations.',
        gombrichDetail:
          'Great for temple storehouses and royal law codes, yet cumbersome for roving sea merchants.',
        accent: 'ochre',
      },
      {
        id: 'phoenician-26',
        label: 'Phoenician Alphabet',
        sublabel: '26 Pure Sound Signs',
        yearLabel: 'c. 1000 BCE',
        explanation:
          'Instead of drawing objects or whole syllables, Phoenicians isolated individual spoken sounds—compressing all human speech into 26 repeatable marks.',
        gombrichDetail:
          'Phoenician merchants from Tyre and Sidon carried these signs on ships to Africa, Spain, and Greece.',
        accent: 'forest',
      },
      {
        id: 'letter-b-lineage',
        label: 'The 3,000-Year Letter "B"',
        sublabel: 'Phoenician → Greek → Latin',
        yearLabel: '1000 BCE → Today',
        explanation:
          'Gombrich shows that our capital letter B descends directly from the Phoenician sign (Beth, meaning house), adapted by Greeks with added vowels and refined by Rome.',
        gombrichDetail:
          'Every time a child sounds out "I C-A-N R-E-A-D," they are using a three-thousand-year-old Phoenician sea-merchant’s invention.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['writing-systems', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 7,
    title: 'Heroes and Their Weapons',
    dateLabel: 'c. 1400 – 800 BCE',
    startYear: -1400,
    endYear: -800,
    era: 'ancient-rivers',
    primaryRegion: 'mediterranean-europe',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    summary:
      'Homer’s songs of Troy and Odysseus seemed like pure legend until Heinrich Schliemann dug up Mycenae and Troy—revealing lively Crete, migrating Dorians and Ionians, and a Greek people who relished change.',
    narrativeBlocks: [
      {
        heading: 'Homer’s Songs & Schliemann’s Spade',
        body: 'Shortly before 800 BCE, the poet Homer sang in sweeping hexameters of the ten-year siege of Troy and clever Odysseus’s voyage home. Centuries later, a determined merchant named Heinrich Schliemann trusted Homer’s words, excavated Troy and Mycenae, and even discovered an Egyptian king’s ring dating Mycenaean splendors to around 1400 BCE.',
      },
      {
        heading: 'Crete’s Labyrinth & Lively Wall Art',
        body: 'Even earlier, on the island of Crete, sea-kings built a sprawling maze-like palace—the origin of the Labyrinth legend. Unlike Egypt’s stiff, eternal figures, Cretan painters captured bounding bulls and leaping youths bursting with movement.',
      },
      {
        heading: 'Northern Invaders & A Restless Spirit',
        body: 'Around 1200 BCE, Greek-speaking tribes swept down from the north: Dorians settled the Peloponnese around Sparta, while Ionians settled Attica (Athens) and the coast of Asia Minor. Unlike ancient Egypt’s reverence for unchanging custom, these Greeks loved debate, travel, and novelty—eagerly adopting the Phoenician alphabet.',
      },
    ],
    pullQuote: {
      text: 'The Greeks were quite different from the Egyptians. They did not want everything to stay the same for thousands of years; they loved change and new ideas.',
      context: 'Chapter 7 — Contrasting Greek restlessness with Egyptian permanence',
    },
    keyQuestions: [
      {
        question: 'How did archaeologists date the buried ruins of Mycenae to c. 1400 BCE?',
        answer:
          'Among the golden treasures Schliemann uncovered lay a ring bearing the name of an Egyptian pharaoh whose reign was already precisely dated, linking Greek prehistory to Egypt’s timeline.',
      },
      {
        question: 'How did the tribal migrations of c. 1200 BCE shape classical Greece?',
        answer:
          'The stern Dorians moved into the Peloponnese (forming Sparta), while the seafaring Ionians settled Attica (Athens) and Asia Minor—setting up the famous rivalry of Greek history.',
      },
    ],
    diagramKind: 'ch7-crete-mycenae-migrations',
    diagramTitle: 'Aegean Awakening: Crete, Mycenae & Greek Migrations',
    diagramSubtitle:
      'Inspect how Cretan sea culture, Mycenaean fortress kings, and c. 1200 BCE northern migrations formed the Greek world.',
    diagramNodes: [
      {
        id: 'crete-labyrinth',
        label: 'Crete’s Labyrinth Palace',
        sublabel: 'Bull-Leaping & Sea Trade',
        yearLabel: 'Pre-1400 BCE',
        explanation:
          'A maze-like royal complex with vibrant frescoes of acrobats vaulting over charging bulls—showing a joyful, dynamic art completely unlike Egypt’s rigid poses.',
        gombrichDetail:
          'Later Greeks remembered this sprawling palace in myths of King Minos and the Minotaur’s Labyrinth.',
        accent: 'ochre',
      },
      {
        id: 'mycenae-troy',
        label: 'Mycenae & Troy',
        sublabel: 'Schliemann’s Excavations',
        yearLabel: 'c. 1400–1200 BCE',
        explanation:
          'Fortress-kings armed with bronze weapons sailed to besiege Troy. Schliemann’s digs proved Homer’s epics rested on real Bronze Age strongholds.',
        gombrichDetail:
          'An Egyptian royal ring unearthed in Mycenaean strata anchored the finds to roughly 1400 BCE.',
        accent: 'terracotta',
      },
      {
        id: 'dorians-ionians',
        label: 'Dorians & Ionians Arrive',
        sublabel: 'Northern Migrations',
        yearLabel: 'c. 1200 BCE',
        explanation:
          'Iron-bearing northern tribes reshaped Greece: Dorians claimed the Peloponnese and Sparta, while Ionians settled Attica (Athens) and the islands and coast of Asia Minor.',
        gombrichDetail:
          'These rival Greek branches spoke distinct dialects and developed radically different civic ideals.',
        accent: 'slate',
      },
      {
        id: 'homer-alphabet',
        label: 'Homer & Greek Alphabet',
        sublabel: 'Hexameters Written Down',
        yearLabel: 'c. 800 BCE',
        explanation:
          'Just before 800 BCE, Homer composed the Iliad and Odyssey; soon Greeks borrowed Phoenician letters, added vowels, and wrote down songs, laws, and philosophy.',
        gombrichDetail:
          'Gombrich emphasizes how Greeks cherished fresh inquiry rather than preserving one rigid mold.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['writing-systems', 'roads-walls'],
    featuredInDepth: true,
  },
  {
    number: 8,
    title: 'An Unequal Struggle',
    dateLabel: '550 – 479 BCE',
    startYear: -550,
    endYear: -479,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief'],
    summary:
      'The mighty Persian Empire—stretch­ing from India to Egypt—marched to crush tiny Greek city-states. Through courage, geography, and cunning, Athens and Sparta turned back Darius and Xerxes in a chain of legendary battles.',
    narrativeBlocks: [
      {
        heading: 'The Persian Colossus: Cyrus, Cambyses, Darius',
        body: 'Between 550 and 500 BCE, the Persians—worshipers of light battling darkness—forged the largest empire yet seen. Cyrus freed the Jews in Babylon (538 BCE), Cambyses conquered Egypt, and Darius knit provinces together with royal roads and royal spies called "the King’s eyes and ears."',
      },
      {
        heading: 'Ionian Spark & The Run from Marathon',
        body: 'When Ionian Greek cities in Asia Minor rebelled against Persia, Athens sent twenty ships to help. Enraged, Darius vowed revenge. His first fleet smashed off Mount Athos in 492 BCE; in 490 BCE, 10,000 Athenians under Miltiades charged 70,000 Persians at Marathon and won—inspiring the runner who raced to Athens to announce victory.',
      },
      {
        heading: 'Thermopylae, Salamis, and Plataea',
        body: 'Ten years later in 480 BCE, Darius’s son Xerxes lashed the stormy waves of the Hellespont and marched a vast host into Greece. At the narrow pass of Thermopylae, 300 Spartans and 700 allies held off the army—quipped "then we’ll fight in the shade!" when told Persian arrows would blot out the sun. Themistocles evacuated Athens, lured Xerxes’s clumsy fleet into the narrow strait of Salamis, and shattered Persian sea power before Greek forces sealed victory at Plataea (479 BCE).',
      },
    ],
    pullQuote: {
      text: '"Good!" answered the Spartans. "Then we’ll fight in the shade!"',
      context: 'Chapter 8 — At Thermopylae, told that Persian arrows would darken the sky',
    },
    keyQuestions: [
      {
        question: 'How did tiny Greek cities defeat an empire spanning from Egypt to India?',
        answer:
          'They fought as free citizens defending their own homes, used tight mountain passes (Thermopylae) and narrow sea straits (Salamis) to neutralize Persian numbers, and acted with bold strategy under Miltiades and Themistocles.',
      },
      {
        question: 'What sparked the Persian Wars in the first place?',
        answer:
          'Greek cities along the Ionian coast of Asia Minor revolted against Persian rule, and Athens sent ships to assist their kinsmen—prompting Darius to punish mainland Greece.',
      },
    ],
    diagramKind: 'ch8-persian-wars-chain',
    diagramTitle: 'Cause-and-Effect Chain of the Persian Wars (499–479 BCE)',
    diagramSubtitle:
      'Follow the causal dominoes from the Ionian Revolt to Plataea. Click any node to examine Gombrich’s battle details.',
    diagramNodes: [
      {
        id: 'ionian-revolt',
        label: '1. Ionian Revolt',
        sublabel: 'Athens Sends Aid',
        yearLabel: 'c. 499 BCE',
        explanation:
          'Ionian Greek cities in Asia Minor rose against Darius’s vast Persian Empire. Athens sent ships to aid them, infuriating the Great King, who ordered a servant to remind him daily: "Remember the Athenians."',
        gombrichDetail:
          'Darius ruled through royal post-roads and secret inspectors known as "the King’s eyes and ears."',
        accent: 'ochre',
      },
      {
        id: 'marathon-490',
        label: '2. Battle of Marathon',
        sublabel: '10,000 vs 70,000',
        yearLabel: '490 BCE',
        explanation:
          'After an earlier fleet wrecked off Mount Athos (492 BCE), Persia landed at Marathon. Under Miltiades, 10,000 Athenian citizens charged downhill and routed 70,000 Persians.',
        gombrichDetail:
          'A messenger ran the full distance back to Athens, cried "Victory!", and collapsed—giving us the Marathon race.',
        accent: 'terracotta',
      },
      {
        id: 'thermopylae-480',
        label: '3. Pass of Thermopylae',
        sublabel: '300 Spartans + 700 Allies',
        yearLabel: '480 BCE',
        explanation:
          'Xerxes bridged and whipped the Hellespont, marching south. King Leonidas’s 300 Spartans and 700 allies held the narrow coastal pass until betrayed by a hidden mountain trail.',
        gombrichDetail:
          'Warned that Persian arrows would blot out the sun, the Spartans laughed: "Then we’ll fight in the shade!"',
        accent: 'ink',
      },
      {
        id: 'salamis-480',
        label: '4. Strait of Salamis',
        sublabel: 'Themistocles’s Naval Trap',
        yearLabel: '480 BCE',
        explanation:
          'Themistocles evacuated Athens to islands and sent a clever false message tempting Xerxes’s giant ships into the narrow strait of Salamis, where agile Greek triremes rammed and sank them.',
        gombrichDetail:
          'Xerxes watched the disaster unfold from a golden throne set high on the shore.',
        accent: 'slate',
      },
      {
        id: 'plataea-479',
        label: '5. Victory at Plataea',
        sublabel: 'Greece Remains Free',
        yearLabel: '479 BCE',
        explanation:
          'The following year, united Greek armies defeated the remaining Persian land forces at Plataea, preserving Greek independence and opening the golden age of Athens.',
        gombrichDetail:
          'Had Persia won, Gombrich notes, the free civic life of Greece—and the Western culture born from it—would have vanished.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['roads-walls', 'laws-governance'],
    featuredInDepth: true,
  },
  {
    number: 9,
    title: 'Two Small Cities in One Small Land',
    dateLabel: '776 – 444 BCE',
    startYear: -776,
    endYear: -430,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    summary:
      'United by Olympia’s games (776 BCE) and the Delphic Oracle, the Greeks built two radically opposite cities: austere, militarized Sparta under Lycurgus’s code, and vibrant, democratic Athens flowering under Solon and Pericles.',
    narrativeBlocks: [
      {
        heading: 'What Bound All Greeks Together',
        body: 'Though Greece was split by mountains into independent city-states (*poleis*), Greeks paused their wars every four years starting in 776 BCE to compete at Olympia for a simple olive garland, and traveled to Delphi where the priestess Pythia spoke riddles above a volcanic fissure.',
      },
      {
        heading: 'Sparta: The Armed Camp of the Dorians',
        body: 'Because the Dorians who conquered Laconia around 1100 BCE were vastly outnumbered by their enslaved subjects, their lawgiver Lycurgus turned Sparta into a permanent barracks. Boys were toughened from age seven to endure cold, hunger, and silence ("laconic" speech) without complaint.',
      },
      {
        heading: 'Athens: Democracy, Marble, Philosophy & Theatre',
        body: 'Athens moved from Draco’s unforgiving laws to Solon’s balanced reforms (594 BCE), letting citizens vote in the assembly. After beating Persia, Pericles (444 BCE) guided a golden age: Phidias carved lifelike marble gods on the Acropolis, thinkers debated how to live wisely, and citizens filled the Theatre of Dionysus for tragedies and comedies.',
      },
    ],
    pullQuote: {
      text: 'The Spartans were brave, tough and obedient—yet they left no great poetry, no grand buildings, no sculpture. In Athens, people loved to ask questions and create.',
      context: 'Chapter 9 — Comparing the legacies of Sparta and Athens',
    },
    keyQuestions: [
      {
        question: 'Why did Sparta impose such harsh discipline on its own citizens?',
        answer:
          'Spartans ruled over a much larger population of conquered serfs; constant fear of revolt drove them to subordinate family life, art, and comfort to military readiness.',
      },
      {
        question: 'How did Athens govern itself after Solon’s reforms of 594 BCE?',
        answer:
          'Citizens gathered directly in the marketplace to debate policies, elect leaders, and vote on laws—inventing democracy (*demos* = people, *kratos* = power) inside the *polis*.',
      },
    ],
    diagramKind: 'ch9-sparta-vs-athens',
    diagramTitle: 'Comparative Split-Screen: Sparta vs. Athens',
    diagramSubtitle:
      'Click any pillar on either side—or the shared Greek center—to contrast how two neighboring cities organized life, law, and culture.',
    diagramNodes: [
      {
        id: 'shared-greece',
        label: 'Olympia & Delphi',
        sublabel: 'Shared Greek Ties',
        yearLabel: 'From 776 BCE',
        explanation:
          'Even rival Greek cities shared Homer’s poems, the Olympic Games (first held 776 BCE for an olive wreath), and the Delphic Oracle’s mysterious advice.',
        gombrichDetail:
          'Greeks counted years by four-year Olympiads and paused fighting during the sacred truce.',
        accent: 'ochre',
      },
      {
        id: 'sparta-law',
        label: 'Sparta: Lycurgus & Discipline',
        sublabel: 'Military Oligarchy',
        yearLabel: 'c. 1100 BCE+',
        explanation:
          'Fearing slave uprisings, Dorian Sparta forbade luxury, used iron money, and trained boys from age seven in endurance, obedience, and terse "laconic" speech.',
        gombrichDetail:
          'Spartans won unmatched glory in war, yet built no enduring temples, theatres, or libraries.',
        accent: 'terracotta',
      },
      {
        id: 'athens-democracy',
        label: 'Athens: Solon → Pericles',
        sublabel: 'Citizen Democracy',
        yearLabel: '594 – 444 BCE',
        explanation:
          'Replacing Draco’s harsh laws, Solon (594 BCE) gave citizens a voice in the assembly; after the Persian Wars, Pericles (444 BCE) led Athens at its cultural peak.',
        gombrichDetail:
          'Athens prized lively argument in the *polis*—the root of our word "politics."',
        accent: 'slate',
      },
      {
        id: 'athens-culture',
        label: 'Acropolis, Philosophy & Theatre',
        sublabel: 'Phidias & Dionysus',
        yearLabel: '5th Century BCE',
        explanation:
          'On the Acropolis, Phidias sculpted graceful, natural marble figures; philosophers probed truth and justice; playwrights staged tragedies and comedies for the whole city.',
        gombrichDetail:
          'Unlike Egyptian art’s strict geometry, Greek sculptors studied how real human bodies balance and move.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['laws-governance', 'religion-reform'],
    featuredInDepth: true,
  },
  {
    number: 10,
    title: 'The Enlightened One and His Land',
    dateLabel: 'c. 2500 – 500 BCE',
    startYear: -2500,
    endYear: -480,
    era: 'classical-world',
    primaryRegion: 'south-east-asia',
    themes: ['religion-belief', 'philosophy-ideas'],
    summary:
      'Around the same time Athens was discovering democracy (~500 BCE), a sheltered Indian prince named Gautama stepped outside his palace walls, saw suffering, and awakened under a fig tree as the Buddha.',
    narrativeBlocks: [
      {
        heading: 'Mohenjo-Daro, Indo-Europeans & The Caste System',
        body: 'Ancient India boasted brick cities with drains at Mohenjo-Daro on the Indus as early as 2500 BCE. Later, Indo-European migrants arrived—speaking tongues linked to Greek, Latin, and English (*pitar*, *patèr*, *páter*, father)—and rigid castes crystallized: priests (Brahmins), warriors, farmers and craftsmen, and outcast pariahs.',
      },
      {
        heading: 'Brahma & The Wheel of Rebirth',
        body: 'Indian sages taught that one eternal world-soul (Brahma) lives within every creature—"This is you"—and that souls pass through endless lifetimes of rebirth. Yet endless rebirth also meant endless cycles of sorrow.',
      },
      {
        heading: 'Prince Gautama’s Four Sights & The Middle Way',
        body: 'Around 500 BCE, Prince Gautama lived shielded in three pleasure palaces until four encounters shattered his illusion: an old man, a sick man, a dead man, and a serene hermit. Leaving luxury behind, he tried six years of harsh fasting before realizing neither indulgence nor starvation brings peace. Beneath a fig tree he became the Enlightened One (Buddha): suffering springs from craving; overcoming desire through compassion and the Middle Way leads to Nirvana.',
      },
    ],
    pullQuote: {
      text: 'All suffering comes from desire. If you can cease to want things for yourself, sorrow loses its power over you.',
      context: 'Chapter 10 — Gombrich’s distillation of the Buddha’s Awakening under the fig tree',
    },
    keyQuestions: [
      {
        question: 'How do languages prove an ancient link between India and Europe?',
        answer:
          'Core family words match across Sanskrit, Greek, Latin, and English—like *pitar*, *patèr*, *páter*, and father—showing Indo-European peoples shared a common ancestral tongue.',
      },
      {
        question: 'Why did Gautama reject both palace luxury and extreme fasting?',
        answer:
          'Six years of starving weakened his body without silencing restless thoughts; he taught the "Middle Way" of gentle awareness, kindness to all beings, and letting go of selfish craving.',
      },
    ],
    diagramKind: 'ch10-buddha-path',
    diagramTitle: 'From Three Palaces to the Middle Way (c. 500 BCE)',
    diagramSubtitle:
      'Walk through the caste world of ancient India and the turning points of Prince Gautama’s awakening.',
    diagramNodes: [
      {
        id: 'indus-castes',
        label: 'Indus Cities & Castes',
        sublabel: 'Mohenjo-Daro & 4 Tiers',
        yearLabel: 'c. 2500–1000 BCE',
        explanation:
          'Long after Mohenjo-Daro’s early Indus civilization, society stratified into inherited castes—Brahmins, warriors, farmers/craftsmen, and pariahs—under beliefs in Brahma and rebirth.',
        gombrichDetail:
          'Indian thinkers taught deep kinship with all living things through the phrase "This is you."',
        accent: 'ochre',
      },
      {
        id: 'four-sights',
        label: 'The Four Sights',
        sublabel: 'Age · Illness · Death · Hermit',
        yearLabel: 'c. 500 BCE',
        explanation:
          'Shielded in three palaces by his father, Prince Gautama rode out and saw an old man, a sick man, a corpse, and a calm wandering monk—awakening him to human vulnerability.',
        gombrichDetail:
          'In that moment, royal luxury lost its spell; Gautama slipped away by night to seek an answer to sorrow.',
        accent: 'terracotta',
      },
      {
        id: 'ascetic-test',
        label: 'Six Years of Fasting',
        sublabel: 'Neither Extreme Works',
        yearLabel: '6 Years',
        explanation:
          'Gautama starved himself to skin and bone in the forest, yet discovered that punishing the body failed to bring clarity or liberation.',
        gombrichDetail:
          'Accepting a simple bowl of food, he sat quietly beneath a wide fig tree to reflect deeply.',
        accent: 'slate',
      },
      {
        id: 'middle-way-nirvana',
        label: 'Enlightenment & Middle Way',
        sublabel: 'Release from Craving',
        yearLabel: 'The Buddha',
        explanation:
          'Under the fig tree he saw the root of suffering: endless craving. By walking the balanced Middle Way of compassion and self-restraint, anyone—of any caste—could reach the peace of Nirvana.',
        gombrichDetail:
          'Gombrich notes this happened at the very same historical hour (~500 BCE) that Athens and Persia clashed far to the west.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['religion-reform'],
    featuredInDepth: true,
  },
  {
    number: 11,
    title: 'A Great Teacher of a Great People',
    dateLabel: 'c. 500 BCE',
    startYear: -551,
    endYear: -479,
    era: 'classical-world',
    primaryRegion: 'south-east-asia',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    summary:
      'At the exact same moment in history (~500 BCE), far east in China, one shared picture-script united rival provinces while two remarkable thinkers offered contrasting paths: Confucius’s harmony of duty and family, and Lao-tzu’s quiet flow of the Tao.',
    narrativeBlocks: [
      {
        heading: 'One Script Uniting Many Spoken Tongues',
        body: 'China’s vast provinces spoke dialects so different people could barely understand each other aloud—yet everyone could read the same written characters. Rather than spelling sounds like Phoenicians, Chinese writing combined root pictures: Sun (日) behind a Tree (木) forms East (東), building a treasury of over 40,000 signs.',
      },
      {
        heading: 'Confucius: Respect, Ritual, and Mutual Duty',
        body: 'Born around 550 BCE amid warring lords, K’ung Fu-tzu (Confucius) did not preach a new religion—he taught how ordinary people and rulers could live together with decency. "I believe in Antiquity, and I love it," he said, calling family love and respect the "root of humanity," where subjects owe loyalty and princes owe just care.',
      },
      {
        heading: 'Lao-tzu: The Quiet Way of the Tao',
        body: 'An older contemporary, Lao-tzu, grew weary of court politics and rode west toward the frontier pass. Asked by the gatekeeper to leave his wisdom behind, he wrote a slender book on the Tao (the Way): just as water wears down rock without striving, harmony comes from stillness and "doing nothing" against nature’s rhythm.',
      },
    ],
    pullQuote: {
      text: 'I believe in Antiquity, and I love it.',
      context: 'Chapter 11 — Confucius on preserving the wisdom of the past as a guide to humane living',
    },
    keyQuestions: [
      {
        question: 'How did Chinese writing hold a vast empire together despite different spoken languages?',
        answer:
          'Because each character represented a meaning rather than a local pronunciation, readers in north and south China could read the exact same decree or poem even if they pronounced it differently.',
      },
      {
        question: 'How do Buddha, Confucius, and Lao-tzu—all living around 500 BCE—differ in their advice?',
        answer:
          'Buddha urged turning inward to dissolve selfish desire; Confucius urged active social harmony through family respect and just governance; Lao-tzu urged yielding gently to the natural flow of the Tao.',
      },
    ],
    diagramKind: 'ch11-chinese-script-sages',
    diagramTitle: 'Chinese Character Lab & Three Sages of 500 BCE',
    diagramSubtitle:
      'Explore Gombrich’s character-compounding examples (Sun + Tree = East) and compare Confucius, Lao-tzu, and Buddha side by side.',
    diagramNodes: [
      {
        id: 'char-sun-tree-east',
        label: '日 Sun + 木 Tree = 東 East',
        sublabel: 'Meaning-Based Script',
        yearLabel: '40,000+ Signs',
        explanation:
          'Gombrich demonstrates how Chinese characters combine concrete pictures into fresh ideas: the Sun (日) rising behind a Tree (木) paints East (東), while a sunbeam gives White (白).',
        gombrichDetail:
          'Because characters encode ideas instead of spoken sounds, one script united people across all Chinese provinces.',
        accent: 'ochre',
      },
      {
        id: 'confucius-harmony',
        label: 'Confucius (K’ung Fu-tzu)',
        sublabel: 'Family & Mutual Duty',
        yearLabel: 'c. 551–479 BCE',
        explanation:
          'Taught that peaceful society grows outward from respectful families ("the root of humanity"), good manners, honest learning, and rulers who serve by moral example.',
        gombrichDetail:
          'Confucius insisted he was not inventing wild novelties: "I believe in Antiquity, and I love it."',
        accent: 'terracotta',
      },
      {
        id: 'laotzu-tao',
        label: 'Lao-tzu & The Tao',
        sublabel: 'Stillness & Nature’s Way',
        yearLabel: 'Frontier Pass',
        explanation:
          'Leaving a noisy world behind, Lao-tzu wrote at the mountain frontier pass that forcing things breaks harmony—true wisdom mirrors quiet nature and "doing nothing" selfishly.',
        gombrichDetail:
          'Like a wheel turning around an empty hub, usefulness often comes from stillness and space.',
        accent: 'forest',
      },
      {
        id: 'three-sages-500bce',
        label: 'The 500 BCE Axial Moment',
        sublabel: 'India · China · Greece',
        yearLabel: 'c. 500 BCE',
        explanation:
          'Remarkably, Buddha in India, Confucius and Lao-tzu in China, and democratic thinkers in Greece were all reshaping human conscience at the exact same moment in world history.',
        gombrichDetail:
          'Viewing them in parallel shows how humanity asked its deepest moral questions across continents simultaneously.',
        accent: 'slate',
      },
    ],
    connectedThreads: ['writing-systems', 'religion-reform', 'laws-governance'],
    featuredInDepth: true,
  },
  {
    number: 12,
    title: 'The Greatest Adventure of All',
    dateLabel: '430 – 323 BCE',
    startYear: -430,
    endYear: -323,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Exhausted by the Peloponnesian War between Athens and Sparta, Greece fell under Philip of Macedon—whose brilliant son Alexander marched from Macedonia to India by age thirty-two, blending Greek and Eastern worlds into Hellenism.',
    narrativeBlocks: [
      {
        heading: 'Greece Exhausted & The Rise of Macedon',
        body: 'In 430 BCE, jealous Athens and Sparta tore Greece apart in the Peloponnesian War, followed by the Delphic War. Despite Demosthenes’s fiery warnings ("Philippics"), King Philip of Macedon conquered Greece at Chaeronea in 338 BCE.',
      },
      {
        heading: 'Alexander, Aristotle, and the Gordian Knot',
        body: 'Tutored by the great philosopher Aristotle, young Alexander tamed the wild horse Bucephalus and admired Diogenes living in a barrel in Corinth—who asked only that the king "stand a little less between me and the sun." Crossing into Asia in 334 BCE, Alexander sliced the impossible Gordian Knot with one stroke of his sword.',
      },
      {
        heading: 'From Issus to India & The Library of Alexandria',
        body: 'Alexander smashed Persia at Issus (333 BCE), besieged Tyre and founded Alexandria in Egypt (332 BCE), crushed Darius III at Gaugamela (331 BCE), and marched all the way to India (327 BCE), sparing noble King Porus before his homesick soldiers turned back. He died in Babylon in 323 BCE aged thirty-two, yet Greek culture ("Hellenism") lived on across the East—crowned by Alexandria’s library of 700,000 scrolls.',
      },
    ],
    pullQuote: {
      text: '"Only one thing," said Diogenes from his barrel: "stand a little less between me and the sun!"',
      context: 'Chapter 12 — Diogenes’s reply when Alexander offered to grant any wish',
    },
    keyQuestions: [
      {
        question: 'How did Alexander’s short twelve-year march change the ancient world permanently?',
        answer:
          'Even though his empire split after his death at age 32, Greek language, art, science, and cities—especially Alexandria with its 700,000-scroll library—blended with Egypt and Asia in the era of Hellenism.',
      },
      {
        question: 'Why was Greece unable to resist Philip of Macedon in 338 BCE?',
        answer:
          'Decades of bitter civil war between Athens, Sparta, and rival Greek cities starting in 430 BCE drained their strength before Philip struck at Chaeronea.',
      },
    ],
    diagramKind: 'ch12-alexander-march',
    diagramTitle: 'Alexander’s Twelve-Year March & Hellenistic Diffusion',
    diagramSubtitle:
      'Step along Alexander’s campaign from Macedonia to the Indus River (334–323 BCE) and see how conquest spread Greek learning.',
    diagramNodes: [
      {
        id: 'macedon-aristotle',
        label: 'Macedon & Corinth',
        sublabel: 'Aristotle & Diogenes',
        yearLabel: '338–335 BCE',
        explanation:
          'After Philip’s victory at Chaeronea (338 BCE), twenty-year-old Alexander—taught by Aristotle and famed for taming Bucephalus—won Greek leadership before crossing into Asia.',
        gombrichDetail:
          'Meeting the philosopher Diogenes in a barrel, Alexander remarked: "If I were not Alexander, I would wish to be Diogenes."',
        accent: 'slate',
      },
      {
        id: 'gordian-issus',
        label: 'Gordian Knot & Issus',
        sublabel: 'Asia Minor Victory',
        yearLabel: '334–333 BCE',
        explanation:
          'Told that whoever untied the tangled Gordian Knot would rule Asia, Alexander cut it clean with his sword—then routed Persian armies at Issus (333 BCE).',
        gombrichDetail:
          'Speed, audacity, and personal courage at the front of his cavalry stunned far larger Persian hosts.',
        accent: 'terracotta',
      },
      {
        id: 'alexandria-gaugamela',
        label: 'Alexandria & Gaugamela',
        sublabel: 'Egypt & Persia Fall',
        yearLabel: '332–331 BCE',
        explanation:
          'After storming Tyre, Alexander founded Alexandria in Egypt (332 BCE) and decisively defeated Persia at Gaugamela (331 BCE), becoming lord of the Near East.',
        gombrichDetail:
          'Alexandria later grew into the ancient world’s brightest harbor and housed 700,000 scrolls of Greek and Eastern wisdom.',
        accent: 'ochre',
      },
      {
        id: 'indus-babylon',
        label: 'India (Porus) → Babylon',
        sublabel: 'Hellenism Born',
        yearLabel: '327–323 BCE',
        explanation:
          'Reaching the Indus in 327 BCE, Alexander fought and respected King Porus, turned back when exhausted troops refused to go further, and died of fever in Babylon in 323 BCE aged 32.',
        gombrichDetail:
          'Greek cities and ideas took root from Egypt to Central Asia, creating the blended world called Hellenism.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['roads-walls', 'printing-books'],
    featuredInDepth: true,
  },
  {
    number: 13,
    title: 'New Wars and New Warriors',
    dateLabel: '753 – 146 BCE',
    startYear: -753,
    endYear: -146,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests'],
    summary:
      'From a hillside village founded in 753 BCE, Rome grew through fierce discipline, Twelve Bronze Tablets of law, and an epic life-or-death struggle against Carthage and Hannibal’s Alpine war elephants.',
    narrativeBlocks: [
      {
        heading: 'From Romulus to the Twelve Bronze Tablets',
        body: 'Legend dated Rome’s founding to 753 BCE by Romulus and Remus. After expelling their last king, noble Patricians and ordinary Plebeians waged a century-long civic struggle until both shared the consulship and engraved stern, clear laws on Twelve Bronze Tablets. Even when Gauls sacked Rome in 390 BCE, the Romans rebuilt and marched on—enduring King Pyrrhus’s costly "Pyrrhic victory."',
      },
      {
        heading: 'Carthage & The Ship Copied in Two Months',
        body: 'Across the sea stood Carthage, wealthy trading daughter of the Phoenicians ("Punics"). In the First Punic War (ending 241 BCE), land-bound Romans found a stranded Carthaginian warship, copied every plank in just two months, fitted boarding bridges, and beat Carthage at sea.',
      },
      {
        heading: 'Hannibal’s Elephants, Cannae, and Carthage’s End',
        body: 'In the Second Punic War, the Carthaginian genius Hannibal stunned Rome by marching from Spain across the snowy Alps with forty elephants, slipping traps by tying flaming torches to cattle horns. While Fabius "the Delayer" avoided pitched battle, eager Roman consuls rushed into disaster at Cannae (Gombrich cites 217 BCE), losing 40,000 men. Yet Rome refused surrender: Scipio carried the war to Africa, defeated Hannibal in 202 BCE, and—echoing Cato’s cry "Carthage must be destroyed"—razed both Carthage and Corinth in 146 BCE.',
      },
    ],
    pullQuote: {
      text: 'And furthermore, I am of the opinion that Carthage must be destroyed!',
      context: 'Chapter 13 — Senator Cato ending every speech in the Roman Senate',
    },
    keyQuestions: [
      {
        question: 'What made Rome recover even after losing 40,000 soldiers at Cannae?',
        answer:
          'Steely Roman civic discipline and refusal to accept defeat: instead of negotiating after Cannae, Rome raised new armies, wore Hannibal down in Italy, and struck Carthage’s homeland under Scipio.',
      },
      {
        question: 'How did Patricians and Plebeians resolve their internal conflict?',
        answer:
          'Over a hundred years of stubborn political bargaining, Plebeians won written laws on Twelve Bronze Tablets and equal access to Rome’s highest office, the consulship.',
      },
    ],
    diagramKind: 'ch13-rome-carthage-punic',
    diagramTitle: 'Rome vs. Carthage: Escalation of the Punic Wars',
    diagramSubtitle:
      'Trace Rome’s transformation from Italian republic to sole Mediterranean master across four decisive turns.',
    diagramNodes: [
      {
        id: 'republic-tablets',
        label: 'Republic & 12 Bronze Tablets',
        sublabel: 'Patricians & Plebeians',
        yearLabel: '753–390 BCE',
        explanation:
          'Founded in 753 BCE, Rome expelled its kings, balanced Patricians and Plebeians under Twelve Bronze Tablets of law, and bounced back after Gauls sacked the city in 390 BCE.',
        gombrichDetail:
          'Romans valued stern duty, clear written law, and stubborn endurance above elegance.',
        accent: 'slate',
      },
      {
        id: 'copied-warship',
        label: '1st Punic War: Copied Fleet',
        sublabel: 'Built in 2 Months',
        yearLabel: 'Ends 241 BCE',
        explanation:
          'Lacking a navy against seafaring Carthage, Romans reversed-engineered a wrecked Carthaginian warship in sixty days, turning sea battles into deck-to-deck infantry fights.',
        gombrichDetail:
          'Carthage surrendered Sicily in 241 BCE—setting the stage for Hannibal’s vengeance.',
        accent: 'ochre',
      },
      {
        id: 'hannibal-alps',
        label: 'Hannibal Crosses the Alps',
        sublabel: '40 Elephants & Cannae',
        yearLabel: '218–217 BCE',
        explanation:
          'Hannibal marched through snowbound Alpine passes with 40 elephants, outwitted scouts with burning torches on oxen horns, and annihilated 40,000 Romans at Cannae despite Fabius’s cautious strategy.',
        gombrichDetail:
          'Hannibal knew how to win astonishing victories, yet could not break Rome’s stubborn unity or storm its walls.',
        accent: 'terracotta',
      },
      {
        id: 'scipio-146',
        label: 'Scipio & Destruction of 146 BCE',
        sublabel: 'Carthage & Corinth Razed',
        yearLabel: '202 & 146 BCE',
        explanation:
          'Scipio invaded Africa and defeated Hannibal in 202 BCE. Fifty-six years later, fueled by Cato’s relentless warning, Rome wiped out Carthage and Corinth in 146 BCE.',
        gombrichDetail:
          'With both rivals gone, Rome stood unchallenged master of the Mediterranean world.',
        accent: 'ink',
      },
    ],
    connectedThreads: ['laws-governance', 'roads-walls'],
    featuredInDepth: true,
  },
  {
    number: 14,
    title: 'An Enemy of History',
    dateLabel: 'c. 220 BCE – 200 CE',
    startYear: -221,
    endYear: 200,
    era: 'classical-world',
    primaryRegion: 'south-east-asia',
    themes: ['empires-conquests', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'While Hannibal was battling Rome, China’s first emperor Shih Huang-ti forged one unified empire, raised the 4,000-mile Great Wall, and burned history books to erase the past—until the Han dynasty restored Confucius and built a scholar-led state.',
    narrativeBlocks: [
      {
        heading: 'Shih Huang-ti: Unifier & Book Burner (220–213 BCE)',
        body: 'Prince of the state of Ch’in (giving China its name), Shih Huang-ti conquered rival kingdoms around 220 BCE and abolished feudal lords. In 213 BCE he declared war on memory itself: ordering all histories, songs, and writings of Confucius and Lao-tzu burned so history would begin fresh with him—leaving only manuals on farming and medicine.',
      },
      {
        heading: 'Roads & The 4,000-Mile Great Wall',
        body: 'To guard China’s northern plains from fierce mounted horsemen of the Asian steppes, Shih Huang-ti linked fortifications into a colossal stone-and-earth barrier stretching roughly 4,000 miles across mountains and deserts, backed by new imperial roads.',
      },
      {
        heading: 'The Han Restoration & Scholar-Officials',
        body: 'Shih Huang-ti’s harsh dynasty collapsed swiftly after his death. The Han dynasty that followed—ruling China at the same time Rome ruled the Mediterranean—rescued surviving books from hiding places, restored Confucius’s teachings, and chose government officials through strict examinations in learning rather than noble birth.',
      },
    ],
    pullQuote: {
      text: 'If you want to do anything new you must first make sure you know what people have tried before.',
      context: 'Chapter 14 — Gombrich’s verdict on why Shih Huang-ti’s book-burning failed',
    },
    keyQuestions: [
      {
        question: 'Why did Shih Huang-ti burn the books of Confucius and ancient chronicles in 213 BCE?',
        answer:
          'Scholars kept quoting past emperors and ancient customs to criticize his ruthless centralization; he thought destroying historical memory would stop anyone from questioning his new order.',
      },
      {
        question: 'How did the Han dynasty govern differently from feudal warrior empires?',
        answer:
          'Han emperors reinstated Confucian learning and appointed educated scholar-officials selected by exams—creating an enduring civil service admired for centuries.',
      },
    ],
    diagramKind: 'ch14-shih-huang-ti-han',
    diagramTitle: 'Erasing vs. Preserving History: Ch’in & Han China',
    diagramSubtitle:
      'Compare Shih Huang-ti’s wall-building and book-burning (220–213 BCE) with the Han scholar-official system.',
    diagramNodes: [
      {
        id: 'chin-unification',
        label: 'Ch’in Unifies China',
        sublabel: 'End of Warring States',
        yearLabel: 'c. 221 BCE',
        explanation:
          'Shih Huang-ti ("First Emperor") abolished rival princes, standardized roads and rule across China, and gave the country the name by which the world knows it.',
        gombrichDetail:
          'All this unfolded at the very moment Rome and Hannibal were locked in the Second Punic War far to the west.',
        accent: 'terracotta',
      },
      {
        id: 'great-wall',
        label: 'The 4,000-Mile Great Wall',
        sublabel: 'Barrier Against Steppe Riders',
        yearLabel: 'c. 214 BCE',
        explanation:
          'Hundreds of thousands of laborers built a sweeping fortified wall across China’s northern frontier to halt swift nomadic horsemen from the steppes.',
        gombrichDetail:
          'Centuries later (Chapter 18), turning steppe tribes westward away from this wall helped set off the dominoes that toppled Rome.',
        accent: 'slate',
      },
      {
        id: 'book-burning-213',
        label: 'The Great Book Burning',
        sublabel: 'An Enemy of History',
        yearLabel: '213 BCE',
        explanation:
          'Ordering all history books and Confucian/Taoist texts burned, Shih Huang-ti spared only practical farming and medicine manuals—hoping to sever China from its past.',
        gombrichDetail:
          'Brutal laws could not erase memory: brave scholars hid texts in walls and recited classics by heart.',
        accent: 'ink',
      },
      {
        id: 'han-scholars',
        label: 'Han Scholar-Officials',
        sublabel: 'Exams & Restored Classics',
        yearLabel: 'Han Dynasty',
        explanation:
          'The Han emperors revived Confucian texts and built an administration staffed by learned officials who passed rigorous exams—making knowledge the path to public duty.',
        gombrichDetail:
          'Han China flourished alongside the Roman Empire as a peaceful, cultured civilization.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['roads-walls', 'printing-books', 'laws-governance'],
    featuredInDepth: true,
  },
  {
    number: 15,
    title: 'Rulers of the Western World',
    dateLabel: '130 – 31 BCE',
    startYear: -130,
    endYear: 14,
    era: 'classical-world',
    primaryRegion: 'mediterranean-europe',
    themes: ['empires-conquests', 'trade-migrations'],
    summary:
      'Rome’s legions, paved roads, and stone aqueducts knitted the Mediterranean into one world—yet wealth and slavery cracked the old Republic, opening the path for Julius Caesar and the first Emperor, Augustus.',
    narrativeBlocks: [
      {
        heading: 'Roads, Aqueducts & "I Am a Citizen of Rome!"',
        body: 'Roman provinces sent grain and taxes to Italy while disciplined legions built straight paved roads and towering aqueducts across Europe, Africa, and Asia. Roman citizenship carried immense legal protection everywhere—simply declaring "I am a citizen of Rome!" commanded respect.',
      },
      {
        heading: 'Bread and Circuses, Spartacus & Civil Wars',
        body: 'Conquest poured enslaved captives onto giant estates, ruining small Italian farmers who crowded into Rome demanding "bread and circuses" and bloody gladiator shows. Reformers like the Gracchi brothers (130 BCE) were slain; generals Marius (who stopped the Cimbri and Teutones in 113 BCE) and Sulla (till 79 BCE) fought civil wars, while enslaved gladiator Spartacus led a fierce uprising crushed in 71 BCE.',
      },
      {
        heading: 'Julius Caesar & Emperor Augustus',
        body: 'Brilliant general and writer Julius Caesar conquered Gaul (58–51 BCE), won swift campaigns ("Veni, vidi, vici"), allied with Cleopatra in Egypt, and reformed our calendar (July). Fearing a king, conspirators assassinated him in 44 BCE. After more civil war, his adopted heir Augustus became Rome’s first Emperor in 31 BCE (giving us August), ushering in peace and sheltering Greek art and Roman poetry.',
      },
    ],
    pullQuote: {
      text: 'Veni, vidi, vici — I came, I saw, I conquered.',
      context: 'Chapter 15 — Julius Caesar’s famously terse report of a lightning campaign',
    },
    keyQuestions: [
      {
        question: 'Why did Rome’s conquests actually weaken the old Roman Republic?',
        answer:
          'Vast plantations worked by enslaved captives ruined free citizen-farmers, concentrating wealth in a few hands while poor crowds traded votes for "bread and circuses" and armies became loyal to rival generals rather than the Senate.',
      },
      {
        question: 'What lasting everyday legacy did Julius Caesar and Augustus leave us?',
        answer:
          'Beyond Roman law, roads, and aqueducts, Caesar’s calendar reform gave us the leap-year structure and the month of July, while Augustus’s reign gave us the month of August.',
      },
    ],
    diagramKind: 'ch15-roman-imperial-engine',
    diagramTitle: 'The Roman Imperial Engine: From Republic to Empire',
    diagramSubtitle:
      'Inspect how Rome’s roads, taxes, legions, and social pressures transformed a citizen republic into Augustus’s empire.',
    diagramNodes: [
      {
        id: 'roads-aqueducts',
        label: 'Roads, Aqueducts & Provinces',
        sublabel: 'Infrastructure of Rule',
        yearLabel: 'Mediterranean',
        explanation:
          'Straight stone roads sped legions and couriers across provinces; aqueducts piped fresh mountain water into cities; grain ships fed Rome while citizenship protected travelers.',
        gombrichDetail:
          'Saying "I am a citizen of Rome!" guaranteed legal rights from Spain to Syria.',
        accent: 'slate',
      },
      {
        id: 'bread-circuses',
        label: 'Bread, Circuses & Revolt',
        sublabel: 'Gracchi · Spartacus · Civil War',
        yearLabel: '130–71 BCE',
        explanation:
          'Cheap slave labor displaced small farmers; the Gracchi (130 BCE) failed to redistribute land, Spartacus’s slave revolt shook Italy (71 BCE), and generals Marius and Sulla turned legions against Rome.',
        gombrichDetail:
          'Ambitious politicians won the hungry crowd’s favor with free grain handouts and brutal gladiator contests.',
        accent: 'terracotta',
      },
      {
        id: 'julius-caesar',
        label: 'Julius Caesar',
        sublabel: 'Gaul · Calendar · 44 BCE',
        yearLabel: '58–44 BCE',
        explanation:
          'Conqueror of Gaul (58–51 BCE), writer, and reformer of the calendar (July), Caesar seized sole command—only to be stabbed in the Senate in 44 BCE by defenders of the Republic.',
        gombrichDetail:
          'Caesar’s rapid victories earned the crisp boast: "Veni, vidi, vici."',
        accent: 'ochre',
      },
      {
        id: 'emperor-augustus',
        label: 'Emperor Augustus',
        sublabel: 'First Roman Emperor',
        yearLabel: '31 BCE',
        explanation:
          'Defeating his rivals by 31 BCE, Augustus kept republican titles while holding supreme power, ending civil wars, building marble temples, and nurturing poets and Greek art.',
        gombrichDetail:
          'Augustus’s long peace set the stage for a quiet birth in an eastern Roman province—the subject of Chapter 16.',
        accent: 'forest',
      },
    ],
    connectedThreads: ['roads-walls', 'laws-governance'],
    featuredInDepth: true,
  },
];
