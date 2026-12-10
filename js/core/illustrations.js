// MERIDIAN Local Thematic SVG Illustrations Library
// Zero external dependencies, 100% offline, studio-grade Apple/Linear telemetry & product aesthetic
// Invariants: preserveAspectRatio="xMidYMid meet", matte #14181F/#161B22 surfaces, zero decorative radialGradient

const SVG_BASE = (inner, vb = '0 0 320 180') =>
  `<svg class="meridian-illus-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const CARD_BG = () => `<rect width="160" height="100" fill="#161B22"/>`;

export function getHeroIllustration(categoryId) {
  switch (categoryId) {
    case 'electrical':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g stroke="#263140" stroke-width="1">
          <line x1="24" y1="45" x2="296" y2="45"/><line x1="24" y1="90" x2="296" y2="90"/><line x1="24" y1="135" x2="296" y2="135"/>
        </g>
        <path d="M28 90 H66 L76 68 L88 112 L100 68 L112 112 L122 90 H164" stroke="#F5CB45" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="28" cy="90" r="3.5" fill="#F5CB45"/>
        <circle cx="164" cy="90" r="3.5" fill="#F5CB45"/>
        <rect x="184" y="34" width="108" height="112" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="198" y="54" fill="#94A3B8" font-size="8.5" font-family="monospace">NBR 5410 · 3Φ</text>
        <line x1="196" y1="62" x2="280" y2="62" stroke="#263140" stroke-width="1"/>
        <text x="198" y="84" fill="#F5CB45" font-size="14" font-weight="700" font-family="monospace">380 V</text>
        <text x="198" y="102" fill="#E2E8F0" font-size="10" font-family="monospace">In  16.5 A</text>
        <text x="198" y="118" fill="#4ADE80" font-size="9.5" font-family="monospace">ΔV  1.8% OK</text>
        <text x="198" y="134" fill="#94A3B8" font-size="8.5" font-family="monospace">4.0 mm² · Cu</text>
      `);
    case 'science':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g stroke="#263140" stroke-width="1">
          <line x1="28" y1="62" x2="292" y2="62"/><line x1="28" y1="102" x2="292" y2="102"/>
          <line x1="116" y1="28" x2="116" y2="152"/><line x1="204" y1="28" x2="204" y2="152"/>
        </g>
        <line x1="28" y1="142" x2="292" y2="142" stroke="#334155" stroke-width="1.2"/>
        <line x1="48" y1="26" x2="48" y2="154" stroke="#334155" stroke-width="1.2"/>
        <path d="M48 112 C96 36, 148 148, 204 72 C236 30, 264 96, 290 64" stroke="#38BDF8" stroke-width="2.4" fill="none"/>
        <circle cx="116" cy="74" r="4" fill="#F5CB45"/>
        <circle cx="204" cy="72" r="4" fill="#38BDF8"/>
        <rect x="198" y="24" width="96" height="30" rx="6" fill="#1E242E" stroke="#334155" stroke-width="1"/>
        <text x="246" y="43" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="600" font-family="monospace">f(x) = sin x</text>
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
        <rect x="28" y="28" width="264" height="124" rx="12" fill="#1E242E" stroke="#334155"/>
        <text x="44" y="50" fill="#34D399" font-size="9" font-weight="700" font-family="monospace">CSPRNG · ZERO STORAGE</text>
        <text x="276" y="50" text-anchor="end" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">96 / 100</text>
        <line x1="44" y1="58" x2="276" y2="58" stroke="#263140" stroke-width="1"/>
        <rect x="44" y="68" width="232" height="30" rx="6" fill="#14181F" stroke="#334155"/>
        <text x="58" y="87" fill="#F5CB45" font-size="12" font-weight="700" font-family="monospace">K9#mP2$vL8@qR4!x</text>
        <rect x="44" y="108" width="232" height="8" rx="4" fill="#14181F"/>
        <rect x="44" y="108" width="214" height="8" rx="4" fill="#34D399"/>
        <text x="44" y="134" fill="#94A3B8" font-size="8.5" font-family="monospace">ENTROPY  128 BITS</text>
        <text x="276" y="134" text-anchor="end" fill="#34D399" font-size="8.5" font-family="monospace">LOCAL CRYPTO</text>
      `);
    case 'digital':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="30" width="102" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <rect x="44" y="44" width="70" height="70" rx="6" fill="#14181F" stroke="#475569"/>
        <rect x="51" y="51" width="16" height="16" rx="2" stroke="#818CF8" stroke-width="2"/>
        <rect x="55" y="55" width="8" height="8" fill="#818CF8"/>
        <rect x="91" y="51" width="16" height="16" rx="2" stroke="#818CF8" stroke-width="2"/>
        <rect x="95" y="55" width="8" height="8" fill="#818CF8"/>
        <rect x="51" y="91" width="16" height="16" rx="2" stroke="#818CF8" stroke-width="2"/>
        <rect x="55" y="95" width="8" height="8" fill="#818CF8"/>
        <rect x="74" y="74" width="10" height="10" rx="1.5" fill="#F5CB45"/>
        <rect x="91" y="91" width="8" height="8" rx="1.5" fill="#38BDF8"/>
        <rect x="101" y="99" width="6" height="6" rx="1" fill="#818CF8"/>
        <text x="79" y="134" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">ISO QR · SVG</text>
        <rect x="142" y="30" width="150" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="156" y="50" fill="#818CF8" font-size="9" font-weight="700" font-family="monospace">JSON · MYERS DIFF</text>
        <line x1="154" y1="58" x2="280" y2="58" stroke="#263140"/>
        <rect x="154" y="66" width="126" height="18" rx="3" fill="#EF4444" fill-opacity="0.14"/>
        <text x="160" y="78" fill="#F87171" font-size="9" font-family="monospace">- "mode": "legacy"</text>
        <rect x="154" y="88" width="126" height="18" rx="3" fill="#10B981" fill-opacity="0.16"/>
        <text x="160" y="100" fill="#34D399" font-size="9" font-family="monospace">+ "mode": "studio"</text>
        <text x="156" y="128" fill="#94A3B8" font-size="8.5" font-family="monospace">VALID · 0 ERRORS</text>
      `);
    case 'food':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g transform="translate(96, 90)">
          <circle r="48" stroke="#263140" stroke-width="11"/>
          <circle r="48" stroke="#4ADE80" stroke-width="11" stroke-dasharray="114 302" stroke-dashoffset="0" stroke-linecap="butt" transform="rotate(-90)"/>
          <circle r="48" stroke="#F5CB45" stroke-width="11" stroke-dasharray="122 302" stroke-dashoffset="-118" stroke-linecap="butt" transform="rotate(-90)"/>
          <circle r="48" stroke="#38BDF8" stroke-width="11" stroke-dasharray="56 302" stroke-dashoffset="-244" stroke-linecap="butt" transform="rotate(-90)"/>
          <text y="-3" text-anchor="middle" fill="#F4F5F7" font-size="16" font-weight="700" font-family="monospace">420</text>
          <text y="13" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="monospace">kcal</text>
        </g>
        <rect x="172" y="30" width="120" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="184" y="49" fill="#94A3B8" font-size="8.5" font-weight="700" font-family="monospace">TACO · MACROS</text>
        <line x1="184" y1="57" x2="280" y2="57" stroke="#263140"/>
        <circle cx="188" cy="73" r="3.5" fill="#4ADE80"/>
        <text x="197" y="76" fill="#E2E8F0" font-size="9" font-family="monospace">PROT</text>
        <text x="280" y="76" text-anchor="end" fill="#4ADE80" font-size="9" font-weight="700" font-family="monospace">34g</text>
        <rect x="184" y="81" width="96" height="4" rx="2" fill="#14181F"/>
        <rect x="184" y="81" width="62" height="4" rx="2" fill="#4ADE80"/>
        <circle cx="188" cy="100" r="3.5" fill="#F5CB45"/>
        <text x="197" y="103" fill="#E2E8F0" font-size="9" font-family="monospace">CARB</text>
        <text x="280" y="103" text-anchor="end" fill="#F5CB45" font-size="9" font-weight="700" font-family="monospace">48g</text>
        <rect x="184" y="108" width="96" height="4" rx="2" fill="#14181F"/>
        <rect x="184" y="108" width="74" height="4" rx="2" fill="#F5CB45"/>
        <circle cx="188" cy="127" r="3.5" fill="#38BDF8"/>
        <text x="197" y="130" fill="#E2E8F0" font-size="9" font-family="monospace">GORD</text>
        <text x="280" y="130" text-anchor="end" fill="#38BDF8" font-size="9" font-weight="700" font-family="monospace">12g</text>
        <rect x="184" y="135" width="96" height="4" rx="2" fill="#14181F"/>
        <rect x="184" y="135" width="34" height="4" rx="2" fill="#38BDF8"/>
      `);
    case 'everyday':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="30" width="126" height="54" rx="9" fill="#1E242E" stroke="#334155"/>
        <text x="40" y="49" fill="#94A3B8" font-size="8" font-family="monospace">OFFER DELTA</text>
        <text x="40" y="71" fill="#FB923C" font-size="15" font-weight="700" font-family="monospace">-25% OFF</text>
        <rect x="28" y="94" width="126" height="56" rx="9" fill="#1E242E" stroke="#334155"/>
        <text x="40" y="113" fill="#94A3B8" font-size="8" font-family="monospace">CULINARY SCALE</text>
        <text x="40" y="135" fill="#F4F5F7" font-size="12" font-weight="700" font-family="monospace">180°C · 240g</text>
        <rect x="166" y="30" width="126" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <circle cx="229" cy="84" r="34" fill="#14181F" stroke="#334155" stroke-width="1.5"/>
        <circle cx="229" cy="84" r="28" stroke="#FB923C" stroke-width="6" stroke-dasharray="42 134" transform="rotate(-90 229 84)"/>
        <circle cx="229" cy="84" r="28" stroke="#38BDF8" stroke-width="6" stroke-dasharray="42 134" stroke-dashoffset="-46" transform="rotate(-90 229 84)"/>
        <circle cx="229" cy="84" r="28" stroke="#4ADE80" stroke-width="6" stroke-dasharray="42 134" stroke-dashoffset="-92" transform="rotate(-90 229 84)"/>
        <circle cx="229" cy="84" r="28" stroke="#F5CB45" stroke-width="6" stroke-dasharray="38 134" stroke-dashoffset="-138" transform="rotate(-90 229 84)"/>
        <circle cx="229" cy="84" r="5" fill="#F4F5F7"/>
        <polygon points="229,44 224,53 234,53" fill="#FB923C"/>
        <text x="229" y="136" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">CSPRNG DRAW</text>
      `);
    case 'mobility':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <g stroke="#263140" stroke-width="1">
          <line x1="28" y1="44" x2="292" y2="44"/><line x1="28" y1="78" x2="292" y2="78"/><line x1="28" y1="112" x2="292" y2="112"/>
        </g>
        <path d="M32 108 C74 102, 112 72, 160 64 C206 56, 248 48, 286 42" stroke="#2DD4BF" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <path d="M32 114 C86 108, 134 96, 184 90 C226 85, 258 82, 286 78" stroke="#F5CB45" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
        <circle cx="160" cy="64" r="4" fill="#2DD4BF"/>
        <circle cx="286" cy="42" r="4" fill="#2DD4BF"/>
        <circle cx="184" cy="90" r="3.5" fill="#F5CB45"/>
        <rect x="28" y="122" width="84" height="34" rx="6" fill="#1E242E" stroke="#334155"/>
        <text x="38" y="136" fill="#94A3B8" font-size="7.5" font-family="monospace">EV EFF</text>
        <text x="38" y="149" fill="#2DD4BF" font-size="9.5" font-weight="700" font-family="monospace">14.8 kWh</text>
        <rect x="118" y="122" width="84" height="34" rx="6" fill="#1E242E" stroke="#334155"/>
        <text x="128" y="136" fill="#94A3B8" font-size="7.5" font-family="monospace">FLEX AVG</text>
        <text x="128" y="149" fill="#F5CB45" font-size="9.5" font-weight="700" font-family="monospace">12.4 km/L</text>
        <rect x="208" y="122" width="84" height="34" rx="6" fill="#1E242E" stroke="#334155"/>
        <text x="218" y="136" fill="#94A3B8" font-size="7.5" font-family="monospace">RANGE</text>
        <text x="218" y="149" fill="#F4F5F7" font-size="9.5" font-weight="700" font-family="monospace">420 km</text>
      `);
    case 'general':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="30" y="28" width="136" height="124" rx="10" fill="#1E242E" stroke="#334155"/>
        <rect x="42" y="40" width="112" height="32" rx="6" fill="#14181F" stroke="#263140"/>
        <text x="146" y="53" text-anchor="end" fill="#94A3B8" font-size="7.5" font-family="monospace">15% × 8,323</text>
        <text x="146" y="66" text-anchor="end" fill="#FBBF24" font-size="11.5" font-weight="700" font-family="monospace">1,248.50</text>
        <rect x="42" y="82" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="71" y="82" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="100" y="82" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="129" y="82" width="25" height="16" rx="4" fill="#FBBF24"/>
        <rect x="42" y="104" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="71" y="104" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="100" y="104" width="24" height="16" rx="4" fill="#263140"/>
        <rect x="129" y="104" width="25" height="16" rx="4" fill="#38BDF8"/>
        <rect x="42" y="126" width="53" height="14" rx="4" fill="#263140"/>
        <rect x="100" y="126" width="54" height="14" rx="4" fill="#4ADE80" fill-opacity="0.35"/>
        <rect x="178" y="28" width="112" height="124" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="190" y="48" fill="#94A3B8" font-size="8" font-family="monospace">COMPOUND</text>
        <path d="M190 124 Q226 118 276 62" stroke="#FBBF24" stroke-width="2.4" fill="none"/>
        <circle cx="276" cy="62" r="3.5" fill="#FBBF24"/>
        <text x="190" y="140" fill="#4ADE80" font-size="9" font-weight="700" font-family="monospace">+148.2% · 10Y</text>
      `);
    case 'converters':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="34" width="114" height="72" rx="9" fill="#1E242E" stroke="#334155"/>
        <text x="42" y="56" fill="#94A3B8" font-size="8.5" font-family="monospace">SI · METRIC</text>
        <text x="42" y="84" fill="#F4F5F7" font-size="16" font-weight="700" font-family="monospace">1.00 km</text>
        <path d="M149 62 H171 M165 56 L171 62 L165 68" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M171 78 H149 M155 72 L149 78 L155 84" stroke="#F5CB45" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="178" y="34" width="114" height="72" rx="9" fill="#1E242E" stroke="#334155"/>
        <text x="192" y="56" fill="#94A3B8" font-size="8.5" font-family="monospace">IMPERIAL</text>
        <text x="192" y="84" fill="#60A5FA" font-size="16" font-weight="700" font-family="monospace">0.62 mi</text>
        <line x1="28" y1="136" x2="292" y2="136" stroke="#334155" stroke-width="1.5"/>
        <g stroke="#60A5FA" stroke-width="1.2">
          <line x1="40" y1="126" x2="40" y2="146"/><line x1="80" y1="130" x2="80" y2="142"/>
          <line x1="120" y1="126" x2="120" y2="146"/><line x1="160" y1="130" x2="160" y2="142"/>
          <line x1="200" y1="126" x2="200" y2="146"/><line x1="240" y1="130" x2="240" y2="142"/>
          <line x1="280" y1="126" x2="280" y2="146"/>
        </g>
      `);
    case 'text':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="28" width="264" height="124" rx="12" fill="#1E242E" stroke="#334155"/>
        <rect x="44" y="44" width="64" height="62" rx="8" fill="#14181F" stroke="#C084FC" stroke-width="1.5"/>
        <text x="76" y="85" text-anchor="middle" fill="#C084FC" font-size="26" font-weight="700" font-family="sans-serif">Aa</text>
        <line x1="124" y1="54" x2="270" y2="54" stroke="#E2E8F0" stroke-opacity="0.8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="124" y1="70" x2="246" y2="70" stroke="#94A3B8" stroke-opacity="0.65" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="124" y1="86" x2="260" y2="86" stroke="#94A3B8" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="124" y1="102" x2="212" y2="102" stroke="#C084FC" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="44" y1="120" x2="276" y2="120" stroke="#263140"/>
        <text x="44" y="138" fill="#94A3B8" font-size="8.5" font-family="monospace">142 WORDS · 890 CHARS</text>
        <text x="276" y="138" text-anchor="end" fill="#C084FC" font-size="8.5" font-weight="700" font-family="monospace">UTF-8</text>
      `);
    case 'productivity':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="30" width="166" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="42" y="50" fill="#94A3B8" font-size="8.5" font-family="monospace">CHRONOGRAPH · LAP 03</text>
        <line x1="42" y1="58" x2="180" y2="58" stroke="#263140"/>
        <text x="111" y="96" text-anchor="middle" fill="#F5CB45" font-size="22" font-weight="700" font-family="monospace">14:28.4</text>
        <rect x="42" y="114" width="138" height="6" rx="3" fill="#14181F"/>
        <rect x="42" y="114" width="96" height="6" rx="3" fill="#F5CB45"/>
        <text x="42" y="136" fill="#94A3B8" font-size="8" font-family="monospace">SPLIT  +00:04.1</text>
        <rect x="206" y="30" width="86" height="120" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="249" y="50" text-anchor="middle" fill="#94A3B8" font-size="8" font-family="monospace">DEADLINE</text>
        <text x="249" y="88" text-anchor="middle" fill="#F4F5F7" font-size="22" font-weight="700" font-family="monospace">D-14</text>
        <text x="249" y="112" text-anchor="middle" fill="#38BDF8" font-size="9.5" font-family="monospace">336h 00m</text>
        <text x="249" y="136" text-anchor="middle" fill="#4ADE80" font-size="8" font-family="monospace">ON TRACK</text>
      `);
    case 'image':
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <rect x="28" y="28" width="166" height="124" rx="10" fill="#1E242E" stroke="#334155"/>
        <g stroke="#F43F5E" stroke-width="2" stroke-linecap="round">
          <path d="M44 54 V42 H56"/><path d="M178 54 V42 H166"/>
          <path d="M44 126 V138 H56"/><path d="M178 126 V138 H166"/>
        </g>
        <rect x="58" y="56" width="106" height="68" rx="4" fill="#14181F" stroke="#263140"/>
        <line x1="93" y1="56" x2="93" y2="124" stroke="#263140"/>
        <line x1="129" y1="56" x2="129" y2="124" stroke="#263140"/>
        <line x1="58" y1="79" x2="164" y2="79" stroke="#263140"/>
        <line x1="58" y1="101" x2="164" y2="101" stroke="#263140"/>
        <text x="111" y="94" text-anchor="middle" fill="#E2E8F0" font-size="10" font-weight="700" font-family="monospace">1920 × 1080</text>
        <rect x="206" y="28" width="86" height="124" rx="10" fill="#1E242E" stroke="#334155"/>
        <text x="218" y="48" fill="#94A3B8" font-size="8" font-family="monospace">EXPORT</text>
        <rect x="218" y="58" width="62" height="20" rx="4" fill="#14181F" stroke="#F43F5E"/>
        <text x="249" y="71" text-anchor="middle" fill="#F43F5E" font-size="8.5" font-weight="700" font-family="monospace">WEBP 85%</text>
        <rect x="218" y="86" width="62" height="20" rx="4" fill="#14181F" stroke="#334155"/>
        <text x="249" y="99" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-family="monospace">PNG · JPG</text>
        <rect x="218" y="114" width="62" height="20" rx="4" fill="#14181F" stroke="#334155"/>
        <text x="249" y="127" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-family="monospace">PDF 1.4</text>
      `);
    default:
      return SVG_BASE(`
        <rect width="320" height="180" fill="#14181F"/>
        <circle cx="160" cy="90" r="48" stroke="#F5CB45" stroke-width="2.2"/>
        <circle cx="160" cy="90" r="8" fill="#F5CB45"/>
      `);
  }
}

export function getToolIllustration(key) {
  const map = {
    // ======================== ELECTRICAL (11) ========================
    ohm: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="80" y="33" text-anchor="middle" fill="#F5CB45" font-size="10.5" font-weight="700" font-family="monospace">V = I · R</text><path d="M26 56 H48 L55 44 L65 68 L75 44 L85 68 L95 44 L102 56 H134" stroke="#F5CB45" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="56" r="2.5" fill="#F5CB45"/><circle cx="134" cy="56" r="2.5" fill="#F5CB45"/><text x="80" y="77" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">220V · 10A · 22Ω</text>`,
    power: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">POWER TRIANGLE · 3Φ</text><polygon points="32,72 104,72 104,38" fill="#F5CB45" fill-opacity="0.14" stroke="#F5CB45" stroke-width="1.8" stroke-linejoin="round"/><text x="68" y="80" text-anchor="middle" fill="#E2E8F0" font-size="7.5" font-family="monospace">P (W)</text><text x="122" y="54" text-anchor="middle" fill="#38BDF8" font-size="8" font-weight="700" font-family="monospace">Q</text><text x="122" y="68" text-anchor="middle" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">0.92</text>`,
    energy: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="32" fill="#94A3B8" font-size="7.5" font-family="monospace">ENERGY METER</text><text x="134" y="32" text-anchor="end" fill="#4ADE80" font-size="9.5" font-weight="700" font-family="monospace">180 kWh</text><line x1="26" y1="39" x2="134" y2="39" stroke="#263140"/><rect x="30" y="60" width="12" height="16" rx="2" fill="#334155"/><rect x="48" y="52" width="12" height="24" rx="2" fill="#334155"/><rect x="66" y="56" width="12" height="20" rx="2" fill="#4ADE80" fill-opacity="0.65"/><rect x="84" y="46" width="12" height="30" rx="2" fill="#4ADE80"/><rect x="102" y="50" width="12" height="26" rx="2" fill="#F5CB45"/><rect x="120" y="58" width="12" height="18" rx="2" fill="#334155"/>`,
    vdrop: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">220V → 214V</text><text x="134" y="31" text-anchor="end" fill="#4ADE80" font-size="8" font-weight="700" font-family="monospace">ΔV 2.7%</text><line x1="26" y1="68" x2="134" y2="68" stroke="#EF4444" stroke-opacity="0.45" stroke-dasharray="3 2"/><path d="M28 44 L132 60" stroke="#F5CB45" stroke-width="2.4" stroke-linecap="round"/><circle cx="28" cy="44" r="3.5" fill="#4ADE80"/><circle cx="132" cy="60" r="3.5" fill="#F5CB45"/><text x="134" y="78" text-anchor="end" fill="#94A3B8" font-size="7" font-family="monospace">LIMIT 4.0%</text>`,
    sizing: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><circle cx="48" cy="50" r="20" fill="#14181F" stroke="#F5CB45" stroke-width="2.4"/><circle cx="48" cy="50" r="10" fill="#F5CB45" fill-opacity="0.28" stroke="#F5CB45" stroke-width="1"/><text x="80" y="39" fill="#F4F5F7" font-size="11" font-weight="700" font-family="monospace">4.0 mm²</text><text x="80" y="54" fill="#F5CB45" font-size="8.5" font-family="monospace">NBR 5410</text><text x="80" y="68" fill="#4ADE80" font-size="8" font-family="monospace">Iz 32A · B1</text>`,
    tables: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="16" y="16" width="128" height="18" rx="6" fill="#263140"/><text x="26" y="28" fill="#60A5FA" font-size="7.5" font-weight="700" font-family="monospace">mm²</text><text x="72" y="28" fill="#60A5FA" font-size="7.5" font-weight="700" font-family="monospace">B1</text><text x="112" y="28" fill="#60A5FA" font-size="7.5" font-weight="700" font-family="monospace">C</text><line x1="22" y1="50" x2="138" y2="50" stroke="#263140"/><line x1="22" y1="66" x2="138" y2="66" stroke="#263140"/><text x="26" y="46" fill="#E2E8F0" font-size="8" font-family="monospace">2.5</text><text x="72" y="46" fill="#F5CB45" font-size="8" font-family="monospace">24A</text><text x="112" y="46" fill="#94A3B8" font-size="8" font-family="monospace">27A</text><text x="26" y="62" fill="#E2E8F0" font-size="8" font-family="monospace">4.0</text><text x="72" y="62" fill="#F5CB45" font-size="8" font-family="monospace">32A</text><text x="112" y="62" fill="#94A3B8" font-size="8" font-family="monospace">36A</text><text x="26" y="77" fill="#E2E8F0" font-size="8" font-family="monospace">6.0</text><text x="72" y="77" fill="#F5CB45" font-size="8" font-family="monospace">41A</text><text x="112" y="77" fill="#94A3B8" font-size="8" font-family="monospace">46A</text>`,
    motors: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><circle cx="46" cy="50" r="19" fill="#14181F" stroke="#F5CB45" stroke-width="2"/><text x="46" y="54" text-anchor="middle" fill="#F5CB45" font-size="11.5" font-weight="800" font-family="monospace">M3~</text><text x="76" y="38" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">5.0 CV</text><text x="76" y="53" fill="#38BDF8" font-size="8.5" font-family="monospace">1740 RPM</text><text x="76" y="68" fill="#94A3B8" font-size="8" font-family="monospace">60Hz · 4P</text>`,
    closures: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">TERMINALS · Y / Δ</text><line x1="40" y1="44" x2="40" y2="66" stroke="#F5CB45" stroke-width="2"/><line x1="80" y1="44" x2="80" y2="66" stroke="#38BDF8" stroke-width="2"/><line x1="120" y1="44" x2="120" y2="66" stroke="#4ADE80" stroke-width="2"/><circle cx="40" cy="44" r="4" fill="#14181F" stroke="#F5CB45" stroke-width="1.8"/><circle cx="80" cy="44" r="4" fill="#14181F" stroke="#38BDF8" stroke-width="1.8"/><circle cx="120" cy="44" r="4" fill="#14181F" stroke="#4ADE80" stroke-width="1.8"/><circle cx="40" cy="66" r="4" fill="#14181F" stroke="#F5CB45" stroke-width="1.8"/><circle cx="80" cy="66" r="4" fill="#14181F" stroke="#38BDF8" stroke-width="1.8"/><circle cx="120" cy="66" r="4" fill="#14181F" stroke="#4ADE80" stroke-width="1.8"/><text x="40" y="79" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">U1-W2</text><text x="80" y="79" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">V1-U2</text><text x="120" y="79" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">W1-V2</text>`,
    starters: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="30" fill="#94A3B8" font-size="7.5" font-family="monospace">DOL · Y-Δ · VFD</text><rect x="26" y="40" width="28" height="28" rx="5" fill="#14181F" stroke="#F5CB45" stroke-width="1.6"/><text x="40" y="58" text-anchor="middle" fill="#F5CB45" font-size="9.5" font-weight="700" font-family="monospace">K1</text><line x1="54" y1="54" x2="66" y2="54" stroke="#4ADE80" stroke-width="2"/><rect x="66" y="40" width="28" height="28" rx="5" fill="#14181F" stroke="#38BDF8" stroke-width="1.6"/><text x="80" y="58" text-anchor="middle" fill="#38BDF8" font-size="9" font-weight="700" font-family="monospace">FT1</text><line x1="94" y1="54" x2="106" y2="54" stroke="#4ADE80" stroke-width="2"/><circle cx="120" cy="54" r="14" fill="#14181F" stroke="#F5CB45" stroke-width="1.6"/><text x="120" y="58" text-anchor="middle" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">M3</text>`,
    electronics: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">R · C · DIVIDER</text><line x1="26" y1="54" x2="46" y2="54" stroke="#94A3B8" stroke-width="2"/><rect x="46" y="44" width="32" height="20" rx="4" fill="#14181F" stroke="#F5CB45" stroke-width="1.8"/><text x="62" y="57" text-anchor="middle" fill="#F5CB45" font-size="8.5" font-weight="700" font-family="monospace">R1</text><line x1="78" y1="54" x2="96" y2="54" stroke="#94A3B8" stroke-width="2"/><line x1="96" y1="43" x2="96" y2="65" stroke="#38BDF8" stroke-width="2.4"/><line x1="104" y1="43" x2="104" y2="65" stroke="#38BDF8" stroke-width="2.4"/><line x1="104" y1="54" x2="134" y2="54" stroke="#94A3B8" stroke-width="2"/><text x="80" y="78" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">Vout = Vin · R2/(R1+R2)</text>`,
    formulas: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">CIRCUIT EQUATIONS</text><line x1="26" y1="37" x2="134" y2="37" stroke="#263140"/><text x="26" y="53" fill="#F5CB45" font-size="9.5" font-weight="700" font-family="monospace">P = √3·V·I·cosφ</text><text x="26" y="68" fill="#E2E8F0" font-size="8.5" font-family="monospace">S² = P² + Q²</text><text x="134" y="68" text-anchor="end" fill="#38BDF8" font-size="8.5" font-family="monospace">V=R·I</text>`,

    // ======================== SCIENCE (7) ========================
    scientific: `<rect x="20" y="14" width="120" height="72" rx="7" fill="#1E242E" stroke="#334155"/><rect x="28" y="22" width="104" height="22" rx="4" fill="#14181F" stroke="#263140"/><text x="34" y="35" fill="#38BDF8" font-size="7" font-family="monospace">DEG</text><text x="126" y="36" text-anchor="end" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">sin(30)=0.5</text><rect x="28" y="50" width="22" height="12" rx="3" fill="#263140"/><rect x="55" y="50" width="22" height="12" rx="3" fill="#263140"/><rect x="82" y="50" width="22" height="12" rx="3" fill="#263140"/><rect x="109" y="50" width="23" height="12" rx="3" fill="#38BDF8"/><rect x="28" y="67" width="22" height="12" rx="3" fill="#263140"/><rect x="55" y="67" width="22" height="12" rx="3" fill="#263140"/><rect x="82" y="67" width="22" height="12" rx="3" fill="#263140"/><rect x="109" y="67" width="23" height="12" rx="3" fill="#F5CB45"/>`,
    bases: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="34" fill="#94A3B8" font-size="7.5" font-family="monospace">BIN</text><text x="134" y="34" text-anchor="end" fill="#38BDF8" font-size="9" font-weight="700" font-family="monospace">0110 1010</text><line x1="26" y1="42" x2="134" y2="42" stroke="#263140"/><text x="26" y="56" fill="#94A3B8" font-size="7.5" font-family="monospace">HEX</text><text x="134" y="56" text-anchor="end" fill="#F5CB45" font-size="9.5" font-weight="700" font-family="monospace">0x6A</text><line x1="26" y1="63" x2="134" y2="63" stroke="#263140"/><text x="26" y="76" fill="#94A3B8" font-size="7.5" font-family="monospace">DEC</text><text x="134" y="76" text-anchor="end" fill="#E2E8F0" font-size="9.5" font-weight="700" font-family="monospace">106</text>`,
    geometry: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><polygon points="54,28 82,70 26,70" fill="#38BDF8" fill-opacity="0.16" stroke="#38BDF8" stroke-width="1.8" stroke-linejoin="round"/><circle cx="110" cy="50" r="19" fill="#F5CB45" fill-opacity="0.14" stroke="#F5CB45" stroke-width="1.8"/><ellipse cx="110" cy="50" rx="19" ry="7" stroke="#F5CB45" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="2 2"/><text x="54" y="80" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">2D AREA</text><text x="110" y="80" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">3D VOL</text>`,
    resistor: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="80" y="31" text-anchor="middle" fill="#38BDF8" font-size="8.5" font-weight="700" font-family="monospace">1.0 kΩ  ±5%</text><line x1="24" y1="53" x2="46" y2="53" stroke="#94A3B8" stroke-width="2"/><rect x="46" y="42" width="68" height="22" rx="5" fill="#14181F" stroke="#475569" stroke-width="1.5"/><rect x="56" y="42" width="6" height="22" fill="#B45309"/><rect x="68" y="42" width="6" height="22" fill="#334155"/><rect x="80" y="42" width="6" height="22" fill="#EF4444"/><rect x="98" y="42" width="6" height="22" fill="#F5CB45"/><line x1="114" y1="53" x2="136" y2="53" stroke="#94A3B8" stroke-width="2"/><text x="80" y="77" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">4-BAND · 5-BAND</text>`,
    waves: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><line x1="24" y1="52" x2="136" y2="52" stroke="#263140" stroke-dasharray="3 2"/><path d="M24 52 Q42 26 60 52 T96 52 T132 52" stroke="#38BDF8" stroke-width="2.2" fill="none"/><line x1="42" y1="28" x2="114" y2="28" stroke="#F5CB45" stroke-width="1"/><text x="78" y="25" text-anchor="middle" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">λ = v / f</text><text x="80" y="77" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">100 MHz · 3.0 m</text>`,
    pressure: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><path d="M36 62 A24 24 0 0 1 84 62" stroke="#263140" stroke-width="5" stroke-linecap="round"/><path d="M36 62 A24 24 0 0 1 74 42" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="62" x2="72" y2="48" stroke="#F5CB45" stroke-width="2.2" stroke-linecap="round"/><circle cx="60" cy="62" r="3" fill="#F5CB45"/><text x="92" y="42" fill="#F4F5F7" font-size="9.5" font-weight="700" font-family="monospace">1.01</text><text x="92" y="54" fill="#38BDF8" font-size="8" font-family="monospace">bar</text><text x="92" y="68" fill="#94A3B8" font-size="7.5" font-family="monospace">14.7 psi</text>`,
    scienergy: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="32" fill="#94A3B8" font-size="7.5" font-family="monospace">ENERGY SI</text><line x1="26" y1="38" x2="134" y2="38" stroke="#263140"/><text x="26" y="54" fill="#38BDF8" font-size="9.5" font-weight="700" font-family="monospace">1.0 kWh</text><text x="134" y="54" text-anchor="end" fill="#F5CB45" font-size="9" font-weight="700" font-family="monospace">3.6 MJ</text><text x="26" y="72" fill="#94A3B8" font-size="8" font-family="monospace">860 kcal · 3412 BTU</text>`,

    // ======================== WORLD (5) — Studio Cartography & Telemetry ========================
    tzconverter: `<rect x="16" y="22" width="54" height="56" rx="6" fill="#1E242E" stroke="#334155"/><text x="43" y="42" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">NYC</text><text x="43" y="61" text-anchor="middle" fill="#F5CB45" font-size="11" font-weight="700" font-family="monospace">10:00</text><path d="M75 50 H85 M81 46 L85 50 L81 54" stroke="#22D3EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="90" y="22" width="54" height="56" rx="6" fill="#1E242E" stroke="#334155"/><text x="117" y="42" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">TYO</text><text x="117" y="61" text-anchor="middle" fill="#22D3EE" font-size="11" font-weight="700" font-family="monospace">23:00</text>`,
    clock: `<rect x="20" y="20" width="120" height="24" rx="5" fill="#1E242E" stroke="#334155"/><text x="30" y="36" fill="#94A3B8" font-size="9" font-family="monospace">SAO</text><text x="130" y="36" text-anchor="end" fill="#F5CB45" font-size="10" font-weight="700" font-family="monospace">09:00</text><rect x="20" y="52" width="120" height="24" rx="5" fill="#1E242E" stroke="#334155"/><text x="30" y="68" fill="#94A3B8" font-size="9" font-family="monospace">TYO</text><text x="130" y="68" text-anchor="end" fill="#22D3EE" font-size="10" font-weight="700" font-family="monospace">21:00</text>`,
    map: `<g stroke="#263140" stroke-width="1"><line x1="20" y1="32" x2="140" y2="32"/><line x1="20" y1="54" x2="140" y2="54"/><line x1="20" y1="76" x2="140" y2="76"/><line x1="56" y1="18" x2="56" y2="86"/><line x1="104" y1="18" x2="104" y2="86"/></g><path d="M36 68 Q80 24 124 44" stroke="#22D3EE" stroke-width="2" stroke-dasharray="3 2" fill="none"/><circle cx="36" cy="68" r="3.5" fill="#F5CB45"/><circle cx="124" cy="44" r="3.5" fill="#22D3EE"/>`,
    airports: `<rect x="22" y="24" width="116" height="52" rx="7" fill="#1E242E" stroke="#334155"/><text x="34" y="47" fill="#F5CB45" font-size="13" font-weight="800" font-family="monospace">GRU</text><text x="80" y="46" text-anchor="middle" fill="#22D3EE" font-size="11">✈</text><text x="126" y="47" text-anchor="end" fill="#F4F5F7" font-size="13" font-weight="800" font-family="monospace">JFK</text><text x="80" y="65" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">IATA · ICAO · UTC</text>`,
    format1224: `<rect x="24" y="22" width="112" height="56" rx="7" fill="#1E242E" stroke="#334155"/><text x="80" y="46" text-anchor="middle" fill="#F5CB45" font-size="15" font-weight="800" font-family="monospace">14:30</text><text x="80" y="65" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="monospace">02:30 PM</text>`,

    // ======================== COLORS (4) — Studio Swatch Chips ========================
    library: `<rect x="22" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="26" y="22" width="26" height="36" rx="3" fill="#F5CB45"/><text x="39" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">590</text><rect x="63" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="67" y="22" width="26" height="36" rx="3" fill="#38BDF8"/><text x="80" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">HEX</text><rect x="104" y="18" width="34" height="64" rx="5" fill="#1E242E" stroke="#334155"/><rect x="108" y="22" width="26" height="36" rx="3" fill="#F472B6"/><text x="121" y="72" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">OKLCH</text>`,
    harmonies: `<rect x="22" y="22" width="116" height="56" rx="7" fill="#1E242E" stroke="#334155"/><rect x="30" y="30" width="22" height="28" rx="4" fill="#F5CB45"/><rect x="56" y="30" width="22" height="28" rx="4" fill="#38BDF8"/><rect x="82" y="30" width="22" height="28" rx="4" fill="#F472B6"/><rect x="108" y="30" width="22" height="28" rx="4" fill="#34D399"/><text x="80" y="70" text-anchor="middle" fill="#94A3B8" font-size="8" font-family="monospace">TRIAD · AI · LOOK</text>`,
    gradients: `<defs><linearGradient id="tg-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#F5CB45"/><stop offset="50%" stop-color="#F472B6"/><stop offset="100%" stop-color="#38BDF8"/></linearGradient></defs><rect x="22" y="22" width="116" height="36" rx="6" fill="url(#tg-grad)"/><text x="80" y="74" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="monospace">linear-gradient(90deg)</text>`,
    extractor: `<rect x="18" y="20" width="72" height="60" rx="6" fill="#1E242E" stroke="#334155"/><rect x="24" y="26" width="60" height="36" rx="3" fill="#14181F"/><rect x="28" y="30" width="24" height="28" rx="2" fill="#38BDF8" fill-opacity="0.55"/><rect x="56" y="30" width="24" height="12" rx="2" fill="#F5CB45" fill-opacity="0.7"/><rect x="56" y="46" width="24" height="12" rx="2" fill="#F472B6" fill-opacity="0.7"/><text x="54" y="73" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">SAMPLE</text><rect x="98" y="20" width="44" height="16" rx="4" fill="#F5CB45"/><rect x="98" y="42" width="44" height="16" rx="4" fill="#38BDF8"/><rect x="98" y="64" width="44" height="16" rx="4" fill="#F472B6"/>`,

    // ======================== SECURITY (3) ========================
    passwords: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#34D399" font-size="7.5" font-weight="700" font-family="monospace">CSPRNG · 128b</text><rect x="24" y="38" width="112" height="24" rx="5" fill="#14181F" stroke="#34D399" stroke-width="1.4"/><text x="80" y="54" text-anchor="middle" fill="#F5CB45" font-size="11.5" font-weight="700" font-family="monospace">A9#kL2!x9Q</text><text x="80" y="76" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">A-Z · 0-9 · SYMBOLS</text>`,
    passphrases: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">PASSPHRASE</text><rect x="24" y="39" width="36" height="20" rx="4" fill="#14181F" stroke="#34D399"/><text x="42" y="52" text-anchor="middle" fill="#E2E8F0" font-size="8" font-family="monospace">solar</text><rect x="64" y="39" width="36" height="20" rx="4" fill="#14181F" stroke="#38BDF8"/><text x="82" y="52" text-anchor="middle" fill="#E2E8F0" font-size="8" font-family="monospace">norte</text><rect x="104" y="39" width="32" height="20" rx="4" fill="#14181F" stroke="#F5CB45"/><text x="120" y="52" text-anchor="middle" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">42</text><text x="80" y="75" text-anchor="middle" fill="#34D399" font-size="7.5" font-family="monospace">LOCAL WORDLIST</text>`,
    analyzer: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><path d="M44 62 A36 36 0 0 1 116 62" stroke="#263140" stroke-width="6" stroke-linecap="round"/><path d="M44 62 A36 36 0 0 1 108 42" stroke="#34D399" stroke-width="6" stroke-linecap="round"/><text x="80" y="61" text-anchor="middle" fill="#F5CB45" font-size="13" font-weight="800" font-family="monospace">92/100</text><text x="80" y="76" text-anchor="middle" fill="#34D399" font-size="7.5" font-family="monospace">STRONG · 96 BITS</text>`,

    // ======================== DIGITAL (3) ========================
    qrcode: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="26" y="24" width="52" height="52" rx="5" fill="#14181F" stroke="#475569"/><rect x="32" y="30" width="12" height="12" rx="1.5" stroke="#818CF8" stroke-width="1.8"/><rect x="35" y="33" width="6" height="6" fill="#818CF8"/><rect x="60" y="30" width="12" height="12" rx="1.5" stroke="#818CF8" stroke-width="1.8"/><rect x="63" y="33" width="6" height="6" fill="#818CF8"/><rect x="32" y="58" width="12" height="12" rx="1.5" stroke="#818CF8" stroke-width="1.8"/><rect x="35" y="61" width="6" height="6" fill="#818CF8"/><rect x="49" y="47" width="7" height="7" rx="1" fill="#F5CB45"/><rect x="60" y="58" width="6" height="6" rx="1" fill="#38BDF8"/><rect x="67" y="64" width="5" height="5" rx="1" fill="#818CF8"/><text x="88" y="40" fill="#F4F5F7" font-size="9.5" font-weight="700" font-family="monospace">QR ISO</text><text x="88" y="54" fill="#818CF8" font-size="8" font-family="monospace">URL · Wi-Fi</text><text x="88" y="68" fill="#94A3B8" font-size="7.5" font-family="monospace">PNG · SVG</text>`,
    json: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#818CF8" font-size="7.5" font-weight="700" font-family="monospace">JSON VALIDATOR</text><line x1="26" y1="37" x2="134" y2="37" stroke="#263140"/><text x="26" y="52" fill="#F5CB45" font-size="9" font-family="monospace">{ "ok": true,</text><text x="34" y="65" fill="#38BDF8" font-size="9" font-family="monospace">"v": "6.0" }</text><text x="134" y="77" text-anchor="end" fill="#4ADE80" font-size="7.5" font-weight="700" font-family="monospace">VALID ✓</text>`,
    diff: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="30" fill="#818CF8" font-size="7.5" font-weight="700" font-family="monospace">MYERS DIFF</text><rect x="24" y="37" width="112" height="16" rx="3" fill="#EF4444" fill-opacity="0.16"/><text x="30" y="48" fill="#F87171" font-size="8.5" font-family="monospace">− const n = 10;</text><rect x="24" y="57" width="112" height="16" rx="3" fill="#10B981" fill-opacity="0.18"/><text x="30" y="68" fill="#34D399" font-size="8.5" font-family="monospace">+ const n = 20;</text>`,

    // ======================== FOOD & NUTRITION (3) ========================
    food: `<rect x="14" y="14" width="132" height="72" rx="7" fill="#1E242E" stroke="#334155"/><g transform="translate(46, 50)"><circle r="21" stroke="#263140" stroke-width="6"/><circle r="21" stroke="#4ADE80" stroke-width="6" stroke-dasharray="48 132" transform="rotate(-90)"/><circle r="21" stroke="#F5CB45" stroke-width="6" stroke-dasharray="52 132" stroke-dashoffset="-51" transform="rotate(-90)"/><circle r="21" stroke="#38BDF8" stroke-width="6" stroke-dasharray="25 132" stroke-dashoffset="-106" transform="rotate(-90)"/><text y="3" text-anchor="middle" fill="#F4F5F7" font-size="8.5" font-weight="700" font-family="monospace">kcal</text></g><circle cx="80" cy="34" r="3" fill="#4ADE80"/><text x="87" y="37" fill="#E2E8F0" font-size="8" font-family="monospace">PROT</text><text x="138" y="37" text-anchor="end" fill="#4ADE80" font-size="8" font-weight="700" font-family="monospace">34g</text><circle cx="80" cy="51" r="3" fill="#F5CB45"/><text x="87" y="54" fill="#E2E8F0" font-size="8" font-family="monospace">CARB</text><text x="138" y="54" text-anchor="end" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">48g</text><circle cx="80" cy="68" r="3" fill="#38BDF8"/><text x="87" y="71" fill="#E2E8F0" font-size="8" font-family="monospace">GORD</text><text x="138" y="71" text-anchor="end" fill="#38BDF8" font-size="8" font-weight="700" font-family="monospace">12g</text>`,
    foodcompare: `<rect x="14" y="14" width="62" height="72" rx="6" fill="#1E242E" stroke="#334155"/><text x="20" y="27" fill="#94A3B8" font-size="7" font-family="monospace">ITEM A</text><text x="70" y="27" text-anchor="end" fill="#4ADE80" font-size="7.5" font-weight="700" font-family="monospace">165</text><line x1="20" y1="32" x2="70" y2="32" stroke="#263140"/><text x="20" y="45" fill="#94A3B8" font-size="6.5" font-family="monospace">P</text><rect x="28" y="40" width="42" height="5" rx="2" fill="#14181F"/><rect x="28" y="40" width="36" height="5" rx="2" fill="#4ADE80"/><text x="20" y="59" fill="#94A3B8" font-size="6.5" font-family="monospace">C</text><rect x="28" y="54" width="42" height="5" rx="2" fill="#14181F"/><rect x="28" y="54" width="12" height="5" rx="2" fill="#F5CB45"/><text x="20" y="73" fill="#94A3B8" font-size="6.5" font-family="monospace">G</text><rect x="28" y="68" width="42" height="5" rx="2" fill="#14181F"/><rect x="28" y="68" width="10" height="5" rx="2" fill="#38BDF8"/><rect x="84" y="14" width="62" height="72" rx="6" fill="#1E242E" stroke="#334155"/><text x="90" y="27" fill="#94A3B8" font-size="7" font-family="monospace">ITEM B</text><text x="140" y="27" text-anchor="end" fill="#F5CB45" font-size="7.5" font-weight="700" font-family="monospace">248</text><line x1="90" y1="32" x2="140" y2="32" stroke="#263140"/><text x="90" y="45" fill="#94A3B8" font-size="6.5" font-family="monospace">P</text><rect x="98" y="40" width="42" height="5" rx="2" fill="#14181F"/><rect x="98" y="40" width="18" height="5" rx="2" fill="#4ADE80"/><text x="90" y="59" fill="#94A3B8" font-size="6.5" font-family="monospace">C</text><rect x="98" y="54" width="42" height="5" rx="2" fill="#14181F"/><rect x="98" y="54" width="38" height="5" rx="2" fill="#F5CB45"/><text x="90" y="73" fill="#94A3B8" font-size="6.5" font-family="monospace">G</text><rect x="98" y="68" width="42" height="5" rx="2" fill="#14181F"/><rect x="98" y="68" width="22" height="5" rx="2" fill="#38BDF8"/>`,
    meal: `<rect x="14" y="14" width="132" height="72" rx="7" fill="#1E242E" stroke="#334155"/><text x="24" y="29" fill="#94A3B8" font-size="7.5" font-weight="700" font-family="monospace">REFEIÇÃO</text><text x="136" y="29" text-anchor="end" fill="#4ADE80" font-size="8.5" font-weight="700" font-family="monospace">540 kcal</text><line x1="24" y1="35" x2="136" y2="35" stroke="#263140"/><text x="24" y="49" fill="#E2E8F0" font-size="7.5" font-family="monospace">PROT</text><rect x="52" y="43" width="58" height="6" rx="3" fill="#14181F"/><rect x="52" y="43" width="42" height="6" rx="3" fill="#4ADE80"/><text x="136" y="49" text-anchor="end" fill="#4ADE80" font-size="7.5" font-weight="700" font-family="monospace">38g</text><text x="24" y="63" fill="#E2E8F0" font-size="7.5" font-family="monospace">CARB</text><rect x="52" y="57" width="58" height="6" rx="3" fill="#14181F"/><rect x="52" y="57" width="52" height="6" rx="3" fill="#F5CB45"/><text x="136" y="63" text-anchor="end" fill="#F5CB45" font-size="7.5" font-weight="700" font-family="monospace">54g</text><text x="24" y="77" fill="#E2E8F0" font-size="7.5" font-family="monospace">GORD</text><rect x="52" y="71" width="58" height="6" rx="3" fill="#14181F"/><rect x="52" y="71" width="22" height="6" rx="3" fill="#38BDF8"/><text x="136" y="77" text-anchor="end" fill="#38BDF8" font-size="7.5" font-weight="700" font-family="monospace">16g</text>`,

    // ======================== EVERYDAY & MOBILITY ========================
    discounts: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">PRICE DELTA</text><rect x="98" y="21" width="38" height="14" rx="7" fill="#FB923C"/><text x="117" y="31" text-anchor="middle" fill="#14181F" font-size="8" font-weight="800" font-family="monospace">-30%</text><text x="26" y="54" fill="#94A3B8" font-size="9" font-family="monospace" text-decoration="line-through">200.00</text><text x="134" y="55" text-anchor="end" fill="#F4F5F7" font-size="12" font-weight="700" font-family="monospace">140.00</text><rect x="26" y="66" width="108" height="6" rx="3" fill="#14181F"/><rect x="26" y="66" width="76" height="6" rx="3" fill="#FB923C"/>`,
    culinary: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#FB923C" font-size="7.5" font-weight="700" font-family="monospace">CUP ↔ g · °C</text><line x1="26" y1="37" x2="134" y2="37" stroke="#263140"/><rect x="28" y="45" width="34" height="30" rx="4" fill="#14181F" stroke="#475569"/><line x1="34" y1="53" x2="48" y2="53" stroke="#FB923C" stroke-width="1.6"/><line x1="34" y1="60" x2="44" y2="60" stroke="#94A3B8" stroke-width="1.4"/><line x1="34" y1="67" x2="48" y2="67" stroke="#94A3B8" stroke-width="1.4"/><text x="72" y="54" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">240 ml</text><text x="72" y="66" fill="#FB923C" font-size="8.5" font-family="monospace">125 g</text><text x="72" y="77" fill="#94A3B8" font-size="7.5" font-family="monospace">180°C · 356°F</text>`,
    travel: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">ROUTE SPLIT</text><text x="134" y="31" text-anchor="end" fill="#FB923C" font-size="8" font-weight="700" font-family="monospace">250 km</text><path d="M28 52 H132" stroke="#334155" stroke-width="2" stroke-dasharray="4 3"/><circle cx="28" cy="52" r="4" fill="#4ADE80"/><circle cx="80" cy="52" r="3" fill="#FB923C"/><circle cx="132" cy="52" r="4" fill="#38BDF8"/><text x="26" y="74" fill="#E2E8F0" font-size="8" font-family="monospace">FUEL · TOLL</text><text x="134" y="74" text-anchor="end" fill="#4ADE80" font-size="8" font-weight="700" font-family="monospace">÷4 PAX</text>`,
    roulette: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><circle cx="52" cy="50" r="22" fill="#14181F" stroke="#334155"/><circle cx="52" cy="50" r="17" stroke="#FB923C" stroke-width="5" stroke-dasharray="26 82" transform="rotate(-90 52 50)"/><circle cx="52" cy="50" r="17" stroke="#38BDF8" stroke-width="5" stroke-dasharray="26 82" stroke-dashoffset="-28" transform="rotate(-90 52 50)"/><circle cx="52" cy="50" r="17" stroke="#4ADE80" stroke-width="5" stroke-dasharray="26 82" stroke-dashoffset="-56" transform="rotate(-90 52 50)"/><circle cx="52" cy="50" r="17" stroke="#F5CB45" stroke-width="5" stroke-dasharray="22 82" stroke-dashoffset="-84" transform="rotate(-90 52 50)"/><polygon points="52,24 49,30 55,30" fill="#FB923C"/><circle cx="52" cy="50" r="3.5" fill="#F4F5F7"/><text x="84" y="42" fill="#F4F5F7" font-size="9" font-weight="700" font-family="monospace">DRAW</text><text x="84" y="55" fill="#FB923C" font-size="8" font-family="monospace">CSPRNG</text><text x="84" y="68" fill="#94A3B8" font-size="7.5" font-family="monospace">TEAMS · #</text>`,
    mobility: `<rect x="14" y="14" width="132" height="72" rx="7" fill="#1E242E" stroke="#334155"/><text x="24" y="28" fill="#94A3B8" font-size="7.5" font-family="monospace">EV · FLEX · KM/L</text><line x1="24" y1="58" x2="136" y2="58" stroke="#263140"/><path d="M26 55 C52 50, 76 38, 102 35 C116 33, 126 32, 134 30" stroke="#2DD4BF" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="102" cy="35" r="3" fill="#2DD4BF"/><circle cx="134" cy="30" r="3" fill="#2DD4BF"/><text x="24" y="75" fill="#2DD4BF" font-size="8.5" font-weight="700" font-family="monospace">14.8 kWh</text><text x="136" y="75" text-anchor="end" fill="#F5CB45" font-size="8.5" font-weight="700" font-family="monospace">12.4 km/L</text>`,
    mobcompare: `<rect x="14" y="14" width="132" height="72" rx="7" fill="#1E242E" stroke="#334155"/><text x="24" y="28" fill="#94A3B8" font-size="7.5" font-family="monospace">SCENARIO A × B</text><text x="136" y="28" text-anchor="end" fill="#2DD4BF" font-size="8" font-weight="700" font-family="monospace">−58%</text><line x1="24" y1="34" x2="136" y2="34" stroke="#263140"/><text x="24" y="50" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">FLEX</text><rect x="54" y="43" width="60" height="7" rx="3" fill="#14181F"/><rect x="54" y="43" width="56" height="7" rx="3" fill="#F5CB45"/><text x="136" y="50" text-anchor="end" fill="#E2E8F0" font-size="7.5" font-family="monospace">0.52</text><text x="24" y="70" fill="#2DD4BF" font-size="8" font-weight="700" font-family="monospace">EV</text><rect x="54" y="63" width="60" height="7" rx="3" fill="#14181F"/><rect x="54" y="63" width="24" height="7" rx="3" fill="#2DD4BF"/><text x="136" y="70" text-anchor="end" fill="#2DD4BF" font-size="7.5" font-weight="700" font-family="monospace">0.22</text>`,

    // ======================== GENERAL (4) ========================
    calc: `<rect x="20" y="14" width="120" height="72" rx="7" fill="#1E242E" stroke="#334155"/><rect x="28" y="22" width="104" height="20" rx="4" fill="#14181F" stroke="#263140"/><text x="126" y="36" text-anchor="end" fill="#FBBF24" font-size="11" font-weight="700" font-family="monospace">1,248.50</text><rect x="28" y="48" width="22" height="13" rx="3" fill="#263140"/><rect x="55" y="48" width="22" height="13" rx="3" fill="#263140"/><rect x="82" y="48" width="22" height="13" rx="3" fill="#263140"/><rect x="109" y="48" width="23" height="13" rx="3" fill="#FBBF24"/><rect x="28" y="66" width="49" height="13" rx="3" fill="#263140"/><rect x="82" y="66" width="22" height="13" rx="3" fill="#263140"/><rect x="109" y="66" width="23" height="13" rx="3" fill="#38BDF8"/>`,
    percentage: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">RATIO &amp; DELTA</text><text x="26" y="54" fill="#FBBF24" font-size="14" font-weight="800" font-family="monospace">+15.0%</text><text x="134" y="53" text-anchor="end" fill="#4ADE80" font-size="9" font-weight="700" font-family="monospace">A% of B</text><rect x="26" y="65" width="108" height="7" rx="3.5" fill="#14181F"/><rect x="26" y="65" width="72" height="7" rx="3.5" fill="#FBBF24"/>`,
    compound: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="30" fill="#94A3B8" font-size="7.5" font-family="monospace">M = C(1+i)ⁿ</text><text x="134" y="30" text-anchor="end" fill="#4ADE80" font-size="8" font-weight="700" font-family="monospace">+148%</text><line x1="26" y1="72" x2="134" y2="72" stroke="#263140"/><path d="M28 70 Q76 66 130 38" stroke="#FBBF24" stroke-width="2.4" fill="none"/><circle cx="130" cy="38" r="3.5" fill="#4ADE80"/><circle cx="80" cy="59" r="2.8" fill="#FBBF24"/>`,
    rule3: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="26" y="24" width="44" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="48" y="38" text-anchor="middle" fill="#E2E8F0" font-size="9" font-family="monospace">A : B</text><rect x="90" y="24" width="44" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="112" y="38" text-anchor="middle" fill="#94A3B8" font-size="9" font-family="monospace">10 : 25</text><rect x="26" y="54" width="44" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="48" y="68" text-anchor="middle" fill="#E2E8F0" font-size="9" font-family="monospace">C : X</text><rect x="90" y="54" width="44" height="22" rx="4" fill="#14181F" stroke="#FBBF24"/><text x="112" y="68" text-anchor="middle" fill="#FBBF24" font-size="9.5" font-weight="700" font-family="monospace">X = 40</text>`,

    // ======================== CONVERTERS (8 + fallback) ========================
    converter: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="80" y="30" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">SI · IMPERIAL</text><rect x="24" y="38" width="46" height="32" rx="5" fill="#14181F" stroke="#60A5FA"/><text x="47" y="58" text-anchor="middle" fill="#F4F5F7" font-size="10.5" font-weight="700" font-family="monospace">km</text><path d="M74 50 H86 M82 46 L86 50 L82 54" stroke="#60A5FA" stroke-width="1.8" stroke-linecap="round"/><path d="M86 58 H74 M78 54 L74 58 L78 62" stroke="#F5CB45" stroke-width="1.8" stroke-linecap="round"/><rect x="90" y="38" width="46" height="32" rx="5" fill="#14181F" stroke="#F5CB45"/><text x="113" y="58" text-anchor="middle" fill="#F5CB45" font-size="10.5" font-weight="700" font-family="monospace">mi</text>`,
    length: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="33" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">1.00 m</text><text x="134" y="33" text-anchor="end" fill="#60A5FA" font-size="9.5" font-weight="700" font-family="monospace">39.37 in</text><line x1="26" y1="58" x2="134" y2="58" stroke="#60A5FA" stroke-width="1.6"/><g stroke="#60A5FA" stroke-width="1.2"><line x1="26" y1="48" x2="26" y2="68"/><line x1="44" y1="53" x2="44" y2="63"/><line x1="62" y1="48" x2="62" y2="68"/><line x1="80" y1="53" x2="80" y2="63"/><line x1="98" y1="48" x2="98" y2="68"/><line x1="116" y1="53" x2="116" y2="63"/><line x1="134" y1="48" x2="134" y2="68"/></g><text x="80" y="78" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">mm · cm · m · km · mi</text>`,
    mass: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">MASS &amp; WEIGHT</text><line x1="26" y1="38" x2="134" y2="38" stroke="#263140"/><text x="26" y="56" fill="#F4F5F7" font-size="11" font-weight="700" font-family="monospace">1.00 kg</text><text x="134" y="56" text-anchor="end" fill="#60A5FA" font-size="10.5" font-weight="700" font-family="monospace">2.20 lb</text><text x="26" y="74" fill="#94A3B8" font-size="7.5" font-family="monospace">1000 g · 35.27 oz</text>`,
    area: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="26" y="26" width="42" height="42" rx="4" fill="#60A5FA" fill-opacity="0.16" stroke="#60A5FA" stroke-width="1.6"/><line x1="47" y1="26" x2="47" y2="68" stroke="#60A5FA" stroke-opacity="0.45"/><line x1="26" y1="47" x2="68" y2="47" stroke="#60A5FA" stroke-opacity="0.45"/><text x="78" y="42" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">1.0 ha</text><text x="78" y="56" fill="#60A5FA" font-size="8.5" font-family="monospace">10,000 m²</text><text x="78" y="70" fill="#94A3B8" font-size="7.5" font-family="monospace">2.47 acres</text>`,
    volume: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="28" y="26" width="32" height="48" rx="4" fill="#14181F" stroke="#60A5FA" stroke-width="1.5"/><rect x="30" y="44" width="28" height="28" rx="2" fill="#60A5FA" fill-opacity="0.35"/><text x="70" y="42" fill="#F4F5F7" font-size="10.5" font-weight="700" font-family="monospace">1.00 L</text><text x="70" y="56" fill="#60A5FA" font-size="8.5" font-family="monospace">1,000 mL</text><text x="70" y="70" fill="#94A3B8" font-size="7.5" font-family="monospace">0.264 gal</text>`,
    temperature: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">THERMAL SCALE</text><rect x="26" y="40" width="108" height="8" rx="4" fill="#14181F"/><rect x="26" y="40" width="66" height="8" rx="4" fill="#60A5FA"/><circle cx="92" cy="44" r="5" fill="#F5CB45"/><text x="26" y="68" fill="#F4F5F7" font-size="9.5" font-weight="700" font-family="monospace">25°C</text><text x="80" y="68" text-anchor="middle" fill="#F5CB45" font-size="9.5" font-weight="700" font-family="monospace">77°F</text><text x="134" y="68" text-anchor="end" fill="#60A5FA" font-size="9" font-family="monospace">298K</text>`,
    storage: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#60A5FA" font-size="7.5" font-weight="700" font-family="monospace">SI · IEC BYTES</text><line x1="26" y1="37" x2="134" y2="37" stroke="#263140"/><text x="26" y="54" fill="#F4F5F7" font-size="10" font-weight="700" font-family="monospace">1 GiB</text><text x="134" y="54" text-anchor="end" fill="#60A5FA" font-size="9.5" font-weight="700" font-family="monospace">1024 MiB</text><text x="26" y="72" fill="#94A3B8" font-size="8" font-family="monospace">1 GB = 1000 MB</text>`,
    timeconv: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">DURATION</text><text x="26" y="52" fill="#F4F5F7" font-size="10.5" font-weight="700" font-family="monospace">1.00 h</text><text x="134" y="52" text-anchor="end" fill="#60A5FA" font-size="10" font-weight="700" font-family="monospace">3,600 s</text><rect x="26" y="63" width="108" height="6" rx="3" fill="#14181F"/><rect x="26" y="63" width="60" height="6" rx="3" fill="#60A5FA"/><text x="134" y="78" text-anchor="end" fill="#94A3B8" font-size="7" font-family="monospace">60 min</text>`,
    speed: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><path d="M32 62 A24 24 0 0 1 80 62" stroke="#263140" stroke-width="5" stroke-linecap="round"/><path d="M32 62 A24 24 0 0 1 72 44" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/><line x1="56" y1="62" x2="68" y2="49" stroke="#F5CB45" stroke-width="2" stroke-linecap="round"/><text x="88" y="42" fill="#F4F5F7" font-size="9.5" font-weight="700" font-family="monospace">100</text><text x="88" y="54" fill="#60A5FA" font-size="8" font-family="monospace">km/h</text><text x="88" y="68" fill="#94A3B8" font-size="7.5" font-family="monospace">62.1 mph</text>`,

    // ======================== TEXT, PRODUCTIVITY & IMAGE ========================
    text: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="24" y="24" width="38" height="36" rx="5" fill="#14181F" stroke="#C084FC" stroke-width="1.4"/><text x="43" y="48" text-anchor="middle" fill="#C084FC" font-size="16" font-weight="800" font-family="sans-serif">Aa</text><line x1="70" y1="32" x2="132" y2="32" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round"/><line x1="70" y1="43" x2="120" y2="43" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/><line x1="70" y1="54" x2="128" y2="54" stroke="#94A3B8" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/><text x="80" y="75" text-anchor="middle" fill="#C084FC" font-size="7.5" font-family="monospace">142 WORDS · 890 CHARS</text>`,
    calendar: `<rect x="16" y="14" width="128" height="72" rx="7" fill="#1E242E" stroke="#334155"/><rect x="16" y="14" width="128" height="18" rx="6" fill="#263140"/><text x="26" y="26" fill="#F5CB45" font-size="8" font-weight="700" font-family="monospace">EXACT DATE</text><text x="134" y="26" text-anchor="end" fill="#94A3B8" font-size="7.5" font-family="monospace">ISO</text><text x="26" y="54" fill="#F4F5F7" font-size="13" font-weight="700" font-family="monospace">26Y 04M</text><text x="134" y="54" text-anchor="end" fill="#F5CB45" font-size="10" font-weight="700" font-family="monospace">12D</text><text x="26" y="73" fill="#94A3B8" font-size="7.5" font-family="monospace">LEAP YEAR · EXACT</text>`,
    datediff: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="24" y="24" width="44" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="46" y="38" text-anchor="middle" fill="#E2E8F0" font-size="8" font-family="monospace">01 JAN</text><path d="M72 35 H88 M84 31 L88 35 L84 39" stroke="#F5CB45" stroke-width="1.8" stroke-linecap="round"/><rect x="92" y="24" width="44" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="114" y="38" text-anchor="middle" fill="#E2E8F0" font-size="8" font-family="monospace">15 JAN</text><text x="80" y="69" text-anchor="middle" fill="#F5CB45" font-size="11" font-weight="700" font-family="monospace">Δ 14 DAYS</text>`,
    dateshift: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="31" fill="#94A3B8" font-size="7.5" font-family="monospace">DEADLINE SHIFT</text><rect x="24" y="40" width="46" height="22" rx="4" fill="#14181F" stroke="#334155"/><text x="47" y="54" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-family="monospace">DEC 08</text><rect x="74" y="43" width="24" height="16" rx="8" fill="#F5CB45"/><text x="86" y="54" text-anchor="middle" fill="#14181F" font-size="7.5" font-weight="800" font-family="monospace">+10</text><rect x="102" y="40" width="34" height="22" rx="4" fill="#14181F" stroke="#4ADE80"/><text x="119" y="54" text-anchor="middle" fill="#4ADE80" font-size="8.5" font-weight="700" font-family="monospace">18</text><text x="80" y="76" text-anchor="middle" fill="#94A3B8" font-size="7.5" font-family="monospace">ADD / SUBTRACT DAYS</text>`,
    stopwatch: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><text x="26" y="30" fill="#94A3B8" font-size="7.5" font-family="monospace">STOPWATCH · LAP</text><text x="80" y="56" text-anchor="middle" fill="#F5CB45" font-size="16" font-weight="700" font-family="monospace">14:28.4</text><rect x="26" y="66" width="108" height="6" rx="3" fill="#14181F"/><rect x="26" y="66" width="76" height="6" rx="3" fill="#F5CB45"/>`,
    countdown: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="24" y="26" width="32" height="34" rx="5" fill="#14181F" stroke="#F5CB45"/><text x="40" y="47" text-anchor="middle" fill="#F5CB45" font-size="12" font-weight="700" font-family="monospace">14</text><rect x="64" y="26" width="32" height="34" rx="5" fill="#14181F" stroke="#334155"/><text x="80" y="47" text-anchor="middle" fill="#F4F5F7" font-size="12" font-weight="700" font-family="monospace">06</text><rect x="104" y="26" width="32" height="34" rx="5" fill="#14181F" stroke="#334155"/><text x="120" y="47" text-anchor="middle" fill="#38BDF8" font-size="12" font-weight="700" font-family="monospace">42</text><text x="40" y="74" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">DAYS</text><text x="80" y="74" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">HRS</text><text x="120" y="74" text-anchor="middle" fill="#94A3B8" font-size="7" font-family="monospace">MIN</text>`,
    image: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><g stroke="#F43F5E" stroke-width="1.8" stroke-linecap="round"><path d="M26 34 V26 H34"/><path d="M90 34 V26 H82"/><path d="M26 66 V74 H34"/><path d="M90 66 V74 H82"/></g><rect x="34" y="34" width="48" height="32" rx="3" fill="#14181F" stroke="#263140"/><text x="58" y="53" text-anchor="middle" fill="#E2E8F0" font-size="8" font-weight="700" font-family="monospace">1920px</text><rect x="98" y="26" width="38" height="13" rx="3" fill="#14181F" stroke="#F43F5E"/><text x="117" y="35" text-anchor="middle" fill="#F43F5E" font-size="7" font-weight="700" font-family="monospace">WEBP</text><rect x="98" y="44" width="38" height="13" rx="3" fill="#14181F" stroke="#334155"/><text x="117" y="53" text-anchor="middle" fill="#E2E8F0" font-size="7" font-family="monospace">PNG</text><rect x="98" y="62" width="38" height="13" rx="3" fill="#14181F" stroke="#334155"/><text x="117" y="71" text-anchor="middle" fill="#38BDF8" font-size="7" font-family="monospace">PDF</text>`,
    hexrgb: `<rect x="16" y="16" width="128" height="68" rx="7" fill="#1E242E" stroke="#334155"/><rect x="24" y="26" width="30" height="48" rx="5" fill="#F43F5E"/><text x="64" y="39" fill="#F4F5F7" font-size="10.5" font-weight="700" font-family="monospace">#F43F5E</text><text x="64" y="54" fill="#94A3B8" font-size="8" font-family="monospace">244, 63, 94</text><text x="64" y="69" fill="#F43F5E" font-size="7.5" font-weight="700" font-family="monospace">HEX ↔ RGB</text>`
  };

  const inner = map[key] || map.calc;
  return SVG_BASE(`${CARD_BG()}${inner}`, '0 0 160 100');
}
