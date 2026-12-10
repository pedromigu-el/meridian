// MERIDIAN Everyday Tools — Interactive UI (Descontos, Culinária, Viagens, Datas, Roleta)

import { escapeHtml, formatNumber as fmtNum } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
import { L, getCurrencySymbol } from '../../core/i18n.js';
const addHistory = (id) => storage.addHistory?.(id);
const isFavorite = (id) => Boolean(storage.isFavorite?.(id));
const toggleFavorite = (id) => Boolean(storage.toggleFavorite?.(id));
import {
  calcDiscount, calcIncrease, calcDiscountBetween, calcSuccessiveDiscounts, compareOffers,
  CULINARY_INGREDIENTS, getCulinaryIngredientDisplay, convertCulinary, convertOvenTemp, scaleRecipe,
  FUEL_TYPES, getFuelTypeName, calcTrip,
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
  const titleTxt = L('Favoritar', 'Favorite', 'Añadir a favoritos');
  const activeTxt = `★ ${L('Favorito', 'Favorite', 'Favorito')}`;
  const inactiveTxt = `☆ ${L('Favoritar', 'Favorite', 'Favorito')}`;
  return `<button type="button" class="btn btn-ghost btn-sm fav-toggle-btn" data-tool="${toolId}" title="${escapeHtml(titleTxt)}">${active ? escapeHtml(activeTxt) : escapeHtml(inactiveTxt)}</button>`;
}

function formatCulinaryUnit(unitCode) {
  const map = {
    cup: L('xícara(s)', 'cup(s)', 'taza(s)'),
    tbsp: L('colher(es) de sopa', 'tbsp', 'cucharada(s)'),
    tsp: L('colher(es) de chá', 'tsp', 'cucharadita(s)'),
    ml: 'mL',
    l: 'L',
    g: 'g',
    kg: 'kg',
    mg: 'mg'
  };
  return map[unitCode] || unitCode;
}

function formatOfferUnit(unitCode) {
  if (unitCode === 'ml') return 'mL';
  if (unitCode === 'l') return 'L';
  if (unitCode === 'un') return L('un', 'unit', 'ud.');
  return unitCode;
}

export function renderEverydayModule(container, initialSub = 'discounts', opts = {}) {
  const tabs = [
    { id: 'discounts', label: `🏷️ ${L('Descontos', 'Discounts', 'Descuentos')}` },
    { id: 'culinary', label: `🍳 ${L('Culinária', 'Culinary', 'Cocina')}` },
    { id: 'travel', label: `🚗 ${L('Viagens', 'Travel', 'Viajes')}` },
    { id: 'dates', label: `📅 ${L('Datas & Idade', 'Dates & Age', 'Fechas y Edad')}` },
    { id: 'roulette', label: `🎡 ${L('Roleta & Sorteio', 'Wheel & Draw', 'Ruleta y Sorteo')}` }
  ];
  let activeTab = tabs.some((t) => t.id === initialSub) ? initialSub : 'discounts';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="module-header">
      <div>
        <h1 class="page-title">${escapeHtml(L('Ferramentas Cotidianas', 'Everyday Tools', 'Herramientas Cotidianas'))}</h1>
        <p class="page-subtitle">${escapeHtml(L(
          'Descontos e ofertas, conversor culinário, viagens, datas e roleta personalizável — 100% offline.',
          'Discounts & deals, culinary converter, travel costs, dates & age, and customizable wheel — 100% offline.',
          'Descuentos y ofertas, conversor culinario, viajes, fechas y ruleta personalizable — 100% sin conexión.'
        ))}</p>
      </div>
    </div>
    <div class="tabs" id="everyday-tabs">
      ${tabs.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeTab ? 'active' : ''}" data-tab="${tb.id}">${escapeHtml(tb.label)}</button>`).join('')}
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
        btn.textContent = nowFav
          ? `★ ${L('Favorito', 'Favorite', 'Favorito')}`
          : `☆ ${L('Favoritar', 'Favorite', 'Favorito')}`;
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
  const cur = getCurrencySymbol();
  const prodPrefix = L('Produto', 'Product', 'Producto');

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">${escapeHtml(L('Calculadora de Descontos e Aumentos', 'Discount & Markup Calculator', 'Calculadora de Descuentos y Aumentos'))}</h2>
        ${favButton('ev-discounts')}
      </div>
      <div class="form-grid" style="margin-top:12px;">
        <div class="form-group">
          <label class="form-label" for="disc-mode">${escapeHtml(L('Modo de cálculo', 'Calculation mode', 'Modo de cálculo'))}</label>
          <select id="disc-mode" class="form-select">
            <option value="discount">${escapeHtml(L('Desconto em % (Preço final e economia)', 'Percentage discount (Final price & savings)', 'Descuento en % (Precio final y ahorro)'))}</option>
            <option value="increase">${escapeHtml(L('Aumento percentual (%)', 'Percentage increase (%)', 'Aumento porcentual (%)'))}</option>
            <option value="between">${escapeHtml(L('Descobrir % entre dois preços', 'Find % between two prices', 'Calcular % entre dos precios'))}</option>
            <option value="successive">${escapeHtml(L('Descontos sucessivos (ex.: 10% + 5%)', 'Successive discounts (e.g., 10% + 5%)', 'Descuentos sucesivos (p. ej., 10% + 5%)'))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="disc-price">${escapeHtml(L('Preço original', 'Original price', 'Precio original'))} (${escapeHtml(cur)})</label>
          <input type="number" id="disc-price" class="form-input" value="150" step="0.01" min="0.01">
        </div>
        <div class="form-group" id="disc-val-wrap">
          <label class="form-label" for="disc-val" id="disc-val-label">${escapeHtml(L('Desconto (%)', 'Discount (%)', 'Descuento (%)'))}</label>
          <input type="text" id="disc-val" class="form-input" value="15" placeholder="${escapeHtml(L('Ex.: 15 ou 10, 5', 'e.g., 15 or 10, 5', 'Ej.: 15 o 10, 5'))}">
        </div>
      </div>
      <button type="button" id="disc-calc-btn" class="btn btn-primary" style="margin-top:12px;">${escapeHtml(L('Calcular', 'Calculate', 'Calcular'))}</button>
      <div id="disc-result" style="margin-top:14px;"></div>
    </div>

    <div class="panel">
      <h2 class="panel-title">${escapeHtml(L('Comparador de Ofertas (Melhor Custo-Benefício)', 'Deal Comparator (Best Value)', 'Comparador de Ofertas (Mejor Relación Calidad-Precio)'))}</h2>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">${escapeHtml(L(
        'Compare 2 ou mais produtos por peso, volume ou unidade para descobrir o menor preço real.',
        'Compare 2 or more products by weight, volume, or unit to find the lowest real price.',
        'Compare 2 o más productos por peso, volumen o unidad para descubrir el menor precio real.'
      ))}</p>
      <div id="offers-list" style="display:flex;flex-direction:column;gap:10px;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" id="offer-add-btn" class="btn btn-secondary btn-sm">+ ${escapeHtml(L('Adicionar oferta', 'Add offer', 'Añadir oferta'))}</button>
        <button type="button" id="offer-compare-btn" class="btn btn-primary btn-sm">${escapeHtml(L('Comparar ofertas', 'Compare offers', 'Comparar ofertas'))}</button>
      </div>
      <div id="offer-result" style="margin-top:14px;"></div>
    </div>
  `;

  const modeSel = el.querySelector('#disc-mode');
  const valLabel = el.querySelector('#disc-val-label');
  const valInput = el.querySelector('#disc-val');

  modeSel.addEventListener('change', () => {
    const m = modeSel.value;
    if (m === 'discount') {
      valLabel.textContent = L('Desconto (%)', 'Discount (%)', 'Descuento (%)');
      valInput.value = '15';
    } else if (m === 'increase') {
      valLabel.textContent = L('Aumento (%)', 'Increase (%)', 'Aumento (%)');
      valInput.value = '10';
    } else if (m === 'between') {
      valLabel.textContent = `${L('Preço final', 'Final price', 'Precio final')} (${cur})`;
      valInput.value = '120';
    } else {
      valLabel.textContent = L(
        'Descontos sucessivos (%) separados por vírgula',
        'Successive discounts (%) separated by commas',
        'Descuentos sucesivos (%) separados por comas'
      );
      valInput.value = '10, 5';
    }
  });

  function runDiscount() {
    const out = el.querySelector('#disc-result');
    try {
      const price = parseFloat(el.querySelector('#disc-price').value);
      const m = modeSel.value;
      if (m === 'discount') {
        const r = calcDiscount(price, parseFloat(valInput.value));
        out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Preço final:', 'Final price:', 'Precio final:'))}</strong> ${cur} ${fmtNum(r.finalPrice, 2)} · <strong>${escapeHtml(L('Economia:', 'Savings:', 'Ahorro:'))}</strong> ${cur} ${fmtNum(r.saved, 2)} (${fmtNum(r.percent, 2)}%)</div>`;
      } else if (m === 'increase') {
        const r = calcIncrease(price, parseFloat(valInput.value));
        out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Preço com aumento:', 'Increased price:', 'Precio con aumento:'))}</strong> ${cur} ${fmtNum(r.finalPrice, 2)} · <strong>${escapeHtml(L('Acréscimo:', 'Increase:', 'Incremento:'))}</strong> ${cur} ${fmtNum(r.added, 2)} (+${fmtNum(r.percent, 2)}%)</div>`;
      } else if (m === 'between') {
        const r = calcDiscountBetween(price, parseFloat(valInput.value));
        const tag = r.isIncrease ? L('Aumento', 'Increase', 'Aumento') : L('Desconto', 'Discount', 'Descuento');
        out.innerHTML = `<div class="result-box"><strong>${escapeHtml(tag)}:</strong> ${fmtNum(r.percent, 2)}% · <strong>${escapeHtml(L('Diferença:', 'Difference:', 'Diferencia:'))}</strong> ${cur} ${fmtNum(r.saved, 2)}</div>`;
      } else {
        const parts = valInput.value.split(',').map((s) => parseFloat(s.trim())).filter((n) => !Number.isNaN(n));
        const r = calcSuccessiveDiscounts(price, parts);
        out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Preço final:', 'Final price:', 'Precio final:'))}</strong> ${cur} ${fmtNum(r.finalPrice, 2)} · <strong>${escapeHtml(L('Economia total:', 'Total savings:', 'Ahorro total:'))}</strong> ${cur} ${fmtNum(r.totalSaved, 2)} · <strong>${escapeHtml(L('Desconto efetivo:', 'Effective discount:', 'Descuento efectivo:'))}</strong> ${fmtNum(r.effectivePercent, 2)}%</div>`;
      }
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }
  el.querySelector('#disc-calc-btn').addEventListener('click', runDiscount);

  const offers = [
    { name: `${prodPrefix} A`, price: 12.9, quantity: 500, unit: 'g' },
    { name: `${prodPrefix} B`, price: 17.5, quantity: 750, unit: 'g' }
  ];

  function renderOffers() {
    const list = el.querySelector('#offers-list');
    const unitLbl = L('un', 'unit', 'ud.');
    list.innerHTML = offers.map((o, i) => `
      <div class="form-grid" style="align-items:end;border:1px solid var(--border);padding:10px;border-radius:10px;">
        <div class="form-group">
          <label class="form-label">${escapeHtml(L('Nome', 'Name', 'Nombre'))}</label>
          <input type="text" class="form-input offer-name" data-i="${i}" value="${escapeHtml(o.name)}">
        </div>
        <div class="form-group">
          <label class="form-label">${escapeHtml(L('Preço', 'Price', 'Precio'))} (${escapeHtml(cur)})</label>
          <input type="number" class="form-input offer-price" data-i="${i}" value="${o.price}" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">${escapeHtml(L('Quantidade', 'Quantity', 'Cantidad'))}</label>
          <input type="number" class="form-input offer-qty" data-i="${i}" value="${o.quantity}" step="0.01" min="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">${escapeHtml(L('Unidade', 'Unit', 'Unidad'))}</label>
          <select class="form-select offer-unit" data-i="${i}">
            <option value="g" ${o.unit === 'g' ? 'selected' : ''}>g</option>
            <option value="kg" ${o.unit === 'kg' ? 'selected' : ''}>kg</option>
            <option value="ml" ${o.unit === 'ml' ? 'selected' : ''}>mL</option>
            <option value="l" ${o.unit === 'l' ? 'selected' : ''}>L</option>
            <option value="un" ${o.unit === 'un' ? 'selected' : ''}>${escapeHtml(unitLbl)}</option>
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
      const bestTxt = L('Melhor opção', 'Best value', 'Mejor opción');
      const expensiveTxt = L('mais caro', 'more expensive', 'más caro');
      out.innerHTML = `
        <div class="result-box">
          <strong>${escapeHtml(L('Melhor custo-benefício:', 'Best value:', 'Mejor relación calidad-precio:'))}</strong> ${escapeHtml(res.best.name)} — <strong>${cur} ${fmtNum(res.best.pricePerRef, 2)} / ${escapeHtml(res.best.baseLabel)}</strong>
        </div>
        <div class="table-wrap" style="margin-top:10px;">
          <table class="data-table">
            <thead><tr>
              <th>${escapeHtml(L('Produto', 'Product', 'Producto'))}</th>
              <th>${escapeHtml(L('Preço', 'Price', 'Precio'))}</th>
              <th>${escapeHtml(L('Qtd', 'Qty', 'Cant.'))}</th>
              <th>${escapeHtml(L('Preço', 'Price', 'Precio'))} / ${escapeHtml(res.best.baseLabel)}</th>
              <th>${escapeHtml(L('Status', 'Status', 'Estado'))}</th>
            </tr></thead>
            <tbody>
              ${res.items.map((it) => `
                <tr>
                  <td><strong>${escapeHtml(it.name)}</strong></td>
                  <td>${cur} ${fmtNum(it.price, 2)}</td>
                  <td>${fmtNum(it.quantity, 2)} ${escapeHtml(formatOfferUnit(it.unit))}</td>
                  <td>${cur} ${fmtNum(it.pricePerRef, 2)}</td>
                  <td>${it.bestValue ? `<span class="badge-pill">${escapeHtml(bestTxt)}</span>` : `+${fmtNum(it.diffPercent, 1)}% ${escapeHtml(expensiveTxt)}`}</td>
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
    offers.push({ name: `${prodPrefix} ${String.fromCharCode(65 + offers.length)}`, price: 10, quantity: 500, unit: offers[0].unit });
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
  const defaultRecipeText = L(
    '200; g; Farinha de trigo\n2; un; Ovos\n240; mL; Leite\n3; colheres sopa; Açúcar',
    '200; g; Wheat flour\n2; units; Eggs\n240; mL; Milk\n3; tbsp; Sugar',
    '200; g; Harina de trigo\n2; uds.; Huevos\n240; mL; Leche\n3; cucharadas; Azúcar'
  );

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">${escapeHtml(L('Conversor de Medidas Culinárias', 'Culinary Measurements Converter', 'Conversor de Medidas Culinarias'))}</h2>
        ${favButton('ev-culinary')}
      </div>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">${escapeHtml(L(
        'Gramas e mililitros não são equivalentes universais: para converter massa ↔ volume, selecione o ingrediente.',
        'Grams and milliliters are not universally equivalent: to convert mass ↔ volume, select the ingredient.',
        'Los gramos y mililitros no son equivalentes universales: para convertir masa ↔ volumen, seleccione el ingrediente.'
      ))}</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="cul-val">${escapeHtml(L('Quantidade', 'Quantity', 'Cantidad'))}</label>
          <input type="number" id="cul-val" class="form-input" value="1" step="0.01" min="0">
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-from">${escapeHtml(L('De', 'From', 'De'))}</label>
          <select id="cul-from" class="form-select">
            <option value="cup" selected>${escapeHtml(L('Xícara (240 mL)', 'Cup (240 mL)', 'Taza (240 mL)'))}</option>
            <option value="tbsp">${escapeHtml(L('Colher de sopa (15 mL)', 'Tablespoon (15 mL)', 'Cucharada sopera (15 mL)'))}</option>
            <option value="tsp">${escapeHtml(L('Colher de chá (5 mL)', 'Teaspoon (5 mL)', 'Cucharadita (5 mL)'))}</option>
            <option value="ml">${escapeHtml(L('Mililitros (mL)', 'Milliliters (mL)', 'Mililitros (mL)'))}</option>
            <option value="l">${escapeHtml(L('Litros (L)', 'Liters (L)', 'Litros (L)'))}</option>
            <option value="g">${escapeHtml(L('Gramas (g)', 'Grams (g)', 'Gramos (g)'))}</option>
            <option value="kg">${escapeHtml(L('Quilogramas (kg)', 'Kilograms (kg)', 'Kilogramos (kg)'))}</option>
            <option value="mg">${escapeHtml(L('Miligramas (mg)', 'Milligrams (mg)', 'Miligramos (mg)'))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-to">${escapeHtml(L('Para', 'To', 'A'))}</label>
          <select id="cul-to" class="form-select">
            <option value="g" selected>${escapeHtml(L('Gramas (g)', 'Grams (g)', 'Gramos (g)'))}</option>
            <option value="kg">${escapeHtml(L('Quilogramas (kg)', 'Kilograms (kg)', 'Kilogramos (kg)'))}</option>
            <option value="mg">${escapeHtml(L('Miligramas (mg)', 'Milligrams (mg)', 'Miligramos (mg)'))}</option>
            <option value="ml">${escapeHtml(L('Mililitros (mL)', 'Milliliters (mL)', 'Mililitros (mL)'))}</option>
            <option value="l">${escapeHtml(L('Litros (L)', 'Liters (L)', 'Litros (L)'))}</option>
            <option value="cup">${escapeHtml(L('Xícara (240 mL)', 'Cup (240 mL)', 'Taza (240 mL)'))}</option>
            <option value="tbsp">${escapeHtml(L('Colher de sopa (15 mL)', 'Tablespoon (15 mL)', 'Cucharada sopera (15 mL)'))}</option>
            <option value="tsp">${escapeHtml(L('Colher de chá (5 mL)', 'Teaspoon (5 mL)', 'Cucharadita (5 mL)'))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cul-ing">${escapeHtml(L('Ingrediente (para densidade)', 'Ingredient (for density)', 'Ingrediente (para densidad)'))}</label>
          <select id="cul-ing" class="form-select">
            <option value="">${escapeHtml(L('— Selecione (obrigatório p/ massa ↔ volume) —', '— Select (required for mass ↔ volume) —', '— Seleccione (obligatorio p/ masa ↔ volumen) —'))}</option>
            ${CULINARY_INGREDIENTS.map((i) => {
              const d = getCulinaryIngredientDisplay(i);
              return `<option value="${i.id}" ${i.id === 'wheat_flour' ? 'selected' : ''}>${escapeHtml(d.name)} (${i.densityGPerMl} g/mL)</option>`;
            }).join('')}
          </select>
        </div>
      </div>
      <button type="button" id="cul-conv-btn" class="btn btn-primary" style="margin-top:12px;">${escapeHtml(L('Converter', 'Convert', 'Convertir'))}</button>
      <div id="cul-result" style="margin-top:12px;"></div>
    </div>

    <div class="form-grid">
      <div class="panel">
        <h2 class="panel-title">${escapeHtml(L('Temperatura de Forno (°C / °F / K)', 'Oven Temperature (°C / °F / K)', 'Temperatura de Horno (°C / °F / K)'))}</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group">
            <label class="form-label" for="oven-val">${escapeHtml(L('Temperatura', 'Temperature', 'Temperatura'))}</label>
            <input type="number" id="oven-val" class="form-input" value="180" step="1">
          </div>
          <div class="form-group">
            <label class="form-label" for="oven-unit">${escapeHtml(L('Escala', 'Scale', 'Escala'))}</label>
            <select id="oven-unit" class="form-select">
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
              <option value="K">Kelvin (K)</option>
            </select>
          </div>
        </div>
        <button type="button" id="oven-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">${escapeHtml(L('Converter Forno', 'Convert Oven Temp', 'Convertir Horno'))}</button>
        <div id="oven-result" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">${escapeHtml(L('Ajuste Proporcional de Receitas', 'Recipe Servings Scaler', 'Ajuste Proporcional de Recetas'))}</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group">
            <label class="form-label" for="rec-base">${escapeHtml(L('Receita original (porções)', 'Original recipe (servings)', 'Receta original (raciones)'))}</label>
            <input type="number" id="rec-base" class="form-input" value="4" min="1">
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-target">${escapeHtml(L('Desejado (porções)', 'Target (servings)', 'Deseado (raciones)'))}</label>
            <input type="number" id="rec-target" class="form-input" value="10" min="1">
          </div>
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="rec-items">${escapeHtml(L('Ingredientes (1 por linha: quantidade; unidade; nome)', 'Ingredients (1 per line: quantity; unit; name)', 'Ingredientes (1 por línea: cantidad; unidad; nombre)'))}</label>
          <textarea id="rec-items" class="form-input" rows="4">${escapeHtml(defaultRecipeText)}</textarea>
        </div>
        <button type="button" id="rec-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">${escapeHtml(L('Recalcular Receita', 'Scale Recipe', 'Recalcular Receta'))}</button>
        <div id="rec-result" style="margin-top:10px;"></div>
      </div>
    </div>
  `;

  function runCul() {
    const out = el.querySelector('#cul-result');
    try {
      const v = parseFloat(el.querySelector('#cul-val').value);
      const toCode = el.querySelector('#cul-to').value;
      const r = convertCulinary(v, el.querySelector('#cul-from').value, toCode, el.querySelector('#cul-ing').value);
      const densityLbl = L('Densidade', 'Density', 'Densidad');
      const note = r.usedDensity ? ` · ${densityLbl}: ${r.ingredient.densityGPerMl} g/mL (${escapeHtml(r.ingredient.source)})` : '';
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Resultado:', 'Result:', 'Resultado:'))}</strong> ${fmtNum(r.value, 2)} ${escapeHtml(formatCulinaryUnit(toCode))}${note}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runOven() {
    const out = el.querySelector('#oven-result');
    try {
      const r = convertOvenTemp(parseFloat(el.querySelector('#oven-val').value), el.querySelector('#oven-unit').value);
      out.innerHTML = `<div class="result-box"><strong>${r.C} °C</strong> = <strong>${r.F} °F</strong> = <strong>${r.K} K</strong><br><span class="text-muted text-sm">${escapeHtml(r.ovenLevel)}</span></div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runRecipe() {
    const out = el.querySelector('#rec-result');
    try {
      const lines = el.querySelector('#rec-items').value.split('\n').map((l) => l.trim()).filter(Boolean);
      const defUnit = L('un', 'unit', 'ud.');
      const parsed = lines.map((l) => {
        const [q, u, n] = l.split(';').map((s) => (s || '').trim());
        return { qty: parseFloat(q) || 0, unit: u || defUnit, name: n || l };
      });
      const r = scaleRecipe(parsed, parseFloat(el.querySelector('#rec-base').value), parseFloat(el.querySelector('#rec-target').value));
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Fator:', 'Factor:', 'Factor:'))} ${r.factor}×</strong><ul style="margin:6px 0 0 18px;">${r.items.map((i) => `<li><strong>${fmtNum(i.scaledQty, 2)} ${escapeHtml(i.unit)}</strong> — ${escapeHtml(i.name)}</li>`).join('')}</ul></div>`;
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
  const cur = getCurrencySymbol();

  el.innerHTML = `
    <div class="panel">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">${escapeHtml(L('Calculadora de Custos de Viagem', 'Trip Cost Calculator', 'Calculadora de Costes de Viaje'))}</h2>
        ${favButton('ev-travel')}
      </div>
      <p class="text-muted text-sm" style="margin:6px 0 12px;">${escapeHtml(L(
        'Estimativa baseada exclusivamente nos valores informados pelo usuário (consumo real pode variar conforme tráfego, relevo e ar-condicionado).',
        'Estimate based solely on user-provided values (actual fuel economy varies with traffic, terrain, and A/C).',
        'Estimación basada exclusivamente en los valores introducidos por el usuario (el consumo real puede variar según tráfico, relieve y climatización).'
      ))}</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="tr-fuel">${escapeHtml(L('Combustível', 'Fuel', 'Combustible'))}</label>
          <select id="tr-fuel" class="form-select">${FUEL_TYPES.map((f) => `<option value="${f.id}">${escapeHtml(getFuelTypeName(f))}</option>`).join('')}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-dist">${escapeHtml(L('Distância total (km)', 'Total distance (km)', 'Distancia total (km)'))}</label>
          <input type="number" id="tr-dist" class="form-input" value="420" min="1" step="0.1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-cons">${escapeHtml(L('Consumo (km/L)', 'Fuel economy (km/L)', 'Consumo (km/L)'))}</label>
          <input type="number" id="tr-cons" class="form-input" value="12.5" min="0.1" step="0.1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-price">${escapeHtml(L('Preço do combustível', 'Fuel price', 'Precio del combustible'))} (${escapeHtml(cur)}/L)</label>
          <input type="number" id="tr-price" class="form-input" value="5.99" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-pax">${escapeHtml(L('Passageiros', 'Passengers', 'Pasajeros'))}</label>
          <input type="number" id="tr-pax" class="form-input" value="4" min="1" step="1">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-tolls">${escapeHtml(L('Pedágios', 'Tolls', 'Peajes'))} (${escapeHtml(cur)})</label>
          <input type="number" id="tr-tolls" class="form-input" value="48" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-park">${escapeHtml(L('Estacionamento', 'Parking', 'Aparcamiento'))} (${escapeHtml(cur)})</label>
          <input type="number" id="tr-park" class="form-input" value="30" min="0" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label" for="tr-other">${escapeHtml(L('Outras despesas', 'Other expenses', 'Otros gastos'))} (${escapeHtml(cur)})</label>
          <input type="number" id="tr-other" class="form-input" value="0" min="0" step="0.01">
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" id="tr-calc-btn" class="btn btn-primary">${escapeHtml(L('Calcular Viagem', 'Calculate Trip', 'Calcular Viaje'))}</button>
        <button type="button" id="tr-save-scenario" class="btn btn-secondary">${escapeHtml(L('Salvar p/ Comparar Cenário', 'Save to Compare Scenario', 'Guardar p/ Comparar Escenario'))}</button>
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
          <strong>${escapeHtml(L('Litros estimados:', 'Estimated liters:', 'Litros estimados:'))}</strong> ${fmtNum(r.liters, 2)} L ·
          <strong>${escapeHtml(L('Combustível:', 'Fuel:', 'Combustible:'))}</strong> ${cur} ${fmtNum(r.fuelCost, 2)} ·
          <strong>${escapeHtml(L('Total da viagem:', 'Trip total:', 'Total del viaje:'))}</strong> ${cur} ${fmtNum(r.totalCost, 2)}<br>
          <strong>${escapeHtml(L('Por passageiro:', 'Per passenger:', 'Por pasajero:'))}</strong> ${cur} ${fmtNum(r.costPerPassenger, 2)} ·
          <strong>${escapeHtml(L('Custo por km:', 'Cost per km:', 'Coste por km:'))}</strong> ${cur} ${fmtNum(r.costPerKm, 2)}/km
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
    const scLbl = L('Cenário', 'Scenario', 'Escenario');
    const cheapestLbl = L('Mais econômico', 'Most economical', 'Más económico');
    box.innerHTML = `
      <h3 style="margin-bottom:8px;">${escapeHtml(L('Comparação de Cenários', 'Scenario Comparison', 'Comparación de Escenarios'))}</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>
            <th>${escapeHtml(scLbl)}</th>
            <th>${escapeHtml(L('Combustível', 'Fuel', 'Combustible'))}</th>
            <th>${escapeHtml(L('Litros', 'Liters', 'Litros'))}</th>
            <th>${escapeHtml(L('Total', 'Total', 'Total'))}</th>
            <th>${escapeHtml(L('Por Passageiro', 'Per Passenger', 'Por Pasajero'))}</th>
            <th>${escapeHtml(cur)}/km</th>
          </tr></thead>
          <tbody>
            ${savedScenarios.map((s, i) => `
              <tr>
                <td>${escapeHtml(scLbl)} ${i + 1} ${s.totalCost === minTotal ? `<span class="badge-pill">${escapeHtml(cheapestLbl)}</span>` : ''}</td>
                <td>${escapeHtml(s.fuel)}</td>
                <td>${fmtNum(s.liters, 2)} L</td>
                <td><strong>${cur} ${fmtNum(s.totalCost, 2)}</strong></td>
                <td>${cur} ${fmtNum(s.costPerPassenger, 2)}</td>
                <td>${cur} ${fmtNum(s.costPerKm, 2)}</td>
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
          <h2 class="panel-title">${escapeHtml(L('Idade Exata', 'Exact Age', 'Edad Exacta'))}</h2>
          ${favButton('ev-dates')}
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="dt-birth">${escapeHtml(L('Data de nascimento', 'Birth date', 'Fecha de nacimiento'))}</label>
          <input type="date" id="dt-birth" class="form-input" value="2000-05-15">
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="dt-ref">${escapeHtml(L('Data de referência', 'Reference date', 'Fecha de referencia'))}</label>
          <input type="date" id="dt-ref" class="form-input" value="${todayISO}">
        </div>
        <button type="button" id="dt-age-btn" class="btn btn-primary btn-sm" style="margin-top:10px;">${escapeHtml(L('Calcular Idade', 'Calculate Age', 'Calcular Edad'))}</button>
        <div id="dt-age-res" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">${escapeHtml(L('Diferença, Dias Úteis e Intervalo', 'Date Difference, Business Days & Span', 'Diferencia, Días Laborables e Intervalo'))}</h2>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="dt-start">${escapeHtml(L('Data inicial', 'Start date', 'Fecha inicial'))}</label>
          <input type="date" id="dt-start" class="form-input" value="${todayISO}">
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="dt-end">${escapeHtml(L('Data final', 'End date', 'Fecha final'))}</label>
          <input type="date" id="dt-end" class="form-input" value="2026-12-31">
        </div>
        <button type="button" id="dt-diff-btn" class="btn btn-primary btn-sm" style="margin-top:10px;">${escapeHtml(L('Calcular Diferença', 'Calculate Difference', 'Calcular Diferencia'))}</button>
        <div id="dt-diff-res" style="margin-top:10px;"></div>
      </div>
    </div>

    <div class="panel">
      <h2 class="panel-title">${escapeHtml(L('Somar / Subtrair Dias e Verificar Ano Bissexto', 'Add / Subtract Days & Leap Year Check', 'Sumar / Restar Días y Comprobar Año Bisiesto'))}</h2>
      <div class="form-grid" style="margin-top:10px;">
        <div class="form-group">
          <label class="form-label" for="dt-shift-base">${escapeHtml(L('Data base', 'Base date', 'Fecha base'))}</label>
          <input type="date" id="dt-shift-base" class="form-input" value="${todayISO}">
        </div>
        <div class="form-group">
          <label class="form-label" for="dt-shift-days">${escapeHtml(L('Dias (+ futuro / - passado)', 'Days (+ future / - past)', 'Días (+ futuro / - pasado)'))}</label>
          <input type="number" id="dt-shift-days" class="form-input" value="90">
        </div>
        <div class="form-group">
          <label class="form-label" for="dt-leap-year">${escapeHtml(L('Verificar ano bissexto', 'Check leap year', 'Comprobar año bisiesto'))}</label>
          <input type="number" id="dt-leap-year" class="form-input" value="2028">
        </div>
      </div>
      <button type="button" id="dt-shift-btn" class="btn btn-secondary btn-sm" style="margin-top:10px;">${escapeHtml(L('Calcular', 'Calculate', 'Calcular'))}</button>
      <div id="dt-shift-res" style="margin-top:10px;"></div>
    </div>
  `;

  function runAge() {
    const out = el.querySelector('#dt-age-res');
    try {
      const r = calcExactAge(el.querySelector('#dt-birth').value, el.querySelector('#dt-ref').value);
      const leapTxt = r.birthLeap
        ? L('Ano bissexto', 'Leap year', 'Año bisiesto')
        : L('Ano comum', 'Common year', 'Año común');
      const ageMain = L(
        `${r.years} anos, ${r.months} meses e ${r.days} dias`,
        `${r.years} years, ${r.months} months, and ${r.days} days`,
        `${r.years} años, ${r.months} meses y ${r.days} días`
      );
      const ageSub = L(
        `Total: ${fmtNum(r.totalDays, 0)} dias · Nasceu em: ${r.birthWeekday} (${leapTxt})`,
        `Total: ${fmtNum(r.totalDays, 0)} days · Born on: ${r.birthWeekday} (${leapTxt})`,
        `Total: ${fmtNum(r.totalDays, 0)} días · Nació en: ${r.birthWeekday} (${leapTxt})`
      );
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(ageMain)}</strong><br>${escapeHtml(ageSub)}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runDiff() {
    const out = el.querySelector('#dt-diff-res');
    try {
      const r = calcDateDiffComplete(el.querySelector('#dt-start').value, el.querySelector('#dt-end').value);
      const dir = r.direction === 'future'
        ? L('Faltam', 'In', 'Faltan')
        : r.direction === 'past'
          ? L('Passaram-se', 'Elapsed:', 'Han pasado')
          : L('Mesma data:', 'Same date:', 'Misma fecha:');
      const line1 = `${dir} ${fmtNum(r.totalDays, 0)} ${L('dias', 'days', 'días')}`;
      const bdays = `${fmtNum(r.businessDays, 0)} ${L('dias úteis', 'business days', 'días laborables')}`;
      const line2 = `${r.weeks} ${L('semanas', 'weeks', 'semanas')} · ~${r.monthsApprox} ${L('meses', 'months', 'meses')} · ~${r.yearsApprox} ${L('anos', 'years', 'años')} · ${fmtNum(r.hours, 0)} ${L('horas', 'hours', 'horas')}`;
      const line3 = `${L('Início:', 'Start:', 'Inicio:')} ${r.startWeekday} · ${L('Fim:', 'End:', 'Fin:')} ${r.endWeekday}`;
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(line1)}</strong> (${escapeHtml(bdays)})<br>${escapeHtml(line2)}<br>${escapeHtml(line3)}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function runShift() {
    const out = el.querySelector('#dt-shift-res');
    try {
      const r = shiftDateComplete(el.querySelector('#dt-shift-base').value, parseInt(el.querySelector('#dt-shift-days').value, 10));
      const yr = parseInt(el.querySelector('#dt-leap-year').value, 10);
      const yrStatus = isLeapYear(yr)
        ? L('Bissexto (366 dias)', 'Leap year (366 days)', 'Bisiesto (366 días)')
        : L('Comum (365 dias)', 'Common year (365 days)', 'Común (365 días)');
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Nova data:', 'New date:', 'Nueva fecha:'))}</strong> ${r.dateISO} (${escapeHtml(r.weekday)}) · <strong>${escapeHtml(L('Ano', 'Year', 'Año'))} ${yr}:</strong> ${escapeHtml(yrStatus)}</div>`;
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
  const optWord = L('Opção', 'Option', 'Opción');
  let options = [
    { label: `${optWord} 1`, color: AUTO_PALETTE[0] },
    { label: `${optWord} 2`, color: AUTO_PALETTE[1] },
    { label: `${optWord} 3`, color: AUTO_PALETTE[2] },
    { label: `${optWord} 4`, color: AUTO_PALETTE[3] },
    { label: `${optWord} 5`, color: AUTO_PALETTE[4] },
    { label: `${optWord} 6`, color: AUTO_PALETTE[5] }
  ];
  let currentAngle = 0;
  let spinning = false;
  let history = [];

  const defaultTeamNames = L(
    'Ana\nBruno\nCarlos\nDaniela\nEduardo\nFernanda',
    'Alice\nBruno\nClara\nDaniel\nEmma\nFelix',
    'Ana\nBruno\nCarlos\nDaniela\nEduardo\nFernanda'
  );

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="panel-header" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <h2 class="panel-title">${escapeHtml(L('Roleta Visual Personalizável (CSPRNG)', 'Customizable Visual Wheel (CSPRNG)', 'Ruleta Visual Personalizable (CSPRNG)'))}</h2>
        ${favButton('ev-roulette')}
      </div>
      <div class="form-grid" style="align-items:start;margin-top:12px;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
          <div style="position:relative;display:inline-flex;align-items:center;justify-content:center;">
            <div style="position:absolute;top:-8px;z-index:2;width:0;height:0;border-left:12px solid transparent;border-right:12px solid transparent;border-top:22px solid var(--accent);"></div>
            <canvas id="roulette-canvas" width="320" height="320" style="max-width:100%;height:auto;border-radius:50%;"></canvas>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" id="rl-spin-btn" class="btn btn-primary">🎯 ${escapeHtml(L('Girar Roleta', 'Spin Wheel', 'Girar Ruleta'))}</button>
            <button type="button" id="rl-reset-btn" class="btn btn-secondary btn-sm">${escapeHtml(L('Reiniciar', 'Reset', 'Reiniciar'))}</button>
          </div>
          <div id="rl-winner-box" style="width:100%;"></div>
        </div>

        <div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="rl-style">${escapeHtml(L('Estilo visual', 'Visual style', 'Estilo visual'))}</label>
              <select id="rl-style" class="form-select">
                <option value="classic">${escapeHtml(L('Clássico', 'Classic', 'Clásico'))}</option>
                <option value="neon">${escapeHtml(L('Alto Contraste', 'High Contrast', 'Alto Contraste'))}</option>
                <option value="minimal">${escapeHtml(L('Minimalista', 'Minimal', 'Minimalista'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-duration">${escapeHtml(L('Duração (segundos)', 'Duration (seconds)', 'Duración (segundos)'))}</label>
              <input type="number" id="rl-duration" class="form-input" value="4" min="1" max="12" step="0.5">
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-speed">${escapeHtml(L('Velocidade (voltas)', 'Speed (spins)', 'Velocidad (vueltas)'))}</label>
              <input type="number" id="rl-speed" class="form-input" value="6" min="2" max="15" step="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="rl-winners-count">${escapeHtml(L('Vencedores por giro', 'Winners per spin', 'Ganadores por giro'))}</label>
              <input type="number" id="rl-winners-count" class="form-input" value="1" min="1" max="10">
            </div>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;margin:10px 0;">
            <label><input type="checkbox" id="rl-remove-winner"> ${escapeHtml(L('Remover sorteado após giro', 'Remove winner after spin', 'Eliminar ganador tras el giro'))}</label>
            <label><input type="checkbox" id="rl-sound" checked> ${escapeHtml(L('Efeitos sonoros', 'Sound effects', 'Efectos de sonido'))}</label>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <input type="text" id="rl-new-opt" class="form-input" placeholder="${escapeHtml(L('Nova opção...', 'New option...', 'Nueva opción...'))}">
            <button type="button" id="rl-add-opt" class="btn btn-secondary btn-sm">${escapeHtml(L('Adicionar', 'Add', 'Añadir'))}</button>
          </div>
          <div id="rl-options-list" style="max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;"></div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" id="rl-auto-colors" class="btn btn-ghost btn-sm">${escapeHtml(L('Cores automáticas', 'Auto colors', 'Colores automáticos'))}</button>
            <button type="button" id="rl-save-preset" class="btn btn-ghost btn-sm">${escapeHtml(L('Salvar roleta', 'Save wheel', 'Guardar ruleta'))}</button>
            <button type="button" id="rl-load-preset" class="btn btn-ghost btn-sm">${escapeHtml(L('Carregar salva', 'Load saved', 'Cargar guardada'))}</button>
          </div>
        </div>
      </div>
    </div>

    <div class="form-grid">
      <div class="panel">
        <h2 class="panel-title">${escapeHtml(L('Sorteio de Números', 'Number Draw', 'Sorteo de Números'))}</h2>
        <div class="form-grid" style="margin-top:10px;">
          <div class="form-group"><label class="form-label" for="rn-min">${escapeHtml(L('Mínimo', 'Minimum', 'Mínimo'))}</label><input type="number" id="rn-min" class="form-input" value="1"></div>
          <div class="form-group"><label class="form-label" for="rn-max">${escapeHtml(L('Máximo', 'Maximum', 'Máximo'))}</label><input type="number" id="rn-max" class="form-input" value="100"></div>
          <div class="form-group"><label class="form-label" for="rn-cnt">${escapeHtml(L('Quantidade', 'Quantity', 'Cantidad'))}</label><input type="number" id="rn-cnt" class="form-input" value="5" min="1"></div>
        </div>
        <label style="display:block;margin:8px 0;"><input type="checkbox" id="rn-rep"> ${escapeHtml(L('Permitir repetição', 'Allow repeats', 'Permitir repetición'))}</label>
        <button type="button" id="rn-btn" class="btn btn-secondary btn-sm">${escapeHtml(L('Sortear Números', 'Draw Numbers', 'Sortear Números'))}</button>
        <div id="rn-res" style="margin-top:10px;"></div>
      </div>

      <div class="panel">
        <h2 class="panel-title">${escapeHtml(L('Formação de Equipes', 'Team Generator', 'Formación de Equipos'))}</h2>
        <div class="form-group" style="margin-top:10px;">
          <label class="form-label" for="tm-names">${escapeHtml(L('Participantes (1 por linha)', 'Participants (1 per line)', 'Participantes (1 por línea)'))}</label>
          <textarea id="tm-names" class="form-input" rows="4">${escapeHtml(defaultTeamNames)}</textarea>
        </div>
        <div class="form-group" style="margin-top:8px;">
          <label class="form-label" for="tm-cnt">${escapeHtml(L('Número de equipes', 'Number of teams', 'Número de equipos'))}</label>
          <input type="number" id="tm-cnt" class="form-input" value="2" min="2">
        </div>
        <button type="button" id="tm-btn" class="btn btn-secondary btn-sm" style="margin-top:8px;">${escapeHtml(L('Sortear Equipes', 'Generate Teams', 'Sortear Equipos'))}</button>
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
    const rmLbl = L('Remover', 'Remove', 'Eliminar');
    const colorLbl = L('Cor da opção', 'Option color', 'Color de la opción');
    list.innerHTML = options.map((o, i) => `
      <div style="display:flex;gap:6px;align-items:center;">
        <input type="color" class="rl-opt-color" data-i="${i}" value="${o.color}" aria-label="${escapeHtml(colorLbl)}" style="width:34px;height:32px;border:none;background:none;cursor:pointer;">
        <input type="text" class="form-input rl-opt-label" data-i="${i}" value="${escapeHtml(o.label)}" style="flex:1;">
        <button type="button" class="btn btn-ghost btn-sm rl-opt-del" data-i="${i}" aria-label="${escapeHtml(rmLbl)}">✕</button>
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
      el.querySelector('#rl-winner-box').innerHTML = `<div class="result-box">${escapeHtml(L('Roleta salva localmente no navegador.', 'Wheel saved locally in the browser.', 'Ruleta guardada localmente en el navegador.'))}</div>`;
    } catch { /* ignore */ }
  });

  el.querySelector('#rl-load-preset').addEventListener('click', () => {
    try {
      const raw = localStorage.getItem(ROULETTE_STORAGE_KEY);
      if (raw) {
        options = JSON.parse(raw);
        renderOptions();
        drawWheel();
        el.querySelector('#rl-winner-box').innerHTML = `<div class="result-box">${escapeHtml(L('Roleta carregada com sucesso.', 'Wheel loaded successfully.', 'Ruleta cargada correctamente.'))}</div>`;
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
        const resTitle = L('🎉 Resultado sorteado:', '🎉 Drawn result:', '🎉 Resultado sorteado:');
        const histLbl = L('Últimos sorteios:', 'Recent draws:', 'Últimos sorteos:');
        el.querySelector('#rl-winner-box').innerHTML = `
          <div class="result-box">
            <strong>${escapeHtml(resTitle)}</strong> ${allWinners.map((w) => `<span class="badge-pill">${escapeHtml(w.label)}</span>`).join(' ')}
            ${history.length > 1 ? `<div class="text-muted text-sm" style="margin-top:6px;">${escapeHtml(histLbl)} ${escapeHtml(history.slice(0, 5).join(' · '))}</div>` : ''}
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
      out.innerHTML = `<div class="result-box"><strong>${escapeHtml(L('Sorteados:', 'Drawn:', 'Sorteados:'))}</strong> ${nums.join(', ')}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  el.querySelector('#tm-btn').addEventListener('click', () => {
    const out = el.querySelector('#tm-res');
    try {
      const names = el.querySelector('#tm-names').value.split('\n');
      const teams = formTeams(names, parseInt(el.querySelector('#tm-cnt').value, 10));
      out.innerHTML = `<div class="result-box">${teams.map((tm) => `<div><strong>${escapeHtml(tm.name)}:</strong> ${escapeHtml(tm.members.join(', '))}</div>`).join('')}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  renderOptions();
  drawWheel();
}
