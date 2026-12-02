import type { EastAsiaStop } from '../types/history.ts';

/**
 * Cross-Cutting Thread: Church in East Asia (10 stops, 635 CE – present).
 * Lives inside the Church History module and links directly to parallel chapters
 * in BOTH the China module (18 chapters) and the Korea module (14 chapters).
 * Every stop carries substantive "Meanwhile in China" and "Meanwhile in Korea" context.
 */
export const EAST_ASIA_CHURCH_STOPS: ReadonlyArray<EastAsiaStop> = [
  {
    id: 'ea-01-alopen-changan',
    number: 1,
    title: 'Nestorian Christians reach Chang’an',
    year: 635,
    dateLabel: '635 CE',
    summary:
      'Traveling the Silk Road from Persian Mesopotamia, Syriac Bishop Alopen of the Church of the East arrived at Tang China’s capital Chang’an (modern Xi’an). Emperor Taizong examined translated scriptures in the imperial library and issued a 638 edict permitting churches across the realm under the name “Luminous Religion” (Jingjiao).',
    significance:
      'Proves Christianity reached East Asia along Asian caravan routes centuries before medieval European friars or early modern sea voyages.',
    churchChapter: 6,
    chinaChapter: 7,
    chinaParallel:
      'Tang China (Ch. 7): Emperor Taizong is consolidating the cosmopolitan early Tang Empire, making Chang’an an open Silk Road crossroads of roughly one million residents.',
    koreaChapter: 3,
    koreaParallel:
      'Three Kingdoms Korea (Ch. 3): Goguryeo, Baekje, and Silla are locked in fierce rivalry; Queen Seondeok reigns in Silla (632–647), building the Cheomseongdae observatory and sending scholars to Tang Chang’an.',
    cityName: 'Chang’an (Xi’an)',
    coords: [108.94, 34.34],
  },
  {
    id: 'ea-02-xian-stele',
    number: 2,
    title: 'The Xi’an Stele',
    year: 781,
    dateLabel: '781 CE',
    summary:
      'Christian monks and officials erected a nine-foot limestone monument in Chang’an inscribed in both Chinese and Syriac, topped by a cross rising from a lotus blossom. Its text recorded 150 years of Christian monasteries, imperial patronage, and translated theology in Tang China before the 845 anti-monastic purge buried the stone until its 1625 rediscovery.',
    significance:
      'Stands as the earliest monumental physical record of Christianity translated into classical Chinese thought and artistry.',
    churchChapter: 6,
    chinaChapter: 7,
    chinaParallel:
      'Tang China (Ch. 7): The empire is slowly recovering from the catastrophic An Lushan Rebellion (755–763), while Tang poetry and woodblock printing continue to mature.',
    koreaChapter: 4,
    koreaParallel:
      'Unified Silla & Balhae (Ch. 4): Unified Silla is at its Gyeongju Buddhist golden age (Seokguram and Bulguksa recently completed) while Balhae thrives across Manchuria and northern Korea.',
    cityName: 'Xi’an',
    coords: [108.94, 34.34],
  },
  {
    id: 'ea-03-franciscans-beijing',
    number: 3,
    title: 'Franciscans in Yuan Beijing',
    year: 1294,
    dateLabel: '1294 CE',
    summary:
      'Crossing Eurasia under the Pax Mongolica, Italian Franciscan John of Montecorvino reached Yuan Beijing (Dadu) in 1294, built churches near the imperial palace, baptized thousands, trained a local boys’ choir, and translated the New Testament and Psalms into the local tongue before Pope Clement V named him Archbishop of Khanbaliq in 1307.',
    significance:
      'Established the first Latin Catholic archdiocese in East Asia, demonstrating how trans-Eurasian Mongol roads briefly linked Rome and Beijing.',
    churchChapter: 9,
    chinaChapter: 9,
    chinaParallel:
      'Yuan Dynasty (Ch. 9): Kublai Khan dies in 1294 after uniting China under Mongol rule; his capital Dadu (Beijing) hosts Persian astronomers, Venetian merchants, and foreign envoys.',
    koreaChapter: 5,
    koreaParallel:
      'Goryeo Dynasty (Ch. 5): Having endured Mongol invasions and carved the Tripitaka Koreana, Goryeo is now closely linked to Yuan Beijing by royal intermarriage and scholar exchanges.',
    cityName: 'Beijing (Dadu)',
    coords: [116.4, 39.9],
  },
  {
    id: 'ea-04-matteo-ricci',
    number: 4,
    title: 'Matteo Ricci in Ming China',
    year: 1601,
    dateLabel: '1582 – 1601 CE',
    summary:
      'Italian Jesuit Matteo Ricci arrived in Macau in 1582, mastered classical Chinese, adopted Confucian scholar robes, and won permission to settle in Ming Beijing in 1601. Partnering with Chinese statesman Xu Guangqi, Ricci translated Euclid’s geometry, produced an integrated world map, and wrote "The True Meaning of the Lord of Heaven" (Tianzhu Shiyi).',
    significance:
      'Pioneered respectful intellectual inculturation—engaging Confucian classics, astronomy, and cartography rather than colonial force.',
    churchChapter: 12,
    chinaChapter: 10,
    chinaParallel:
      'Ming Dynasty (Ch. 10): The Wanli Emperor reigns over a booming commercial, silver-rich late Ming society whose scholars debate philosophy, science, and governance.',
    koreaChapter: 8,
    koreaParallel:
      'Imjin War & Joseon Recovery (Ch. 8): Korea has just survived Japan’s devastating 1592–1598 Imjin invasions thanks to Admiral Yi Sun-sin, Righteous Armies, and Ming allied aid.',
    cityName: 'Beijing',
    coords: [116.4, 39.9],
  },
  {
    id: 'ea-05-books-to-korea',
    number: 5,
    title: 'Christianity reaches Korea through books from China',
    year: 1614,
    dateLabel: 'early 1600s',
    summary:
      'Without a single foreign missionary crossing the Yalu River, annual Joseon diplomatic envoys to Beijing carried Matteo Ricci’s world maps and Chinese Christian treatises back to Seoul. Practical Learning (Silhak) scholars such as Yi Su-gwang (who reviewed Ricci’s book in 1614) and later Yi Ik studied “Western Learning” (Seohak) intently for generations.',
    significance:
      'Created one of world history’s rarest bridges: an East Asian scholarly dialogue in classical Chinese carried Christianity from Beijing straight into sealed Joseon Korea.',
    churchChapter: 12,
    chinaChapter: 10,
    chinaParallel:
      'Late Ming China (Ch. 10): Jesuit astronomers and Chinese Christian officials like Xu Guangqi and Li Zhizao publish books on calendars, mathematics, and theology in Beijing.',
    koreaChapter: 6,
    koreaParallel:
      'Confucian Joseon (Ch. 6): Rebuilding after the Imjin War and soon facing Manchu pressures, open-minded Joseon Silhak thinkers read Beijing books to rethink science, ethics, and society.',
    cityName: 'Hanseong (Seoul)',
    coords: [126.98, 37.56],
  },
  {
    id: 'ea-06-yi-seunghun',
    number: 6,
    title: 'First Korean Catholic community: Yi Seung-hun baptised in Beijing',
    year: 1784,
    dateLabel: '1784 CE',
    summary:
      'Moved by a century of studying Christian books in Korea, young scholar Yi Seung-hun accompanied his father’s winter embassy to Qing Beijing, studied with priests at the North Church, and was baptized as Peter in early 1784. Returning to Seoul with books and rosaries, he baptized fellow scholars—founding Korea’s Catholic Church as a self-started lay community before any priest ever lived in Korea.',
    significance:
      'Marked the world’s only major national church founded entirely by indigenous lay readers before the arrival of foreign clergy.',
    churchChapter: 12,
    chinaChapter: 11,
    chinaParallel:
      'High Qing China (Ch. 11): Under the Qianlong Emperor, Qing China sits at its territorial and economic zenith while small historic Catholic parishes remain active in Beijing.',
    koreaChapter: 9,
    koreaParallel:
      'Joseon Reform & Seclusion (Ch. 9): Under scholarly King Jeongjo, Silhak ideas flourish—yet Catholic rejection of ancestral spirit tablets soon triggers painful clashes with Neo-Confucian state law.',
    cityName: 'Beijing → Seoul',
    coords: [126.98, 37.56],
  },
  {
    id: 'ea-07-andrew-kim',
    number: 7,
    title: 'Andrew Kim Taegon, first Korean priest, martyred',
    year: 1846,
    dateLabel: '1846 CE',
    summary:
      'Sent secretly as a teenager to study theology in Macau, Andrew Kim Taegon was ordained in Shanghai in 1845 as Korea’s first native Catholic priest. Slipping back across the sea to shepherd underground congregations, he was arrested and executed along the Han River in September 1846 at age twenty-five—one of thousands of Korean Catholic martyrs later memorialized at Jeoldusan.',
    significance:
      'His courage—and the sacrifice of over 10,000 nineteenth-century Korean martyrs—anchored Christianity permanently in Korean soil and memory.',
    churchChapter: 14,
    chinaChapter: 12,
    chinaParallel:
      'Opium War Aftermath in China (Ch. 12): Just four years after the 1842 Treaty of Nanjing opened Shanghai and ceded Hong Kong, foreign naval pressure alarms neighboring East Asian courts.',
    koreaChapter: 9,
    koreaParallel:
      'Late Joseon Persecutions (Ch. 9): Alarmed by Western gunboats hitting Qing China, conservative Joseon officials tighten seclusion and launch harsh anti-Catholic crackdowns (1839, 1846, 1866).',
    cityName: 'Seoul (Jeoldusan)',
    coords: [126.91, 37.54],
  },
  {
    id: 'ea-08-protestant-korea',
    number: 8,
    title: 'Protestant missions in Korea',
    year: 1884,
    dateLabel: '1884 – 1885 CE',
    summary:
      'After Korea opened diplomatic ties, physician Horace Allen saved a wounded royal official in 1884 and opened Korea’s first modern Western hospital (forerunner of Severance Hospital). On Easter 1885, Horace Underwood and Henry Appenzeller arrived, followed by Mary Scranton—establishing Paichai and Ewha schools, training local leaders via the self-supporting Nevius Method, and printing scriptures in accessible Hangul.',
    significance:
      'Paired gospel witness with modern medicine, women’s education, and Hangul literacy—linking Protestant Christianity closely with Korean modernization.',
    churchChapter: 14,
    chinaChapter: 13,
    chinaParallel:
      'Late Qing Self-Strengthening (Ch. 13): Qing statesmen like Li Hongzhang build shipyards and telegraphs while maneuvering against Meiji Japan for diplomatic influence in Seoul.',
    koreaChapter: 9,
    koreaParallel:
      'Opening of Joseon (Ch. 9): Caught between Japan, China, and Russia after the 1876 Treaty of Ganghwa, Korea wrestles with rapid modernization, port opening, and the 1884 Gapsin Coup.',
    cityName: 'Hanseong (Seoul)',
    coords: [126.98, 37.56],
  },
  {
    id: 'ea-09-pyongyang-revival',
    number: 9,
    title: 'Pyongyang Revival',
    year: 1907,
    dateLabel: '1907 CE',
    summary:
      'During a winter Bible conference at Pyongyang’s Jangdaehyeon Church in January 1907, elder Kil Sun-ju and hundreds of Korean congregants broke into nights of heartfelt confession, reconciliation, and fervent united prayer. Spreading swiftly across the peninsula, the revival birthed Korea’s signature dawn prayer tradition (saebyeok gido) and solidified indigenous Korean church leadership.',
    significance:
      'Transformed Korean Protestantism into a deeply local, self-led spiritual movement right on the eve of Japanese annexation.',
    churchChapter: 14,
    chinaChapter: 14,
    chinaParallel:
      'Twilight of Qing China (Ch. 14): Two years after abolishing the classical exams (1905), Qing China is racing toward the 1911 Xinhai Revolution amid intense reformist ferment.',
    koreaChapter: 10,
    koreaParallel:
      'Korean Empire Crisis (Ch. 10): In the very same year (1907), Japan forces Emperor Gojong to abdicate after the Hague secret mission and disbands the Korean army—deepening national grief and resolve.',
    cityName: 'Pyongyang',
    coords: [125.76, 39.03],
  },
  {
    id: 'ea-10-modern-china-korea',
    number: 10,
    title: 'House churches in China and the growth of the Korean church',
    year: 1989,
    dateLabel: '1949 – present',
    summary:
      'After 1949, Christianity in China and Korea walked strikingly different yet equally remarkable paths. In mainland China, when foreign missionaries departed and public churches shut during the Cultural Revolution, believers met secretly in homes—re-emerging after 1979 as tens of millions of house-church and registered Christians. In South Korea, northern refugees and rapid urbanization fueled explosive Catholic and Protestant growth, civic leadership in the 1987 democratization struggle, and one of the world’s largest global mission movements.',
    significance:
      'Demonstrates that East Asian Christianity—whether enduring pressure in Chinese homes or thriving publicly in Korean cities—has become a vital pillar of twenty-first-century World Christianity.',
    churchChapter: 15,
    chinaChapter: 16,
    chinaParallel:
      'People’s Republic of China (Ch. 16–18): From Mao’s Cultural Revolution (1966–1976) to Deng’s Reform and Opening (1978) and today’s urban tech era, Chinese Christians grew from roughly 1 million in 1949 to tens of millions.',
    koreaChapter: 14,
    koreaParallel:
      'Modern South Korea (Ch. 14): Through postwar reconstruction, the Miracle on the Han, and the June 1987 Democratic Uprising, Korean Christians grew into roughly a quarter to a third of South Korea’s population.',
    cityName: 'Seoul & Shanghai/Beijing',
    coords: [126.98, 37.56],
  },
];
