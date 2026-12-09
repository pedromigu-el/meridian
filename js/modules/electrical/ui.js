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
import { TECHNICAL_TABLES, RELIABILITY_LABELS } from '../../data/electrical-tables.js';
import { formatNumber, escapeHtml, copyToClipboard, normalizeText } from '../../core/utils.js';
import { t } from '../../core/i18n.js';
import { storage } from '../../core/storage.js';
import { renderMotorClosuresSection, renderMotorStartersSection } from './motors-diagrams.js';

const SUBTABS = [
  { id: 'calculators', label: 'Calculadoras' },
  { id: 'tables', label: 'Tabelas Técnicas' },
  { id: 'sizing', label: 'Dimensionamento' },
  { id: 'motors', label: 'Motores Elétricos' },
  { id: 'closures', label: 'Fechamentos de Motores' },
  { id: 'starters', label: 'Partidas de Motores' },
  { id: 'electronics', label: 'Eletrônica Básica' },
  { id: 'formulas', label: 'Fórmulas e Referências' }
];

const CALC_TOOL_INDEX = { ohm: 0, power: 1, energy: 2, vdrop: 3 };

export function renderElectricalModule(container, initialSub = 'calculators', opts = {}) {
  const standalone = Boolean(opts.standalone);
  const isSingleCalc = Object.prototype.hasOwnProperty.call(CALC_TOOL_INDEX, initialSub);
  let activeSub = isSingleCalc ? 'calculators' : (SUBTABS.some((t) => t.id === initialSub) ? initialSub : 'calculators');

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
        <button type="button" class="btn btn-secondary btn-sm copy-res-btn">Copiar</button>
      </div>
      <div class="result-value">${escapeHtml(mainValue)}</div>
      ${metrics.length ? `<div class="result-grid">${metrics.map((m) => `
        <div class="result-metric">
          <div class="result-metric-label">${escapeHtml(m.label)}</div>
          <div class="result-metric-value">${escapeHtml(m.value)}</div>
        </div>
      `).join('')}</div>` : ''}
      ${formula ? `<div class="formula-bar">Fórmula: ${escapeHtml(formula)}</div>` : ''}
      ${explanation ? `<p class="result-explanation">${escapeHtml(explanation)}</p>` : ''}
    </div>
  `;
  targetEl.querySelector('.copy-res-btn')?.addEventListener('click', () => {
    copyToClipboard(copyText || mainValue);
  });
}

function renderErrorCard(targetEl, message) {
  targetEl.innerHTML = `<div class="result-box error"><strong>Erro de validação:</strong> ${escapeHtml(message)}</div>`;
}

// 1. CALCULADORAS ELÉTRICAS
function renderCalculators(el) {
  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <!-- Lei de Ohm -->
      <section class="panel">
        <h2 style="margin-top:0;">Lei de Ohm (V, I, R)</h2>
        <form id="form-ohm">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="ohm-target">Calcular grandeza</label>
              <select id="ohm-target" class="form-select">
                <option value="v">Tensão (V)</option>
                <option value="i">Corrente (A)</option>
                <option value="r">Resistência (Ω)</option>
              </select>
            </div>
            <div class="form-group" id="ohm-v-group">
              <label class="form-label" for="ohm-v">Tensão <span class="form-unit">V</span></label>
              <input id="ohm-v" class="form-input" type="number" step="any" placeholder="Ex: 220" value="220">
            </div>
            <div class="form-group" id="ohm-i-group">
              <label class="form-label" for="ohm-i">Corrente <span class="form-unit">A</span></label>
              <input id="ohm-i" class="form-input" type="number" step="any" placeholder="Ex: 10" value="10">
            </div>
            <div class="form-group" id="ohm-r-group">
              <label class="form-label" for="ohm-r">Resistência <span class="form-unit">Ω</span></label>
              <input id="ohm-r" class="form-input" type="number" step="any" placeholder="Ex: 22" value="22">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Calcular Lei de Ohm</button>
          </div>
        </form>
        <div id="res-ohm"></div>
      </section>

      <!-- Potência, Corrente e Resistência -->
      <section class="panel">
        <h2 style="margin-top:0;">Potência Elétrica, Corrente e Resistência</h2>
        <form id="form-power">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pwr-system">Sistema</label>
              <select id="pwr-system" class="form-select">
                <option value="ac1">Monofásico / Bifásico CA</option>
                <option value="three">Trifásico CA (equilibrado)</option>
                <option value="dc">Corrente Contínua (CC)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-mode">Modo</label>
              <select id="pwr-mode" class="form-select">
                <option value="from-current">Calcular Potência a partir da Corrente</option>
                <option value="from-power">Calcular Corrente a partir da Potência</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-v">Tensão <span class="form-unit">V</span></label>
              <input id="pwr-v" class="form-input" type="number" step="any" value="220">
            </div>
            <div class="form-group" id="pwr-i-group">
              <label class="form-label" for="pwr-i">Corrente <span class="form-unit">A</span></label>
              <input id="pwr-i" class="form-input" type="number" step="any" value="15">
            </div>
            <div class="form-group hidden" id="pwr-p-group">
              <label class="form-label" for="pwr-p">Potência Ativa <span class="form-unit">W</span></label>
              <input id="pwr-p" class="form-input" type="number" step="any" value="5500">
            </div>
            <div class="form-group">
              <label class="form-label" for="pwr-pf">Fator de Potência <span class="form-unit">cos φ</span></label>
              <input id="pwr-pf" class="form-input" type="number" step="0.01" min="0.01" max="1" value="0.92">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Calcular Potência / Corrente</button>
          </div>
        </form>
        <div id="res-power"></div>
      </section>

      <!-- Consumo e Custo -->
      <section class="panel">
        <h2 style="margin-top:0;">Consumo e Custo de Energia Elétrica</h2>
        <form id="form-energy">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="en-p">Potência do Equipamento <span class="form-unit">W</span></label>
              <input id="en-p" class="form-input" type="number" step="any" value="1500">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-h">Uso Diário <span class="form-unit">h/dia</span></label>
              <input id="en-h" class="form-input" type="number" step="any" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-d">Período <span class="form-unit">dias</span></label>
              <input id="en-d" class="form-input" type="number" step="1" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="en-t">Tarifa <span class="form-unit">R$/kWh</span></label>
              <input id="en-t" class="form-input" type="number" step="0.01" value="0.85">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Calcular Consumo e Custo</button>
          </div>
        </form>
        <div id="res-energy"></div>
      </section>

      <!-- Queda de Tensão -->
      <section class="panel">
        <h2 style="margin-top:0;">Queda de Tensão em Condutores</h2>
        <form id="form-vdrop">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="vd-sys">Sistema</label>
              <select id="vd-sys" class="form-select">
                <option value="mono">Monofásico / Bifásico (2 cond.)</option>
                <option value="three">Trifásico (3 cond.)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-mat">Material</label>
              <select id="vd-mat" class="form-select">
                <option value="cu">Cobre (ρ = 0,0172 Ω·mm²/m)</option>
                <option value="al">Alumínio (ρ = 0,0282 Ω·mm²/m)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-v">Tensão Nominal <span class="form-unit">V</span></label>
              <input id="vd-v" class="form-input" type="number" step="any" value="220">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-i">Corrente <span class="form-unit">A</span></label>
              <input id="vd-i" class="form-input" type="number" step="any" value="25">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-l">Comprimento (ida) <span class="form-unit">m</span></label>
              <input id="vd-l" class="form-input" type="number" step="any" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-s">Seção do Cabo <span class="form-unit">mm²</span></label>
              <input id="vd-s" class="form-input" type="number" step="any" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="vd-pf">Fator de Potência <span class="form-unit">cos φ</span></label>
              <input id="vd-pf" class="form-input" type="number" step="0.01" value="1">
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Calcular Queda de Tensão</button>
          </div>
        </form>
        <div id="res-vdrop"></div>
      </section>
    </div>
  `;

  // Ohm dynamic fields
  const ohmTarget = el.querySelector('#ohm-target');
  function syncOhmFields() {
    const t = ohmTarget.value;
    el.querySelector('#ohm-v-group').classList.toggle('hidden', t === 'v');
    el.querySelector('#ohm-i-group').classList.toggle('hidden', t === 'i');
    el.querySelector('#ohm-r-group').classList.toggle('hidden', t === 'r');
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
        label: pwrMode.value === 'from-power' ? 'Corrente Calculada' : 'Potência Ativa (P)',
        mainValue: main,
        metrics: [
          { label: 'Potência Ativa (P)', value: `${formatNumber(r.P, 2)} W` },
          { label: 'Potência Aparente (S)', value: `${formatNumber(r.S, 2)} VA` },
          { label: 'Potência Reativa (Q)', value: `${formatNumber(r.Q, 2)} var` },
          { label: 'Corrente (I)', value: `${formatNumber(r.I, 3)} A` },
          { label: 'Resistência Eq. (R)', value: `${formatNumber(r.R, 2)} Ω` }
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
      const r = calcEnergyCost({
        powerW: el.querySelector('#en-p').value,
        hoursPerDay: el.querySelector('#en-h').value,
        days: el.querySelector('#en-d').value,
        tariff: el.querySelector('#en-t').value
      });
      renderResultCard(resEl, {
        label: 'Custo Estimado no Período',
        mainValue: `R$ ${formatNumber(r.costTotal, 2)}`,
        metrics: [
          { label: 'Consumo Diário', value: `${formatNumber(r.kwhDay, 3)} kWh/dia` },
          { label: 'Consumo Total', value: `${formatNumber(r.kwhTotal, 3)} kWh` }
        ],
        formula: r.formula,
        explanation: r.explanation
      });
      storage.addHistory('elec-energy', `${formatNumber(r.kwhTotal, 2)} kWh — R$ ${formatNumber(r.costTotal, 2)}`);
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
        ? 'Dentro do limite típico de 4% (NBR 5410)'
        : r.status === 'warn'
          ? 'Atenção: entre 4% e 5% (excede limite de circuito terminal)'
          : 'Acima de 5% — recomenda-se aumentar a seção do condutor';
      renderResultCard(resEl, {
        label: 'Queda de Tensão Percentual',
        mainValue: `${formatNumber(r.deltaVPct, 2)} %`,
        metrics: [
          { label: 'Queda Absoluta (ΔV)', value: `${formatNumber(r.deltaV, 3)} V` },
          { label: 'Tensão na Carga', value: `${formatNumber(r.endVoltage, 2)} V` },
          { label: 'Avaliação', value: statusTxt }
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
  el.innerHTML = `
    <div class="panel" style="margin-bottom:18px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="tbl-search">Pesquisar nas tabelas técnicas</label>
          <input id="tbl-search" class="form-input" type="search" placeholder="Ex: NBR 5410, 2,5 mm², cobre, curva C, eletroduto...">
        </div>
        <div class="form-group">
          <label class="form-label" for="tbl-reliability">Filtrar por confiabilidade</label>
          <select id="tbl-reliability" class="form-select">
            <option value="all">Todas as classificações</option>
            <option value="normative">Dado Normativo</option>
            <option value="manufacturer">Dado de Fabricante</option>
            <option value="reference">Valor de Referência</option>
            <option value="didactic">Exemplo Didático</option>
            <option value="pending">Pendente de Validação</option>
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

    const filtered = TECHNICAL_TABLES.filter((t) => {
      if (rel !== 'all' && t.reliability !== rel) return false;
      if (!q) return true;
      const blob = normalizeText([t.title, t.source, t.tableRef, t.conditions, t.notes, ...t.columns, ...t.rows.flat()].join(' '));
      return blob.includes(q);
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div class="panel text-secondary">Nenhuma tabela encontrada para os filtros aplicados.</div>';
      return;
    }

    listEl.innerHTML = filtered.map((t) => {
      const meta = RELIABILITY_LABELS[t.reliability] || RELIABILITY_LABELS.pending;
      return `
        <section class="panel">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
            <h3 style="margin:0;">${escapeHtml(t.title)}</h3>
            <span class="badge ${meta.badgeClass}">${escapeHtml(meta.label)}</span>
          </div>
          <div class="table-meta-bar">
            <span><strong>Fonte:</strong> ${escapeHtml(t.source)}</span>
            <span><strong>Ref.:</strong> ${escapeHtml(t.tableRef)}</span>
            <span><strong>Unidades:</strong> ${escapeHtml(t.units)}</span>
            <span><strong>Revisão:</strong> ${escapeHtml(t.reviewedAt)}</span>
          </div>
          <p class="text-sm text-secondary" style="margin:0 0 12px;"><strong>Condições:</strong> ${escapeHtml(t.conditions)}</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${t.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${t.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
          <p class="text-xs text-muted" style="margin:10px 0 0;"><strong>Obs.:</strong> ${escapeHtml(t.notes)}</p>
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
        <h2 style="margin:0;">Dimensionamento Preliminar de Condutores (NBR 5410)</h2>
        <span class="badge badge-normative">Critérios ABNT NBR 5410:2004</span>
      </div>
      <div class="alert alert-warning" style="margin-top:0; margin-bottom:16px;">
        <strong>Aviso Técnico Obrigatório:</strong> Esta ferramenta realiza dimensionamento preliminar de apoio (capacidade de condução, fatores de correção, seção mínima, queda de tensão e proteção contra sobrecarga). Não substitui o projeto elétrico completo (curto-circuito, contatos indiretos, harmônicas) nem a verificação de profissional habilitado (CREA/CFT).
      </div>
      <form id="form-sizing">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="sz-power">Potência Ativa <span class="form-unit">W</span></label>
            <input id="sz-power" class="form-input" type="number" step="any" value="5500">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-voltage">Tensão Nominal <span class="form-unit">V</span></label>
            <input id="sz-voltage" class="form-input" type="number" step="any" value="220">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-supply">Alimentação</label>
            <select id="sz-supply" class="form-select">
              <option value="mono">Monofásico (F+N)</option>
              <option value="bi" selected>Bifásico (F+F)</option>
              <option value="tri">Trifásico (3F / 3F+N)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-type">Tipo de Circuito</label>
            <select id="sz-type" class="form-select">
              <option value="power" selected>Força / Tomadas (mín. 2,5 mm²)</option>
              <option value="lighting">Iluminação (mín. 1,5 mm²)</option>
              <option value="control">Controle / Sinalização</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-length">Comprimento <span class="form-unit">m</span></label>
            <input id="sz-length" class="form-input" type="number" step="any" value="20">
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-mat">Material do Condutor</label>
            <select id="sz-mat" class="form-select">
              <option value="cu" selected>Cobre (Cu)</option>
              <option value="al">Alumínio (Al)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-ins">Isolação</label>
            <select id="sz-ins" class="form-select">
              <option value="PVC" selected>PVC (70 °C)</option>
              <option value="XLPE">EPR / XLPE (90 °C)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-method">Método de Instalação</label>
            <select id="sz-method" class="form-select">
              <option value="B1" selected>B1 — Eletroduto embutido/aparente (cond. isolados)</option>
              <option value="B2">B2 — Cabo multipolar em eletroduto</option>
              <option value="C">C — Cabos sobre parede/teto</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-cond">Condutores Carregados</label>
            <select id="sz-cond" class="form-select">
              <option value="2" selected>2 condutores</option>
              <option value="3">3 condutores</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-temp">Temperatura Ambiente <span class="form-unit">°C</span></label>
            <select id="sz-temp" class="form-select">
              ${[10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((t) => `<option value="${t}" ${t === 30 ? 'selected' : ''}>${t} °C</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-group">Circuitos Agrupados</label>
            <select id="sz-group" class="form-select">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option value="${n}" ${n === 1 ? 'selected' : ''}>${n} circuito(s)</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sz-pf">Fator de Potência <span class="form-unit">cos φ</span></label>
            <input id="sz-pf" class="form-input" type="number" step="0.01" min="0.01" max="1" value="1">
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Dimensionar Condutor</button>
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

      const stepsHtml = `
        <div class="sizing-steps">
          ${r.steps.map((s) => `
            <div class="sizing-step">
              <div><strong>${escapeHtml(s.title)}</strong><div class="text-secondary">${escapeHtml(s.detail)}</div></div>
              <span class="sizing-step-status ${s.status}">${s.status === 'ok' ? 'OK' : 'ATENÇÃO'}</span>
            </div>
          `).join('')}
        </div>
      `;

      if (!r.conclusive) {
        resEl.innerHTML = `
          <div class="result-box error">
            <strong>Recomendação não conclusiva</strong>
            <p style="margin:8px 0 0;">${escapeHtml(r.reason)}</p>
            ${stepsHtml}
          </div>
        `;
        return;
      }

      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Seção Preliminar Calculada</span>
            <button type="button" class="btn btn-secondary btn-sm copy-sz-btn">Copiar Resumo</button>
          </div>
          <div class="result-value">${formatNumber(r.section, 1)} mm² (Cobre)</div>
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">Corrente de Projeto (IB)</div><div class="result-metric-value">${formatNumber(r.ib, 2)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">Capacidade Tabelada (Iz)</div><div class="result-metric-value">${formatNumber(r.izTab, 1)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">Capacidade Corrigida (Iz')</div><div class="result-metric-value">${formatNumber(r.izCorr, 2)} A</div></div>
            <div class="result-metric"><div class="result-metric-label">Queda de Tensão (ΔV)</div><div class="result-metric-value">${formatNumber(r.deltaVPct, 2)}% (${formatNumber(r.deltaV, 2)} V)</div></div>
            <div class="result-metric"><div class="result-metric-label">Disjuntor Compatível</div><div class="result-metric-value">${r.breaker ? `${r.breaker} A` : 'Verificar seção'}</div></div>
          </div>
          <p class="result-explanation">${escapeHtml(r.justification)}</p>
          ${stepsHtml}
        </div>
      `;
      resEl.querySelector('.copy-sz-btn')?.addEventListener('click', () => {
        copyToClipboard(`Dimensionamento Preliminar MERIDIAN: ${r.section} mm² | IB=${r.ib} A | Iz'=${r.izCorr} A | ΔV=${r.deltaVPct}% | Disjuntor=${r.breaker || 'N/D'} A`);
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
        <h2 style="margin-top:0;">Conversão de Potência (CV, HP, kW, W)</h2>
        <form id="form-mpower">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="mp-val">Valor</label>
              <input id="mp-val" class="form-input" type="number" step="any" value="5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mp-unit">Unidade</label>
              <select id="mp-unit" class="form-select">
                <option value="cv">CV (Cavalo-vapor)</option>
                <option value="hp">HP (Horsepower)</option>
                <option value="kw">kW (Quilowatt)</option>
                <option value="w">W (Watt)</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Converter</button></div>
        </form>
        <div id="res-mpower"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Frequência, Rotação Síncrona e Escorregamento</h2>
        <form id="form-mspeed">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="ms-freq">Frequência <span class="form-unit">Hz</span></label>
              <input id="ms-freq" class="form-input" type="number" step="any" value="60">
            </div>
            <div class="form-group">
              <label class="form-label" for="ms-poles">Número de Polos</label>
              <select id="ms-poles" class="form-select">
                <option value="2">2 polos</option>
                <option value="4" selected>4 polos</option>
                <option value="6">6 polos</option>
                <option value="8">8 polos</option>
                <option value="10">10 polos</option>
                <option value="12">12 polos</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="ms-rpm">Rotação Nominal do Rotor (opcional) <span class="form-unit">rpm</span></label>
              <input id="ms-rpm" class="form-input" type="number" step="any" value="1740">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Rotação e Escorregamento</button></div>
        </form>
        <div id="res-mspeed"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Corrente Nominal de Motor Elétrico</h2>
        <form id="form-mcurr">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="mc-p">Potência Mecânica</label>
              <input id="mc-p" class="form-input" type="number" step="any" value="5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-u">Unidade</label>
              <select id="mc-u" class="form-select">
                <option value="cv">CV</option>
                <option value="hp">HP</option>
                <option value="kw">kW</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-v">Tensão <span class="form-unit">V</span></label>
              <input id="mc-v" class="form-input" type="number" step="any" value="380">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-sys">Sistema</label>
              <select id="mc-sys" class="form-select">
                <option value="three" selected>Trifásico</option>
                <option value="mono">Monofásico</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-eta">Rendimento <span class="form-unit">%</span></label>
              <input id="mc-eta" class="form-input" type="number" step="0.1" value="89.5">
            </div>
            <div class="form-group">
              <label class="form-label" for="mc-pf">Fator de Potência <span class="form-unit">cos φ</span></label>
              <input id="mc-pf" class="form-input" type="number" step="0.01" value="0.85">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Corrente do Motor</button></div>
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
        label: 'Conversão de Potência',
        mainValue: `${formatNumber(r.kw, 4)} kW`,
        metrics: [
          { label: 'CV', value: `${formatNumber(r.cv, 4)} CV` },
          { label: 'HP', value: `${formatNumber(r.hp, 4)} HP` },
          { label: 'Watts', value: `${formatNumber(r.w, 2)} W` }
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
        label: 'Rotação Síncrona (ns)',
        mainValue: `${formatNumber(r.ns, 0)} rpm`,
        metrics: r.slipPct !== null ? [{ label: 'Escorregamento (s)', value: `${formatNumber(r.slipPct, 2)} %` }] : [],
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
        label: 'Corrente Nominal Estimada (In)',
        mainValue: `${formatNumber(r.currentA, 2)} A`,
        metrics: [
          { label: 'Potência Mecânica', value: `${formatNumber(r.mechPowerW, 1)} W` },
          { label: 'Potência Elétrica Absorvida', value: `${formatNumber(r.elecPowerW, 1)} W` }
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
        <h2 style="margin-top:0;">Associação de Resistores (Série e Paralelo)</h2>
        <form id="form-res">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="res-vals">Resistores separados por vírgula <span class="form-unit">Ω</span></label>
              <input id="res-vals" class="form-input" type="text" value="100, 220, 330" placeholder="Ex: 100, 220, 330">
            </div>
            <div class="form-group">
              <label class="form-label" for="res-mode">Associação</label>
              <select id="res-mode" class="form-select">
                <option value="series">Série</option>
                <option value="parallel">Paralelo</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Resistência Equivalente</button></div>
        </form>
        <div id="res-resistors"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Associação de Capacitores (Série e Paralelo)</h2>
        <form id="form-cap">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="cap-vals">Capacitores separados por vírgula <span class="form-unit">µF</span></label>
              <input id="cap-vals" class="form-input" type="text" value="10, 22, 47" placeholder="Ex: 10, 22, 47">
            </div>
            <div class="form-group">
              <label class="form-label" for="cap-mode">Associação</label>
              <select id="cap-mode" class="form-select">
                <option value="parallel">Paralelo</option>
                <option value="series">Série</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Capacitância Equivalente</button></div>
        </form>
        <div id="res-capacitors"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Divisor de Tensão Resistivo</h2>
        <form id="form-vdiv">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="vdiv-in">Tensão de Entrada (Vin) <span class="form-unit">V</span></label>
              <input id="vdiv-in" class="form-input" type="number" step="any" value="12">
            </div>
            <div class="form-group">
              <label class="form-label" for="vdiv-r1">Resistor Superior (R1) <span class="form-unit">Ω</span></label>
              <input id="vdiv-r1" class="form-input" type="number" step="any" value="10000">
            </div>
            <div class="form-group">
              <label class="form-label" for="vdiv-r2">Resistor Inferior (R2) <span class="form-unit">Ω</span></label>
              <input id="vdiv-r2" class="form-input" type="number" step="any" value="4700">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Divisor de Tensão</button></div>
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
        label: 'Resistência Equivalente (Req)',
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
        label: 'Capacitância Equivalente (Ceq)',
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
        label: 'Tensão de Saída (Vout)',
        mainValue: `${formatNumber(r.vout, 4)} V`,
        metrics: [
          { label: 'Relação Vout/Vin', value: `${formatNumber(r.ratio, 2)} %` },
          { label: 'Corrente no Divisor', value: `${formatNumber(r.currentMa, 4)} mA` }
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
    { title: 'Lei de Ohm', eq: 'V = R × I  |  I = V / R  |  R = V / I', desc: 'Relação fundamental entre tensão (V), corrente (A) e resistência (Ω).' },
    { title: 'Potência Monofásica CA', eq: 'P = V × I × cos(φ)  |  S = V × I  |  Q = √(S² - P²)', desc: 'Potência ativa (W), aparente (VA) e reativa (var).' },
    { title: 'Potência Trifásica CA', eq: 'P = √3 × VL × IL × cos(φ)  |  S = √3 × VL × IL', desc: 'Para sistemas trifásicos equilibrados com tensão de linha VL.' },
    { title: 'Queda de Tensão (Mono / Tri)', eq: 'ΔV(1F) = (2·ρ·L·I·cos φ)/S  |  ΔV(3F) = (√3·ρ·L·I·cos φ)/S', desc: 'Aproximação resistiva para condutores de cobre (ρ=0,0172) ou alumínio (ρ=0,0282).' },
    { title: 'Rotação Síncrona e Escorregamento', eq: 'ns = (120 × f) / p  |  s(%) = [(ns - n) / ns] × 100', desc: 'Motores de indução CA, onde f é a frequência (Hz) e p o número de polos.' },
    { title: 'Coordenação de Proteção (NBR 5410)', eq: 'IB ≤ In ≤ Iz\'', desc: 'A corrente nominal do disjuntor (In) deve ficar entre a corrente de projeto (IB) e a capacidade corrigida do cabo (Iz\').' }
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
