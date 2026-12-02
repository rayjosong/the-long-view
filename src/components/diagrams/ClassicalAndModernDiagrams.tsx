import type { DiagramKind } from '../../types/history.ts';
import { WoodcutDefs, nodeInteractiveProps } from './WoodcutDefs.tsx';

interface DiagramProps {
  kind: DiagramKind;
  selectedId: string;
  onSelect: (id: string) => void;
}

export function ClassicalAndModernDiagrams({
  kind,
  selectedId,
  onSelect,
}: DiagramProps) {
  switch (kind) {
    case 'ch9-sparta-vs-athens':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Comparative diagram of Sparta versus Athens">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />

          {/* Left Half: Sparta */}
          <g {...nodeInteractiveProps('sparta-law', 'Sparta: Lycurgus & Discipline', selectedId, onSelect)}>
            <rect x="28" y="48" width="234" height="318" fill={selectedId === 'sparta-law' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'sparta-law' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'sparta-law' ? 2.5 : 1.4} />
            <rect x="28" y="48" width="234" height="38" fill="var(--color-accent)" />
            <text x="145" y="73" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-accent-text)">SPARTA</text>
            {/* Woodcut Shield */}
            <circle cx="145" cy="144" r="36" fill="url(#hatch-terracotta)" stroke="var(--color-border-ink)" strokeWidth="2" />
            <text x="145" y="152" textAnchor="middle" className="font-editorial" fontSize="26" fontWeight="700" fill="var(--color-accent)">Λ</text>
            <text x="145" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-text)">Lycurgus’s Iron Code</text>
            <text x="145" y="234" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">• Dorian military camp</text>
            <text x="145" y="256" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">• Boys trained from age 7</text>
            <text x="145" y="278" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">• Iron money · Laconic speech</text>
            <text x="145" y="300" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">• Fear of enslaved revolt</text>
            <text x="145" y="338" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-accent)">Unmatched in War</text>
          </g>

          {/* Center Medallion: Shared Greek World */}
          <g {...nodeInteractiveProps('shared-greece', 'Olympia & Delphi', selectedId, onSelect)}>
            <rect x="282" y="114" width="156" height="184" fill={selectedId === 'shared-greece' ? 'var(--color-ochre-soft)' : 'var(--color-surface)'} stroke={selectedId === 'shared-greece' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'shared-greece' ? 2.4 : 1.4} />
            <text x="360" y="142" textAnchor="middle" className="font-editorial" fontSize="14.5" fontWeight="700" fill="var(--color-ochre)">Shared Greece</text>
            <circle cx="360" cy="186" r="24" fill="none" stroke="var(--color-forest)" strokeWidth="2" strokeDasharray="4 2" />
            <text x="360" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-text)" className="tabular-dates">776 BCE</text>
            <text x="360" y="232" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--color-text)">Olympia Games</text>
            <text x="360" y="250" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Olive Wreath Truce</text>
            <text x="360" y="276" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--color-text)">Delphic Oracle</text>
          </g>

          {/* Right Half: Athens (Democracy + Culture) */}
          <g {...nodeInteractiveProps('athens-democracy', 'Athens: Solon & Pericles', selectedId, onSelect)}>
            <rect x="458" y="48" width="234" height="152" fill={selectedId === 'athens-democracy' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'athens-democracy' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'athens-democracy' ? 2.5 : 1.4} />
            <rect x="458" y="48" width="234" height="38" fill="var(--color-slate)" />
            <text x="575" y="73" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-accent-text)">ATHENS: POLIS</text>
            <text x="575" y="114" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--color-text)">Draco → Solon (594 BCE)</text>
            <text x="575" y="138" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Citizen Assembly & Votes</text>
            <text x="575" y="160" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Pericles’s Golden Age (444 BCE)</text>
            <text x="575" y="184" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--color-slate)">Birth of Democracy</text>
          </g>

          <g {...nodeInteractiveProps('athens-culture', 'Acropolis, Philosophy & Theatre', selectedId, onSelect)}>
            <rect x="458" y="214" width="234" height="152" fill={selectedId === 'athens-culture' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'athens-culture' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'athens-culture' ? 2.5 : 1.4} />
            {/* Acropolis mini pediment */}
            <polygon points="518,248 575,228 632,248" fill="url(#hatch-forest)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <line x1="532" y1="248" x2="532" y2="274" stroke="var(--color-border-ink)" strokeWidth="2" />
            <line x1="554" y1="248" x2="554" y2="274" stroke="var(--color-border-ink)" strokeWidth="2" />
            <line x1="596" y1="248" x2="596" y2="274" stroke="var(--color-border-ink)" strokeWidth="2" />
            <line x1="618" y1="248" x2="618" y2="274" stroke="var(--color-border-ink)" strokeWidth="2" />
            <line x1="518" y1="274" x2="632" y2="274" stroke="var(--color-border-ink)" strokeWidth="1.5" />
            <text x="575" y="302" textAnchor="middle" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">Art, Thought & Stage</text>
            <text x="575" y="324" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Phidias’s Marble · Philosophy</text>
            <text x="575" y="344" textAnchor="middle" fontSize="11.5" fill="var(--color-forest)" fontWeight="600">Theatre of Dionysus</text>
          </g>
        </svg>
      );

    case 'ch10-buddha-path':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Prince Gautama awakening to the Middle Way diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            India & The Buddha’s Path to the Middle Way (c. 500 BCE)
          </text>

          {/* Left: Indus & Caste Pyramid */}
          <g {...nodeInteractiveProps('indus-castes', 'Indus Cities & Castes', selectedId, onSelect)}>
            <rect x="30" y="64" width="166" height="300" fill={selectedId === 'indus-castes' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'indus-castes' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'indus-castes' ? 2.4 : 1.3} />
            <text x="113" y="92" textAnchor="middle" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">Ancient India</text>
            <text x="113" y="112" textAnchor="middle" fontSize="10.5" fill="var(--color-ochre)" className="tabular-dates">Mohenjo-Daro 2500 BCE</text>
            {/* 4 Caste Tiers */}
            <polygon points="113,132 82,174 144,174" fill="var(--color-ochre)" opacity="0.3" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="113" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--color-text)">Brahmins</text>
            <polygon points="82,174 144,174 158,214 68,214" fill="var(--color-accent)" opacity="0.22" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="113" y="198" textAnchor="middle" fontSize="10" fill="var(--color-text)">Warriors</text>
            <polygon points="68,214 158,214 172,254 54,254" fill="var(--color-slate)" opacity="0.2" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="113" y="238" textAnchor="middle" fontSize="10" fill="var(--color-text)">Farmers & Crafts</text>
            <rect x="54" y="264" width="118" height="28" fill="var(--color-ink-soft)" stroke="var(--color-border-ink)" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="113" y="282" textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">Outcast Pariahs</text>
            <text x="113" y="322" textAnchor="middle" fontSize="10.5" fontStyle="italic" fill="var(--color-text-muted)">“This is you”</text>
            <text x="113" y="340" textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">Wheel of Rebirth</text>
          </g>

          {/* Top Middle-Right: Four Sights */}
          <g {...nodeInteractiveProps('four-sights', 'The Four Sights', selectedId, onSelect)}>
            <rect x="218" y="64" width="472" height="104" fill={selectedId === 'four-sights' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'four-sights' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'four-sights' ? 2.4 : 1.3} />
            <text x="236" y="90" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-accent)">
              1. Leaving the Three Palaces: The Four Sights
            </text>
            {['Old Age', 'Sickness', 'Death', 'Serene Hermit'].map((sight, idx) => (
              <g key={sight} transform={`translate(${242 + idx * 112}, 106)`}>
                <rect x="0" y="0" width="98" height="44" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.1" />
                <text x="49" y="26" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--color-text)">{sight}</text>
              </g>
            ))}
          </g>

          {/* Bottom Middle: Ascetic Extreme */}
          <g {...nodeInteractiveProps('ascetic-test', 'Six Years of Fasting', selectedId, onSelect)}>
            <rect x="218" y="190" width="214" height="174" fill={selectedId === 'ascetic-test' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ascetic-test' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ascetic-test' ? 2.4 : 1.3} />
            <text x="325" y="218" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-slate)">
              2. Two Extremes Fail
            </text>
            {/* Balance Scale */}
            <line x1="256" y1="268" x2="394" y2="250" stroke="var(--color-text)" strokeWidth="2" />
            <polygon points="325,259 314,296 336,296" fill="var(--color-slate)" opacity="0.3" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <text x="266" y="252" textAnchor="middle" fontSize="10.5" fill="var(--color-accent)">Luxury</text>
            <text x="384" y="240" textAnchor="middle" fontSize="10.5" fill="var(--color-slate)">Starvation</text>
            <text x="325" y="324" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">6 years of harsh fasting</text>
            <text x="325" y="342" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">cannot quiet craving</text>
          </g>

          {/* Arrow */}
          <line x1="432" y1="278" x2="454" y2="278" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* Bottom Right: Fig Tree & Middle Way */}
          <g {...nodeInteractiveProps('middle-way-nirvana', 'Enlightenment & Middle Way', selectedId, onSelect)}>
            <rect x="458" y="190" width="232" height="174" fill={selectedId === 'middle-way-nirvana' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'middle-way-nirvana' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'middle-way-nirvana' ? 2.5 : 1.4} />
            {/* Fig Tree Canopy */}
            <ellipse cx="574" cy="236" rx="44" ry="22" fill="url(#hatch-forest)" stroke="var(--color-forest)" strokeWidth="1.5" />
            <rect x="568" y="256" width="12" height="24" fill="var(--color-ochre)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="574" y="302" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="700" fill="var(--color-forest)">
              3. Middle Way & Nirvana
            </text>
            <text x="574" y="324" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Suffering comes from desire</text>
            <text x="574" y="344" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Open to every caste · Compassion</text>
          </g>
        </svg>
      );

    case 'ch11-chinese-script-sages':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Chinese character compounding and three sages of 500 BCE">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />

          {/* Top Bar: Chinese Character Compounding Lab */}
          <g {...nodeInteractiveProps('char-sun-tree-east', 'Chinese Character Compounding', selectedId, onSelect)}>
            <rect x="28" y="28" width="664" height="148" fill={selectedId === 'char-sun-tree-east' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'char-sun-tree-east' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'char-sun-tree-east' ? 2.5 : 1.4} />
            <text x="48" y="54" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">
              Gombrich’s Script Equation: One Meaning-Script Across All Dialects
            </text>

            {/* Sun */}
            <rect x="48" y="70" width="96" height="86" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="96" y="118" textAnchor="middle" fontSize="42" fontWeight="700" fill="var(--color-accent)">日</text>
            <text x="96" y="144" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Sun</text>
            <text x="164" y="118" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--color-text)">+</text>
            {/* Tree */}
            <rect x="184" y="70" width="96" height="86" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="232" y="118" textAnchor="middle" fontSize="42" fontWeight="700" fill="var(--color-forest)">木</text>
            <text x="232" y="144" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Tree</text>
            <text x="302" y="118" textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--color-text)">=</text>
            {/* East */}
            <rect x="322" y="70" width="128" height="86" fill="var(--color-ochre-soft)" stroke="var(--color-ochre)" strokeWidth="1.8" />
            <text x="386" y="118" textAnchor="middle" fontSize="44" fontWeight="700" fill="var(--color-text)">東</text>
            <text x="386" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--color-ochre)">East (Sun behind Tree)</text>
            {/* Bonus: White */}
            <rect x="476" y="70" width="194" height="86" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.2" />
            <text x="518" y="120" textAnchor="middle" fontSize="38" fontWeight="700" fill="var(--color-slate)">白</text>
            <text x="598" y="104" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--color-text)">White / Beam</text>
            <text x="598" y="124" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">40,000+ Signs</text>
            <text x="598" y="142" textAnchor="middle" fontSize="10.5" fill="var(--color-ochre)">Read by every province</text>
          </g>

          {/* Bottom Split: Confucius, Lao-tzu, and 500 BCE Triad */}
          <g {...nodeInteractiveProps('confucius-harmony', 'Confucius (K’ung Fu-tzu)', selectedId, onSelect)}>
            <rect x="28" y="196" width="212" height="174" fill={selectedId === 'confucius-harmony' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'confucius-harmony' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'confucius-harmony' ? 2.4 : 1.3} />
            <rect x="28" y="196" width="212" height="6" fill="var(--color-accent)" />
            <text x="134" y="228" textAnchor="middle" className="font-editorial" fontSize="16" fontWeight="600" fill="var(--color-text)">Confucius</text>
            <text x="134" y="248" textAnchor="middle" fontSize="11" fill="var(--color-accent)" className="tabular-dates">c. 551–479 BCE</text>
            <text x="134" y="278" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Family = “Root of humanity”</text>
            <text x="134" y="300" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Mutual duty: Prince & Subject</text>
            <text x="134" y="330" textAnchor="middle" fontSize="11" fontStyle="italic" fill="var(--color-text-muted)">“I love Antiquity”</text>
          </g>

          <g {...nodeInteractiveProps('laotzu-tao', 'Lao-tzu & The Tao', selectedId, onSelect)}>
            <rect x="254" y="196" width="212" height="174" fill={selectedId === 'laotzu-tao' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'laotzu-tao' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'laotzu-tao' ? 2.4 : 1.3} />
            <rect x="254" y="196" width="212" height="6" fill="var(--color-forest)" />
            <text x="360" y="228" textAnchor="middle" className="font-editorial" fontSize="16" fontWeight="600" fill="var(--color-text)">Lao-tzu</text>
            <text x="360" y="248" textAnchor="middle" fontSize="11" fill="var(--color-forest)" className="tabular-dates">The Tao (Way)</text>
            <text x="360" y="278" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Wrote at the Frontier Pass</text>
            <text x="360" y="300" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Stillness & “doing nothing”</text>
            <text x="360" y="330" textAnchor="middle" fontSize="11" fontStyle="italic" fill="var(--color-text-muted)">Flow like gentle water</text>
          </g>

          <g {...nodeInteractiveProps('three-sages-500bce', '500 BCE Axial Moment', selectedId, onSelect)}>
            <rect x="480" y="196" width="212" height="174" fill={selectedId === 'three-sages-500bce' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'three-sages-500bce' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'three-sages-500bce' ? 2.4 : 1.3} />
            <rect x="480" y="196" width="212" height="6" fill="var(--color-slate)" />
            <text x="586" y="228" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">Parallel ~500 BCE</text>
            <text x="586" y="256" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">India: Buddha (Middle Way)</text>
            <text x="586" y="280" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">China: Confucius & Lao-tzu</text>
            <text x="586" y="304" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Greece: Athens & Marathon</text>
            <text x="586" y="336" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-slate)">One World Awakening</text>
          </g>
        </svg>
      );

    case 'ch12-alexander-march':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Alexander march from Macedonia to India diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Alexander’s Twelve-Year March (334–323 BCE)
          </text>

          {/* Sweeping campaign path */}
          <path d="M 96 156 Q 210 104 316 146 Q 430 198 524 146 Q 596 106 632 158" fill="none" stroke="var(--color-accent)" strokeWidth="3" strokeDasharray="6 4" markerEnd="url(#arrow-terracotta)" />

          {[
            { id: 'macedon-aristotle', x: 26, y: 186, title: '1. Macedon & Corinth', date: '338–335 BCE', l1: 'Tutored by Aristotle', l2: 'Diogenes in barrel', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'gordian-issus', x: 196, y: 186, title: '2. Gordium & Issus', date: '334–333 BCE', l1: 'Slices Gordian Knot', l2: 'Routs Persian host', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'alexandria-gaugamela', x: 366, y: 186, title: '3. Alexandria & Persia', date: '332–331 BCE', l1: '700,000-scroll Library', l2: 'Wins Gaugamela', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'indus-babylon', x: 536, y: 186, title: '4. India → Babylon', date: '327–323 BCE', l1: 'Spares King Porus', l2: 'Dies aged 32 · Hellenism', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
          ].map((stop, idx) => {
            const active = selectedId === stop.id;
            const dotX = 96 + idx * 176;
            return (
              <g key={stop.id} {...nodeInteractiveProps(stop.id, stop.title, selectedId, onSelect)}>
                <circle cx={dotX} cy={idx % 2 === 0 ? 148 : 132} r="12" fill={active ? stop.color : 'var(--color-bg)'} stroke={stop.color} strokeWidth="2.4" />
                <text x={dotX} y={(idx % 2 === 0 ? 148 : 132) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={active ? 'var(--color-accent-text)' : stop.color}>{idx + 1}</text>
                <line x1={dotX} y1={(idx % 2 === 0 ? 160 : 144)} x2={dotX} y2="186" stroke="var(--color-border-ink)" strokeWidth="1.1" strokeDasharray="2 2" />
                <rect x={stop.x} y={stop.y} width="158" height="170" fill={active ? stop.soft : 'var(--color-bg)'} stroke={active ? stop.color : 'var(--color-border-ink)'} strokeWidth={active ? 2.5 : 1.3} />
                <rect x={stop.x} y={stop.y} width="158" height="7" fill={stop.color} />
                <text x={stop.x + 79} y={stop.y + 34} textAnchor="middle" className="font-editorial" fontSize="13.5" fontWeight="600" fill="var(--color-text)">{stop.title}</text>
                <text x={stop.x + 79} y={stop.y + 56} textAnchor="middle" fontSize="11" fontWeight="600" fill={stop.color} className="tabular-dates">{stop.date}</text>
                <text x={stop.x + 79} y={stop.y + 94} textAnchor="middle" fontSize="11.5" fill="var(--color-text)">{stop.l1}</text>
                <text x={stop.x + 79} y={stop.y + 118} textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">{stop.l2}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'ch13-rome-carthage-punic':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Rome versus Carthage Punic Wars escalation diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Rome vs. Carthage: Struggle for the Mediterranean
          </text>

          {[
            { id: 'republic-tablets', x: 32, y: 66, w: 318, h: 132, title: '1. Republic & 12 Bronze Tablets', date: '753–390 BCE', body1: 'Patricians & Plebeians share Consulship', body2: 'Rebuilds after Gauls (390) & Pyrrhus', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'copied-warship', x: 370, y: 66, w: 318, h: 132, title: '2. First Punic War: Copied Ship', date: 'Ends 241 BCE', body1: 'Rome copies wrecked Carthaginian galley', body2: 'Built in 2 months · Takes Sicily', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'hannibal-alps', x: 32, y: 228, w: 318, h: 136, title: '3. Hannibal Crosses the Alps', date: '218–217 BCE', body1: '40 Elephants & flaming cattle horns', body2: 'Cannae (40,000 lost) · Fabius delays', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'scipio-146', x: 370, y: 228, w: 318, h: 136, title: '4. Scipio & Razing of 146 BCE', date: '202 & 146 BCE', body1: 'Scipio defeats Hannibal in Africa (202)', body2: 'Cato’s cry → Carthage & Corinth razed', color: 'var(--color-text)', soft: 'var(--color-ink-soft)' },
          ].map((box) => {
            const active = selectedId === box.id;
            return (
              <g key={box.id} {...nodeInteractiveProps(box.id, box.title, selectedId, onSelect)}>
                <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={active ? box.soft : 'var(--color-bg)'} stroke={active ? box.color : 'var(--color-border-ink)'} strokeWidth={active ? 2.5 : 1.3} />
                <rect x={box.x} y={box.y} width="10" height={box.h} fill={box.color} />
                <text x={box.x + 24} y={box.y + 32} className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">{box.title}</text>
                <text x={box.x + 24} y={box.y + 54} fontSize="11.5" fontWeight="600" fill={box.color} className="tabular-dates">{box.date}</text>
                <text x={box.x + 24} y={box.y + 84} fontSize="12" fill="var(--color-text)">{box.body1}</text>
                <text x={box.x + 24} y={box.y + 106} fontSize="12" fill="var(--color-text-muted)">{box.body2}</text>
              </g>
            );
          })}
          <line x1="350" y1="132" x2="368" y2="132" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
          <path d="M 528 198 L 528 212 L 190 212 L 190 226" fill="none" stroke="var(--color-accent)" strokeWidth="1.8" markerEnd="url(#arrow-terracotta)" />
          <line x1="350" y1="296" x2="368" y2="296" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
        </svg>
      );

    case 'ch14-shih-huang-ti-han':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Shih Huang-ti Great Wall and Book Burning versus Han Scholar-Officials">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Ch’in Empire (Erasing History) vs. Han Dynasty (Restoring Learning)
          </text>

          {/* Top Barrier: Great Wall */}
          <g {...nodeInteractiveProps('great-wall', 'The 4,000-Mile Great Wall', selectedId, onSelect)}>
            <rect x="30" y="58" width="660" height="74" fill={selectedId === 'great-wall' ? 'var(--color-slate-soft)' : 'var(--color-surface)'} stroke={selectedId === 'great-wall' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'great-wall' ? 2.4 : 1.4} />
            {/* Crenelated wall silhouette */}
            <path d="M 46 84 L 74 84 L 74 74 L 92 74 L 92 84 L 128 84 L 128 74 L 146 74 L 146 84 L 182 84 L 182 74 L 200 74 L 200 84 L 236 84" fill="none" stroke="var(--color-slate)" strokeWidth="2.5" />
            <text x="260" y="88" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">4,000-Mile Great Wall (c. 214 BCE)</text>
            <text x="260" y="112" fontSize="11.5" fill="var(--color-text-muted)">Blocks northern steppe horsemen → later redirects Huns westward (Ch. 18)</text>
          </g>

          {/* Bottom 3 blocks */}
          <g {...nodeInteractiveProps('chin-unification', 'Ch’in Unifies China', selectedId, onSelect)}>
            <rect x="30" y="154" width="206" height="214" fill={selectedId === 'chin-unification' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'chin-unification' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'chin-unification' ? 2.4 : 1.3} />
            <text x="133" y="188" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-accent)">Ch’in Unification</text>
            <text x="133" y="210" textAnchor="middle" fontSize="11" className="tabular-dates" fill="var(--color-text-muted)">c. 221 BCE</text>
            <text x="133" y="250" textAnchor="middle" fontSize="12" fill="var(--color-text)">Abolishes feudal lords</text>
            <text x="133" y="274" textAnchor="middle" fontSize="12" fill="var(--color-text)">Gives “China” its name</text>
            <text x="133" y="308" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Imperial road network</text>
          </g>

          <g {...nodeInteractiveProps('book-burning-213', '213 BCE Book Burning', selectedId, onSelect)}>
            <rect x="256" y="154" width="206" height="214" fill={selectedId === 'book-burning-213' ? 'var(--color-ink-soft)' : 'var(--color-bg)'} stroke={selectedId === 'book-burning-213' ? 'var(--color-text)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'book-burning-213' ? 2.6 : 1.3} />
            <text x="359" y="188" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">Book Burning</text>
            <text x="359" y="210" textAnchor="middle" fontSize="11" className="tabular-dates" fill="var(--color-accent)">213 BCE</text>
            <path d="M 359 224 C 374 244 374 260 359 270 C 344 260 344 244 359 224 Z" fill="var(--color-accent)" opacity="0.85" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="359" y="300" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Burns Confucius & History</text>
            <text x="359" y="322" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Spares farming & medicine</text>
          </g>

          <g {...nodeInteractiveProps('han-scholars', 'Han Scholar-Officials', selectedId, onSelect)}>
            <rect x="482" y="154" width="208" height="214" fill={selectedId === 'han-scholars' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'han-scholars' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'han-scholars' ? 2.5 : 1.3} />
            <text x="586" y="188" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-forest)">Han Restoration</text>
            <text x="586" y="210" textAnchor="middle" fontSize="11" className="tabular-dates" fill="var(--color-forest)">Parallel to Rome</text>
            <text x="586" y="250" textAnchor="middle" fontSize="12" fill="var(--color-text)">Rescues hidden classics</text>
            <text x="586" y="274" textAnchor="middle" fontSize="12" fill="var(--color-text)">Civil service exams</text>
            <text x="586" y="308" textAnchor="middle" fontSize="11" fontStyle="italic" fill="var(--color-forest)">“Know what was tried before”</text>
          </g>
        </svg>
      );

    case 'ch15-roman-imperial-engine':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Roman Imperial Engine from Republic to Augustus">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            The Roman Imperial Engine: Republic to Empire (130–31 BCE)
          </text>

          {[
            { id: 'roads-aqueducts', x: 32, y: 66, title: '1. Roads, Aqueducts & Grain', date: 'Mediterranean Network', line1: 'Straight roads & legions', line2: '“I am a citizen of Rome!”', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'bread-circuses', x: 374, y: 66, title: '2. Bread, Circuses & Cracks', date: '130–71 BCE', line1: 'Gracchi · Spartacus (71)', line2: 'Marius & Sulla civil wars', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'julius-caesar', x: 32, y: 224, title: '3. Julius Caesar', date: '58–44 BCE', line1: 'Gaul · “Veni, vidi, vici”', line2: 'July Calendar · Stabbed 44 BCE', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'emperor-augustus', x: 374, y: 224, title: '4. Emperor Augustus', date: '31 BCE', line1: 'First Roman Emperor (August)', line2: 'Long peace · Art & poetry', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
          ].map((card) => {
            const active = selectedId === card.id;
            return (
              <g key={card.id} {...nodeInteractiveProps(card.id, card.title, selectedId, onSelect)}>
                <rect x={card.x} y={card.y} width="314" height="138" fill={active ? card.soft : 'var(--color-bg)'} stroke={active ? card.color : 'var(--color-border-ink)'} strokeWidth={active ? 2.5 : 1.3} />
                <rect x={card.x} y={card.y} width="314" height="7" fill={card.color} />
                <text x={card.x + 18} y={card.y + 36} className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">{card.title}</text>
                <text x={card.x + 18} y={card.y + 58} fontSize="11.5" fontWeight="600" fill={card.color} className="tabular-dates">{card.date}</text>
                <text x={card.x + 18} y={card.y + 88} fontSize="12" fill="var(--color-text)">{card.line1}</text>
                <text x={card.x + 18} y={card.y + 112} fontSize="12" fill="var(--color-text-muted)">{card.line2}</text>
              </g>
            );
          })}
          <line x1="346" y1="135" x2="372" y2="135" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
          <path d="M 531 204 L 531 214 L 189 214 L 189 222" fill="none" stroke="var(--color-accent)" strokeWidth="1.8" markerEnd="url(#arrow-terracotta)" />
          <line x1="346" y1="293" x2="372" y2="293" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
        </svg>
      );

    case 'ch18-steppe-domino':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Steppe domino effect from China Great Wall to Rome fall">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            The Eurasian Domino Chain: China’s Wall → Fall of Western Rome
          </text>
          <line x1="32" y1="346" x2="688" y2="346" stroke="var(--color-border-ink)" strokeWidth="1.5" />

          {[
            { id: 'domino-wall', x: 30, tilt: 10, title: 'Great Wall', date: 'Ch. 14', sub: 'Blocks East', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'domino-huns', x: 158, tilt: 12, title: 'Huns Ride', date: '375–451', sub: 'Attila West', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'domino-goths', x: 286, tilt: 13, title: 'Visigoths', date: '410 CE', sub: 'Alaric Sacks', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'domino-476', x: 414, tilt: 14, title: 'West Falls', date: '476 CE', sub: 'Odoacer', color: 'var(--color-text)', soft: 'var(--color-ink-soft)' },
            { id: 'domino-justinian', x: 582, tilt: 0, title: 'East Stands', date: '527 CE', sub: 'Justinian', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
          ].map((dom, idx) => {
            const active = selectedId === dom.id;
            const w = 104;
            return (
              <g key={dom.id} {...nodeInteractiveProps(dom.id, dom.title, selectedId, onSelect)}>
                <g transform={`rotate(${dom.tilt} ${dom.x + w / 2} 342)`}>
                  <rect
                    x={dom.x}
                    y="112"
                    width={w}
                    height="228"
                    rx="3"
                    fill={active ? dom.soft : 'var(--color-bg)'}
                    stroke={active ? dom.color : 'var(--color-border-ink)'}
                    strokeWidth={active ? 2.6 : 1.5}
                  />
                  <line x1={dom.x + 12} y1="224" x2={dom.x + w - 12} y2="224" stroke="var(--color-border)" strokeWidth="1.2" />
                  <circle cx={dom.x + w / 2} cy="146" r="14" fill={dom.color} />
                  <text x={dom.x + w / 2} y="151" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--color-accent-text)">{idx + 1}</text>
                  <text x={dom.x + w / 2} y="192" textAnchor="middle" className="font-editorial" fontSize="14" fontWeight="600" fill="var(--color-text)">{dom.title}</text>
                  <text x={dom.x + w / 2} y="256" textAnchor="middle" fontSize="12" fontWeight="700" fill={dom.color} className="tabular-dates">{dom.date}</text>
                  <text x={dom.x + w / 2} y="282" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">{dom.sub}</text>
                </g>
              </g>
            );
          })}
          <text x="360" y="374" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">
            Dominoes 1–4 topple across Eurasia while Domino 5 (Constantinople & Hagia Sophia) stands firm for 1,000 more years
          </text>
        </svg>
      );

    case 'ch22-investiture-triangle':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Investiture Controversy power triangle between Pope, Emperor, and German Princes">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="36" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            The Investiture Controversy Power Triangle (1073–1077)
          </text>

          {/* Tension lines */}
          <line x1="256" y1="126" x2="150" y2="256" stroke="var(--color-forest)" strokeWidth="2.2" strokeDasharray="5 3" />
          <line x1="296" y1="126" x2="404" y2="256" stroke="var(--color-accent)" strokeWidth="2.2" strokeDasharray="5 3" />
          <line x1="230" y1="300" x2="328" y2="300" stroke="var(--color-slate)" strokeWidth="2.2" />

          {/* Tension edge captions */}
          <text x="150" y="196" fontSize="10.5" fontWeight="600" fill="var(--color-forest)">Excommunication</text>
          <text x="358" y="196" fontSize="10.5" fontWeight="600" fill="var(--color-accent)">Releases Oaths</text>
          <text x="278" y="292" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--color-slate)">Rival Kings?</text>

          {/* Top Vertex: Pope Gregory VII */}
          <g {...nodeInteractiveProps('tri-pope', 'Pope Gregory VII', selectedId, onSelect)}>
            <rect x="172" y="54" width="212" height="84" fill={selectedId === 'tri-pope' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'tri-pope' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'tri-pope' ? 2.5 : 1.4} />
            <text x="278" y="84" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="700" fill="var(--color-forest)">Pope Gregory VII</text>
            <text x="278" y="106" textAnchor="middle" fontSize="11.5" fill="var(--color-text)">Claims sole right to invest bishops</text>
            <text x="278" y="124" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Spiritual sword · Forgives at Canossa</text>
          </g>

          {/* Bottom-Left Vertex: Emperor Henry IV */}
          <g {...nodeInteractiveProps('tri-emperor', 'Emperor Henry IV', selectedId, onSelect)}>
            <rect x="34" y="256" width="196" height="106" fill={selectedId === 'tri-emperor' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'tri-emperor' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'tri-emperor' ? 2.5 : 1.4} />
            <text x="132" y="286" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="700" fill="var(--color-accent)">Emperor Henry IV</text>
            <text x="132" y="310" textAnchor="middle" fontSize="11" fill="var(--color-text)">Needs loyal bishop-lords</text>
            <text x="132" y="330" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Barefoot in snow at Canossa</text>
            <text x="132" y="348" textAnchor="middle" fontSize="10.5" fill="var(--color-accent)" className="tabular-dates">1077 CE</text>
          </g>

          {/* Bottom-Right Vertex: German Princes */}
          <g {...nodeInteractiveProps('tri-princes', 'German Princes', selectedId, onSelect)}>
            <rect x="328" y="256" width="196" height="106" fill={selectedId === 'tri-princes' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'tri-princes' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'tri-princes' ? 2.5 : 1.4} />
            <text x="426" y="286" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="700" fill="var(--color-slate)">German Princes</text>
            <text x="426" y="310" textAnchor="middle" fontSize="11" fill="var(--color-text)">Guard local feudal power</text>
            <text x="426" y="330" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Use Papal ban to defy</text>
            <text x="426" y="348" textAnchor="middle" fontSize="10.5" fill="var(--color-slate)">Emperor’s central control</text>
          </g>

          {/* Far Right Sidebar: Tang China & 1066 */}
          <g {...nodeInteractiveProps('tri-tang-hastings', 'Tang China & 1066 Parallel', selectedId, onSelect)}>
            <rect x="546" y="76" width="144" height="286" fill={selectedId === 'tri-tang-hastings' ? 'var(--color-ochre-soft)' : 'var(--color-surface)'} stroke={selectedId === 'tri-tang-hastings' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'tri-tang-hastings' ? 2.4 : 1.3} />
            <text x="618" y="108" textAnchor="middle" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-ochre)">Meanwhile...</text>
            <line x1="566" y1="120" x2="670" y2="120" stroke="var(--color-border)" />
            <text x="618" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--color-text)">Tang China</text>
            <text x="618" y="170" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Calm gardens &</text>
            <text x="618" y="186" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">delicate poetry</text>
            <line x1="566" y1="212" x2="670" y2="212" stroke="var(--color-border)" />
            <text x="618" y="242" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--color-text)" className="tabular-dates">955 CE</text>
            <text x="618" y="260" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Otto beats Magyars</text>
            <text x="618" y="296" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--color-text)" className="tabular-dates">1066 CE</text>
            <text x="618" y="314" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Battle of Hastings</text>
          </g>
        </svg>
      );

    case 'ch24-barter-vs-coinage':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Barter economy versus Coinage town economy comparison">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Why Money Changed Power: Feudal Barter vs. Coinage Cities
          </text>

          {/* Left: Barter Web */}
          <g {...nodeInteractiveProps('econ-barter', 'Feudal Barter Web', selectedId, onSelect)}>
            <rect x="28" y="58" width="322" height="190" fill={selectedId === 'econ-barter' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'econ-barter' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'econ-barter' ? 2.5 : 1.3} />
            <text x="189" y="86" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-ochre)">Feudal Barter (Rural Manors)</text>
            <rect x="48" y="108" width="84" height="34" fill="var(--color-surface)" stroke="var(--color-border-ink)" />
            <text x="90" y="129" textAnchor="middle" fontSize="11" fill="var(--color-text)">Grain & Eggs</text>
            <rect x="242" y="108" width="88" height="34" fill="var(--color-surface)" stroke="var(--color-border-ink)" />
            <text x="286" y="129" textAnchor="middle" fontSize="11" fill="var(--color-text)">Knight Fief</text>
            <rect x="136" y="176" width="106" height="34" fill="var(--color-surface)" stroke="var(--color-border-ink)" />
            <text x="189" y="197" textAnchor="middle" fontSize="11" fill="var(--color-text)">Peasant Labor</text>
            <line x1="132" y1="125" x2="242" y2="125" stroke="var(--color-ochre)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="100" y1="142" x2="158" y2="176" stroke="var(--color-ochre)" strokeWidth="1.5" />
            <line x1="276" y1="142" x2="220" y2="176" stroke="var(--color-ochre)" strokeWidth="1.5" />
            <text x="189" y="232" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Bulky, local, bound to seasonal land service</text>
          </g>

          {/* Right: Coinage Circulation */}
          <g {...nodeInteractiveProps('econ-coinage', 'Town Coinage Circulation', selectedId, onSelect)}>
            <rect x="370" y="58" width="322" height="190" fill={selectedId === 'econ-coinage' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'econ-coinage' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'econ-coinage' ? 2.5 : 1.3} />
            <text x="531" y="86" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-forest)">Town Coinage (Italian Cities)</text>
            <circle cx="531" cy="156" r="46" fill="none" stroke="var(--color-forest)" strokeWidth="2" strokeDasharray="6 3" />
            <circle cx="531" cy="156" r="22" fill="var(--color-ochre-soft)" stroke="var(--color-ochre)" strokeWidth="2" />
            <text x="531" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-ochre)">COINS</text>
            <text x="434" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">Ships</text>
            <text x="628" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">Walls</text>
            <text x="531" y="232" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Portable wealth hires armies & defies Emperors</text>
          </g>

          {/* Bottom Strip: Barbarossa/Frederick II & Mongols/Rudolf */}
          <g {...nodeInteractiveProps('econ-frederick', 'Barbarossa & Frederick II', selectedId, onSelect)}>
            <rect x="28" y="266" width="322" height="104" fill={selectedId === 'econ-frederick' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'econ-frederick' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'econ-frederick' ? 2.4 : 1.3} />
            <text x="46" y="294" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-accent)">Barbarossa & Frederick II</text>
            <text x="46" y="318" fontSize="11.5" fill="var(--color-text)">1181 Mainz · 1189 Third Crusade · Stupor Mundi</text>
            <text x="46" y="340" fontSize="11.5" fill="var(--color-text-muted)">1215 England seals Magna Carta</text>
          </g>

          <g {...nodeInteractiveProps('econ-mongols', 'Mongols 1241 & Rudolf 1273', selectedId, onSelect)}>
            <rect x="370" y="266" width="322" height="104" fill={selectedId === 'econ-mongols' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'econ-mongols' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'econ-mongols' ? 2.4 : 1.3} />
            <text x="388" y="294" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-slate)">Mongols (1241) & Rudolf (1273)</text>
            <text x="388" y="318" fontSize="11.5" fill="var(--color-text)">Genghis Khan’s riders reach Breslau</text>
            <text x="388" y="340" fontSize="11.5" fill="var(--color-text-muted)">Fist-law ends · Kyffhäuser legend</text>
          </g>
        </svg>
      );

    case 'ch26-printing-renaissance':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Renaissance observation, Gutenberg movable type, and Gunpowder">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            A New Age: Hand-Copying vs. Gutenberg Press, Eyes & Gunpowder
          </text>

          {/* Left: Before (Hand Copying) */}
          <g {...nodeInteractiveProps('ren-handcopy', 'Before: Hand-Copied Scrolls', selectedId, onSelect)}>
            <rect x="28" y="62" width="194" height="150" fill={selectedId === 'ren-handcopy' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ren-handcopy' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ren-handcopy' ? 2.4 : 1.3} />
            <text x="125" y="92" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-slate)">Before 1450</text>
            <text x="125" y="128" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--color-text)" className="tabular-dates">1 Book / Yr</text>
            <text x="125" y="158" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">Hand-copied by monks</text>
            <text x="125" y="178" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Priceless & rare</text>
          </g>

          <line x1="222" y1="136" x2="254" y2="136" stroke="var(--color-border-ink)" strokeWidth="2.2" markerEnd="url(#arrow-ink)" />

          {/* Right-Top: Gutenberg Movable Type */}
          <g {...nodeInteractiveProps('ren-gutenberg', 'Gutenberg Movable Type', selectedId, onSelect)}>
            <rect x="258" y="62" width="434" height="150" fill={selectedId === 'ren-gutenberg' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ren-gutenberg' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ren-gutenberg' ? 2.5 : 1.4} />
            <text x="278" y="90" className="font-editorial" fontSize="16" fontWeight="700" fill="var(--color-ochre)">
              c. 1450 Gutenberg Movable Metal Type (Mainz)
            </text>
            {/* Movable metal letter blocks */}
            {['G', 'U', 'T', 'E', 'N', 'B', 'E', 'R', 'G'].map((ch, idx) => (
              <g key={`${ch}-${idx}`} transform={`translate(${278 + idx * 43}, 108)`}>
                <rect x="0" y="0" width="36" height="44" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
                <text x="18" y="29" textAnchor="middle" className="font-editorial" fontSize="20" fontWeight="700" fill="var(--color-text)">{ch}</text>
              </g>
            ))}
            <text x="278" y="182" fontSize="12" fill="var(--color-text)">Individual cast metal letters → rearranged for any page → hundreds of affordable books</text>
          </g>

          {/* Bottom Left: Florence & Leonardo */}
          <g {...nodeInteractiveProps('ren-eyes', 'Florence & Leonardo da Vinci', selectedId, onSelect)}>
            <rect x="28" y="232" width="322" height="136" fill={selectedId === 'ren-eyes' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ren-eyes' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ren-eyes' ? 2.4 : 1.3} />
            <text x="48" y="264" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-forest)">Florence 1420 & “Own Eyes”</text>
            <text x="48" y="290" fontSize="12" fill="var(--color-text)">Medici patrons · Rebirth of Antiquity</text>
            <text x="48" y="314" fontSize="12" fill="var(--color-text-muted)">Leonardo da Vinci (1452–1519): Art & Anatomy</text>
            <text x="48" y="342" fontSize="11" fontWeight="600" fill="var(--color-forest)">Direct observation of nature</text>
          </g>

          {/* Bottom Right: Gunpowder & Maximilian */}
          <g {...nodeInteractiveProps('ren-gunpowder', 'Gunpowder & Last Knight', selectedId, onSelect)}>
            <rect x="370" y="232" width="322" height="136" fill={selectedId === 'ren-gunpowder' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ren-gunpowder' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ren-gunpowder' ? 2.4 : 1.3} />
            <text x="390" y="264" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-accent)">Gunpowder Ends Chivalry</text>
            <text x="390" y="290" fontSize="12" fill="var(--color-text)">Cannons shatter castles & knight armor</text>
            <text x="390" y="314" fontSize="12" fill="var(--color-text-muted)">1476 Charles the Bold defeated</text>
            <text x="390" y="342" fontSize="11" fontWeight="600" fill="var(--color-accent)">Maximilian “Last Knight” · Albrecht Dürer</text>
          </g>
        </svg>
      );

    case 'ch27-new-world-voyages':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Columbus and Portuguese ocean voyages diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="36" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            1492–1519: Compass, Expected Indies & Actual New World
          </text>

          {/* Stylized Atlantic/Indian Globe Arc */}
          <rect x="30" y="56" width="660" height="202" fill="var(--color-atlas-ocean)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          {/* Americas silhouette */}
          <path d="M 88 86 L 154 96 L 146 154 L 184 190 L 154 242 L 106 202 Z" fill="var(--color-forest-soft)" stroke="var(--color-forest)" strokeWidth="1.4" />
          <text x="122" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-forest)">AMERICAS</text>
          {/* Europe & Africa */}
          <path d="M 384 74 L 468 78 L 460 124 L 486 168 L 444 238 L 400 180 L 382 126 Z" fill="var(--color-atlas-land)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          <text x="424" y="106" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--color-text)">EUROPE</text>
          <text x="434" y="168" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">AFRICA</text>
          {/* India */}
          <path d="M 590 126 L 646 126 L 626 190 L 584 166 Z" fill="var(--color-ochre-soft)" stroke="var(--color-ochre)" strokeWidth="1.4" />
          <text x="614" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-ochre)">INDIA</text>

          {/* Columbus route west */}
          <path d="M 388 112 Q 276 124 162 152" fill="none" stroke="var(--color-slate)" strokeWidth="2.8" markerEnd="url(#arrow-slate)" />
          <text x="278" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-slate)">Columbus 1492 (Expects India)</text>
          {/* Portuguese route around Africa */}
          <path d="M 388 122 Q 372 204 446 244 Q 530 232 602 182" fill="none" stroke="var(--color-forest)" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="530" y="244" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-forest)">Portugal Rounds Africa → India</text>

          {/* 4 Clickable Cards along bottom */}
          {[
            { id: 'nw-compass', x: 30, title: 'Compass', sub: 'China via Arabs', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'nw-portugal', x: 198, title: 'Portugal → India', sub: 'Around Africa', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
            { id: 'nw-columbus', x: 366, title: 'Columbus 1492', sub: 'Queen Isabella', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'nw-cortez', x: 534, title: 'Cortez 1519', sub: 'Montezuma’s Mexico', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
          ].map((c) => {
            const active = selectedId === c.id;
            return (
              <g key={c.id} {...nodeInteractiveProps(c.id, c.title, selectedId, onSelect)}>
                <rect x={c.x} y="274" width="156" height="96" fill={active ? c.soft : 'var(--color-bg)'} stroke={active ? c.color : 'var(--color-border-ink)'} strokeWidth={active ? 2.4 : 1.3} />
                <rect x={c.x} y="274" width="156" height="6" fill={c.color} />
                <text x={c.x + 78} y="306" textAnchor="middle" className="font-editorial" fontSize="14" fontWeight="600" fill="var(--color-text)">{c.title}</text>
                <text x={c.x + 78} y="330" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">{c.sub}</text>
                <text x={c.x + 78} y="354" textAnchor="middle" fontSize="10" fontWeight="600" fill={c.color}>{active ? '● INSPECTING' : 'CLICK →'}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'ch36-steam-factory':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Hand-weaver loom versus steam factory and 1848 ideas">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Men and Machines: Handcraft to Steam, Rails & 1848 (1769–1848)
          </text>

          <g {...nodeInteractiveProps('ind-guild-loom', 'Hand-Weaver’s Loom', selectedId, onSelect)}>
            <rect x="28" y="64" width="194" height="148" fill={selectedId === 'ind-guild-loom' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ind-guild-loom' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ind-guild-loom' ? 2.4 : 1.3} />
            <text x="125" y="92" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-ochre)">Before 1769</text>
            <text x="125" y="120" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--color-text)">Hand Loom & Horse</text>
            <text x="125" y="146" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Muscle, wind & water</text>
            <text x="125" y="168" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Artisan owns home tools</text>
          </g>

          <line x1="222" y1="138" x2="254" y2="138" stroke="var(--color-border-ink)" strokeWidth="2.2" markerEnd="url(#arrow-ink)" />

          <g {...nodeInteractiveProps('ind-watt-rail', 'Watt, Fulton & Stephenson', selectedId, onSelect)}>
            <rect x="258" y="64" width="434" height="148" fill={selectedId === 'ind-watt-rail' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ind-watt-rail' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ind-watt-rail' ? 2.5 : 1.4} />
            <text x="278" y="92" className="font-editorial" fontSize="15.5" fontWeight="700" fill="var(--color-accent)">
              Chain of Machine Breakthroughs
            </text>
            {[
              { yr: '1769', lbl: 'Watt Steam' },
              { yr: '1807', lbl: 'Fulton Ship' },
              { yr: '1825', lbl: 'Railway' },
              { yr: '1837', lbl: 'Telegraph' },
            ].map((inv, idx) => (
              <g key={inv.yr} transform={`translate(${278 + idx * 102}, 110)`}>
                <rect x="0" y="0" width="90" height="72" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
                <text x="45" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--color-accent)" className="tabular-dates">{inv.yr}</text>
                <text x="45" y="52" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">{inv.lbl}</text>
              </g>
            ))}
          </g>

          <g {...nodeInteractiveProps('ind-factory-misery', 'Factories & Luddites', selectedId, onSelect)}>
            <rect x="28" y="232" width="322" height="136" fill={selectedId === 'ind-factory-misery' ? 'var(--color-ink-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ind-factory-misery' ? 'var(--color-text)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ind-factory-misery' ? 2.5 : 1.3} />
            <text x="48" y="264" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">Factory Misery & Luddites</text>
            <text x="48" y="292" fontSize="12" fill="var(--color-text)">Mechanical looms undercut hand-weavers</text>
            <text x="48" y="316" fontSize="12" fill="var(--color-text-muted)">Brutal hours in crowded industrial towns</text>
            <text x="48" y="342" fontSize="11" fontWeight="600" fill="var(--color-accent)">Desperate weavers smash machines</text>
          </g>

          <g {...nodeInteractiveProps('ind-1848-ideas', 'Liberalism & Karl Marx (1848)', selectedId, onSelect)}>
            <rect x="370" y="232" width="322" height="136" fill={selectedId === 'ind-1848-ideas' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ind-1848-ideas' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ind-1848-ideas' ? 2.5 : 1.3} />
            <text x="390" y="264" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-slate)">Two Political Answers (1830 & 1848)</text>
            <text x="390" y="292" fontSize="12" fill="var(--color-text)">Liberalism: Constitutions & free speech</text>
            <text x="390" y="316" fontSize="12" fill="var(--color-text)">Socialism: Karl Marx’s 1848 Manifesto</text>
            <text x="390" y="342" fontSize="11" fontWeight="600" fill="var(--color-slate)">Revolutions sweep Europe in 1848</text>
          </g>
        </svg>
      );

    default:
      return null;
  }
}
