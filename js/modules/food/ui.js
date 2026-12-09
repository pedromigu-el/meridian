// MERIDIAN Food — Premium Nutritional Library, Comparator & Meal Builder UI

import { escapeHtml, formatNumber as fmtNum } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
import { FOOD_CATEGORIES, FOOD_DATABASE, FOOD_REFERENCES } from '../../data/food-database.js';
import { scaleFoodNutrients, filterAndSortFoods, sumMealNutrients, mealToCSV } from './calc.js';

const addHistory = (id) => storage.addHistory?.(id);

const FOOD_FAVS_KEY = 'meridian_food_favs_v1';
const FOOD_HIST_KEY = 'meridian_food_hist_v1';
const FOOD_MEALS_KEY = 'meridian_food_meals_v1';

const MEAT_IDS = new Set(['beef', 'pork', 'chicken', 'poultry', 'seafood']);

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

// Mathematically accurate caloric split (4 kcal/g protein, 4 kcal/g carbs, 9 kcal/g fat)
function macroCalorieSplit(p, c, f) {
  const pCal = Math.max(0, p || 0) * 4;
  const cCal = Math.max(0, c || 0) * 4;
  const fCal = Math.max(0, f || 0) * 9;
  const total = pCal + cCal + fCal;
  if (total <= 0) return { pPct: 0, cPct: 0, fPct: 0, hasData: false };
  return {
    pPct: Math.round((pCal / total) * 100),
    cPct: Math.round((cCal / total) * 100),
    fPct: Math.round((fCal / total) * 100),
    hasData: true
  };
}

function renderMacroBar(p, c, f, showLegend = false) {
  const sp = macroCalorieSplit(p, c, f);
  if (!sp.hasData) return '';
  return `
    <div>
      <div class="food-macro-bar" title="Distribuição calórica: Proteína ${sp.pPct}% · Carboidrato ${sp.cPct}% · Gordura ${sp.fPct}%">
        ${sp.pPct > 0 ? `<div class="food-bar-p" style="width:${sp.pPct}%"></div>` : ''}
        ${sp.cPct > 0 ? `<div class="food-bar-c" style="width:${sp.cPct}%"></div>` : ''}
        ${sp.fPct > 0 ? `<div class="food-bar-f" style="width:${sp.fPct}%"></div>` : ''}
      </div>
      ${showLegend ? `
        <div class="text-muted text-sm" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:6px;">
          <span><i class="food-dot food-bar-p"></i>Proteína ${sp.pPct}%</span>
          <span><i class="food-dot food-bar-c"></i>Carboidrato ${sp.cPct}%</span>
          <span><i class="food-dot food-bar-f"></i>Gordura ${sp.fPct}%</span>
        </div>
      ` : ''}
    </div>
  `;
}

export function renderFoodModule(container, initialSub = 'library', opts = {}) {
  addHistory('food-library');
  const standalone = Boolean(opts.standalone);
  const normalizedSub = initialSub === 'comparator' ? 'compare' : initialSub;

  const favs = loadSet(FOOD_FAVS_KEY);
  let recentIds = loadArr(FOOD_HIST_KEY);
  let savedMeals = loadArr(FOOD_MEALS_KEY);
  let currentMeal = [];
  let compareIds = ['fr-banana-prata', 'ch-peito-grelhado'];
  let activeCategory = 'all';
  let meatMenuOpen = false;
  let searchQuery = '';
  let sortBy = 'name';
  let onlyFavs = false;
  let selectedFood = null;
  let activeSection = ['library', 'compare', 'meal', 'sources'].includes(normalizedSub) ? normalizedSub : 'library';

  const catMap = Object.fromEntries(FOOD_CATEGORIES.map((c) => [c.id, c]));
  const primaryCats = FOOD_CATEGORIES.filter((c) => !MEAT_IDS.has(c.id));
  const meatCats = FOOD_CATEGORIES.filter((c) => MEAT_IDS.has(c.id));

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="food-hero">
      <div>
        <div class="food-hero-title">
          <h1>MERIDIAN Food</h1>
          <span class="food-count-chip">${FOOD_DATABASE.length} alimentos · TACO / TBCA / USDA</span>
        </div>
        <p class="food-hero-sub">Informação nutricional dos alimentos em um só lugar — 100% offline.</p>
      </div>
      <div class="food-nav-pills" id="food-main-tabs" role="tablist">
        <button type="button" class="food-nav-pill ${activeSection === 'library' ? 'active' : ''}" data-sec="library">🍎 Biblioteca</button>
        <button type="button" class="food-nav-pill ${activeSection === 'compare' ? 'active' : ''}" data-sec="compare">⚖️ Comparador</button>
        <button type="button" class="food-nav-pill ${activeSection === 'meal' ? 'active' : ''}" data-sec="meal" id="food-meal-tab-btn">🥗 Refeição</button>
        <button type="button" class="food-nav-pill ${activeSection === 'sources' ? 'active' : ''}" data-sec="sources">📚 Fontes</button>
      </div>
    </div>`}

    <div id="food-section-body"></div>
  `;

  const bodyEl = container.querySelector('#food-section-body');

  function updateMealBadge() {
    const btn = container.querySelector('#food-meal-tab-btn');
    if (btn) btn.textContent = currentMeal.length > 0 ? `🥗 Refeição (${currentMeal.length})` : '🥗 Refeição';
  }

  function recordConsult(foodId) {
    recentIds = [foodId, ...recentIds.filter((id) => id !== foodId)].slice(0, 10);
    saveArr(FOOD_HIST_KEY, recentIds);
  }

  function renderSection() {
    updateMealBadge();
    container.querySelectorAll('#food-main-tabs .food-nav-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.sec === activeSection);
    });
    if (activeSection === 'library') renderLibrary();
    else if (activeSection === 'compare') renderCompare();
    else if (activeSection === 'meal') renderMealBuilder();
    else renderSources();
  }

  // --------------------------------------------------------------------------
  // BIBLIOTECA & CARTÕES REFORMULADOS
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

    const isMeatActive = MEAT_IDS.has(activeCategory);

    bodyEl.innerHTML = `
      <div class="food-toolbar">
        <div class="food-search-row">
          <div class="food-search-box ${searchQuery ? 'has-query' : ''}">
            <svg class="food-search-ico" viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="2" fill="none"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="search" id="food-search" class="form-input" value="${escapeHtml(searchQuery)}" placeholder="Pesquisar alimento, preparo ou fonte (ex.: banana, patinho, frango)...">
            ${searchQuery ? '<button type="button" id="food-search-clear" class="food-search-clear" aria-label="Limpar busca">✕</button>' : ''}
          </div>
          <select id="food-sort" class="form-select" aria-label="Ordenar alimentos">
            <option value="name" ${sortBy === 'name' ? 'selected' : ''}>Ordem alfabética (A–Z)</option>
            <option value="kcal-asc" ${sortBy === 'kcal-asc' ? 'selected' : ''}>Menos calorias</option>
            <option value="kcal-desc" ${sortBy === 'kcal-desc' ? 'selected' : ''}>Mais calorias</option>
            <option value="protein-desc" ${sortBy === 'protein-desc' ? 'selected' : ''}>Mais proteínas</option>
          </select>
          <button type="button" id="food-fav-filter" class="btn ${onlyFavs ? 'btn-primary' : 'btn-secondary'} btn-sm" style="min-height:42px;white-space:nowrap;">
            ${onlyFavs ? `★ Favoritos (${favs.size})` : `☆ Favoritos (${favs.size})`}
          </button>
        </div>

        <div class="food-cat-strip-wrap">
          <div class="food-cat-carousel">
            <button type="button" id="food-cat-prev" class="food-scroll-arrow" aria-label="Rolar categorias para a esquerda">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div class="food-cat-strip" id="food-cat-strip" role="tablist" aria-label="Categorias de alimentos" tabindex="0">
              ${primaryCats.map((c) => `
                <button type="button" class="food-cat-chip ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">
                  <span>${c.icon}</span><span>${escapeHtml(c.name)}</span>
                </button>
              `).join('')}
              <button type="button" id="food-meat-toggle" class="food-cat-chip ${isMeatActive || meatMenuOpen ? 'active' : ''}">
                <span>🥩</span><span>Carnes & Peixes ${meatMenuOpen || isMeatActive ? '▴' : '▾'}</span>
              </button>
            </div>
            <button type="button" id="food-cat-next" class="food-scroll-arrow" aria-label="Rolar categorias para a direita">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
          <div class="food-scroll-rail" id="food-scroll-rail" aria-hidden="true">
            <div class="food-scroll-thumb" id="food-scroll-thumb"></div>
          </div>

          ${meatMenuOpen || isMeatActive ? `
            <div class="food-meat-subbar">
              <span class="text-muted text-sm" style="font-weight:600;margin-right:4px;">Proteínas animais:</span>
              ${meatCats.map((c) => `
                <button type="button" class="food-cat-chip ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">
                  <span>${c.icon}</span><span>${escapeHtml(c.name)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>

      ${recentIds.length > 0 && !searchQuery && activeCategory === 'all' && !onlyFavs ? `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="text-muted text-sm">🕒 Recentes:</span>
          ${recentIds.slice(0, 6).map((id) => {
            const it = FOOD_DATABASE.find((x) => x.id === id);
            return it ? `<button type="button" class="food-cat-chip food-open-btn" data-id="${it.id}">${escapeHtml(it.name)}</button>` : '';
          }).join('')}
          <button type="button" id="food-clear-hist" class="btn btn-ghost btn-sm">Limpar</button>
        </div>
      ` : ''}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
        <p class="text-muted text-sm" style="margin:0;">Exibindo <strong>${filtered.length}</strong> alimento(s) · Valores de referência por <strong>100 g</strong></p>
        ${(activeCategory !== 'all' || searchQuery || onlyFavs) ? '<button type="button" id="food-reset-filters" class="btn btn-ghost btn-sm">Limpar filtros</button>' : ''}
      </div>

      ${filtered.length === 0 ? `
        <div class="panel" style="text-align:center;padding:32px;">
          <p class="text-muted">Nenhum alimento encontrado para os filtros atuais.</p>
          <button type="button" id="food-empty-reset" class="btn btn-secondary btn-sm" style="margin-top:8px;">Mostrar todos os alimentos</button>
        </div>
      ` : `
        <div class="food-grid">
          ${filtered.map((item) => {
            const cat = catMap[item.category] || { icon: '🍽️', name: item.category };
            const isFav = favs.has(item.id);
            return `
              <article class="food-card">
                <div class="food-card-top">
                  <div class="food-emblem" aria-hidden="true">${cat.icon}</div>
                  <div class="food-card-title-wrap">
                    <span class="food-card-cat">${escapeHtml(cat.name)}</span>
                    <h3 class="food-card-name">${escapeHtml(item.name)}</h3>
                    <span class="food-prep-tag">${escapeHtml(item.prep)}</span>
                  </div>
                  <button type="button" class="icon-btn food-fav-btn" data-id="${item.id}" aria-label="Favoritar ${escapeHtml(item.name)}" title="Favoritar">${isFav ? '★' : '☆'}</button>
                </div>

                <div class="food-kcal-hero">
                  <div class="food-kcal-main">
                    <span class="food-kcal-num">${fmtNum(item.per100g.kcal, 0)}</span>
                    <span class="food-kcal-unit">kcal&nbsp;/&nbsp;100&nbsp;g</span>
                  </div>
                  <span class="food-portion-meta">${escapeHtml(item.portionLabel)} (<span class="num-unit">${item.portionGrams}&nbsp;g</span>)</span>
                </div>

                ${renderMacroBar(item.per100g.protein, item.per100g.carbs, item.per100g.fat)}

                <div class="food-card-macros">
                  <div class="food-macro-pill">
                    <span><i class="food-dot food-bar-p"></i>Proteína</span>
                    <strong class="num-unit">${fmtNum(item.per100g.protein, 1)}&nbsp;g</strong>
                  </div>
                  <div class="food-macro-pill">
                    <span><i class="food-dot food-bar-c"></i>Carboid.</span>
                    <strong class="num-unit">${fmtNum(item.per100g.carbs, 1)}&nbsp;g</strong>
                  </div>
                  <div class="food-macro-pill">
                    <span>Fibras</span>
                    <strong class="num-unit">${fmtNum(item.per100g.fiber, 1)}&nbsp;g</strong>
                  </div>
                </div>

                <div class="food-card-actions">
                  <button type="button" class="btn btn-primary btn-sm food-open-btn" data-id="${item.id}" style="flex:1;">Ver detalhes</button>
                  <button type="button" class="btn btn-secondary btn-sm food-add-meal-btn" data-id="${item.id}">+ Refeição</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    const searchInp = bodyEl.querySelector('#food-search');
    searchInp.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderLibrary();
      const el = bodyEl.querySelector('#food-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    const clrSearch = bodyEl.querySelector('#food-search-clear');
    if (clrSearch) clrSearch.addEventListener('click', () => { searchQuery = ''; renderLibrary(); });

    bodyEl.querySelector('#food-sort').addEventListener('change', (e) => { sortBy = e.target.value; renderLibrary(); });
    bodyEl.querySelector('#food-fav-filter').addEventListener('click', () => { onlyFavs = !onlyFavs; renderLibrary(); });
    bodyEl.querySelector('#food-meat-toggle').addEventListener('click', () => { meatMenuOpen = !meatMenuOpen; renderLibrary(); });

    // Custom yellow scrollbar rail + white arrows synchronization
    const strip = bodyEl.querySelector('#food-cat-strip');
    const prevBtn = bodyEl.querySelector('#food-cat-prev');
    const nextBtn = bodyEl.querySelector('#food-cat-next');
    const rail = bodyEl.querySelector('#food-scroll-rail');
    const thumb = bodyEl.querySelector('#food-scroll-thumb');

    function syncCatScroll() {
      if (!strip || !thumb || !rail) return;
      const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
      if (maxScroll <= 1) {
        rail.style.display = 'none';
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        return;
      }
      rail.style.display = 'block';
      const ratio = strip.clientWidth / strip.scrollWidth;
      const thumbPct = Math.max(12, Math.min(100, ratio * 100));
      const posPct = (strip.scrollLeft / maxScroll) * (100 - thumbPct);
      thumb.style.width = `${thumbPct}%`;
      thumb.style.left = `${posPct}%`;
      if (prevBtn) prevBtn.disabled = strip.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = strip.scrollLeft >= maxScroll - 2;
    }

    if (strip) {
      strip.addEventListener('scroll', syncCatScroll, { passive: true });
      strip.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { strip.scrollBy({ left: 180, behavior: 'smooth' }); }
        if (e.key === 'ArrowLeft') { strip.scrollBy({ left: -180, behavior: 'smooth' }); }
      });
      if (prevBtn) prevBtn.addEventListener('click', () => strip.scrollBy({ left: -240, behavior: 'smooth' }));
      if (nextBtn) nextBtn.addEventListener('click', () => strip.scrollBy({ left: 240, behavior: 'smooth' }));
      if (rail) {
        rail.addEventListener('click', (e) => {
          const rect = rail.getBoundingClientRect();
          const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
          strip.scrollTo({ left: clickRatio * maxScroll, behavior: 'smooth' });
        });
      }
      requestAnimationFrame(syncCatScroll);
    }

    bodyEl.querySelectorAll('.food-cat-chip[data-cat]').forEach((b) => {
      b.addEventListener('click', () => {
        activeCategory = b.dataset.cat;
        if (!MEAT_IDS.has(activeCategory)) meatMenuOpen = false;
        renderLibrary();
      });
    });

    const resetBtn = bodyEl.querySelector('#food-reset-filters') || bodyEl.querySelector('#food-empty-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchQuery = '';
        onlyFavs = false;
        meatMenuOpen = false;
        renderLibrary();
      });
    }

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
          updateMealBadge();
          b.textContent = '✓ Adicionado';
          setTimeout(() => { b.textContent = '+ Refeição'; }, 900);
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // DETALHES NUTRICIONAIS REFORMULADOS
  // --------------------------------------------------------------------------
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
          <div class="food-detail-header">
            <button type="button" id="fd-back" class="btn btn-secondary btn-sm">← Voltar à biblioteca</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="fd-add-meal" class="btn btn-primary btn-sm">+ Adicionar à refeição (${fmtNum(calc.grams, 0)} g)</button>
              <button type="button" id="fd-fav" class="btn btn-ghost btn-sm">${favs.has(food.id) ? '★ Favorito' : '☆ Favoritar'}</button>
            </div>
          </div>

          <div class="food-detail-hero">
            <div class="food-emblem food-detail-emblem" aria-hidden="true">${cat.icon}</div>
            <div>
              <span class="text-muted text-sm">${escapeHtml(cat.name)} · <span class="food-prep-tag">${escapeHtml(food.prep)}</span></span>
              <h2 style="margin:4px 0;">${escapeHtml(food.name)}</h2>
              <p class="text-muted text-sm" style="margin:0;">
                Porção de referência: <strong>${escapeHtml(food.portionLabel)} (${food.portionGrams} g)</strong> ·
                Fonte: <strong>${escapeHtml(food.source)}</strong> (${food.origin === 'BR' ? 'Base Brasileira' : 'Base Internacional'})
              </p>
            </div>
          </div>

          <div class="food-qty-switcher">
            <span class="text-sm" style="font-weight:600;">Modalidade:</span>
            <button type="button" class="btn ${mode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode num-unit" data-m="100g">Por 100&nbsp;g</button>
            <button type="button" class="btn ${mode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode num-unit" data-m="portion">Por porção (${food.portionGrams}&nbsp;g)</button>
            <div style="display:inline-flex;align-items:center;gap:6px;">
              <label for="fd-custom-g" class="text-sm">Personalizado (g):</label>
              <input type="number" id="fd-custom-g" class="form-input" style="width:92px;" value="${grams}" min="1" step="1">
            </div>
          </div>

          <div class="food-kpi-grid">
            <div class="food-kpi-card accent"><span>Calorias (<span class="num-unit">${fmtNum(calc.grams, 0)}&nbsp;g</span>)</span><strong class="num-unit">${fmtNum(calc.macros.kcal, 1)}&nbsp;kcal</strong></div>
            <div class="food-kpi-card"><span>Proteínas</span><strong class="num-unit">${fmtNum(calc.macros.protein, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Carboidratos</span><strong class="num-unit">${fmtNum(calc.macros.carbs, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Fibras</span><strong class="num-unit">${fmtNum(calc.macros.fiber, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Gorduras</span><strong class="num-unit">${fmtNum(calc.macros.fat, 1)}&nbsp;g</strong></div>
          </div>

          <div style="margin-bottom:18px;">
            ${renderMacroBar(calc.macros.protein, calc.macros.carbs, calc.macros.fat, true)}
          </div>

          <div class="food-detail-cols">
            <div>
              <h3 style="margin:0 0 8px;">Macronutrientes e Indicadores</h3>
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
            </div>

            <div>
              <h3 style="margin:0 0 8px;">Micronutrientes Disponíveis na Fonte</h3>
              ${availMicros.length > 0 ? `
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Micronutriente</th><th>Quantidade</th></tr></thead>
                    <tbody>
                      ${availMicros.map(([k, v]) => {
                        const [lbl, unit] = MICRO_LABELS[k] || [k, ''];
                        return `<tr><td>${lbl}</td><td><strong>${fmtNum(v, 2)} ${unit}</strong></td></tr>`;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              ` : '<p class="text-muted text-sm">A fonte cadastrada não reporta micronutrientes adicionais para este registro.</p>'}
            </div>
          </div>

          <p class="text-muted text-sm" style="margin-top:16px;">
            ⚠️ <strong>Aviso:</strong> Valores nutricionais são informativos e podem variar conforme safra, variedade, marca e preparo. Esta ferramenta não substitui orientação médica ou nutricional.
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
  // COMPARADOR REFORMULADO
  // --------------------------------------------------------------------------
  function renderCompare() {
    let compMode = '100g';

    function paintCompare() {
      const items = compareIds.map((id) => FOOD_DATABASE.find((f) => f.id === id)).filter(Boolean);
      const rows = items.map((f) => {
        const g = compMode === '100g' ? 100 : f.portionGrams;
        return { f, g, s: scaleFoodNutrients(f, g) };
      });
      const maxProt = rows.length ? Math.max(...rows.map((r) => r.s.macros.protein)) : 0;
      const minKcal = rows.length ? Math.min(...rows.map((r) => r.s.macros.kcal)) : 0;

      bodyEl.innerHTML = `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <h2 class="panel-title" style="margin:0;">Comparador de Alimentos</h2>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn ${compMode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="100g">Por 100 g</button>
              <button type="button" class="btn ${compMode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="portion">Por porção</button>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <select id="cmp-add-sel" class="form-select" style="flex:1;min-width:220px;max-width:360px;">
              ${FOOD_DATABASE.map((f) => `<option value="${f.id}">${escapeHtml(f.name)} (${escapeHtml(f.prep)})</option>`).join('')}
            </select>
            <button type="button" id="cmp-add-btn" class="btn btn-primary btn-sm">+ Adicionar à comparação</button>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Alimento</th><th>Base</th><th>Calorias</th><th>Proteínas</th><th>Carboidratos</th><th>Fibras</th><th>Gorduras</th><th></th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(({ f, g, s }) => `
                  <tr>
                    <td><strong>${escapeHtml(f.name)}</strong><br><span class="text-muted text-sm">${escapeHtml(f.prep)}</span></td>
                    <td>${g} g</td>
                    <td><strong>${fmtNum(s.macros.kcal, 1)} kcal</strong> ${rows.length > 1 && s.macros.kcal === minKcal ? '<span class="food-count-chip">Menor kcal</span>' : ''}</td>
                    <td><strong>${fmtNum(s.macros.protein, 1)} g</strong> ${rows.length > 1 && s.macros.protein === maxProt && maxProt > 0 ? '<span class="food-count-chip">+ Proteína</span>' : ''}</td>
                    <td>${fmtNum(s.macros.carbs, 1)} g</td>
                    <td>${fmtNum(s.macros.fiber, 1)} g</td>
                    <td>${fmtNum(s.macros.fat, 1)} g</td>
                    <td><button type="button" class="btn btn-ghost btn-sm cmp-del" data-id="${f.id}" aria-label="Remover">✕</button></td>
                  </tr>
                `).join('')}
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
  // MONTAGEM DE REFEIÇÃO REFORMULADA
  // --------------------------------------------------------------------------
  function renderMealBuilder() {
    const totals = sumMealNutrients(currentMeal);
    updateMealBadge();

    bodyEl.innerHTML = `
      <div class="panel" style="margin-bottom:16px;">
        <h2 class="panel-title">Montagem de Refeição</h2>
        <div class="form-grid" style="align-items:end;margin:12px 0;">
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
            <button type="button" id="ml-add" class="btn btn-primary" style="width:100%;">+ Adicionar alimento</button>
          </div>
        </div>

        ${currentMeal.length === 0 ? '<p class="text-muted">Nenhum alimento adicionado ainda. Selecione acima ou clique em "+ Refeição" na biblioteca.</p>' : `
          <div class="food-kpi-grid" style="margin-top:14px;">
            <div class="food-kpi-card accent"><span>Total (<span class="num-unit">${fmtNum(totals.totalGrams, 0)}&nbsp;g</span>)</span><strong class="num-unit">${fmtNum(totals.kcal, 1)}&nbsp;kcal</strong></div>
            <div class="food-kpi-card"><span>Proteínas</span><strong class="num-unit">${fmtNum(totals.protein, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Carboidratos</span><strong class="num-unit">${fmtNum(totals.carbs, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Fibras</span><strong class="num-unit">${fmtNum(totals.fiber, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>Gorduras</span><strong class="num-unit">${fmtNum(totals.fat, 1)}&nbsp;g</strong></div>
          </div>

          <div style="margin-bottom:14px;">
            ${renderMacroBar(totals.protein, totals.carbs, totals.fat, true)}
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Alimento</th><th>Qtd (g)</th><th>Kcal</th><th>Prot</th><th>Carb</th><th>Fibras</th><th>Gord</th><th></th></tr></thead>
              <tbody>
                ${currentMeal.map((entry, idx) => {
                  const s = scaleFoodNutrients(entry.food, entry.grams);
                  return `
                    <tr>
                      <td><strong>${escapeHtml(entry.food.name)}</strong><br><span class="text-muted text-sm">${escapeHtml(entry.food.prep)}</span></td>
                      <td><input type="number" class="form-input ml-edit-g" data-i="${idx}" value="${entry.grams}" min="1" style="width:82px;"></td>
                      <td><strong>${fmtNum(s.macros.kcal, 1)}</strong></td>
                      <td>${fmtNum(s.macros.protein, 1)} g</td>
                      <td>${fmtNum(s.macros.carbs, 1)} g</td>
                      <td>${fmtNum(s.macros.fiber, 1)} g</td>
                      <td>${fmtNum(s.macros.fat, 1)} g</td>
                      <td><button type="button" class="btn btn-ghost btn-sm ml-del" data-i="${idx}" aria-label="Remover">✕</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" id="ml-save" class="btn btn-primary btn-sm">💾 Salvar refeição</button>
            <button type="button" id="ml-csv" class="btn btn-secondary btn-sm">Exportar CSV</button>
            <button type="button" id="ml-json" class="btn btn-secondary btn-sm">Exportar JSON</button>
            <button type="button" id="ml-clear" class="btn btn-danger-outline btn-sm">Limpar</button>
          </div>
        `}
      </div>

      ${savedMeals.length > 0 ? `
        <div class="panel">
          <h3 style="margin:0 0 10px;">Refeições Salvas Localmente</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${savedMeals.map((m, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--border);padding:10px 12px;border-radius:10px;flex-wrap:wrap;gap:8px;">
                <div><strong>${escapeHtml(m.name)}</strong> · <span style="color:var(--accent);font-weight:700;">${fmtNum(m.totals.kcal, 0)} kcal</span> (P: ${fmtNum(m.totals.protein, 1)}g · C: ${fmtNum(m.totals.carbs, 1)}g · G: ${fmtNum(m.totals.fat, 1)}g)</div>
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
  // FONTES E REFERÊNCIAS
  // --------------------------------------------------------------------------
  function renderSources() {
    const brCount = FOOD_DATABASE.filter((f) => f.origin === 'BR').length;
    const usCount = FOOD_DATABASE.filter((f) => f.origin === 'US').length;
    bodyEl.innerHTML = `
      <div class="panel">
        <h2 class="panel-title">Fontes Bibliográficas e Confiabilidade</h2>
        <p class="text-muted text-sm" style="margin:6px 0 14px;">
          Base atual: <strong>${FOOD_DATABASE.length} alimentos</strong> (${brCount} de fontes brasileiras e ${usCount} de base internacional USDA para complementação).
          Todos os valores por porção são calculados proporcionalmente a partir dos dados por 100 g.
        </p>
        <div style="display:grid;gap:10px;">
          ${FOOD_REFERENCES.map((ref) => `
            <div style="border:1px solid var(--border);padding:14px;border-radius:12px;">
              <strong>${escapeHtml(ref.name)}</strong> <span class="food-count-chip">${ref.origin === 'BR' ? 'Brasil' : 'Internacional'}</span>
              <div class="text-muted text-sm" style="margin-top:4px;">${escapeHtml(ref.institution)}</div>
            </div>
          `).join('')}
        </div>
        <p class="text-muted text-sm" style="margin-top:16px;">
          ⚠️ <strong>Responsabilidade:</strong> O MERIDIAN Food é uma ferramenta educativa e informativa. Não realiza diagnósticos nem prescreve dietas. Valores nutricionais podem variar conforme variedade, marca, safra e modo de preparo.
        </p>
      </div>
    `;
  }

  container.querySelector('#food-main-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.food-nav-pill');
    if (b) {
      activeSection = b.dataset.sec;
      selectedFood = null;
      renderSection();
    }
  });

  renderSection();
}
