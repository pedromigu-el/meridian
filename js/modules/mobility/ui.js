// MERIDIAN Mobility UI — Combustão, Flex, Elétrico, Híbrido, Moto, Caminhão & Comparador
import {
  VEHICLE_CATEGORIES,
  calcCombustionTrip,
  calcFlexComparison,
  calcElectricTrip,
  calcHybridTrip,
  calcTruckTrip,
  compareMobilityScenarios
} from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
import { getCurrencySymbol } from '../../core/i18n.js';

const SAVED_SCENARIOS_KEY = 'meridian_v1_mobility_scenarios';
function loadScenarios() {
  try { return JSON.parse(localStorage.getItem(SAVED_SCENARIOS_KEY) || '[]'); } catch { return []; }
}
function saveScenarios(list) {
  localStorage.setItem(SAVED_SCENARIOS_KEY, JSON.stringify(list.slice(0, 20)));
}

export function renderMobilityModule(container, initialSub = '', opts = {}) {
  const cur = getCurrencySymbol();
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">MERIDIAN Mobilidade Inteligente</h1>
        <p class="page-subtitle">Cálculos adaptativos para carros a combustão, flex, híbridos, 100% elétricos (EV), motos, caminhões e comparador de cenários.</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <!-- Calculadora Adaptativa por Veículo -->
      <section class="panel">
        <div class="form-grid" style="margin-bottom:16px;">
          <div class="form-group">
            <label class="form-label" for="mob-cat">Categoria do Veículo</label>
            <select id="mob-cat" class="form-select">
              ${VEHICLE_CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="mob-name">Nome da Simulação (opcional para salvar)</label>
            <input id="mob-name" class="form-input" type="text" placeholder="Ex: Viagem SP → Campinas">
          </div>
        </div>
        <form id="mob-form">
          <div id="mob-fields"></div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Calcular Viagem</button>
            <button type="button" id="mob-save-btn" class="btn btn-secondary">Salvar Cenário</button>
          </div>
        </form>
        <div id="mob-res"></div>
        <p class="text-xs text-muted" style="margin:12px 0 0;">Estimativa baseada exclusivamente nos valores informados. Consumo real varia conforme relevo, velocidade, climatização, carga e calibragem.</p>
      </section>

      <!-- Comparador de Veículos (A vs B) -->
      <section class="panel">
        <h2 style="margin-top:0;">Comparador de Cenários (ex.: Gasolina × Elétrico)</h2>
        <form id="mob-cmp-form">
          <div class="form-grid">
            <div class="form-group"><label class="form-label" for="mc-dist">Distância <span class="form-unit">km</span></label><input id="mc-dist" class="form-input" type="number" step="any" value="300"></div>
            <div class="form-group"><label class="form-label" for="mc-a-kml">Veículo A — Combustão <span class="form-unit">km/L</span></label><input id="mc-a-kml" class="form-input" type="number" step="any" value="12"></div>
            <div class="form-group"><label class="form-label" for="mc-a-price">Preço Combustível A <span class="form-unit">${cur}/L</span></label><input id="mc-a-price" class="form-input" type="number" step="0.01" value="5.90"></div>
            <div class="form-group"><label class="form-label" for="mc-b-kwh">Veículo B — Elétrico <span class="form-unit">kWh/100km</span></label><input id="mc-b-kwh" class="form-input" type="number" step="any" value="16"></div>
            <div class="form-group"><label class="form-label" for="mc-b-price">Preço Energia B <span class="form-unit">${cur}/kWh</span></label><input id="mc-b-price" class="form-input" type="number" step="0.01" value="0.90"></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Comparar A × B</button></div>
        </form>
        <div id="mob-cmp-res"></div>
      </section>

      <!-- Cenários Salvos -->
      <section class="panel">
        <h2 style="margin-top:0;">Cenários Salvos Localmente</h2>
        <div id="mob-saved-list" class="history-list"></div>
      </section>
    </div>
  `;

  const catSel = container.querySelector('#mob-cat');
  const fieldsEl = container.querySelector('#mob-fields');
  const resEl = container.querySelector('#mob-res');
  const savedListEl = container.querySelector('#mob-saved-list');
  let lastResult = null;

  function renderFields() {
    const cat = VEHICLE_CATEGORIES.find((c) => c.id === catSel.value) || VEHICLE_CATEGORIES[0];
    if (cat.mode === 'ev') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">Distância <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="250"></div>
          <div class="form-group"><label class="form-label" for="m-kwh100">Consumo <span class="form-unit">kWh/100 km</span></label><input id="m-kwh100" class="form-input" type="number" step="any" value="16.5"></div>
          <div class="form-group"><label class="form-label" for="m-bat">Bateria <span class="form-unit">kWh</span></label><input id="m-bat" class="form-input" type="number" step="any" value="60"></div>
          <div class="form-group"><label class="form-label" for="m-soc0">Carga Inicial <span class="form-unit">%</span></label><input id="m-soc0" class="form-input" type="number" min="0" max="100" value="90"></div>
          <div class="form-group"><label class="form-label" for="m-soct">Carga Mín. Chegada <span class="form-unit">%</span></label><input id="m-soct" class="form-input" type="number" min="0" max="100" value="20"></div>
          <div class="form-group"><label class="form-label" for="m-kwhp">Tarifa Energia <span class="form-unit">${cur}/kWh</span></label><input id="m-kwhp" class="form-input" type="number" step="0.01" value="0.90"></div>
          <div class="form-group"><label class="form-label" for="m-eff">Eficiência Carregador <span class="form-unit">%</span></label><input id="m-eff" class="form-input" type="number" min="50" max="100" value="90"></div>
          <div class="form-group"><label class="form-label" for="m-pwr">Potência Carregador <span class="form-unit">kW</span></label><input id="m-pwr" class="form-input" type="number" step="0.1" value="7.4"></div>
          <div class="form-group"><label class="form-label" for="m-occ">Ocupantes</label><input id="m-occ" class="form-input" type="number" min="1" value="2"></div>
          <div class="form-group"><label class="form-label" for="m-toll">Pedágios / Extras <span class="form-unit">${cur}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    } else if (cat.mode === 'flex') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">Distância <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="300"></div>
          <div class="form-group"><label class="form-label" for="m-gkml">Consumo Gasolina <span class="form-unit">km/L</span></label><input id="m-gkml" class="form-input" type="number" step="any" value="13"></div>
          <div class="form-group"><label class="form-label" for="m-gp">Preço Gasolina <span class="form-unit">${cur}/L</span></label><input id="m-gp" class="form-input" type="number" step="0.01" value="5.99"></div>
          <div class="form-group"><label class="form-label" for="m-ekml">Consumo Etanol <span class="form-unit">km/L</span></label><input id="m-ekml" class="form-input" type="number" step="any" value="9.2"></div>
          <div class="form-group"><label class="form-label" for="m-ep">Preço Etanol <span class="form-unit">${cur}/L</span></label><input id="m-ep" class="form-input" type="number" step="0.01" value="3.99"></div>
        </div>
      `;
    } else if (cat.mode === 'hybrid') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">Distância <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="200"></div>
          <div class="form-group"><label class="form-label" for="m-eshare">Trecho em Modo Elétrico <span class="form-unit">%</span></label><input id="m-eshare" class="form-input" type="number" min="0" max="100" value="50"></div>
          <div class="form-group"><label class="form-label" for="m-kwh100">Consumo Elétrico <span class="form-unit">kWh/100 km</span></label><input id="m-kwh100" class="form-input" type="number" step="any" value="16"></div>
          <div class="form-group"><label class="form-label" for="m-kwhp">Preço kWh <span class="form-unit">${cur}/kWh</span></label><input id="m-kwhp" class="form-input" type="number" step="0.01" value="0.90"></div>
          <div class="form-group"><label class="form-label" for="m-kml">Consumo Combustão <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="18"></div>
          <div class="form-group"><label class="form-label" for="m-fp">Preço Combustível <span class="form-unit">${cur}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="5.99"></div>
        </div>
      `;
    } else if (cat.mode === 'truck') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">Distância <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="500"></div>
          <div class="form-group"><label class="form-label" for="m-kml">Consumo Diesel <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="3.2"></div>
          <div class="form-group"><label class="form-label" for="m-fp">Preço Diesel <span class="form-unit">${cur}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="6.10"></div>
          <div class="form-group"><label class="form-label" for="m-tons">Carga Transportada <span class="form-unit">toneladas</span></label><input id="m-tons" class="form-input" type="number" step="any" value="18"></div>
          <div class="form-group"><label class="form-label" for="m-toll">Pedágios <span class="form-unit">${cur}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="180"></div>
          <div class="form-group"><label class="form-label" for="m-ext">Custos Adicionais <span class="form-unit">${cur}</span></label><input id="m-ext" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    } else {
      const defKml = cat.id === 'moto' ? 35 : cat.id === 'van' ? 9.5 : 12;
      const defTank = cat.id === 'moto' ? 14 : 50;
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">Distância <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="200"></div>
          <div class="form-group"><label class="form-label" for="m-kml">Consumo <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="${defKml}"></div>
          <div class="form-group"><label class="form-label" for="m-fp">Preço Combustível <span class="form-unit">${cur}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="5.99"></div>
          <div class="form-group"><label class="form-label" for="m-tank">Tanque <span class="form-unit">L</span></label><input id="m-tank" class="form-input" type="number" step="any" value="${defTank}"></div>
          <div class="form-group"><label class="form-label" for="m-occ">Ocupantes</label><input id="m-occ" class="form-input" type="number" min="1" value="1"></div>
          <div class="form-group"><label class="form-label" for="m-toll">Pedágios / Extras <span class="form-unit">${cur}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    }
  }

  function renderSaved() {
    const list = loadScenarios();
    if (!list.length) {
      savedListEl.innerHTML = '<div class="text-sm text-secondary">Nenhum cenário salvo ainda. Calcule uma viagem e clique em "Salvar Cenário".</div>';
      return;
    }
    savedListEl.innerHTML = list.map((s) => `
      <div class="history-item">
        <div>
          <strong>${escapeHtml(s.name)}</strong> <span class="badge badge-didactic">${escapeHtml(s.categoryLabel)}</span>
          <div class="text-xs text-secondary">${escapeHtml(s.summary)}</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm mob-del-sc" data-id="${s.id}" aria-label="Excluir cenário">✕</button>
      </div>
    `).join('');
    savedListEl.querySelectorAll('.mob-del-sc').forEach((b) => {
      b.addEventListener('click', () => {
        saveScenarios(loadScenarios().filter((x) => x.id !== b.dataset.id));
        renderSaved();
      });
    });
  }

  container.querySelector('#mob-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = VEHICLE_CATEGORIES.find((c) => c.id === catSel.value) || VEHICLE_CATEGORIES[0];
    try {
      let summary = '';
      if (cat.mode === 'ev') {
        const r = calcElectricTrip({
          distanceKm: container.querySelector('#m-dist').value,
          kwhPer100Km: container.querySelector('#m-kwh100').value,
          batteryKwh: container.querySelector('#m-bat').value,
          socStartPct: container.querySelector('#m-soc0').value,
          socTargetPct: container.querySelector('#m-soct').value,
          kwhPrice: container.querySelector('#m-kwhp').value,
          chargerEfficiencyPct: container.querySelector('#m-eff').value,
          chargerPowerKw: container.querySelector('#m-pwr').value,
          occupants: container.querySelector('#m-occ').value,
          tolls: container.querySelector('#m-toll').value
        });
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${formatNumber(r.gridEnergyKwh, 2)} kWh na tomada • ${cur} ${formatNumber(r.costPerKm, 3)}/km)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">Custo Total EV</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">Energia Bateria</div><div class="result-metric-value">${formatNumber(r.batteryEnergyKwh, 2)} kWh</div></div>
              <div class="result-metric"><div class="result-metric-label">Energia Tomada (c/ perdas)</div><div class="result-metric-value">${formatNumber(r.gridEnergyKwh, 2)} kWh (+${formatNumber(r.chargingLossKwh, 2)})</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / km</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">Bateria Consumida</div><div class="result-metric-value">${formatNumber(r.socUsedPct, 1)}% (Chegada: ${formatNumber(r.socEndPct, 1)}%)</div></div>
              <div class="result-metric"><div class="result-metric-label">Autonomia 100%</div><div class="result-metric-value">${formatNumber(r.rangeFullKm, 0)} km</div></div>
              <div class="result-metric"><div class="result-metric-label">Tempo de Recarga Est.</div><div class="result-metric-value">${formatNumber(r.rechargeHours, 2)} h</div></div>
            </div>
          </div>
        `;
      } else if (cat.mode === 'flex') {
        const r = calcFlexComparison({
          distanceKm: container.querySelector('#m-dist').value,
          gasKmL: container.querySelector('#m-gkml').value,
          gasPrice: container.querySelector('#m-gp').value,
          ethKmL: container.querySelector('#m-ekml').value,
          ethPrice: container.querySelector('#m-ep').value
        });
        const win = r.cheaper === 'ethanol' ? 'Etanol mais econômico' : r.cheaper === 'gasoline' ? 'Gasolina mais econômica' : 'Empate técnico';
        summary = `${win} (Economia: ${cur} ${formatNumber(r.savings, 2)})`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">Comparação Flex Real</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div>
            <div class="result-value">${win}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">Gasolina</div><div class="result-metric-value">${cur} ${formatNumber(r.gas.fuelCost, 2)} (${formatNumber(r.gas.litersNeeded, 1)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">Etanol</div><div class="result-metric-value">${cur} ${formatNumber(r.eth.fuelCost, 2)} (${formatNumber(r.eth.litersNeeded, 1)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">Economia na Viagem</div><div class="result-metric-value">${cur} ${formatNumber(r.savings, 2)}</div></div>
            </div>
          </div>
        `;
      } else if (cat.mode === 'hybrid') {
        const r = calcHybridTrip({
          distanceKm: container.querySelector('#m-dist').value,
          electricSharePct: container.querySelector('#m-eshare').value,
          kwhPer100Km: container.querySelector('#m-kwh100').value,
          kwhPrice: container.querySelector('#m-kwhp').value,
          consumptionKmL: container.querySelector('#m-kml').value,
          fuelPrice: container.querySelector('#m-fp').value
        });
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${formatNumber(r.gridKwh, 2)} kWh + ${formatNumber(r.liters, 2)} L)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">Custo Total Híbrido</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">Parcela Elétrica (${r.distElec} km)</div><div class="result-metric-value">${cur} ${formatNumber(r.electricCost, 2)} (${formatNumber(r.gridKwh, 2)} kWh)</div></div>
              <div class="result-metric"><div class="result-metric-label">Parcela Combustão (${r.distIce} km)</div><div class="result-metric-value">${cur} ${formatNumber(r.fuelCost, 2)} (${formatNumber(r.liters, 2)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / km</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
            </div>
          </div>
        `;
      } else if (cat.mode === 'truck') {
        const r = calcTruckTrip({
          distanceKm: container.querySelector('#m-dist').value,
          consumptionKmL: container.querySelector('#m-kml').value,
          dieselPrice: container.querySelector('#m-fp').value,
          cargoTons: container.querySelector('#m-tons').value,
          tolls: container.querySelector('#m-toll').value,
          extras: container.querySelector('#m-ext').value
        });
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${cur} ${formatNumber(r.costPerTon, 2)}/t • ${cur} ${formatNumber(r.costPerTonKm, 4)}/t·km)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">Custo Operacional Caminhão</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">Diesel Necessário</div><div class="result-metric-value">${formatNumber(r.litersNeeded, 1)} L</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / km</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / Tonelada</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerTon, 2)}/t</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / t·km</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerTonKm, 4)}/t·km</div></div>
            </div>
          </div>
        `;
      } else {
        const r = calcCombustionTrip({
          distanceKm: container.querySelector('#m-dist').value,
          consumptionKmL: container.querySelector('#m-kml').value,
          fuelPrice: container.querySelector('#m-fp').value,
          tankLiters: container.querySelector('#m-tank').value,
          occupants: container.querySelector('#m-occ').value,
          tolls: container.querySelector('#m-toll').value
        });
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${formatNumber(r.litersNeeded, 2)} L • ${cur} ${formatNumber(r.costPerKm, 3)}/km)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">Custo Total da Viagem</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">Litros Necessários</div><div class="result-metric-value">${formatNumber(r.litersNeeded, 2)} L (${formatNumber(r.tankPctUsed, 1)}% tanque)</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / km</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">Custo / Passageiro</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerPerson, 2)}</div></div>
              <div class="result-metric"><div class="result-metric-label">Autonomia Est.</div><div class="result-metric-value">${formatNumber(r.rangeKm, 0)} km</div></div>
            </div>
          </div>
        `;
      }
      lastResult = { categoryLabel: cat.label, summary };
      resEl.querySelector('.copy-btn')?.addEventListener('click', () => copyToClipboard(summary));
      storage.addHistory('mob-calc', `${cat.label}: ${summary}`);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  container.querySelector('#mob-save-btn').addEventListener('click', () => {
    if (!lastResult) return showToast('Calcule uma viagem antes de salvar.', 'error');
    const name = container.querySelector('#mob-name').value.trim() || `${lastResult.categoryLabel} (${new Date().toLocaleDateString()})`;
    const list = loadScenarios();
    list.unshift({ id: String(Date.now()), name, ...lastResult });
    saveScenarios(list);
    renderSaved();
    showToast('Cenário de mobilidade salvo localmente.', 'success');
  });

  container.querySelector('#mob-cmp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const out = container.querySelector('#mob-cmp-res');
    try {
      const dist = container.querySelector('#mc-dist').value;
      const a = calcCombustionTrip({ distanceKm: dist, consumptionKmL: container.querySelector('#mc-a-kml').value, fuelPrice: container.querySelector('#mc-a-price').value });
      const b = calcElectricTrip({ distanceKm: dist, kwhPer100Km: container.querySelector('#mc-b-kwh').value, batteryKwh: 60, kwhPrice: container.querySelector('#mc-b-price').value });
      const cmp = compareMobilityScenarios(a, b);
      const winner = cmp.cheaper === 'B' ? 'Veículo B (Elétrico) mais econômico' : cmp.cheaper === 'A' ? 'Veículo A (Combustão) mais econômico' : 'Custos equivalentes';
      out.innerHTML = `
        <div class="result-box success">
          <div class="result-value" style="font-size:1.35rem;">${winner}</div>
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">Veículo A (Combustão)</div><div class="result-metric-value">${cur} ${formatNumber(a.totalCost, 2)} (${cur} ${formatNumber(a.costPerKm, 3)}/km)</div></div>
            <div class="result-metric"><div class="result-metric-label">Veículo B (Elétrico)</div><div class="result-metric-value">${cur} ${formatNumber(b.totalCost, 2)} (${cur} ${formatNumber(b.costPerKm, 3)}/km)</div></div>
            <div class="result-metric"><div class="result-metric-label">Economia Estimada</div><div class="result-metric-value">${cur} ${formatNumber(cmp.diff, 2)} (${cmp.savingsPct}%)</div></div>
          </div>
        </div>
      `;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  catSel.addEventListener('change', renderFields);
  renderFields();
  renderSaved();

  if (standalone) {
    const panels = container.querySelectorAll('section.panel');
    if (initialSub === 'calculator') {
      panels.forEach((sec, idx) => { if (idx === 1) sec.classList.add('hidden'); });
    } else if (initialSub === 'comparator') {
      panels.forEach((sec, idx) => { if (idx !== 1) sec.classList.add('hidden'); });
    }
  }
}
