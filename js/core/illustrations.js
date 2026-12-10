// MERIDIAN Local Thematic SVG Illustrations Library
// Zero external dependencies, 100% offline, studio-lit Apple-inspired product aesthetic
// Preserves MERIDIAN palette: Graphite #15191F, Surface #222933, Yellow #F5CB45, Blue #3B82F6, Emerald #10B981

const SVG_BASE = (inner, vb = '0 0 320 180') =>
  `<svg class="meridian-illus-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const CARD_BG = () => `<rect width="160" height="100" fill="#161B22"/>`;

export function getHeroIllustration(categoryId) {
  switch (categoryId) {
    case 'electrical':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g stroke="#263140" stroke-width="1">
          <line x1="24" y1="45" x2="296" y2="45"/><line x1="24" y1="135" x2="296" y2="135"/>
        </g>
        <path d="M24 90 H78 L92 66 L108 114 L124 66 L140 114 L154 90 H196" stroke="#F5CB45" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="242" cy="90" r="42" stroke="#F5CB45" stroke-width="2.5" fill="#15191F" fill-opacity="0.65"/>
        <circle cx="242" cy="90" r="30" stroke="#F5CB45" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="M246 66 L228 94 H242 L238 114 L256 86 H242 Z" fill="#F5CB45"/>
        <circle cx="24" cy="90" r="4" fill="#F5CB45"/>
        <circle cx="196" cy="90" r="4" fill="#F5CB45"/>
      `);
    case 'science':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <line x1="28" y1="142" x2="292" y2="142" stroke="#334155" stroke-width="1"/>
        <line x1="48" y1="28" x2="48" y2="154" stroke="#334155" stroke-width="1"/>
        <path d="M48 112 C96 36, 148 148, 204 72 C236 30, 264 96, 290 64" stroke="#38BDF8" stroke-width="2.4" fill="none"/>
        <circle cx="116" cy="74" r="4" fill="#F5CB45"/>
        <circle cx="204" cy="72" r="4" fill="#38BDF8"/>
        <rect x="206" y="24" width="88" height="30" rx="6" fill="#1E242E" stroke="#334155" stroke-width="1"/>
        <text x="250" y="43" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="600" font-family="monospace">f(x) = sin x</text>
      `);
    case 'world':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g stroke="#263140" stroke-width="1">
          <line x1="24" y1="45" x2="296" y2="45"/><line x1="24" y1="90" x2="296" y2="90"/><line x1="24" y1="135" x2="296" y2="135"/>
          <line x1="80" y1="22" x2="80" y2="158"/><line x1="160" y1="22" x2="160" y2="158"/><line x1="240" y1="22" x2="240" y2="158"/>
        </g>
        <path d="M72 118 Q160 36 248 64" stroke="#22D3EE" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
        <circle cx="72" cy="118" r="4.5" fill="#F5CB45"/>
        <circle cx="160" cy="64" r="4" fill="#22D3EE"/>
        <circle cx="248" cy="64" r="4.5" fill="#22D3EE"/>
        <rect x="36" y="126" width="76" height="24" rx="5" fill="#1E242E" stroke="#334155"/>
        <text x="74" y="142" text-anchor="middle" fill="#F4F5F7" font-size="10" font-family="monospace">GRU -03:00</text>
        <rect x="208" y="30" width="76" height="24" rx="5" fill="#1E242E" stroke="#334155"/>
        <text x="246" y="46" text-anchor="middle" fill="#22D3EE" font-size="10" font-family="monospace">TYO +09:00</text>
      `);
    case 'colors':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="34" y="32" width="76" height="116" rx="10" fill="#1E242E" stroke="#334155"/>
        <rect x="42" y="40" width="60" height="68" rx="6" fill="#F5CB45"/>
        <text x="44" y="124" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">#F5CB45</text>
        <text x="44" y="137" fill="#94A3B8" font-size="8" font-family="monospace">OKLCH 0.85</text>
        <rect x="122" y="32" width="76" height="116" rx="10" fill="#1E242E" stroke="#334155"/>
        <rect x="130" y="40" width="60" height="68" rx="6" fill="#38BDF8"/>
        <text x="132" y="124" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">#38BDF8</text>
        <text x="132" y="137" fill="#94A3B8" font-size="8" font-family="monospace">WCAG AAA</text>
        <rect x="210" y="32" width="76" height="116" rx="10" fill="#1E242E" stroke="#334155"/>
        <rect x="218" y="40" width="60" height="68" rx="6" fill="#F472B6"/>
        <text x="220" y="124" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">#F472B6</text>
        <text x="220" y="137" fill="#94A3B8" font-size="8" font-family="monospace">Studio 590</text>
      `);
    case 'security':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <path d="M160 28 L216 50 V94 C216 128 190 150 160 160 C130 150 104 128 104 94 V50 Z" fill="#15191F" fill-opacity="0.7" stroke="#10B981" stroke-width="2.5"/>
        <rect x="142" y="84" width="36" height="28" rx="6" fill="#F5CB45"/>
        <path d="M149 84 V74 A11 11 0 0 1 171 74 V84" stroke="#F5CB45" stroke-width="3" fill="none"/>
        <circle cx="160" cy="97" r="3.5" fill="#15191F"/>
      `);
    case 'digital':
      return SVG_BASE(`
        <rect x="76" y="38" width="76" height="76" rx="12" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <rect x="88" y="50" width="20" height="20" rx="3" fill="#F5CB45"/>
        <rect x="120" y="50" width="20" height="20" rx="3" fill="#F5CB45" fill-opacity="0.5"/>
        <rect x="88" y="82" width="20" height="20" rx="3" fill="#F5CB45" fill-opacity="0.5"/>
        <rect x="120" y="82" width="20" height="20" rx="3" fill="#3B82F6"/>
        <rect x="170" y="56" width="84" height="84" rx="12" fill="#15191F" stroke="#3B82F6" stroke-width="2"/>
        <path d="M196 86 L184 98 L196 110 M228 86 L240 98 L228 110 M216 82 L208 114" stroke="#F5CB45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      `);
    case 'food':
      return SVG_BASE(`
        <circle cx="160" cy="92" r="56" fill="#15191F" fill-opacity="0.65" stroke="#10B981" stroke-width="2.2"/>
        <path d="M160 36 A56 56 0 0 1 214 106 L160 92 Z" fill="#10B981" fill-opacity="0.35"/>
        <path d="M214 106 A56 56 0 0 1 114 124 L160 92 Z" fill="#F5CB45" fill-opacity="0.4"/>
        <path d="M114 124 A56 56 0 0 1 160 36 L160 92 Z" fill="#3B82F6" fill-opacity="0.35"/>
        <circle cx="160" cy="92" r="22" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <text x="160" y="96" text-anchor="middle" fill="#F5CB45" font-size="11" font-weight="700" font-family="monospace">kcal</text>
      `);
    case 'everyday':
      return SVG_BASE(`
        <circle cx="160" cy="90" r="56" fill="#15191F" stroke="#F5CB45" stroke-width="2.5"/>
        <path d="M160 34 A56 56 0 0 1 216 90 L160 90 Z" fill="#F5CB45" fill-opacity="0.85"/>
        <path d="M216 90 A56 56 0 0 1 160 146 L160 90 Z" fill="#3B82F6" fill-opacity="0.75"/>
        <path d="M160 146 A56 56 0 0 1 104 90 L160 90 Z" fill="#10B981" fill-opacity="0.75"/>
        <path d="M104 90 A56 56 0 0 1 160 34 L160 90 Z" fill="#A855F7" fill-opacity="0.75"/>
        <circle cx="160" cy="90" r="14" fill="#15191F" stroke="#F4F5F7" stroke-width="2"/>
        <polygon points="160,20 153,34 167,34" fill="#F5CB45"/>
      `);
    case 'mobility':
      return SVG_BASE(`
        <path d="M56 116 H264" stroke="#A0A7B2" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 6"/>
        <path d="M84 106 L102 74 H198 L224 94 L236 106 Z" fill="#15191F" stroke="#F5CB45" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="116" cy="112" r="14" fill="#15191F" stroke="#F5CB45" stroke-width="3"/>
        <circle cx="204" cy="112" r="14" fill="#15191F" stroke="#F5CB45" stroke-width="3"/>
        <path d="M158 78 L148 94 H158 L154 106 L166 90 H156 Z" fill="#10B981"/>
      `);
    case 'general':
      return SVG_BASE(`
        <rect x="96" y="28" width="128" height="124" rx="16" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <rect x="112" y="42" width="96" height="28" rx="6" fill="#222933"/>
        <text x="198" y="61" text-anchor="end" fill="#F5CB45" font-size="14" font-weight="700" font-family="monospace">1,248.50</text>
        <rect x="112" y="82" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="138" y="82" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="164" y="82" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="190" y="82" width="18" height="18" rx="4" fill="#F5CB45"/>
        <rect x="112" y="108" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="138" y="108" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="164" y="108" width="20" height="18" rx="4" fill="#2A323F"/>
        <rect x="190" y="108" width="18" height="18" rx="4" fill="#3B82F6"/>
      `);
    case 'converters':
      return SVG_BASE(`
        <rect x="52" y="54" width="84" height="72" rx="12" fill="#15191F" stroke="#3B82F6" stroke-width="2"/>
        <rect x="184" y="54" width="84" height="72" rx="12" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <path d="M144 82 H176 M168 74 L176 82 L168 90" stroke="#F5CB45" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M176 102 H144 M152 94 L144 102 L152 110" stroke="#3B82F6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="94" y="96" text-anchor="middle" fill="#F4F5F7" font-size="16" font-weight="700" font-family="monospace">km</text>
        <text x="226" y="96" text-anchor="middle" fill="#F5CB45" font-size="16" font-weight="700" font-family="monospace">mi</text>
      `);
    case 'text':
      return SVG_BASE(`
        <rect x="74" y="34" width="172" height="112" rx="14" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <text x="96" y="76" fill="#F5CB45" font-size="28" font-weight="800" font-family="sans-serif">Aa</text>
        <line x1="146" y1="62" x2="222" y2="62" stroke="#F4F5F7" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
        <line x1="146" y1="76" x2="206" y2="76" stroke="#A0A7B2" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
        <line x1="96" y1="102" x2="222" y2="102" stroke="#A0A7B2" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>
        <line x1="96" y1="118" x2="188" y2="118" stroke="#3B82F6" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
      `);
    case 'productivity':
      return SVG_BASE(`
        <circle cx="160" cy="90" r="56" fill="#15191F" stroke="#F5CB45" stroke-width="2.5"/>
        <circle cx="160" cy="90" r="46" stroke="#F5CB45" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="160" y1="90" x2="160" y2="56" stroke="#F4F5F7" stroke-width="3" stroke-linecap="round"/>
        <line x1="160" y1="90" x2="188" y2="102" stroke="#F5CB45" stroke-width="3" stroke-linecap="round"/>
        <circle cx="160" cy="90" r="5" fill="#F5CB45"/>
      `);
    case 'image':
      return SVG_BASE(`
        <rect x="64" y="36" width="192" height="108" rx="14" fill="#15191F" stroke="#F5CB45" stroke-width="2"/>
        <circle cx="114" cy="70" r="14" fill="#F5CB45" fill-opacity="0.9"/>
        <path d="M76 130 L126 84 L162 114 L196 86 L244 130 Z" fill="#3B82F6" fill-opacity="0.55"/>
        <path d="M138 130 L184 94 L244 130 Z" fill="#10B981" fill-opacity="0.55"/>
      `);
    default:
      return SVG_BASE(`
        <circle cx="160" cy="90" r="52" stroke="#F5CB45" stroke-width="2.5"/>
        <circle cx="160" cy="90" r="10" fill="#F5CB45"/>
      `);
  }
}

export function getToolIllustration(key) {
  const map = {
    // Electrical
    ohm: `<path d="M22 50 H48 L56 34 L68 66 L80 34 L92 66 L100 50 H138" stroke="#F5CB45" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><text x="80" y="24" text-anchor="middle" fill="#F5CB45" font-size="13" font-weight="700" font-family="monospace">V = I · R</text>`,
    power: `<circle cx="80" cy="52" r="28" stroke="#F5CB45" stroke-width="2.4" fill="#15191F"/><path d="M84 36 L70 54 H80 L76 68 L90 50 H80 Z" fill="#F5CB45"/>`,
    energy: `<rect x="34" y="24" width="92" height="54" rx="10" fill="#15191F" stroke="#10B981" stroke-width="2"/><text x="80" y="56" text-anchor="middle" fill="#10B981" font-size="16" font-weight="700" font-family="monospace">kWh</text>`,
    vdrop: `<path d="M24 34 L136 68" stroke="#F5CB45" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="34" r="5" fill="#10B981"/><circle cx="136" cy="68" r="5" fill="#EF4444"/><text x="80" y="26" text-anchor="middle" fill="#A0A7B2" font-size="11" font-family="monospace">ΔV %</text>`,
    sizing: `<circle cx="58" cy="50" r="22" fill="#15191F" stroke="#F5CB45" stroke-width="3"/><circle cx="58" cy="50" r="11" fill="#F5CB45" fill-opacity="0.35"/><text x="114" y="46" text-anchor="middle" fill="#F4F5F7" font-size="12" font-weight="700" font-family="monospace">mm²</text><text x="114" y="62" text-anchor="middle" fill="#F5CB45" font-size="10" font-family="monospace">NBR 5410</text>`,
    tables: `<rect x="28" y="22" width="104" height="58" rx="8" fill="#15191F" stroke="#3B82F6" stroke-width="2"/><line x1="28" y1="40" x2="132" y2="40" stroke="#3B82F6" stroke-width="1.5"/><line x1="64" y1="22" x2="64" y2="80" stroke="#3B82F6" stroke-opacity="0.5" stroke-width="1.2"/><line x1="98" y1="22" x2="98" y2="80" stroke="#3B82F6" stroke-opacity="0.5" stroke-width="1.2"/>`,
    motors: `<circle cx="80" cy="50" r="28" fill="#15191F" stroke="#F5CB45" stroke-width="2.5"/><text x="80" y="56" text-anchor="middle" fill="#F5CB45" font-size="18" font-weight="800" font-family="monospace">M3~</text>`,
    closures: `<polygon points="80,22 110,72 50,72" fill="none" stroke="#F5CB45" stroke-width="2.5"/><circle cx="80" cy="22" r="4" fill="#3B82F6"/><circle cx="110" cy="72" r="4" fill="#10B981"/><circle cx="50" cy="72" r="4" fill="#EF4444"/>`,
    starters: `<rect x="34" y="24" width="34" height="52" rx="6" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><rect x="92" y="24" width="34" height="52" rx="6" fill="#15191F" stroke="#3B82F6" stroke-width="2"/><line x1="68" y1="50" x2="92" y2="50" stroke="#10B981" stroke-width="2.5"/><text x="51" y="54" text-anchor="middle" fill="#F5CB45" font-size="12" font-weight="700">K1</text><text x="109" y="54" text-anchor="middle" fill="#3B82F6" font-size="12" font-weight="700">M</text>`,
    electronics: `<line x1="24" y1="50" x2="54" y2="50" stroke="#A0A7B2" stroke-width="2.5"/><rect x="54" y="38" width="52" height="24" rx="5" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><rect x="64" y="38" width="6" height="24" fill="#EF4444"/><rect x="76" y="38" width="6" height="24" fill="#F5CB45"/><rect x="88" y="38" width="6" height="24" fill="#3B82F6"/><line x1="106" y1="50" x2="136" y2="50" stroke="#A0A7B2" stroke-width="2.5"/>`,
    formulas: `<text x="80" y="56" text-anchor="middle" fill="#F5CB45" font-size="20" font-weight="700" font-family="serif">∑ P = √3·V·I</text>`,

    // Science
    scientific: `<rect x="44" y="16" width="72" height="68" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><rect x="54" y="26" width="52" height="16" rx="4" fill="#222933"/><text x="100" y="38" text-anchor="end" fill="#10B981" font-size="10" font-family="monospace">sin(30)</text><circle cx="60" cy="56" r="4" fill="#3B82F6"/><circle cx="74" cy="56" r="4" fill="#3B82F6"/><circle cx="88" cy="56" r="4" fill="#F5CB45"/><circle cx="100" cy="56" r="4" fill="#F5CB45"/>`,
    bases: `<text x="80" y="42" text-anchor="middle" fill="#3B82F6" font-size="14" font-weight="700" font-family="monospace">0110 1010</text><text x="80" y="64" text-anchor="middle" fill="#F5CB45" font-size="13" font-weight="700" font-family="monospace">0x6A · 106</text>`,
    geometry: `<polygon points="80,20 116,74 44,74" fill="#3B82F6" fill-opacity="0.2" stroke="#3B82F6" stroke-width="2.2"/><circle cx="104" cy="44" r="18" fill="#F5CB45" fill-opacity="0.2" stroke="#F5CB45" stroke-width="2"/>`,
    waves: `<path d="M20 50 Q40 16 60 50 T100 50 T140 50" stroke="#06B6D4" stroke-width="2.8" fill="none"/><line x1="20" y1="50" x2="140" y2="50" stroke="#A0A7B2" stroke-opacity="0.35" stroke-dasharray="3 3"/>`,
    pressure: `<circle cx="80" cy="52" r="28" fill="#15191F" stroke="#3B82F6" stroke-width="2.4"/><line x1="80" y1="52" x2="98" y2="38" stroke="#F5CB45" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="52" r="4" fill="#F5CB45"/>`,

    // World (Studio Cartography & Telemetry — Zero oversized clocks or generic arrows)
    tzconverter: `<rect x="16" y="22" width="54" height="56" rx="6" fill="#1E242E" stroke="#334155"/><text x="43" y="42" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">NYC</text><text x="43" y="61" text-anchor="middle" fill="#F5CB45" font-size="11" font-weight="700" font-family="monospace">10:00</text><path d="M75 50 H85 M81 46 L85 50 L81 54" stroke="#22D3EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="90" y="22" width="54" height="56" rx="6" fill="#1E242E" stroke="#334155"/><text x="117" y="42" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">TYO</text><text x="117" y="61" text-anchor="middle" fill="#22D3EE" font-size="11" font-weight="700" font-family="monospace">23:00</text>`,
    clock: `<rect x="20" y="20" width="120" height="24" rx="5" fill="#1E242E" stroke="#334155"/><text x="30" y="36" fill="#94A3B8" font-size="9" font-family="monospace">SAO</text><text x="130" y="36" text-anchor="end" fill="#F5CB45" font-size="10" font-weight="700" font-family="monospace">09:00</text><rect x="20" y="52" width="120" height="24" rx="5" fill="#1E242E" stroke="#334155"/><text x="30" y="68" fill="#94A3B8" font-size="9" font-family="monospace">TYO</text><text x="130" y="68" text-anchor="end" fill="#22D3EE" font-size="10" font-weight="700" font-family="monospace">21:00</text>`,
    map: `<g stroke="#263140" stroke-width="1"><line x1="20" y1="32" x2="140" y2="32"/><line x1="20" y1="54" x2="140" y2="54"/><line x1="20" y1="76" x2="140" y2="76"/><line x1="56" y1="18" x2="56" y2="86"/><line x1="104" y1="18" x2="104" y2="86"/></g><path d="M36 68 Q80 24 124 44" stroke="#22D3EE" stroke-width="2" stroke-dasharray="3 2" fill="none"/><circle cx="36" cy="68" r="3.5" fill="#F5CB45"/><circle cx="124" cy="44" r="3.5" fill="#22D3EE"/>`,
    airports: `<rect x="22" y="24" width="116" height="52" rx="7" fill="#1E242E" stroke="#334155"/><text x="34" y="47" fill="#F5CB45" font-size="13" font-weight="800" font-family="monospace">GRU</text><text x="80" y="46" text-anchor="middle" fill="#22D3EE" font-size="11">✈</text><text x="126" y="47" text-anchor="end" fill="#F4F5F7" font-size="13" font-weight="800" font-family="monospace">JFK</text><text x="80" y="65" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">IATA · ICAO · UTC</text>`,
    format1224: `<rect x="24" y="22" width="112" height="56" rx="7" fill="#1E242E" stroke="#334155"/><text x="80" y="46" text-anchor="middle" fill="#F5CB45" font-size="15" font-weight="800" font-family="monospace">14:30</text><text x="80" y="65" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="monospace">02:30 PM</text>`,

    // Colors (Studio Swatch Chips — Zero giant bars or cliché 3-circles)
    library: `<rect x="22" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="26" y="22" width="26" height="36" rx="3" fill="#F5CB45"/><text x="39" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">590</text><rect x="63" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="67" y="22" width="26" height="36" rx="3" fill="#38BDF8"/><text x="80" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">HEX</text><rect x="104" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="108" y="22" width="26" height="36" rx="3" fill="#F472B6"/><text x="121" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">OKLCH</text>`,
    harmonies: `<rect x="22" y="22" width="116" height="56" rx="7" fill="#1E242E" stroke="#334155"/><rect x="30" y="30" width="22" height="28" rx="4" fill="#F5CB45"/><rect x="56" y="30" width="22" height="28" rx="4" fill="#38BDF8"/><rect x="82" y="30" width="22" height="28" rx="4" fill="#F472B6"/><rect x="108" y="30" width="22" height="28" rx="4" fill="#34D399"/><text x="80" y="70" text-anchor="middle" fill="#94A3B8" font-size="8" font-family="monospace">TRIAD · AI · LOOK</text>`,
    gradients: `<defs><linearGradient id="tg-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#F5CB45"/><stop offset="50%" stop-color="#F472B6"/><stop offset="100%" stop-color="#38BDF8"/></linearGradient></defs><rect x="22" y="22" width="116" height="36" rx="6" fill="url(#tg-grad)"/><text x="80" y="74" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">linear-gradient(90deg)</text>`,
    extractor: `<rect x="22" y="22" width="68" height="56" rx="6" fill="#1E242E" stroke="#334155"/><path d="M28 70 L46 46 L60 60 L72 48 L84 70 Z" fill="#38BDF8" fill-opacity="0.45"/><rect x="98" y="22" width="40" height="15" rx="3" fill="#F5CB45"/><rect x="98" y="42" width="40" height="15" rx="3" fill="#38BDF8"/><rect x="98" y="62" width="40" height="15" rx="3" fill="#F472B6"/>`,

    // Security
    passwords: `<rect x="34" y="34" width="92" height="34" rx="8" fill="#15191F" stroke="#10B981" stroke-width="2"/><text x="80" y="56" text-anchor="middle" fill="#F5CB45" font-size="14" font-weight="700" font-family="monospace">A9#kL2!x</text>`,
    passphrases: `<rect x="22" y="36" width="116" height="30" rx="8" fill="#15191F" stroke="#3B82F6" stroke-width="2"/><text x="80" y="55" text-anchor="middle" fill="#F4F5F7" font-size="11" font-family="monospace">solar-norte-42</text>`,
    analyzer: `<path d="M40 66 A40 40 0 0 1 120 66" stroke="#2A323F" stroke-width="8" stroke-linecap="round"/><path d="M40 66 A40 40 0 0 1 112 46" stroke="#10B981" stroke-width="8" stroke-linecap="round"/><text x="80" y="68" text-anchor="middle" fill="#F5CB45" font-size="14" font-weight="800" font-family="monospace">92/100</text>`,

    // Digital
    qrcode: `<rect x="52" y="22" width="56" height="56" rx="8" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><rect x="60" y="30" width="14" height="14" rx="2" fill="#F5CB45"/><rect x="86" y="30" width="14" height="14" rx="2" fill="#F5CB45"/><rect x="60" y="56" width="14" height="14" rx="2" fill="#F5CB45"/><rect x="86" y="56" width="14" height="14" rx="2" fill="#3B82F6"/>`,
    json: `<text x="80" y="58" text-anchor="middle" fill="#F5CB45" font-size="24" font-weight="800" font-family="monospace">{ JSON }</text>`,
    diff: `<rect x="26" y="26" width="48" height="48" rx="6" fill="#15191F" stroke="#10B981" stroke-width="2"/><rect x="86" y="26" width="48" height="48" rx="6" fill="#15191F" stroke="#EF4444" stroke-width="2"/><text x="50" y="55" text-anchor="middle" fill="#10B981" font-size="16" font-weight="700">+</text><text x="110" y="55" text-anchor="middle" fill="#EF4444" font-size="16" font-weight="700">−</text>`,

    // Food
    food: `<circle cx="80" cy="50" r="26" fill="#15191F" stroke="#10B981" stroke-width="2.4"/><path d="M80 24 A26 26 0 0 1 104 60 L80 50 Z" fill="#10B981" fill-opacity="0.5"/><path d="M104 60 A26 26 0 0 1 56 60 L80 50 Z" fill="#F5CB45" fill-opacity="0.5"/>`,
    meal: `<rect x="34" y="26" width="92" height="48" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><rect x="46" y="42" width="24" height="8" rx="4" fill="#10B981"/><rect x="74" y="42" width="22" height="8" rx="4" fill="#F5CB45"/><rect x="100" y="42" width="14" height="8" rx="4" fill="#3B82F6"/>`,

    // Everyday & Mobility
    discounts: `<text x="80" y="60" text-anchor="middle" fill="#F5CB45" font-size="28" font-weight="800" font-family="monospace">-30%</text>`,
    culinary: `<rect x="48" y="24" width="64" height="52" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><line x1="60" y1="40" x2="80" y2="40" stroke="#F5CB45" stroke-width="2"/><line x1="60" y1="52" x2="74" y2="52" stroke="#A0A7B2" stroke-width="2"/><line x1="60" y1="64" x2="80" y2="64" stroke="#A0A7B2" stroke-width="2"/>`,
    roulette: `<circle cx="80" cy="50" r="28" fill="#15191F" stroke="#F5CB45" stroke-width="2.4"/><path d="M80 22 A28 28 0 0 1 108 50 L80 50 Z" fill="#F5CB45"/><path d="M108 50 A28 28 0 0 1 80 78 L80 50 Z" fill="#3B82F6"/><path d="M80 78 A28 28 0 0 1 52 50 L80 50 Z" fill="#10B981"/><circle cx="80" cy="50" r="7" fill="#15191F"/>`,
    mobility: `<path d="M40 62 L52 40 H106 L122 54 L126 62 Z" fill="#15191F" stroke="#F5CB45" stroke-width="2.2"/><circle cx="58" cy="66" r="8" fill="#15191F" stroke="#F5CB45" stroke-width="2.4"/><circle cx="106" cy="66" r="8" fill="#15191F" stroke="#F5CB45" stroke-width="2.4"/>`,

    // General, Converters, Text, Productivity, Image
    calc: `<rect x="48" y="18" width="64" height="64" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><text x="80" y="56" text-anchor="middle" fill="#F5CB45" font-size="22" font-weight="800" font-family="monospace">+ − ×</text>`,
    converter: `<path d="M42 42 H118 M108 32 L118 42 L108 52" stroke="#F5CB45" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M118 62 H42 M52 52 L42 62 L52 72" stroke="#3B82F6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    text: `<text x="80" y="60" text-anchor="middle" fill="#F5CB45" font-size="28" font-weight="800" font-family="sans-serif">Aa</text>`,
    calendar: `<rect x="44" y="24" width="72" height="54" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><line x1="44" y1="40" x2="116" y2="40" stroke="#F5CB45" stroke-width="2"/><text x="80" y="66" text-anchor="middle" fill="#F4F5F7" font-size="16" font-weight="700" font-family="monospace">31</text>`,
    image: `<rect x="36" y="22" width="88" height="56" rx="10" fill="#15191F" stroke="#F5CB45" stroke-width="2"/><circle cx="58" cy="40" r="7" fill="#F5CB45"/><path d="M44 70 L70 46 L90 62 L104 50 L118 70 Z" fill="#3B82F6" fill-opacity="0.6"/>`
  };

  const accentMap = {
    ohm: '#F5CB45', power: '#F5CB45', energy: '#10B981', vdrop: '#F5CB45', sizing: '#F5CB45',
    tables: '#3B82F6', motors: '#F5CB45', closures: '#F5CB45', starters: '#3B82F6', electronics: '#F5CB45', formulas: '#F5CB45',
    scientific: '#38BDF8', bases: '#38BDF8', geometry: '#38BDF8', waves: '#06B6D4', pressure: '#38BDF8',
    tzconverter: '#22D3EE', clock: '#22D3EE', map: '#22D3EE', airports: '#22D3EE', format1224: '#22D3EE',
    library: '#F472B6', harmonies: '#F472B6', gradients: '#EC4899', extractor: '#F472B6',
    passwords: '#34D399', passphrases: '#34D399', analyzer: '#34D399',
    qrcode: '#818CF8', json: '#818CF8', diff: '#818CF8',
    food: '#4ADE80', meal: '#4ADE80',
    discounts: '#FB923C', culinary: '#FB923C', roulette: '#FB923C', mobility: '#2DD4BF',
    calc: '#FBBF24', converter: '#60A5FA', text: '#C084FC', calendar: '#F5CB45', image: '#F43F5E'
  };

  const inner = map[key] || map.calc;
  const accent = accentMap[key] || '#F5CB45';
  return SVG_BASE(`${CARD_BG()}${inner}`, '0 0 160 100');
}
