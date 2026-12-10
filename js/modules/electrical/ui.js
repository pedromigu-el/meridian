// MERIDIAN Electrical Module UI
import {
  calcOhm,
  calcPower,
  calcEnergyCost,
  calcVoltageDrop,
  calcResistors,
  calcCapacitors,
  calcVoltageDivider,
  convertMotorPower,
  calcMotorSpeed,
  calcMotorCurrent
} from './calc.js';
import { sizeConductor } from './sizing.js';
import { getTechnicalTables, getReliabilityLabel } from '../../data/electrical-tables.js';
import { formatNumber, escapeHtml, copyToClipboard, normalizeText } from '../../core/utils.js';
import { t, L, getCurrencySymbol } from '../../core/i18n.js';
import { storage } from '../../core/storage.js';
import { renderMotorClosuresSection, renderMotorStartersSection } from './motors-diagrams.js';

const SUBTABS = [
  { id: 'calculators' },
  { id: 'tables' },
  { id: 'sizing' },
  { id: 'motors' },
  { id: 'closures' },
  { id: 'starters' },
  { id: 'electronics' },
  { id: 'formulas' }
];

const CALC_TOOL_INDEX = { ohm: 0, power: 1, energy: 2, vdrop: 3 };

export function renderElectricalModule(container, initialSub = 'calculators', opts = {}) {
  const standalone = Boolean(opts.standalone);
  const isSingleCalc = Object.prototype.hasOwnProperty.call(CALC_TOOL_INDEX, initialSub);
  let activeSub = isSingleCalc ? 'calculators' : (SUBTABS.some((tb) => tb.id === initialSub) ? initialSub : 'calculators');

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="electrical-banner">
      <div>
        <span class="electrical-badge">${escapeHtml(t('electrical.badge'))}</span>
        <h1 class="page-title" style="margin-top:8px;">${escapeHtml(t('electrical.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('electrical.subtitle'))}</p>
      </div>
    </div>
    <div class="tabs-bar" id="elec-tabs">
      ${SUBTABS.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeSub ? 'active' : ''}" data-sub="${tb.id}">${escapeHtml(t(`electrical.tabs.${tb.id}`))}</button>`).join('')}
    </div>`}
    <div id="elec-sub-content"></div>
  `;

  const subContent = container.querySelector('#elec-sub-content');
  const tabsEl = container.querySelector('#elec-tabs');

  function loadSub(subId) {
    activeSub = subId;
    tabsEl?.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.sub === subId);
    });
    if (subId === 'calculators') {
      renderCalculators(subContent);
      if (standalone && isSingleCalc) {
        const keepIdx = CALC_TOOL_INDEX[initialSub];
        subContent.querySelectorAll('section.panel').forEach((sec, idx) => {
          if (idx !== keepIdx) sec.classList.add('hidden');
        });
      }
    }
    else if (subId === 'tables') renderTables(subContent);
    else if (subId === 'sizing') renderSizing(subContent);
    else if (subId === 'motors') renderMotors(subContent);
    else if (subId === 'closures') renderMotorClosuresSection(subContent);
    else if (subId === 'starters') renderMotorStartersSection(subContent);
    else if (subId === 'electronics') renderElectronics(subContent);
    else if (subId === 'formulas') renderFormulas(subContent);
  }

  tabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) loadSub(btn.dataset.sub);
  });

  loadSub(activeSub);
}

function renderResultCard(targetEl, { label, mainValue, metrics = [], formula, explanation, copyText }) {
  targetEl.innerHTML = `
    <div class="result-box success">
      <div class="result-header">
        <span class="result-label">${escapeHtml(label)}</span>
        <button type="button" class="btn btn-secondary btn-sm copy-res-btn">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button>
      </div>
      <div class="result-value">${escapeHtml(mainValue)}</div>
      ${metrics.length ? `<div class="result-grid">${metrics.map((m) => `
        <div class="result-metric">
          <div class="result-metric-label">${escapeHtml(m.label)}</div>
          <div class="result-metric-value">${escapeHtml(m.value)}</div>
        </div>
      `).join('')}</div>` : ''}
      ${formula ? `<div class="formula-bar">${escapeHtml(L('Fórmula:', 'Formula:', 'Fórmula:'))} ${escapeHtml(formula)}</div>` : ''}
      ${explanation ? `<p class="result-explanation">${escapeHtml(explanation)}</p>` : ''}
    </div>
  `;
  targetEl.querySelector('.copy-res-btn')?.addEventListener('click', () => {
    copyToClipboard(copyText || mainValue);
  });
}

function renderErrorCard(targetEl, message) {
  targetEl.innerHTML = `<div class="result-box error"><strong>${escapeHtml(L('Erro de validação:', 'Validation error:', 'Error de validación:'))}</strong> ${escapeHtml(message)}</div>`;
}

// 1. CALCULADORAS ELÉTRICAS
function renderCalculators(el) {
  const sym = getCurrencySymbol();

  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <!-- Lei de Ohm -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Lei de Ohm (V, I, R)', "Ohm's Law (V, I, R)", 'Ley de Ohm (V, I, R)'))}</h2>
        <form id="form-ohm">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="ohm-target">${escapeHtml(L('Calcular grandeza', 'Solve for', 'Calcular magnitud'))}</label>
              <select id="ohm-target" class="form-select">
                <option value="v">${escapeHtml(L('Tensão (V)', 'Voltage (V)', 'Tensión (V)'))}</option>
                <option value="i">${escapeHtml(L('Corrente (A)', 'Current (A)', 'Corriente (A)'))}</option>
                <option value="r">${escapeHtml(L('Resistência (Ω)', 'Resistance (Ω)', 'Resistencia (Ω)'))}</option>
              </select>
            </div>
            <div class="form-group" id="ohm-v-group">
              <label class="form-label" for="ohm-v">${escapeHtml(L('Tensão', 'Voltage', 'Tensión'))} <span class="form-unit">V</span></label>
              <input id="ohm-v" class="form-input" type="number" step="any" placeholder="${escapeHtml(L('Ex: 220', 'e.g. 220', 'Ej.: 220'))}" value="220">
            </div>
            <div class="form-group" id="ohm-i-group">
              <label class="form-label" for="ohm-i">${escapeHtml(L('Corrente', 'Current', 'Corriente'))} <span class="form-unit">A</span></label>
              <input id="ohm-i" class="form-input" type="number" step="any" placeholder="${escapeHtml(L('Ex: 10', 'e.g. 10', 'Ej.: 10'))}" value="10">
            </div>
            <div class="form-group" id="ohm-r-group">
              <label class="form-label" for="ohm-r">${escapeHtml(L('Resistência', 'Resistance', 'Resistencia'))} <span class="form-unit">Ω</span></label>
              <input id="ohm-r" class="form-input" type="number" step="any" placeholder="${escapeHtml(L('Ex: 22', 'e.g. 22', 'Ej.: 22'))}" value="22">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Lei de Ohm', "Calculate Ohm's Law", 'Calcular Ley de Ohm'))}</button>
          </div>
        </form>
        <div id="res-ohm"></div>
      </section>

      <!-- Potência, Corrente e Resistência -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Potência Elétrica, Corrente e Resistência', 'Electrical Power, Current & Resistance', 'Potencia Eléctrica, Corriente y Resistencia'))}</h2>
        <form id="form-power">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pwr-system">${escapeHtml(L('Sistema', 'System', 'Sistema'))}</label>
              <select id="pwr-system" class="form-select">
                <option value="ac1">${escapeHtml(L('Monofásico / Bifásico CA', 'Single-Phase / Split-Phase AC', 'Monofásico / Bifásico CA'))}</option>
                <option value="three">${escapeHtml(L('Trifásico CA (equilibrado)', 'Three-Phase AC (balanced)', 'Trifásico CA (equilibrado)'))}</option>
                <option value="dc">${escapeHtml(L('Corrente Contínua (CC)', 'Direct Current (DC)', 'Corriente Continua (CC)'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-mode">${escapeHtml(L('Modo', 'Mode', 'Modo'))}</label>
              <select id="pwr-mode" class="form-select">
                <option value="from-current">${escapeHtml(L('Calcular Potência a partir da Corrente', 'Calculate Power from Current', 'Calcular Potencia a partir de la Corriente'))}</option>
                <option value="from-power">${escapeHtml(L('Calcular Corrente a partir da Potência', 'Calculate Current from Power', 'Calcular Corriente a partir de la Potencia'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-v">${escapeHtml(L('Tensão', 'Voltage', 'Tensión'))} <span class="form-unit">V</span></label>
              <input id="pwr-v" class="form-input" type="number" step="any" value="220">
            </div>
            <div class="form-group" id="pwr-i-group">
              <label class="form-label" for="pwr-i">${escapeHtml(L('Corrente', 'Current', 'Corriente'))} <span class="form-unit">A</span></label>
              <input id="pwr-i" class="form-input" type="number" step="any" value="15">
            </div>
            <div class="form-group hidden" id="pwr-p-group">
              <label class="form-label" for="pwr-p">${escapeHtml(L('Potência Ativa', 'Active Power', 'Potencia Activa'))} <span class="form-unit">W</span></label>
              <input id="pwr-p" class="form-input" type="number" step="any" value="5500">
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-pf">${escapeHtml(L('Fator de Potência', 'Power Factor', 'Factor de Potencia'))} <span class="form-unit">cos φ</span></label>
              <input id="pwr-pf" class="form-input" type="number" step="0.01" min="0.01" max="1" value="0.92">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Potência / Corrente', 'Calculate Power / Current', 'Calcular Potencia / Corriente'))}</button>
          </div>
        </form>
        <div id="res-power"></div>
      </section>

      <!-- Consumo e Custo -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Consumo e Custo de Energia Elétrica', 'Energy Consumption & Cost', 'Consumo y Coste de Energía Eléctrica'))}</h2>
        <form id="form-energy">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="en-p">${escapeHtml(L('Potência do Equipamento', 'Equipment Power', 'Potencia del Equipo'))} <span class="form-unit">W</span></label>
              <input id="en-p" class="form-input" type="number" step="any" value="1500">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-h">${escapeHtml(L('Uso Diário', 'Daily Use', 'Uso Diario'))} <span class="form-unit">${escapeHtml(L('h/dia', 'h/day', 'h/día'))}</span></label>
              <input id="en-h" class="form-input" type="number" step="any" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-d">${escapeHtml(L('Período', 'Period', 'Período'))} <span class="form-unit">${escapeHtml(L('dias', 'days', 'días'))}</span></label>
              <input id="en-d" class="form-input" type="number" step="1" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-t">${escapeHtml(L('Tarifa', 'Electricity Rate', 'Tarifa'))} <span class="form-unit">${escapeHtml(sym)}/kWh</span></label>
              <input id="en-t" class="form-input" type="number" step="0.01" value="0.85">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Consumo e Custo', 'Calculate Consumption & Cost', 'Calcular Consumo y Coste'))}</button>
          </div>
        </form>
        <div id="res-energy"></div>
      </section>

      <!-- Queda de Tensão -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Queda de Tensão em Condutores', 'Voltage Drop in Conductors', 'Caída de Tensión en Conductores'))}</h2>
        <form id="form-vdrop">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="vd-sys">${escapeHtml(L('Sistema', 'System', 'Sistema'))}</label>
              <select id="vd-sys" class="form-select">
                <option value="mono">${escapeHtml(L('Monofásico / Bifásico (2 cond.)', 'Single-Phase / Split-Phase (2 cond.)', 'Monofásico / Bifásico (2 cond.)'))}</option>
                <option value="three">${escapeHtml(L('Trifásico (3 cond.)', 'Three-Phase (3 cond.)', 'Trifásico (3 cond.)'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-mat">${escapeHtml(L('Material', 'Material', 'Material'))}</label>
              <select id="vd-mat" class="form-select">
                <option value="cu">${escapeHtml(L('Cobre (ρ = 0,0172 Ω·mm²/m)', 'Copper (ρ = 0.0172 Ω·mm²/m)', 'Cobre (ρ = 0,0172 Ω·mm²/m)'))}</option>
                <option value="al">${escapeHtml(L('Alumínio (ρ = 0,0282 Ω·mm²/m)', 'Aluminum (ρ = 0.0282 Ω·mm²/m)', 'Aluminio (ρ = 0,0282 Ω·mm²/m)'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-v">${escapeHtml(L('Tensão Nominal', 'Nominal Voltage', 'Tensión Nominal'))} <span class="form-unit">V</span></label>
              <input id="vd-v" class="form-input" type="number" step="any" value="220">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-i">${escapeHtml(L('Corrente', 'Current', 'Corriente'))} <span class="form-unit">A</span></label>
              <input id="vd-i" class="form-input" type="number" step="any" value="25">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-l">${escapeHtml(L('Comprimento (ida)', 'One-Way Length', 'Longitud (ida)'))} <span class="form-unit">m</span></label>
              <input id="vd-l" class="form-input" type="number" step="any" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-s">${escapeHtml(L('Seção do Cabo', 'Cable Cross-Section', 'Sección del Cable'))} <span class="form-unit">mm²</span></label>
              <input id="vd-s" class="form-input" type="number" step="any" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-pf">${escapeHtml(L('Fator de Potência', 'Power Factor', 'Factor de Potencia'))} <span class="form-unit">cos φ</span></label>
              <input id="vd-pf" class="form-input" type="number" step="0.01" value="1">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Queda de Tensão', 'Calculate Voltage Drop', 'Calcular Caída de Tensión'))}</button>
          </div>
        </form>
        <div id="res-vdrop"></div>
      </section>
    </div>
  `;

  // Ohm dynamic fields
  const ohmTarget = el.querySelector('#ohm-target');
  function syncOhmFields() {
    const tgt = ohmTarget.value;
    el.querySelector('#ohm-v-group').classList.toggle('hidden', tgt === 'v');
    el.querySelector('#ohm-i-group').classList.toggle('hidden', tgt === 'i');
    el.querySelector('#ohm-r-group').classList.toggle('hidden', tgt === 'r');
  }
  ohmTarget.addEventListener('change', syncOhmFields);
  syncOhmFields();

  el.querySelector('#form-ohm').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-ohm');
    try {
      const r = calcOhm({
        target: ohmTarget.value,
        v: el.querySelector('#ohm-v').value,
        i: el.querySelector('#ohm-i').value,
        r: el.querySelector('#ohm-r').value
      });
      renderResultCard(resEl, {
        label: r.label,
        mainValue: `${formatNumber(r.value, 4)} ${r.unit}`,
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-ohm', `${r.label}: ${formatNumber(r.value, 4)} ${r.unit}`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  // Power dynamic fields
  const pwrMode = el.querySelector('#pwr-mode');
  pwrMode.addEventListener('change', () => {
    const fromP = pwrMode.value === 'from-power';
    el.querySelector('#pwr-i-group').classList.toggle('hidden', fromP);
    el.querySelector('#pwr-p-group').classList.toggle('hidden', !fromP);
  });

  el.querySelector('#form-power').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-power');
    try {
      const r = calcPower({
        system: el.querySelector('#pwr-system').value,
        mode: pwrMode.value,
        voltage: el.querySelector('#pwr-v').value,
        current: el.querySelector('#pwr-i').value,
        power: el.querySelector('#pwr-p').value,
        pf: el.querySelector('#pwr-pf').value
      });
      const main = pwrMode.value === 'from-power'
        ? `${formatNumber(r.I, 3)} A`
        : `${formatNumber(r.P, 2)} W`;
      renderResultCard(resEl, {
        label: pwrMode.value === 'from-power'
          ? L('Corrente Calculada', 'Calculated Current', 'Corriente Calculada')
          : L('Potência Ativa (P)', 'Active Power (P)', 'Potencia Activa (P)'),
        mainValue: main,
        metrics: [
          { label: L('Potência Ativa (P)', 'Active Power (P)', 'Potencia Activa (P)'), value: `${formatNumber(r.P, 2)} W` },
          { label: L('Potência Aparente (S)', 'Apparent Power (S)', 'Potencia Aparente (S)'), value: `${formatNumber(r.S, 2)} VA` },
          { label: L('Potência Reativa (Q)', 'Reactive Power (Q)', 'Potencia Reactiva (Q)'), value: `${formatNumber(r.Q, 2)} var` },
          { label: L('Corrente (I)', 'Current (I)', 'Corriente (I)'), value: `${formatNumber(r.I, 3)} A` },
          { label: L('Resistência Eq. (R)', 'Eq. Resistance (R)', 'Resistencia Eq. (R)'), value: `${formatNumber(r.R, 2)} Ω` }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-power', `${main} (${formatNumber(r.P, 1)} W)`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  // Energy
  el.querySelector('#form-energy').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-energy');
    try {
      const cur = getCurrencySymbol();
      const r = calcEnergyCost({
        powerW: el.querySelector('#en-p').value,
        hoursPerDay: el.querySelector('#en-h').value,
        days: el.querySelector('#en-d').value,
        tariff: el.querySelector('#en-t').value
      });
      renderResultCard(resEl, {
        label: L('Custo Estimado no Período', 'Estimated Period Cost', 'Coste Estimado en el Período'),
        mainValue: `${cur} ${formatNumber(r.costTotal, 2)}`,
        metrics: [
          {
            label: L('Consumo Diário', 'Daily Consumption', 'Consumo Diario'),
            value: `${formatNumber(r.kwhDay, 3)} ${L('kWh/dia', 'kWh/day', 'kWh/día')}`
          },
          {
            label: L('Consumo Total', 'Total Consumption', 'Consumo Total'),
            value: `${formatNumber(r.kwhTotal, 3)} kWh`
          }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-energy', `${formatNumber(r.kwhTotal, 2)} kWh — ${cur} ${formatNumber(r.costTotal, 2)}`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  // Voltage drop
  el.querySelector('#form-vdrop').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-vdrop');
    try {
      const r = calcVoltageDrop({
        system: el.querySelector('#vd-sys').value,
        material: el.querySelector('#vd-mat').value,
        voltage: el.querySelector('#vd-v').value,
        current: el.querySelector('#vd-i').value,
        lengthM: el.querySelector('#vd-l').value,
        sectionMm2: el.querySelector('#vd-s').value,
        pf: el.querySelector('#vd-pf').value
      });
      const statusTxt = r.status === 'ok'
        ? L('Dentro do limite típico de 4% (NBR 5410)', 'Within the typical 4% limit (ABNT NBR 5410)', 'Dentro del límite típico del 4% (ABNT NBR 5410)')
        : r.status === 'warn'
          ? L('Atenção: entre 4% e 5% (excede limite de circuito terminal)', 'Warning: between 4% and 5% (exceeds branch circuit limit)', 'Atención: entre 4% y 5% (supera el límite de circuito terminal)')
          : L('Acima de 5% — recomenda-se aumentar a seção do condutor', 'Above 5% — increasing conductor cross-section is recommended', 'Por encima del 5% — se recomienda aumentar la sección del conductor');
      renderResultCard(resEl, {
        label: L('Queda de Tensão Percentual', 'Percentage Voltage Drop', 'Caída de Tensión Porcentual'),
        mainValue: `${formatNumber(r.deltaVPct, 2)} %`,
        metrics: [
          { label: L('Queda Absoluta (ΔV)', 'Absolute Drop (ΔV)', 'Caída Absoluta (ΔV)'), value: `${formatNumber(r.deltaV, 3)} V` },
          { label: L('Tensão na Carga', 'Voltage at Load', 'Tensión en la Carga'), value: `${formatNumber(r.endVoltage, 2)} V` },
          { label: L('Avaliação', 'Assessment', 'Evaluación'), value: statusTxt }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-vdrop', `ΔV = ${formatNumber(r.deltaVPct, 2)}% (${formatNumber(r.deltaV, 2)} V)`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });
}

// 2. TABELAS TÉCNICAS
function renderTables(el) {
  const tables = getTechnicalTables();

  el.innerHTML = `
    <div class="panel" style="margin-bottom:18px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="tbl-search">${escapeHtml(L('Pesquisar nas tabelas técnicas', 'Search technical tables', 'Buscar en las tablas técnicas'))}</label>
          <input id="tbl-search" class="form-input" type="search" placeholder="${escapeHtml(L('Ex: NBR 5410, 2,5 mm², cobre, curva C, eletroduto...', 'e.g. NBR 5410, 2.5 mm², copper, curve C, conduit...', 'Ej.: NBR 5410, 2,5 mm², cobre, curva C, tubo...'))}">
        </div>
        <div class="form-group">
          <label class="form-label" for="tbl-reliability">${escapeHtml(L('Filtrar por confiabilidade', 'Filter by reliability', 'Filtrar por fiabilidad'))}</label>
          <select id="tbl-reliability" class="form-select">
            <option value="all">${escapeHtml(L('Todas as classificações', 'All classifications', 'Todas las clasificaciones'))}</option>
            <option value="normative">${escapeHtml(getReliabilityLabel('normative').label)}</option>
            <option value="manufacturer">${escapeHtml(getReliabilityLabel('manufacturer').label)}</option>
            <option value="reference">${escapeHtml(getReliabilityLabel('reference').label)}</option>
            <option value="didactic">${escapeHtml(getReliabilityLabel('didactic').label)}</option>
            <option value="pending">${escapeHtml(getReliabilityLabel('pending').label)}</option>
          </select>
        </div>
      </div>
    </div>
    <div id="tables-list" style="display:grid; gap:18px;"></div>
  `;

  const searchInput = el.querySelector('#tbl-search');
  const relSelect = el.querySelector('#tbl-reliability');
  const listEl = el.querySelector('#tables-list');

  function paint() {
    const q = normalizeText(searchInput.value.trim());
    const rel = relSelect.value;

    const filtered = tables.filter((tbl) => {
      if (rel !== 'all' && tbl.reliability !== rel) return false;
      if (!q) return true;
      const blob = normalizeText([tbl.title, tbl.source, tbl.tableRef, tbl.conditions, tbl.notes, ...tbl.columns, ...tbl.rows.flat()].join(' '));
      return blob.includes(q);
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="panel text-secondary">${escapeHtml(L('Nenhuma tabela encontrada para os filtros aplicados.', 'No tables found matching the applied filters.', 'No se encontraron tablas para los filtros aplicados.'))}</div>`;
      return;
    }

    const srcLabel = L('Fonte:', 'Source:', 'Fuente:');
    const refLabel = L('Ref.:', 'Ref.:', 'Ref.:');
    const unitLabel = L('Unidades:', 'Units:', 'Unidades:');
    const revLabel = L('Revisão:', 'Reviewed:', 'Revisión:');
    const condLabel = L('Condições:', 'Conditions:', 'Condiciones:');
    const obsLabel = L('Obs.:', 'Note:', 'Nota:');

    listEl.innerHTML = filtered.map((tbl) => {
      const meta = getReliabilityLabel(tbl.reliability);
      return `
        <section class="panel">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
            <h3 style="margin:0;">${escapeHtml(tbl.title)}</h3>
            <span class="badge ${meta.badgeClass}">${escapeHtml(meta.label)}</span>
          </div>
          <div class="table-meta-bar">
            <span><strong>${escapeHtml(srcLabel)}</strong> ${escapeHtml(tbl.source)}</span>
            <span><strong>${escapeHtml(refLabel)}</strong> ${escapeHtml(tbl.tableRef)}</span>
            <span><strong>${escapeHtml(unitLabel)}</strong> ${escapeHtml(tbl.units)}</span>
            <span><strong>${escapeHtml(revLabel)}</strong> ${escapeHtml(tbl.reviewedAt)}</span>
          </div>
          <p class="text-sm text-secondary" style="margin:0 0 12px;"><strong>${escapeHtml(condLabel)}</strong> ${escapeHtml(tbl.conditions)}</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${tbl.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
          <p class="text-xs text-muted" style="margin:10px 0 0;"><strong>${escapeHtml(obsLabel)}</strong> ${escapeHtml(tbl.notes)}</p>
        </section>
      `;
    }).join('');
  }

  searchInput.addEventListener('input', paint);
  relSelect.addEventListener('change', paint);
  paint();
}

// 3. DIMENSIONAMENTO PRELIMINAR DE CONDUTORES
function renderSizing(el) {
  el.innerHTML = `
    <section class="panel">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
        <h2 style="margin:0;">${escapeHtml(L('Dimensionamento Preliminar de Condutores (NBR 5410)', 'Preliminary Conductor Sizing (ABNT NBR 5410)', 'Dimensionamiento Preliminar de Conductores (ABNT NBR 5410)'))}</h2>
        <span class="badge badge-normative">${escapeHtml(L('Critérios ABNT NBR 5410:2004', 'ABNT NBR 5410:2004 Criteria', 'Criterios ABNT NBR 5410:2004'))}</span>
      </div>
      <div class="alert alert-warning" style="margin-top:0; margin-bottom:16px;">
        <strong>${escapeHtml(L('Aviso Técnico Obrigatório:', 'Mandatory Technical Notice:', 'Aviso Técnico Obligatorio:'))}</strong> ${escapeHtml(L(
          'Esta ferramenta realiza dimensionamento preliminar de apoio (capacidade de condução, fatores de correção, seção mínima, queda de tensão e proteção contra sobrecarga). Não substitui o projeto elétrico completo (curto-circuito, contatos indiretos, harmônicas) nem a verificação de profissional habilitado (CREA/CFT).',
          'This tool performs preliminary reference sizing (ampacity, correction factors, minimum section, voltage drop, and overload protection). It does not replace a full electrical design (short-circuit, indirect contact, harmonics) or verification by a licensed engineer.',
          'Esta herramienta realiza un dimensionamiento preliminar de apoyo (intensidad admisible, factores de corrección, sección mínima, caída de tensión y protección contra sobrecarga). No sustituye el proyecto eléctrico completo (cortocircuito, contactos indirectos, armónicos) ni la verificación de un profesional habilitado.'
        ))}
      </div>
      <form id="form-sizing">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="sz-power">${escapeHtml(L('Potência Ativa', 'Active Power', 'Potencia Activa'))} <span class="form-unit">W</span></label>
            <input id="sz-power" class="form-input" type="number" step="any" value="5500">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-voltage">${escapeHtml(L('Tensão Nominal', 'Nominal Voltage', 'Tensión Nominal'))} <span class="form-unit">V</span></label>
            <input id="sz-voltage" class="form-input" type="number" step="any" value="220">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-supply">${escapeHtml(L('Alimentação', 'Supply System', 'Alimentación'))}</label>
            <select id="sz-supply" class="form-select">
              <option value="mono">${escapeHtml(L('Monofásico (F+N)', 'Single-Phase (L+N)', 'Monofásico (F+N)'))}</option>
              <option value="bi" selected>${escapeHtml(L('Bifásico (F+F)', 'Split-Phase / Two-Phase (L+L)', 'Bifásico (F+F)'))}</option>
              <option value="tri">${escapeHtml(L('Trifásico (3F / 3F+N)', 'Three-Phase (3L / 3L+N)', 'Trifásico (3F / 3F+N)'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-type">${escapeHtml(L('Tipo de Circuito', 'Circuit Type', 'Tipo de Circuito'))}</label>
            <select id="sz-type" class="form-select">
              <option value="power" selected>${escapeHtml(L('Força / Tomadas (mín. 2,5 mm²)', 'Power / Outlets (min. 2.5 mm²)', 'Fuerza / Tomas (mín. 2,5 mm²)'))}</option>
              <option value="lighting">${escapeHtml(L('Iluminação (mín. 1,5 mm²)', 'Lighting (min. 1.5 mm²)', 'Alumbrado (mín. 1,5 mm²)'))}</option>
              <option value="control">${escapeHtml(L('Controle / Sinalização', 'Control / Signaling', 'Control / Señalización'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-length">${escapeHtml(L('Comprimento', 'Length', 'Longitud'))} <span class="form-unit">m</span></label>
            <input id="sz-length" class="form-input" type="number" step="any" value="20">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-mat">${escapeHtml(L('Material do Condutor', 'Conductor Material', 'Material del Conductor'))}</label>
            <select id="sz-mat" class="form-select">
              <option value="cu" selected>${escapeHtml(L('Cobre (Cu)', 'Copper (Cu)', 'Cobre (Cu)'))}</option>
              <option value="al">${escapeHtml(L('Alumínio (Al)', 'Aluminum (Al)', 'Aluminio (Al)'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-ins">${escapeHtml(L('Isolação', 'Insulation', 'Aislamiento'))}</label>
            <select id="sz-ins" class="form-select">
              <option value="PVC" selected>PVC (70 °C)</option>
              <option value="XLPE">EPR / XLPE (90 °C)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-method">${escapeHtml(L('Método de Instalação', 'Installation Method', 'Método de Instalación'))}</label>
            <select id="sz-method" class="form-select">
              <option value="B1" selected>${escapeHtml(L('B1 — Eletroduto embutido/aparente (cond. isolados)', 'B1 — Embedded/surface conduit (insulated cond.)', 'B1 — Tubo empotrado/visto (cond. aislados)'))}</option>
              <option value="B2">${escapeHtml(L('B2 — Cabo multipolar em eletroduto', 'B2 — Multicore cable in conduit', 'B2 — Cable multiconductor bajo tubo'))}</option>
              <option value="C">${escapeHtml(L('C — Cabos sobre parede/teto', 'C — Cables clipped on wall/ceiling', 'C — Cables fijados sobre pared/techo'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-cond">${escapeHtml(L('Condutores Carregados', 'Loaded Conductors', 'Conductores Cargados'))}</label>
            <select id="sz-cond" class="form-select">
              <option value="2" selected>${escapeHtml(L('2 condutores', '2 conductors', '2 conductores'))}</option>
              <option value="3">${escapeHtml(L('3 condutores', '3 conductors', '3 conductores'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-temp">${escapeHtml(L('Temperatura Ambiente', 'Ambient Temperature', 'Temperatura Ambiente'))} <span class="form-unit">°C</span></label>
            <select id="sz-temp" class="form-select">
              ${[10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((temp) => `<option value="${temp}" ${temp === 30 ? 'selected' : ''}>${temp} °C</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-group">${escapeHtml(L('Circuitos Agrupados', 'Grouped Circuits', 'Circuitos Agrupados'))}</label>
            <select id="sz-group" class="form-select">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option value="${n}" ${n === 1 ? 'selected' : ''}>${escapeHtml(L(`${n} circuito(s)`, `${n} ${n === 1 ? 'circuit' : 'circuits'}`, `${n} ${n === 1 ? 'circuito' : 'circuitos'}`))}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-pf">${escapeHtml(L('Fator de Potência', 'Power Factor', 'Factor de Potencia'))} <span class="form-unit">cos φ</span></label>
            <input id="sz-pf" class="form-input" type="number" step="0.01" min="0.01" max="1" value="1">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">${escapeHtml(L('Dimensionar Condutor', 'Size Conductor', 'Dimensionar Conductor'))}</button>
        </div>
      </form>
      <div id="res-sizing"></div>
    </section>
  `;

  el.querySelector('#form-sizing').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-sizing');
    try {
      const r = sizeConductor({
        powerW: el.querySelector('#sz-power').value,
        voltage: el.querySelector('#sz-voltage').value,
        supplySystem: el.querySelector('#sz-supply').value,
        circuitType: el.querySelector('#sz-type').value,
        lengthM: el.querySelector('#sz-length').value,
        material: el.querySelector('#sz-mat').value,
        insulation: el.querySelector('#sz-ins').value,
        installMethod: el.querySelector('#sz-method').value,
        loadedConductors: Number(el.querySelector('#sz-cond').value),
        ambientTemp: Number(el.querySelector('#sz-temp').value),
        groupedCircuits: Number(el.querySelector('#sz-group').value),
        pf: el.querySelector('#sz-pf').value
      });

      const warnBadge = L('ATENÇÃO', 'WARNING', 'ATENCIÓN');
      const stepsHtml = `
        <div class="sizing-steps">
          ${r.steps.map((s) => `
            <div class="sizing-step">
              <div><strong>${escapeHtml(s.title)}</strong><div class="text-secondary">${escapeHtml(s.detail)}</div></div>
              <span class="sizing-step-status ${s.status}">${s.status === 'ok' ? 'OK' : escapeHtml(warnBadge)}</span>
            </div>
          `).join('')}
        </div>
      `;

      if (!r.conclusive) {
        resEl.innerHTML = `
          <div class="result-box error">
            <strong>${escapeHtml(L('Recomendação não conclusiva', 'Inconclusive recommendation', 'Recomendación no concluyente'))}</strong>
            <p style="margin:8px 0 0;">${escapeHtml(r.reason)}</p>
            ${stepsHtml}
          </div>
        `;
        return;
      }

      const copperTxt = L('Cobre', 'Copper', 'Cobre');
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(L('Seção Preliminar Calculada', 'Calculated Preliminary Section', 'Sección Preliminar Calculada'))}</span>
            <button type="button" class="btn btn-secondary btn-sm copy-sz-btn">${escapeHtml(L('Copiar Resumo', 'Copy Summary', 'Copiar Resumen'))}</button>
          </div>
          <div class="result-value">${formatNumber(r.section, 1)} mm² (${escapeHtml(copperTxt)})</div>
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Corrente de Projeto (IB)', 'Design Current (IB)', 'Corriente de Diseño (IB)'))}</div><div class="result-metric-value">${formatNumber(r.ib, 2)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Capacidade Tabelada (Iz)', 'Tabulated Ampacity (Iz)', 'Capacidad Tabulada (Iz)'))}</div><div class="result-metric-value">${formatNumber(r.izTab, 1)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L("Capacidade Corrigida (Iz')", "Corrected Ampacity (Iz')", "Capacidad Corregida (Iz')"))}</div><div class="result-metric-value">${formatNumber(r.izCorr, 2)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Queda de Tensão (ΔV)', 'Voltage Drop (ΔV)', 'Caída de Tensión (ΔV)'))}</div><div class="result-metric-value">${formatNumber(r.deltaVPct, 2)}% (${formatNumber(r.deltaV, 2)} V)</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Disjuntor Compatível', 'Compatible Breaker', 'Interruptor Compatible'))}</div><div class="result-metric-value">${r.breaker ? `${r.breaker} A` : escapeHtml(L('Verificar seção', 'Check cross-section', 'Verificar sección'))}</div></div>
          </div>
          <p class="result-explanation">${escapeHtml(r.justification)}</p>
          ${stepsHtml}
        </div>
      `;
      resEl.querySelector('.copy-sz-btn')?.addEventListener('click', () => {
        copyToClipboard(L(
          `Dimensionamento Preliminar MERIDIAN: ${r.section} mm² | IB=${r.ib} A | Iz'=${r.izCorr} A | ΔV=${r.deltaVPct}% | Disjuntor=${r.breaker || 'N/D'} A`,
          `MERIDIAN Preliminary Sizing: ${r.section} mm² | IB=${r.ib} A | Iz'=${r.izCorr} A | ΔV=${r.deltaVPct}% | Breaker=${r.breaker || 'N/A'} A`,
          `Dimensionamiento Preliminar MERIDIAN: ${r.section} mm² | IB=${r.ib} A | Iz'=${r.izCorr} A | ΔV=${r.deltaVPct}% | Interruptor=${r.breaker || 'N/D'} A`
        ));
      });
      storage.addHistory('elec-sizing', `${r.section} mm² (IB=${r.ib} A, ΔV=${r.deltaVPct}%)`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });
}

// 4. MOTORES ELÉTRICOS
function renderMotors(el) {
  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Conversão de Potência (CV, HP, kW, W)', 'Motor Power Conversion (CV, HP, kW, W)', 'Conversión de Potencia (CV, HP, kW, W)'))}</h2>
        <form id="form-mpower">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="mp-val">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label>
              <input id="mp-val" class="form-input" type="number" step="any" value="5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mp-unit">${escapeHtml(L('Unidade', 'Unit', 'Unidad'))}</label>
              <select id="mp-unit" class="form-select">
                <option value="cv">${escapeHtml(L('CV (Cavalo-vapor)', 'CV (Metric Horsepower)', 'CV (Caballo de vapor)'))}</option>
                <option value="hp">${escapeHtml(L('HP (Horsepower)', 'HP (Mechanical Horsepower)', 'HP (Horsepower)'))}</option>
                <option value="kw">${escapeHtml(L('kW (Quilowatt)', 'kW (Kilowatt)', 'kW (Kilovatio)'))}</option>
                <option value="w">${escapeHtml(L('W (Watt)', 'W (Watt)', 'W (Vatio)'))}</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Converter', 'Convert', 'Convertir'))}</button></div>
        </form>
        <div id="res-mpower"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Frequência, Rotação Síncrona e Escorregamento', 'Frequency, Synchronous Speed & Slip', 'Frecuencia, Velocidad Síncrona y Deslizamiento'))}</h2>
        <form id="form-mspeed">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="ms-freq">${escapeHtml(L('Frequência', 'Frequency', 'Frecuencia'))} <span class="form-unit">Hz</span></label>
              <input id="ms-freq" class="form-input" type="number" step="any" value="60">
            </div>
            <div class="form-group">
              <label class="form-label" for="ms-poles">${escapeHtml(L('Número de Polos', 'Number of Poles', 'Número de Polos'))}</label>
              <select id="ms-poles" class="form-select">
                ${[2, 4, 6, 8, 10, 12].map((p) => `<option value="${p}" ${p === 4 ? 'selected' : ''}>${escapeHtml(L(`${p} polos`, `${p} poles`, `${p} polos`))}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="ms-rpm">${escapeHtml(L('Rotação Nominal do Rotor (opcional)', 'Rated Rotor Speed (optional)', 'Velocidad Nominal del Rotor (opcional)'))} <span class="form-unit">rpm</span></label>
              <input id="ms-rpm" class="form-input" type="number" step="any" value="1740">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Rotação e Escorregamento', 'Calculate Speed & Slip', 'Calcular Velocidad y Deslizamiento'))}</button></div>
        </form>
        <div id="res-mspeed"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Corrente Nominal de Motor Elétrico', 'Electric Motor Nominal Current', 'Corriente Nominal de Motor Eléctrico'))}</h2>
        <form id="form-mcurr">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="mc-p">${escapeHtml(L('Potência Mecânica', 'Mechanical Power', 'Potencia Mecánica'))}</label>
              <input id="mc-p" class="form-input" type="number" step="any" value="5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-u">${escapeHtml(L('Unidade', 'Unit', 'Unidad'))}</label>
              <select id="mc-u" class="form-select">
                <option value="cv">CV</option>
                <option value="hp">HP</option>
                <option value="kw">kW</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-v">${escapeHtml(L('Tensão', 'Voltage', 'Tensión'))} <span class="form-unit">V</span></label>
              <input id="mc-v" class="form-input" type="number" step="any" value="380">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-sys">${escapeHtml(L('Sistema', 'System', 'Sistema'))}</label>
              <select id="mc-sys" class="form-select">
                <option value="three" selected>${escapeHtml(L('Trifásico', 'Three-Phase', 'Trifásico'))}</option>
                <option value="mono">${escapeHtml(L('Monofásico', 'Single-Phase', 'Monofásico'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-eta">${escapeHtml(L('Rendimento', 'Efficiency', 'Rendimiento'))} <span class="form-unit">%</span></label>
              <input id="mc-eta" class="form-input" type="number" step="0.1" value="89.5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-pf">${escapeHtml(L('Fator de Potência', 'Power Factor', 'Factor de Potencia'))} <span class="form-unit">cos φ</span></label>
              <input id="mc-pf" class="form-input" type="number" step="0.01" value="0.85">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Corrente do Motor', 'Calculate Motor Current', 'Calcular Corriente del Motor'))}</button></div>
        </form>
        <div id="res-mcurr"></div>
      </section>
    </div>
  `;

  el.querySelector('#form-mpower').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-mpower');
    try {
      const r = convertMotorPower(el.querySelector('#mp-val').value, el.querySelector('#mp-unit').value);
      renderResultCard(resEl, {
        label: L('Conversão de Potência', 'Power Conversion', 'Conversión de Potencia'),
        mainValue: `${formatNumber(r.kw, 4)} kW`,
        metrics: [
          { label: 'CV', value: `${formatNumber(r.cv, 4)} CV` },
          { label: 'HP', value: `${formatNumber(r.hp, 4)} HP` },
          { label: L('Watts', 'Watts', 'Vatios'), value: `${formatNumber(r.w, 2)} W` }
        ],
        formula: r.formula
      });
      storage.addHistory('elec-motors', `${formatNumber(r.cv, 2)} CV = ${formatNumber(r.kw, 2)} kW`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  el.querySelector('#form-mspeed').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-mspeed');
    try {
      const r = calcMotorSpeed({
        freqHz: el.querySelector('#ms-freq').value,
        poles: el.querySelector('#ms-poles').value,
        rotorRpm: el.querySelector('#ms-rpm').value
      });
      renderResultCard(resEl, {
        label: L('Rotação Síncrona (ns)', 'Synchronous Speed (ns)', 'Velocidad Síncrona (ns)'),
        mainValue: `${formatNumber(r.ns, 0)} rpm`,
        metrics: r.slipPct !== null
          ? [{ label: L('Escorregamento (s)', 'Slip (s)', 'Deslizamiento (s)'), value: `${formatNumber(r.slipPct, 2)} %` }]
          : [],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-motors', `ns=${r.ns} rpm${r.slipPct !== null ? `, s=${r.slipPct}%` : ''}`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  el.querySelector('#form-mcurr').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-mcurr');
    try {
      const r = calcMotorCurrent({
        powerVal: el.querySelector('#mc-p').value,
        powerUnit: el.querySelector('#mc-u').value,
        voltage: el.querySelector('#mc-v').value,
        system: el.querySelector('#mc-sys').value,
        efficiencyPct: el.querySelector('#mc-eta').value,
        pf: el.querySelector('#mc-pf').value
      });
      renderResultCard(resEl, {
        label: L('Corrente Nominal Estimada (In)', 'Estimated Nominal Current (In)', 'Corriente Nominal Estimada (In)'),
        mainValue: `${formatNumber(r.currentA, 2)} A`,
        metrics: [
          { label: L('Potência Mecânica', 'Mechanical Power', 'Potencia Mecánica'), value: `${formatNumber(r.mechPowerW, 1)} W` },
          { label: L('Potência Elétrica Absorvida', 'Electrical Input Power', 'Potencia Eléctrica Absorbida'), value: `${formatNumber(r.elecPowerW, 1)} W` }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-motors', `Motor In = ${r.currentA} A`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });
}

// 5. ELETRÔNICA BÁSICA
function renderElectronics(el) {
  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Associação de Resistores (Série e Paralelo)', 'Resistor Association (Series & Parallel)', 'Asociación de Resistencias (Serie y Paralelo)'))}</h2>
        <form id="form-res">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="res-vals">${escapeHtml(L('Resistores separados por vírgula', 'Resistors separated by commas', 'Resistencias separadas por comas'))} <span class="form-unit">Ω</span></label>
              <input id="res-vals" class="form-input" type="text" value="100, 220, 330" placeholder="${escapeHtml(L('Ex: 100, 220, 330', 'e.g. 100, 220, 330', 'Ej.: 100, 220, 330'))}">
            </div>
            <div class="form-group">
              <label class="form-label" for="res-mode">${escapeHtml(L('Associação', 'Configuration', 'Asociación'))}</label>
              <select id="res-mode" class="form-select">
                <option value="series">${escapeHtml(L('Série', 'Series', 'Serie'))}</option>
                <option value="parallel">${escapeHtml(L('Paralelo', 'Parallel', 'Paralelo'))}</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Resistência Equivalente', 'Calculate Equivalent Resistance', 'Calcular Resistencia Equivalente'))}</button></div>
        </form>
        <div id="res-resistors"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Associação de Capacitores (Série e Paralelo)', 'Capacitor Association (Series & Parallel)', 'Asociación de Condensadores (Serie y Paralelo)'))}</h2>
        <form id="form-cap">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="cap-vals">${escapeHtml(L('Capacitores separados por vírgula', 'Capacitors separated by commas', 'Condensadores separados por comas'))} <span class="form-unit">µF</span></label>
              <input id="cap-vals" class="form-input" type="text" value="10, 22, 47" placeholder="${escapeHtml(L('Ex: 10, 22, 47', 'e.g. 10, 22, 47', 'Ej.: 10, 22, 47'))}">
            </div>
            <div class="form-group">
              <label class="form-label" for="cap-mode">${escapeHtml(L('Associação', 'Configuration', 'Asociación'))}</label>
              <select id="cap-mode" class="form-select">
                <option value="parallel">${escapeHtml(L('Paralelo', 'Parallel', 'Paralelo'))}</option>
                <option value="series">${escapeHtml(L('Série', 'Series', 'Serie'))}</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Capacitância Equivalente', 'Calculate Equivalent Capacitance', 'Calcular Capacidad Equivalente'))}</button></div>
        </form>
        <div id="res-capacitors"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Divisor de Tensão Resistivo', 'Resistive Voltage Divider', 'Divisor de Tensión Resistivo'))}</h2>
        <form id="form-vdiv">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="vdiv-in">${escapeHtml(L('Tensão de Entrada (Vin)', 'Input Voltage (Vin)', 'Tensión de Entrada (Vin)'))} <span class="form-unit">V</span></label>
              <input id="vdiv-in" class="form-input" type="number" step="any" value="12">
            </div>
            <div class="form-group">
              <label class="form-label" for="vdiv-r1">${escapeHtml(L('Resistor Superior (R1)', 'Upper Resistor (R1)', 'Resistencia Superior (R1)'))} <span class="form-unit">Ω</span></label>
              <input id="vdiv-r1" class="form-input" type="number" step="any" value="10000">
            </div>
            <div class="form-group">
              <label class="form-label" for="vdiv-r2">${escapeHtml(L('Resistor Inferior (R2)', 'Lower Resistor (R2)', 'Resistencia Inferior (R2)'))} <span class="form-unit">Ω</span></label>
              <input id="vdiv-r2" class="form-input" type="number" step="any" value="4700">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Divisor de Tensão', 'Calculate Voltage Divider', 'Calcular Divisor de Tensión'))}</button></div>
        </form>
        <div id="res-vdiv"></div>
      </section>
    </div>
  `;

  el.querySelector('#form-res').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-resistors');
    try {
      const vals = el.querySelector('#res-vals').value.split(',').map((s) => s.trim()).filter(Boolean);
      const r = calcResistors(vals, el.querySelector('#res-mode').value);
      renderResultCard(resEl, {
        label: L('Resistência Equivalente (Req)', 'Equivalent Resistance (Req)', 'Resistencia Equivalente (Req)'),
        mainValue: `${formatNumber(r.value, 4)} Ω`,
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-electronics', `Req = ${formatNumber(r.value, 3)} Ω`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  el.querySelector('#form-cap').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-capacitors');
    try {
      const vals = el.querySelector('#cap-vals').value.split(',').map((s) => s.trim()).filter(Boolean);
      const r = calcCapacitors(vals, el.querySelector('#cap-mode').value);
      renderResultCard(resEl, {
        label: L('Capacitância Equivalente (Ceq)', 'Equivalent Capacitance (Ceq)', 'Capacidad Equivalente (Ceq)'),
        mainValue: `${formatNumber(r.value, 4)} µF`,
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-electronics', `Ceq = ${formatNumber(r.value, 3)} µF`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });

  el.querySelector('#form-vdiv').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-vdiv');
    try {
      const r = calcVoltageDivider({
        vin: el.querySelector('#vdiv-in').value,
        r1: el.querySelector('#vdiv-r1').value,
        r2: el.querySelector('#vdiv-r2').value
      });
      renderResultCard(resEl, {
        label: L('Tensão de Saída (Vout)', 'Output Voltage (Vout)', 'Tensión de Salida (Vout)'),
        mainValue: `${formatNumber(r.vout, 4)} V`,
        metrics: [
          { label: L('Relação Vout/Vin', 'Vout/Vin Ratio', 'Relación Vout/Vin'), value: `${formatNumber(r.ratio, 2)} %` },
          { label: L('Corrente no Divisor', 'Divider Current', 'Corriente en el Divisor'), value: `${formatNumber(r.currentMa, 4)} mA` }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-electronics', `Vout = ${formatNumber(r.vout, 3)} V`);
    } catch (err) {
      renderErrorCard(resEl, err.message);
    }
  });
}

// 6. FÓRMULAS E REFERÊNCIAS
function renderFormulas(el) {
  const items = [
    {
      title: L('Lei de Ohm', "Ohm's Law", 'Ley de Ohm'),
      eq: 'V = R × I  |  I = V / R  |  R = V / I',
      desc: L(
        'Relação fundamental entre tensão (V), corrente (A) e resistência (Ω).',
        'Fundamental relationship between voltage (V), current (A), and resistance (Ω).',
        'Relación fundamental entre tensión (V), corriente (A) y resistencia (Ω).'
      )
    },
    {
      title: L('Potência Monofásica CA', 'Single-Phase AC Power', 'Potencia Monofásica CA'),
      eq: 'P = V × I × cos(φ)  |  S = V × I  |  Q = √(S² - P²)',
      desc: L(
        'Potência ativa (W), aparente (VA) e reativa (var).',
        'Active power (W), apparent power (VA), and reactive power (var).',
        'Potencia activa (W), aparente (VA) y reactiva (var).'
      )
    },
    {
      title: L('Potência Trifásica CA', 'Three-Phase AC Power', 'Potencia Trifásica CA'),
      eq: 'P = √3 × VL × IL × cos(φ)  |  S = √3 × VL × IL',
      desc: L(
        'Para sistemas trifásicos equilibrados com tensão de linha VL.',
        'For balanced three-phase systems with line-to-line voltage VL.',
        'Para sistemas trifásicos equilibrados con tensión de línea VL.'
      )
    },
    {
      title: L('Queda de Tensão (Mono / Tri)', 'Voltage Drop (1-Phase / 3-Phase)', 'Caída de Tensión (Mono / Tri)'),
      eq: 'ΔV(1F) = (2·ρ·L·I·cos φ)/S  |  ΔV(3F) = (√3·ρ·L·I·cos φ)/S',
      desc: L(
        'Aproximação resistiva para condutores de cobre (ρ=0,0172) ou alumínio (ρ=0,0282).',
        'Resistive approximation for copper (ρ=0.0172) or aluminum (ρ=0.0282) conductors.',
        'Aproximación resistiva para conductores de cobre (ρ=0,0172) o aluminio (ρ=0,0282).'
      )
    },
    {
      title: L('Rotação Síncrona e Escorregamento', 'Synchronous Speed & Slip', 'Velocidad Síncrona y Deslizamiento'),
      eq: 'ns = (120 × f) / p  |  s(%) = [(ns - n) / ns] × 100',
      desc: L(
        'Motores de indução CA, onde f é a frequência (Hz) e p o número de polos.',
        'AC induction motors, where f is frequency (Hz) and p is the number of poles.',
        'Motores de inducción CA, donde f es la frecuencia (Hz) y p es el número de polos.'
      )
    },
    {
      title: L('Coordenação de Proteção (NBR 5410)', 'Protection Coordination (ABNT NBR 5410)', 'Coordinación de Protección (ABNT NBR 5410)'),
      eq: "IB ≤ In ≤ Iz'",
      desc: L(
        "A corrente nominal do disjuntor (In) deve ficar entre a corrente de projeto (IB) e a capacidade corrigida do cabo (Iz').",
        "The breaker rated current (In) must lie between the design current (IB) and the cable's corrected ampacity (Iz').",
        "La corriente nominal del interruptor (In) debe situarse entre la corriente de diseño (IB) y la capacidad corregida del cable (Iz')."
      )
    }
  ];

  el.innerHTML = `
    <div class="card-grid">
      ${items.map((f) => `
        <div class="panel">
          <h3 style="margin:0 0 8px;">${escapeHtml(f.title)}</h3>
          <div class="formula-bar" style="margin-top:0;">${escapeHtml(f.eq)}</div>
          <p class="text-sm text-secondary" style="margin:10px 0 0;">${escapeHtml(f.desc)}</p>
        </div>
      `).join('')}
    </div>
  `;
}
