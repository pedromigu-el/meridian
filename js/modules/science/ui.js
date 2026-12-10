// MERIDIAN Science Module UI
import { evaluateScientificExpression } from './parser.js';
import {
  convertBase,
  calcGeometry,
  RESISTOR_COLORS,
  getResistorColorName,
  decodeResistor,
  calcWave,
  PRESSURE_UNITS,
  convertPressure,
  ENERGY_UNITS,
  convertEnergy
} from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';

const SUBTABS = [
  { id: 'scientific' },
  { id: 'bases' },
  { id: 'geometry' },
  { id: 'resistor' },
  { id: 'waves' },
  { id: 'pressure' },
  { id: 'energy' }
];

export function renderScienceModule(container, initialSub = 'scientific', opts = {}) {
  let activeSub = SUBTABS.some((tb) => tb.id === initialSub) ? initialSub : 'scientific';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('science.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('science.subtitle'))}</p>
      </div>
    </div>
    <div class="tabs-bar" id="sci-tabs">
      ${SUBTABS.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeSub ? 'active' : ''}" data-sub="${tb.id}">${escapeHtml(t(`science.tabs.${tb.id}`))}</button>`).join('')}
    </div>`}
    <div id="sci-sub-content"></div>
  `;

  const subEl = container.querySelector('#sci-sub-content');
  const tabsEl = container.querySelector('#sci-tabs');

  function loadSub(id) {
    activeSub = id;
    tabsEl?.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.sub === id));
    if (id === 'scientific') renderScientific(subEl);
    else if (id === 'bases') renderBases(subEl);
    else if (id === 'geometry') renderGeometry(subEl);
    else if (id === 'resistor') renderResistor(subEl);
    else if (id === 'waves') renderWaves(subEl);
    else if (id === 'pressure') renderPressure(subEl);
    else if (id === 'energy') renderEnergy(subEl);
  }

  tabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) loadSub(btn.dataset.sub);
  });

  loadSub(activeSub);
}

function renderScientific(el) {
  let angleMode = 'DEG';
  let shiftOn = false;
  let memoryVal = 0;
  let lastNumericResult = 0;

  el.innerHTML = `
    <div class="sci-calc-body" id="sci-calc-body">
      <div class="sci-calc-brand">
        <span>MERIDIAN FX-SCIENTIFIC</span>
        <span>${escapeHtml(L('ANALISADOR SEGURO', 'SAFE PARSER', 'ANALIZADOR SEGURO'))}</span>
      </div>

      <div class="sci-calc-screen">
        <div class="sci-screen-flags">
          <span id="sci-flag-deg" class="flag-on">DEG</span>
          <span id="sci-flag-rad">RAD</span>
          <span id="sci-flag-shift">SHIFT</span>
          <span id="sci-flag-mem">M</span>
        </div>
        <input id="sci-expr" class="sci-screen-expr" type="text" value="sin(30) + sqrt(16) * 2^3" aria-label="${escapeHtml(L('Expressão científica', 'Scientific expression', 'Expresión científica'))}" spellcheck="false" autocomplete="off">
        <div id="sci-res" class="sci-screen-res">0</div>
        <div id="sci-sci" class="sci-screen-sci"></div>
      </div>

      <!-- Controles + Funções Científicas -->
      <div class="sci-keys-fn" id="sci-fn-keys">
        <button type="button" class="sci-btn ctrl" data-act="shift" id="btn-shift">SHIFT</button>
        <button type="button" class="sci-btn ctrl" data-act="mode">DEG/RAD</button>
        <button type="button" class="sci-btn ctrl" data-act="mc">MC</button>
        <button type="button" class="sci-btn ctrl" data-act="mr">MR</button>
        <button type="button" class="sci-btn ctrl" data-act="mplus">M+</button>

        <button type="button" class="sci-btn fn" data-tok="sin(" data-shift="asin(" id="btn-sin">sin</button>
        <button type="button" class="sci-btn fn" data-tok="cos(" data-shift="acos(" id="btn-cos">cos</button>
        <button type="button" class="sci-btn fn" data-tok="tan(" data-shift="atan(" id="btn-tan">tan</button>
        <button type="button" class="sci-btn fn" data-tok="log(" data-shift="10^">log</button>
        <button type="button" class="sci-btn fn" data-tok="ln(" data-shift="e^">ln</button>

        <button type="button" class="sci-btn fn" data-tok="sqrt(" data-shift="cbrt(">√</button>
        <button type="button" class="sci-btn fn" data-tok="^2" data-shift="^3">x²</button>
        <button type="button" class="sci-btn fn" data-tok="^" data-shift="10^">xʸ</button>
        <button type="button" class="sci-btn fn" data-tok="1/(" data-shift="abs(">1/x</button>
        <button type="button" class="sci-btn fn" data-tok="!" data-shift="abs(">n!</button>

        <button type="button" class="sci-btn fn" data-tok="pi">π</button>
        <button type="button" class="sci-btn fn" data-tok="e">e</button>
        <button type="button" class="sci-btn fn" data-tok="e+">EXP</button>
        <button type="button" class="sci-btn fn" data-tok="(">(</button>
        <button type="button" class="sci-btn fn" data-tok=")">)</button>
      </div>

      <!-- Teclado Numérico e Operações -->
      <div class="sci-keys-main" id="sci-main-keys">
        <button type="button" class="sci-btn num" data-tok="7">7</button>
        <button type="button" class="sci-btn num" data-tok="8">8</button>
        <button type="button" class="sci-btn num" data-tok="9">9</button>
        <button type="button" class="sci-btn danger" data-act="del">DEL</button>

        <button type="button" class="sci-btn num" data-tok="4">4</button>
        <button type="button" class="sci-btn num" data-tok="5">5</button>
        <button type="button" class="sci-btn num" data-tok="6">6</button>
        <button type="button" class="sci-btn op" data-tok="*">×</button>

        <button type="button" class="sci-btn num" data-tok="1">1</button>
        <button type="button" class="sci-btn num" data-tok="2">2</button>
        <button type="button" class="sci-btn num" data-tok="3">3</button>
        <button type="button" class="sci-btn op" data-tok="-">−</button>

        <button type="button" class="sci-btn num" data-tok="0">0</button>
        <button type="button" class="sci-btn num" data-tok=".">.</button>
        <button type="button" class="sci-btn op" data-tok="/">÷</button>
        <button type="button" class="sci-btn op" data-tok="+">+</button>

        <button type="button" class="sci-btn danger" data-act="ac" style="grid-column:span 2;">ON / AC</button>
        <button type="button" class="sci-btn ctrl" data-act="copy" style="height:40px;">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button>
        <button type="button" class="sci-btn eq" data-act="eval">=</button>
      </div>
    </div>
  `;

  const exprIn = el.querySelector('#sci-expr');
  const resEl = el.querySelector('#sci-res');
  const sciEl = el.querySelector('#sci-sci');
  const flagDeg = el.querySelector('#sci-flag-deg');
  const flagRad = el.querySelector('#sci-flag-rad');
  const flagShift = el.querySelector('#sci-flag-shift');
  const flagMem = el.querySelector('#sci-flag-mem');
  const btnShift = el.querySelector('#btn-shift');

  function syncFlags() {
    flagDeg.classList.toggle('flag-on', angleMode === 'DEG');
    flagRad.classList.toggle('flag-on', angleMode === 'RAD');
    flagShift.classList.toggle('flag-on', shiftOn);
    btnShift.classList.toggle('active', shiftOn);
    flagMem.classList.toggle('flag-on', memoryVal !== 0);
    el.querySelector('#btn-sin').textContent = shiftOn ? 'sin⁻¹' : 'sin';
    el.querySelector('#btn-cos').textContent = shiftOn ? 'cos⁻¹' : 'cos';
    el.querySelector('#btn-tan').textContent = shiftOn ? 'tan⁻¹' : 'tan';
  }

  function runEval() {
    try {
      const val = evaluateScientificExpression(exprIn.value, angleMode);
      lastNumericResult = val;
      resEl.textContent = formatNumber(val, 8);
      resEl.style.color = 'var(--accent)';
      sciEl.textContent = `${val.toExponential(4)} (${angleMode})`;
    } catch (err) {
      resEl.textContent = L('Erro', 'Error', 'Error');
      resEl.style.color = 'var(--danger)';
      sciEl.textContent = err.message;
    }
  }

  el.querySelector('#sci-calc-body').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const act = btn.dataset.act;
    const tok = shiftOn && btn.dataset.shift ? btn.dataset.shift : btn.dataset.tok;

    if (act === 'shift') {
      shiftOn = !shiftOn;
      syncFlags();
      return;
    }
    if (act === 'mode') {
      angleMode = angleMode === 'DEG' ? 'RAD' : 'DEG';
      syncFlags();
      runEval();
      return;
    }
    if (act === 'ac') {
      exprIn.value = '';
      resEl.textContent = '0';
      resEl.style.color = 'var(--accent)';
      sciEl.textContent = '';
      return;
    }
    if (act === 'del') {
      exprIn.value = exprIn.value.slice(0, -1);
      return;
    }
    if (act === 'eval') {
      runEval();
      return;
    }
    if (act === 'copy') {
      copyToClipboard(String(lastNumericResult));
      return;
    }
    if (act === 'mplus') {
      memoryVal += lastNumericResult;
      syncFlags();
      return;
    }
    if (act === 'mr') {
      exprIn.value += String(memoryVal);
      return;
    }
    if (act === 'mc') {
      memoryVal = 0;
      syncFlags();
      return;
    }
    if (tok) {
      exprIn.value += tok;
      if (shiftOn) {
        shiftOn = false;
        syncFlags();
      }
      exprIn.focus();
    }
  });

  exprIn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runEval();
    } else if (e.key === 'Escape') {
      exprIn.value = '';
      resEl.textContent = '0';
      sciEl.textContent = '';
    }
  });

  syncFlags();
  runEval();
}

function renderBases(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Conversor de Bases Numéricas (BigInt)', 'Number Base Converter (BigInt)', 'Conversor de Bases Numéricas (BigInt)'))}</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="base-val">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label>
          <input id="base-val" class="form-input mono" type="text" value="255">
        </div>
        <div class="form-group">
          <label class="form-label" for="base-from">${escapeHtml(L('Base de Origem', 'Source Base', 'Base de Origen'))}</label>
          <select id="base-from" class="form-select">
            <option value="10" selected>${escapeHtml(L('Decimal (Base 10)', 'Decimal (Base 10)', 'Decimal (Base 10)'))}</option>
            <option value="2">${escapeHtml(L('Binário (Base 2)', 'Binary (Base 2)', 'Binario (Base 2)'))}</option>
            <option value="8">${escapeHtml(L('Octal (Base 8)', 'Octal (Base 8)', 'Octal (Base 8)'))}</option>
            <option value="16">${escapeHtml(L('Hexadecimal (Base 16)', 'Hexadecimal (Base 16)', 'Hexadecimal (Base 16)'))}</option>
          </select>
        </div>
      </div>
      <div id="res-bases"></div>
    </section>
  `;

  const valIn = el.querySelector('#base-val');
  const fromSel = el.querySelector('#base-from');
  const resEl = el.querySelector('#res-bases');

  function update() {
    try {
      const r = convertBase(valIn.value, fromSel.value);
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Binário (2)', 'Binary (2)', 'Binario (2)'))}</div><div class="result-metric-value" style="word-break:break-all;">${r.bin}</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Octal (8)', 'Octal (8)', 'Octal (8)'))}</div><div class="result-metric-value" style="word-break:break-all;">${r.oct}</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Decimal (10)', 'Decimal (10)', 'Decimal (10)'))}</div><div class="result-metric-value" style="word-break:break-all;">${r.dec}</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Hexadecimal (16)', 'Hexadecimal (16)', 'Hexadecimal (16)'))}</div><div class="result-metric-value" style="word-break:break-all;">${r.hex}</div></div>
          </div>
        </div>
      `;
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  valIn.addEventListener('input', update);
  fromSel.addEventListener('change', update);
  update();
}

function getGeoShapes() {
  return [
    {
      id: 'square', dim: '2D',
      name: L('Quadrado', 'Square', 'Cuadrado'),
      fields: [{ key: 'a', label: L('Lado (a)', 'Side (a)', 'Lado (a)'), def: 5 }],
      svg: '<rect x="26" y="26" width="68" height="68" rx="3" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><text x="60" y="109" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">a</text>'
    },
    {
      id: 'rectangle', dim: '2D',
      name: L('Retângulo', 'Rectangle', 'Rectángulo'),
      fields: [
        { key: 'a', label: L('Base (b)', 'Base (b)', 'Base (b)'), def: 8 },
        { key: 'b', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 4 }
      ],
      svg: '<rect x="18" y="34" width="84" height="52" rx="3" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><text x="60" y="101" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">b</text><text x="110" y="64" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">h</text>'
    },
    {
      id: 'triangle', dim: '2D',
      name: L('Triângulo', 'Triangle', 'Triángulo'),
      fields: [
        { key: 'a', label: L('Base (b)', 'Base (b)', 'Base (b)'), def: 6 },
        { key: 'b', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 5 }
      ],
      svg: '<polygon points="60,22 102,94 18,94" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><line x1="60" y1="22" x2="60" y2="94" stroke="#F5CB45" stroke-dasharray="4 3" stroke-width="1.6"/><text x="68" y="64" fill="#F5CB45" font-size="11" font-family="monospace">h</text><text x="60" y="110" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">b</text>'
    },
    {
      id: 'circle', dim: '2D',
      name: L('Círculo', 'Circle', 'Círculo'),
      fields: [{ key: 'a', label: L('Raio (r)', 'Radius (r)', 'Radio (r)'), def: 5 }],
      svg: '<circle cx="60" cy="60" r="38" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><line x1="60" y1="60" x2="98" y2="60" stroke="#F5CB45" stroke-width="2"/><circle cx="60" cy="60" r="3" fill="#F5CB45"/><text x="79" y="53" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">r</text>'
    },
    {
      id: 'trapezoid', dim: '2D',
      name: L('Trapézio', 'Trapezoid', 'Trapecio'),
      fields: [
        { key: 'a', label: L('Base Maior (B)', 'Major Base (B)', 'Base Mayor (B)'), def: 10 },
        { key: 'b', label: L('Base Menor (b)', 'Minor Base (b)', 'Base Menor (b)'), def: 6 },
        { key: 'c', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 4 }
      ],
      svg: '<polygon points="34,32 86,32 104,88 16,88" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><text x="60" y="25" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">b</text><text x="60" y="104" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">B</text>'
    },
    {
      id: 'rhombus', dim: '2D',
      name: L('Losango', 'Rhombus', 'Rombo'),
      fields: [
        { key: 'a', label: L('Diagonal Maior (D)', 'Major Diagonal (D)', 'Diagonal Mayor (D)'), def: 10 },
        { key: 'b', label: L('Diagonal Menor (d)', 'Minor Diagonal (d)', 'Diagonal Menor (d)'), def: 6 }
      ],
      svg: '<polygon points="60,18 98,60 60,102 22,60" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.5"/><line x1="60" y1="18" x2="60" y2="102" stroke="#F5CB45" stroke-dasharray="3 3"/><line x1="22" y1="60" x2="98" y2="60" stroke="#F5CB45" stroke-dasharray="3 3"/>'
    },
    {
      id: 'cube', dim: '3D',
      name: L('Cubo', 'Cube', 'Cubo'),
      fields: [{ key: 'a', label: L('Aresta (a)', 'Edge (a)', 'Arista (a)'), def: 4 }],
      svg: '<rect x="28" y="42" width="48" height="48" fill="rgba(245,203,69,.14)" stroke="#F5CB45" stroke-width="2.2"/><polygon points="28,42 46,26 94,26 76,42" fill="rgba(56,189,248,.18)" stroke="#38BDF8" stroke-width="2"/><polygon points="76,42 94,26 94,74 76,90" fill="rgba(56,189,248,.1)" stroke="#38BDF8" stroke-width="2"/><text x="52" y="105" text-anchor="middle" fill="#F5CB45" font-size="11" font-family="monospace">a</text>'
    },
    {
      id: 'box', dim: '3D',
      name: L('Paralelepípedo', 'Rectangular Prism', 'Ortoedro'),
      fields: [
        { key: 'a', label: L('Comprimento (a)', 'Length (a)', 'Longitud (a)'), def: 6 },
        { key: 'b', label: L('Largura (b)', 'Width (b)', 'Anchura (b)'), def: 4 },
        { key: 'c', label: L('Altura (c)', 'Height (c)', 'Altura (c)'), def: 3 }
      ],
      svg: '<rect x="20" y="46" width="60" height="40" fill="rgba(245,203,69,.14)" stroke="#F5CB45" stroke-width="2.2"/><polygon points="20,46 38,30 98,30 80,46" fill="rgba(56,189,248,.18)" stroke="#38BDF8" stroke-width="2"/><polygon points="80,46 98,30 98,70 80,86" fill="rgba(56,189,248,.1)" stroke="#38BDF8" stroke-width="2"/>'
    },
    {
      id: 'cylinder', dim: '3D',
      name: L('Cilindro', 'Cylinder', 'Cilindro'),
      fields: [
        { key: 'a', label: L('Raio (r)', 'Radius (r)', 'Radio (r)'), def: 3 },
        { key: 'b', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 8 }
      ],
      svg: '<ellipse cx="60" cy="30" rx="28" ry="11" fill="rgba(56,189,248,.22)" stroke="#38BDF8" stroke-width="2.2"/><path d="M32 30 V88 A28 11 0 0 0 88 88 V30" fill="rgba(56,189,248,.12)" stroke="#38BDF8" stroke-width="2.2"/><text x="98" y="64" fill="#F5CB45" font-size="11" font-family="monospace">h</text>'
    },
    {
      id: 'cone', dim: '3D',
      name: L('Cone', 'Cone', 'Cono'),
      fields: [
        { key: 'a', label: L('Raio (r)', 'Radius (r)', 'Radio (r)'), def: 3 },
        { key: 'b', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 7 }
      ],
      svg: '<path d="M60 20 L30 86 A30 10 0 0 0 90 86 Z" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.2"/><ellipse cx="60" cy="86" rx="30" ry="10" fill="rgba(245,203,69,.14)" stroke="#F5CB45" stroke-width="2"/>'
    },
    {
      id: 'sphere', dim: '3D',
      name: L('Esfera', 'Sphere', 'Esfera'),
      fields: [{ key: 'a', label: L('Raio (r)', 'Radius (r)', 'Radio (r)'), def: 5 }],
      svg: '<circle cx="60" cy="60" r="38" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.4"/><ellipse cx="60" cy="60" rx="38" ry="13" fill="none" stroke="#F5CB45" stroke-dasharray="4 3" stroke-width="1.8"/><line x1="60" y1="60" x2="98" y2="60" stroke="#F5CB45" stroke-width="2"/>'
    },
    {
      id: 'pyramid', dim: '3D',
      name: L('Pirâmide', 'Pyramid', 'Pirámide'),
      fields: [
        { key: 'a', label: L('Lado da Base (b)', 'Base Side (b)', 'Lado de la Base (b)'), def: 5 },
        { key: 'b', label: L('Altura (h)', 'Height (h)', 'Altura (h)'), def: 7 }
      ],
      svg: '<polygon points="60,18 98,84 60,98 22,84" fill="rgba(56,189,248,.16)" stroke="#38BDF8" stroke-width="2.2"/><line x1="60" y1="18" x2="60" y2="98" stroke="#F5CB45" stroke-width="2"/>'
    }
  ];
}

function renderGeometry(el) {
  const shapes = getGeoShapes();
  let activeId = 'circle';
  let unit = 'cm';

  el.innerHTML = `
    <section class="panel geo-studio">
      <div class="geo-studio-head">
        <div>
          <h2 style="margin:0;">${escapeHtml(L('Calculadora Geométrica Visual (2D & 3D)', 'Visual Geometry Calculator (2D & 3D)', 'Calculadora Geométrica Visual (2D y 3D)'))}</h2>
          <p class="text-sm text-secondary" style="margin:4px 0 0;">${escapeHtml(L('Selecione uma figura plana ou sólido geométrico para adaptar automaticamente os campos e o diagrama.', 'Select a plane figure or 3D solid to automatically adapt the fields and diagram.', 'Selecciona una figura plana o cuerpo geométrico para adaptar automáticamente los campos y el diagrama.'))}</p>
        </div>
        <div class="form-group" style="min-width:110px; margin:0;">
          <label class="form-label" for="geo-unit">${escapeHtml(L('Unidade', 'Unit', 'Unidad'))}</label>
          <select id="geo-unit" class="form-select">
            <option value="mm">mm</option>
            <option value="cm" selected>cm</option>
            <option value="m">m</option>
            <option value="in">in</option>
          </select>
        </div>
      </div>

      <div class="geo-shape-grid" id="geo-shape-grid" role="radiogroup" aria-label="${escapeHtml(L('Selecionar forma geométrica', 'Select geometric shape', 'Seleccionar forma geométrica'))}">
        ${shapes.map((sh) => `
          <button type="button" class="geo-shape-card ${sh.id === activeId ? 'active' : ''}" data-shape="${sh.id}">
            <span class="geo-dim-tag">${sh.dim}</span>
            <svg viewBox="0 0 120 120" class="geo-mini-svg" aria-hidden="true">${sh.svg}</svg>
            <span class="geo-shape-name">${escapeHtml(sh.name)}</span>
          </button>
        `).join('')}
      </div>

      <div class="geo-workspace">
        <div class="geo-diagram-stage" id="geo-diagram-stage"></div>
        <form id="form-geo" class="geo-form-col">
          <div id="geo-dynamic-fields" class="form-grid"></div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Geometria', 'Calculate Geometry', 'Calcular Geometría'))}</button>
          </div>
          <div id="res-geo" style="margin-top:14px;"></div>
        </form>
      </div>
    </section>
  `;

  const gridEl = el.querySelector('#geo-shape-grid');
  const stageEl = el.querySelector('#geo-diagram-stage');
  const fieldsEl = el.querySelector('#geo-dynamic-fields');
  const resEl = el.querySelector('#res-geo');
  const unitSel = el.querySelector('#geo-unit');

  function calculate() {
    const shape = shapes.find((s) => s.id === activeId);
    const params = { a: 0, b: 0, c: 0 };
    shape.fields.forEach((f) => {
      const inp = fieldsEl.querySelector(`#geo-in-${f.key}`);
      if (inp) params[f.key] = inp.value;
    });
    try {
      const r = calcGeometry(activeId, params);
      const metrics = [];
      if (r.area !== undefined) {
        metrics.push({
          label: shape.dim === '3D'
            ? L('Área Superficial', 'Surface Area', 'Área Superficial')
            : L('Área', 'Area', 'Área'),
          value: `${formatNumber(r.area, 4)} ${unit}²`
        });
      }
      if (r.perimeter !== undefined) {
        metrics.push({
          label: L('Perímetro / Circunf.', 'Perimeter / Circumf.', 'Perímetro / Circunf.'),
          value: `${formatNumber(r.perimeter, 4)} ${unit}`
        });
      }
      if (r.volume !== undefined) {
        metrics.push({
          label: L('Volume', 'Volume', 'Volumen'),
          value: `${formatNumber(r.volume, 4)} ${unit}³`
        });
      }

      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-grid">${metrics.map((m) => `<div class="result-metric"><div class="result-metric-label">${escapeHtml(m.label)}</div><div class="result-metric-value">${escapeHtml(m.value)}</div></div>`).join('')}</div>
          <div class="formula-bar">${escapeHtml(r.formula)}</div>
        </div>
      `;
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function mountShape(id) {
    activeId = id;
    const shape = shapes.find((s) => s.id === id) || shapes[0];
    gridEl.querySelectorAll('.geo-shape-card').forEach((b) => b.classList.toggle('active', b.dataset.shape === id));

    stageEl.innerHTML = `
      <span class="badge badge-didactic">${shape.dim} · ${escapeHtml(shape.name)}</span>
      <svg viewBox="0 0 120 120" class="geo-stage-svg" aria-hidden="true">${shape.svg}</svg>
    `;

    fieldsEl.innerHTML = shape.fields.map((f) => `
      <div class="form-group">
        <label class="form-label" for="geo-in-${f.key}">${escapeHtml(f.label)} <span class="form-unit">${unit}</span></label>
        <input id="geo-in-${f.key}" class="form-input mono" type="number" step="any" value="${f.def}">
      </div>
    `).join('');

    fieldsEl.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', calculate));
    calculate();
  }

  gridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.geo-shape-card');
    if (btn) mountShape(btn.dataset.shape);
  });

  unitSel.addEventListener('change', () => {
    unit = unitSel.value;
    mountShape(activeId);
  });

  el.querySelector('#form-geo').addEventListener('submit', (e) => {
    e.preventDefault();
    calculate();
  });

  mountShape(activeId);
}

function renderResistor(el) {
  const digitOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.digit !== null).map(([k, c]) => `<option value="${k}">${escapeHtml(getResistorColorName(c))} (${c.digit})</option>`).join('');
  const multOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.mult !== null).map(([k, c]) => `<option value="${k}">${escapeHtml(getResistorColorName(c))} (×${c.mult})</option>`).join('');
  const tolOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.tol !== null).map(([k, c]) => `<option value="${k}">${escapeHtml(getResistorColorName(c))} (±${c.tol}%)</option>`).join('');
  const tcrOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.tcr !== null).map(([k, c]) => `<option value="${k}">${escapeHtml(getResistorColorName(c))} (${c.tcr} ppm/K)</option>`).join('');

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Calculadora de Resistores por Código de Cores', 'Resistor Color Code Calculator', 'Calculadora de Resistencias por Código de Colores'))}</h2>
      <div id="resistor-svg-wrap" style="text-align:center; margin-bottom:14px;"></div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="rc-bands">${escapeHtml(L('Nº de Faixas', 'Number of Bands', 'N.º de Bandas'))}</label>
          <select id="rc-bands" class="form-select">
            <option value="4" selected>${escapeHtml(L('4 faixas', '4 bands', '4 bandas'))}</option>
            <option value="5">${escapeHtml(L('5 faixas', '5 bands', '5 bandas'))}</option>
            <option value="6">${escapeHtml(L('6 faixas', '6 bands', '6 bandas'))}</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label" for="rc-d1">${escapeHtml(L('1ª Faixa', '1st Band', '1.ª Banda'))}</label><select id="rc-d1" class="form-select">${digitOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-d2">${escapeHtml(L('2ª Faixa', '2nd Band', '2.ª Banda'))}</label><select id="rc-d2" class="form-select">${digitOpts}</select></div>
        <div class="form-group hidden" id="rc-d3-wrap"><label class="form-label" for="rc-d3">${escapeHtml(L('3ª Faixa', '3rd Band', '3.ª Banda'))}</label><select id="rc-d3" class="form-select">${digitOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-mult">${escapeHtml(L('Multiplicador', 'Multiplier', 'Multiplicador'))}</label><select id="rc-mult" class="form-select">${multOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-tol">${escapeHtml(L('Tolerância', 'Tolerance', 'Tolerancia'))}</label><select id="rc-tol" class="form-select">${tolOpts}</select></div>
        <div class="form-group hidden" id="rc-tcr-wrap"><label class="form-label" for="rc-tcr">${escapeHtml(L('Coef. Temp. (6ª faixa)', 'Temp. Coeff. (6th band)', 'Coef. Temp. (6.ª banda)'))}</label><select id="rc-tcr" class="form-select">${tcrOpts}</select></div>
      </div>
      <div id="res-rc"></div>
    </section>
  `;

  el.querySelector('#rc-d1').value = 'brown';
  el.querySelector('#rc-d2').value = 'black';
  el.querySelector('#rc-mult').value = 'red';
  el.querySelector('#rc-tol').value = 'gold';

  function update() {
    const bands = Number(el.querySelector('#rc-bands').value);
    el.querySelector('#rc-d3-wrap').classList.toggle('hidden', bands < 5);
    el.querySelector('#rc-tcr-wrap').classList.toggle('hidden', bands < 6);

    const d1 = el.querySelector('#rc-d1').value;
    const d2 = el.querySelector('#rc-d2').value;
    const d3 = el.querySelector('#rc-d3').value;
    const mult = el.querySelector('#rc-mult').value;
    const tol = el.querySelector('#rc-tol').value;
    const tcr = el.querySelector('#rc-tcr').value;

    const bandKeys = bands === 4 ? [d1, d2, mult, tol] : bands === 5 ? [d1, d2, d3, mult, tol] : [d1, d2, d3, mult, tol, tcr];
    const xs = bands === 4 ? [95, 130, 165, 225] : bands === 5 ? [88, 118, 148, 178, 228] : [84, 110, 136, 162, 200, 232];

    el.querySelector('#resistor-svg-wrap').innerHTML = `
      <svg viewBox="0 0 320 80" width="320" height="80" role="img" aria-label="${escapeHtml(L('Representação visual do resistor', 'Visual representation of the resistor', 'Representación visual de la resistencia'))}">
        <line x1="10" y1="40" x2="310" y2="40" stroke="#A0A7B2" stroke-width="5"/>
        <rect x="65" y="16" width="190" height="48" rx="14" fill="#D6C09A" stroke="#8B5A2B" stroke-width="2"/>
        ${bandKeys.map((k, idx) => `<rect x="${xs[idx]}" y="17" width="14" height="46" fill="${RESISTOR_COLORS[k].hex}"/>`).join('')}
      </svg>
    `;

    const resEl = el.querySelector('#res-rc');
    try {
      const r = decodeResistor({ bands, d1, d2, d3, mult, tol, tcr });
      const text = `${r.formatted} ±${r.tolerancePct}%${r.tcrPpm ? ` (${r.tcrPpm} ppm/K)` : ''}`;
      resEl.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">${escapeHtml(L('Resistência Decodificada', 'Decoded Resistance', 'Resistencia Decodificada'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button></div><div class="result-value">${escapeHtml(text)}</div></div>`;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(text));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  ['#rc-bands', '#rc-d1', '#rc-d2', '#rc-d3', '#rc-mult', '#rc-tol', '#rc-tcr'].forEach((s) => el.querySelector(s).addEventListener('change', update));
  update();
}

function renderWaves(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Frequência, Período e Comprimento de Onda', 'Frequency, Period & Wavelength', 'Frecuencia, Período y Longitud de Onda'))}</h2>
      <form id="form-wave">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="wv-mode">${escapeHtml(L('Grandeza Informada', 'Known Quantity', 'Magnitud Introducida'))}</label>
            <select id="wv-mode" class="form-select">
              <option value="freq">${escapeHtml(L('Frequência (f)', 'Frequency (f)', 'Frecuencia (f)'))}</option>
              <option value="period">${escapeHtml(L('Período (T)', 'Period (T)', 'Período (T)'))}</option>
              <option value="wavelength">${escapeHtml(L('Comprimento de Onda (λ)', 'Wavelength (λ)', 'Longitud de Onda (λ)'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-val">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label>
            <input id="wv-val" class="form-input" type="number" step="any" value="100">
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-unit">${escapeHtml(L('Unidade', 'Unit', 'Unidad'))}</label>
            <select id="wv-unit" class="form-select">
              <option value="Hz">Hz</option>
              <option value="kHz">kHz</option>
              <option value="MHz" selected>MHz</option>
              <option value="GHz">GHz</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-vel">${escapeHtml(L('Velocidade de Propagação', 'Propagation Velocity', 'Velocidad de Propagación'))} <span class="form-unit">m/s</span></label>
            <input id="wv-vel" class="form-input mono" type="number" step="any" value="299792458">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular', 'Calculate', 'Calcular'))}</button>
          <button type="button" class="btn btn-secondary btn-sm wv-preset" data-v="299792458">${escapeHtml(L('Luz no vácuo', 'Light in vacuum', 'Luz en el vacío'))}</button>
          <button type="button" class="btn btn-secondary btn-sm wv-preset" data-v="343">${escapeHtml(L('Som no ar (20°C)', 'Sound in air (20 °C)', 'Sonido en el aire (20 °C)'))}</button>
        </div>
      </form>
      <div id="res-wave"></div>
    </section>
  `;

  const modeSel = el.querySelector('#wv-mode');
  const unitSel = el.querySelector('#wv-unit');
  modeSel.addEventListener('change', () => {
    const m = modeSel.value;
    const opts = m === 'freq' ? ['Hz', 'kHz', 'MHz', 'GHz'] : m === 'period' ? ['s', 'ms', 'us'] : ['m', 'km'];
    unitSel.innerHTML = opts.map((u) => `<option value="${u}">${u}</option>`).join('');
  });

  el.querySelectorAll('.wv-preset').forEach((b) => {
    b.addEventListener('click', () => {
      el.querySelector('#wv-vel').value = b.dataset.v;
    });
  });

  el.querySelector('#form-wave').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-wave');
    try {
      const r = calcWave({
        mode: modeSel.value,
        value: el.querySelector('#wv-val').value,
        unit: unitSel.value,
        velocityMs: el.querySelector('#wv-vel').value
      });
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Frequência (f)', 'Frequency (f)', 'Frecuencia (f)'))}</div><div class="result-metric-value">${formatNumber(r.freqHz, 4)} Hz</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Período (T)', 'Period (T)', 'Período (T)'))}</div><div class="result-metric-value">${r.periodS} s</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Comprimento de Onda (λ)', 'Wavelength (λ)', 'Longitud de Onda (λ)'))}</div><div class="result-metric-value">${r.wavelengthM} m</div></div>
          </div>
          <div class="formula-bar">${escapeHtml(r.formula)} | v = ${r.velocityMs} m/s</div>
        </div>
      `;
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });
}

function renderPressure(el) {
  const opts = Object.keys(PRESSURE_UNITS).map((u) => `<option value="${u}">${u}</option>`).join('');
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Conversor de Pressão', 'Pressure Converter', 'Conversor de Presión'))}</h2>
      <div class="form-grid">
        <div class="form-group"><label class="form-label" for="pr-v">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label><input id="pr-v" class="form-input" type="number" step="any" value="1"></div>
        <div class="form-group"><label class="form-label" for="pr-f">${escapeHtml(L('De', 'From', 'De'))}</label><select id="pr-f" class="form-select">${opts}</select></div>
        <div class="form-group"><label class="form-label" for="pr-t">${escapeHtml(L('Para', 'To', 'A'))}</label><select id="pr-t" class="form-select">${opts}</select></div>
      </div>
      <div id="res-pr"></div>
    </section>
  `;
  el.querySelector('#pr-f').value = 'bar';
  el.querySelector('#pr-t').value = 'psi';
  const update = () => {
    const out = el.querySelector('#res-pr');
    try {
      const to = el.querySelector('#pr-t').value;
      const val = convertPressure(el.querySelector('#pr-v').value, el.querySelector('#pr-f').value, to);
      const txt = `${formatNumber(val, 6)} ${to}`;
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">${escapeHtml(L('Resultado', 'Result', 'Resultado'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button></div><div class="result-value">${txt}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  };
  ['#pr-v', '#pr-f', '#pr-t'].forEach((s) => el.querySelector(s).addEventListener('input', update));
  update();
}

function renderEnergy(el) {
  const opts = Object.keys(ENERGY_UNITS).map((u) => `<option value="${u}">${u}</option>`).join('');
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Conversor de Energia', 'Energy Converter', 'Conversor de Energía'))}</h2>
      <div class="form-grid">
        <div class="form-group"><label class="form-label" for="eg-v">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label><input id="eg-v" class="form-input" type="number" step="any" value="1"></div>
        <div class="form-group"><label class="form-label" for="eg-f">${escapeHtml(L('De', 'From', 'De'))}</label><select id="eg-f" class="form-select">${opts}</select></div>
        <div class="form-group"><label class="form-label" for="eg-t">${escapeHtml(L('Para', 'To', 'A'))}</label><select id="eg-t" class="form-select">${opts}</select></div>
      </div>
      <div id="res-eg"></div>
    </section>
  `;
  el.querySelector('#eg-f').value = 'kWh';
  el.querySelector('#eg-t').value = 'kJ';
  const update = () => {
    const out = el.querySelector('#res-eg');
    try {
      const to = el.querySelector('#eg-t').value;
      const val = convertEnergy(el.querySelector('#eg-v').value, el.querySelector('#eg-f').value, to);
      const txt = `${formatNumber(val, 6)} ${to}`;
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">${escapeHtml(L('Resultado', 'Result', 'Resultado'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button></div><div class="result-value">${txt}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  };
  ['#eg-v', '#eg-f', '#eg-t'].forEach((s) => el.querySelector(s).addEventListener('input', update));
  update();
}
