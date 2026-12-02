import type { TimelineEvent } from '../types/history.ts';

/**
 * Exactly 40 milestones for the World History module timeline,
 * structured after E. H. Gombrich's A Little History of the World.
 * Chapter 1 (Deep Time) sits in the shared 'cosmic' origin band, never inside Americas.
 * Every milestone carries genuine cross-world "Meanwhile" context.
 */
export const TIMELINE_EVENTS: ReadonlyArray<TimelineEvent> = [
  {
    id: 'ev-ch1-cosmic',
    chapterNumber: 1,
    title: 'Once Upon a Time: The Well of Deep Time',
    shortLabel: 'Deep Time',
    year: -4500000000,
    dateLabel: 'Deep Time',
    region: 'cosmic',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    era: 'cosmic-prehistory',
    summary:
      'Before any human voice or continent existed: cooling star-dust, primeval oceans, and colossal Diplodocus skeletons far down inside the bottomless well of time.',
    gombrichHook:
      'Drop a burning scrap of paper down a bottomless well—that is how far memory lights the past.',
    simultaneousNote:
      'Across the entire planet, continents were still drifting and cooling—billions of years before the first human footprint appeared on any shore.',
  },
  {
    id: 'ev-ch2-prehistory',
    chapterNumber: 2,
    title: 'Stone Tools, Fire, Cave Art & Bronze Smiths',
    shortLabel: 'Stone to Bronze',
    year: -4000,
    dateLabel: 'Ice Age – c. 4000 BCE',
    region: 'mediterranean-europe',
    themes: ['inventions-scripts', 'trade-migrations'],
    era: 'cosmic-prehistory',
    summary:
      'Nameless prehistoric inventors tame fire by friction, shape flint axes, invent speech, paint mammoths in caves, plant grain, and smelt copper with tin to forge bronze.',
    gombrichHook:
      'Gombrich apologizes to Neanderthals and cavemen: their brains were no smaller than ours.',
    simultaneousNote:
      'While European lake-villagers worked polished stone and bronze, farming settlements along the Nile, Euphrates, Indus, and Yellow rivers were already growing into the world’s first cities.',
  },
  {
    id: 'ev-ch3-egypt',
    chapterNumber: 3,
    title: 'King Menes, Great Pyramid & Hieroglyphs on the Nile',
    shortLabel: 'Land by the Nile',
    year: -3100,
    dateLabel: '3100 – c. 1370 BCE',
    region: 'egypt-near-east',
    themes: ['empires-conquests', 'inventions-scripts', 'religion-belief'],
    era: 'ancient-rivers',
    summary:
      'Recorded history begins with an exact date and place: Pharaoh Menes unites Egypt in 3100 BCE, launching nearly 3,000 years of pyramids (Cheops c. 2500 BCE), hieroglyphs, and Akhenaton’s solar break.',
    gombrichHook: 'Here History begins—with a when and a where.',
    simultaneousNote:
      'At the exact same hour Menes unified Egypt, Sumerians pressed cuneiform onto clay in Ur, and by Cheops’s Pyramid (c. 2500 BCE) India’s Indus Valley already boasted brick-paved Mohenjo-Daro.',
  },
  {
    id: 'ev-ch4-mesopotamia',
    chapterNumber: 4,
    title: 'Sumerians, Cuneiform, Hammurabi & The 7-Day Week',
    shortLabel: 'Mesopotamia & Week',
    year: -2500,
    dateLabel: 'c. 3100 – 600 BCE',
    region: 'egypt-near-east',
    themes: ['inventions-scripts', 'empires-conquests', 'religion-belief'],
    era: 'ancient-rivers',
    summary:
      'Between the Tigris and Euphrates, Sumerians and Babylonians write cuneiform on clay, carve Hammurabi’s law code (c. 1700 BCE), and name the seven-day week after Sun, Moon, and five planets.',
    gombrichHook:
      'Every Sunday and Monday still echoes Babylonian sky-gazers on stepped brick ziggurats.',
    simultaneousNote:
      'While Babylonian scribes recorded laws and planetary cycles on clay, Egypt was building the Great Pyramid on the Nile and Minoan sailors on Crete were painting lively bull-leaping murals.',
  },
  {
    id: 'ev-ch5-palestine',
    chapterNumber: 5,
    title: 'The One and Only God: Moses, Solomon & Cyrus’s Return',
    shortLabel: 'Cyrus & The Return',
    year: -1250,
    dateLabel: 'c. 1700 – 538 BCE',
    region: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests'],
    era: 'ancient-rivers',
    summary:
      'Wedged between Egypt and Babylon, the Hebrews embrace one invisible, moral God under Moses and Solomon—and after Babylonian exile (586 BCE), Persian King Cyrus frees them (538 BCE) to compile the Old Testament.',
    gombrichHook:
      'A tiny hill people carried an idea stronger than empires: one moral God of all humanity.',
    simultaneousNote:
      'During the centuries spanning Moses to Cyrus’s 538 BCE decree, Greek tribes were settling Athens and Sparta, Phoenicians spread the alphabet, and Solon was reforming Athenian law.',
  },
  {
    id: 'ev-ch6-phoenicians',
    chapterNumber: 6,
    title: 'Phoenician Sea Traders Invent the 26-Letter Alphabet',
    shortLabel: '26-Letter Alphabet',
    year: -1000,
    dateLabel: 'c. 1000 BCE',
    region: 'egypt-near-east',
    themes: ['inventions-scripts', 'trade-migrations'],
    era: 'ancient-rivers',
    summary:
      'Merchant sailors of Tyre and Sidon replace hundreds of intricate picture-signs with 26 crisp sound letters—carrying purple cloth, cedarwood, and literacy across the Mediterranean.',
    gombrichHook:
      'Our modern letter "B" is still almost identical to the Phoenician sign from 3,000 years ago.',
    simultaneousNote:
      'In the same century Phoenician galleys founded trading posts toward Carthage and Spain, King Solomon built Jerusalem’s Temple and northern Greek cities were beginning to adopt phonetic letters.',
  },
  {
    id: 'ev-ch7-homer',
    chapterNumber: 7,
    title: 'Crete, Mycenae, Greek Migrations & Homer’s Epics',
    shortLabel: 'Homer & Mycenae',
    year: -800,
    dateLabel: 'c. 1400 – 800 BCE',
    region: 'mediterranean-europe',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    era: 'ancient-rivers',
    summary:
      'From Crete’s labyrinth and Schliemann’s Mycenae (c. 1400 BCE) to migrating Dorians and Ionians (c. 1200 BCE), restless Greeks sing Homer’s Iliad and Odyssey shortly before 800 BCE.',
    gombrichHook:
      'Unlike unchanging Egypt, these restless Greeks relished fresh ideas, voyages, and debate.',
    simultaneousNote:
      'While Homer sang of Troy and Odysseus in the Aegean, Phoenician merchants were sailing past Carthage and the Assyrian Empire was expanding across Mesopotamia and Israel.',
  },
  {
    id: 'ev-ch8-persian-wars',
    chapterNumber: 8,
    title: 'Marathon, Thermopylae & Salamis Defeat Persia',
    shortLabel: 'Persian Wars',
    year: -480,
    dateLabel: '550 – 479 BCE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief'],
    era: 'classical-world',
    summary:
      'Outnumbered Greek city-states turn back the vast Persian Empire of Darius and Xerxes at Marathon (490), Thermopylae and Salamis (480), and Plataea (479 BCE).',
    gombrichHook:
      '"Good!" answered the 300 Spartans at Thermopylae. "Then we’ll fight in the shade!"',
    simultaneousNote:
      'In the very same decade Greeks fought at Marathon and Salamis, Prince Gautama was teaching the Middle Way in India and Confucius was counseling Chinese dukes.',
  },
  {
    id: 'ev-ch9-sparta-athens',
    chapterNumber: 9,
    title: 'Two Small Cities: Sparta’s Camp & Athens’s Democracy',
    shortLabel: 'Sparta & Athens',
    year: -444,
    dateLabel: '776 – 444 BCE',
    region: 'mediterranean-europe',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    era: 'classical-world',
    summary:
      'United by Olympia’s games (776 BCE), Greeks build two opposite cities: austere, militarized Sparta under Lycurgus, and democratic Athens flowering in art, philosophy, and theatre under Solon (594) and Pericles (444).',
    gombrichHook:
      'Citizens debating face-to-face in the polis gave us the very words "politics" and "democracy."',
    simultaneousNote:
      'While Pericles raised the Parthenon on Athens’s Acropolis, returning Jewish exiles were rebuilding Jerusalem under Persian rule and the Roman Republic was inscribing its Twelve Bronze Tablets.',
  },
  {
    id: 'ev-ch10-buddha',
    chapterNumber: 10,
    title: 'Prince Gautama Awakens as the Buddha',
    shortLabel: 'The Buddha',
    year: -500,
    dateLabel: 'c. 500 BCE',
    region: 'south-east-asia',
    themes: ['religion-belief', 'philosophy-ideas'],
    era: 'classical-world',
    summary:
      'In an ancient India stretching back to brick-built Mohenjo-Daro (c. 2500 BCE), Prince Gautama leaves three pleasure palaces after seeing age, sickness, and death, discovering the Middle Way beneath a fig tree.',
    gombrichHook:
      'All suffering springs from craving—letting go of selfish desire opens the path to Nirvana.',
    simultaneousNote:
      'Unfolded at the exact same moment (~500 BCE) as Confucius and Lao-tzu in China, Solon’s democratic legacy in Athens, and the eve of the Persian Wars in Greece.',
  },
  {
    id: 'ev-ch11-confucius',
    chapterNumber: 11,
    title: 'Chinese Compound Script, Confucius & Lao-tzu',
    shortLabel: 'Confucius & Lao-tzu',
    year: -495,
    dateLabel: 'c. 551 – 479 BCE',
    region: 'south-east-asia',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    era: 'classical-world',
    summary:
      'United across many dialects by one meaning-script (Sun + Tree = East), China listens to Confucius’s harmony of family duty and Lao-tzu’s quiet wisdom of the Tao.',
    gombrichHook:
      '"I believe in Antiquity, and I love it," said Confucius—while Lao-tzu rode quietly to the frontier.',
    simultaneousNote:
      'Contemporary with the Buddha’s awakening in India, Darius’s royal roads in Persia, and the Greek triumph at Marathon (490 BCE).',
  },
  {
    id: 'ev-ch12-alexander',
    chapterNumber: 12,
    title: 'Alexander Marches from Macedon to India',
    shortLabel: 'Alexander’s March',
    year: -331,
    dateLabel: '338 – 323 BCE',
    region: 'egypt-near-east',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'classical-world',
    summary:
      'Tutored by Aristotle, Alexander cuts the Gordian Knot, conquers Persia, founds Alexandria and its great library, spares India’s King Porus, and sparks Hellenism before dying aged 32.',
    gombrichHook:
      'Diogenes from his barrel asked the world conqueror only to "stand a little less between me and the sun."',
    simultaneousNote:
      'As Alexander’s march fused Greek and Eastern learning across Egypt, Persia, and the Indus, Rome was still a rising Italian republic and China’s Warring States were edging toward Ch’in unification.',
  },
  {
    id: 'ev-ch13-punic',
    chapterNumber: 13,
    title: 'Hannibal’s Elephants & Rome’s Punic Wars',
    shortLabel: 'Hannibal & Rome',
    year: -217,
    dateLabel: '753 – 146 BCE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'classical-world',
    summary:
      'From a hilltop village (753 BCE), Rome copies a Carthaginian galley in two months, survives Hannibal’s Alpine invasion and Cannae, and destroys Carthage and Corinth in 146 BCE.',
    gombrichHook:
      'Cato ended every Roman Senate speech with the relentless refrain: "Carthage must be destroyed!"',
    simultaneousNote:
      'At the very hour Hannibal drove elephants over the Alps into Italy (218–217 BCE), China’s First Emperor Shih Huang-ti was raising the Great Wall and burning history books.',
  },
  {
    id: 'ev-ch14-shih-huang-ti',
    chapterNumber: 14,
    title: 'Shih Huang-ti’s Great Wall, Book Burning & Han Scholars',
    shortLabel: 'Great Wall & Han',
    year: -214,
    dateLabel: '221 BCE – 220 CE',
    region: 'south-east-asia',
    themes: ['empires-conquests', 'inventions-scripts', 'philosophy-ideas'],
    era: 'classical-world',
    summary:
      'China’s first emperor unifies warring states, builds the 4,000-mile Great Wall against steppe riders, and burns history books (213 BCE)—until Han scholars restore Confucius and civil exams.',
    gombrichHook:
      'While Shih Huang-ti burned books in China, Hannibal was marching down through Italy toward Rome.',
    simultaneousNote:
      'Unfolded simultaneously with Rome’s life-or-death struggle against Hannibal—and the succeeding Han Dynasty stood as the eastern twin to Augustus’s Roman Empire.',
  },
  {
    id: 'ev-ch15-caesar-augustus',
    chapterNumber: 15,
    title: 'Roman Roads, Julius Caesar & First Emperor Augustus',
    shortLabel: 'Caesar & Augustus',
    year: -31,
    dateLabel: '130 – 31 BCE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests', 'trade-migrations'],
    era: 'classical-world',
    summary:
      'Paved highways, aqueducts, and civil wars transform the Roman Republic: Caesar conquers Gaul and reforms the calendar (July) before Augustus inaugurates imperial peace in 31 BCE.',
    gombrichHook:
      'Across Eurasia, Augustus’s Rome and Han China stood as two vast empires linked by silk.',
    simultaneousNote:
      'Parallel to the golden age of the Han Dynasty in China, where scholar-officials governed by competitive examinations and caravans carried silk westward toward the Mediterranean.',
  },
  {
    id: 'ev-ch16-good-news',
    chapterNumber: 16,
    title: 'The Good News: Jesus, Paul & Jerusalem (1–70 CE)',
    shortLabel: 'The Good News',
    year: 30,
    dateLabel: 'c. 1 – 70 CE',
    region: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests'],
    era: 'classical-world',
    summary:
      'Born under Augustus in Palestine, Jesus preaches mercy for the humble; Paul carries the Gospel along Roman roads despite Nero’s persecution (60 CE), before Titus razes Jerusalem (70 CE).',
    gombrichHook:
      'A quiet teaching for the poor and merciful outlasted Rome’s marble triumphs.',
    simultaneousNote:
      'While Paul traveled Roman stone highways and sea lanes across the Mediterranean, Han China was inventing rag paper and Buddhism was traveling the Silk Road out of India.',
  },
  {
    id: 'ev-ch17-constantine',
    chapterNumber: 17,
    title: 'The Roman Limes, Marcus Aurelius & Constantinople',
    shortLabel: 'Limes & Constantine',
    year: 313,
    dateLabel: '70 – 395 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests', 'religion-belief'],
    era: 'classical-world',
    summary:
      'Marcus Aurelius guards the Rhine–Danube Limes at Vienna; Constantine grants Christians freedom (313) and builds Constantinople before the Empire permanently divides East and West in 395 CE.',
    gombrichHook:
      'Rome’s center of gravity shifted steadily eastward toward the golden Bosphorus.',
    simultaneousNote:
      'As Constantine built a Christian capital on the Bosphorus, India entered the flourishing Gupta era of mathematics and art while steppe horsemen gathered beyond the Black Sea.',
  },
  {
    id: 'ev-ch18-storm',
    chapterNumber: 18,
    title: 'The Storm: Huns, Visigoths & Fall of Western Rome',
    shortLabel: 'Fall of West Rome',
    year: 476,
    dateLabel: '375 – 586 CE',
    region: 'mediterranean-europe',
    themes: ['trade-migrations', 'empires-conquests'],
    era: 'middle-ages',
    summary:
      'Deflected west by China’s Great Wall, Hun horsemen push Visigoths to sack Rome (410) until Odoacer ends the Western Empire (476); Justinian’s Constantinople shines in the East (527).',
    gombrichHook:
      'One domino struck at China’s northern border toppled Western Rome centuries later.',
    simultaneousNote:
      'While Western Rome fractured into Germanic kingdoms, Constantinople raised the luminous dome of Hagia Sophia (527) and Mayan cities were flourishing across Central America.',
  },
  {
    id: 'ev-ch19-monasteries',
    chapterNumber: 19,
    title: 'The Starry Night: Clovis, Monasteries & Boniface',
    shortLabel: 'Monasteries',
    year: 540,
    dateLabel: '496 – 754 CE',
    region: 'mediterranean-europe',
    themes: ['religion-belief', 'inventions-scripts'],
    era: 'middle-ages',
    summary:
      'Following St Benedict’s motto "Pray and work," monks farm forests and copy fragile Greek and Latin classics by candlelight while Clovis converts (496) and Boniface preaches north (754).',
    gombrichHook:
      'Not a pitch-dark age, but a starry night kept alight by quiet monastery scriptoria.',
    simultaneousNote:
      'During the exact centuries Benedictine monks copied manuscripts by hand in Europe, Islam was rising in Arabia (622) and China was reunifying into the brilliant Tang Dynasty.',
  },
  {
    id: 'ev-ch20-islam',
    chapterNumber: 20,
    title: 'Muhammad, Hegira & The Islamic Bridge of Learning',
    shortLabel: 'Islam & Learning',
    year: 622,
    dateLabel: '622 – 732 CE',
    region: 'egypt-near-east',
    themes: ['religion-belief', 'empires-conquests', 'inventions-scripts'],
    era: 'middle-ages',
    summary:
      'From the 622 Hegira, Islam spreads across Persia, Egypt, and Spain (halted 732 at Tours), carrying Chinese paper, Indian place-value numerals, and Aristotle into world scholarship.',
    gombrichHook:
      'Arab scholars linked the wisdom of China, India, and ancient Greece into one living conversation.',
    simultaneousNote:
      'While Baghdad and Córdoba translated Aristotle and spread Indian numerals, Tang China was enjoying golden-age poetry and Frankish Europe was turning toward Charlemagne.',
  },
  {
    id: 'ev-ch21-charlemagne',
    chapterNumber: 21,
    title: 'Charlemagne Crowned Emperor on Christmas Eve',
    shortLabel: 'Charlemagne',
    year: 800,
    dateLabel: '768 – 814 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'middle-ages',
    summary:
      'Charlemagne unites Western Europe, receives an elephant and water clock from Caliph Harun al-Rashid, and builds schools—before his heirs split the realm into three amid Viking raids.',
    gombrichHook:
      'A conqueror who struggled to learn to write himself so his empire could read.',
    simultaneousNote:
      'Caliph Harun al-Rashid’s Baghdad stood at the height of its splendor—sending Charlemagne a live elephant and chiming water clock—while Tang China flourished in the East.',
  },
  {
    id: 'ev-ch22-canossa',
    chapterNumber: 22,
    title: 'Tang Poets, Otto, Hastings & Barefoot at Canossa',
    shortLabel: 'Tang & Canossa',
    year: 1077,
    dateLabel: '955 – 1077 CE',
    region: 'south-east-asia',
    themes: ['empires-conquests', 'religion-belief'],
    era: 'middle-ages',
    summary:
      'Gombrich contrasts serene Tang/Song Chinese poetry with feudal Europe: Otto halts Magyars (955), Normans win Hastings (1066), and Emperor Henry IV stands barefoot in Canossa’s snow (1077).',
    gombrichHook:
      'Who rules Christendom—Pope Gregory VII’s spiritual keys or Emperor Henry IV’s sword?',
    simultaneousNote:
      'While Henry IV and Pope Gregory VII clashed over bishops at Canossa, Song China was already printing books with movable wood/clay type and perfecting magnetic compasses.',
  },
  {
    id: 'ev-ch23-crusades',
    chapterNumber: 23,
    title: 'Chivalrous Knights & The First Crusade (1096)',
    shortLabel: 'First Crusade',
    year: 1096,
    dateLabel: '1096 – 1200 CE',
    region: 'egypt-near-east',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    era: 'middle-ages',
    summary:
      'Knights trained in hill castles march east under Godfrey of Bouillon to Jerusalem in 1096—returning amazed by Eastern spices, fine medicine, and Arabic copies of Aristotle.',
    gombrichHook:
      'Knights marched east to fight and brought home Europe’s appetite for Eastern trade and science.',
    simultaneousNote:
      'As Crusader knights encountered refined cities in the Levant, Song China’s maritime merchants traded across the Indian Ocean and Angkor Wat was rising in Southeast Asia.',
  },
  {
    id: 'ev-ch24-coinage-mongols',
    chapterNumber: 24,
    title: 'Coinage Cities, Magna Carta & Mongol Steppe Riders',
    shortLabel: 'Coins & Mongols',
    year: 1241,
    dateLabel: '1152 – 1273 CE',
    region: 'south-east-asia',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'middle-ages',
    summary:
      'Coined money empowers Italian cities against Barbarossa and Frederick II; England seals Magna Carta (1215); Genghis Khan’s Mongols ride from China to Breslau (1241); Rudolf restores order (1273).',
    gombrichHook:
      'Portable coins—and sweeping steppe horsemen—shook the feudal world from both sides.',
    simultaneousNote:
      'In the same decades Magna Carta curbed England’s king and Italian towns minted gold florins, Mongol horsemen connected China, Persia, and Eastern Europe across one steppe highway.',
  },
  {
    id: 'ev-ch25-cities-guilds',
    chapterNumber: 25,
    title: 'Free Cities, Craft Guilds, Cathedrals & Joan of Arc',
    shortLabel: 'Cities & Guilds',
    year: 1348,
    dateLabel: '1250 – 1450 CE',
    region: 'mediterranean-europe',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    era: 'middle-ages',
    summary:
      '"City air brings freedom": craft guilds raise Gothic cathedrals, universities open in Paris and Prague (1348), and Joan of Arc rallies France during the Hundred Years War (1431).',
    gombrichHook:
      'Behind walled city gates, independent artisans and merchants forged a new middle class.',
    simultaneousNote:
      'While Gothic spires rose in Europe and Prague opened its university, Mali’s Timbuktu thrived in West Africa, Ming China launched treasure fleets, and the Aztecs founded Tenochtitlán.',
  },
  {
    id: 'ev-ch26-gutenberg',
    chapterNumber: 26,
    title: 'Florence Renaissance, Gutenberg Press & Gunpowder',
    shortLabel: 'Gutenberg 1450',
    year: 1450,
    dateLabel: '1420 – 1519 CE',
    region: 'mediterranean-europe',
    themes: ['inventions-scripts', 'empires-conquests'],
    era: 'discovery-reform',
    summary:
      'Leonardo da Vinci studies nature with his own eyes in Florence while Gutenberg’s movable metal type (c. 1450) multiplies books overnight and gunpowder cannons end armored knighthood.',
    gombrichHook:
      'Reusable cast-metal letters turned rare monastery treasures into printed books for all.',
    simultaneousNote:
      'Just as Gutenberg’s Mainz press printed its first Bibles, Ottoman armies took Constantinople (1453) and the Inca Empire expanded stone roads across the Andes.',
  },
  {
    id: 'ev-ch27-columbus',
    chapterNumber: 27,
    title: 'Compass Voyages: Columbus (1492) & Cortez in Mexico',
    shortLabel: 'Columbus 1492',
    year: 1492,
    dateLabel: '1492 – 1519 CE',
    region: 'americas-global',
    themes: ['trade-migrations', 'empires-conquests', 'inventions-scripts'],
    era: 'discovery-reform',
    summary:
      'Guided by the Chinese compass, Portugal sails around Africa to India while Columbus sails west in 1492—opening the Americas and Cortez’s tragic 1519 conquest of Montezuma’s Mexico.',
    gombrichHook:
      'Columbus died believing he had found India, never realizing he had reached an entire New World.',
    simultaneousNote:
      'Unfolded during Leonardo da Vinci’s lifetime in Italy, the Ming Dynasty in China, and just twenty-five years before Martin Luther posted his 95 Theses in Wittenberg.',
  },
  {
    id: 'ev-ch28-luther',
    chapterNumber: 28,
    title: 'Martin Luther’s 95 Theses & The Reformation',
    shortLabel: 'Reformation 1517',
    year: 1517,
    dateLabel: '1517 – 1533 CE',
    region: 'mediterranean-europe',
    themes: ['religion-belief', 'inventions-scripts'],
    era: 'discovery-reform',
    summary:
      'Protesting indulgences in 1517, Luther stands firm at Worms (1521) and translates the Bible into German—sparking the Reformation alongside Zwingli, Calvin, and Henry VIII.',
    gombrichHook:
      'Printing carried Luther’s pamphlets further in weeks than earlier reformers traveled in decades.',
    simultaneousNote:
      'While Luther’s printed Bibles reshaped Europe, Cortez was marching on Tenochtitlán (1519), Magellan’s crew circumnavigated the globe, and Babur founded India’s Mughal Empire (1526).',
  },
  {
    id: 'ev-ch29-armada',
    chapterNumber: 29,
    title: 'Jesuits, Wars of Religion & The Spanish Armada',
    shortLabel: 'Armada 1588',
    year: 1588,
    dateLabel: '1540 – 1588 CE',
    region: 'americas-global',
    themes: ['religion-belief', 'empires-conquests', 'trade-migrations'],
    era: 'discovery-reform',
    summary:
      'Ignatius of Loyola’s Jesuits (1540) and Council of Trent renew Catholicism amid tragic religious wars, until Elizabeth I’s fleet breaks Spain’s Armada (1588) and launches global East India trade.',
    gombrichHook:
      'Ocean trade shifted decisively from Spain toward English and Dutch merchant companies.',
    simultaneousNote:
      'While England and Spain clashed in the Channel, Emperor Akbar championed religious tolerance in Mughal India and Japan was unifying before the Tokugawa shogunate.',
  },
  {
    id: 'ev-ch30-galileo',
    chapterNumber: 30,
    title: 'Thirty Years War & Galileo’s Mathematical Nature',
    shortLabel: 'Galileo 1632',
    year: 1632,
    dateLabel: '1618 – 1648 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests', 'inventions-scripts', 'philosophy-ideas'],
    era: 'discovery-reform',
    summary:
      'While the Thirty Years War devastates Germany (1618–1648) amid witch hunts, Galileo proves nature obeys mathematical laws—whispering "And yet it moves!" in 1632.',
    gombrichHook:
      'In Europe’s darkest war, telescopes and experiments sparked the birth of modern science.',
    simultaneousNote:
      'During the Thirty Years War, English settlers established Massachusetts, Shah Jahan began the Taj Mahal in India (1632), and the Qing Dynasty replaced the Ming in China (1644).',
  },
  {
    id: 'ev-ch31-versailles',
    chapterNumber: 31,
    title: 'An Unlucky King & A Lucky King: Charles I & Louis XIV',
    shortLabel: 'Charles I & Louis XIV',
    year: 1661,
    dateLabel: '1649 – 1715 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'discovery-reform',
    summary:
      'England executes Charles I (1649) and secures Parliament’s power after Cromwell, while France’s "Sun King" Louis XIV builds glittering Versailles and claims "I am the state."',
    gombrichHook:
      'Two neighboring kingdoms took opposite roads: constitutional Parliament in England, dazzling absolutism in France.',
    simultaneousNote:
      'As Louis XIV held court at Versailles, the Ottoman Empire besieged Vienna (1683), Isaac Newton published gravity’s laws (1687), and Qing Emperor Kangxi ruled China.',
  },
  {
    id: 'ev-ch32-looking-east',
    chapterNumber: 32,
    title: 'Meanwhile, Looking Eastwards: Vienna (1683) & Peter the Great',
    shortLabel: 'Vienna & Peter',
    year: 1683,
    dateLabel: '1683 – 1725 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'discovery-reform',
    summary:
      'Polish King Sobieski relieves Vienna from the Turkish siege in 1683 while Tsar Peter the Great learns shipbuilding incognito in Holland, defeats Sweden (1709), and builds St Petersburg (1703).',
    gombrichHook:
      'Peter sheared boyars’ beards and cut a "window to Europe" on the marshy Baltic coast.',
    simultaneousNote:
      'While Russia opened westward toward Europe, French and British trading companies competed fiercely across India and North America.',
  },
  {
    id: 'ev-ch33-enlightenment',
    chapterNumber: 33,
    title: 'A Truly New Age: Enlightenment & 1776 Independence',
    shortLabel: 'Enlightenment 1776',
    year: 1776,
    dateLabel: '1740 – 1789 CE',
    region: 'americas-global',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    era: 'revolutions-modern',
    summary:
      'Tolerance, Reason, and Humanity inspire reforms under Frederick the Great and Joseph II—and take democratic legal shape in Benjamin Franklin’s 1776 United States.',
    gombrichHook:
      'For the first time, Enlightenment rights became the founding charter of an independent nation.',
    simultaneousNote:
      'As American colonists declared independence in 1776, James Watt’s steam engine was entering British workshops and Mozart was composing operas in Vienna.',
  },
  {
    id: 'ev-ch34-french-rev',
    chapterNumber: 34,
    title: 'A Very Violent Revolution: Bastille (1789) & Terror',
    shortLabel: 'French Rev. 1789',
    year: 1789,
    dateLabel: '1789 – 1794 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests', 'philosophy-ideas'],
    era: 'revolutions-modern',
    summary:
      'Crushed by debt and privilege, Paris storms the Bastille on 14 July 1789 declaring Liberty, Equality, and Fraternity—before fear and war pull the revolution into Robespierre’s Reign of Terror.',
    gombrichHook:
      'A noble dream of liberty turned fiercely violent when revolutionaries sought to force virtue by the guillotine.',
    simultaneousNote:
      'In the exact year Paris stormed the Bastille (1789), George Washington was inaugurated first U.S. President and the Haitian Revolution soon erupted across the Atlantic.',
  },
  {
    id: 'ev-ch35-napoleon',
    chapterNumber: 35,
    title: 'The Last Conqueror: Napoleon, Code & Waterloo',
    shortLabel: 'Napoleon 1804–15',
    year: 1805,
    dateLabel: '1799 – 1815 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'revolutions-modern',
    summary:
      'Corsican officer Napoleon crowns himself Emperor (1804), spreads the equal Code Napoléon across Europe, freezes in Russia’s 1812 retreat, and falls at Waterloo (1815) before the Congress of Vienna.',
    gombrichHook:
      'Napoleon’s clear Code Napoléon outlived every throne and border he won on the battlefield.',
    simultaneousNote:
      'While Napoleon redrew Europe’s map, Robert Fulton steamed up the Hudson River (1807), Latin America launched independence wars, and Britain outlawed the Atlantic slave trade (1807).',
  },
  {
    id: 'ev-ch36-steam',
    chapterNumber: 36,
    title: 'Men and Machines: Steam, Railways, Telegraph & 1848',
    shortLabel: 'Men & Machines',
    year: 1825,
    dateLabel: '1769 – 1848 CE',
    region: 'mediterranean-europe',
    themes: ['inventions-scripts', 'trade-migrations', 'philosophy-ideas'],
    era: 'revolutions-modern',
    summary:
      'Watt’s steam engine, Stephenson’s railway (1825), and Morse’s telegraph (1837) replace guild workshops with noisy factories, sparking Liberalism and Karl Marx’s 1848 Manifesto.',
    gombrichHook:
      'For the first time in history, humanity traveled faster than a galloping horse.',
    simultaneousNote:
      'As iron rails webbed Britain and continental Europe, steamships carried Western trade and gunboats directly to China’s ports and Tokyo Bay.',
  },
  {
    id: 'ev-ch37-across-seas',
    chapterNumber: 37,
    title: 'Across the Seas: Opium War, Japan & Lincoln',
    shortLabel: 'Asia & Lincoln',
    year: 1861,
    dateLabel: '1839 – 1865 CE',
    region: 'south-east-asia',
    themes: ['trade-migrations', 'empires-conquests'],
    era: 'revolutions-modern',
    summary:
      'British gunboats humble China (1839), Japan swiftly modernizes under the Mikado (1850s+), and Abraham Lincoln preserves the American Union and abolishes slavery (1861–1865).',
    gombrichHook:
      'Steamships and telegraphs tied Europe, China, Japan, and America into one breathless story.',
    simultaneousNote:
      'At the exact same moment Lincoln fought the U.S. Civil War and Japan built railways, Russia freed its serfs (1861) and Cavour and Garibaldi were uniting Italy (Ch. 38).',
  },
  {
    id: 'ev-ch38-italy-germany',
    chapterNumber: 38,
    title: 'Two New States: Italy & Bismarck’s German Empire',
    shortLabel: 'Italy & Germany',
    year: 1871,
    dateLabel: '1859 – 1871 CE',
    region: 'mediterranean-europe',
    themes: ['empires-conquests'],
    era: 'revolutions-modern',
    summary:
      'While Tsar Alexander II frees Russian serfs (1861), Garibaldi unites Italy and Bismarck’s "blood and iron" politics forge the German Empire at Versailles in 1871.',
    gombrichHook:
      'Two brand-new European nation-states entered an increasingly tense industrial race.',
    simultaneousNote:
      'In the same years Italy and Germany unified, Japan completed its Meiji Restoration (1868), the Suez Canal opened (1869), and the U.S. joined coasts by transcontinental railroad.',
  },
  {
    id: 'ev-ch39-ww1',
    chapterNumber: 39,
    title: 'Dividing Up the World & World War I (1914–1918)',
    shortLabel: 'World War I',
    year: 1914,
    dateLabel: '1880 – 1918 CE',
    region: 'americas-global',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'revolutions-modern',
    summary:
      'Industrial overproduction fuels a global scramble for colonies until 1914 Sarajevo ignites trench warfare, poison gas, tanks, and the 1917 Russian Revolution.',
    gombrichHook:
      'Gombrich closes his 1935 view looking down on time’s winding river from an aeroplane.',
    simultaneousNote:
      'Armies from Europe, Africa, India, Australia, and North America fought across land, sea, and sky—turning a European crisis into the first truly global war.',
  },
  {
    id: 'ev-ch40-looking-back',
    chapterNumber: 40,
    title: 'Looking Back: WWII, Medicine & 1989 Berlin Wall',
    shortLabel: '1918–1989 CE',
    year: 1989,
    dateLabel: '1918 – 1989 CE',
    region: 'americas-global',
    themes: ['philosophy-ideas', 'inventions-scripts', 'empires-conquests'],
    era: 'revolutions-modern',
    summary:
      'Reflecting on the century he lived through, Gombrich confronts WWII, the Holocaust, and nuclear weapons, yet points to medical miracles, 1989’s fall of the Berlin Wall, and international compassion as hope.',
    gombrichHook:
      'Hatred brought humanity’s darkest hour; tolerance and cross-border help remain our hope.',
    simultaneousNote:
      'Across a globe that had grown from 2 to 4.5 billion people, colonialism gave way to independent nations in Asia and Africa while live satellites linked every continent in seconds.',
  },
];

/**
 * 14 milestones for the Korea module (1 per chapter) across its 4 lanes:
 * Peninsula Politics, Culture and Ideas, War and Foreign Powers, Religion and Society.
 */
export const KOREA_TIMELINE_EVENTS: ReadonlyArray<TimelineEvent> = [
  {
    id: 'kr-ev-01-gojoseon',
    chapterNumber: 1,
    title: 'Gojoseon and Dangun',
    shortLabel: 'Gojoseon & Dangun',
    year: -2333,
    dateLabel: '2333 BCE (traditional) – 108 BCE',
    region: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief'],
    era: 'kr-ancient-three-kingdoms',
    summary:
      'Bronze Age dolmen builders and iron-working Gojoseon formed Korea’s earliest state; medieval chronicles linked its origin to Dangun in 2333 BCE (traditional, not verified).',
    gombrichHook:
      'Thousands of stone dolmens across Korea still mark Bronze Age community leadership.',
    simultaneousNote:
      'During Gojoseon’s archaeological bronze and iron heyday (1000–108 BCE), China moved from Zhou through Qin unification to Han Emperor Wu.',
  },
  {
    id: 'kr-ev-02-han-commanderies',
    chapterNumber: 2,
    title: 'Han Commanderies and the Proto-Three Kingdoms',
    shortLabel: 'Lelang & Samhan',
    year: -108,
    dateLabel: '108 BCE – 1st century BCE',
    region: 'war-foreign-powers',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    era: 'kr-ancient-three-kingdoms',
    summary:
      'Han China conquered Gojoseon and set up Lelang near Pyongyang, inadvertently transmitting writing and administration to rising southern Samhan leagues and Buyeo.',
    gombrichHook:
      'Southern Byeonhan traded iron ingots as currency to both Han outposts and early Japan.',
    simultaneousNote:
      'While Lelang stood near Pyongyang, Han China opened the Silk Road and Rome expanded across the Mediterranean.',
  },
  {
    id: 'kr-ev-03-three-kingdoms',
    chapterNumber: 3,
    title: 'Three Kingdoms: Goguryeo, Baekje, Silla, and Gaya',
    shortLabel: 'Three Kingdoms',
    year: 372,
    dateLabel: '57 BCE – 668 CE',
    region: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief', 'inventions-scripts'],
    era: 'kr-ancient-three-kingdoms',
    summary:
      'Goguryeo, Baekje, Silla, and the Gaya confederacy competed across seven centuries while adopting Buddhism, gold-crown artistry, and mountain fortifications.',
    gombrichHook:
      'Baekje carried Buddhism and architecture to Japan while Goguryeo shattered Sui China’s 612 invasion.',
    simultaneousNote:
      'While Silla built Cheomseongdae observatory in 630s Gyeongju, Tang China welcomed Syriac Christians to Chang’an (635 CE).',
  },
  {
    id: 'kr-ev-04-unified-silla',
    chapterNumber: 4,
    title: 'Unification under Silla and Balhae in the North',
    shortLabel: 'Unified Silla & Balhae',
    year: 668,
    dateLabel: '668 – 935 CE',
    region: 'peninsula-politics',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    era: 'kr-silla-goryeo',
    summary:
      'Silla defeated Baekje and Goguryeo, expelled Tang armies (676), and raised Seokguram and Bulguksa in Gyeongju while Goguryeo heirs founded Balhae in the north (698).',
    gombrichHook:
      'Bulguksa Temple preserved the Pure Light Dharani Sutra—the oldest surviving woodblock-printed scroll.',
    simultaneousNote:
      'During Silla’s golden age in Gyeongju, Tang Chang’an flourished as Eurasia’s cosmopolitan capital and erected the Xi’an Stele (781).',
  },
  {
    id: 'kr-ev-05-goryeo',
    chapterNumber: 5,
    title: 'Goryeo: Celadon, Tripitaka & Metal Movable Type',
    shortLabel: 'Goryeo Dynasty',
    year: 1234,
    dateLabel: '918 – 1392 CE',
    region: 'culture-ideas',
    themes: ['inventions-scripts', 'religion-belief', 'empires-conquests'],
    era: 'kr-silla-goryeo',
    summary:
      'From Kaesong, Goryeo achieved jade-green inlaid celadon, carved the 81,000-block Tripitaka Koreana against Mongol invasions, and pioneered cast metal movable type in the early 13th century.',
    gombrichHook:
      'Foreign merchants at Kaesong’s port gave the world the name “Korea” from Goryeo.',
    simultaneousNote:
      'Goryeo’s early 13th-century bronze movable type and 1377 Jikji preceded Gutenberg’s press while Yuan Mongols linked Kaesong to Beijing.',
  },
  {
    id: 'kr-ev-06-joseon',
    chapterNumber: 6,
    title: 'Joseon, a Confucian Kingdom',
    shortLabel: 'Confucian Joseon',
    year: 1392,
    dateLabel: '1392 – 1897 CE',
    region: 'religion-society',
    themes: ['philosophy-ideas', 'empires-conquests', 'religion-belief'],
    era: 'kr-joseon',
    summary:
      'Yi Seong-gye founded Joseon and built Hanseong (Seoul), replacing Buddhist patronage with Zhu Xi Neo-Confucian exams, censorial checks, and Veritable Records.',
    gombrichHook:
      'Independent royal historians kept daily records that even the king could not read or alter.',
    simultaneousNote:
      'Joseon’s 1392 founding followed Ming China’s 1368 restoration by twenty-four years, opening centuries of Neo-Confucian scholarship across both realms.',
  },
  {
    id: 'kr-ev-07-sejong-hangul',
    chapterNumber: 7,
    title: 'King Sejong and Hangul (Proclaimed 1446)',
    shortLabel: 'Sejong & Hangul',
    year: 1446,
    dateLabel: '1418 – 1450 CE · Hangul 1446',
    region: 'culture-ideas',
    themes: ['inventions-scripts', 'philosophy-ideas'],
    era: 'kr-joseon',
    summary:
      'King Sejong invented Hangul (proclaimed 1446)—a scientific phonetic alphabet whose letter shapes mirror the tongue and lips—alongside nationwide rain gauges and water clocks.',
    gombrichHook:
      'Designed out of compassion so ordinary villagers and women could read and write Korean easily.',
    simultaneousNote:
      'In the exact decade King Sejong proclaimed Hangul (1446), Johannes Gutenberg was perfecting his printing press in Mainz, Germany.',
  },
  {
    id: 'kr-ev-08-imjin-war',
    chapterNumber: 8,
    title: 'Imjin War and Admiral Yi Sun-sin',
    shortLabel: 'Imjin War & Yi Sun-sin',
    year: 1592,
    dateLabel: '1592 – 1598 CE',
    region: 'war-foreign-powers',
    themes: ['empires-conquests', 'inventions-scripts'],
    era: 'kr-joseon',
    summary:
      'Admiral Yi Sun-sin’s undefeated navy, turtle ships, Korean Righteous Armies, and Ming Chinese relief forces defeated Toyotomi Hideyoshi’s seven-year Japanese invasion.',
    gombrichHook:
      'Yi’s 1592 victory at Hansan Island and 1597 miracle at Myeongnyang severed Japanese sea supplies.',
    simultaneousNote:
      'As Ming China marched troops into Korea to repel Hideyoshi, Jesuit Matteo Ricci was translating European science and maps in Ming China.',
  },
  {
    id: 'kr-ev-09-isolation-opening',
    chapterNumber: 9,
    title: 'Isolation, Reform, and Opening',
    shortLabel: 'Silhak & Opening',
    year: 1784,
    dateLabel: '1637 – 1897 CE',
    region: 'religion-society',
    themes: ['philosophy-ideas', 'religion-belief', 'trade-migrations'],
    era: 'kr-joseon',
    summary:
      'Behind tight seclusion, Silhak reformers, Korea’s self-started 1784 Catholic community, martyrs like Andrew Kim Taegon (1846), and Donghak peasants reshaped society before unequal treaties opened Korea after 1876.',
    gombrichHook:
      'Korean scholars founded their Catholic community from Chinese books before any foreign priest arrived.',
    simultaneousNote:
      'Qing China’s defeat in the Opium Wars (1839–1860) alarmed Joseon rulers, fueling both strict seclusion and urgent reform debates.',
  },
  {
    id: 'kr-ev-10-korean-empire',
    chapterNumber: 10,
    title: 'Korean Empire and the End of Joseon',
    shortLabel: 'Korean Empire',
    year: 1897,
    dateLabel: '1897 – 1910 CE',
    region: 'peninsula-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'inventions-scripts'],
    era: 'kr-empire-colonial',
    summary:
      'Emperor Gojong proclaimed the Great Korean Empire (1897) and civic activists launched Hangul newspapers, but Japan imposed a 1905 protectorate and annexed Korea in 1910.',
    gombrichHook:
      'The 1907 Hague secret mission and Pyongyang Revival unfolded in the very year Japan forced Gojong’s abdication.',
    simultaneousNote:
      'As Korea lost sovereignty in 1910, China’s Qing Empire was one year away from collapsing in the 1911 Xinhai Revolution.',
  },
  {
    id: 'kr-ev-11-japanese-rule',
    chapterNumber: 11,
    title: 'Japanese Rule',
    shortLabel: 'Japanese Rule',
    year: 1910,
    dateLabel: '1910 – 1945 CE',
    region: 'war-foreign-powers',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'kr-empire-colonial',
    summary:
      'Thirty-five years of colonial governance moved from military policing to surveillance and harsh wartime assimilation—suppressing Korean language and mobilizing millions for Japan’s war.',
    gombrichHook:
      'Colonial railways served imperial extraction while Koreans defended their identity through language and schools.',
    simultaneousNote:
      'Colonial mobilization escalated sharply after Japan invaded mainland China in 1937 and entered the Pacific War in 1941.',
  },
  {
    id: 'kr-ev-12-march-first',
    chapterNumber: 12,
    title: 'March First Movement and Independence',
    shortLabel: 'March First (1919)',
    year: 1919,
    dateLabel: '1919 – 1945 CE',
    region: 'religion-society',
    themes: ['philosophy-ideas', 'religion-belief', 'empires-conquests'],
    era: 'kr-empire-colonial',
    summary:
      'Two million Koreans joined peaceful March 1, 1919 independence demonstrations led by religious and student leaders, birthing the republican Provisional Government in Shanghai.',
    gombrichHook:
      'Cheondogyo, Christian, and Buddhist signers united to proclaim a democratic Korean republic.',
    simultaneousNote:
      'Korea’s March 1, 1919 demonstrations directly preceded and inspired China’s May Fourth student movement two months later.',
  },
  {
    id: 'kr-ev-13-division-war',
    chapterNumber: 13,
    title: 'Division and the Korean War',
    shortLabel: 'Korean War (1950–53)',
    year: 1950,
    dateLabel: '1945 – 1953 CE',
    region: 'war-foreign-powers',
    themes: ['empires-conquests', 'philosophy-ideas'],
    era: 'kr-modern-korea',
    summary:
      'Post-1945 Allied division at the 38th parallel hardened into two states in 1948; North Korea’s 1950 invasion triggered a devastating three-year international war halted by the 1953 DMZ armistice.',
    gombrichHook:
      'A temporary 1945 surrender line became the Cold War’s most enduring frontier.',
    simultaneousNote:
      'Newly proclaimed People’s Republic of China armies crossed the Yalu in late 1950, turning the peninsula into the Cold War’s hottest flashpoint.',
  },
  {
    id: 'kr-ev-14-miracle-democracy',
    chapterNumber: 14,
    title: 'Miracle on the Han and Democratisation',
    shortLabel: 'Han Miracle & 1987',
    year: 1987,
    dateLabel: '1953 – 1987 CE',
    region: 'peninsula-politics',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    era: 'kr-modern-korea',
    summary:
      'From postwar ruins, South Korea achieved breathtaking industrial growth while students, workers, and churches struggled across Gwangju (1980) to win direct democracy in June 1987.',
    gombrichHook:
      'Economic transformation and hard-won constitutional democracy converged on the eve of the 1988 Seoul Olympics.',
    simultaneousNote:
      'South Korea’s June 1987 Democratic Uprising unfolded during the same late-Cold War decade as Deng’s reforms in China and Europe’s 1989 transformations.',
  },
];

/**
 * 16 milestones for the Church History module (1 per chapter) across its 4 lanes:
 * Doctrine and Councils, Empire and Politics, Missions and Expansion, Reform and Renewal.
 */
export const CHURCH_TIMELINE_EVENTS: ReadonlyArray<TimelineEvent> = [
  {
    id: 'ch-ev-01-pentecost',
    chapterNumber: 1,
    title: 'Pentecost and the Early Church',
    shortLabel: 'Pentecost & Early Church',
    year: 33,
    dateLabel: 'c. 30 – 100 CE',
    region: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'inventions-scripts'],
    era: 'ch-early-imperial',
    summary:
      'From Jerusalem house gatherings to Antioch and Paul’s letters, Jesus’s followers opened the movement to Gentiles and preserved the Gospels in compact codex books.',
    gombrichHook:
      'Roman stone roads and common Greek turned a small Galilean fellowship into an inter-city network.',
    simultaneousNote:
      'As Paul wrote letters across the Roman Mediterranean, Eastern Han China was thriving in Luoyang and inventing papermaking.',
  },
  {
    id: 'ch-ev-02-persecution',
    chapterNumber: 2,
    title: 'Persecution and Martyrs',
    shortLabel: 'Persecution & Martyrs',
    year: 203,
    dateLabel: '100 – 313 CE',
    region: 'empire-politics',
    themes: ['religion-belief', 'empires-conquests', 'philosophy-ideas'],
    era: 'ch-early-imperial',
    summary:
      'Sporadic local trials and later empire-wide crackdowns under Decius and Diocletian tested Christians, yet apologists, care for plague victims, and martyrdom strengthened the church.',
    gombrichHook:
      'Perpetua’s 203 CE prison diary in Carthage remains one of antiquity’s earliest surviving texts by a woman.',
    simultaneousNote:
      'During the third-century Roman crisis and persecutions, Han China fractured into the Three Kingdoms while Buddhism spread along the Silk Road.',
  },
  {
    id: 'ch-ev-03-constantine',
    chapterNumber: 3,
    title: 'Constantine and the Christian Empire',
    shortLabel: 'Constantine (313 CE)',
    year: 313,
    dateLabel: '313 – 380 CE',
    region: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief'],
    era: 'ch-early-imperial',
    summary:
      'The 313 Edict of Milan legalized Christianity, Constantine dedicated Constantinople (330), and Theodosius I made Nicene Christianity the official Roman state faith in 380.',
    gombrichHook:
      'Imperial protection built grand basilicas while tangling church and state for a millennium.',
    simultaneousNote:
      'In the exact year of the Edict of Milan (313 CE), Korean Goguryeo conquered Han China’s Lelang commandery near Pyongyang.',
  },
  {
    id: 'ch-ev-04-councils',
    chapterNumber: 4,
    title: 'Councils: Nicaea 325 and Chalcedon 451',
    shortLabel: 'Nicaea & Chalcedon',
    year: 325,
    dateLabel: '325 – 451 CE',
    region: 'doctrine-councils',
    themes: ['philosophy-ideas', 'religion-belief'],
    era: 'ch-early-imperial',
    summary:
      'Ecumenical councils at Nicaea (325), Constantinople (381), Ephesus (431), and Chalcedon (451) forged classic Trinitarian and Christological creeds—while sparking early Eastern splits.',
    gombrichHook:
      'One Greek word—homoousios (“of one substance”)—defined Christian monotheism for seventeen centuries.',
    simultaneousNote:
      'As bishops debated Christ’s natures at Chalcedon (451), Northern Wei artisans in China were preparing to carve the monumental Yungang Buddhist caves.',
  },
  {
    id: 'ch-ev-05-monasticism',
    chapterNumber: 5,
    title: 'Monasticism and the Desert Fathers',
    shortLabel: 'Desert & Benedict',
    year: 530,
    dateLabel: '300 – 600 CE',
    region: 'reform-renewal',
    themes: ['religion-belief', 'inventions-scripts', 'philosophy-ideas'],
    era: 'ch-monastic-eastern',
    summary:
      'Desert hermits like Anthony, communal organizers like Pachomius and Basil, and Benedict of Nursia’s humane Rule created monasteries that saved books, clinics, and prayer across dark centuries.',
    gombrichHook:
      'Seeking simplicity after Constantine’s wealth, monks became the librarians and nurses of early medieval Europe.',
    simultaneousNote:
      'Just as Benedict wrote his Rule in Italy (c. 530), Silla formally recognized Buddhism in Korea (527) and Sui was preparing to reunite China.',
  },
  {
    id: 'ch-ev-06-east-silkroad',
    chapterNumber: 6,
    title: 'The Church in the East: Syria, Egypt, Ethiopia & Silk Road',
    shortLabel: 'Silk Road & Xi’an',
    year: 635,
    dateLabel: '400 – 800 CE',
    region: 'missions-expansion',
    themes: ['trade-migrations', 'religion-belief', 'inventions-scripts'],
    era: 'ch-monastic-eastern',
    summary:
      'Flourishing African and Asian churches—Coptic Egypt, Aksum Ethiopia, Syriac Mesopotamia, and India—sent Church of the East missionaries along the Silk Road to Tang Chang’an (635; Xi’an Stele 781).',
    gombrichHook:
      'A cross rising from a lotus blossom on the 781 Xi’an Stele captured Christianity’s first Tang Chinese chapter.',
    simultaneousNote:
      'When Bishop Alopen entered Tang Chang’an in 635 CE, Silla, Baekje, and Goguryeo were contending in Korea while Tang Taizong welcomed Silk Road faiths.',
  },
  {
    id: 'ch-ev-07-medieval-papacy',
    chapterNumber: 7,
    title: 'The Medieval Church and the Papacy',
    shortLabel: 'Medieval Papacy',
    year: 800,
    dateLabel: '800 – 1054 CE',
    region: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief', 'inventions-scripts'],
    era: 'ch-medieval-schism',
    summary:
      'Charlemagne’s Christmas 800 coronation forged Western Christendom while Cyril and Methodius brought Slavonic scripture to Eastern Europe and Cluny sparked papal reform.',
    gombrichHook:
      'Cyril and Methodius invented an alphabet so Slavic peoples could worship in their own tongue.',
    simultaneousNote:
      'While Charlemagne revived Latin scriptoria in Europe (800), Tang China was inventing woodblock book printing and Silla thrived in Gyeongju.',
  },
  {
    id: 'ch-ev-08-schism-crusades',
    chapterNumber: 8,
    title: 'East-West Schism (1054) and the Crusades',
    shortLabel: '1054 Schism & Crusades',
    year: 1054,
    dateLabel: '1054 – 1291 CE',
    region: 'empire-politics',
    themes: ['religion-belief', 'empires-conquests', 'trade-migrations'],
    era: 'ch-medieval-schism',
    summary:
      'Mutual excommunications in 1054 divided Catholic Rome and Orthodox Constantinople, while the Crusades (1095–1291)—above all the 1204 sack of Constantinople—deepened the East-West wound.',
    gombrichHook:
      'Francis of Assisi modeled a peaceful alternative by crossing Crusader lines unarmed to talk with Sultan al-Kamil.',
    simultaneousNote:
      'As Rome and Constantinople split in 1054, Song China was inventing paper money, compass navigation, and ceramic movable type.',
  },
  {
    id: 'ch-ev-09-scholasticism',
    chapterNumber: 9,
    title: 'Scholasticism and Reform before the Reformation',
    shortLabel: 'Aquinas, Wycliffe & Hus',
    year: 1294,
    dateLabel: '1200 – 1517 CE',
    region: 'doctrine-councils',
    themes: ['philosophy-ideas', 'religion-belief', 'inventions-scripts'],
    era: 'ch-medieval-schism',
    summary:
      'Franciscans (reaching Yuan Beijing in 1294) and Thomas Aquinas renewed medieval learning, while papal crises stirred pre-Reformation voices Wycliffe, Jan Hus, and Erasmus’s printed Greek Testament.',
    gombrichHook:
      'Erasmus wished the farmer could sing scripture behind the plow in his own language.',
    simultaneousNote:
      'In 1294, Franciscan John of Montecorvino reached Kublai Khan’s Beijing just as Goryeo Korea and Yuan China linked Eurasia.',
  },
  {
    id: 'ch-ev-10-reformation',
    chapterNumber: 10,
    title: 'The Reformation: Luther, Calvin & English Reformation',
    shortLabel: 'The Reformation (1517)',
    year: 1517,
    dateLabel: '1517 – 1600 CE',
    region: 'reform-renewal',
    themes: ['religion-belief', 'inventions-scripts', 'philosophy-ideas'],
    era: 'ch-reformation-missions',
    summary:
      'Luther’s 1517 protest powered by printing sparked Lutheran, Calvinist/Reformed, Radical Anabaptist, and Anglican traditions centered on vernacular Bibles and grace.',
    gombrichHook:
      'Printing turned a local Wittenberg academic debate into a continental religious earthquake in weeks.',
    simultaneousNote:
      'In 1517, Ming China’s philosopher Wang Yangming was reshaping Confucian thought while Joseon Korea flourished under Neo-Confucian academies.',
  },
  {
    id: 'ch-ev-11-counter-reformation',
    chapterNumber: 11,
    title: 'Counter-Reformation and the Council of Trent',
    shortLabel: 'Trent & Jesuits',
    year: 1545,
    dateLabel: '1545 – 1700 CE',
    region: 'doctrine-councils',
    themes: ['religion-belief', 'philosophy-ideas', 'empires-conquests'],
    era: 'ch-reformation-missions',
    summary:
      'The Council of Trent reformed seminaries and defined Catholic doctrine, while Ignatius of Loyola’s Jesuits and Teresa of Ávila revitalized education, mysticism, and global missions.',
    gombrichHook:
      'After thirty years of German religious war, the 1648 Peace of Westphalia ended Europe’s confessional wars.',
    simultaneousNote:
      'As the Council of Trent wrapped up (1563), Ming China was absorbing global silver and Joseon Korea stood decades away from the Imjin War.',
  },
  {
    id: 'ch-ev-12-missions-colonial',
    chapterNumber: 12,
    title: 'Missions and Colonial Expansion',
    shortLabel: 'Global Missions & Ricci',
    year: 1601,
    dateLabel: '1500 – 1800 CE',
    region: 'missions-expansion',
    themes: ['trade-migrations', 'religion-belief', 'empires-conquests'],
    era: 'ch-reformation-missions',
    summary:
      'Ocean empires spread Christianity to the Americas and Asia amid colonial tensions; Las Casas defended Indigenous rights, Matteo Ricci engaged Ming Beijing (1601), and his books sparked Korea’s 1784 church.',
    gombrichHook:
      'Korean scholar Yi Seung-hun brought Catholic baptism home from Qing Beijing in 1784 without foreign missionaries.',
    simultaneousNote:
      'Matteo Ricci entered Ming Beijing (1601) three years after Korea defeated the Imjin invasions, bridging Chinese and Korean scholarly worlds.',
  },
  {
    id: 'ch-ev-13-revivals',
    chapterNumber: 13,
    title: 'Revivals and the Evangelical Movement',
    shortLabel: 'Revivals & Abolition',
    year: 1739,
    dateLabel: '1700 – 1900 CE',
    region: 'reform-renewal',
    themes: ['religion-belief', 'philosophy-ideas', 'trade-migrations'],
    era: 'ch-modern-global',
    summary:
      'Pietism, Wesley’s Methodism, and the Great Awakenings ignited personal renewal, Black independent churches, British abolition of slavery, and William Carey’s modern missionary movement.',
    gombrichHook:
      'Evangelical conscience turned open-air preaching and hymns into mass campaigns ending the British slave trade.',
    simultaneousNote:
      'As William Carey sailed to India (1793), British envoy Lord Macartney was meeting the Qianlong Emperor in Qing China.',
  },
  {
    id: 'ch-ev-14-asia-africa',
    chapterNumber: 14,
    title: 'The Church in Asia and Africa',
    shortLabel: 'Asia, Africa & Pyongyang',
    year: 1907,
    dateLabel: '1800 – 1950 CE',
    region: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'inventions-scripts'],
    era: 'ch-modern-global',
    summary:
      'African Bishop Samuel Ajayi Crowther, Korean martyr Andrew Kim Taegon (1846), 1884–1885 Korean hospitals and Hangul Bibles, and the 1907 Pyongyang Revival indigenized Christianity across Asia and Africa.',
    gombrichHook:
      'Translating the Bible into Yoruba and Hangul turned Christianity into a deeply local voice of dignity and literacy.',
    simultaneousNote:
      'The 1907 Pyongyang Revival swept northern Korea the very year Japan forced Emperor Gojong to abdicate and Qing China neared revolution.',
  },
  {
    id: 'ch-ev-15-world-wars-south',
    chapterNumber: 15,
    title: 'World Wars, Persecution, and the Global South',
    shortLabel: 'Vatican II & Global South',
    year: 1962,
    dateLabel: '1900 – 1989 CE',
    region: 'empire-politics',
    themes: ['empires-conquests', 'religion-belief', 'philosophy-ideas'],
    era: 'ch-modern-global',
    summary:
      'Amid Nazi, Soviet, and Maoist persecutions, Bonhoeffer’s witness, Azusa Street Pentecostalism, Vatican II (1962–1965), Civil Rights, Chinese house churches, and Korean growth moved the church’s center south.',
    gombrichHook:
      'Vatican II opened Catholic worship to everyday languages while Chinese house churches survived the Cultural Revolution.',
    simultaneousNote:
      'While China endured the Cultural Revolution (1966–1976), South Korean churches expanded rapidly alongside the Miracle on the Han.',
  },
  {
    id: 'ch-ev-16-church-today',
    chapterNumber: 16,
    title: 'The Church Today: Global Christianity',
    shortLabel: 'Global Church Today',
    year: 2020,
    dateLabel: '1989 – present',
    region: 'missions-expansion',
    themes: ['religion-belief', 'trade-migrations', 'philosophy-ideas'],
    era: 'ch-modern-global',
    summary:
      'Over two-thirds of the world’s 2.4 billion Christians now live in Africa, Latin America, and Asia—with South Korea a major mission sender and diaspora churches linking every hemisphere.',
    gombrichHook:
      'Two millennia after Pentecost, Christianity is once again polycentric, multilingual, and centered in the Global South.',
    simultaneousNote:
      'In post-1989 China and democratic South Korea, East Asian Christian communities stand among the most dynamic in global history.',
  },
];

/**
 * 18 milestones for the China module (1 per chapter) across its 4 lanes:
 * Dynasties and Politics, Thought and Religion, Technology and Trade, War and Foreign Contact.
 */
export const CHINA_TIMELINE_EVENTS: ReadonlyArray<TimelineEvent> = [
  {
    id: 'cn-ev-01-shang-zhou',
    chapterNumber: 1,
    title: 'Shang and Zhou: Bronze, Oracle Bones & Mandate of Heaven',
    shortLabel: 'Shang & Zhou',
    year: -1250,
    dateLabel: 'c. 1600 BCE – 221 BCE',
    region: 'dynasties-politics',
    themes: ['inventions-scripts', 'empires-conquests', 'religion-belief'],
    era: 'cn-ancient-classical',
    summary:
      'Shang kings cast monumental bronzes and inscribed China’s earliest writing on oracle bones; Zhou conquerors introduced the Mandate of Heaven to link rule with moral duty.',
    gombrichHook:
      'Oracle bone cracks preserved China’s earliest verified king lists and solar eclipses.',
    simultaneousNote:
      'As Shang diviners carved oracle bones in Anyang, Bronze Age dolmen builders were active in Korea and Egypt’s New Kingdom ruled the Nile.',
  },
  {
    id: 'cn-ev-02-hundred-schools',
    chapterNumber: 2,
    title: 'Confucius, Laozi, and the Hundred Schools',
    shortLabel: 'Confucius & Laozi',
    year: -500,
    dateLabel: '551 BCE – 221 BCE',
    region: 'thought-religion',
    themes: ['philosophy-ideas', 'religion-belief'],
    era: 'cn-ancient-classical',
    summary:
      'Amid Warring States turmoil, Confucian ethics, Daoist natural harmony, Mohist impartial love, and Legalist statecraft forged East Asia’s enduring philosophical vocabulary.',
    gombrichHook:
      'Confucius turned education from a noble privilege into a path of moral cultivation.',
    simultaneousNote:
      'At the exact same hour Confucius taught in Lu (c. 500 BCE), the Buddha taught in India and Athens invented citizen democracy.',
  },
  {
    id: 'cn-ev-03-qin',
    chapterNumber: 3,
    title: 'Qin Unification and the First Emperor',
    shortLabel: 'Qin Shi Huang (221 BCE)',
    year: -221,
    dateLabel: '221 BCE – 206 BCE',
    region: 'dynasties-politics',
    themes: ['empires-conquests', 'inventions-scripts'],
    era: 'cn-early-imperial',
    summary:
      'Qin Shi Huang unified China in 221 BCE, standardizing characters, coins, weights, and axle widths while building early Great Wall ramparts and the Terracotta Army.',
    gombrichHook:
      'One standardized script united diverse dialects across China for two millennia.',
    simultaneousNote:
      'Just as Qin Shi Huang linked northern walls in China, Hannibal was preparing to march across the Alps against Rome (218 BCE).',
  },
  {
    id: 'cn-ev-04-han',
    chapterNumber: 4,
    title: 'Han Dynasty: Empire, Silk Road, and Paper',
    shortLabel: 'Han & Silk Road',
    year: 105,
    dateLabel: '206 BCE – 220 CE',
    region: 'technology-trade',
    themes: ['inventions-scripts', 'trade-migrations', 'empires-conquests'],
    era: 'cn-early-imperial',
    summary:
      'Tempering Qin institutions with Confucian learning, Han China opened the overland Silk Road, produced Sima Qian’s history, and refined practical papermaking around 105 CE.',
    gombrichHook:
      'Cai Lun’s fiber paper replaced heavy bamboo strips and eventually spread across the entire globe.',
    simultaneousNote:
      'Han China set up Lelang in northern Korea (108 BCE) and traded silk indirectly with imperial Rome as Christianity began spreading in the Mediterranean.',
  },
  {
    id: 'cn-ev-05-disunion-buddhism',
    chapterNumber: 5,
    title: 'Disunion and the Arrival of Buddhism',
    shortLabel: 'Disunion & Buddhism',
    year: 400,
    dateLabel: '220 – 589 CE',
    region: 'thought-religion',
    themes: ['religion-belief', 'trade-migrations', 'philosophy-ideas'],
    era: 'cn-early-imperial',
    summary:
      'Across the Three Kingdoms and Northern-Southern dynasties, southward migration enriched the Yangtze while Silk Road Buddhism transformed Chinese thought, translation, and cave sculpture.',
    gombrichHook:
      'Translators like Kumarajiva and cliff carvers at Yungang and Longmen gave Buddhism a deeply Chinese voice.',
    simultaneousNote:
      'As Buddhism flourished across divided China, Goguryeo, Baekje, and Silla adopted Buddhist statecraft in Korea and Rome’s Western Empire fell.',
  },
  {
    id: 'cn-ev-06-sui-canal',
    chapterNumber: 6,
    title: 'Sui Reunification and the Grand Canal',
    shortLabel: 'Sui & Grand Canal',
    year: 605,
    dateLabel: '581 – 618 CE',
    region: 'technology-trade',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'cn-medieval-golden',
    summary:
      'Sui reunited north and south China and dug the 1,100-mile Grand Canal linking Yangtze rice to northern capitals, before failed campaigns against Korean Goguryeo ended the dynasty.',
    gombrichHook:
      'The Grand Canal solved China’s geography by joining east-flowing rivers along a north-south spine.',
    simultaneousNote:
      'Sui’s 612 defeat by General Eulji Mundeok at Korea’s Salsu River hastened the rise of the Tang dynasty six years later.',
  },
  {
    id: 'cn-ev-07-tang',
    chapterNumber: 7,
    title: 'Tang Dynasty: Cosmopolitan Empire',
    shortLabel: 'Cosmopolitan Tang',
    year: 713,
    dateLabel: '618 – 907 CE',
    region: 'technology-trade',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    era: 'cn-medieval-golden',
    summary:
      'From million-person Chang’an, Tang welcomed Silk Road merchants, Korean scholars, and Nestorian Christians (635; Xi’an Stele 781) while producing classic poetry and the 868 printed Diamond Sutra.',
    gombrichHook:
      'Tang Chang’an stood as the most cosmopolitan capital of the medieval world.',
    simultaneousNote:
      'Tang China’s alliance and rivalry with Silla shaped Korea’s unification (668–676) while Europe’s Charlemagne was crowned in 800.',
  },
  {
    id: 'cn-ev-08-song',
    chapterNumber: 8,
    title: 'Song Dynasty: Printing, Gunpowder & Examination System',
    shortLabel: 'Song Inventions',
    year: 1080,
    dateLabel: '960 – 1279 CE',
    region: 'technology-trade',
    themes: ['inventions-scripts', 'philosophy-ideas', 'trade-migrations'],
    era: 'cn-medieval-golden',
    summary:
      'Song China unleashed printing, paper money, the mariner’s compass, gunpowder weapons, anonymous civil exams, and Zhu Xi’s Neo-Confucianism from booming Kaifeng and Hangzhou.',
    gombrichHook:
      'Bi Sheng’s clay movable type and Song paper notes reshaped global commerce and knowledge.',
    simultaneousNote:
      'Song merchants admired Goryeo Korea’s jade-green celadon while Europe launched the Crusades and opened its first universities.',
  },
  {
    id: 'cn-ev-09-yuan',
    chapterNumber: 9,
    title: 'Yuan Dynasty: Mongol Rule',
    shortLabel: 'Yuan Mongols (1271)',
    year: 1294,
    dateLabel: '1271 – 1368 CE',
    region: 'war-foreign-contact',
    themes: ['empires-conquests', 'trade-migrations', 'religion-belief'],
    era: 'cn-medieval-golden',
    summary:
      'Kublai Khan unified China from Dadu (Beijing), connecting China to trans-Eurasian Mongol roads traveled by Marco Polo, Persian scientists, and Franciscan missionaries (1294).',
    gombrichHook:
      'Persian cobalt imported along Mongol trade routes birthed China’s iconic blue-and-white porcelain.',
    simultaneousNote:
      'In 1294, Franciscan friars arrived in Beijing just as Goryeo Korea and Yuan China maintained dense diplomatic and scholarly exchange.',
  },
  {
    id: 'cn-ev-10-ming',
    chapterNumber: 10,
    title: 'Ming Dynasty: Restoration and the Treasure Fleets',
    shortLabel: 'Ming & Zheng He',
    year: 1421,
    dateLabel: '1368 – 1644 CE',
    region: 'dynasties-politics',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'cn-late-imperial',
    summary:
      'Native Ming emperors built the Forbidden City and brick Great Wall, launched Zheng He’s Indian Ocean Treasure Fleets (1405–1433), absorbed global silver, and hosted Jesuit Matteo Ricci (1601).',
    gombrichHook:
      'Zheng He’s multi-masted ships reached East Africa decades before European caravels rounded Africa.',
    simultaneousNote:
      'Ming China dispatched armies to aid Korea during the Imjin War (1592–1598), and Matteo Ricci’s Ming books soon traveled on to Joseon scholars.',
  },
  {
    id: 'cn-ev-11-qing',
    chapterNumber: 11,
    title: 'Qing Dynasty: The Last Empire',
    shortLabel: 'High Qing Empire',
    year: 1750,
    dateLabel: '1644 – 1911 CE',
    region: 'dynasties-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'trade-migrations'],
    era: 'cn-late-imperial',
    summary:
      'Manchu rulers Kangxi, Yongzheng, and Qianlong expanded China’s multi-ethnic borders across Inner Asia and oversaw a booming population past 300 million before 19th-century crises.',
    gombrichHook:
      'High Qing stood as the world’s largest economy in 1793 when Qianlong met Britain’s Macartney mission.',
    simultaneousNote:
      'During Qianlong’s reign, Korean scholar Yi Seung-hun visited Beijing (1784) to receive Catholic baptism while the American and French revolutions shook the Atlantic.',
  },
  {
    id: 'cn-ev-12-opium-wars',
    chapterNumber: 12,
    title: 'Opium Wars and the Unequal Treaties',
    shortLabel: 'Opium Wars (1839–60)',
    year: 1842,
    dateLabel: '1839 – 1860 CE',
    region: 'war-foreign-contact',
    themes: ['empires-conquests', 'trade-migrations'],
    era: 'cn-late-imperial',
    summary:
      'After Lin Zexu destroyed illegal opium at Humen, British steam warships forced the 1842 Treaty of Nanjing—ceding Hong Kong, opening Shanghai, and launching the Unequal Treaty era.',
    gombrichHook:
      'Industrial gunboats reversed centuries of Chinese trade surplus in a single devastating decade.',
    simultaneousNote:
      'News of Qing defeats in the Opium Wars intensified seclusion fears in neighboring Joseon Korea, contributing to anti-Catholic crackdowns like 1846.',
  },
  {
    id: 'cn-ev-13-taiping',
    chapterNumber: 13,
    title: 'Taiping Rebellion and Self-Strengthening',
    shortLabel: 'Taiping & 1895',
    year: 1864,
    dateLabel: '1850 – 1895 CE',
    region: 'war-foreign-contact',
    themes: ['religion-belief', 'empires-conquests', 'inventions-scripts'],
    era: 'cn-late-imperial',
    summary:
      'The catastrophic Taiping civil war (1850–1864) shattered central China; regional statesmen launched Self-Strengthening arsenals until defeat by Japan in 1895 exposed partial reform’s limits.',
    gombrichHook:
      'Hong Xiuquan’s Taiping war claimed 20 million or more lives across the Yangtze valley.',
    simultaneousNote:
      'Korea’s 1894 Donghak peasant revolt sparked the Sino-Japanese War that broke Qing’s Self-Strengthening navy in 1895.',
  },
  {
    id: 'cn-ev-14-republic',
    chapterNumber: 14,
    title: 'Fall of the Empire and the Republic',
    shortLabel: '1911 Republic & May 4th',
    year: 1911,
    dateLabel: '1895 – 1928 CE',
    region: 'dynasties-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    era: 'cn-modern-china',
    summary:
      'After the Boxer crisis and 1905 exam abolition, the 1911 Xinhai Revolution ended two millennia of emperors; warlords fractured the young Republic while May Fourth (1919) sparked cultural renewal.',
    gombrichHook:
      'May Fourth students championed plain vernacular Chinese, science, and democracy.',
    simultaneousNote:
      'China’s May 4, 1919 uprising followed Korea’s March 1, 1919 movement by two months, as both peoples protested the Versailles settlement.',
  },
  {
    id: 'cn-ev-15-war-civilwar',
    chapterNumber: 15,
    title: 'War with Japan and Civil War',
    shortLabel: 'War & 1949 Turning Point',
    year: 1945,
    dateLabel: '1928 – 1949 CE',
    region: 'war-foreign-contact',
    themes: ['empires-conquests', 'philosophy-ideas'],
    era: 'cn-modern-china',
    summary:
      'From the Long March and eight brutal years resisting Japanese invasion (1937–1945) to the Nationalist-Communist Civil War, Mao proclaimed the People’s Republic in October 1949.',
    gombrichHook:
      'Chiang Kai-shek’s Republic of China retreated to Taiwan as Mao stood atop Tiananmen Gate.',
    simultaneousNote:
      'Japan’s August 1945 surrender ended wartime occupation in China and colonial rule in Korea simultaneously—yet both regions faced bitter Cold War splits.',
  },
  {
    id: 'cn-ev-16-mao-prc',
    chapterNumber: 16,
    title: 'Mao and the People’s Republic',
    shortLabel: 'Mao Era (1949–76)',
    year: 1966,
    dateLabel: '1949 – 1976 CE',
    region: 'dynasties-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'religion-belief'],
    era: 'cn-modern-china',
    summary:
      'The Mao era raised basic literacy and health while inflicting catastrophic famine in the Great Leap Forward (1958–1962) and a decade of turmoil in the Cultural Revolution (1966–1976).',
    gombrichHook:
      'Amid closed public churches during the Cultural Revolution, Chinese Christianity took deep root in home fellowships.',
    simultaneousNote:
      'While China endured the Cultural Revolution, South Korea was rapidly industrializing under the Miracle on the Han.',
  },
  {
    id: 'cn-ev-17-deng-reform',
    chapterNumber: 17,
    title: 'Reform and Opening under Deng',
    shortLabel: 'Reform & Opening (1978)',
    year: 1978,
    dateLabel: '1976 – 1989 CE',
    region: 'technology-trade',
    themes: ['trade-migrations', 'philosophy-ideas', 'inventions-scripts'],
    era: 'cn-modern-china',
    summary:
      'Deng Xiaoping’s family farms, restored university exams, and Shenzhen Special Economic Zone ignited extraordinary growth, before calls for political reform met crackdown in June 1989.',
    gombrichHook:
      '“Cross the river by feeling for the stones” turned rural experiments into a global economic engine.',
    simultaneousNote:
      'June 1989 in Beijing occurred just months before the Berlin Wall fell and two years after South Korea’s June 1987 democratic transition.',
  },
  {
    id: 'cn-ev-18-modern-china',
    chapterNumber: 18,
    title: 'China after 1989 to the Present',
    shortLabel: 'China Today (1989–)',
    year: 2020,
    dateLabel: '1989 – present',
    region: 'technology-trade',
    themes: ['trade-migrations', 'inventions-scripts', 'empires-conquests'],
    era: 'cn-modern-china',
    summary:
      'Following the 1992 Southern Tour and 2001 WTO entry, China lifted hundreds of millions out of poverty and built megacities and high-speed rail while navigating aging demographics and global rivalry.',
    gombrichHook:
      'Over 60% of China’s population now lives in cities linked by the world’s largest high-speed rail grid.',
    simultaneousNote:
      'Contemporary China’s urban growth parallels global Christianity’s twenty-first-century shift toward Asia, Africa, and Latin America.',
  },
];

// ── North America Module: 18 Milestones ─────────────────────────────────────

export const NORTH_AMERICA_TIMELINE_EVENTS: ReadonlyArray<TimelineEvent> = [
  {
    id: 'na-ev-01-first-peoples',
    chapterNumber: 1,
    title: 'First Peoples of North America',
    shortLabel: 'First Peoples (c. 15000 BCE)',
    year: -15000,
    dateLabel: 'c. 15000 BCE (approx.) – 1492',
    region: 'indigenous-peoples',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    era: 'na-indigenous-americas',
    summary:
      'Migration across Beringia and Pacific coasts (c. 15000 BCE, approximate) populated every North American biome, later giving rise to Three Sisters agriculture and hundreds of distinct Indigenous nations.',
    gombrichHook:
      'Long before 1492, Indigenous nations governed every landscape from the Arctic tundra to tropical Mesoamerica.',
    simultaneousNote:
      'As early peoples spread across North America, Ice Age hunters painted caves in Lascaux and Altamira across Eurasia.',
  },
  {
    id: 'na-ev-02-indigenous-cities',
    chapterNumber: 2,
    title: 'Indigenous Cities and Empires: Cahokia, the Maya, and the Aztec',
    shortLabel: 'Cahokia, Maya & Aztec',
    year: 1200,
    dateLabel: '900 – 1521',
    region: 'indigenous-peoples',
    themes: ['empires-conquests', 'inventions-scripts', 'religion-belief'],
    era: 'na-indigenous-americas',
    summary:
      'Monumental cities flourished across the continent: Monks Mound and river trade at Cahokia, Maya astronomy and hieroglyphic books, and the 200,000-person Aztec island capital of Tenochtitlan.',
    gombrichHook:
      'Tenochtitlan’s floating chinampa gardens and stone aqueducts fed a city larger than contemporary London or Seville.',
    simultaneousNote:
      'Cahokia peaked near the Mississippi around the same century that Song China printed paper money and Europe raised Gothic cathedrals.',
  },
  {
    id: 'na-ev-03-contacts-conquest',
    chapterNumber: 3,
    title: 'First Contacts and Conquest: Columbus (1492) and Cortés in Mexico (1519–1521)',
    shortLabel: '1492 & Cortés (1519–21)',
    year: 1519,
    dateLabel: '1492 – 1600',
    region: 'colonies-empires',
    themes: ['empires-conquests', 'trade-migrations', 'religion-belief'],
    era: 'na-colonial-atlantic',
    summary:
      'Columbus’s 1492 Caribbean landfall launched the Columbian Exchange of crops, livestock, and deadly diseases, before Cortés and tens of thousands of Indigenous allies besieged and toppled Tenochtitlan (1519–1521).',
    gombrichHook:
      'Old World microbes and Indigenous Tlaxcalan alliances proved even more decisive than steel swords in toppling the Aztec Empire.',
    simultaneousNote:
      'Cortés marched on Tenochtitlan in 1519—the exact same year Magellan’s fleet set sail and Martin Luther debated reform in Europe.',
  },
  {
    id: 'na-ev-04-new-spain',
    chapterNumber: 4,
    title: 'New Spain and the Colonial Americas',
    shortLabel: 'New Spain & Pueblo Revolt',
    year: 1610,
    dateLabel: '1521 – 1700',
    region: 'colonies-empires',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    era: 'na-colonial-atlantic',
    summary:
      'Mexico City became the wealthy hub of New Spain, exporting northern silver to Europe and Ming China via Manila Galleons while northern missions met coordinated Indigenous resistance in the 1680 Pueblo Revolt.',
    gombrichHook:
      'Mexican silver coins circulated as global currency from Seville to Ming Beijing decades before Jamestown was founded.',
    simultaneousNote:
      'Spain founded St. Augustine (1565) and Santa Fe (1610) as Ming China’s silver trade boomed and France settled Quebec (1608).',
  },
  {
    id: 'na-ev-05-french-english',
    chapterNumber: 5,
    title: 'French and English Colonies: Jamestown (1607) and Plymouth (1620)',
    shortLabel: 'Jamestown & Plymouth',
    year: 1620,
    dateLabel: '1607 – 1750',
    region: 'colonies-empires',
    themes: ['trade-migrations', 'religion-belief', 'empires-conquests'],
    era: 'na-colonial-atlantic',
    summary:
      'New France built fur-trade alliances from Quebec (1608) and Montreal (1642) along interior rivers, while English settlements from Jamestown (1607) and Plymouth (1620) to Boston and Philadelphia grew rapidly in settler population.',
    gombrichHook:
      'Contrasting French river diplomacy and dense English agricultural settlement shaped two distinct colonial worlds.',
    simultaneousNote:
      'While Jamestown and Plymouth took root along the Atlantic coast, the Thirty Years’ War raged in Europe and the Qing dynasty rose in China.',
  },
  {
    id: 'na-ev-06-slavery-atlantic',
    chapterNumber: 6,
    title: 'Slavery and the Atlantic World',
    shortLabel: 'Atlantic Slavery (1619–)',
    year: 1680,
    dateLabel: '1619 – 1750',
    region: 'war-migration-society',
    themes: ['trade-migrations', 'empires-conquests', 'philosophy-ideas'],
    era: 'na-colonial-atlantic',
    summary:
      'Caribbean sugar islands and mainland tobacco and rice plantations bound the entire Atlantic economy to enslaved African labor—codified into hereditary slave codes yet met with cultural resilience and resistance.',
    gombrichHook:
      'Northern colonial ships supplied food and timber to Caribbean sugar islands, tying every North American region to Atlantic slavery.',
    simultaneousNote:
      'As Virginia and Carolina hardened racial slave codes, Barbados and Jamaica had already become the wealthiest sugar colonies in Britain’s Atlantic empire.',
  },
  {
    id: 'na-ev-07-seven-years-war',
    chapterNumber: 7,
    title: 'The Seven Years’ War and the New Map',
    shortLabel: 'Seven Years’ War (1754–63)',
    year: 1759,
    dateLabel: '1754 – 1763',
    region: 'colonies-empires',
    themes: ['empires-conquests', 'trade-migrations'],
    era: 'na-colonial-atlantic',
    summary:
      'Ignited in the contested Ohio Valley, Britain’s capture of Quebec (1759) and the 1763 Treaty of Paris ended mainland New France—transferring Canada to Britain, western Louisiana to Spain, and leaving Britain burdened by war debt.',
    gombrichHook:
      'Britain’s sweeping 1763 triumph triggered Pontiac’s War, the Appalachian Proclamation Line, and the tax clash that sparked revolution.',
    simultaneousNote:
      'While British and French armies fought on the Plains of Abraham, Europe’s Seven Years’ War and South Asian imperial rivalries raged simultaneously.',
  },
  {
    id: 'na-ev-08-american-revolution',
    chapterNumber: 8,
    title: 'The American Revolution',
    shortLabel: 'American Revolution (1776)',
    year: 1776,
    dateLabel: '1763 – 1783',
    region: 'nations-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    era: 'na-revolutions-nations',
    summary:
      'Tax protests grew into the 1775–1783 War of Independence, the 1776 Declaration of Independence, a decisive French alliance at Yorktown, and Loyalist migrations north that reshaped British Canada.',
    gombrichHook:
      'The Revolution split British North America into two enduring neighbors: the United States and British Canada.',
    simultaneousNote:
      'France’s massive spending to aid American independence helped deepen the fiscal crisis that triggered the French Revolution in 1789.',
  },
  {
    id: 'na-ev-09-constitution',
    chapterNumber: 9,
    title: 'Founding the United States and the Constitution',
    shortLabel: 'U.S. Constitution (1787)',
    year: 1787,
    dateLabel: '1783 – 1800',
    region: 'nations-politics',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    era: 'na-revolutions-nations',
    summary:
      'Philadelphia delegates drafted the 1787 Constitution and 1791 Bill of Rights to balance federal authority and individual liberty, while embedding Three-Fifths slavery compromises that deferred sectional conflict.',
    gombrichHook:
      'The 1800 presidential election achieved a rare peaceful transfer of power between rival political parties.',
    simultaneousNote:
      'As the Bill of Rights was ratified in 1791, enslaved revolutionaries in French Saint-Domingue launched the Haitian Revolution.',
  },
  {
    id: 'na-ev-10-expansion-removal',
    chapterNumber: 10,
    title: 'Expansion West and Removal: Louisiana Purchase (1803) and the Trail of Tears',
    shortLabel: 'Louisiana & Trail of Tears',
    year: 1830,
    dateLabel: '1800 – 1850',
    region: 'indigenous-peoples',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    era: 'na-revolutions-nations',
    summary:
      'The 1803 Louisiana Purchase doubled U.S. territory after Haiti’s victory over France, fueling canals, cotton expansion, and the 1830s Indian Removal policies that forced Southeastern nations along the Trail of Tears.',
    gombrichHook:
      'Market expansion enriched river ports like New Orleans while inflicting devastating dispossession on Cherokee, Choctaw, Creek, Chickasaw, and Seminole nations.',
    simultaneousNote:
      'As the U.S. enforced Indian Removal in the 1830s, Britain abolished slavery across its Caribbean colonies and Canada (1833–1834).',
  },
  {
    id: 'na-ev-11-mexico',
    chapterNumber: 11,
    title: 'Mexico: Independence, Texas, and the Mexican-American War',
    shortLabel: 'Mexico & 1848 Treaty',
    year: 1848,
    dateLabel: '1810 – 1848',
    region: 'nations-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'trade-migrations'],
    era: 'na-revolutions-nations',
    summary:
      'After breaking free from Spain (1810–1821) and abolishing slavery in 1829, Mexico lost Texas in 1836 and ceded California and the Southwest under the 1848 Treaty of Guadalupe Hidalgo.',
    gombrichHook:
      'The 1848 treaty fixed the Rio Grande border days before the California Gold Rush drew the world to San Francisco.',
    simultaneousNote:
      'The Treaty of Guadalupe Hidalgo was signed in February 1848—the exact year democratic revolutions swept across Europe.',
  },
  {
    id: 'na-ev-12-civil-war',
    chapterNumber: 12,
    title: 'The Civil War and Reconstruction',
    shortLabel: 'Civil War & Reconstruction',
    year: 1863,
    dateLabel: '1861 – 1877',
    region: 'war-migration-society',
    themes: ['empires-conquests', 'philosophy-ideas', 'inventions-scripts'],
    era: 'na-civil-war-confederation',
    summary:
      'Four years of catastrophic Civil War preserved the Union and destroyed chattel slavery, writing freedom and birthright citizenship into the 13th, 14th, and 15th Amendments before Reconstruction retreated in 1877.',
    gombrichHook:
      'Nearly 200,000 Black soldiers fought for Union victory, helping transform the Constitution through America’s “Second Founding.”',
    simultaneousNote:
      'While the U.S. fought its Civil War (1861–1865), Benito Juárez resisted French intervention in Mexico and Canadian provinces drafted Confederation.',
  },
  {
    id: 'na-ev-13-gilded-age',
    chapterNumber: 13,
    title: 'Industrial America and Immigration: The Gilded Age',
    shortLabel: 'Gilded Age & Immigration',
    year: 1886,
    dateLabel: '1877 – 1900',
    region: 'war-migration-society',
    themes: ['inventions-scripts', 'trade-migrations', 'philosophy-ideas'],
    era: 'na-civil-war-confederation',
    summary:
      'Transcontinental railroads, steel mills, Chicago skyscrapers, and millions of European and Asian immigrants powered industrial growth alongside stark inequality, the 1882 Chinese Exclusion Act, and Plains wars.',
    gombrichHook:
      'Railway time zones (1883) and Ellis Island immigration transformed local towns into an integrated industrial continent.',
    simultaneousNote:
      'While the Statue of Liberty opened in New York Harbor (1886), European powers partitioned Africa and Meiji Japan industrialized rapidly.',
  },
  {
    id: 'na-ev-14-canada',
    chapterNumber: 14,
    title: 'Canada: Confederation and the West',
    shortLabel: 'Canada Confederation (1867)',
    year: 1885,
    dateLabel: '1867 – 1914',
    region: 'nations-politics',
    themes: ['empires-conquests', 'trade-migrations', 'philosophy-ideas'],
    era: 'na-civil-war-confederation',
    summary:
      'Confederation in 1867 united British North American provinces under Ottawa, followed by the 1885 Canadian Pacific Railway, Prairie immigration, Métis resistances, and Indigenous treaty and residential-school conflicts.',
    gombrichHook:
      'Canada expanded from sea to sea through parliamentary negotiation and transcontinental rail while confronting deep Indigenous and linguistic questions.',
    simultaneousNote:
      'Canada’s 1867 Confederation unfolded just two years after the U.S. Civil War ended and the same year Mexico restored its republic under Benito Juárez.',
  },
  {
    id: 'na-ev-15-world-wars',
    chapterNumber: 15,
    title: 'World Wars and the United States as a World Power',
    shortLabel: 'World Wars & New Deal',
    year: 1941,
    dateLabel: '1914 – 1945',
    region: 'war-migration-society',
    themes: ['empires-conquests', 'inventions-scripts', 'trade-migrations'],
    era: 'na-modern-continent',
    summary:
      'Across two World Wars, women’s suffrage, the Mexican Revolution’s 1917 Constitution, and the Great Depression’s New Deal, Canada, Mexico, and the U.S. mobilized as Allies while Washington rose to global preeminence.',
    gombrichHook:
      'In 1945, diplomats gathered in San Francisco to sign the United Nations Charter as the atomic age began.',
    simultaneousNote:
      'Japan’s August 1945 surrender ended World War II across the Pacific while launching liberation and Cold War division in Korea and China.',
  },
  {
    id: 'na-ev-16-cold-war-civil-rights',
    chapterNumber: 16,
    title: 'The Cold War and Civil Rights',
    shortLabel: 'Cold War & Civil Rights',
    year: 1964,
    dateLabel: '1945 – 1968',
    region: 'war-migration-society',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    era: 'na-modern-continent',
    summary:
      'Amid Cold War nuclear brinkmanship—including the 1962 Cuban Missile Crisis—grassroots African American leadership dismantled Jim Crow through the 1964–1965 Acts, while immigration reform and Canadian Medicare reshaped society.',
    gombrichHook:
      'The 1964 Civil Rights Act, 1965 Voting Rights Act, and 1965 Immigration Act opened a more inclusive multiracial North America.',
    simultaneousNote:
      'While the U.S. passed landmark civil rights laws in 1964–1965, newly independent African nations entered the UN and Canada adopted universal Medicare.',
  },
  {
    id: 'na-ev-17-after-1968',
    chapterNumber: 17,
    title: 'North America after 1968: Vietnam, NAFTA, and Globalisation',
    shortLabel: 'Vietnam, Tech & NAFTA',
    year: 1994,
    dateLabel: '1968 – 2001',
    region: 'nations-politics',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    era: 'na-modern-continent',
    summary:
      'After Vietnam and the Cold War’s end, personal computing and the internet surged alongside Canada’s 1982 Charter of Rights, NAFTA’s 1994 continental trade zone, and Mexico’s 2000 multiparty transition.',
    gombrichHook:
      'NAFTA bound Canadian, U.S., and Mexican industries together on the very day Indigenous Zapatistas challenged globalization in Chiapas.',
    simultaneousNote:
      'NAFTA’s launch in 1994 coincided with the European Union’s single market, South Africa’s first multiracial election, and China’s rapid market opening.',
  },
  {
    id: 'na-ev-18-today',
    chapterNumber: 18,
    title: 'North America Today',
    shortLabel: 'North America Today',
    year: 2015,
    dateLabel: '2001 – present',
    region: 'war-migration-society',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    era: 'na-modern-continent',
    summary:
      'Since 2001, Canada, Mexico, and the United States have navigated 9/11, the 2008 crisis, digital transformation, climate extremes, USMCA trade, migration debates, and ongoing Indigenous reconciliation.',
    gombrichHook:
      'Shared borders, supply chains, watersheds, and living Indigenous nations link half a billion North Americans into one continental story.',
    simultaneousNote:
      'Twenty-first-century North America evolves alongside a multipolar world shaped by Asia’s economic rise and global climate challenges.',
  },
];


