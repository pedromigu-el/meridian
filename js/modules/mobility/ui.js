// MERIDIAN Mobility UI — Combustão, Flex, Elétrico, Híbrido, Moto, Caminhão & Comparador
import {
  VEHICLE_CATEGORIES,
  getVehicleCategoryLabel,
  calcCombustionTrip,
  calcFlexComparison,
  calcElectricTrip,
  calcHybridTrip,
  calcTruckTrip,
  compareMobilityScenarios
} from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
import { L, getLocale, getCurrencySymbol } from '../../core/i18n.js';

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
        <h1 class="page-title">${escapeHtml(L('MERIDIAN Mobilidade Inteligente', 'MERIDIAN Smart Mobility', 'MERIDIAN Movilidad Inteligente'))}</h1>
        <p class="page-subtitle">${escapeHtml(L(
          'Cálculos adaptativos para carros a combustão, flex, híbridos, 100% elétricos (EV), motos, caminhões e comparador de cenários.',
          'Adaptive calculations for combustion, flex-fuel, hybrid, 100% electric (EV), motorcycles, trucks, and scenario comparison.',
          'Cálculos adaptativos para coches de combustión, flex, híbridos, 100% eléctricos (EV), motos, camiones y comparador de escenarios.'
        ))}</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <!-- Calculadora Adaptativa por Veículo -->
      <section class="panel">
        <div class="form-grid" style="margin-bottom:16px;">
          <div class="form-group">
            <label class="form-label" for="mob-cat">${escapeHtml(L('Categoria do Veículo', 'Vehicle Category', 'Categoría del Vehículo'))}</label>
            <select id="mob-cat" class="form-select">
              ${VEHICLE_CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(getVehicleCategoryLabel(c))}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="mob-name">${escapeHtml(L('Nome da Simulação (opcional para salvar)', 'Simulation Name (optional to save)', 'Nombre de la Simulación (opcional para guardar)'))}</label>
            <input id="mob-name" class="form-input" type="text" placeholder="${escapeHtml(L('Ex: Viagem SP → Campinas', 'e.g., NYC → Boston Trip', 'Ej.: Viaje Madrid → Valencia'))}">
          </div>
        </div>
        <form id="mob-form">
          <div id="mob-fields"></div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Calcular Viagem', 'Calculate Trip', 'Calcular Viaje'))}</button>
            <button type="button" id="mob-save-btn" class="btn btn-secondary">${escapeHtml(L('Salvar Cenário', 'Save Scenario', 'Guardar Escenario'))}</button>
          </div>
        </form>
        <div id="mob-res"></div>
        <p class="text-xs text-muted" style="margin:12px 0 0;">${escapeHtml(L(
          'Estimativa baseada exclusivamente nos valores informados. Consumo real varia conforme relevo, velocidade, climatização, carga e calibragem.',
          'Estimate based exclusively on provided values. Actual consumption varies with terrain, speed, A/C, load, and tire pressure.',
          'Estimación basada exclusivamente en los valores introducidos. El consumo real varía según relieve, velocidad, climatización, carga y presión de neumáticos.'
        ))}</p>
      </section>

      <!-- Comparador de Veículos (A vs B) -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Comparador de Cenários (ex.: Gasolina × Elétrico)', 'Scenario Comparator (e.g., Gasoline × Electric)', 'Comparador de Escenarios (p. ej., Gasolina × Eléctrico)'))}</h2>
        <form id="mob-cmp-form">
          <div class="form-grid">
            <div class="form-group"><label class="form-label" for="mc-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="mc-dist" class="form-input" type="number" step="any" value="300"></div>
            <div class="form-group"><label class="form-label" for="mc-a-kml">${escapeHtml(L('Veículo A — Combustão', 'Vehicle A — Combustion', 'Vehículo A — Combustión'))} <span class="form-unit">km/L</span></label><input id="mc-a-kml" class="form-input" type="number" step="any" value="12"></div>
            <div class="form-group"><label class="form-label" for="mc-a-price">${escapeHtml(L('Preço Combustível A', 'Fuel Price A', 'Precio Combustible A'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="mc-a-price" class="form-input" type="number" step="0.01" value="5.90"></div>
            <div class="form-group"><label class="form-label" for="mc-b-kwh">${escapeHtml(L('Veículo B — Elétrico', 'Vehicle B — Electric', 'Vehículo B — Eléctrico'))} <span class="form-unit">kWh/100km</span></label><input id="mc-b-kwh" class="form-input" type="number" step="any" value="16"></div>
            <div class="form-group"><label class="form-label" for="mc-b-price">${escapeHtml(L('Preço Energia B', 'Energy Price B', 'Precio Energía B'))} <span class="form-unit">${escapeHtml(cur)}/kWh</span></label><input id="mc-b-price" class="form-input" type="number" step="0.01" value="0.90"></div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">${escapeHtml(L('Comparar A × B', 'Compare A × B', 'Comparar A × B'))}</button></div>
        </form>
        <div id="mob-cmp-res"></div>
      </section>

      <!-- Cenários Salvos -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Cenários Salvos Localmente', 'Locally Saved Scenarios', 'Escenarios Guardados Localmente'))}</h2>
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
          <div class="form-group"><label class="form-label" for="m-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="250"></div>
          <div class="form-group"><label class="form-label" for="m-kwh100">${escapeHtml(L('Consumo', 'Consumption', 'Consumo'))} <span class="form-unit">kWh/100 km</span></label><input id="m-kwh100" class="form-input" type="number" step="any" value="16.5"></div>
          <div class="form-group"><label class="form-label" for="m-bat">${escapeHtml(L('Bateria', 'Battery', 'Batería'))} <span class="form-unit">kWh</span></label><input id="m-bat" class="form-input" type="number" step="any" value="60"></div>
          <div class="form-group"><label class="form-label" for="m-soc0">${escapeHtml(L('Carga Inicial', 'Initial Charge', 'Carga Inicial'))} <span class="form-unit">%</span></label><input id="m-soc0" class="form-input" type="number" min="0" max="100" value="90"></div>
          <div class="form-group"><label class="form-label" for="m-soct">${escapeHtml(L('Carga Mín. Chegada', 'Min. Arrival Charge', 'Carga Mín. Llegada'))} <span class="form-unit">%</span></label><input id="m-soct" class="form-input" type="number" min="0" max="100" value="20"></div>
          <div class="form-group"><label class="form-label" for="m-kwhp">${escapeHtml(L('Tarifa Energia', 'Electricity Rate', 'Tarifa Energía'))} <span class="form-unit">${escapeHtml(cur)}/kWh</span></label><input id="m-kwhp" class="form-input" type="number" step="0.01" value="0.90"></div>
          <div class="form-group"><label class="form-label" for="m-eff">${escapeHtml(L('Eficiência Carregador', 'Charger Efficiency', 'Eficiencia Cargador'))} <span class="form-unit">%</span></label><input id="m-eff" class="form-input" type="number" min="50" max="100" value="90"></div>
          <div class="form-group"><label class="form-label" for="m-pwr">${escapeHtml(L('Potência Carregador', 'Charger Power', 'Potencia Cargador'))} <span class="form-unit">kW</span></label><input id="m-pwr" class="form-input" type="number" step="0.1" value="7.4"></div>
          <div class="form-group"><label class="form-label" for="m-occ">${escapeHtml(L('Ocupantes', 'Occupants', 'Ocupantes'))}</label><input id="m-occ" class="form-input" type="number" min="1" value="2"></div>
          <div class="form-group"><label class="form-label" for="m-toll">${escapeHtml(L('Pedágios / Extras', 'Tolls / Extras', 'Peajes / Extras'))} <span class="form-unit">${escapeHtml(cur)}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    } else if (cat.mode === 'flex') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="300"></div>
          <div class="form-group"><label class="form-label" for="m-gkml">${escapeHtml(L('Consumo Gasolina', 'Gasoline Economy', 'Consumo Gasolina'))} <span class="form-unit">km/L</span></label><input id="m-gkml" class="form-input" type="number" step="any" value="13"></div>
          <div class="form-group"><label class="form-label" for="m-gp">${escapeHtml(L('Preço Gasolina', 'Gasoline Price', 'Precio Gasolina'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="m-gp" class="form-input" type="number" step="0.01" value="5.99"></div>
          <div class="form-group"><label class="form-label" for="m-ekml">${escapeHtml(L('Consumo Etanol', 'Ethanol Economy', 'Consumo Etanol'))} <span class="form-unit">km/L</span></label><input id="m-ekml" class="form-input" type="number" step="any" value="9.2"></div>
          <div class="form-group"><label class="form-label" for="m-ep">${escapeHtml(L('Preço Etanol', 'Ethanol Price', 'Precio Etanol'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="m-ep" class="form-input" type="number" step="0.01" value="3.99"></div>
        </div>
      `;
    } else if (cat.mode === 'hybrid') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="200"></div>
          <div class="form-group"><label class="form-label" for="m-eshare">${escapeHtml(L('Trecho em Modo Elétrico', 'Electric Mode Share', 'Tramo en Modo Eléctrico'))} <span class="form-unit">%</span></label><input id="m-eshare" class="form-input" type="number" min="0" max="100" value="50"></div>
          <div class="form-group"><label class="form-label" for="m-kwh100">${escapeHtml(L('Consumo Elétrico', 'Electric Consumption', 'Consumo Eléctrico'))} <span class="form-unit">kWh/100 km</span></label><input id="m-kwh100" class="form-input" type="number" step="any" value="16"></div>
          <div class="form-group"><label class="form-label" for="m-kwhp">${escapeHtml(L('Preço kWh', 'kWh Price', 'Precio kWh'))} <span class="form-unit">${escapeHtml(cur)}/kWh</span></label><input id="m-kwhp" class="form-input" type="number" step="0.01" value="0.90"></div>
          <div class="form-group"><label class="form-label" for="m-kml">${escapeHtml(L('Consumo Combustão', 'Combustion Economy', 'Consumo Combustión'))} <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="18"></div>
          <div class="form-group"><label class="form-label" for="m-fp">${escapeHtml(L('Preço Combustível', 'Fuel Price', 'Precio Combustible'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="5.99"></div>
        </div>
      `;
    } else if (cat.mode === 'truck') {
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="500"></div>
          <div class="form-group"><label class="form-label" for="m-kml">${escapeHtml(L('Consumo Diesel', 'Diesel Economy', 'Consumo Diésel'))} <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="3.2"></div>
          <div class="form-group"><label class="form-label" for="m-fp">${escapeHtml(L('Preço Diesel', 'Diesel Price', 'Precio Diésel'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="6.10"></div>
          <div class="form-group"><label class="form-label" for="m-tons">${escapeHtml(L('Carga Transportada', 'Cargo Load', 'Carga Transportada'))} <span class="form-unit">${escapeHtml(L('toneladas', 'metric tons', 'toneladas'))}</span></label><input id="m-tons" class="form-input" type="number" step="any" value="18"></div>
          <div class="form-group"><label class="form-label" for="m-toll">${escapeHtml(L('Pedágios', 'Tolls', 'Peajes'))} <span class="form-unit">${escapeHtml(cur)}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="180"></div>
          <div class="form-group"><label class="form-label" for="m-ext">${escapeHtml(L('Custos Adicionais', 'Additional Costs', 'Costes Adicionales'))} <span class="form-unit">${escapeHtml(cur)}</span></label><input id="m-ext" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    } else {
      const defKml = cat.id === 'moto' ? 35 : cat.id === 'van' ? 9.5 : 12;
      const defTank = cat.id === 'moto' ? 14 : 50;
      fieldsEl.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label class="form-label" for="m-dist">${escapeHtml(L('Distância', 'Distance', 'Distancia'))} <span class="form-unit">km</span></label><input id="m-dist" class="form-input" type="number" step="any" value="200"></div>
          <div class="form-group"><label class="form-label" for="m-kml">${escapeHtml(L('Consumo', 'Fuel Economy', 'Consumo'))} <span class="form-unit">km/L</span></label><input id="m-kml" class="form-input" type="number" step="any" value="${defKml}"></div>
          <div class="form-group"><label class="form-label" for="m-fp">${escapeHtml(L('Preço Combustível', 'Fuel Price', 'Precio Combustible'))} <span class="form-unit">${escapeHtml(cur)}/L</span></label><input id="m-fp" class="form-input" type="number" step="0.01" value="5.99"></div>
          <div class="form-group"><label class="form-label" for="m-tank">${escapeHtml(L('Tanque', 'Tank', 'Depósito'))} <span class="form-unit">L</span></label><input id="m-tank" class="form-input" type="number" step="any" value="${defTank}"></div>
          <div class="form-group"><label class="form-label" for="m-occ">${escapeHtml(L('Ocupantes', 'Occupants', 'Ocupantes'))}</label><input id="m-occ" class="form-input" type="number" min="1" value="1"></div>
          <div class="form-group"><label class="form-label" for="m-toll">${escapeHtml(L('Pedágios / Extras', 'Tolls / Extras', 'Peajes / Extras'))} <span class="form-unit">${escapeHtml(cur)}</span></label><input id="m-toll" class="form-input" type="number" step="0.01" value="0"></div>
        </div>
      `;
    }
  }

  function renderSaved() {
    const list = loadScenarios();
    if (!list.length) {
      savedListEl.innerHTML = `<div class="text-sm text-secondary">${escapeHtml(L(
        'Nenhum cenário salvo ainda. Calcule uma viagem e clique em "Salvar Cenário".',
        'No saved scenarios yet. Calculate a trip and click "Save Scenario".',
        'Ningún escenario guardado aún. Calcule un viaje y pulse "Guardar Escenario".'
      ))}</div>`;
      return;
    }
    const delLbl = L('Excluir cenário', 'Delete scenario', 'Eliminar escenario');
    savedListEl.innerHTML = list.map((s) => `
      <div class="history-item">
        <div>
          <strong>${escapeHtml(s.name)}</strong> <span class="badge badge-didactic">${escapeHtml(s.categoryLabel)}</span>
          <div class="text-xs text-secondary">${escapeHtml(s.summary)}</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm mob-del-sc" data-id="${s.id}" aria-label="${escapeHtml(delLbl)}">✕</button>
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
    const catLabel = getVehicleCategoryLabel(cat);
    const copyTxt = L('Copiar', 'Copy', 'Copiar');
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
        const wallTxt = L('kWh na tomada', 'kWh from wall', 'kWh de red');
        const arrivalTxt = L('Chegada', 'Arrival', 'Llegada');
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${formatNumber(r.gridEnergyKwh, 2)} ${wallTxt} • ${cur} ${formatNumber(r.costPerKm, 3)}/km)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">${escapeHtml(L('Custo Total EV', 'Total EV Cost', 'Coste Total EV'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(copyTxt)}</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Energia Bateria', 'Battery Energy', 'Energía Batería'))}</div><div class="result-metric-value">${formatNumber(r.batteryEnergyKwh, 2)} kWh</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Energia Tomada (c/ perdas)', 'Wall Energy (incl. losses)', 'Energía Red (c/ pérdidas)'))}</div><div class="result-metric-value">${formatNumber(r.gridEnergyKwh, 2)} kWh (+${formatNumber(r.chargingLossKwh, 2)})</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / km', 'Cost / km', 'Coste / km'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Bateria Consumida', 'Battery Used', 'Batería Consumida'))}</div><div class="result-metric-value">${formatNumber(r.socUsedPct, 1)}% (${escapeHtml(arrivalTxt)}: ${formatNumber(r.socEndPct, 1)}%)</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Autonomia 100%', '100% Range', 'Autonomía 100%'))}</div><div class="result-metric-value">${formatNumber(r.rangeFullKm, 0)} km</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Tempo de Recarga Est.', 'Est. Recharge Time', 'Tiempo de Recarga Est.'))}</div><div class="result-metric-value">${formatNumber(r.rechargeHours, 2)} h</div></div>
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
        const win = r.cheaper === 'ethanol'
          ? L('Etanol mais econômico', 'Ethanol is more economical', 'Etanol más económico')
          : r.cheaper === 'gasoline'
            ? L('Gasolina mais econômica', 'Gasoline is more economical', 'Gasolina más económica')
            : L('Empate técnico', 'Technical tie', 'Empate técnico');
        summary = `${win} (${L('Economia', 'Savings', 'Ahorro')}: ${cur} ${formatNumber(r.savings, 2)})`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">${escapeHtml(L('Comparação Flex Real', 'Real Flex-Fuel Comparison', 'Comparación Flex Real'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(copyTxt)}</button></div>
            <div class="result-value">${escapeHtml(win)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Gasolina', 'Gasoline', 'Gasolina'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.gas.fuelCost, 2)} (${formatNumber(r.gas.litersNeeded, 1)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Etanol', 'Ethanol', 'Etanol'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.eth.fuelCost, 2)} (${formatNumber(r.eth.litersNeeded, 1)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Economia na Viagem', 'Trip Savings', 'Ahorro en el Viaje'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.savings, 2)}</div></div>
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
            <div class="result-header"><span class="result-label">${escapeHtml(L('Custo Total Híbrido', 'Total Hybrid Cost', 'Coste Total Híbrido'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(copyTxt)}</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Parcela Elétrica', 'Electric Share', 'Tramo Eléctrico'))} (${r.distElec} km)</div><div class="result-metric-value">${cur} ${formatNumber(r.electricCost, 2)} (${formatNumber(r.gridKwh, 2)} kWh)</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Parcela Combustão', 'Combustion Share', 'Tramo Combustión'))} (${r.distIce} km)</div><div class="result-metric-value">${cur} ${formatNumber(r.fuelCost, 2)} (${formatNumber(r.liters, 2)} L)</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / km', 'Cost / km', 'Coste / km'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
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
            <div class="result-header"><span class="result-label">${escapeHtml(L('Custo Operacional Caminhão', 'Truck Operating Cost', 'Coste Operativo Camión'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(copyTxt)}</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Diesel Necessário', 'Diesel Required', 'Diésel Necesario'))}</div><div class="result-metric-value">${formatNumber(r.litersNeeded, 1)} L</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / km', 'Cost / km', 'Coste / km'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / Tonelada', 'Cost / Metric Ton', 'Coste / Tonelada'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerTon, 2)}/t</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / t·km', 'Cost / t·km', 'Coste / t·km'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerTonKm, 4)}/t·km</div></div>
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
        const tankWord = L('tanque', 'tank', 'depósito');
        summary = `${cur} ${formatNumber(r.totalCost, 2)} (${formatNumber(r.litersNeeded, 2)} L • ${cur} ${formatNumber(r.costPerKm, 3)}/km)`;
        resEl.innerHTML = `
          <div class="result-box success">
            <div class="result-header"><span class="result-label">${escapeHtml(L('Custo Total da Viagem', 'Total Trip Cost', 'Coste Total del Viaje'))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(copyTxt)}</button></div>
            <div class="result-value">${cur} ${formatNumber(r.totalCost, 2)}</div>
            <div class="result-grid">
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Litros Necessários', 'Liters Needed', 'Litros Necesarios'))}</div><div class="result-metric-value">${formatNumber(r.litersNeeded, 2)} L (${formatNumber(r.tankPctUsed, 1)}% ${escapeHtml(tankWord)})</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / km', 'Cost / km', 'Coste / km'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerKm, 3)}</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Custo / Passageiro', 'Cost / Passenger', 'Coste / Pasajero'))}</div><div class="result-metric-value">${cur} ${formatNumber(r.costPerPerson, 2)}</div></div>
              <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Autonomia Est.', 'Est. Range', 'Autonomía Est.'))}</div><div class="result-metric-value">${formatNumber(r.rangeKm, 0)} km</div></div>
            </div>
          </div>
        `;
      }
      lastResult = { categoryLabel: catLabel, summary };
      resEl.querySelector('.copy-btn')?.addEventListener('click', () => copyToClipboard(summary));
      storage.addHistory('mob-calc', `${catLabel}: ${summary}`);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  container.querySelector('#mob-save-btn').addEventListener('click', () => {
    if (!lastResult) {
      return showToast(L(
        'Calcule uma viagem antes de salvar.',
        'Calculate a trip before saving.',
        'Calcule un viaje antes de guardar.'
      ), 'error');
    }
    const name = container.querySelector('#mob-name').value.trim() || `${lastResult.categoryLabel} (${new Date().toLocaleDateString(getLocale())})`;
    const list = loadScenarios();
    list.unshift({ id: String(Date.now()), name, ...lastResult });
    saveScenarios(list);
    renderSaved();
    showToast(L(
      'Cenário de mobilidade salvo localmente.',
      'Mobility scenario saved locally.',
      'Escenario de movilidad guardado localmente.'
    ), 'success');
  });

  container.querySelector('#mob-cmp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const out = container.querySelector('#mob-cmp-res');
    try {
      const dist = container.querySelector('#mc-dist').value;
      const a = calcCombustionTrip({ distanceKm: dist, consumptionKmL: container.querySelector('#mc-a-kml').value, fuelPrice: container.querySelector('#mc-a-price').value });
      const b = calcElectricTrip({ distanceKm: dist, kwhPer100Km: container.querySelector('#mc-b-kwh').value, batteryKwh: 60, kwhPrice: container.querySelector('#mc-b-price').value });
      const cmp = compareMobilityScenarios(a, b);
      const winner = cmp.cheaper === 'B'
        ? L('Veículo B (Elétrico) mais econômico', 'Vehicle B (Electric) is more economical', 'Vehículo B (Eléctrico) más económico')
        : cmp.cheaper === 'A'
          ? L('Veículo A (Combustão) mais econômico', 'Vehicle A (Combustion) is more economical', 'Vehículo A (Combustión) más económico')
          : L('Custos equivalentes', 'Equivalent costs', 'Costes equivalentes');
      out.innerHTML = `
        <div class="result-box success">
          <div class="result-value" style="font-size:1.35rem;">${escapeHtml(winner)}</div>
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Veículo A (Combustão)', 'Vehicle A (Combustion)', 'Vehículo A (Combustión)'))}</div><div class="result-metric-value">${cur} ${formatNumber(a.totalCost, 2)} (${cur} ${formatNumber(a.costPerKm, 3)}/km)</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Veículo B (Elétrico)', 'Vehicle B (Electric)', 'Vehículo B (Eléctrico)'))}</div><div class="result-metric-value">${cur} ${formatNumber(b.totalCost, 2)} (${cur} ${formatNumber(b.costPerKm, 3)}/km)</div></div>
            <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Economia Estimada', 'Estimated Savings', 'Ahorro Estimado'))}</div><div class="result-metric-value">${cur} ${formatNumber(cmp.diff, 2)} (${cmp.savingsPct}%)</div></div>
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
