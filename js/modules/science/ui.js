// MERIDIAN Science Module UI
import { evaluateScientificExpression } from './parser.js';
import {
  convertBase,
  calcGeometry,
  RESISTOR_COLORS,
  decodeResistor,
  calcWave,
  PRESSURE_UNITS,
  convertPressure,
  ENERGY_UNITS,
  convertEnergy
} from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard } from '../../core/utils.js';
import { t } from '../../core/i18n.js';

const SUBTABS = [
  { id: 'scientific', label: 'Calculadora Científica' },
  { id: 'bases', label: 'Bases Numéricas' },
  { id: 'geometry', label: 'Geometria 2D / 3D' },
  { id: 'resistor', label: 'Resistores (Cores)' },
  { id: 'waves', label: 'Ondas (f / T / λ)' },
  { id: 'pressure', label: 'Pressão' },
  { id: 'energy', label: 'Energia' }
];

export function renderScienceModule(container, initialSub = 'scientific', opts = {}) {
  let activeSub = SUBTABS.some((t) => t.id === initialSub) ? initialSub : 'scientific';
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
        <span>SAFE PARSER</span>
      </div>

      <div class="sci-calc-screen">
        <div class="sci-screen-flags">
          <span id="sci-flag-deg" class="flag-on">DEG</span>
          <span id="sci-flag-rad">RAD</span>
          <span id="sci-flag-shift">SHIFT</span>
          <span id="sci-flag-mem">M</span>
        </div>
        <input id="sci-expr" class="sci-screen-expr" type="text" value="sin(30) + sqrt(16) * 2^3" aria-label="Expressão científica" spellcheck="false" autocomplete="off">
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
        <button type="button" class="sci-btn ctrl" data-act="copy" style="height:40px;">Copiar</button>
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
      resEl.textContent = 'Erro';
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
      <h2 style="margin-top:0;">Conversor de Bases Numéricas (BigInt)</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="base-val">Valor</label>
          <input id="base-val" class="form-input mono" type="text" value="255">
        </div>
        <div class="form-group">
          <label class="form-label" for="base-from">Base de Origem</label>
          <select id="base-from" class="form-select">
            <option value="10" selected>Decimal (Base 10)</option>
            <option value="2">Binário (Base 2)</option>
            <option value="8">Octal (Base 8)</option>
            <option value="16">Hexadecimal (Base 16)</option>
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
            <div class="result-metric"><div class="result-metric-label">Binário (2)</div><div class="result-metric-value" style="word-break:break-all;">${r.bin}</div></div>
            <div class="result-metric"><div class="result-metric-label">Octal (8)</div><div class="result-metric-value" style="word-break:break-all;">${r.oct}</div></div>
            <div class="result-metric"><div class="result-metric-label">Decimal (10)</div><div class="result-metric-value" style="word-break:break-all;">${r.dec}</div></div>
            <div class="result-metric"><div class="result-metric-label">Hexadecimal (16)</div><div class="result-metric-value" style="word-break:break-all;">${r.hex}</div></div>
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

function renderGeometry(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Calculadora Geométrica (Figuras Planas e Sólidos)</h2>
      <form id="form-geo">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="geo-shape">Forma Geométrica</label>
            <select id="geo-shape" class="form-select">
              <optgroup label="Figuras Planas (2D)">
                <option value="square">Quadrado (a)</option>
                <option value="rectangle">Retângulo (b, h)</option>
                <option value="triangle">Triângulo (b, h)</option>
                <option value="circle">Círculo (r)</option>
                <option value="trapezoid">Trapézio (B, b, h)</option>
                <option value="rhombus">Losango (D, d)</option>
              </optgroup>
              <optgroup label="Sólidos Geométricos (3D)">
                <option value="cube">Cubo (a)</option>
                <option value="box">Paralelepípedo (a, b, c)</option>
                <option value="cylinder">Cilindro (r, h)</option>
                <option value="cone">Cone (r, h)</option>
                <option value="sphere">Esfera (r)</option>
                <option value="pyramid">Pirâmide Base Quadrada (b, h)</option>
              </optgroup>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="geo-a">Dimensão A</label>
            <input id="geo-a" class="form-input" type="number" step="any" value="5">
          </div>
          <div class="form-group">
            <label class="form-label" for="geo-b">Dimensão B (se aplicável)</label>
            <input id="geo-b" class="form-input" type="number" step="any" value="3">
          </div>
          <div class="form-group">
            <label class="form-label" for="geo-c">Dimensão C (se aplicável)</label>
            <input id="geo-c" class="form-input" type="number" step="any" value="2">
          </div>
        </div>
        <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Geometria</button></div>
      </form>
      <div id="res-geo"></div>
    </section>
  `;

  el.querySelector('#form-geo').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-geo');
    try {
      const r = calcGeometry(el.querySelector('#geo-shape').value, {
        a: el.querySelector('#geo-a').value,
        b: el.querySelector('#geo-b').value,
        c: el.querySelector('#geo-c').value
      });
      const metrics = [];
      if (r.area !== undefined) metrics.push({ label: 'Área', value: `${formatNumber(r.area, 4)} u²` });
      if (r.perimeter !== undefined) metrics.push({ label: 'Perímetro / Circunf.', value: `${formatNumber(r.perimeter, 4)} u` });
      if (r.volume !== undefined) metrics.push({ label: 'Volume', value: `${formatNumber(r.volume, 4)} u³` });

      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-grid">${metrics.map((m) => `<div class="result-metric"><div class="result-metric-label">${m.label}</div><div class="result-metric-value">${m.value}</div></div>`).join('')}</div>
          <div class="formula-bar">${escapeHtml(r.formula)}</div>
        </div>
      `;
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });
}

function renderResistor(el) {
  const digitOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.digit !== null).map(([k, c]) => `<option value="${k}">${c.name} (${c.digit})</option>`).join('');
  const multOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.mult !== null).map(([k, c]) => `<option value="${k}">${c.name} (×${c.mult})</option>`).join('');
  const tolOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.tol !== null).map(([k, c]) => `<option value="${k}">${c.name} (±${c.tol}%)</option>`).join('');
  const tcrOpts = Object.entries(RESISTOR_COLORS).filter(([, c]) => c.tcr !== null).map(([k, c]) => `<option value="${k}">${c.name} (${c.tcr} ppm/K)</option>`).join('');

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Calculadora de Resistores por Código de Cores</h2>
      <div id="resistor-svg-wrap" style="text-align:center; margin-bottom:14px;"></div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="rc-bands">Nº de Faixas</label>
          <select id="rc-bands" class="form-select">
            <option value="4" selected>4 faixas</option>
            <option value="5">5 faixas</option>
            <option value="6">6 faixas</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label" for="rc-d1">1ª Faixa</label><select id="rc-d1" class="form-select">${digitOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-d2">2ª Faixa</label><select id="rc-d2" class="form-select">${digitOpts}</select></div>
        <div class="form-group hidden" id="rc-d3-wrap"><label class="form-label" for="rc-d3">3ª Faixa</label><select id="rc-d3" class="form-select">${digitOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-mult">Multiplicador</label><select id="rc-mult" class="form-select">${multOpts}</select></div>
        <div class="form-group"><label class="form-label" for="rc-tol">Tolerância</label><select id="rc-tol" class="form-select">${tolOpts}</select></div>
        <div class="form-group hidden" id="rc-tcr-wrap"><label class="form-label" for="rc-tcr">Coef. Temp. (6ª faixa)</label><select id="rc-tcr" class="form-select">${tcrOpts}</select></div>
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
      <svg viewBox="0 0 320 80" width="320" height="80" role="img" aria-label="Representação visual do resistor">
        <line x1="10" y1="40" x2="310" y2="40" stroke="#A0A7B2" stroke-width="5"/>
        <rect x="65" y="16" width="190" height="48" rx="14" fill="#D6C09A" stroke="#8B5A2B" stroke-width="2"/>
        ${bandKeys.map((k, idx) => `<rect x="${xs[idx]}" y="17" width="14" height="46" fill="${RESISTOR_COLORS[k].hex}"/>`).join('')}
      </svg>
    `;

    const resEl = el.querySelector('#res-rc');
    try {
      const r = decodeResistor({ bands, d1, d2, d3, mult, tol, tcr });
      const text = `${r.formatted} ±${r.tolerancePct}%${r.tcrPpm ? ` (${r.tcrPpm} ppm/K)` : ''}`;
      resEl.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Resistência Decodificada</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${escapeHtml(text)}</div></div>`;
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
      <h2 style="margin-top:0;">Frequência, Período e Comprimento de Onda</h2>
      <form id="form-wave">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="wv-mode">Grandeza Informada</label>
            <select id="wv-mode" class="form-select">
              <option value="freq">Frequência (f)</option>
              <option value="period">Período (T)</option>
              <option value="wavelength">Comprimento de Onda (λ)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-val">Valor</label>
            <input id="wv-val" class="form-input" type="number" step="any" value="100">
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-unit">Unidade</label>
            <select id="wv-unit" class="form-select">
              <option value="Hz">Hz</option>
              <option value="kHz">kHz</option>
              <option value="MHz" selected>MHz</option>
              <option value="GHz">GHz</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="wv-vel">Velocidade de Propagação <span class="form-unit">m/s</span></label>
            <input id="wv-vel" class="form-input mono" type="number" step="any" value="299792458">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Calcular</button>
          <button type="button" class="btn btn-secondary btn-sm wv-preset" data-v="299792458">Luz no vácuo</button>
          <button type="button" class="btn btn-secondary btn-sm wv-preset" data-v="343">Som no ar (20°C)</button>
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
            <div class="result-metric"><div class="result-metric-label">Frequência (f)</div><div class="result-metric-value">${formatNumber(r.freqHz, 4)} Hz</div></div>
            <div class="result-metric"><div class="result-metric-label">Período (T)</div><div class="result-metric-value">${r.periodS} s</div></div>
            <div class="result-metric"><div class="result-metric-label">Comprimento de Onda (λ)</div><div class="result-metric-value">${r.wavelengthM} m</div></div>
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
      <h2 style="margin-top:0;">Conversor de Pressão</h2>
      <div class="form-grid">
        <div class="form-group"><label class="form-label" for="pr-v">Valor</label><input id="pr-v" class="form-input" type="number" step="any" value="1"></div>
        <div class="form-group"><label class="form-label" for="pr-f">De</label><select id="pr-f" class="form-select">${opts}</select></div>
        <div class="form-group"><label class="form-label" for="pr-t">Para</label><select id="pr-t" class="form-select">${opts}</select></div>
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
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Resultado</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${txt}</div></div>`;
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
      <h2 style="margin-top:0;">Conversor de Energia</h2>
      <div class="form-grid">
        <div class="form-group"><label class="form-label" for="eg-v">Valor</label><input id="eg-v" class="form-input" type="number" step="any" value="1"></div>
        <div class="form-group"><label class="form-label" for="eg-f">De</label><select id="eg-f" class="form-select">${opts}</select></div>
        <div class="form-group"><label class="form-label" for="eg-t">Para</label><select id="eg-t" class="form-select">${opts}</select></div>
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
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Resultado</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${txt}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  };
  ['#eg-v', '#eg-f', '#eg-t'].forEach((s) => el.querySelector(s).addEventListener('input', update));
  update();
}
