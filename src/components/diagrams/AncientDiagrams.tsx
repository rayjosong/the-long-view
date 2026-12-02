import type { DiagramKind } from '../../types/history.ts';
import { WoodcutDefs, nodeInteractiveProps } from './WoodcutDefs.tsx';

interface DiagramProps {
  kind: DiagramKind;
  selectedId: string;
  onSelect: (id: string) => void;
}

export function AncientDiagrams({ kind, selectedId, onSelect }: DiagramProps) {
  switch (kind) {
    case 'ch1-deep-time':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Bottomless well of deep time diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <rect x="14" y="14" width="692" height="372" fill="none" stroke="var(--color-border)" strokeWidth="1" />

          {/* Left side: Engraving of the well shaft & burning scrap of paper */}
          <text x="155" y="42" textAnchor="middle" className="font-editorial" fontSize="14" fill="var(--color-text)" fontWeight="600">
            The Bottomless Well
          </text>
          {/* Stone rim */}
          <rect x="76" y="54" width="158" height="16" fill="var(--color-border-soft)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <line x1="115" y1="54" x2="115" y2="70" stroke="var(--color-border-ink)" strokeWidth="1" />
          <line x1="155" y1="54" x2="155" y2="70" stroke="var(--color-border-ink)" strokeWidth="1" />
          <line x1="195" y1="54" x2="195" y2="70" stroke="var(--color-border-ink)" strokeWidth="1" />
          {/* Well shaft getting darker */}
          <rect x="92" y="70" width="126" height="72" fill="var(--color-well-1)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          <rect x="92" y="142" width="126" height="76" fill="var(--color-well-2)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          <rect x="92" y="218" width="126" height="76" fill="var(--color-well-3)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          <rect x="92" y="294" width="126" height="76" fill="var(--color-well-4)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
          {/* Burning scrap of paper falling */}
          <path d="M 155 82 Q 163 94 155 104 Q 147 94 155 82 Z" fill="var(--color-accent)" stroke="var(--color-border-ink)" strokeWidth="1" />
          <circle cx="155" cy="96" r="18" fill="var(--color-ochre)" opacity="0.22" />
          <line x1="155" y1="112" x2="155" y2="344" stroke="var(--color-accent)" strokeWidth="1.2" strokeDasharray="3 4" />
          <circle cx="155" cy="180" r="6" fill="var(--color-accent)" opacity="0.7" />
          <circle cx="155" cy="256" r="4" fill="var(--color-ochre)" opacity="0.65" />
          <circle cx="155" cy="332" r="2.5" fill="var(--color-well-text)" opacity="0.9" />
          <text x="155" y="362" textAnchor="middle" fontSize="10" fill="var(--color-well-text)" className="tabular-dates">
            1,000,000,000 sec ≈ 32 yrs
          </text>

          {/* Right side: 4 Clickable Strata Layers */}
          {[
            { id: 'surface-memory', y: 74, title: 'Living Memory & Two Mirrors', sub: '0 – 100 Years · Bright Flame', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'archives-truffles', y: 148, title: 'Archives & William’s Truffle Letter', sub: 'Centuries Ago · Written Records', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'giant-lizards', y: 222, title: 'Giant Lizards (Vienna Diplodocus)', sub: 'Millions of Years · Fossils', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
            { id: 'swirling-dust', y: 296, title: 'Swirling Gas & Star-Dust', sub: 'Billions of Years · Deep Darkness', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
          ].map((layer) => {
            const active = selectedId === layer.id;
            return (
              <g key={layer.id} {...nodeInteractiveProps(layer.id, layer.title, selectedId, onSelect)}>
                <line x1="218" y1={layer.y + 32} x2="262" y2={layer.y + 32} stroke={active ? layer.color : 'var(--color-text-subtle)'} strokeWidth={active ? 2 : 1.2} strokeDasharray={active ? undefined : '3 3'} />
                <rect
                  x="262"
                  y={layer.y}
                  width="422"
                  height="64"
                  rx="2"
                  fill={active ? layer.soft : 'var(--color-bg)'}
                  stroke={active ? layer.color : 'var(--color-border-ink)'}
                  strokeWidth={active ? 2.4 : 1.2}
                />
                <rect x="262" y={layer.y} width="10" height="64" fill={layer.color} />
                <text x="288" y={layer.y + 26} className="font-editorial" fontSize="16" fontWeight="600" fill="var(--color-text)">
                  {layer.title}
                </text>
                <text x="288" y={layer.y + 47} fontSize="12" fill="var(--color-text-muted)" className="tabular-dates">
                  {layer.sub}
                </text>
                <text x="668" y={layer.y + 36} textAnchor="end" fontSize="11" fontWeight="600" fill={layer.color}>
                  {active ? 'INSPECTING' : 'CLICK →'}
                </text>
              </g>
            );
          })}
        </svg>
      );

    case 'ch2-stone-to-bronze':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Stone Age to Bronze Age progression diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="42" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            Material & Skill Evolution of the Earliest Inventors
          </text>
          <line x1="40" y1="56" x2="680" y2="56" stroke="var(--color-border)" strokeWidth="1" />

          {/* Connecting progression rail */}
          <line x1="108" y1="205" x2="612" y2="205" stroke="var(--color-border-ink)" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#arrow-ink)" />

          {[
            { id: 'stone-tools', x: 34, title: '1. Chipped Flint', sub: 'Old Stone Age', color: 'var(--color-text)', soft: 'var(--color-ink-soft)', icon: 'flint' },
            { id: 'fire-speech', x: 202, title: '2. Fire & Caves', sub: 'Speech & Magic', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)', icon: 'fire' },
            { id: 'grain-villages', x: 370, title: '3. Lake Villages', sub: 'Grain & Pottery', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)', icon: 'village' },
            { id: 'copper-tin-bronze', x: 538, title: '4. Bronze Forge', sub: 'Copper + Tin', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)', icon: 'bronze' },
          ].map((stage) => {
            const active = selectedId === stage.id;
            return (
              <g key={stage.id} {...nodeInteractiveProps(stage.id, stage.title, selectedId, onSelect)}>
                <rect
                  x={stage.x}
                  y="84"
                  width="148"
                  height="252"
                  rx="2"
                  fill={active ? stage.soft : 'var(--color-bg)'}
                  stroke={active ? stage.color : 'var(--color-border-ink)'}
                  strokeWidth={active ? 2.5 : 1.3}
                />
                {/* Woodcut illustration window */}
                <rect x={stage.x + 14} y="100" width="120" height="114" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1" />
                {stage.icon === 'flint' && (
                  <g transform={`translate(${stage.x + 74}, 157)`}>
                    <polygon points="0,-38 24,4 14,34 -18,32 -26,2" fill="url(#hatch-ink)" stroke="var(--color-text)" strokeWidth="1.8" />
                    <path d="M 0 -38 L 4 8 L -12 24" fill="none" stroke="var(--color-text)" strokeWidth="1.2" />
                    <path d="M 24 4 L 4 8" fill="none" stroke="var(--color-text)" strokeWidth="1.1" />
                  </g>
                )}
                {stage.icon === 'fire' && (
                  <g transform={`translate(${stage.x + 74}, 157)`}>
                    <line x1="-26" y1="26" x2="26" y2="14" stroke="var(--color-text)" strokeWidth="3" />
                    <line x1="-24" y1="14" x2="24" y2="28" stroke="var(--color-text)" strokeWidth="3" />
                    <path d="M 0 -34 C 18 -14 22 4 0 18 C -20 4 -16 -14 0 -34 Z" fill="var(--color-accent)" opacity="0.88" stroke="var(--color-border-ink)" strokeWidth="1.4" />
                    <path d="M 0 -16 C 8 -4 8 6 0 12 C -8 6 -8 -4 0 -16 Z" fill="var(--color-ochre-soft)" />
                  </g>
                )}
                {stage.icon === 'village' && (
                  <g transform={`translate(${stage.x + 74}, 157)`}>
                    <line x1="-46" y1="30" x2="46" y2="30" stroke="var(--color-slate)" strokeWidth="1.6" />
                    <path d="M -38 36 Q -20 32 0 36 Q 20 40 38 36" fill="none" stroke="var(--color-slate)" strokeWidth="1.2" />
                    <line x1="-24" y1="6" x2="-24" y2="30" stroke="var(--color-text)" strokeWidth="2.2" />
                    <line x1="0" y1="6" x2="0" y2="30" stroke="var(--color-text)" strokeWidth="2.2" />
                    <line x1="24" y1="6" x2="24" y2="30" stroke="var(--color-text)" strokeWidth="2.2" />
                    <rect x="-32" y="-14" width="64" height="22" fill="var(--color-forest-soft)" stroke="var(--color-border-ink)" strokeWidth="1.4" />
                    <polygon points="-38,-14 0,-38 38,-14" fill="url(#hatch-forest)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
                  </g>
                )}
                {stage.icon === 'bronze' && (
                  <g transform={`translate(${stage.x + 74}, 157)`}>
                    <circle cx="-26" cy="-16" r="14" fill="var(--color-forest)" opacity="0.25" stroke="var(--color-forest)" strokeWidth="1.4" />
                    <text x="-26" y="-12" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-text)">Cu</text>
                    <text x="0" y="-12" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--color-text)">+</text>
                    <circle cx="26" cy="-16" r="14" fill="var(--color-slate)" opacity="0.22" stroke="var(--color-slate)" strokeWidth="1.4" />
                    <text x="26" y="-12" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-text)">Sn</text>
                    <line x1="0" y1="0" x2="0" y2="12" stroke="var(--color-text)" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
                    <rect x="-34" y="16" width="68" height="22" fill="var(--color-ochre)" stroke="var(--color-border-ink)" strokeWidth="1.4" />
                    <text x="0" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-accent-text)">BRONZE</text>
                  </g>
                )}

                <text x={stage.x + 74} y="246" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
                  {stage.title}
                </text>
                <text x={stage.x + 74} y="268" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">
                  {stage.sub}
                </text>
                <line x1={stage.x + 24} y1="286" x2={stage.x + 124} y2="286" stroke="var(--color-border)" strokeWidth="1" />
                <text x={stage.x + 74} y="314" textAnchor="middle" fontSize="11" fontWeight="600" fill={stage.color}>
                  {active ? '● SELECTED' : 'INSPECT STAGE'}
                </text>
              </g>
            );
          })}
          <text x="360" y="370" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)" className="tabular-dates">
            Ice Age Flint & Fire  →  Neolithic Farming & Lake Dwellings  →  c. 4000 BCE Alloyed Bronze
          </text>
        </svg>
      );

    case 'ch3-egypt-span-hieroglyphs':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Egypt 3000 year span and Osiris hieroglyph puzzle">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />

          {/* Top Section: 3,000-Year Span Bar */}
          <text x="34" y="38" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
            Scale of Time: Egypt’s Nearly 3,000-Year Duration
          </text>
          <g {...nodeInteractiveProps('menes-3100', 'King Menes & The Nile', selectedId, onSelect)}>
            <rect x="34" y="50" width="652" height="34" fill={selectedId === 'menes-3100' ? 'var(--color-accent-soft)' : 'var(--color-surface)'} stroke={selectedId === 'menes-3100' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'menes-3100' ? 2.2 : 1.3} />
            <rect x="34" y="50" width="540" height="34" fill="url(#hatch-terracotta)" />
            <text x="360" y="72" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--color-text)" className="tabular-dates">
              3100 BCE Menes  ──────  Ancient Egypt (~3,000 Years)  ──────  c. 30 BCE
            </text>
          </g>
          {/* Comparison small bars */}
          <rect x="34" y="92" width="110" height="16" fill="var(--color-slate)" opacity="0.24" stroke="var(--color-slate)" strokeWidth="1" />
          <text x="152" y="104" fontSize="11" fill="var(--color-text-muted)">
            For comparison: Roman Empire in the West (~500 years) · Classical Athens (~200 years)
          </text>

          {/* Bottom Left: Cheops Pyramid & Akhenaton */}
          <g {...nodeInteractiveProps('cheops-pyramid', 'Great Pyramid of Cheops', selectedId, onSelect)}>
            <rect x="34" y="128" width="198" height="236" fill={selectedId === 'cheops-pyramid' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'cheops-pyramid' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'cheops-pyramid' ? 2.3 : 1.3} />
            <polygon points="133,154 58,266 208,266" fill="url(#hatch-ochre)" stroke="var(--color-border-ink)" strokeWidth="1.7" />
            <line x1="133" y1="154" x2="156" y2="266" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <line x1="88" y1="222" x2="178" y2="222" stroke="var(--color-border-ink)" strokeWidth="0.9" strokeDasharray="3 3" />
            <text x="133" y="294" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
              Great Pyramid
            </text>
            <text x="133" y="314" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)" className="tabular-dates">
              c. 2500 BCE · Cheops
            </text>
            <text x="133" y="334" textAnchor="middle" fontSize="11" fill="var(--color-ochre)" fontWeight="600">
              100,000 Workers · 30 Yrs
            </text>
          </g>

          {/* Bottom Center: Interactive Osiris Hieroglyph Rebus */}
          <g {...nodeInteractiveProps('rebus-osiris', 'Hieroglyph Rebus: Osiris', selectedId, onSelect)}>
            <rect x="248" y="128" width="268" height="236" fill={selectedId === 'rebus-osiris' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'rebus-osiris' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'rebus-osiris' ? 2.4 : 1.3} />
            <text x="382" y="154" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
              Hieroglyph Puzzle: “OSIRIS”
            </text>
            {/* Throne */}
            <rect x="266" y="174" width="66" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <path d="M 284 226 L 284 188 L 296 188 L 296 208 L 314 208 L 314 226 Z" fill="var(--color-slate)" opacity="0.78" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <text x="299" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">“Oos”</text>
            <text x="299" y="270" textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">(Throne)</text>
            <text x="342" y="212" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--color-text)">+</text>
            {/* Eye */}
            <rect x="352" y="174" width="66" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <path d="M 362 208 Q 385 188 408 208 Q 385 228 362 208 Z" fill="var(--color-bg)" stroke="var(--color-text)" strokeWidth="1.6" />
            <circle cx="385" cy="208" r="7" fill="var(--color-text)" />
            <text x="385" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">“iri”</text>
            <text x="385" y="270" textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">(Eye)</text>
            <text x="428" y="212" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--color-text)">+</text>
            {/* God Flag */}
            <rect x="438" y="174" width="62" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <line x1="462" y1="184" x2="462" y2="230" stroke="var(--color-text)" strokeWidth="2.2" />
            <polygon points="462,186 488,195 462,206" fill="var(--color-accent)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="469" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--color-text)">Flag</text>
            <text x="469" y="270" textAnchor="middle" fontSize="10" fill="var(--color-text-muted)">(God)</text>

            <rect x="276" y="290" width="212" height="50" fill="var(--color-surface)" stroke="var(--color-slate)" strokeWidth="1.4" />
            <text x="382" y="313" textAnchor="middle" className="font-editorial" fontSize="14" fontWeight="600" fill="var(--color-text)">
              = God Osiris (Rosetta Stone)
            </text>
            <text x="382" y="330" textAnchor="middle" fontSize="10.5" fill="var(--color-slate)">
              Sound signs + meaning clue
            </text>
          </g>

          {/* Bottom Right: Akhenaton */}
          <g {...nodeInteractiveProps('akhenaton-1370', 'Akhenaton’s Sun Revolution', selectedId, onSelect)}>
            <rect x="532" y="128" width="154" height="236" fill={selectedId === 'akhenaton-1370' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'akhenaton-1370' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'akhenaton-1370' ? 2.3 : 1.3} />
            <circle cx="609" cy="188" r="24" fill="var(--color-ochre)" opacity="0.25" stroke="var(--color-ochre)" strokeWidth="2" />
            {[0, 35, 70, 110, 145, 180].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={609 + Math.cos(rad) * 26}
                  y1={188 + Math.sin(rad) * 26}
                  x2={609 + Math.cos(rad) * 52}
                  y2={188 + Math.sin(rad) * 52}
                  stroke="var(--color-ochre)"
                  strokeWidth="1.4"
                />
              );
            })}
            <text x="609" y="280" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
              Akhenaton
            </text>
            <text x="609" y="300" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)" className="tabular-dates">
              c. 1370 BCE
            </text>
            <text x="609" y="322" textAnchor="middle" fontSize="11" fill="var(--color-forest)" fontWeight="600">
              One Sun God &
            </text>
            <text x="609" y="338" textAnchor="middle" fontSize="11" fill="var(--color-forest)" fontWeight="600">
              Natural Art
            </text>
          </g>
        </svg>
      );

    case 'ch4-mesopotamia-week':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Babylonian 7-day planetary wheel and ziggurat">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />

          {/* Left: Planetary 7-Day Wheel around Ziggurat */}
          <circle cx="235" cy="204" r="144" fill="none" stroke="var(--color-border-ink)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="235" cy="204" r="88" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1" />

          {/* Central Ziggurat */}
          <g {...nodeInteractiveProps('ziggurat-center', 'Ziggurat & Clay Tablets', selectedId, onSelect)}>
            <circle cx="235" cy="204" r="64" fill={selectedId === 'ziggurat-center' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'ziggurat-center' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'ziggurat-center' ? 2.4 : 1.4} />
            <rect x="195" y="218" width="80" height="16" fill="var(--color-accent)" opacity="0.25" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <rect x="205" y="202" width="60" height="16" fill="var(--color-accent)" opacity="0.4" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <rect x="215" y="186" width="40" height="16" fill="var(--color-accent)" opacity="0.6" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <rect x="225" y="172" width="20" height="14" fill="var(--color-accent)" stroke="var(--color-border-ink)" strokeWidth="1.3" />
            <text x="235" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-text)">ZIGGURAT</text>
          </g>

          {/* 7 Celestial Nodes arranged in circle */}
          {[
            { day: 'Sun', body: 'Sun', angle: -90, target: 'sun-moon', color: 'var(--color-ochre)' },
            { day: 'Mon', body: 'Moon', angle: -38.5, target: 'sun-moon', color: 'var(--color-ochre)' },
            { day: 'Tue', body: 'Mars', angle: 13, target: 'five-planets', color: 'var(--color-slate)' },
            { day: 'Wed', body: 'Mercury', angle: 64.5, target: 'five-planets', color: 'var(--color-slate)' },
            { day: 'Thu', body: 'Jupiter', angle: 116, target: 'five-planets', color: 'var(--color-slate)' },
            { day: 'Fri', body: 'Venus', angle: 167.5, target: 'five-planets', color: 'var(--color-slate)' },
            { day: 'Sat', body: 'Saturn', angle: 219, target: 'five-planets', color: 'var(--color-slate)' },
          ].map((orb) => {
            const rad = (orb.angle * Math.PI) / 180;
            const cx = 235 + Math.cos(rad) * 144;
            const cy = 204 + Math.sin(rad) * 144;
            const active = selectedId === orb.target;
            return (
              <g key={orb.day} {...nodeInteractiveProps(orb.target, `${orb.body} (${orb.day})`, selectedId, onSelect)}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="27"
                  fill={active ? (orb.target === 'sun-moon' ? 'var(--color-ochre-soft)' : 'var(--color-slate-soft)') : 'var(--color-bg)'}
                  stroke={active ? orb.color : 'var(--color-border-ink)'}
                  strokeWidth={active ? 2.4 : 1.3}
                />
                <text x={cx} y={cy - 2} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-text)">
                  {orb.day}
                </text>
                <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9.5" fill={orb.color} className="tabular-dates">
                  {orb.body}
                </text>
              </g>
            );
          })}

          {/* Right Side: Interactive Legend & Hammurabi Stele */}
          <text x="442" y="54" className="font-editorial" fontSize="16" fontWeight="600" fill="var(--color-text)">
            Mesopotamia: “Between the Rivers”
          </text>
          <text x="442" y="74" fontSize="11.5" fill="var(--color-text-muted)">
            Tigris & Euphrates · Ur, Babylon & Nineveh
          </text>

          <g {...nodeInteractiveProps('sun-moon', 'Sun & Moon (Sunday & Monday)', selectedId, onSelect)}>
            <rect x="442" y="96" width="246" height="72" fill={selectedId === 'sun-moon' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'sun-moon' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'sun-moon' ? 2.3 : 1.2} />
            <text x="458" y="122" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">2 Great Luminaries</text>
            <text x="458" y="142" fontSize="11.5" fill="var(--color-text-muted)">Sun → Sunday · Moon → Monday</text>
          </g>

          <g {...nodeInteractiveProps('five-planets', '5 Wandering Stars (Planets)', selectedId, onSelect)}>
            <rect x="442" y="182" width="246" height="74" fill={selectedId === 'five-planets' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'five-planets' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'five-planets' ? 2.3 : 1.2} />
            <text x="458" y="208" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">5 Wandering Stars</text>
            <text x="458" y="228" fontSize="11.5" fill="var(--color-text-muted)">Mars · Mercury · Jupiter · Venus · Saturn</text>
            <text x="458" y="244" fontSize="10.5" fill="var(--color-slate)" className="tabular-dates">2 + 5 = The 7-Day Week</text>
          </g>

          <g {...nodeInteractiveProps('hammurabi-neb', 'Hammurabi & Nebuchadnezzar', selectedId, onSelect)}>
            <rect x="442" y="270" width="246" height="92" fill={selectedId === 'hammurabi-neb' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'hammurabi-neb' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'hammurabi-neb' ? 2.3 : 1.2} />
            <text x="458" y="296" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">Law Code & Irrigation</text>
            <text x="458" y="317" fontSize="11.5" fill="var(--color-text-muted)">c. 1700 BCE: Hammurabi’s Stone Laws</text>
            <text x="458" y="336" fontSize="11.5" fill="var(--color-text-muted)">c. 600 BCE: Nebuchadnezzar’s Canals</text>
          </g>
        </svg>
      );

    case 'ch5-palestine-crossroads':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Palestine between Egypt and Mesopotamia diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="40" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            A Small Land Between Two Mighty Empires
          </text>

          {/* Left giant: Egypt */}
          <rect x="34" y="68" width="166" height="176" fill="url(#hatch-terracotta)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <text x="117" y="96" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="700" fill="var(--color-accent)">EGYPT</text>
          <text x="117" y="116" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Nile & Pharaohs</text>
          <g {...nodeInteractiveProps('moses-exodus', 'Exodus Under Moses', selectedId, onSelect)}>
            <rect x="46" y="138" width="142" height="86" fill={selectedId === 'moses-exodus' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'moses-exodus' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'moses-exodus' ? 2.4 : 1.3} />
            <text x="117" y="164" textAnchor="middle" className="font-editorial" fontSize="13.5" fontWeight="600" fill="var(--color-text)">Exodus (Moses)</text>
            <text x="117" y="183" textAnchor="middle" fontSize="11" fill="var(--color-accent)" className="tabular-dates">c. 1250 BCE</text>
            <text x="117" y="204" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Ten Commandments</text>
          </g>

          {/* Center: Palestine & Solomon's Empty Holy of Holies */}
          <g {...nodeInteractiveProps('solomon-temple', 'David & Solomon’s Temple', selectedId, onSelect)}>
            <rect x="242" y="68" width="236" height="176" fill={selectedId === 'solomon-temple' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'solomon-temple' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'solomon-temple' ? 2.5 : 1.5} />
            <text x="360" y="96" textAnchor="middle" className="font-editorial" fontSize="16" fontWeight="700" fill="var(--color-forest)">PALESTINE / JERUSALEM</text>
            <rect x="292" y="112" width="136" height="72" fill="var(--color-surface)" stroke="var(--color-forest)" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x="360" y="144" textAnchor="middle" className="font-editorial" fontSize="13" fontStyle="italic" fill="var(--color-text)">
              Empty Holy of Holies
            </text>
            <text x="360" y="164" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">
              No statue — only Moral Law
            </text>
            <text x="360" y="212" textAnchor="middle" fontSize="11" fill="var(--color-text)" className="tabular-dates">
              Saul · David · Solomon (c. 1000 BCE)
            </text>
            <text x="360" y="230" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">
              Later split into Israel & Judah
            </text>
          </g>

          {/* Right giant: Mesopotamia / Babylon / Persia */}
          <rect x="520" y="68" width="166" height="176" fill="url(#hatch-ochre)" stroke="var(--color-ochre)" strokeWidth="1.5" />
          <text x="603" y="96" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="700" fill="var(--color-ochre)">MESOPOTAMIA</text>
          <text x="603" y="116" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Ur · Assyria · Babylon</text>
          <g {...nodeInteractiveProps('abraham-ur', 'Abraham Leaves Ur', selectedId, onSelect)}>
            <rect x="532" y="138" width="142" height="86" fill={selectedId === 'abraham-ur' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'abraham-ur' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'abraham-ur' ? 2.4 : 1.3} />
            <text x="603" y="164" textAnchor="middle" className="font-editorial" fontSize="13.5" fontWeight="600" fill="var(--color-text)">Abraham of Ur</text>
            <text x="603" y="183" textAnchor="middle" fontSize="11" fill="var(--color-ochre)" className="tabular-dates">c. 1700 BCE</text>
            <text x="603" y="204" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Babel & Flood roots</text>
          </g>

          {/* Arrows connecting East/West into Palestine */}
          <line x1="200" y1="156" x2="240" y2="156" stroke="var(--color-accent)" strokeWidth="2" markerEnd="url(#arrow-terracotta)" />
          <line x1="520" y1="156" x2="480" y2="156" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* Bottom Arc: Exile 586 -> Cyrus Return 538 */}
          <g {...nodeInteractiveProps('exile-return', 'Babylonian Exile & Cyrus Return', selectedId, onSelect)}>
            <rect x="86" y="274" width="548" height="92" fill={selectedId === 'exile-return' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'exile-return' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'exile-return' ? 2.4 : 1.3} />
            <text x="360" y="302" textAnchor="middle" className="font-editorial" fontSize="15.5" fontWeight="600" fill="var(--color-text)">
              Exile, Prophets & Written Scripture
            </text>
            <text x="360" y="326" textAnchor="middle" fontSize="12" fill="var(--color-slate)" className="tabular-dates">
              722 BCE Assyria (Israel)  →  586 BCE Nebuchadnezzar (Jerusalem)  →  538 BCE Cyrus Frees Exiles
            </text>
            <text x="360" y="348" textAnchor="middle" fontSize="11.5" fill="var(--color-text-muted)">
              Returning exiles compile the sacred books of the Old Testament
            </text>
          </g>
        </svg>
      );

    case 'ch6-phoenician-alphabet':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Phoenician 26-letter alphabet compression diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            From Thousands of Temple Signs to 26 Merchant Letters
          </text>

          {/* Top Left: Hieroglyphs & Cuneiform heavy blocks */}
          <g {...nodeInteractiveProps('hieroglyph-load', 'Egyptian Hieroglyphs', selectedId, onSelect)}>
            <rect x="34" y="64" width="218" height="114" fill={selectedId === 'hieroglyph-load' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'hieroglyph-load' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'hieroglyph-load' ? 2.4 : 1.3} />
            <text x="143" y="92" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">Hieroglyphs</text>
            <text x="143" y="122" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--color-accent)" className="tabular-dates">700+ Signs</text>
            <text x="143" y="148" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Pictures + sound riddles</text>
            <text x="143" y="164" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Years of temple schooling</text>
          </g>

          <g {...nodeInteractiveProps('cuneiform-load', 'Mesopotamian Cuneiform', selectedId, onSelect)}>
            <rect x="34" y="196" width="218" height="114" fill={selectedId === 'cuneiform-load' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'cuneiform-load' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'cuneiform-load' ? 2.4 : 1.3} />
            <text x="143" y="224" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">Cuneiform</text>
            <text x="143" y="254" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--color-ochre)" className="tabular-dates">600+ Signs</text>
            <text x="143" y="280" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Clay wedge syllables</text>
            <text x="143" y="296" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Slow for roving merchants</text>
          </g>

          {/* Compression Funnel */}
          <path d="M 260 120 L 328 176 L 328 202 L 260 256 Z" fill="url(#hatch-forest)" stroke="var(--color-forest)" strokeWidth="1.4" />
          <line x1="254" y1="189" x2="340" y2="189" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* Center-Right: Phoenician 26-Sign Breakthrough */}
          <g {...nodeInteractiveProps('phoenician-26', 'Phoenician 26-Letter Alphabet', selectedId, onSelect)}>
            <rect x="348" y="64" width="338" height="142" fill={selectedId === 'phoenician-26' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'phoenician-26' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'phoenician-26' ? 2.5 : 1.5} />
            <text x="517" y="92" textAnchor="middle" className="font-editorial" fontSize="16" fontWeight="700" fill="var(--color-forest)">
              Phoenician Sea-Trader Breakthrough
            </text>
            <text x="517" y="130" textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--color-text)" className="tabular-dates">
              26 Pure Sound Signs
            </text>
            <text x="517" y="158" textAnchor="middle" fontSize="12" fill="var(--color-text-muted)">
              Tyre & Sidon (c. 1000 BCE) · Purple dye, cedar & fast accounts
            </text>
            <text x="517" y="182" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--color-forest)" className="tabular-dates">
              I  C-A-N  R-E-A-D
            </text>
          </g>

          {/* Bottom-Right: Letter B Evolution */}
          <g {...nodeInteractiveProps('letter-b-lineage', '3,000-Year Lineage of Letter B', selectedId, onSelect)}>
            <rect x="348" y="224" width="338" height="144" fill={selectedId === 'letter-b-lineage' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'letter-b-lineage' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'letter-b-lineage' ? 2.4 : 1.3} />
            <text x="517" y="250" textAnchor="middle" className="font-editorial" fontSize="14.5" fontWeight="600" fill="var(--color-text)">
              Gombrich’s Example: The Letter “B”
            </text>
            {/* Phoenician Beth */}
            <rect x="372" y="266" width="76" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <path d="M 418 282 L 398 282 L 398 298 L 418 298 L 418 282 M 418 298 L 412 318 L 394 318" fill="none" stroke="var(--color-slate)" strokeWidth="3" />
            <text x="410" y="352" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Phoenician</text>
            <text x="464" y="304" textAnchor="middle" fontSize="16" fill="var(--color-text)">→</text>
            {/* Greek Beta */}
            <rect x="479" y="266" width="76" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="517" y="314" textAnchor="middle" className="font-editorial" fontSize="36" fontWeight="700" fill="var(--color-slate)">Β</text>
            <text x="517" y="352" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Greek (+vowels)</text>
            <text x="571" y="304" textAnchor="middle" fontSize="16" fill="var(--color-text)">→</text>
            {/* Modern B */}
            <rect x="586" y="266" width="76" height="66" fill="var(--color-surface)" stroke="var(--color-border-ink)" strokeWidth="1.2" />
            <text x="624" y="314" textAnchor="middle" className="font-editorial" fontSize="36" fontWeight="700" fill="var(--color-text)">B</text>
            <text x="624" y="352" textAnchor="middle" fontSize="10.5" fill="var(--color-text-muted)">Modern</text>
          </g>

          <text x="143" y="348" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)" fontStyle="italic">
            Carried by ships to Greece, Carthage & Spain
          </text>
        </svg>
      );

    case 'ch7-crete-mycenae-migrations':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Crete, Mycenae, and Greek tribal migrations diagram">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            The Aegean World: Crete, Mycenae & Greek Migrations
          </text>

          {/* Northern Migration Arrows */}
          <g {...nodeInteractiveProps('dorians-ionians', 'Dorians & Ionians Arrive', selectedId, onSelect)}>
            <rect x="200" y="56" width="320" height="72" fill={selectedId === 'dorians-ionians' ? 'var(--color-slate-soft)' : 'var(--color-bg)'} stroke={selectedId === 'dorians-ionians' ? 'var(--color-slate)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'dorians-ionians' ? 2.4 : 1.3} />
            <text x="360" y="82" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
              Northern Greek Tribes (c. 1200 BCE)
            </text>
            <text x="360" y="106" textAnchor="middle" fontSize="11.5" fill="var(--color-slate)" className="tabular-dates">
              Dorians → Peloponnese (Sparta)   ·   Ionians → Attica (Athens) & Asia Minor
            </text>
            <path d="M 276 128 L 210 176" stroke="var(--color-slate)" strokeWidth="2.2" markerEnd="url(#arrow-slate)" />
            <path d="M 444 128 L 510 176" stroke="var(--color-slate)" strokeWidth="2.2" markerEnd="url(#arrow-slate)" />
          </g>

          {/* Left: Mycenae & Troy */}
          <g {...nodeInteractiveProps('mycenae-troy', 'Mycenae & Troy', selectedId, onSelect)}>
            <rect x="34" y="182" width="212" height="184" fill={selectedId === 'mycenae-troy' ? 'var(--color-accent-soft)' : 'var(--color-bg)'} stroke={selectedId === 'mycenae-troy' ? 'var(--color-accent)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'mycenae-troy' ? 2.4 : 1.3} />
            <text x="140" y="210" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-accent)">Mycenae & Troy</text>
            <text x="140" y="232" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)" className="tabular-dates">c. 1400–1200 BCE</text>
            <circle cx="140" cy="274" r="24" fill="none" stroke="var(--color-ochre)" strokeWidth="3.5" />
            <text x="140" y="278" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--color-text)">1400 BCE</text>
            <text x="140" y="322" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Schliemann finds Egyptian</text>
            <text x="140" y="338" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Pharaoh’s ring in Mycenae</text>
          </g>

          {/* Center: Crete Labyrinth */}
          <g {...nodeInteractiveProps('crete-labyrinth', 'Crete’s Labyrinth Palace', selectedId, onSelect)}>
            <rect x="262" y="182" width="196" height="184" fill={selectedId === 'crete-labyrinth' ? 'var(--color-ochre-soft)' : 'var(--color-bg)'} stroke={selectedId === 'crete-labyrinth' ? 'var(--color-ochre)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'crete-labyrinth' ? 2.4 : 1.3} />
            <text x="360" y="210" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-ochre)">Crete Labyrinth</text>
            {/* Simple labyrinth motif */}
            <rect x="326" y="226" width="68" height="68" fill="none" stroke="var(--color-border-ink)" strokeWidth="1.5" />
            <rect x="336" y="236" width="48" height="48" fill="none" stroke="var(--color-ochre)" strokeWidth="1.4" />
            <rect x="346" y="246" width="28" height="28" fill="none" stroke="var(--color-border-ink)" strokeWidth="1.4" />
            <circle cx="360" cy="260" r="4" fill="var(--color-ochre)" />
            <text x="360" y="318" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Lively bull-leaping murals</text>
            <text x="360" y="334" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">vs. stiff Egyptian figures</text>
          </g>

          {/* Right: Homer & Greek Alphabet */}
          <g {...nodeInteractiveProps('homer-alphabet', 'Homer & Greek Alphabet', selectedId, onSelect)}>
            <rect x="474" y="182" width="212" height="184" fill={selectedId === 'homer-alphabet' ? 'var(--color-forest-soft)' : 'var(--color-bg)'} stroke={selectedId === 'homer-alphabet' ? 'var(--color-forest)' : 'var(--color-border-ink)'} strokeWidth={selectedId === 'homer-alphabet' ? 2.4 : 1.3} />
            <text x="580" y="210" textAnchor="middle" className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-forest)">Homer & Change</text>
            <text x="580" y="232" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)" className="tabular-dates">Before 800 BCE</text>
            <text x="580" y="276" textAnchor="middle" className="font-editorial" fontSize="22" fontStyle="italic" fill="var(--color-text)">Iliad & Odyssey</text>
            <text x="580" y="314" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">Greeks adopt Phoenician</text>
            <text x="580" y="330" textAnchor="middle" fontSize="11" fill="var(--color-text-muted)">letters & relish new ideas</text>
          </g>
        </svg>
      );

    case 'ch8-persian-wars-chain':
      return (
        <svg viewBox="0 0 720 400" className="w-full h-auto block" role="img" aria-label="Persian Wars cause and effect flowchart">
          <WoodcutDefs />
          <rect x="8" y="8" width="704" height="384" fill="var(--color-bg)" stroke="var(--color-border-ink)" strokeWidth="1.5" />
          <text x="360" y="38" textAnchor="middle" className="font-editorial" fontSize="17" fontWeight="600" fill="var(--color-text)">
            The Unequal Struggle: Persian Wars Cause-and-Effect Chain
          </text>

          {/* Winding arrows connecting 5 battles */}
          <line x1="234" y1="126" x2="262" y2="126" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
          <line x1="454" y1="126" x2="482" y2="126" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />
          <path d="M 584 186 L 584 212 L 240 212 L 240 236" fill="none" stroke="var(--color-accent)" strokeWidth="2" markerEnd="url(#arrow-terracotta)" />
          <line x1="364" y1="298" x2="404" y2="298" stroke="var(--color-border-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {[
            { id: 'ionian-revolt', x: 34, y: 66, w: 200, h: 120, title: '1. Ionian Revolt', date: 'c. 499 BCE', line1: 'Athens sends 20 ships', line2: 'Darius vows revenge', color: 'var(--color-ochre)', soft: 'var(--color-ochre-soft)' },
            { id: 'marathon-490', x: 266, y: 66, w: 188, h: 120, title: '2. Marathon', date: '490 BCE', line1: '10,000 vs 70,000', line2: 'Miltiades & Runner', color: 'var(--color-accent)', soft: 'var(--color-accent-soft)' },
            { id: 'thermopylae-480', x: 486, y: 66, w: 200, h: 120, title: '3. Thermopylae', date: '480 BCE', line1: '300 Spartans + 700 allies', line2: '“Fight in the shade!”', color: 'var(--color-text)', soft: 'var(--color-ink-soft)' },
            { id: 'salamis-480', x: 112, y: 240, w: 252, h: 122, title: '4. Strait of Salamis', date: '480 BCE', line1: 'Themistocles evacuates Athens', line2: 'Traps Xerxes’s giant fleet', color: 'var(--color-slate)', soft: 'var(--color-slate-soft)' },
            { id: 'plataea-479', x: 408, y: 240, w: 238, h: 122, title: '5. Victory at Plataea', date: '479 BCE', line1: 'Persian army driven out', line2: 'Greek freedom saved', color: 'var(--color-forest)', soft: 'var(--color-forest-soft)' },
          ].map((step) => {
            const active = selectedId === step.id;
            return (
              <g key={step.id} {...nodeInteractiveProps(step.id, step.title, selectedId, onSelect)}>
                <rect
                  x={step.x}
                  y={step.y}
                  width={step.w}
                  height={step.h}
                  rx="2"
                  fill={active ? step.soft : 'var(--color-bg)'}
                  stroke={active ? step.color : 'var(--color-border-ink)'}
                  strokeWidth={active ? 2.5 : 1.3}
                />
                <rect x={step.x} y={step.y} width={step.w} height="7" fill={step.color} />
                <text x={step.x + 14} y={step.y + 32} className="font-editorial" fontSize="15" fontWeight="600" fill="var(--color-text)">
                  {step.title}
                </text>
                <text x={step.x + 14} y={step.y + 52} fontSize="11" fontWeight="600" fill={step.color} className="tabular-dates">
                  {step.date}
                </text>
                <text x={step.x + 14} y={step.y + 78} fontSize="11.5" fill="var(--color-text)">
                  {step.line1}
                </text>
                <text x={step.x + 14} y={step.y + 98} fontSize="11.5" fill="var(--color-text-muted)">
                  {step.line2}
                </text>
              </g>
            );
          })}
        </svg>
      );

    default:
      return null;
  }
}
