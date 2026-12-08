// MERIDIAN Food — Interactive Nutritional Library, Comparator & Meal Builder UI

import { escapeHtml, formatNumber as fmtNum } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
const addHistory = (id) => storage.addHistory?.(id);
import { FOOD_CATEGORIES, FOOD_DATABASE, FOOD_REFERENCES } from '../../data/food-database.js';
import { scaleFoodNutrients, filterAndSortFoods, sumMealNutrients, mealToCSV } from './calc.js';

const FOOD_FAVS_KEY = 'meridian_food_favs_v1';
const FOOD_HIST_KEY = 'meridian_food_hist_v1';
const FOOD_MEALS_KEY = 'meridian_food_meals_v1';

const MICRO_LABELS = {
  calcium: ['Cálcio', 'mg'],
  iron: ['Ferro', 'mg'],
  magnesium: ['Magnésio', 'mg'],
  phosphorus: ['Fósforo', 'mg'],
  potassium: ['Potássio', 'mg'],
  sodium: ['Sódio', 'mg'],
  zinc: ['Zinco', 'mg'],
  vitA: ['Vitamina A', 'µg'],
  vitC: ['Vitamina C', 'mg'],
  vitB6: ['Vitamina B6', 'mg'],
  vitB12: ['Vitamina B12', 'µg']
};

function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch { return new Set(); }
}
function saveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* ignore */ }
}
function loadArr(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function saveArr(key, arr) {
  try { localStorage.setItem(key, JSON.stringify(arr)); } catch { /* ignore */ }
}

function downloadText(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function renderFoodModule(container, initialSub = 'library') {
  addHistory('food-library');

  const favs = loadSet(FOOD_FAVS_KEY);
  let recentIds = loadArr(FOOD_HIST_KEY);
  let savedMeals = loadArr(FOOD_MEALS_KEY);
  let currentMeal = [];
  let compareIds = ['fr-banana-prata', 'ch-peito-grelhado'];
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'name';
  let onlyFavs = false;
  let selectedFood = null;
  let activeSection = ['library', 'compare', 'meal', 'sources'].includes(initialSub) ? initialSub : 'library';

  const catMap = Object.fromEntries(FOOD_CATEGORIES.map((c) => [c.id, c]));

  container.innerHTML = `
    <div class="module-header">
      <div>
        <h1 class="page-title">MERIDIAN Food</h1>
        <p class="page-subtitle">Informação nutricional dos alimentos em um só lugar — ${FOOD_DATABASE.length} alimentos (TACO, TBCA e USDA), 100% offline.</p>
      </div>
    </div>

    <div class="tabs" id="food-main-tabs">
      <button type="button" class="tab-btn ${activeSection === 'library' ? 'active' : ''}" data-sec="library">🍎 Biblioteca (${FOOD_DATABASE.length})</button>
      <button type="button" class="tab-btn ${activeSection === 'compare' ? 'active' : ''}" data-sec="compare">⚖️ Comparador</button>
      <button type="button" class="tab-btn ${activeSection === 'meal' ? 'active' : ''}" data-sec="meal">🥗 Montar Refeição</button>
      <button type="button" class="tab-btn ${activeSection === 'sources' ? 'active' : ''}" data-sec="sources">📚 Fontes & Referências</button>
    </div>

    <div id="food-section-body"></div>
  `;

  const bodyEl = container.querySelector('#food-section-body');

  function recordConsult(foodId) {
    recentIds = [foodId, ...recentIds.filter((id) => id !== foodId)].slice(0, 12);
    saveArr(FOOD_HIST_KEY, recentIds);
  }

  function renderSection() {
    container.querySelectorAll('#food-main-tabs .tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.sec === activeSection);
    });
    if (activeSection === 'library') renderLibrary();
    else if (activeSection === 'compare') renderCompare();
    else if (activeSection === 'meal') renderMealBuilder();
    else renderSources();
  }

  // --------------------------------------------------------------------------
  // BIBLIOTECA & DETALHES
  // --------------------------------------------------------------------------
  function renderLibrary() {
    if (selectedFood) {
      renderFoodDetail(selectedFood);
      return;
    }

    const filtered = filterAndSortFoods(FOOD_DATABASE, {
      category: activeCategory,
      query: searchQuery,
      sortBy,
      favoritesSet: favs,
      onlyFavorites: onlyFavs
    });

    bodyEl.innerHTML = `
      <div class="panel" style="margin-bottom:14px;">
        <div class="form-grid" style="align-items:end;">
          <div class="form-group">
            <label class="form-label" for="food-search">Pesquisar alimento</label>
            <input type="search" id="food-search" class="form-input" value="${escapeHtml(searchQuery)}" placeholder="Ex.: banana, patinho, frango, arroz, tilápia...">
          </div>
          <div class="form-group">
            <label class="form-label" for="food-sort">Ordenar por</label>
            <select id="food-sort" class="form-select">
              <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Ordem alfabética (A–Z)</option>
              <option value="kcal-asc" ${sortBy === 'kcal-asc' ? 'selected' : ''}>Menos calorias</option>
              <option value="kcal-desc" ${sortBy === 'kcal-desc' ? 'selected' : ''}>Mais calorias</option>
              <option value="protein-desc" ${sortBy === 'protein-desc' ? 'selected' : ''}>Mais proteínas</option>
            </select>
          </div>
          <div class="form-group">
            <button type="button" id="food-fav-filter" class="btn ${onlyFavs ? 'btn-primary' : 'btn-secondary'} btn-sm" style="width:100%;">
              ${onlyFavs ? '★ Mostrando Favoritos' : `☆ Favoritos (${favs.size})`}
            </button>
          </div>
        </div>

        <div id="food-cat-tabs" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
          ${FOOD_CATEGORIES.map((c) => `
            <button type="button" class="btn ${c.id === activeCategory ? 'btn-primary' : 'btn-ghost'} btn-sm food-cat-btn" data-cat="${c.id}">
              ${c.icon} ${escapeHtml(c.name)}
            </button>
          `).join('')}
        </div>
      </div>

      ${recentIds.length > 0 && !searchQuery && activeCategory === 'all' && !onlyFavs ? `
        <div class="panel" style="margin-bottom:14px;padding:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong class="text-sm">🕒 Consultados recentemente</strong>
            <button type="button" id="food-clear-hist" class="btn btn-ghost btn-sm">Limpar</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${recentIds.map((id) => {
              const it = FOOD_DATABASE.find((x) => x.id === id);
              return it ? `<button type="button" class="btn btn-secondary btn-sm food-open-btn" data-id="${it.id}">${escapeHtml(it.name)}</button>` : '';
            }).join('')}
          </div>
        </div>
      ` : ''}

      <p class="text-muted text-sm" style="margin-bottom:10px;">Exibindo <strong>${filtered.length}</strong> alimento(s) — valores nos cartões padronizados por <strong>100 g</strong>.</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;">
        ${filtered.map((item) => {
          const cat = catMap[item.category] || { icon: '🍽️', name: item.category };
          const isFav = favs.has(item.id);
          return `
            <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:start;gap:6px;">
                  <div>
                    <span class="text-muted text-sm">${cat.icon} ${escapeHtml(cat.name)}</span>
                    <h3 style="margin:2px 0 4px;font-size:1rem;">${escapeHtml(item.name)}</h3>
                    <span class="badge-pill">${escapeHtml(item.prep)}</span>
                  </div>
                  <button type="button" class="icon-btn food-fav-btn" data-id="${item.id}" title="Favoritar">${isFav ? '★' : '☆'}</button>
                </div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px;text-align:center;">
                  <div style="background:var(--bg-elevated,rgba(255,255,255,0.04));padding:6px;border-radius:8px;">
                    <div class="text-muted" style="font-size:0.7rem;">Kcal</div>
                    <strong>${fmtNum(item.per100g.kcal, 0)}</strong>
                  </div>
                  <div style="background:var(--bg-elevated,rgba(255,255,255,0.04));padding:6px;border-radius:8px;">
                    <div class="text-muted" style="font-size:0.7rem;">Prot</div>
                    <strong>${fmtNum(item.per100g.protein, 1)}g</strong>
                  </div>
                  <div style="background:var(--bg-elevated,rgba(255,255,255,0.04));padding:6px;border-radius:8px;">
                    <div class="text-muted" style="font-size:0.7rem;">Carb</div>
                    <strong>${fmtNum(item.per100g.carbs, 1)}g</strong>
                  </div>
                  <div style="background:var(--bg-elevated,rgba(255,255,255,0.04));padding:6px;border-radius:8px;">
                    <div class="text-muted" style="font-size:0.7rem;">Fibra</div>
                    <strong>${fmtNum(item.per100g.fiber, 1)}g</strong>
                  </div>
                </div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-primary btn-sm food-open-btn" data-id="${item.id}" style="flex:1;">Ver detalhes</button>
                <button type="button" class="btn btn-secondary btn-sm food-add-meal-btn" data-id="${item.id}" title="Adicionar à refeição">+ Refeição</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    bodyEl.querySelector('#food-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderLibrary();
      const inp = bodyEl.querySelector('#food-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    bodyEl.querySelector('#food-sort').addEventListener('change', (e) => { sortBy = e.target.value; renderLibrary(); });
    bodyEl.querySelector('#food-fav-filter').addEventListener('click', () => { onlyFavs = !onlyFavs; renderLibrary(); });
    bodyEl.querySelectorAll('.food-cat-btn').forEach((b) => {
      b.addEventListener('click', () => { activeCategory = b.dataset.cat; renderLibrary(); });
    });
    const clrHist = bodyEl.querySelector('#food-clear-hist');
    if (clrHist) clrHist.addEventListener('click', () => { recentIds = []; saveArr(FOOD_HIST_KEY, []); renderLibrary(); });

    bodyEl.querySelectorAll('.food-fav-btn').forEach((b) => {
      b.addEventListener('click', () => {
        if (favs.has(b.dataset.id)) favs.delete(b.dataset.id);
        else favs.add(b.dataset.id);
        saveSet(FOOD_FAVS_KEY, favs);
        renderLibrary();
      });
    });

    bodyEl.querySelectorAll('.food-open-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const found = FOOD_DATABASE.find((x) => x.id === b.dataset.id);
        if (found) {
          selectedFood = found;
          recordConsult(found.id);
          renderLibrary();
        }
      });
    });

    bodyEl.querySelectorAll('.food-add-meal-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const found = FOOD_DATABASE.find((x) => x.id === b.dataset.id);
        if (found) {
          currentMeal.push({ food: found, grams: found.portionGrams });
          b.textContent = '✓ Adicionado';
          setTimeout(() => { b.textContent = '+ Refeição'; }, 900);
        }
      });
    });
  }

  function renderFoodDetail(food) {
    let mode = '100g';
    let customGrams = 100;
    const cat = catMap[food.category] || { icon: '🍽️', name: food.category };

    function paint() {
      const grams = mode === '100g' ? 100 : mode === 'portion' ? food.portionGrams : customGrams;
      const calc = scaleFoodNutrients(food, Math.max(1, grams));
      const availMicros = Object.entries(calc.micros).filter(([, v]) => v !== null);

      bodyEl.innerHTML = `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" id="fd-back" class="btn btn-secondary btn-sm">← Voltar à biblioteca</button>
            <div style="display:flex;gap:6px;">
              <button type="button" id="fd-add-meal" class="btn btn-secondary btn-sm">+ Adicionar à refeição</button>
              <button type="button" id="fd-fav" class="btn btn-ghost btn-sm">${favs.has(food.id) ? '★ Favorito' : '☆ Favoritar'}</button>
            </div>
          </div>

          <span class="text-muted text-sm">${cat.icon} ${escapeHtml(cat.name)} · ${escapeHtml(food.prep)}</span>
          <h2 style="margin:4px 0 8px;">${escapeHtml(food.name)}</h2>
          <p class="text-muted text-sm">Porção de referência: <strong>${escapeHtml(food.portionLabel)} (${food.portionGrams} g)</strong> · Fonte: <strong>${escapeHtml(food.source)}</strong> (${food.origin === 'BR' ? 'Base Brasileira' : 'Base Internacional'})</p>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0;">
            <button type="button" class="btn ${mode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode" data-m="100g">Por 100 g</button>
            <button type="button" class="btn ${mode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode" data-m="portion">Por porção (${food.portionGrams} g)</button>
            <div style="display:inline-flex;align-items:center;gap:6px;">
              <label for="fd-custom-g" class="text-sm">Personalizado (g):</label>
              <input type="number" id="fd-custom-g" class="form-input" style="width:90px;" value="${grams}" min="1" step="1">
            </div>
          </div>

          <h3 style="margin:12px 0 8px;">Macronutrientes (para ${fmtNum(calc.grams, 1)} g)</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Nutriente</th><th>Quantidade</th></tr></thead>
              <tbody>
                <tr><td><strong>Calorias</strong></td><td><strong>${fmtNum(calc.macros.kcal, 1)} kcal</strong></td></tr>
                <tr><td>Proteínas</td><td>${fmtNum(calc.macros.protein, 2)} g</td></tr>
                <tr><td>Carboidratos totais</td><td>${fmtNum(calc.macros.carbs, 2)} g</td></tr>
                <tr><td>Fibras alimentares</td><td>${fmtNum(calc.macros.fiber, 2)} g</td></tr>
                <tr><td>Gorduras totais</td><td>${fmtNum(calc.macros.fat, 2)} g</td></tr>
                <tr><td>Gorduras saturadas</td><td>${fmtNum(calc.macros.satFat, 2)} g</td></tr>
                ${calc.macros.monoFat !== null ? `<tr><td>Gorduras monoinsaturadas</td><td>${fmtNum(calc.macros.monoFat, 2)} g</td></tr>` : ''}
                ${calc.macros.polyFat !== null ? `<tr><td>Gorduras poli-insaturadas</td><td>${fmtNum(calc.macros.polyFat, 2)} g</td></tr>` : ''}
                ${calc.macros.cholesterol !== null ? `<tr><td>Colesterol</td><td>${fmtNum(calc.macros.cholesterol, 1)} mg</td></tr>` : ''}
                ${calc.macros.water !== null ? `<tr><td>Água (umidade)</td><td>${fmtNum(food.per100g.water, 1)}%</td></tr>` : ''}
                <tr><td>Densidade energética</td><td>${fmtNum(calc.energyDensity, 2)} kcal/g</td></tr>
                <tr><td>Relação proteína / 100 kcal</td><td>${fmtNum(calc.proteinPer100Kcal, 1)} g / 100 kcal</td></tr>
              </tbody>
            </table>
          </div>

          ${availMicros.length > 0 ? `
            <h3 style="margin:16px 0 8px;">Micronutrientes Disponíveis na Fonte</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Micronutriente</th><th>Quantidade</th></tr></thead>
                <tbody>
                  ${availMicros.map(([k, v]) => {
                    const [lbl, unit] = MICRO_LABELS[k] || [k, ''];
                    return `<tr><td>${lbl}</td><td>${fmtNum(v, 2)} ${unit}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}

          <p class="text-muted text-sm" style="margin-top:14px;">
            ⚠️ <strong>Aviso:</strong> Valores nutricionais são informativos e podem variar conforme safra, marca e preparo. Esta ferramenta não substitui orientação médica ou nutricional.
          </p>
        </div>
      `;

      bodyEl.querySelector('#fd-back').addEventListener('click', () => { selectedFood = null; renderLibrary(); });
      bodyEl.querySelector('#fd-fav').addEventListener('click', () => {
        if (favs.has(food.id)) favs.delete(food.id);
        else favs.add(food.id);
        saveSet(FOOD_FAVS_KEY, favs);
        paint();
      });
      bodyEl.querySelector('#fd-add-meal').addEventListener('click', () => {
        currentMeal.push({ food, grams: calc.grams });
        activeSection = 'meal';
        renderSection();
      });
      bodyEl.querySelectorAll('.fd-mode').forEach((b) => {
        b.addEventListener('click', () => { mode = b.dataset.m; paint(); });
      });
      bodyEl.querySelector('#fd-custom-g').addEventListener('change', (e) => {
        const val = parseFloat(e.target.value);
        if (val > 0) { mode = 'custom'; customGrams = val; paint(); }
      });
    }

    paint();
  }

  // --------------------------------------------------------------------------
  // COMPARADOR DE ALIMENTOS
  // --------------------------------------------------------------------------
  function renderCompare() {
    let compMode = '100g';

    function paintCompare() {
      const items = compareIds.map((id) => FOOD_DATABASE.find((f) => f.id === id)).filter(Boolean);
      bodyEl.innerHTML = `
        <div class="panel">
          <h2 class="panel-title">Comparador de Alimentos</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;">
            <select id="cmp-add-sel" class="form-select" style="max-width:300px;">
              ${FOOD_DATABASE.map((f) => `<option value="${f.id}">${escapeHtml(f.name)} (${escapeHtml(f.prep)})</option>`).join('')}
            </select>
            <button type="button" id="cmp-add-btn" class="btn btn-primary btn-sm">+ Adicionar à comparação</button>
            <button type="button" class="btn ${compMode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="100g">Por 100 g</button>
            <button type="button" class="btn ${compMode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="portion">Por porção</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Alimento</th><th>Base</th><th>Kcal</th><th>Prot (g)</th><th>Carb (g)</th><th>Fibras (g)</th><th>Gord (g)</th><th>Ação</th>
                </tr>
              </thead>
              <tbody>
                ${items.map((f) => {
                  const g = compMode === '100g' ? 100 : f.portionGrams;
                  const s = scaleFoodNutrients(f, g);
                  return `
                    <tr>
                      <td><strong>${escapeHtml(f.name)}</strong><br><span class="text-muted text-sm">${escapeHtml(f.prep)}</span></td>
                      <td>${g} g</td>
                      <td><strong>${fmtNum(s.macros.kcal, 1)}</strong></td>
                      <td>${fmtNum(s.macros.protein, 1)}</td>
                      <td>${fmtNum(s.macros.carbs, 1)}</td>
                      <td>${fmtNum(s.macros.fiber, 1)}</td>
                      <td>${fmtNum(s.macros.fat, 1)}</td>
                      <td><button type="button" class="btn btn-ghost btn-sm cmp-del" data-id="${f.id}">✕</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      bodyEl.querySelector('#cmp-add-btn').addEventListener('click', () => {
        const id = bodyEl.querySelector('#cmp-add-sel').value;
        if (!compareIds.includes(id)) compareIds.push(id);
        paintCompare();
      });
      bodyEl.querySelectorAll('.cmp-m').forEach((b) => {
        b.addEventListener('click', () => { compMode = b.dataset.m; paintCompare(); });
      });
      bodyEl.querySelectorAll('.cmp-del').forEach((b) => {
        b.addEventListener('click', () => { compareIds = compareIds.filter((id) => id !== b.dataset.id); paintCompare(); });
      });
    }

    paintCompare();
  }

  // --------------------------------------------------------------------------
  // MONTAGEM DE REFEIÇÃO & EXPORTAÇÃO
  // --------------------------------------------------------------------------
  function renderMealBuilder() {
    const totals = sumMealNutrients(currentMeal);
    bodyEl.innerHTML = `
      <div class="panel" style="margin-bottom:16px;">
        <h2 class="panel-title">Montagem de Refeição</h2>
        <div class="form-grid" style="align-items:end;margin:10px 0;">
          <div class="form-group">
            <label class="form-label" for="ml-food">Alimento</label>
            <select id="ml-food" class="form-select">
              ${FOOD_DATABASE.map((f) => `<option value="${f.id}">${escapeHtml(f.name)} (${escapeHtml(f.prep)})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ml-grams">Quantidade (g)</label>
            <input type="number" id="ml-grams" class="form-input" value="100" min="1">
          </div>
          <div class="form-group">
            <button type="button" id="ml-add" class="btn btn-primary" style="width:100%;">+ Adicionar</button>
          </div>
        </div>

        ${currentMeal.length === 0 ? '<p class="text-muted">Nenhum alimento adicionado ainda. Selecione acima ou clique em "+ Refeição" na biblioteca.</p>' : `
          <div class="table-wrap" style="margin-top:10px;">
            <table class="data-table">
              <thead><tr><th>Alimento</th><th>Qtd (g)</th><th>Kcal</th><th>Prot</th><th>Carb</th><th>Fibras</th><th>Gord</th><th></th></tr></thead>
              <tbody>
                ${currentMeal.map((entry, idx) => {
                  const s = scaleFoodNutrients(entry.food, entry.grams);
                  return `
                    <tr>
                      <td><strong>${escapeHtml(entry.food.name)}</strong></td>
                      <td><input type="number" class="form-input ml-edit-g" data-i="${idx}" value="${entry.grams}" min="1" style="width:80px;"></td>
                      <td>${fmtNum(s.macros.kcal, 1)}</td>
                      <td>${fmtNum(s.macros.protein, 1)}g</td>
                      <td>${fmtNum(s.macros.carbs, 1)}g</td>
                      <td>${fmtNum(s.macros.fiber, 1)}g</td>
                      <td>${fmtNum(s.macros.fat, 1)}g</td>
                      <td><button type="button" class="btn btn-ghost btn-sm ml-del" data-i="${idx}">✕</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div class="result-box" style="margin-top:12px;">
            <strong>Total da Refeição (${fmtNum(totals.totalGrams, 0)} g):</strong>
            ${fmtNum(totals.kcal, 1)} kcal ·
            Prot: ${fmtNum(totals.protein, 1)} g ·
            Carb: ${fmtNum(totals.carbs, 1)} g ·
            Fibras: ${fmtNum(totals.fiber, 1)} g ·
            Gord: ${fmtNum(totals.fat, 1)} g
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" id="ml-save" class="btn btn-secondary btn-sm">💾 Salvar refeição localmente</button>
            <button type="button" id="ml-csv" class="btn btn-ghost btn-sm">Exportar CSV</button>
            <button type="button" id="ml-json" class="btn btn-ghost btn-sm">Exportar JSON</button>
            <button type="button" id="ml-clear" class="btn btn-danger-outline btn-sm">Limpar</button>
          </div>
        `}
      </div>

      ${savedMeals.length > 0 ? `
        <div class="panel">
          <h3 style="margin-bottom:8px;">Refeições Salvas Localmente</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${savedMeals.map((m, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--border);padding:8px 12px;border-radius:8px;flex-wrap:wrap;gap:8px;">
                <div><strong>${escapeHtml(m.name)}</strong> · ${fmtNum(m.totals.kcal, 0)} kcal (P: ${fmtNum(m.totals.protein, 1)}g · C: ${fmtNum(m.totals.carbs, 1)}g · G: ${fmtNum(m.totals.fat, 1)}g)</div>
                <button type="button" class="btn btn-ghost btn-sm ml-del-saved" data-i="${i}">Excluir</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    bodyEl.querySelector('#ml-add').addEventListener('click', () => {
      const food = FOOD_DATABASE.find((f) => f.id === bodyEl.querySelector('#ml-food').value);
      const grams = parseFloat(bodyEl.querySelector('#ml-grams').value);
      if (food && grams > 0) { currentMeal.push({ food, grams }); renderMealBuilder(); }
    });
    bodyEl.querySelectorAll('.ml-edit-g').forEach((inp) => {
      inp.addEventListener('change', () => {
        const g = parseFloat(inp.value);
        if (g > 0) { currentMeal[Number(inp.dataset.i)].grams = g; renderMealBuilder(); }
      });
    });
    bodyEl.querySelectorAll('.ml-del').forEach((b) => {
      b.addEventListener('click', () => { currentMeal.splice(Number(b.dataset.i), 1); renderMealBuilder(); });
    });
    const saveBtn = bodyEl.querySelector('#ml-save');
    if (saveBtn) saveBtn.addEventListener('click', () => {
      savedMeals.unshift({ name: `Refeição ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`, totals, items: currentMeal.map((c) => ({ id: c.food.id, name: c.food.name, grams: c.grams })) });
      saveArr(FOOD_MEALS_KEY, savedMeals);
      renderMealBuilder();
    });
    const csvBtn = bodyEl.querySelector('#ml-csv');
    if (csvBtn) csvBtn.addEventListener('click', () => downloadText('meridian-refeicao.csv', mealToCSV(currentMeal, totals), 'text/csv;charset=utf-8'));
    const jsonBtn = bodyEl.querySelector('#ml-json');
    if (jsonBtn) jsonBtn.addEventListener('click', () => downloadText('meridian-refeicao.json', JSON.stringify({ totals, items: currentMeal.map((c) => ({ food: c.food.name, grams: c.grams })) }, null, 2), 'application/json'));
    const clrBtn = bodyEl.querySelector('#ml-clear');
    if (clrBtn) clrBtn.addEventListener('click', () => { currentMeal = []; renderMealBuilder(); });
    bodyEl.querySelectorAll('.ml-del-saved').forEach((b) => {
      b.addEventListener('click', () => { savedMeals.splice(Number(b.dataset.i), 1); saveArr(FOOD_MEALS_KEY, savedMeals); renderMealBuilder(); });
    });
  }

  // --------------------------------------------------------------------------
  // FONTES E REFERÊNCIAS BIBLIOGRÁFICAS
  // --------------------------------------------------------------------------
  function renderSources() {
    const brCount = FOOD_DATABASE.filter((f) => f.origin === 'BR').length;
    const usCount = FOOD_DATABASE.filter((f) => f.origin === 'US').length;
    bodyEl.innerHTML = `
      <div class="panel">
        <h2 class="panel-title">Fontes Bibliográficas e Confiabilidade</h2>
        <p class="text-muted text-sm" style="margin:6px 0 12px;">
          Base atual: <strong>${FOOD_DATABASE.length} alimentos</strong> (${brCount} de fontes brasileiras e ${usCount} de base internacional USDA para complementação).
          Todos os valores por porção são calculados proporcionalmente a partir dos dados por 100 g.
        </p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${FOOD_REFERENCES.map((ref) => `
            <div style="border:1px solid var(--border);padding:12px;border-radius:10px;">
              <strong>${escapeHtml(ref.name)}</strong> <span class="badge-pill">${ref.origin === 'BR' ? 'Brasil' : 'Internacional'}</span>
              <div class="text-muted text-sm" style="margin-top:4px;">${escapeHtml(ref.institution)}</div>
            </div>
          `).join('')}
        </div>
        <p class="text-muted text-sm" style="margin-top:14px;">
          ⚠️ <strong>Responsabilidade:</strong> O MERIDIAN Food é uma ferramenta educativa e informativa. Não realiza diagnósticos nem prescreve dietas. Valores nutricionais podem variar conforme variedade, marca, safra e modo de preparo.
        </p>
      </div>
    `;
  }

  container.querySelector('#food-main-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.tab-btn');
    if (b) {
      activeSection = b.dataset.sec;
      selectedFood = null;
      renderSection();
    }
  });

  renderSection();
}
