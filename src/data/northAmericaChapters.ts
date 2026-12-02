import type { ChapterData } from '../types/history.ts';

/**
 * 18 chapters tracing the history of North America as a whole continent—
 * Indigenous peoples, Mexico, the United States, Canada, and the Caribbean Atlantic world.
 * Structural spine & date verification:
 *   - Alan Taylor, "American Colonies: The Settling of North America" (early continent to 1800)
 *   - Jill Lepore, "These Truths: A History of the United States" (Revolution to present)
 * All summaries, narratives, key questions, and diagram explanations are original prose.
 */
export const NORTH_AMERICA_CHAPTERS: ReadonlyArray<ChapterData> = [
  {
    number: 1,
    title: 'First Peoples of North America',
    dateLabel: 'c. 15000 BCE (approx.) – 1492',
    startYear: -15000,
    endYear: 1492,
    era: 'na-indigenous-americas',
    primaryRegion: 'indigenous-peoples',
    themes: ['trade-migrations', 'inventions-scripts', 'religion-belief'],
    summary:
      'Long before European ships crossed the Atlantic, Indigenous peoples migrated across Beringia and along Pacific coasts—beginning around 15,000 BCE (approximate)—and built hundreds of distinct societies speaking hundreds of languages across every biome from the Arctic tundra to tropical Mesoamerica.',
    narrativeBlocks: [
      {
        heading: 'Beringia and the Peopling of a Continent',
        body: 'During the last Ice Age, lower sea levels exposed a wide grassy landmass called Beringia linking northeastern Asia and Alaska. Archaeological and genetic evidence indicates that human communities migrated across Beringia and down ice-free coastal and inland corridors at least around 15,000 BCE—a date scholars treat as approximate as earlier sites continue to be studied. Over millennia, these first peoples adapted to every landscape on the continent, hunting megafauna, fishing rich Pacific rivers, and cultivating plants suited to local climates.',
      },
      {
        heading: 'Agriculture, Trade Networks, and Continental Diversity',
        body: 'Around 7000–3000 BCE (approximate), Indigenous farmers in Mesoamerica domesticated maize (corn), beans, and squash—the mutually nourishing “Three Sisters” that spread north across the Southwest, the Mississippi Valley, and the Eastern Woodlands. Yet North America was never one uniform culture: Pueblo communities engineered multi-story adobe towns and desert irrigation in the Southwest, Haudenosaunee (Iroquois) nations formed a political confederacy in the Northeast, Pacific Northwest peoples built cedar plank houses around salmon harvests, and Plains and Arctic communities mastered mobile hunting and sea-ice travel.',
      },
    ],
    pullQuote: {
      text: 'The earth is the mother of all people, and all people should have equal rights upon it.',
      context: 'Chief Joseph (Hin-mah-too-yah-lat-kekt) of the Nez Perce, 1879 Washington address (public domain)',
      attribution: 'Chief Joseph (1879)',
    },
    keyQuestions: [
      {
        question: 'Why are the earliest North American migration dates marked as approximate?',
        answer:
          'Ice Age coastal shorelines now lie underwater and archaeological discoveries continually refine timelines, so historians cite c. 15000 BCE as an approximate anchor rather than an exact calendar year.',
      },
      {
        question: 'How did the “Three Sisters” transform Indigenous North America?',
        answer:
          'Growing maize, beans, and squash together replenished soil nitrogen and delivered balanced nutrition—supporting dense villages, long-distance trade networks, and mound-building towns.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Peopling & Cultural Diversity of Early North America',
    diagramSubtitle:
      'Click each stage to trace how Ice Age migrations grew into diverse continental societies before 1492.',
    diagramNodes: [
      {
        id: 'na1-beringia',
        label: 'Beringia & Coastal Routes',
        sublabel: 'Ice Age migrations',
        yearLabel: 'c. 15000 BCE (approx.)',
        accent: 'slate',
        explanation:
          'Lowered glacial seas exposed a land bridge between Siberia and Alaska while coastal seafarers also traveled south along kelp-rich Pacific shores.',
        gombrichDetail:
          'Archaeologists treat c. 15000 BCE as an approximate benchmark because new coastal and interior sites keep refining early dates.',
      },
      {
        id: 'na1-maize',
        label: 'Three Sisters Agriculture',
        sublabel: 'Maize, beans & squash',
        yearLabel: 'c. 3000 BCE–1000 CE',
        accent: 'ochre',
        explanation:
          'Domesticated in Mesoamerica and carried northward, maize stalks supported climbing beans while broad squash leaves shaded the soil.',
        gombrichDetail:
          'Surplus harvests made permanent towns, pottery, and continent-wide trade in copper, shells, and obsidian possible.',
      },
      {
        id: 'na1-biomes',
        label: 'Distinct Regional Worlds',
        sublabel: 'Arctic to Mesoamerica',
        yearLabel: 'Before 1492',
        accent: 'forest',
        explanation:
          'By 1492, hundreds of Indigenous nations governed distinct ecological regions—from Pueblo irrigation towns and Haudenosaunee longhouses to Pacific Northwest fisheries.',
        gombrichDetail:
          'North America was never an “empty wilderness”; Indigenous peoples managed forests with controlled burns and linked regions via river trails.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Ice Age migrations, Indigenous agriculture, and regional adaptation shaped a richly populated continent long before 1492.',
      nodes: [],
    },
    connectedThreads: ['na-indigenous-continuity', 'na-immigration-continent'],
  },

  {
    number: 2,
    title: 'Indigenous Cities and Empires: Cahokia, the Maya, and the Aztec',
    dateLabel: '900 – 1521',
    startYear: 900,
    endYear: 1521,
    era: 'na-indigenous-americas',
    primaryRegion: 'indigenous-peoples',
    themes: ['empires-conquests', 'inventions-scripts', 'religion-belief'],
    summary:
      'Between 900 and 1521, North America was home to monumental urban centers rivaling contemporary European cities: earthen pyramid plazas at Cahokia near the Mississippi confluence, Maya city-states with hieroglyphic books and astronomical calendars, and the Aztec island metropolis of Tenochtitlan.',
    narrativeBlocks: [
      {
        heading: 'Cahokia and the Mississippian River World',
        body: 'Near where the Missouri and Illinois rivers meet the Mississippi, Mississippian builders raised Cahokia around 1050 CE into the largest pre-Columbian city north of Mexico. At its height, tens of thousands lived around grand plazas anchored by Monks Mound—a terraced earthen platform covering a wider base than Egypt’s Great Pyramid—and wooden solar observatories (“Woodhenge”). Merchants paddled copper from Lake Superior, mica from the Appalachians, and marine shells from the Gulf Coast into Cahokia’s markets before environmental shifts and political fragmentation dispersed its population by the 1300s.',
      },
      {
        heading: 'Maya Scholarship and the Aztec Empire of Tenochtitlan',
        body: 'Farther south in Mesoamerica, Maya cities across the Yucatan and highlands sustained sophisticated hieroglyphic writing, zero-based mathematics, and interlocking solar and ritual calendars well into the Postclassic era (900–1521). In the Valley of Mexico, the Mexica—known to history as the Aztec—founded Tenochtitlan on an island in Lake Texcoco in 1325. Linked to shore by stone causeways and fed by fertile floating gardens (*chinampas*), Tenochtitlan grew into a gleaming capital of roughly 200,000 people commanding tribute across central Mexico through the Triple Alliance.',
      },
    ],
    pullQuote: {
      text: 'Not forever on earth: only a little while here. Even jade shatters, even gold breaks.',
      context: 'Attributed to Nezahualcoyotl, poet-ruler of Texcoco in the Aztec Triple Alliance (15th century, public domain)',
      attribution: 'Nezahualcoyotl of Texcoco',
    },
    keyQuestions: [
      {
        question: 'How did Tenochtitlan feed a metropolis of roughly 200,000 residents on a lake?',
        answer:
          'Aztec engineers built artificial garden islands (*chinampas*) woven from reeds and nutrient-rich lake mud, yielding multiple harvests of maize, squash, and flowers each year alongside imperial tribute.',
      },
      {
        question: 'What connected Cahokia to the wider North American continent?',
        answer:
          'Its position near the confluence of major rivers turned Cahokia into a continental hub receiving Great Lakes copper, Gulf Coast shells, and Rocky Mountain obsidian.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Three Urban Centers of Pre-1521 North America',
    diagramSubtitle:
      'Compare how Cahokia, Maya city-states, and Aztec Tenochtitlan organized power, knowledge, and food.',
    diagramNodes: [
      {
        id: 'na2-cahokia',
        label: 'Cahokia (Mississippi)',
        sublabel: 'Monks Mound & river trade',
        yearLabel: 'c. 1050–1350',
        accent: 'ochre',
        explanation:
          'Mississippian urban center with over 100 earthen mounds, solar calendars, and trade networks reaching from the Great Lakes to the Gulf of Mexico.',
        gombrichDetail:
          'Monks Mound rose roughly 100 feet high, built basket by basket from millions of cubic feet of earth.',
      },
      {
        id: 'na2-maya',
        label: 'Maya City-States',
        sublabel: 'Glyphs, zero & astronomy',
        yearLabel: '900–1521',
        accent: 'forest',
        explanation:
          'Postclassic Maya centers such as Chichen Itza and Mayapan preserved folded bark-paper books (codices), advanced calendars, and coastal canoe commerce.',
        gombrichDetail:
          'Maya scribes developed the only fully developed phonetic-and-logographic writing system of the pre-Columbian Americas.',
      },
      {
        id: 'na2-aztec',
        label: 'Aztec Tenochtitlan',
        sublabel: 'Island capital & chinampas',
        yearLabel: '1325–1521',
        accent: 'terracotta',
        explanation:
          'Anchored by stone aqueducts, causeways, markets like Tlatelolco, and the Triple Alliance, Tenochtitlan was larger than London or Seville in 1519.',
        gombrichDetail:
          'Tribute demands created deep resentment among subject peoples such as the Tlaxcalans—a rift Cortés later exploited.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'North America before European arrival featured thriving cities, continental trade, astronomical science, and complex diplomacy.',
      nodes: [],
    },
    connectedThreads: ['na-indigenous-continuity', 'na-expansion-borders'],
  },

  {
    number: 3,
    title: 'First Contacts and Conquest: Columbus (1492) and Cortés in Mexico (1519–1521)',
    dateLabel: '1492 – 1600',
    startYear: 1492,
    endYear: 1600,
    era: 'na-colonial-atlantic',
    primaryRegion: 'colonies-empires',
    themes: ['empires-conquests', 'trade-migrations', 'religion-belief'],
    summary:
      'Christopher Columbus’s 1492 landfall in the Caribbean initiated the Columbian Exchange—connecting the Eastern and Western Hemispheres with crops, livestock, and devastating Old World diseases—before Hernán Cortés and thousands of Indigenous allies toppled the Aztec Empire between 1519 and 1521.',
    narrativeBlocks: [
      {
        heading: '1492 and the Shock of the Columbian Exchange',
        body: 'Sailing west for Spain in search of Asian spice routes, Christopher Columbus landed in the Bahamas and Caribbean in October 1492, encountering Taino communities who had long inhabited the islands. The permanent link that followed triggered the Columbian Exchange: American maize, potatoes, tomatoes, cacao, and tobacco transformed diets across Europe, Africa, and Asia, while horses, cattle, wheat, and sugarcane remade American ecologies. Most catastrophically, smallpox, measles, and influenza—unknown in the Americas—swept through Indigenous populations with staggering mortality.',
      },
      {
        heading: 'Cortés, Indigenous Alliances, and the Fall of Tenochtitlan (1519–1521)',
        body: 'In 1519, Hernán Cortés sailed from Cuba to the Mexican Gulf Coast with roughly 500 Spanish soldiers. Crucially, the conquest was never Spain fighting alone: interpreter Malintzin (Doña Marina) helped Cortés forge decisive military alliances with tens of thousands of Tlaxcalan and other Indigenous warriors eager to overthrow Aztec tribute rule. Combined with steel weapons, horses, and a devastating smallpox outbreak inside the besieged island capital, Tenochtitlan fell in August 1521—opening a century of Spanish expeditions northward into Florida, the Southwest, and the Plains.',
      },
    ],
    pullQuote: {
      text: 'Broken spears lie in the roads; we have torn our hair in our grief.',
      context: 'Nahuatl elegy preserved in the 1528 Annals of Tlatelolco on the fall of Tenochtitlan (public domain)',
      attribution: 'Annals of Tlatelolco (1528)',
    },
    keyQuestions: [
      {
        question: 'Why did Cortés’s small Spanish force succeed against the mighty Aztec Empire?',
        answer:
          'Spanish steel and horses mattered, but two factors were decisive: alliances with tens of thousands of anti-Aztec Indigenous fighters like the Tlaxcalans, and a deadly smallpox epidemic that crippled Tenochtitlan during the siege.',
      },
      {
        question: 'How did the Columbian Exchange reshape both hemispheres?',
        answer:
          'American crops like potatoes and maize fueled population booms in Eurasia and Africa, while Old World diseases caused catastrophic demographic collapse among Indigenous Americans and horses transformed life on the Plains.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Forces Behind 1492 and the 1519–1521 Conquest',
    diagramSubtitle:
      'Click each factor to see how oceanic contact, microbes, and Indigenous alliances remade North America.',
    diagramNodes: [
      {
        id: 'na3-columbus',
        label: 'Caribbean Landfall',
        sublabel: 'Columbus & Taino contact',
        yearLabel: '1492',
        accent: 'slate',
        explanation:
          'Spanish bases on Hispaniola and Cuba became launching pads for Caribbean sugar plantations and mainland expeditions.',
        gombrichDetail:
          'Within decades, forced labor and epidemics devastated Caribbean Taino societies, prompting Spain to import enslaved Africans.',
      },
      {
        id: 'na3-exchange',
        label: 'Columbian Exchange',
        sublabel: 'Crops, horses & microbes',
        yearLabel: '1492–1600',
        accent: 'ochre',
        explanation:
          'Two long-separated ecosystems merged: New World foods fed the globe while Old World pathogens inflicted immense demographic loss across the Americas.',
        gombrichDetail:
          'Horses escaped or traded from Spanish ranches eventually spread north across the Great Plains, transforming Indigenous mobility.',
      },
      {
        id: 'na3-cortes',
        label: 'Siege of Tenochtitlan',
        sublabel: 'Cortés & Tlaxcalan allies',
        yearLabel: '1519–1521',
        accent: 'terracotta',
        explanation:
          'Indigenous allies supplied the vast majority of the army that besieged Tenochtitlan alongside Spanish cannon, brigantines, and epidemic devastation.',
        gombrichDetail:
          'Over the ruins of Tenochtitlan, Spain built Mexico City—capital of the vast Viceroyalty of New Spain.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Transatlantic contact fused two hemispheres through biological exchange, Indigenous diplomacy, and imperial conquest.',
      nodes: [],
    },
    connectedThreads: ['na-indigenous-continuity', 'na-expansion-borders'],
  },

  {
    number: 4,
    title: 'New Spain and the Colonial Americas',
    dateLabel: '1521 – 1700',
    startYear: 1521,
    endYear: 1700,
    era: 'na-colonial-atlantic',
    primaryRegion: 'colonies-empires',
    themes: ['empires-conquests', 'religion-belief', 'trade-migrations'],
    summary:
      'Centered on Mexico City, the Viceroyalty of New Spain became the richest and most populous European colony in North America, powered by northern silver mines, Manila Galleon Pacific trade, Catholic missions, and a complex multiracial society marked by Indigenous endurance and resistance.',
    narrativeBlocks: [
      {
        heading: 'Silver, Mexico City, and Global Trade',
        body: 'Decades before English settlers arrived in Virginia, Mexico City boasted a printing press (1539), a royal university (1551), stone cathedrals, and bustling guilds. Rich silver lodes discovered at Zacatecas and Guanajuato funded Spain’s global empire and flowed across two oceans: east via Havana to Europe and west on the annual Manila Galleons from Acapulco to the Philippines and Ming China. Rather than erasing Indigenous life, Spanish administration relied on Indigenous towns, labor tribute, and local nobles while mixing Spanish, Indigenous, and African peoples into a stratified *casta* hierarchy.',
      },
      {
        heading: 'Missions, Borderlands, and the Pueblo Revolt of 1680',
        body: 'Seeking strategic buffers and converts, Spain pushed garrisons (*presidios*) and Franciscan missions northward into Florida (St. Augustine, 1565) and New Mexico (Santa Fe, 1610). Far from uncontested imperial dominance, these northern borderlands remained Indigenous-majority worlds. In 1680, Pueblo communities coordinated by the leader Popé rose up in the Pueblo Revolt, driving Spanish colonists out of New Mexico for twelve years and forcing Spain upon its return to allow greater Pueblo religious and land autonomy.',
      },
    ],
    pullQuote: {
      text: 'All the peoples of the world are human beings, and there is only one definition of all humans.',
      context: 'Bartolomé de las Casas debating Indigenous rights at Valladolid, 1550 (public domain)',
      attribution: 'Bartolomé de las Casas (1550)',
    },
    keyQuestions: [
      {
        question: 'How did New Spain connect North America to Asia as well as Europe?',
        answer:
          'Starting in 1565, Manila Galleons carried Mexican silver across the Pacific from Acapulco to Manila in exchange for Chinese silk, porcelain, and spices—making Mexico a hub of the first truly global economy.',
      },
      {
        question: 'Why was the Pueblo Revolt of 1680 a watershed moment in North American history?',
        answer:
          'It was the most successful coordinated Indigenous uprising against European colonization in North America, expelling Spanish rule from New Mexico for over a decade and reshaping colonial policy.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Architecture of New Spain (1521–1700)',
    diagramSubtitle:
      'Inspect the pillars of Spanish North America—from silver mines and global galleons to borderland resistance.',
    diagramNodes: [
      {
        id: 'na4-mexicocity',
        label: 'Viceroyalty Capital',
        sublabel: 'Mexico City & institutions',
        yearLabel: '1521–1700',
        accent: 'terracotta',
        explanation:
          'Built atop Tenochtitlan, Mexico City governed territories stretching from Central America and the Caribbean to the northern borderlands.',
        gombrichDetail:
          'New Spain’s printing press (1539) and university (1551) predated Harvard by nearly a century.',
      },
      {
        id: 'na4-silver',
        label: 'Silver & Manila Galleons',
        sublabel: 'Zacatecas to Atlantic & Asia',
        yearLabel: '1546–1700',
        accent: 'ochre',
        explanation:
          'Silver mined in northern Mexico circulated worldwide as Spanish pieces of eight, linking North American labor to European and Chinese markets.',
        gombrichDetail:
          'Havana in Cuba served as the fortified assembly port for annual treasure fleets sailing back to Spain.',
      },
      {
        id: 'na4-pueblo',
        label: 'Northern Borderlands',
        sublabel: 'Missions & 1680 Pueblo Revolt',
        yearLabel: '1565–1692',
        accent: 'forest',
        explanation:
          'Spanish missions in Florida and New Mexico faced fierce limits; the 1680 Pueblo Revolt proved Indigenous nations could organize across languages to defend autonomy.',
        gombrichDetail:
          'Spanish horses dispersed after 1680 accelerated the rise of mounted Plains nations like the Comanche and Lakota.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'New Spain stood for nearly two centuries as North America’s dominant European empire, yet its northern reaches remained contested Indigenous borderlands.',
      nodes: [],
    },
    connectedThreads: ['na-indigenous-continuity', 'na-expansion-borders'],
  },

  {
    number: 5,
    title: 'French and English Colonies: Jamestown (1607) and Plymouth (1620)',
    dateLabel: '1607 – 1750',
    startYear: 1607,
    endYear: 1750,
    era: 'na-colonial-atlantic',
    primaryRegion: 'colonies-empires',
    themes: ['trade-migrations', 'religion-belief', 'empires-conquests'],
    summary:
      'In the early seventeenth century, France built an interior fur-trading network along the St. Lawrence River from Quebec and Montreal, while England planted diverse Atlantic settlements—starting with profit-driven Jamestown (1607) and Puritan Plymouth (1620)—that rapidly expanded in population.',
    narrativeBlocks: [
      {
        heading: 'New France: Rivers, Fur Trade, and Indigenous Alliances',
        body: 'Samuel de Champlain founded Quebec City in 1608, followed by Montreal in 1642, anchoring New France along the St. Lawrence River and eventually down the Mississippi to New Orleans (1718). Because fewer French colonists settled permanently, New France depended deeply on diplomatic and trading partnerships with Algonquian, Wendat (Huron), and Great Lakes nations—exchanging metal tools, cloth, and firearms for beaver pelts in what historians call a “middle ground” of negotiation and intermarriage.',
      },
      {
        heading: 'English North America: From Jamestown and Plymouth to Thirteen Colonies',
        body: 'England’s permanent foothold began at Jamestown, Virginia (1607), where colonists survived near-starvation through Powhatan food aid before turning tobacco into a lucrative export crop—and launching Virginia’s elected House of Burgesses (1619). Farther north, English Separatists signed the Mayflower Compact at Plymouth (1620), followed by thousands of Puritan families settling Boston and Massachusetts Bay. Over the next century, Quaker Pennsylvania, Dutch-founded New York, Carolina, and Georgia joined a fast-growing English Atlantic strip whose hunger for farmland sparked recurring wars with Indigenous neighbors.',
      },
    ],
    pullQuote: {
      text: 'We shall be as a city upon a hill, the eyes of all people are upon us.',
      context: 'John Winthrop’s sermon aboard the Arbella sailing to Massachusetts Bay, 1630 (public domain)',
      attribution: 'John Winthrop (1630)',
    },
    keyQuestions: [
      {
        question: 'How did French and English colonization strategies differ?',
        answer:
          'New France relied on small settler populations, river forts, and extensive fur-trade alliances with Indigenous nations, whereas English colonies attracted large family migrations focused on clearing land for farms and plantations.',
      },
      {
        question: 'Why are Jamestown (1607) and Plymouth (1620) often paired together?',
        answer:
          'They illustrate two distinct roots of English North America: commercial plantation enterprise and representative assemblies in Virginia alongside religious covenant communities and town meetings in New England.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Two Atlantic Models: New France & English Colonies',
    diagramSubtitle:
      'Click each colonial region to compare economy, demography, and Indigenous relations from 1607 to 1750.',
    diagramNodes: [
      {
        id: 'na5-newfrance',
        label: 'New France (St. Lawrence)',
        sublabel: 'Quebec 1608 & Montreal 1642',
        yearLabel: '1608–1750',
        accent: 'slate',
        explanation:
          'Fur traders (coureurs de bois) and Jesuit missionaries forged deep interior networks linking the St. Lawrence, Great Lakes, and Mississippi.',
        gombrichDetail:
          'By 1750, New France claimed vast territory on maps yet held roughly 70,000 European settlers compared with over a million in British colonies.',
      },
      {
        id: 'na5-jamestown',
        label: 'Chesapeake & Jamestown',
        sublabel: 'Tobacco & Burgesses',
        yearLabel: '1607–1750',
        accent: 'ochre',
        explanation:
          'Founded in Powhatan homelands, Jamestown stabilized around tobacco exports, shifting over the 1600s from indentured European servants toward enslaved African labor.',
        gombrichDetail:
          'Virginia’s 1619 assembly established an early precedent for colonial self-taxation alongside the tragic arrival of the first recorded enslaved Africans in English North America.',
      },
      {
        id: 'na5-plymouth',
        label: 'New England & Middle Colonies',
        sublabel: 'Plymouth 1620, Boston & Philly',
        yearLabel: '1620–1750',
        accent: 'forest',
        explanation:
          'Family farms, maritime trade in Boston, and religious pluralism in William Penn’s Philadelphia built thriving commercial ports and high literacy.',
        gombrichDetail:
          'Rapid settler expansion triggered devastating conflicts such as King Philip’s War (1675–1676) in southern New England.',
      },
    ],
    mechanismFlow: {
      layout: 'comparison',
      caption:
        'By 1750, French river alliances, Spanish borderlands, and densely populated British coastal colonies shared a crowded continent.',
      nodes: [],
    },
    connectedThreads: ['na-expansion-borders', 'na-immigration-continent'],
  },

  {
    number: 6,
    title: 'Slavery and the Atlantic World',
    dateLabel: '1619 – 1750',
    startYear: 1619,
    endYear: 1750,
    era: 'na-colonial-atlantic',
    primaryRegion: 'war-migration-society',
    themes: ['trade-migrations', 'empires-conquests', 'philosophy-ideas'],
    summary:
      'From the Caribbean sugar islands to the Chesapeake, Carolinas, and northern ports, chattel slavery became the economic backbone of the colonial Atlantic world—codified into hereditary racial law while enslaved Africans forged resilient cultures and resisted bondage at every turn.',
    narrativeBlocks: [
      {
        heading: 'The Caribbean Sugar Engine and the Middle Passage',
        body: 'To understand slavery in North America, one must look first to the Caribbean. On Barbados, Jamaica, and Saint-Domingue, European empires built brutally profitable sugar plantations worked by millions of Africans torn from West and Central Africa and forced across the deadly Middle Passage. Merchants in Boston, New York, and Philadelphia shipped timber, grain, and salted fish to feed Caribbean plantations and imported molasses and rum in return—binding every corner of North America, North and South, into the Atlantic slave economy.',
      },
      {
        heading: 'From 1619 Virginia to Racialized Slave Codes',
        body: 'In August 1619, an English privateer brought “20 and odd” enslaved Africans to Point Comfort in Virginia. Over the next century, as European indentured servants grew scarcer and rebellions like Bacon’s Rebellion (1676) alarmed planters, colonial legislatures wrote strict slave codes making bondage lifelong, hereditary through the mother, and explicitly racial. Yet enslaved men and women—who built rice irrigation in South Carolina, tended Virginia tobacco, and labored in New Orleans and New York—preserved African languages, music, spiritual traditions, and resisted through flight, maroon communities, and uprisings such as the 1739 Stono Rebellion.',
      },
    ],
    pullQuote: {
      text: 'Why are parents to lose their children, brothers their sisters, or husbands their wives?',
      context: 'Olaudah Equiano, The Interesting Narrative (1789), on the Atlantic slave trade (public domain)',
      attribution: 'Olaudah Equiano (1789)',
    },
    keyQuestions: [
      {
        question: 'How were the Caribbean islands linked to mainland North American colonies?',
        answer:
          'Caribbean sugar islands were the richest engine of the Atlantic empire; New England and Mid-Atlantic ships supplied their food and timber, while Barbados planters directly modeled South Carolina’s plantation slave codes.',
      },
      {
        question: 'How did colonial law transform slavery between 1619 and 1750?',
        answer:
          'Early Virginia contained blurred lines between bound servants and enslaved people, but by 1705 colonial statutes had hardened slavery into a permanent, inheritable racial caste.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'The Atlantic Slavery System (1619–1750)',
    diagramSubtitle:
      'Click each link in the Atlantic circuit to see how Caribbean sugar, mainland plantations, and northern ports interlocked.',
    diagramNodes: [
      {
        id: 'na6-passage',
        label: 'Middle Passage',
        sublabel: 'Forced Atlantic crossings',
        yearLabel: '16th–19th c.',
        accent: 'terracotta',
        explanation:
          'Millions of West and Central Africans endured horrific ocean voyages to the Americas; roughly 15% died before ever reaching land.',
        gombrichDetail:
          'The vast majority of enslaved Africans were taken to Brazil and the Caribbean, with roughly 4–5% sent directly to mainland British North America.',
      },
      {
        id: 'na6-caribbean',
        label: 'Caribbean & Mainland Plantations',
        sublabel: 'Sugar, rice & tobacco',
        yearLabel: '1619–1750',
        accent: 'ochre',
        explanation:
          'Sugar in Jamaica and Barbados, rice and indigo in South Carolina, and tobacco in Virginia generated immense wealth for Atlantic empires.',
        gombrichDetail:
          'West African rice-growing expertise directly enabled the prosperity of Lowcountry South Carolina and Georgia.',
      },
      {
        id: 'na6-resistance',
        label: 'Slave Codes & Resistance',
        sublabel: 'Culture, maroons & Stono 1739',
        yearLabel: '1660–1750',
        accent: 'slate',
        explanation:
          'Colonial slave codes stripped legal rights, yet enslaved communities built African American churches, music, kinship networks, and armed uprisings.',
        gombrichDetail:
          'In 1739, enslaved rebels in South Carolina’s Stono Rebellion marched south toward Spanish Florida, which offered freedom to escapees.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'Slavery was not a regional footnote—it shaped the commerce, law, and moral contradictions of the entire Atlantic world.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-immigration-continent'],
  },

  {
    number: 7,
    title: 'The Seven Years’ War and the New Map',
    dateLabel: '1754 – 1763',
    startYear: 1754,
    endYear: 1763,
    era: 'na-colonial-atlantic',
    primaryRegion: 'colonies-empires',
    themes: ['empires-conquests', 'trade-migrations'],
    summary:
      'Beginning with a 1754 clash in the contested Ohio River Valley, the Seven Years’ War grew into a global conflict whose 1763 Treaty of Paris expelled France from mainland North America—handing Canada to Britain, Louisiana to Spain, and leaving Britain deeply in debt.',
    narrativeBlocks: [
      {
        heading: 'The Ohio Country Spark and the Battle of Quebec',
        body: 'In the 1750s, Haudenosaunee, Delaware, and Shawnee nations held the strategic Ohio Valley between expanding British settlers and French river forts. A 1754 skirmish led by young Virginia officer George Washington ignited the French and Indian War—the North American theater of the global Seven Years’ War. After early French and Indigenous victories, Britain poured massive naval and army funding into the continent, capturing Louisbourg, Fort Duquesne, and Quebec City on the Plains of Abraham in 1759, followed by Montreal in 1760.',
      },
      {
        heading: '1763: A Redrawn Continent and Unintended Consequences',
        body: 'The 1763 Treaty of Paris redrew North America overnight: France ceded Canada and all lands east of the Mississippi to Britain, and transferred New Orleans and western Louisiana to Spain. Yet British victory destabilized the continent. Without France as a diplomatic counterweight, Indigenous nations united in Pontiac’s War (1763) to resist British occupation, prompting King George III’s Royal Proclamation of 1763 barring colonial settlement west of the Appalachians. Meanwhile, Britain’s enormous war debt led Parliament to tax its American colonies for the first time—setting the fuse for revolution.',
      },
    ],
    pullQuote: {
      text: 'Join, or Die.',
      context: 'Benjamin Franklin’s 1754 Pennsylvania Gazette woodcut urging colonial unity at the Albany Congress (public domain)',
      attribution: 'Benjamin Franklin (1754)',
    },
    keyQuestions: [
      {
        question: 'How did the 1763 Treaty of Paris redraw the map of North America?',
        answer:
          'France lost its mainland empire: Britain took Quebec, Atlantic Canada, Florida, and the eastern Mississippi basin, while Spain received New Orleans and the vast Louisiana territory west of the Mississippi.',
      },
      {
        question: 'Why did Britain’s greatest imperial triumph lead straight toward the American Revolution?',
        answer:
          'Winning the war left Britain with crippling debt and a huge frontier to police, driving Parliament to pass colonial taxes and restrict westward land claims—policies that alienated colonists.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Chain Reaction of the Seven Years’ War (1754–1763)',
    diagramSubtitle:
      'Follow how a frontier clash in Ohio redrew imperial borders and planted the seeds of 1776.',
    diagramNodes: [
      {
        id: 'na7-ohio',
        label: 'Ohio Valley Clash',
        sublabel: 'Indigenous balance of power',
        yearLabel: '1754–1758',
        accent: 'ochre',
        explanation:
          'French forts, British land speculators, and Indigenous diplomacy collided in the Ohio Valley, widening into a war fought across four continents.',
        gombrichDetail:
          'Benjamin Franklin’s 1754 Albany Plan proposed a colonial union, though neither colonies nor Crown accepted it yet.',
      },
      {
        id: 'na7-quebec',
        label: 'Fall of Quebec & Paris Treaty',
        sublabel: 'End of mainland New France',
        yearLabel: '1759–1763',
        accent: 'slate',
        explanation:
          'British naval mastery captured Quebec (1759) and Montreal (1760); in 1763 Britain absorbed French-speaking Canada while Spain took western Louisiana.',
        gombrichDetail:
          'Britain later passed the Quebec Act (1774) protecting French civil law and Catholic worship to keep Canadiens loyal.',
      },
      {
        id: 'na7-proclamation',
        label: 'Proclamation Line & Debt',
        sublabel: 'Pontiac’s War & imperial taxes',
        yearLabel: '1763',
        accent: 'terracotta',
        explanation:
          'To calm Indigenous resistance after Pontiac’s War, Britain barred settlement past the Appalachians—enraging land-hungry colonists already resisting new taxes.',
        gombrichDetail:
          'Without the French threat on their northern border, British colonists felt far less dependent on royal troops.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'The 1763 victory eliminated French power on the mainland while unleashing the frontier and tax disputes that split the British Empire.',
      nodes: [],
    },
    connectedThreads: ['na-expansion-borders', 'na-indigenous-continuity'],
  },

  {
    number: 8,
    title: 'The American Revolution',
    dateLabel: '1763 – 1783',
    startYear: 1763,
    endYear: 1783,
    era: 'na-revolutions-nations',
    primaryRegion: 'nations-politics',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    summary:
      'A decade of protests over parliamentary taxation and self-government escalated into armed rebellion in 1775, the Declaration of Independence in 1776, a crucial French alliance, and the 1783 Treaty of Paris creating the United States—while Loyalists reshaped British Canada.',
    narrativeBlocks: [
      {
        heading: 'From Tax Protests to the Declaration of Independence',
        body: 'When Parliament imposed the Stamp Act (1765), Townshend duties, and Tea Act without colonial representation, newspapers, pamphlets, and boycotts spread resistance from Boston to Charleston. After the Boston Tea Party (1773) and Britain’s Coercive Acts, delegates convened the Continental Congress in Philadelphia. Fighting erupted at Lexington and Concord in April 1775; in January 1776 Thomas Paine’s *Common Sense* galvanized public support for breaking with monarchy, and on July 4, 1776 Congress adopted the Declaration of Independence affirming natural rights and consent of the governed.',
      },
      {
        heading: 'A Continental War with Global Ripples',
        body: 'General George Washington kept the Continental Army alive through defeats in New York and brutal winter at Valley Forge until the pivotal American victory at Saratoga (1777) persuaded France—and later Spain and the Dutch Republic—to enter the war against Britain. Combined American and French forces trapped Cornwallis at Yorktown (1781), securing independence in the 1783 Treaty of Paris. Yet the Revolution was deeply complex: most Indigenous nations feared settler expansion and sided with Britain, thousands of enslaved people sought liberty on both sides, and tens of thousands of Loyalists migrated north into Nova Scotia and Quebec, laying the English-speaking foundations of modern Canada.',
      },
    ],
    pullQuote: {
      text: 'We hold these truths to be self-evident, that all men are created equal.',
      context: 'Declaration of Independence, Philadelphia, July 4, 1776 (public domain)',
      attribution: 'Declaration of Independence (1776)',
    },
    keyQuestions: [
      {
        question: 'Why was the French alliance decisive in winning American independence?',
        answer:
          'France provided money, gunpowder, troops, and the naval fleet that sealed Chesapeake Bay at Yorktown in 1781—turning a colonial rebellion into a global war Britain could not afford to continue.',
      },
      {
        question: 'How did the American Revolution reshape Canada as well as the United States?',
        answer:
          'Roughly 40,000–50,000 Loyalists (including Black Loyalists and Haudenosaunee allies) relocated north to British colonies, creating New Brunswick and Upper Canada (modern Ontario).',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Arc of the American Revolution (1763–1783)',
    diagramSubtitle:
      'Click each turning point from imperial tax crisis to Yorktown and the division of British North America.',
    diagramNodes: [
      {
        id: 'na8-protest',
        label: 'No Taxation Without Consent',
        sublabel: 'Print culture & boycotts',
        yearLabel: '1765–1774',
        accent: 'ochre',
        explanation:
          'Printers, merchants, and women’s spinning bees coordinated inter-colonial resistance against the Stamp Act and Tea Act.',
        gombrichDetail:
          'Committees of Correspondence turned thirteen distinct colonies into a coordinated political network.',
      },
      {
        id: 'na8-1776',
        label: 'Declaration of Independence',
        sublabel: 'Philadelphia, July 4, 1776',
        yearLabel: '1776',
        accent: 'terracotta',
        explanation:
          'Framed Enlightenment rights as universal truths—creating an enduring standard that abolitionists and reformers would invoke against slavery.',
        gombrichDetail:
          'Abigail Adams urged her husband John in March 1776 to “Remember the Ladies” when crafting new laws.',
      },
      {
        id: 'na8-yorktown',
        label: 'Saratoga, Yorktown & Loyalists',
        sublabel: '1783 Treaty of Paris',
        yearLabel: '1777–1783',
        accent: 'slate',
        explanation:
          'French naval support secured victory at Yorktown, while British Canada remained loyal and absorbed tens of thousands of refugees.',
        gombrichDetail:
          'The 1783 treaty granted the United States land to the Mississippi without consulting the Indigenous nations living there.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'The Revolution birthed an independent republic while dividing former British North America into the United States and British Canada.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-expansion-borders'],
  },

  {
    number: 9,
    title: 'Founding the United States and the Constitution',
    dateLabel: '1783 – 1800',
    startYear: 1783,
    endYear: 1800,
    era: 'na-revolutions-nations',
    primaryRegion: 'nations-politics',
    themes: ['philosophy-ideas', 'inventions-scripts'],
    summary:
      'After post-war debt and unrest exposed the weakness of the Articles of Confederation, delegates in Philadelphia drafted the 1787 U.S. Constitution—balancing federal power, checks and balances, and a Bill of Rights while embedding fateful compromises over slavery.',
    narrativeBlocks: [
      {
        heading: 'From Confederation Crisis to the 1787 Constitution',
        body: 'Under the wartime Articles of Confederation, the national Congress could neither levy taxes nor regulate trade, leaving states squabbling over debts and tariffs while Shays’s Rebellion (1786–1787) alarmed elites. Meeting in Philadelphia in 1787, fifty-five delegates crafted a bold new framework: a federal republic splitting authority between national and state governments and separating legislative, executive, and judicial branches so ambition would check ambition. To win ratification, supporters led by James Madison, Alexander Hamilton, and John Jay published *The Federalist* essays and promised the first ten amendments—the Bill of Rights (1791).',
      },
      {
        heading: 'Compromises Over Slavery and the First Peaceful Transfer of Power',
        body: 'The Constitution’s compromises left deep fractures. Though northern states began gradual emancipation, the Three-Fifths Compromise boosted southern congressional representation by counting three-fifths of enslaved persons while denying them citizenship, and barred Congress from ending the Atlantic slave trade until 1808. During the 1790s, President George Washington established vital norms—including stepping down after two terms—while sharp debates between Hamilton’s Federalists and Thomas Jefferson’s Republicans forged America’s first political parties, culminating in the peaceful 1800 election transfer of power.',
      },
    ],
    pullQuote: {
      text: 'We the People of the United States, in Order to form a more perfect Union…',
      context: 'Preamble to the United States Constitution, Philadelphia, 1787 (public domain)',
      attribution: 'U.S. Constitution (1787)',
    },
    keyQuestions: [
      {
        question: 'How did the 1787 Constitution solve the weaknesses of the Articles of Confederation?',
        answer:
          'It created an independent executive, national courts, and a two-house Congress empowered to tax and regulate commerce, while protecting individual liberties through the 1791 Bill of Rights.',
      },
      {
        question: 'Why was the election of 1800 a milestone for constitutional democracy?',
        answer:
          'Despite bitter partisan hostility between Federalists and Democratic-Republicans, power transferred peacefully from John Adams to Thomas Jefferson without civil war.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Constitutional Architecture of the New Republic (1783–1800)',
    diagramSubtitle:
      'Inspect the federal checks, rights guarantees, and unresolved compromises built into the 1787 charter.',
    diagramNodes: [
      {
        id: 'na9-checks',
        label: 'Separation of Powers',
        sublabel: 'Congress, President & Courts',
        yearLabel: '1787',
        accent: 'slate',
        explanation:
          'Divided authority across three federal branches plus state governments so no single faction or office could monopolize power.',
        gombrichDetail:
          'The Great Compromise paired population-based representation in the House with equal state representation in the Senate.',
      },
      {
        id: 'na9-billrights',
        label: 'The Bill of Rights',
        sublabel: 'First Ten Amendments',
        yearLabel: '1791',
        accent: 'forest',
        explanation:
          'Protected speech, press, religion, assembly, and trial by jury—answering Anti-Federalist fears of an overbearing central state.',
        gombrichDetail:
          'Washington, D.C., was laid out along the Potomac in the 1790s as a federal capital outside any single state.',
      },
      {
        id: 'na9-compromise',
        label: 'Slavery Compromises',
        sublabel: 'Three-Fifths & 1808 clause',
        yearLabel: '1787–1800',
        accent: 'terracotta',
        explanation:
          'Avoided the word “slavery” yet protected slaveholders’ political leverage—deferring a moral crisis that would erupt into Civil War.',
        gombrichDetail:
          'Meanwhile, the Haitian Revolution (1791–1804) in the Caribbean abolished slavery and founded the second independent republic in the Americas.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'The Constitution built durable democratic machinery while leaving the contradiction between liberty and slavery unresolved.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-expansion-borders'],
  },

  {
    number: 10,
    title: 'Expansion West and Removal: Louisiana Purchase (1803) and the Trail of Tears',
    dateLabel: '1800 – 1850',
    startYear: 1800,
    endYear: 1850,
    era: 'na-revolutions-nations',
    primaryRegion: 'indigenous-peoples',
    themes: ['empires-conquests', 'trade-migrations', 'inventions-scripts'],
    summary:
      'Sparked in part by the Haitian Revolution, the 1803 Louisiana Purchase doubled U.S. territory overnight; canals, steamboats, and cotton plantations drove rapid westward settlement—accompanied by federal Indian Removal policies and the deadly Trail of Tears in the 1830s.',
    narrativeBlocks: [
      {
        heading: 'Haiti, the Louisiana Purchase (1803), and Continental Ambition',
        body: 'Napoleon Bonaparte had hoped to rebuild France’s American empire using Saint-Domingue (Haiti) as its sugar base and Louisiana as its granary. When enslaved revolutionaries in Haiti defeated French armies to win independence, Napoleon abandoned his American ambitions and sold New Orleans and the entire Louisiana territory to the United States in 1803 for $15 million. Meriwether Lewis, William Clark, and Shoshone guide Sacagawea mapped rivers to the Pacific (1804–1806), while the Erie Canal (1825), steamboats, and the telegraph accelerated migration and commerce across the interior.',
      },
      {
        heading: 'Indian Removal and the Trail of Tears (1830s)',
        body: 'Rapid cotton expansion and gold rushes brought relentless pressure on Indigenous homelands east of the Mississippi. Despite Cherokee constitutional government, Sequoyah’s syllabary writing system, newspapers, and Supreme Court rulings affirming tribal sovereignty, Congress passed the Indian Removal Act of 1830 under President Andrew Jackson. Throughout the 1830s, the federal government forcibly marched tens of thousands of Choctaw, Creek, Chickasaw, Seminole, and Cherokee people west to Indian Territory (modern Oklahoma)—journeys remembered as the Trail of Tears, during which thousands died from cold, hunger, and disease.',
      },
    ],
    pullQuote: {
      text: 'By our own consent we will never abandon the land of our fathers.',
      context: 'Cherokee Nation memorial protesting forced removal to the U.S. Congress, 1830s (public domain)',
      attribution: 'Cherokee Nation Memorial (1830s)',
    },
    keyQuestions: [
      {
        question: 'How did the Haitian Revolution make the 1803 Louisiana Purchase possible?',
        answer:
          'When Haitian revolutionaries defeated Napoleon’s expeditionary army, France lost its strategic Caribbean anchor and decided to sell the vast Louisiana territory to the United States.',
      },
      {
        question: 'What made the 1830s Trail of Tears especially stark as a constitutional crisis?',
        answer:
          'The Cherokee Nation had built schools, a written syllabary, and a constitution and won legal recognition of sovereignty in the U.S. Supreme Court, yet federal removal proceeded anyway.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Twin Faces of Westward Expansion (1800–1850)',
    diagramSubtitle:
      'Click each stage to connect Caribbean revolution, territorial expansion, infrastructure, and Indigenous removal.',
    diagramNodes: [
      {
        id: 'na10-louisiana',
        label: 'Louisiana Purchase',
        sublabel: 'New Orleans to Rockies',
        yearLabel: '1803',
        accent: 'slate',
        explanation:
          'Transferred France’s claim to 828,000 square miles—though the land was actually inhabited and governed by dozens of sovereign Indigenous nations.',
        gombrichDetail:
          'Control of New Orleans unlocked the Mississippi River outlet for Midwestern farmers.',
      },
      {
        id: 'na10-transport',
        label: 'Canals, Cotton & Steamboats',
        sublabel: 'Market Revolution',
        yearLabel: '1815–1850',
        accent: 'ochre',
        explanation:
          'The cotton gin, Erie Canal, steamboats, and early railroads tied Chicago, New Orleans, and New York into an expanding continental market.',
        gombrichDetail:
          'The cotton boom expanded plantation slavery deeply into Alabama, Mississippi, Louisiana, and Texas.',
      },
      {
        id: 'na10-removal',
        label: 'Indian Removal Act',
        sublabel: 'Trail of Tears',
        yearLabel: '1830–1839',
        accent: 'terracotta',
        explanation:
          'Forcibly displaced Southeastern nations to Oklahoma, claiming roughly 4,000 Cherokee lives alone alongside heavy Choctaw, Creek, and Seminole losses.',
        gombrichDetail:
          'Despite dispossession, the displaced nations rebuilt schools, courts, and governments in Indian Territory.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Territorial growth and market integration enriched settlers while inflicting dispossession on Indigenous nations and expanding plantation slavery.',
      nodes: [],
    },
    connectedThreads: ['na-indigenous-continuity', 'na-expansion-borders'],
  },

  {
    number: 11,
    title: 'Mexico: Independence, Texas, and the Mexican-American War',
    dateLabel: '1810 – 1848',
    startYear: 1810,
    endYear: 1848,
    era: 'na-revolutions-nations',
    primaryRegion: 'nations-politics',
    themes: ['empires-conquests', 'philosophy-ideas', 'trade-migrations'],
    summary:
      'Beginning with Miguel Hidalgo’s 1810 call for independence, Mexico broke free from Spain in 1821 and abolished slavery in 1829, before conflicts over Texas, U.S. expansionism, and the 1846–1848 Mexican-American War transferred nearly half of Mexico’s northern territory—including California—to the United States.',
    narrativeBlocks: [
      {
        heading: 'Mexican Independence and Early Republic (1810–1835)',
        body: 'In September 1810, parish priest Miguel Hidalgo y Costilla rang the church bells of Dolores to summon Indigenous and mestizo villagers against Spanish colonial rule. Eleven years of turbulent warfare ended in 1821 with Mexican independence. The new republic inherited vast northern provinces stretching from Texas to California, abolished slavery across Mexico in 1829 under President Vicente Guerrero, and grappled with deep tensions between federalists, centralists, regional caudillos like Antonio López de Santa Anna, and foreign debts.',
      },
      {
        heading: 'Texas Independence and the Mexican-American War (1836–1848)',
        body: 'To populate its northern frontier, Mexico initially allowed American settlers into Texas under Mexican law—including prohibitions on slavery. Clashes over slavery, taxation, and central rule triggered the Texas Revolution (1835–1836), creating the independent Republic of Texas. When the United States annexed Texas in 1845 and disputed the southern border, war broke out in 1846. U.S. armies occupied northern Mexico and Mexico City; under the 1848 Treaty of Guadalupe Hidalgo, Mexico ceded California, New Mexico, Arizona, Nevada, and Utah—just days before the 1848 California Gold Rush transformed San Francisco overnight and reignited the U.S. crisis over slavery in new western territories.',
      },
    ],
    pullQuote: {
      text: 'The border crossed us; we did not cross the border.',
      context: 'Enduring saying of Mexican-origin communities in the Southwest incorporated by the 1848 Treaty of Guadalupe Hidalgo',
      attribution: 'Southwestern Borderland Saying',
    },
    keyQuestions: [
      {
        question: 'How did the 1848 Treaty of Guadalupe Hidalgo reshape North America?',
        answer:
          'It established the Rio Grande border and transferred roughly half of Mexico’s territory—including California and the American Southwest—to the United States, turning tens of thousands of Mexican citizens into residents of a new country.',
      },
      {
        question: 'Why did winning Mexican territory push the United States closer to Civil War?',
        answer:
          'Every newly acquired western territory sparked fierce congressional battles over whether slavery would be allowed to expand into the West.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Mexico & the Redrawing of the Southwest (1810–1848)',
    diagramSubtitle:
      'Trace the path from Mexican independence through Texas to the 1848 Treaty of Guadalupe Hidalgo.',
    diagramNodes: [
      {
        id: 'na11-1810',
        label: 'Grito de Dolores & 1821',
        sublabel: 'Independence from Spain',
        yearLabel: '1810–1829',
        accent: 'forest',
        explanation:
          'Eleven years of independence struggle ended three centuries of Spanish rule; Mexico established a republic and abolished slavery in 1829.',
        gombrichDetail:
          'Mexico’s abolition of slavery stood in sharp contrast to the expanding plantation system across the U.S. border.',
      },
      {
        id: 'na11-texas',
        label: 'Texas Secession',
        sublabel: 'Alamo, San Jacinto & annexation',
        yearLabel: '1835–1845',
        accent: 'ochre',
        explanation:
          'Disputes over centralism and slavery split Texas from Mexico in 1836; U.S. annexation in 1845 set the stage for continental war.',
        gombrichDetail:
          'Texas remained an independent republic for nine years before joining the United States.',
      },
      {
        id: 'na11-1848',
        label: 'Treaty of Guadalupe Hidalgo',
        sublabel: 'Southwest cession & Gold Rush',
        yearLabel: '1846–1848',
        accent: 'terracotta',
        explanation:
          'Ended the Mexican-American War, granted the U.S. Pacific ports at San Francisco and San Diego, and immediately set off bitter debates over slavery’s expansion.',
        gombrichDetail:
          'Gold discovered at Sutter’s Mill in January 1848 drew migrants from across the Americas, Europe, and China to California.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Between 1810 and 1848, Mexico achieved independence while war fixed the modern U.S.–Mexico continental border.',
      nodes: [],
    },
    connectedThreads: ['na-expansion-borders', 'na-slavery-freedom'],
  },

  {
    number: 12,
    title: 'The Civil War and Reconstruction',
    dateLabel: '1861 – 1877',
    startYear: 1861,
    endYear: 1877,
    era: 'na-civil-war-confederation',
    primaryRegion: 'war-migration-society',
    themes: ['empires-conquests', 'philosophy-ideas', 'inventions-scripts'],
    summary:
      'Following Abraham Lincoln’s election, eleven Southern states seceded to defend slavery, triggering the bloodiest war in U.S. history (1861–1865); Union victory and Black self-emancipation abolished slavery and added the 13th, 14th, and 15th Amendments before Reconstruction was rolled back in 1877.',
    narrativeBlocks: [
      {
        heading: 'Secession, Emancipation, and Union Victory (1861–1865)',
        body: 'When compromises over western slavery collapsed in the 1850s—amid the Fugitive Slave Act, *Dred Scott*, and the abolitionist work of Frederick Douglass and Harriet Tubman—Abraham Lincoln won the 1860 presidency on a platform opposing slavery’s expansion. Eleven Southern states formed the Confederacy and fired on Fort Sumter in April 1861. Industrial railroads, telegraph networks, and rifled weapons made battles like Antietam and Gettysburg horrifyingly lethal, claiming over 600,000 lives. As enslaved people fled to Union lines and Lincoln issued the Emancipation Proclamation (1863), nearly 200,000 Black soldiers and sailors joined the fight to preserve the Union and end bondage.',
      },
      {
        heading: 'Reconstruction’s Breakthrough and Rollback (1865–1877)',
        body: 'Victory brought a “second founding”: the Thirteenth Amendment (1865) abolished slavery, the Fourteenth (1868) established birthright citizenship and equal protection, and the Fifteenth (1870) barred racial denial of men’s voting rights. Across the South, formerly enslaved citizens built schools, reunified families, and elected Black lawmakers to state legislatures and Congress. Yet violent backlash by white supremacist groups like the Ku Klux Klan, northern exhaustion, and the political bargain of 1877 withdrew federal troops—ushering in decades of Jim Crow segregation while leaving the Reconstruction amendments embedded in the Constitution for future generations to reclaim.',
      },
    ],
    pullQuote: {
      text: 'That this nation, under God, shall have a new birth of freedom.',
      context: 'Abraham Lincoln, Gettysburg Address, November 19, 1863 (public domain)',
      attribution: 'Abraham Lincoln (1863)',
    },
    keyQuestions: [
      {
        question: 'How did the Civil War change from a war for Union into a war for emancipation?',
        answer:
          'Enslaved people fleeing to Union armies forced the issue on the ground, and Lincoln’s 1863 Emancipation Proclamation linked Union victory directly to destroying slavery.',
      },
      {
        question: 'Why do historians call Reconstruction America’s “Second Founding”?',
        answer:
          'The 13th, 14th, and 15th Amendments transformed the Constitution by abolishing slavery and writing birthright citizenship and equal protection under law into federal authority.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'From Secession to the Second Founding (1861–1877)',
    diagramSubtitle:
      'Click each stage to trace how war, emancipation, and constitutional amendments remade the United States.',
    diagramNodes: [
      {
        id: 'na12-war',
        label: 'Secession & Total War',
        sublabel: 'Fort Sumter to Appomattox',
        yearLabel: '1861–1865',
        accent: 'terracotta',
        explanation:
          'Railroads, ironclads, and mass mobilization turned the conflict into a modern industrial war testing whether a constitutional republic could endure.',
        gombrichDetail:
          'Gettysburg and Vicksburg in July 1863 shifted momentum decisively toward the Union.',
      },
      {
        id: 'na12-emancipation',
        label: 'Emancipation & Black Soldiers',
        sublabel: '4 million freed from bondage',
        yearLabel: '1863–1865',
        accent: 'ochre',
        explanation:
          'Self-emancipation, the 1863 Proclamation, and nearly 200,000 Black Union troops shattered the Confederacy’s slave labor system from within.',
        gombrichDetail:
          'Juneteenth (June 19, 1865) commemorates federal news of emancipation reaching Galveston, Texas.',
      },
      {
        id: 'na12-amendments',
        label: '13th, 14th & 15th Amendments',
        sublabel: 'Citizenship & 1877 retreat',
        yearLabel: '1865–1877',
        accent: 'slate',
        explanation:
          'Wrote freedom, birthright citizenship, and voting protections into law, though Jim Crow disenfranchisement curtailed them for nearly a century.',
        gombrichDetail:
          'Hiram Revels and Blanche K. Bruce became the first Black U.S. Senators during Reconstruction.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'The Civil War ended chattel slavery and redefined American citizenship, initiating an unfinished struggle for equal rights.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-expansion-borders'],
  },

  {
    number: 13,
    title: 'Industrial America and Immigration: The Gilded Age',
    dateLabel: '1877 – 1900',
    startYear: 1877,
    endYear: 1900,
    era: 'na-civil-war-confederation',
    primaryRegion: 'war-migration-society',
    themes: ['inventions-scripts', 'trade-migrations', 'philosophy-ideas'],
    summary:
      'In the late nineteenth century, steel mills, transcontinental railroads, electricity, and mass immigration from Europe and Asia propelled the United States into an industrial giant—marked by glittering wealth, fierce labor strikes, Plains Indian Wars, and rising exclusion laws.',
    narrativeBlocks: [
      {
        heading: 'Steel, Railroads, and the Rise of Industrial Cities',
        body: 'After the transcontinental railroad joined East and West in 1869—built largely by Chinese and Irish laborers—steel, oil refining, and electric power transformed North America at breathtaking speed. Chicago rose from its 1871 fire as the rail and grain capital of the Midwest, pioneering steel-frame skyscrapers, while industrial titans built vast monopolies in oil, steel, and finance. Mark Twain coined the label “Gilded Age” to capture the contrast between dazzling new fortunes and crowded factory tenements, sparking labor unions, Populist farm movements, and calls for reform.',
      },
      {
        heading: 'Mass Immigration, Exclusion, and the Closing of the Frontier',
        body: 'Between 1877 and 1900, millions of immigrants arrived through ports like New York’s Ellis Island and San Francisco—from Italy, Eastern Europe, Ireland, Germany, Scandinavia, China, and Japan—infusing cities with new languages, neighborhoods, and civic life. Yet welcoming rhetoric clashed with nativism: Congress passed the Chinese Exclusion Act of 1882, the first major federal law restricting immigration by nationality. Meanwhile, railroads and bison slaughter devastated Plains Indigenous lifeways, culminating in forced reservation confinement and the tragedy at Wounded Knee (1890).',
      },
    ],
    pullQuote: {
      text: 'Give me your tired, your poor, your huddled masses yearning to breathe free.',
      context: 'Emma Lazarus, “The New Colossus” (1883), inscribed at the Statue of Liberty (public domain)',
      attribution: 'Emma Lazarus (1883)',
    },
    keyQuestions: [
      {
        question: 'Why is the late nineteenth century called the “Gilded Age”?',
        answer:
          'Like a thin gold coating over cheap metal, rapid industrial growth and opulent mansions masked stark inequality, hazardous factory labor, political corruption, and racial exclusion.',
      },
      {
        question: 'How did railroads transform both cities and the Great Plains?',
        answer:
          'Rails turned hubs like Chicago and San Francisco into national markets while fragmenting bison herds and accelerating military conquest of Plains Indigenous nations.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Engines & Tensions of the Gilded Age (1877–1900)',
    diagramSubtitle:
      'Click each force to see how railroads, industry, immigration, and exclusion reshaped the continent.',
    diagramNodes: [
      {
        id: 'na13-rails',
        label: 'Rails, Steel & Skyscrapers',
        sublabel: 'Chicago & industrial surge',
        yearLabel: '1869–1900',
        accent: 'ochre',
        explanation:
          'Bessemer steel, electric lighting, telephones, and transcontinental rail networks propelled the U.S. to the world’s top manufacturing output.',
        gombrichDetail:
          'Standardized railway time zones (1883) literally synchronized clocks across North America.',
      },
      {
        id: 'na13-immigration',
        label: 'Global Immigration & Exclusion',
        sublabel: 'Ellis Island & 1882 Act',
        yearLabel: '1877–1900',
        accent: 'slate',
        explanation:
          'Millions of newcomers built urban America’s factories and communities, even as the 1882 Chinese Exclusion Act imposed strict racial barriers.',
        gombrichDetail:
          'Immigrant neighborhoods fostered mutual-aid societies, foreign-language presses, and labor organizing.',
      },
      {
        id: 'na13-plains',
        label: 'Plains Wars & Labor Reform',
        sublabel: 'Wounded Knee & Populists',
        yearLabel: '1877–1896',
        accent: 'terracotta',
        explanation:
          'Western Indigenous nations resisted dispossession through battles like Little Bighorn (1876) before reservation confinement, while farmers and workers organized for fairer laws.',
        gombrichDetail:
          'These tensions directly fueled the Progressive reforms of the early twentieth century.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'Industrial scale, global migration, and frontier dispossession forged modern urban North America.',
      nodes: [],
    },
    connectedThreads: ['na-immigration-continent', 'na-indigenous-continuity'],
  },

  {
    number: 14,
    title: 'Canada: Confederation and the West',
    dateLabel: '1867 – 1914',
    startYear: 1867,
    endYear: 1914,
    era: 'na-civil-war-confederation',
    primaryRegion: 'nations-politics',
    themes: ['empires-conquests', 'trade-migrations', 'philosophy-ideas'],
    summary:
      'Uniting British North American provinces in 1867 under a federal parliament in Ottawa, the new Dominion of Canada built a transcontinental railway to the Pacific, opened the Prairie West to global settlers, and navigated French-English duality alongside profound impacts on Indigenous and Métis peoples.',
    narrativeBlocks: [
      {
        heading: 'Confederation in 1867 and the Canadian Pacific Railway',
        body: 'Motivated by political deadlock, trade shifts, and concern over U.S. expansion after the American Civil War, leaders of Ontario, Quebec, Nova Scotia, and New Brunswick negotiated Confederation under the British North America Act of 1867. With Ottawa as the federal capital and John A. Macdonald as first prime minister, the Dominion soon expanded from sea to sea as Manitoba, British Columbia, and Prince Edward Island joined. Completing the Canadian Pacific Railway in 1885—built with thousands of Chinese workers who later faced discriminatory head taxes—bound the vast continent together.',
      },
      {
        heading: 'The Prairie West, Métis Resistance, and Indigenous Treaties',
        body: 'Expansion into the Prairie West transformed societies that had lived there for generations. Métis leader Louis Riel led resistances in Red River (1869–1870, securing Manitoba’s entry into Confederation) and the North-West (1885). Federal authorities negotiated Numbered Treaties with First Nations across the prairies while enacting the Indian Act and residential school policies that sought forced assimilation—a painful legacy Canada still confronts today. Meanwhile, millions of immigrants from Britain, Ukraine, Eastern Europe, and the United States turned the Canadian prairies into a major wheat-growing region before 1914.',
      },
    ],
    pullQuote: {
      text: 'From sea to sea (A mari usque ad mare).',
      context: 'Motto of Canada adopted after Confederation and expansion to the Pacific (public domain)',
      attribution: 'Motto of Canada',
    },
    keyQuestions: [
      {
        question: 'Why did British North American provinces unite in Confederation in 1867?',
        answer:
          'Union resolved political stalemate between French-speaking Quebec and English-speaking Ontario, built a shared market after U.S. reciprocity ended, and strengthened defense along the border.',
      },
      {
        question: 'How did westward expansion affect Indigenous and Métis communities in Canada?',
        answer:
          'While Métis resistance helped create Manitoba, federal railway settlement, the Indian Act, and residential schools severely disrupted Indigenous sovereignty, languages, and families.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Making Modern Canada: Confederation to 1914',
    diagramSubtitle:
      'Click each pillar to see how parliament, rail, western treaties, and migration shaped the Dominion.',
    diagramNodes: [
      {
        id: 'na14-1867',
        label: '1867 Confederation',
        sublabel: 'Dominion & Ottawa capital',
        yearLabel: '1867',
        accent: 'slate',
        explanation:
          'Joined four initial provinces into a self-governing federal parliamentary democracy balancing provincial autonomy—including Quebec’s French civil heritage—with national unity.',
        gombrichDetail:
          'Unlike the United States, Canada achieved self-government through constitutional negotiation rather than revolutionary war.',
      },
      {
        id: 'na14-cpr',
        label: 'Canadian Pacific Railway',
        sublabel: 'Atlantic to Pacific link',
        yearLabel: '1881–1885',
        accent: 'ochre',
        explanation:
          'Fulfilled the promise that brought British Columbia into Confederation, linking Montreal and Ottawa to the Prairies and Vancouver.',
        gombrichDetail:
          'Thousands of Chinese laborers carved the most treacherous mountain passes through British Columbia.',
      },
      {
        id: 'na14-west',
        label: 'Métis, Treaties & Prairie Boom',
        sublabel: 'Red River to 1914 wheat surge',
        yearLabel: '1869–1914',
        accent: 'forest',
        explanation:
          'Prairie immigration boomed alongside contested Indigenous treaties, Louis Riel’s resistances, and federal assimilation policies.',
        gombrichDetail:
          'Alberta and Saskatchewan entered Confederation as provinces in 1905 during the peak of prairie settlement.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Between 1867 and 1914, Canada expanded from four eastern provinces into a transcontinental nation shaped by French, English, Indigenous, and immigrant histories.',
      nodes: [],
    },
    connectedThreads: ['na-expansion-borders', 'na-indigenous-continuity', 'na-immigration-continent'],
  },

  {
    number: 15,
    title: 'World Wars and the United States as a World Power',
    dateLabel: '1914 – 1945',
    startYear: 1914,
    endYear: 1945,
    era: 'na-modern-continent',
    primaryRegion: 'war-migration-society',
    themes: ['empires-conquests', 'inventions-scripts', 'trade-migrations'],
    summary:
      'Two global wars and the Great Depression reshaped the entire continent: Canada fought from 1914 onward, Mexico forged a new revolutionary republic, women won suffrage, the New Deal expanded social protections, and by 1945 the United States emerged as the world’s foremost economic and military power.',
    narrativeBlocks: [
      {
        heading: 'World War I, Women’s Suffrage, and the Great Depression',
        body: 'Canada entered World War I immediately in 1914—forging national identity at battles like Vimy Ridge (1917)—while the United States joined in 1917, tipping the balance in Europe. At home, decades of suffragist organizing won women the federal vote in Canada (1918 for most women) and the U.S. Nineteenth Amendment (1920), while the Great Migration carried hundreds of thousands of Black Americans from the rural South to northern and midwestern cities like Chicago. Meanwhile, the Mexican Revolution (1910–1920) produced the landmark 1917 Constitution and modern social reforms. When the 1929 stock market crash triggered the Great Depression, mass unemployment hit all three nations; President Franklin D. Roosevelt’s New Deal created Social Security, banking safeguards, and public works.',
      },
      {
        heading: 'World War II and the Dawn of the Atomic Age (1939–1945)',
        body: 'Canada declared war on Nazi Germany in September 1939, and after Japan attacked Pearl Harbor in December 1941, the United States mobilized as the “Arsenal of Democracy”—joined by Mexico, whose Bracero agricultural workers sustained wartime farms and whose air squadron served in the Pacific. Factories powered by millions of women workers produced ships, aircraft, and radar at unmatched scale, yet wartime fear also produced the unjust internment of Japanese Americans and Japanese Canadians. Following D-Day (1944), victory in Europe, and the U.S. atomic bombings of Hiroshima and Nagasaki (August 1945), North America stood unbombed and central to building the United Nations.',
      },
    ],
    pullQuote: {
      text: 'The only thing we have to fear is fear itself.',
      context: 'Franklin D. Roosevelt, First Inaugural Address, Washington, D.C., March 4, 1933 (public domain)',
      attribution: 'Franklin D. Roosevelt (1933)',
    },
    keyQuestions: [
      {
        question: 'How did the Great Depression and World War II transform the role of government?',
        answer:
          'New Deal programs and wartime mobilization expanded federal responsibility for employment, infrastructure, social insurance, and scientific research across North America.',
      },
      {
        question: 'How did Canada and Mexico participate in the 1914–1945 era?',
        answer:
          'Canada fought from the opening days of both World Wars—gaining full diplomatic independence by 1931—while Mexico consolidated its 1917 revolutionary constitution and contributed vital labor and resources to the Allied war effort.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Depression, War & Continental Ascent (1914–1945)',
    diagramSubtitle:
      'Click each milestone to see how three turbulent decades turned North America into the pivot of world affairs.',
    diagramNodes: [
      {
        id: 'na15-ww1',
        label: 'WWI & Suffrage',
        sublabel: 'Vimy Ridge & 19th Amendment',
        yearLabel: '1914–1920',
        accent: 'slate',
        explanation:
          'Wartime service boosted Canadian nationhood and U.S. global finance, while women secured voting rights across Canada and the United States.',
        gombrichDetail:
          'Simultaneously, Mexico’s 1917 Constitution pioneered constitutional labor and land rights.',
      },
      {
        id: 'na15-newdeal',
        label: 'Depression & New Deal',
        sublabel: '1929 crash & safety net',
        yearLabel: '1929–1939',
        accent: 'ochre',
        explanation:
          'Economic collapse and Dust Bowl droughts devastated families across the U.S., Canada, and Mexico, inspiring durable social-welfare institutions.',
        gombrichDetail:
          'Over 1 million Mexican-origin residents—including U.S. citizens—were pressured or deported out of the U.S. during Depression “repatriation” drives.',
      },
      {
        id: 'na15-ww2',
        label: 'WWII & Global Leadership',
        sublabel: 'Allied victory & 1945 UN',
        yearLabel: '1939–1945',
        accent: 'terracotta',
        explanation:
          'Continental industrial output, Allied military cooperation, and the 1945 San Francisco UN Charter launched a new international order.',
        gombrichDetail:
          'Black soldiers’ “Double V” campaign—victory over fascism abroad and racism at home—energized the postwar Civil Rights Movement.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'Out of depression and global war, the United States emerged as a superpower alongside an increasingly autonomous Canada and reform-era Mexico.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-immigration-continent'],
  },

  {
    number: 16,
    title: 'The Cold War and Civil Rights',
    dateLabel: '1945 – 1968',
    startYear: 1945,
    endYear: 1968,
    era: 'na-modern-continent',
    primaryRegion: 'war-migration-society',
    themes: ['philosophy-ideas', 'empires-conquests', 'inventions-scripts'],
    summary:
      'As nuclear rivalry with the Soviet Union defined global geopolitics—culminating in the 1962 Cuban Missile Crisis and the Space Race—grassroots African American organizing dismantled Jim Crow segregation through the 1964 Civil Rights Act and 1965 Voting Rights Act, while Canada forged universal Medicare.',
    narrativeBlocks: [
      {
        heading: 'Cold War Containment, Suburbs, and the Caribbean Flashpoint',
        body: 'After 1945, the United States and Canada joined NATO to counter Soviet power while booming postwar economies funded highways, suburbs, and universities. Cold War fears triggered domestic McCarthyism and proxy conflicts in Korea and Latin America, coming closest to nuclear catastrophe in October 1962 during the Cuban Missile Crisis just ninety miles off Florida’s coast. Competition with Moscow also spurred massive investments in science and computing—propelling the Apollo moon program and Silicon Valley’s early semiconductor industry near San Francisco.',
      },
      {
        heading: 'The Civil Rights Movement and Continental Rights Renewal',
        body: 'Even as Washington championed freedom abroad, legal segregation endured at home. Led by everyday citizens, students, and figures like Rosa Parks, Fannie Lou Hamer, Thurgood Marshall, and Dr. Martin Luther King Jr., the Civil Rights Movement used legal challenges (*Brown v. Board of Education*, 1954), the Montgomery Bus Boycott, sit-ins, Freedom Rides, the 1963 March on Washington, and Selma marches to win the Civil Rights Act (1964) and Voting Rights Act (1965), alongside the 1965 Immigration Act ending racial quotas. Across the continent, Canada introduced universal public healthcare (Medicare) and adopted its Maple Leaf flag (1965), while Mexico hosted the 1968 Olympics amid student democracy protests.',
      },
    ],
    pullQuote: {
      text: 'Injustice anywhere is a threat to justice everywhere.',
      context: 'Dr. Martin Luther King Jr., Letter from Birmingham Jail, April 16, 1963',
      attribution: 'Dr. Martin Luther King Jr. (1963)',
    },
    keyQuestions: [
      {
        question: 'How did the Cold War intersect with the U.S. Civil Rights Movement?',
        answer:
          'Soviet propaganda routinely pointed to American Jim Crow segregation to undercut U.S. moral authority worldwide, adding international urgency to domestic civil rights organizing.',
      },
      {
        question: 'How did 1965 transform immigration to the United States and Canada?',
        answer:
          'The 1965 U.S. Immigration Act—and Canada’s 1967 points system—abolished race-based national quotas, opening both nations to large new communities from Asia, Latin America, the Caribbean, and Africa.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Cold War Rivalry & Civil Rights Breakthrough (1945–1968)',
    diagramSubtitle:
      'Explore how global superpower competition ran alongside transformative struggles for civil rights at home.',
    diagramNodes: [
      {
        id: 'na16-coldwar',
        label: 'Cold War & 1962 Cuba Crisis',
        sublabel: 'NATO, containment & Space Race',
        yearLabel: '1947–1968',
        accent: 'slate',
        explanation:
          'Superpower rivalry structured U.S. and Canadian defense, sparked the 1962 Cuban Missile Crisis, and accelerated aerospace and computing innovation.',
        gombrichDetail:
          'Mexico pursued an independent foreign policy, maintaining diplomatic ties across Cold War divides.',
      },
      {
        id: 'na16-civilrights',
        label: 'Civil Rights Revolution',
        sublabel: '1954 Brown to 1964–65 Acts',
        yearLabel: '1954–1968',
        accent: 'terracotta',
        explanation:
          'Nonviolent direct action and court victories ended legal segregation and federalized voting rights protection—fulfilling long-deferred promises of Reconstruction.',
        gombrichDetail:
          '1968 brought seismic shocks—including the assassinations of Martin Luther King Jr. and Robert F. Kennedy and Mexico City’s Tlatelolco tragedy.',
      },
      {
        id: 'na16-immigration',
        label: '1965 Immigration & Medicare',
        sublabel: 'New pluralism across borders',
        yearLabel: '1965–1968',
        accent: 'forest',
        explanation:
          'Ending racial immigration quotas in the U.S. and Canada diversified North America while Canadian Medicare and Quebec’s Quiet Revolution modernized Canadian society.',
        gombrichDetail:
          'Cesar Chavez and Dolores Huerta also organized Latino and Filipino farmworkers in California during the 1960s.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'Between 1945 and 1968, grassroots movements expanded citizenship and opened immigration even under the shadow of Cold War nuclear rivalry.',
      nodes: [],
    },
    connectedThreads: ['na-slavery-freedom', 'na-immigration-continent'],
  },

  {
    number: 17,
    title: 'North America after 1968: Vietnam, NAFTA, and Globalisation',
    dateLabel: '1968 – 2001',
    startYear: 1968,
    endYear: 2001,
    era: 'na-modern-continent',
    primaryRegion: 'nations-politics',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'From the divisive Vietnam War and Watergate through the end of the Cold War, North America shifted from industrial manufacturing toward personal computing, internet networks, constitutional renewal in Canada, multiparty democracy in Mexico, and continental free trade under NAFTA (1994).',
    narrativeBlocks: [
      {
        heading: 'Vietnam, Constitutional Renewal, and Democratic Transitions',
        body: 'The Vietnam War (ending for U.S. forces in 1973) and the 1974 Watergate scandal shook American trust in government, even as environmental, women’s, Indigenous (American Indian Movement), and LGBTQ movements reshaped public life. In 1982, Canada patriated its Constitution with the Charter of Rights and Freedoms—explicitly recognizing Aboriginal and treaty rights—while managing Quebec sovereignty referendums (1980, 1995). In Mexico, decades of one-party rule by the PRI gradually opened to multiparty competition, culminating in the historic 2000 opposition presidential victory.',
      },
      {
        heading: 'The Digital Revolution and NAFTA (1994)',
        body: 'As the Soviet Union dissolved in 1991, North America’s economy underwent profound restructuring. Traditional Rust Belt manufacturing shrank while microprocessors, personal computers, and the World Wide Web—pioneered around San Francisco’s Silicon Valley and research universities across the U.S. and Canada—ignited the digital age. On January 1, 1994, the North American Free Trade Agreement (NAFTA) linked Canada, the United States, and Mexico into one of the world’s largest integrated trade blocs, boosting cross-border supply chains while sparking fierce debates over factory jobs, rural Mexican farming (including the 1994 Zapatista uprising in Chiapas), and migration.',
      },
    ],
    pullQuote: {
      text: 'The existing aboriginal and treaty rights of the aboriginal peoples of Canada are hereby recognized and affirmed.',
      context: 'Constitution Act of Canada, Section 35, 1982 (public domain)',
      attribution: 'Canadian Constitution Act (1982)',
    },
    keyQuestions: [
      {
        question: 'How did NAFTA (1994) reshape relations among Canada, Mexico, and the United States?',
        answer:
          'By phasing out most tariffs, NAFTA deeply intertwined continental auto, energy, and agricultural supply chains—generating trade growth alongside sharp debates over job shifts and rural displacement.',
      },
      {
        question: 'What major political milestones occurred in Canada and Mexico between 1982 and 2000?',
        answer:
          'Canada adopted its 1982 Charter of Rights and Freedoms with constitutional Indigenous rights recognition, and Mexico achieved a peaceful transition from 71 years of one-party PRI rule in 2000.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'Restructuring a Continent (1968–2001)',
    diagramSubtitle:
      'Click each shift to trace how digital tech, democratic reforms, and NAFTA reshaped North America.',
    diagramNodes: [
      {
        id: 'na17-rights',
        label: 'Post-1968 Political Shifts',
        sublabel: 'Vietnam, Watergate & 1982 Charter',
        yearLabel: '1968–1982',
        accent: 'terracotta',
        explanation:
          'Protests over Vietnam, environmental legislation, Indigenous activism, and Canada’s 1982 Charter expanded rights accountability.',
        gombrichDetail:
          'Canada’s 1999 creation of the Inuit-governed territory of Nunavut marked a major milestone in Indigenous self-government.',
      },
      {
        id: 'na17-digital',
        label: 'Personal Computing & Web',
        sublabel: 'Silicon Valley to global network',
        yearLabel: '1976–2000',
        accent: 'slate',
        explanation:
          'Microchips, personal computers, and the internet shifted economic weight toward software, services, and global communications.',
        gombrichDetail:
          'University and public-sector research laid the groundwork for the commercial internet boom of the 1990s.',
      },
      {
        id: 'na17-nafta',
        label: 'NAFTA & Mexican Democracy',
        sublabel: 'Trilateral trade & 2000 election',
        yearLabel: '1994–2000',
        accent: 'ochre',
        explanation:
          'Integrated Canada, Mexico, and the U.S. economically while Mexico transitioned to multiparty democracy in 2000.',
        gombrichDetail:
          'The 1994 Zapatista uprising in Chiapas launched on the very day NAFTA took effect, highlighting Indigenous economic concerns.',
      },
    ],
    mechanismFlow: {
      layout: 'chain',
      caption:
        'By 2001, digital networks and trilateral trade bound Canada, the United States, and Mexico closer than ever while raising new questions of equity.',
      nodes: [],
    },
    connectedThreads: ['na-expansion-borders', 'na-indigenous-continuity', 'na-immigration-continent'],
  },

  {
    number: 18,
    title: 'North America Today',
    dateLabel: '2001 – present',
    startYear: 2001,
    endYear: 2025,
    era: 'na-modern-continent',
    primaryRegion: 'war-migration-society',
    themes: ['trade-migrations', 'inventions-scripts', 'philosophy-ideas'],
    summary:
      'Since 2001, North America has navigated the aftermath of September 11, the 2008 financial crisis, the smartphone and AI revolutions, demographic diversity, climate extremes, and ongoing reckonings over democracy, border migration, and Indigenous reconciliation across Canada, Mexico, and the United States.',
    narrativeBlocks: [
      {
        heading: 'From 9/11 and the 2008 Crisis to a Digital Continent',
        body: 'The terrorist attacks of September 11, 2001 reshaped North American security, tightening U.S.–Canada and U.S.–Mexico borders and drawing the United States and Canada into long overseas wars in Afghanistan (and the U.S. into Iraq). The 2008 global financial crisis and the 2020 COVID-19 pandemic tested economic resilience across all three countries, even as smartphones, cloud platforms, green energy, and artificial intelligence transformed daily work and politics. In 2020, the USMCA (CUSMA/T-MEC) updated NAFTA to preserve North America’s deeply intertwined supply chains.',
      },
      {
        heading: 'Pluralism, Reconciliation, and Shared Continental Futures',
        body: 'Twenty-first-century North America is more demographically diverse and interconnected than at any moment in its history—marked by historic milestones such as the 2008 election of Barack Obama as the first Black U.S. president, Canada’s Truth and Reconciliation Commission (2015) confronting residential schools, and Mexico’s 2024 election of its first woman president, Claudia Sheinbaum. Across all three nations, citizens face common continental challenges: political polarization, migration along shared corridors, climate change from Arctic thaw to western wildfires, and the continuing effort to honor Indigenous sovereignty and democratic equality.',
      },
    ],
    pullQuote: {
      text: 'Reconciliation is about establishing and maintaining a mutually respectful relationship between Aboriginal and non-Aboriginal peoples.',
      context: 'Truth and Reconciliation Commission of Canada, Final Report, 2015',
      attribution: 'Truth and Reconciliation Commission of Canada (2015)',
    },
    keyQuestions: [
      {
        question: 'Why does viewing North America as a whole continent matter in the twenty-first century?',
        answer:
          'Trade, migration, energy grids, watersheds, wildfire smoke, and Indigenous nations all cross national borders—meaning Canada, Mexico, and the United States share deeply linked futures.',
      },
      {
        question: 'How do earlier threads still echo in North America today?',
        answer:
          'Debates over Indigenous sovereignty, civil rights, border policy, and immigrant belonging continue the very same four threads traced from Beringia and 1492 to the present.',
      },
    ],
    diagramKind: 'structured-mechanism',
    diagramTitle: 'North America in the 21st Century (2001–Present)',
    diagramSubtitle:
      'Click each lens to see how security, technology, reconciliation, and continental ties shape today’s North America.',
    diagramNodes: [
      {
        id: 'na18-shocks',
        label: '9/11, 2008 & Pandemic',
        sublabel: 'Borders & resilience',
        yearLabel: '2001–2022',
        accent: 'terracotta',
        explanation:
          'Global shocks tightened border security and exposed inequality while underscoring how closely U.S., Canadian, and Mexican economies rely on one another.',
        gombrichDetail:
          'The 2020 USMCA trade pact replaced NAFTA while keeping continental manufacturing deeply linked.',
      },
      {
        id: 'na18-tech',
        label: 'Digital & Climate Transition',
        sublabel: 'Smartphones, AI & clean energy',
        yearLabel: '2007–Present',
        accent: 'slate',
        explanation:
          'Mobile computing and AI transformed media and labor, while intensifying heatwaves, hurricanes, and Arctic warming demanded continental climate action.',
        gombrichDetail:
          'North American cities from Toronto and Montreal to Mexico City and San Francisco anchor major tech and cultural hubs.',
      },
      {
        id: 'na18-pluralism',
        label: 'Pluralism & Reconciliation',
        sublabel: 'Indigenous rights & democracy',
        yearLabel: '2008–Present',
        accent: 'forest',
        explanation:
          'Historic political milestones, immigration debates, and Canada’s Truth and Reconciliation work show a continent continually negotiating who belongs.',
        gombrichDetail:
          'Over 600 First Nations, Métis, and Inuit communities in Canada, 574 federally recognized tribes in the U.S., and dozens of Indigenous language groups in Mexico remain vital living societies.',
      },
    ],
    mechanismFlow: {
      layout: 'radial',
      caption:
        'From First Peoples to a continent of half a billion residents, North America’s history remains an ongoing, interconnected story.',
      nodes: [],
    },
    connectedThreads: [
      'na-indigenous-continuity',
      'na-expansion-borders',
      'na-slavery-freedom',
      'na-immigration-continent',
    ],
  },
];
