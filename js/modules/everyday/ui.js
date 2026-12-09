// MERIDIAN Everyday Tools — Interactive UI (Descontos, Culinária, Viagens, Datas, Roleta)

import { escapeHtml, formatNumber as fmtNum } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
const addHistory = (id) => storage.addHistory?.(id);
const isFavorite = (id) => Boolean(storage.isFavorite?.(id));
const toggleFavorite = (id) => Boolean(storage.toggleFavorite?.(id));
import {
  calcDiscount, calcIncrease, calcDiscountBetween, calcSuccessiveDiscounts, compareOffers,
  CULINARY_INGREDIENTS, convertCulinary, convertOvenTemp, scaleRecipe,
  FUEL_TYPES, calcTrip,
  calcExactAge, calcDateDiffComplete, shiftDateComplete, isLeapYear,
  secureRandomIndex, drawWinners, drawNumberRange, formTeams
} from './calc.js';

const ROULETTE_STORAGE_KEY = 'meridian_roulettes_v1';
const AUTO_PALETTE = [
  '#F5CB45', '#3B82F6', '#10B981', '#EF4444', '#8B5CF6',
  '#F97316', '#06B6D4', '#EC4899', '#84CC16', '#6366F1',
  '#14B8A6', '#EAB308'
];

function favButton(toolId) {
  const active = isFavorite(toolId);
  return `<button type="button" class="btn btn-ghost btn-sm fav-toggle-btn" data-tool="${toolId}" title="Favoritar">${active ? '★ Favorito' : '☆ Favoritar'}</button>`;
}

export function renderEverydayModule(container, initialSub = 'discounts', opts = {}) {
  const tabs = [
    { id: 'discounts', label: '🏷️ Descontos' },
    { id: 'culinary', label: '🍳 Culinária' },
    { id: 'travel', label: '🚗 Viagens' },
    { id: 'dates', label: '📅 Datas & Idade' },
    { id: 'roulette', label: '🎡 Roleta & Sorteio' }
  ];
  let activeTab = tabs.some((t) => t.id === initialSub) ? initialSub : 'discounts';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="module-header">
      <div>
        <h1 class="page-title">Ferramentas Cotidianas</h1>
        <p class="page-subtitle">Descontos e ofertas, conversor culinário, viagens, datas e roleta personalizável — 100% offline.</p>
      </div>
    </div>
    <div class="tabs" id="everyday-tabs">
      ${tabs.map((t) => `<button type="button" class="tab-btn ${t.id === activeTab ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
    </div>`}
    <div id="everyday-panel"></div>
  `;

  const panel = container.querySelector('#everyday-panel');

  function mountTab(tabId) {
    activeTab = tabId;
    container.querySelectorAll('#everyday-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });
    if (tabId === 'discounts') {
      addHistory('ev-discounts');
      mountDiscounts(panel);
    } else if (tabId === 'culinary') {
      addHistory('ev-culinary');
      mountCulinary(panel);
    } else if (tabId === 'travel') {
      addHistory('ev-travel');
      mountTravel(panel);
    } else if (tabId === 'dates') {
      addHistory('ev-dates');
      mountDates(panel);
    } else if (tabId === 'roulette') {
      addHistory('ev-roulette');
      mountRoulette(panel);
    }

    panel.querySelectorAll('.fav-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nowFav = toggleFavorite(btn.dataset.tool);
        btn.textContent = nowFav ? '★ Favorito' : '☆ Favoritar';
        window.dispatchEvent(new CustomEvent('meridian:favchange'));
      });
    });
  }

  container.querySelector('#everyday-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) mountTab(btn.dataset.tab);
  });

  mountTab(activeTab);
}

// ============================================================================
// 1.1 DESCONTOS & COMPARADOR DE OFERTAS
// ============================================================================
function mountDiscounts(el) {
  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">Calculadora de Descontos e Aumentos</h2>
        ${favButton('ev-discounts')}
      </div>
      <div class="form-grid" style="margin-top:12px;">
        <div class="form-group">
          <label class="form-label" for="disc-mode">Modo de cálculo</label>
          <select id="disc-mode" class="form-select">
            <option value="discount">Desconto em % (Preço final e economia)</option>
            <option value="increase">Aumento percentual (%)</option>
            <option value="between">Descobrir % entre dois preços</option>
            <option value="successive">Descontos sucessivos (ex.: 10% + 5%)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="disc-price">Preço original (R$)</label>
          <input type="number" id="disc-price" class="form-input" value="150" step="0.01" min="0.01">
        </div>
        <div class="form-group" id="disc-val-wrap">
          <label class="form-label" for="disc-val" id="disc-val-label">Desconto (%)</label>
          <input type="text" id="disc-val" class="form-input" value="15" placeholder="Ex.: 15 ou 10, 5">
        </div>
      </div>
      <button type="button" id="disc-calc-btn" class="btn btn-primary" style="margin-top:12px;">Calcular</button>
      <div id="disc-result" style="margin-top:14px;"></div>
    </div>

    <div class="panel">
      <h2 class="panel-title">Comparador de Ofertas (Melhor Custo-Benefício)</h2>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">Compare 2 ou mais produtos por peso, volume ou unidade para descobrir o menor preço real.</p>
      <div id="offers-list" style="display:flex;flex-direction:column;gap:10px;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" id="offer-add-btn" class="btn btn-secondary btn-sm">+ Adicionar oferta</button>
        <button type="button" id="offer-compare-btn" class="btn btn-primary btn-sm">Comparar ofertas</button>
      </div>
      <div id="offer-result" style="margin-top:14px;"></div>
    </div>
  `;

  const modeSel = el.querySelector('#disc-mode');
  const valLabel = el.querySelector('#disc-val-label');
  const valInput = el.querySelector('#disc-val');

  modeSel.addEventListener('change', () => {
    const m = modeSel.value;
    if (m === 'discount') { valLabel.textContent = 'Desconto (%)'; valInput.value = '15'; }
    else if (m === 'increase') { valLabel.textContent = 'Aumento (%)'; valInput.value = '10'; }
    else if (m === 'between') { valLabel.textContent = 'Preço final (R$)'; valInput.value = '120'; }
    else { valLabel.textContent = 'Descontos sucessivos (%) separados por vírgula'; valInput.value = '10, 5'; }
  });

  function runDiscount() {
    const out = el.querySelector('#disc-result');
    try {
      const price = parseFloat(el.querySelector('#disc-price').value);
      const m = modeSel.value;
      if (m === 'discount') {
        const r = calcDiscount(price, parseFloat(valInput.value));
        out.innerHTML = `<div class="result-box"><strong>Preço final:</strong> R$ ${fmtNum(r.finalPrice, 2)} · <strong>Economia:</strong> R$ ${fmtNum(r.saved, 2)} (${fmtNum(r.percent, 2)}%)</div>`;
      } else if (m === 'increase') {
        const r = calcIncrease(price, parseFloat(valInput.value));
        out.innerHTML = `<div class="result-box"><strong>Preço com aumento:</strong> R$ ${fmtNum(r.finalPrice, 2)} · <strong>Acréscimo:</strong> R$ ${fmtNum(r.added, 2)} (+${fmtNum(r.percent, 2)}%)</div>`;
      } else if (m === 'between') {
        const r = calcDiscountBetween(price, parseFloat(valInput.value));
        const tag = r.isIncrease ? 'Aumento' : 'Desconto';
        out.innerHTML = `<div class="result-box"><strong>${tag}:</strong> ${fmtNum(r.percent, 2)}% · <strong>Diferença:</strong> R$ ${fmtNum(r.saved, 2)}</div>`;
      } else {
        const parts = valInput.value.split(',').map((s) => parseFloat(s.trim())).filter((n) => !Number.isNaN(n));
        const r = calcSuccessiveDiscounts(price, parts);
        out.innerHTML = `<div class="result-box"><strong>Preço final:</strong> R$ ${fmtNum(r.finalPrice, 2)} · <strong>Economia total:</strong> R$ ${fmtNum(r.totalSaved, 2)} · <strong>Desconto efetivo:</strong> ${fmtNum(r.effectivePercent, 2)}%</div>`;
      }
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }
  el.querySelector('#disc-calc-btn').addEventListener('click', runDiscount);

  const offers = [
    { name: 'Produto A', price: 12.9, quantity: 500, unit: 'g' },
    { name: 'Produto B', price: 17.5, quantity: 750, unit: 'g' }
  ];

  function renderOffers() {
    const list = el.querySelector('#offers-list');
    list.innerHTML = offers.map((o, i) => `
      <div class="form-grid" style="align-items:end;border:1px solid var(--border);padding:10px;border-radius:10px;">
        <div class="form-group">
          <label class="form-label">Nome</label>
          <input type="text" class="form-input offer-name" data-i="${i}" value="${escapeHtml(o.name)}">
        </div>
        <div class="form-group">
          <label class="form-label">Preço (R$)</label>
          <input type="number" class="form-input offer-price" data-i="${i}" value="${o.price}" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">Quantidade</label>
          <input type="number" class="form-input offer-qty" data-i="${i}" value="${o.quantity}" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">Unidade</label>
          <select class="form-select offer-unit" data-i="${i}">
            <option value="g" ${o.unit === 'g' ? 'selected' : ''}>g</option>
            <option value="kg" ${o.unit === 'kg' ? 'selected' : ''}>kg</option>
            <option value="ml" ${o.unit === 'ml' ? 'selected' : ''}>mL</option>
            <option value="l" ${o.unit === 'l' ? 'selected' : ''}>L</option>
            <option value="un" ${o.unit === 'un' ? 'selected' : ''}>un</option>
          </select>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('input, select').forEach((inp) => {
      inp.addEventListener('change', () => {
        const i = Number(inp.dataset.i);
        if (inp.classList.contains('offer-name')) offers[i].name = inp.value;
        if (inp.classList.contains('offer-price')) offers[i].price = parseFloat(inp.value);
        if (inp.classList.contains('offer-qty')) offers[i].quantity = parseFloat(inp.value);
        if (inp.classList.contains('offer-unit')) offers[i].unit = inp.value;
      });
    });
  }

  function runOffers() {
    const out = el.querySelector('#offer-result');
    try {
      const res = compareOffers(offers);
      out.innerHTML = `
        <div class="result-box">
          <strong>Melhor custo-benefício:</strong> ${escapeHtml(res.best.name)} — <strong>R$ ${fmtNum(res.best.pricePerRef, 2)} / ${res.best.baseLabel}</strong>
        </div>
        <div class="table-wrap" style="margin-top:10px;">
          <table class="data-table">
            <thead><tr><th>Produto</th><th>Preço</th><th>Qtd</th><th>Preço / ${res.best.baseLabel}</th><th>Status</th></tr></thead>
            <tbody>
              ${res.items.map((it) => `
                <tr>
                  <td><strong>${escapeHtml(it.name)}</strong></td>
                  <td>R$ ${fmtNum(it.price, 2)}</td>
                  <td>${fmtNum(it.quantity, 2)} ${it.unit}</td>
                  <td>R$ ${fmtNum(it.pricePerRef, 2)}</td>
                  <td>${it.bestValue ? '<span class="badge-pill">Melhor opção</span>' : `+${fmtNum(it.diffPercent, 1)}% mais caro`}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  el.querySelector('#offer-add-btn').addEventListener('click', () => {
    offers.push({ name: `Produto ${String.fromCharCode(65 + offers.length)}`, price: 10, quantity: 500, unit: offers[0].unit });
    renderOffers();
  });
  el.querySelector('#offer-compare-btn').addEventListener('click', runOffers);

  renderOffers();
  runDiscount();
  runOffers();
}

// ============================================================================
// 1.2 CONVERSOR CULINÁRIO
// ============================================================================
function mountCulinary(el) {
  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">Conversor de Medidas Culinárias</h2>
        ${favButton('ev-culinary')}
      </div>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">Gramas e mililitros não são equivalentes universais: para converter massa ↔ volume, selecione o ingrediente.</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="cul-val">Quantidade</label>
          <input type="number" id="cul-val" class="form-input" value="1" step="0.01" min="0">
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-from">De</label>
          <select id="cul-from" class="form-select">
            <option value="cup" selected>Xícara (240 mL)</option>
            <option value="tbsp">Colher de sopa (15 mL)</option>
            <option value="tsp">Colher de chá (5 mL)</option>
            <option value="ml">Mililitros (mL)</option>
            <option value="l">Litros (L)</option>
            <option value="g">Gramas (g)</option>
            <option value="kg">Quilogramas (kg)</option>
            <option value="mg">Miligramas (mg)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-to">Para</label>
          <select id="cul-to" class="form-select">
            <option value="g" selected>Gramas (g)</option>
            <option value="kg">Quilogramas (kg)</option>
            <option value="mg">Miligramas (mg)</option>
            <option value="ml">Mililitros (mL)</option>
            <option value="l">Litros (L)</option>
            <option value="cup">Xícara (240 mL)</option>
            <option value="tbsp">Colher de sopa (15 mL)</option>
            <option value="tsp">Colher de chá (5 mL)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-ing">Ingrediente (para densidade)</label>
          <select id="cul-ing" class="form-select">
            <option value="">— Selecione (obrigatório p/ massa ↔ volume) —</option>
            ${CULINARY_INGREDIENTS.map((i) => `<option value="${i.id}" ${i.id === 'wheat_flour' ? 'selected' : ''}>${escapeHtml(i.name)} (${i.densityGPerMl} g/mL)</option>`).join('')}
          </select>
        </div>
      </div>
      <button type="button" id="cul-conv-btn" class="btn btn-primary" style="margin-top:12px;">Converter</button>
      <div id="cul-result" style="margin-top:12px;"></div>
    </div>

    <div class="form-grid">
      <div class="panel">
        <h2 class="panel-title">Temperatura de Forno (°C / °F / K)</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group">
            <label class="form-label" for="oven-val">Temperatura</label>
            <input type="number" id="oven-val" class="form-input" value="180" step="1">
          </div>
          <div class="form-group">
            <label class="form-label" for="oven-unit">Escala</label>
            <select id="oven-unit" class="form-select">
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          </div>
        </div>
        <button type="button" id="oven-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">Converter Forno</button>
        <div id="oven-result" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">Ajuste Proporcional de Receitas</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group">
            <label class="form-label" for="rec-base">Receita original (porções)</label>
            <input type="number" id="rec-base" class="form-input" value="4" min="1">
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-target">Desejado (porções)</label>
            <input type="number" id="rec-target" class="form-input" value="10" min="1">
          </div>
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="rec-items">Ingredientes (1 por linha: quantidade; unidade; nome)</label>
          <textarea id="rec-items" class="form-input" rows="4">200; g; Farinha de trigo
2; un; Ovos
240; mL; Leite
3; colheres sopa; Açúcar</textarea>
        </div>
        <button type="button" id="rec-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">Recalcular Receita</button>
        <div id="rec-result" style="margin-top:10px;"></div>
      </div>
    </div>
  `;

  function runCul() {
    const out = el.querySelector('#cul-result');
    try {
      const v = parseFloat(el.querySelector('#cul-val').value);
      const r = convertCulinary(v, el.querySelector('#cul-from').value, el.querySelector('#cul-to').value, el.querySelector('#cul-ing').value);
      const note = r.usedDensity ? ` · Densidade: ${r.ingredient.densityGPerMl} g/mL (${escapeHtml(r.ingredient.source)})` : '';
      out.innerHTML = `<div class="result-box"><strong>Resultado:</strong> ${fmtNum(r.value, 2)} ${el.querySelector('#cul-to').value}${note}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runOven() {
    const out = el.querySelector('#oven-result');
    try {
      const r = convertOvenTemp(parseFloat(el.querySelector('#oven-val').value), el.querySelector('#oven-unit').value);
      out.innerHTML = `<div class="result-box"><strong>${r.C} °C</strong> = <strong>${r.F} °F</strong> = <strong>${r.K} K</strong><br><span class="text-muted text-sm">${r.ovenLevel}</span></div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runRecipe() {
    const out = el.querySelector('#rec-result');
    try {
      const lines = el.querySelector('#rec-items').value.split('\n').map((l) => l.trim()).filter(Boolean);
      const parsed = lines.map((l) => {
        const [q, u, n] = l.split(';').map((s) => (s || '').trim());
        return { qty: parseFloat(q) || 0, unit: u || 'un', name: n || l };
      });
      const r = scaleRecipe(parsed, parseFloat(el.querySelector('#rec-base').value), parseFloat(el.querySelector('#rec-target').value));
      out.innerHTML = `<div class="result-box"><strong>Fator: ${r.factor}×</strong><ul style="margin:6px 0 0 18px;">${r.items.map((i) => `<li><strong>${fmtNum(i.scaledQty, 2)} ${escapeHtml(i.unit)}</strong> — ${escapeHtml(i.name)}</li>`).join('')}</ul></div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  el.querySelector('#cul-conv-btn').addEventListener('click', runCul);
  el.querySelector('#oven-btn').addEventListener('click', runOven);
  el.querySelector('#rec-btn').addEventListener('click', runRecipe);
  runCul();
  runOven();
  runRecipe();
}

// ============================================================================
// 1.3 CALCULADORA DE VIAGENS
// ============================================================================
function mountTravel(el) {
  el.innerHTML = `
    <div class="panel">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">Calculadora de Custos de Viagem</h2>
        ${favButton('ev-travel')}
      </div>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">Estimativa baseada exclusivamente nos valores informados pelo usuário (consumo real pode variar conforme tráfego, relevo e ar-condicionado).</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="tr-fuel">Combustível</label>
          <select id="tr-fuel" class="form-select">${FUEL_TYPES.map((f) => `<option value="${f.id}">${f.name}</option>`).join('')}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-dist">Distância total (km)</label>
          <input type="number" id="tr-dist" class="form-input" value="420" min="1" step="0.1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-cons">Consumo (km/L)</label>
          <input type="number" id="tr-cons" class="form-input" value="12.5" min="0.1" step="0.1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-price">Preço do combustível (R$/L)</label>
          <input type="number" id="tr-price" class="form-input" value="5.99" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-pax">Passageiros</label>
          <input type="number" id="tr-pax" class="form-input" value="4" min="1" step="1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-tolls">Pedágios (R$)</label>
          <input type="number" id="tr-tolls" class="form-input" value="48" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-park">Estacionamento (R$)</label>
          <input type="number" id="tr-park" class="form-input" value="30" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-other">Outras despesas (R$)</label>
          <input type="number" id="tr-other" class="form-input" value="0" min="0" step="0.01">
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" id="tr-calc-btn" class="btn btn-primary">Calcular Viagem</button>
        <button type="button" id="tr-save-scenario" class="btn btn-secondary">Salvar p/ Comparar Cenário</button>
      </div>
      <div id="tr-result" style="margin-top:14px;"></div>
      <div id="tr-scenarios" style="margin-top:14px;"></div>
    </div>
  `;

  const savedScenarios = [];

  function readTrip() {
    return {
      fuel: el.querySelector('#tr-fuel').selectedOptions[0].textContent,
      distanceKm: parseFloat(el.querySelector('#tr-dist').value),
      consumptionKmL: parseFloat(el.querySelector('#tr-cons').value),
      fuelPrice: parseFloat(el.querySelector('#tr-price').value),
      passengers: parseInt(el.querySelector('#tr-pax').value, 10),
      tolls: parseFloat(el.querySelector('#tr-tolls').value) || 0,
      parking: parseFloat(el.querySelector('#tr-park').value) || 0,
      otherCosts: parseFloat(el.querySelector('#tr-other').value) || 0
    };
  }

  function runTrip() {
    const out = el.querySelector('#tr-result');
    try {
      const input = readTrip();
      const r = calcTrip(input);
      out.innerHTML = `
        <div class="result-box">
          <strong>Litros estimados:</strong> ${fmtNum(r.liters, 2)} L ·
          <strong>Combustível:</strong> R$ ${fmtNum(r.fuelCost, 2)} ·
          <strong>Total da viagem:</strong> R$ ${fmtNum(r.totalCost, 2)}<br>
          <strong>Por passageiro:</strong> R$ ${fmtNum(r.costPerPassenger, 2)} ·
          <strong>Custo por km:</strong> R$ ${fmtNum(r.costPerKm, 2)}/km
        </div>
      `;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function renderScenarios() {
    const box = el.querySelector('#tr-scenarios');
    if (savedScenarios.length === 0) { box.innerHTML = ''; return; }
    const minTotal = Math.min(...savedScenarios.map((s) => s.totalCost));
    box.innerHTML = `
      <h3 style="margin-bottom:8px;">Comparação de Cenários</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Cenário</th><th>Combustível</th><th>Litros</th><th>Total</th><th>Por Passageiro</th><th>R$/km</th></tr></thead>
          <tbody>
            ${savedScenarios.map((s, i) => `
              <tr>
                <td>Cenário ${i + 1} ${s.totalCost === minTotal ? '<span class="badge-pill">Mais econômico</span>' : ''}</td>
                <td>${escapeHtml(s.fuel)}</td>
                <td>${fmtNum(s.liters, 2)} L</td>
                <td><strong>R$ ${fmtNum(s.totalCost, 2)}</strong></td>
                <td>R$ ${fmtNum(s.costPerPassenger, 2)}</td>
                <td>R$ ${fmtNum(s.costPerKm, 2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  el.querySelector('#tr-calc-btn').addEventListener('click', runTrip);
  el.querySelector('#tr-save-scenario').addEventListener('click', () => {
    try {
      const inp = readTrip();
      const r = calcTrip(inp);
      savedScenarios.push({ fuel: inp.fuel, ...r });
      renderScenarios();
    } catch (err) {
      el.querySelector('#tr-result').innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });
  runTrip();
}

// ============================================================================
// 1.4 CALCULADORA DE DATAS E IDADE (COMPLETA)
// ============================================================================
function mountDates(el) {
  const todayISO = new Date().toISOString().slice(0, 10);
  el.innerHTML = `
    <div class="form-grid" style="margin-bottom:16px;">
      <div class="panel">
        <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;">
          <h2 class="panel-title">Idade Exata</h2>
          ${favButton('ev-dates')}
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="dt-birth">Data de nascimento</label>
          <input type="date" id="dt-birth" class="form-input" value="2000-05-15">
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="dt-ref">Data de referência</label>
          <input type="date" id="dt-ref" class="form-input" value="${todayISO}">
        </div>
        <button type="button" id="dt-age-btn" class="btn btn-primary btn-sm" style="margin-top:10px;">Calcular Idade</button>
        <div id="dt-age-res" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">Diferença, Dias Úteis e Intervalo</h2>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="dt-start">Data inicial</label>
          <input type="date" id="dt-start" class="form-input" value="${todayISO}">
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="dt-end">Data final</label>
          <input type="date" id="dt-end" class="form-input" value="2026-12-31">
        </div>
        <button type="button" id="dt-diff-btn" class="btn btn-primary btn-sm" style="margin-top:10px;">Calcular Diferença</button>
        <div id="dt-diff-res" style="margin-top:10px;"></div>
      </div>
    </div>

    <div class="panel">
      <h2 class="panel-title">Somar / Subtrair Dias e Verificar Ano Bissexto</h2>
      <div class="form-grid" style="margin-top:10px;">
        <div class="form-group">
          <label class="form-label" for="dt-shift-base">Data base</label>
          <input type="date" id="dt-shift-base" class="form-input" value="${todayISO}">
        </div>
        <div class="form-group">
          <label class="form-label" for="dt-shift-days">Dias (+ futuro / - passado)</label>
          <input type="number" id="dt-shift-days" class="form-input" value="90">
        </div>
        <div class="form-group">
          <label class="form-label" for="dt-leap-year">Verificar ano bissexto</label>
          <input type="number" id="dt-leap-year" class="form-input" value="2028">
        </div>
      </div>
      <button type="button" id="dt-shift-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">Calcular</button>
      <div id="dt-shift-res" style="margin-top:10px;"></div>
    </div>
  `;

  function runAge() {
    const out = el.querySelector('#dt-age-res');
    try {
      const r = calcExactAge(el.querySelector('#dt-birth').value, el.querySelector('#dt-ref').value);
      out.innerHTML = `<div class="result-box"><strong>${r.years} anos, ${r.months} meses e ${r.days} dias</strong><br>Total: ${fmtNum(r.totalDays, 0)} dias · Nasceu em: ${r.birthWeekday} (${r.birthLeap ? 'Ano bissexto' : 'Ano comum'})</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runDiff() {
    const out = el.querySelector('#dt-diff-res');
    try {
      const r = calcDateDiffComplete(el.querySelector('#dt-start').value, el.querySelector('#dt-end').value);
      const dir = r.direction === 'future' ? 'Faltam' : r.direction === 'past' ? 'Passaram-se' : 'Mesma data:';
      out.innerHTML = `<div class="result-box"><strong>${dir} ${fmtNum(r.totalDays, 0)} dias</strong> (${fmtNum(r.businessDays, 0)} dias úteis)<br>${r.weeks} semanas · ~${r.monthsApprox} meses · ~${r.yearsApprox} anos · ${fmtNum(r.hours, 0)} horas<br>Início: ${r.startWeekday} · Fim: ${r.endWeekday}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runShift() {
    const out = el.querySelector('#dt-shift-res');
    try {
      const r = shiftDateComplete(el.querySelector('#dt-shift-base').value, parseInt(el.querySelector('#dt-shift-days').value, 10));
      const yr = parseInt(el.querySelector('#dt-leap-year').value, 10);
      out.innerHTML = `<div class="result-box"><strong>Nova data:</strong> ${r.dateISO} (${r.weekday}) · <strong>Ano ${yr}:</strong> ${isLeapYear(yr) ? 'Bissexto (366 dias)' : 'Comum (365 dias)'}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  el.querySelector('#dt-age-btn').addEventListener('click', runAge);
  el.querySelector('#dt-diff-btn').addEventListener('click', runDiff);
  el.querySelector('#dt-shift-btn').addEventListener('click', runShift);
  runAge();
  runDiff();
  runShift();
}

// ============================================================================
// 1.5 ROLETA E SORTEADOR PERSONALIZÁVEL
// ============================================================================
function playBeep(freq = 660, durationMs = 70) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, durationMs);
  } catch { /* audio optional */ }
}

function mountRoulette(el) {
  let options = [
    { label: 'Opção 1', color: AUTO_PALETTE[0] },
    { label: 'Opção 2', color: AUTO_PALETTE[1] },
    { label: 'Opção 3', color: AUTO_PALETTE[2] },
    { label: 'Opção 4', color: AUTO_PALETTE[3] },
    { label: 'Opção 5', color: AUTO_PALETTE[4] },
    { label: 'Opção 6', color: AUTO_PALETTE[5] }
  ];
  let currentAngle = 0;
  let spinning = false;
  let history = [];

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">Roleta Visual Personalizável (CSPRNG)</h2>
        ${favButton('ev-roulette')}
      </div>
      <div class="form-grid" style="align-items:start;margin-top:12px;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
          <div style="position:relative;display:inline-flex;align-items:center;justify-content:center;">
            <div style="position:absolute;top:-8px;z-index:2;width:0;height:0;border-left:12px solid transparent;border-right:12px solid transparent;border-top:22px solid var(--accent);"></div>
            <canvas id="roulette-canvas" width="320" height="320" style="max-width:100%;height:auto;border-radius:50%;"></canvas>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" id="rl-spin-btn" class="btn btn-primary">🎯 Girar Roleta</button>
            <button type="button" id="rl-reset-btn" class="btn btn-secondary btn-sm">Reiniciar</button>
          </div>
          <div id="rl-winner-box" style="width:100%;"></div>
        </div>

        <div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="rl-style">Estilo visual</label>
              <select id="rl-style" class="form-select">
                <option value="classic">Clássico</option>
                <option value="neon">Alto Contraste</option>
                <option value="minimal">Minimalista</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-duration">Duração (segundos)</label>
              <input type="number" id="rl-duration" class="form-input" value="4" min="1" max="12" step="0.5">
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-speed">Velocidade (voltas)</label>
              <input type="number" id="rl-speed" class="form-input" value="6" min="2" max="15" step="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-winners-count">Vencedores por giro</label>
              <input type="number" id="rl-winners-count" class="form-input" value="1" min="1" max="10">
            </div>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;margin:10px 0;">
            <label><input type="checkbox" id="rl-remove-winner"> Remover sorteado após giro</label>
            <label><input type="checkbox" id="rl-sound" checked> Efeitos sonoros</label>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <input type="text" id="rl-new-opt" class="form-input" placeholder="Nova opção...">
            <button type="button" id="rl-add-opt" class="btn btn-secondary btn-sm">Adicionar</button>
          </div>
          <div id="rl-options-list" style="max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" id="rl-auto-colors" class="btn btn-ghost btn-sm">Cores automáticas</button>
            <button type="button" id="rl-save-preset" class="btn btn-ghost btn-sm">Salvar roleta</button>
            <button type="button" id="rl-load-preset" class="btn btn-ghost btn-sm">Carregar salva</button>
          </div>
        </div>
      </div>
    </div>

    <div class="form-grid">
      <div class="panel">
        <h2 class="panel-title">Sorteio de Números</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group"><label class="form-label" for="rn-min">Mínimo</label><input type="number" id="rn-min" class="form-input" value="1"></div>
          <div class="form-group"><label class="form-label" for="rn-max">Máximo</label><input type="number" id="rn-max" class="form-input" value="100"></div>
          <div class="form-group"><label class="form-label" for="rn-cnt">Quantidade</label><input type="number" id="rn-cnt" class="form-input" value="5" min="1"></div>
        </div>
        <label style="display:block;margin:8px 0;"><input type="checkbox" id="rn-rep"> Permitir repetição</label>
        <button type="button" id="rn-btn" class="btn btn-secondary btn-sm">Sortear Números</button>
        <div id="rn-res" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">Formação de Equipes</h2>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="tm-names">Participantes (1 por linha)</label>
          <textarea id="tm-names" class="form-input" rows="4">Ana
Bruno
Carlos
Daniela
Eduardo
Fernanda</textarea>
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="tm-cnt">Número de equipes</label>
          <input type="number" id="tm-cnt" class="form-input" value="2" min="2">
        </div>
        <button type="button" id="tm-btn" class="btn btn-secondary btn-sm" style="margin-top:8px;">Sortear Equipes</button>
        <div id="tm-res" style="margin-top:10px;"></div>
      </div>
    </div>
  `;

  const canvas = el.querySelector('#roulette-canvas');
  const ctx = canvas.getContext('2d');

  function drawWheel() {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = cx - 8;
    const style = el.querySelector('#rl-style').value;
    ctx.clearRect(0, 0, w, h);

    if (options.length === 0) {
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const slice = (Math.PI * 2) / options.length;
    options.forEach((opt, i) => {
      const start = currentAngle + i * slice;
      const end = start + slice;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = opt.color;
      ctx.fill();
      ctx.lineWidth = style === 'neon' ? 3 : 1.5;
      ctx.strokeStyle = style === 'minimal' ? '#ffffff' : '#15191F';
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 13px system-ui, sans-serif';
      const txt = opt.label.length > 16 ? `${opt.label.slice(0, 15)}…` : opt.label;
      ctx.fillText(txt, r - 14, 4);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#15191F';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#F5CB45';
    ctx.stroke();
  }

  function renderOptions() {
    const list = el.querySelector('#rl-options-list');
    list.innerHTML = options.map((o, i) => `
      <div style="display:flex;gap:6px;align-items:center;">
        <input type="color" class="rl-opt-color" data-i="${i}" value="${o.color}" style="width:34px;height:32px;border:none;background:none;cursor:pointer;">
        <input type="text" class="form-input rl-opt-label" data-i="${i}" value="${escapeHtml(o.label)}" style="flex:1;">
        <button type="button" class="btn btn-ghost btn-sm rl-opt-del" data-i="${i}" aria-label="Remover">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('.rl-opt-color').forEach((inp) => {
      inp.addEventListener('input', () => { options[Number(inp.dataset.i)].color = inp.value; drawWheel(); });
    });
    list.querySelectorAll('.rl-opt-label').forEach((inp) => {
      inp.addEventListener('input', () => { options[Number(inp.dataset.i)].label = inp.value; drawWheel(); });
    });
    list.querySelectorAll('.rl-opt-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        options.splice(Number(btn.dataset.i), 1);
        renderOptions();
        drawWheel();
      });
    });
  }

  el.querySelector('#rl-add-opt').addEventListener('click', () => {
    const inp = el.querySelector('#rl-new-opt');
    const txt = inp.value.trim();
    if (!txt) return;
    options.push({ label: txt, color: AUTO_PALETTE[options.length % AUTO_PALETTE.length] });
    inp.value = '';
    renderOptions();
    drawWheel();
  });

  el.querySelector('#rl-auto-colors').addEventListener('click', () => {
    options.forEach((o, i) => { o.color = AUTO_PALETTE[i % AUTO_PALETTE.length]; });
    renderOptions();
    drawWheel();
  });

  el.querySelector('#rl-style').addEventListener('change', drawWheel);

  el.querySelector('#rl-save-preset').addEventListener('click', () => {
    try {
      localStorage.setItem(ROULETTE_STORAGE_KEY, JSON.stringify(options));
      el.querySelector('#rl-winner-box').innerHTML = '<div class="result-box">Roleta salva localmente no navegador.</div>';
    } catch { /* ignore */ }
  });

  el.querySelector('#rl-load-preset').addEventListener('click', () => {
    try {
      const raw = localStorage.getItem(ROULETTE_STORAGE_KEY);
      if (raw) {
        options = JSON.parse(raw);
        renderOptions();
        drawWheel();
        el.querySelector('#rl-winner-box').innerHTML = '<div class="result-box">Roleta carregada com sucesso.</div>';
      }
    } catch { /* ignore */ }
  });

  el.querySelector('#rl-reset-btn').addEventListener('click', () => {
    history = [];
    currentAngle = 0;
    drawWheel();
    el.querySelector('#rl-winner-box').innerHTML = '';
  });

  el.querySelector('#rl-spin-btn').addEventListener('click', () => {
    if (spinning || options.length === 0) return;
    const count = Math.max(1, parseInt(el.querySelector('#rl-winners-count').value, 10) || 1);
    const removeWinner = el.querySelector('#rl-remove-winner').checked;
    const soundOn = el.querySelector('#rl-sound').checked;
    const durationMs = Math.max(1000, (parseFloat(el.querySelector('#rl-duration').value) || 4) * 1000);
    const turns = Math.max(2, parseInt(el.querySelector('#rl-speed').value, 10) || 6);

    // CSPRNG escolhe o vencedor ANTES da animação — velocidade/duração nunca afetam a probabilidade!
    const winnerIdx = secureRandomIndex(options.length);
    const slice = (Math.PI * 2) / options.length;
    const pointerAngle = -Math.PI / 2;
    const targetSliceCenter = winnerIdx * slice + slice / 2;
    const baseDelta = ((pointerAngle - targetSliceCenter - currentAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const totalDelta = turns * Math.PI * 2 + baseDelta;
    const startAngle = currentAngle;
    const startTime = performance.now();
    spinning = true;

    function animate(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      currentAngle = startAngle + totalDelta * eased;
      drawWheel();
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        spinning = false;
        if (soundOn) playBeep(880, 140);
        const extraWinners = count > 1
          ? drawWinners(options.filter((_, idx) => idx !== winnerIdx), Math.min(count - 1, options.length - 1), false)
          : [];
        const allWinners = [options[winnerIdx], ...extraWinners];
        history.unshift(allWinners.map((w) => w.label).join(', '));
        el.querySelector('#rl-winner-box').innerHTML = `
          <div class="result-box">
            <strong>🎉 Resultado sorteado:</strong> ${allWinners.map((w) => `<span class="badge-pill">${escapeHtml(w.label)}</span>`).join(' ')}
            ${history.length > 1 ? `<div class="text-muted text-sm" style="margin-top:6px;">Últimos sorteios: ${escapeHtml(history.slice(0, 5).join(' · '))}</div>` : ''}
          </div>
        `;
        if (removeWinner) {
          const toRemove = new Set(allWinners);
          options = options.filter((o) => !toRemove.has(o));
          renderOptions();
          drawWheel();
        }
      }
    }
    requestAnimationFrame(animate);
  });

  el.querySelector('#rn-btn').addEventListener('click', () => {
    const out = el.querySelector('#rn-res');
    try {
      const nums = drawNumberRange(
        parseInt(el.querySelector('#rn-min').value, 10),
        parseInt(el.querySelector('#rn-max').value, 10),
        parseInt(el.querySelector('#rn-cnt').value, 10),
        el.querySelector('#rn-rep').checked
      );
      out.innerHTML = `<div class="result-box"><strong>Sorteados:</strong> ${nums.join(', ')}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  el.querySelector('#tm-btn').addEventListener('click', () => {
    const out = el.querySelector('#tm-res');
    try {
      const names = el.querySelector('#tm-names').value.split('\n');
      const teams = formTeams(names, parseInt(el.querySelector('#tm-cnt').value, 10));
      out.innerHTML = `<div class="result-box">${teams.map((t) => `<div><strong>${t.name}:</strong> ${escapeHtml(t.members.join(', '))}</div>`).join('')}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  renderOptions();
  drawWheel();
}
