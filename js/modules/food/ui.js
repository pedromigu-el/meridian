// MERIDIAN Food — Premium Nutritional Library, Comparator & Meal Builder UI

import { escapeHtml, formatNumber as fmtNum } from '../../core/utils.js';
import { storage } from '../../core/storage.js';
import { L, getLocale } from '../../core/i18n.js';
import {
  FOOD_CATEGORIES,
  FOOD_DATABASE,
  FOOD_REFERENCES,
  getFoodCategoryName,
  getFoodDisplay,
  getFoodReferenceDisplay
} from '../../data/food-database.js';
import { scaleFoodNutrients, filterAndSortFoods, sumMealNutrients, mealToCSV } from './calc.js';

const addHistory = (id) => storage.addHistory?.(id);

const FOOD_FAVS_KEY = 'meridian_food_favs_v1';
const FOOD_HIST_KEY = 'meridian_food_hist_v1';
const FOOD_MEALS_KEY = 'meridian_food_meals_v1';

const MEAT_IDS = new Set(['beef', 'pork', 'chicken', 'poultry', 'seafood']);

function getMicroLabel(key) {
  const map = {
    calcium: [L('Cálcio', 'Calcium', 'Calcio'), 'mg'],
    iron: [L('Ferro', 'Iron', 'Hierro'), 'mg'],
    magnesium: [L('Magnésio', 'Magnesium', 'Magnesio'), 'mg'],
    phosphorus: [L('Fósforo', 'Phosphorus', 'Fósforo'), 'mg'],
    potassium: [L('Potássio', 'Potassium', 'Potasio'), 'mg'],
    sodium: [L('Sódio', 'Sodium', 'Sodio'), 'mg'],
    zinc: [L('Zinco', 'Zinc', 'Zinc'), 'mg'],
    vitA: [L('Vitamina A', 'Vitamin A', 'Vitamina A'), 'µg'],
    vitC: [L('Vitamina C', 'Vitamin C', 'Vitamina C'), 'mg'],
    vitB6: [L('Vitamina B6', 'Vitamin B6', 'Vitamina B6'), 'mg'],
    vitB12: [L('Vitamina B12', 'Vitamin B12', 'Vitamina B12'), 'µg']
  };
  return map[key] || [key, ''];
}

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
  const protLbl = L('Proteína', 'Protein', 'Proteína');
  const carbLbl = L('Carboidrato', 'Carbs', 'Carbohidrato');
  const fatLbl = L('Gordura', 'Fat', 'Grasa');
  const titleTxt = `${L('Distribuição calórica', 'Caloric split', 'Distribución calórica')}: ${protLbl} ${sp.pPct}% · ${carbLbl} ${sp.cPct}% · ${fatLbl} ${sp.fPct}%`;
  return `
    <div>
      <div class="food-macro-bar" title="${escapeHtml(titleTxt)}">
        ${sp.pPct > 0 ? `<div class="food-bar-p" style="width:${sp.pPct}%"></div>` : ''}
        ${sp.cPct > 0 ? `<div class="food-bar-c" style="width:${sp.cPct}%"></div>` : ''}
        ${sp.fPct > 0 ? `<div class="food-bar-f" style="width:${sp.fPct}%"></div>` : ''}
      </div>
      ${showLegend ? `
        <div class="text-muted text-sm" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:6px;">
          <span><i class="food-dot food-bar-p"></i>${escapeHtml(protLbl)} ${sp.pPct}%</span>
          <span><i class="food-dot food-bar-c"></i>${escapeHtml(carbLbl)} ${sp.cPct}%</span>
          <span><i class="food-dot food-bar-f"></i>${escapeHtml(fatLbl)} ${sp.fPct}%</span>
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
  const mealTabLabel = L('Refeição', 'Meal', 'Comida');

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="food-hero">
      <div>
        <div class="food-hero-title">
          <h1>${escapeHtml(L('MERIDIAN Alimentos', 'MERIDIAN Food', 'MERIDIAN Alimentos'))}</h1>
          <span class="food-count-chip">${FOOD_DATABASE.length} ${escapeHtml(L('alimentos', 'foods', 'alimentos'))} · TACO / TBCA / USDA</span>
        </div>
        <p class="food-hero-sub">${escapeHtml(L(
          'Informação nutricional dos alimentos em um só lugar — 100% offline.',
          'Nutritional information for foods in one place — 100% offline.',
          'Información nutricional de los alimentos en un solo lugar — 100% sin conexión.'
        ))}</p>
      </div>
      <div class="food-nav-pills" id="food-main-tabs" role="tablist">
        <button type="button" class="food-nav-pill ${activeSection === 'library' ? 'active' : ''}" data-sec="library">🍎 ${escapeHtml(L('Biblioteca', 'Library', 'Biblioteca'))}</button>
        <button type="button" class="food-nav-pill ${activeSection === 'compare' ? 'active' : ''}" data-sec="compare">⚖️ ${escapeHtml(L('Comparador', 'Comparator', 'Comparador'))}</button>
        <button type="button" class="food-nav-pill ${activeSection === 'meal' ? 'active' : ''}" data-sec="meal" id="food-meal-tab-btn">🥗 ${escapeHtml(mealTabLabel)}</button>
        <button type="button" class="food-nav-pill ${activeSection === 'sources' ? 'active' : ''}" data-sec="sources">📚 ${escapeHtml(L('Fontes', 'Sources', 'Fuentes'))}</button>
      </div>
    </div>`}

    <div id="food-section-body"></div>
  `;

  const bodyEl = container.querySelector('#food-section-body');

  function updateMealBadge() {
    const btn = container.querySelector('#food-meal-tab-btn');
    if (btn) btn.textContent = currentMeal.length > 0 ? `🥗 ${mealTabLabel} (${currentMeal.length})` : `🥗 ${mealTabLabel}`;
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
    const favTxt = L('Favoritos', 'Favorites', 'Favoritos');
    const addMealBtnTxt = L('+ Refeição', '+ Meal', '+ Comida');
    const addedMealBtnTxt = L('✓ Adicionado', '✓ Added', '✓ Añadido');

    bodyEl.innerHTML = `
      <div class="food-toolbar">
        <div class="food-search-row">
          <div class="food-search-box ${searchQuery ? 'has-query' : ''}">
            <svg class="food-search-ico" viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="2" fill="none"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input type="search" id="food-search" class="form-input" value="${escapeHtml(searchQuery)}" placeholder="${escapeHtml(L(
              'Pesquisar alimento, preparo ou fonte (ex.: banana, patinho, frango)...',
              'Search food, preparation, or source (e.g., banana, beef, chicken)...',
              'Buscar alimento, preparación o fuente (p. ej., plátano, pollo, salmón)...'
            ))}">
            ${searchQuery ? `<button type="button" id="food-search-clear" class="food-search-clear" aria-label="${escapeHtml(L('Limpar busca', 'Clear search', 'Limpiar búsqueda'))}">✕</button>` : ''}
          </div>
          <select id="food-sort" class="form-select" aria-label="${escapeHtml(L('Ordenar alimentos', 'Sort foods', 'Ordenar alimentos'))}">
            <option value="name" ${sortBy === 'name' ? 'selected' : ''}>${escapeHtml(L('Ordem alfabética (A–Z)', 'Alphabetical (A–Z)', 'Orden alfabético (A–Z)'))}</option>
            <option value="kcal-asc" ${sortBy === 'kcal-asc' ? 'selected' : ''}>${escapeHtml(L('Menos calorias', 'Lowest calories', 'Menos calorías'))}</option>
            <option value="kcal-desc" ${sortBy === 'kcal-desc' ? 'selected' : ''}>${escapeHtml(L('Mais calorias', 'Highest calories', 'Más calorías'))}</option>
            <option value="protein-desc" ${sortBy === 'protein-desc' ? 'selected' : ''}>${escapeHtml(L('Mais proteínas', 'Highest protein', 'Más proteínas'))}</option>
          </select>
          <button type="button" id="food-fav-filter" class="btn ${onlyFavs ? 'btn-primary' : 'btn-secondary'} btn-sm" style="min-height:42px;white-space:nowrap;">
            ${onlyFavs ? `★ ${escapeHtml(favTxt)} (${favs.size})` : `☆ ${escapeHtml(favTxt)} (${favs.size})`}
          </button>
        </div>

        <div class="food-cat-strip-wrap">
          <div class="food-cat-carousel">
            <button type="button" id="food-cat-prev" class="food-scroll-arrow" aria-label="${escapeHtml(L('Rolar categorias para a esquerda', 'Scroll categories left', 'Desplazar categorías a la izquierda'))}">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <div class="food-cat-strip" id="food-cat-strip" role="tablist" aria-label="${escapeHtml(L('Categorias de alimentos', 'Food categories', 'Categorías de alimentos'))}" tabindex="0">
              ${primaryCats.map((c) => `
                <button type="button" class="food-cat-chip ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">
                  <span>${c.icon}</span><span>${escapeHtml(getFoodCategoryName(c))}</span>
                </button>
              `).join('')}
              <button type="button" id="food-meat-toggle" class="food-cat-chip ${isMeatActive || meatMenuOpen ? 'active' : ''}">
                <span>🥩</span><span>${escapeHtml(L('Carnes & Peixes', 'Meats & Fish', 'Carnes y Pescados'))} ${meatMenuOpen || isMeatActive ? '▴' : '▾'}</span>
              </button>
            </div>
            <button type="button" id="food-cat-next" class="food-scroll-arrow" aria-label="${escapeHtml(L('Rolar categorias para a direita', 'Scroll categories right', 'Desplazar categorías a la derecha'))}">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
          <div class="food-scroll-rail" id="food-scroll-rail" aria-hidden="true">
            <div class="food-scroll-thumb" id="food-scroll-thumb"></div>
          </div>

          ${meatMenuOpen || isMeatActive ? `
            <div class="food-meat-subbar">
              <span class="text-muted text-sm" style="font-weight:600;margin-right:4px;">${escapeHtml(L('Proteínas animais:', 'Animal proteins:', 'Proteínas animales:'))}</span>
              ${meatCats.map((c) => `
                <button type="button" class="food-cat-chip ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">
                  <span>${c.icon}</span><span>${escapeHtml(getFoodCategoryName(c))}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>

      ${recentIds.length > 0 && !searchQuery && activeCategory === 'all' && !onlyFavs ? `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="text-muted text-sm">🕒 ${escapeHtml(L('Recentes:', 'Recent:', 'Recientes:'))}</span>
          ${recentIds.slice(0, 6).map((id) => {
            const it = FOOD_DATABASE.find((x) => x.id === id);
            return it ? `<button type="button" class="food-cat-chip food-open-btn" data-id="${it.id}">${escapeHtml(getFoodDisplay(it).name)}</button>` : '';
          }).join('')}
          <button type="button" id="food-clear-hist" class="btn btn-ghost btn-sm">${escapeHtml(L('Limpar', 'Clear', 'Limpiar'))}</button>
        </div>
      ` : ''}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
        <p class="text-muted text-sm" style="margin:0;">${L(
          `Exibindo <strong>${filtered.length}</strong> alimento(s) · Valores de referência por <strong>100 g</strong>`,
          `Showing <strong>${filtered.length}</strong> food(s) · Reference values per <strong>100 g</strong>`,
          `Mostrando <strong>${filtered.length}</strong> alimento(s) · Valores de referencia por <strong>100 g</strong>`
        )}</p>
        ${(activeCategory !== 'all' || searchQuery || onlyFavs) ? `<button type="button" id="food-reset-filters" class="btn btn-ghost btn-sm">${escapeHtml(L('Limpar filtros', 'Clear filters', 'Limpiar filtros'))}</button>` : ''}
      </div>

      ${filtered.length === 0 ? `
        <div class="panel" style="text-align:center;padding:32px;">
          <p class="text-muted">${escapeHtml(L('Nenhum alimento encontrado para os filtros atuais.', 'No foods found for the current filters.', 'No se encontraron alimentos con los filtros actuales.'))}</p>
          <button type="button" id="food-empty-reset" class="btn btn-secondary btn-sm" style="margin-top:8px;">${escapeHtml(L('Mostrar todos os alimentos', 'Show all foods', 'Mostrar todos los alimentos'))}</button>
        </div>
      ` : `
        <div class="food-grid">
          ${filtered.map((item) => {
            const cat = catMap[item.category] || { icon: '🍽️', id: item.category, name: item.category };
            const d = getFoodDisplay(item);
            const isFav = favs.has(item.id);
            const favActionLbl = L('Favoritar', 'Favorite', 'Añadir a favoritos');
            return `
              <article class="food-card">
                <div class="food-card-top">
                  <div class="food-emblem" aria-hidden="true">${cat.icon}</div>
                  <div class="food-card-title-wrap">
                    <span class="food-card-cat">${escapeHtml(getFoodCategoryName(cat))}</span>
                    <h3 class="food-card-name">${escapeHtml(d.name)}</h3>
                    <span class="food-prep-tag">${escapeHtml(d.prep)}</span>
                  </div>
                  <button type="button" class="icon-btn food-fav-btn" data-id="${item.id}" aria-label="${escapeHtml(favActionLbl)} ${escapeHtml(d.name)}" title="${escapeHtml(favActionLbl)}">${isFav ? '★' : '☆'}</button>
                </div>

                <div class="food-kcal-hero">
                  <div class="food-kcal-main">
                    <span class="food-kcal-num">${fmtNum(item.per100g.kcal, 0)}</span>
                    <span class="food-kcal-unit">kcal&nbsp;/&nbsp;100&nbsp;g</span>
                  </div>
                  <span class="food-portion-meta">${escapeHtml(d.portionLabel)} (<span class="num-unit">${item.portionGrams}&nbsp;g</span>)</span>
                </div>

                ${renderMacroBar(item.per100g.protein, item.per100g.carbs, item.per100g.fat)}

                <div class="food-card-macros">
                  <div class="food-macro-pill">
                    <span><i class="food-dot food-bar-p"></i>${escapeHtml(L('Proteína', 'Protein', 'Proteína'))}</span>
                    <strong class="num-unit">${fmtNum(item.per100g.protein, 1)}&nbsp;g</strong>
                  </div>
                  <div class="food-macro-pill">
                    <span><i class="food-dot food-bar-c"></i>${escapeHtml(L('Carboid.', 'Carbs', 'Carbohid.'))}</span>
                    <strong class="num-unit">${fmtNum(item.per100g.carbs, 1)}&nbsp;g</strong>
                  </div>
                  <div class="food-macro-pill">
                    <span>${escapeHtml(L('Fibras', 'Fiber', 'Fibras'))}</span>
                    <strong class="num-unit">${fmtNum(item.per100g.fiber, 1)}&nbsp;g</strong>
                  </div>
                </div>

                <div class="food-card-actions">
                  <button type="button" class="btn btn-primary btn-sm food-open-btn" data-id="${item.id}" style="flex:1;">${escapeHtml(L('Ver detalhes', 'View details', 'Ver detalles'))}</button>
                  <button type="button" class="btn btn-secondary btn-sm food-add-meal-btn" data-id="${item.id}">${escapeHtml(addMealBtnTxt)}</button>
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
          b.textContent = addedMealBtnTxt;
          setTimeout(() => { b.textContent = addMealBtnTxt; }, 900);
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
    const cat = catMap[food.category] || { icon: '🍽️', id: food.category, name: food.category };
    const d = getFoodDisplay(food);

    function paint() {
      const grams = mode === '100g' ? 100 : mode === 'portion' ? food.portionGrams : customGrams;
      const calc = scaleFoodNutrients(food, Math.max(1, grams));
      const availMicros = Object.entries(calc.micros).filter(([, v]) => v !== null);
      const originLabel = food.origin === 'BR'
        ? L('Base Brasileira', 'Brazilian Database', 'Base Brasileña')
        : L('Base Internacional', 'International Database', 'Base Internacional');

      bodyEl.innerHTML = `
        <div class="panel">
          <div class="food-detail-header">
            <button type="button" id="fd-back" class="btn btn-secondary btn-sm">← ${escapeHtml(L('Voltar à biblioteca', 'Back to library', 'Volver a la biblioteca'))}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="fd-add-meal" class="btn btn-primary btn-sm">+ ${escapeHtml(L('Adicionar à refeição', 'Add to meal', 'Añadir a la comida'))} (${fmtNum(calc.grams, 0)} g)</button>
              <button type="button" id="fd-fav" class="btn btn-ghost btn-sm">${favs.has(food.id) ? `★ ${escapeHtml(L('Favorito', 'Favorite', 'Favorito'))}` : `☆ ${escapeHtml(L('Favoritar', 'Add favorite', 'Favorito'))}`}</button>
            </div>
          </div>

          <div class="food-detail-hero">
            <div class="food-emblem food-detail-emblem" aria-hidden="true">${cat.icon}</div>
            <div>
              <span class="text-muted text-sm">${escapeHtml(getFoodCategoryName(cat))} · <span class="food-prep-tag">${escapeHtml(d.prep)}</span></span>
              <h2 style="margin:4px 0;">${escapeHtml(d.name)}</h2>
              <p class="text-muted text-sm" style="margin:0;">
                ${escapeHtml(L('Porção de referência:', 'Reference serving:', 'Ración de referencia:'))} <strong>${escapeHtml(d.portionLabel)} (${food.portionGrams} g)</strong> ·
                ${escapeHtml(L('Fonte:', 'Source:', 'Fuente:'))} <strong>${escapeHtml(d.source)}</strong> (${escapeHtml(originLabel)})
              </p>
            </div>
          </div>

          <div class="food-qty-switcher">
            <span class="text-sm" style="font-weight:600;">${escapeHtml(L('Modalidade:', 'Mode:', 'Modalidad:'))}</span>
            <button type="button" class="btn ${mode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode num-unit" data-m="100g">${escapeHtml(L('Por 100', 'Per 100', 'Por 100'))}&nbsp;g</button>
            <button type="button" class="btn ${mode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm fd-mode num-unit" data-m="portion">${escapeHtml(L('Por porção', 'Per serving', 'Por ración'))} (${food.portionGrams}&nbsp;g)</button>
            <div style="display:inline-flex;align-items:center;gap:6px;">
              <label for="fd-custom-g" class="text-sm">${escapeHtml(L('Personalizado (g):', 'Custom (g):', 'Personalizado (g):'))}</label>
              <input type="number" id="fd-custom-g" class="form-input" style="width:92px;" value="${grams}" min="1" step="1">
            </div>
          </div>

          <div class="food-kpi-grid">
            <div class="food-kpi-card accent"><span>${escapeHtml(L('Calorias', 'Calories', 'Calorías'))} (<span class="num-unit">${fmtNum(calc.grams, 0)}&nbsp;g</span>)</span><strong class="num-unit">${fmtNum(calc.macros.kcal, 1)}&nbsp;kcal</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Proteínas', 'Protein', 'Proteínas'))}</span><strong class="num-unit">${fmtNum(calc.macros.protein, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Carboidratos', 'Carbohydrates', 'Carbohidratos'))}</span><strong class="num-unit">${fmtNum(calc.macros.carbs, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Fibras', 'Fiber', 'Fibras'))}</span><strong class="num-unit">${fmtNum(calc.macros.fiber, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Gorduras', 'Fat', 'Grasas'))}</span><strong class="num-unit">${fmtNum(calc.macros.fat, 1)}&nbsp;g</strong></div>
          </div>

          <div style="margin-bottom:18px;">
            ${renderMacroBar(calc.macros.protein, calc.macros.carbs, calc.macros.fat, true)}
          </div>

          <div class="food-detail-cols">
            <div>
              <h3 style="margin:0 0 8px;">${escapeHtml(L('Macronutrientes e Indicadores', 'Macronutrients & Indicators', 'Macronutrientes e Indicadores'))}</h3>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>${escapeHtml(L('Nutriente', 'Nutrient', 'Nutriente'))}</th><th>${escapeHtml(L('Quantidade', 'Amount', 'Cantidad'))}</th></tr></thead>
                  <tbody>
                    <tr><td><strong>${escapeHtml(L('Calorias', 'Calories', 'Calorías'))}</strong></td><td><strong>${fmtNum(calc.macros.kcal, 1)} kcal</strong></td></tr>
                    <tr><td>${escapeHtml(L('Proteínas', 'Protein', 'Proteínas'))}</td><td>${fmtNum(calc.macros.protein, 2)} g</td></tr>
                    <tr><td>${escapeHtml(L('Carboidratos totais', 'Total carbohydrates', 'Carbohidratos totales'))}</td><td>${fmtNum(calc.macros.carbs, 2)} g</td></tr>
                    <tr><td>${escapeHtml(L('Fibras alimentares', 'Dietary fiber', 'Fibra alimentaria'))}</td><td>${fmtNum(calc.macros.fiber, 2)} g</td></tr>
                    <tr><td>${escapeHtml(L('Gorduras totais', 'Total fat', 'Grasas totales'))}</td><td>${fmtNum(calc.macros.fat, 2)} g</td></tr>
                    <tr><td>${escapeHtml(L('Gorduras saturadas', 'Saturated fat', 'Grasas saturadas'))}</td><td>${fmtNum(calc.macros.satFat, 2)} g</td></tr>
                    ${calc.macros.monoFat !== null ? `<tr><td>${escapeHtml(L('Gorduras monoinsaturadas', 'Monounsaturated fat', 'Grasas monoinsaturadas'))}</td><td>${fmtNum(calc.macros.monoFat, 2)} g</td></tr>` : ''}
                    ${calc.macros.polyFat !== null ? `<tr><td>${escapeHtml(L('Gorduras poli-insaturadas', 'Polyunsaturated fat', 'Grasas poliinsaturadas'))}</td><td>${fmtNum(calc.macros.polyFat, 2)} g</td></tr>` : ''}
                    ${calc.macros.cholesterol !== null ? `<tr><td>${escapeHtml(L('Colesterol', 'Cholesterol', 'Colesterol'))}</td><td>${fmtNum(calc.macros.cholesterol, 1)} mg</td></tr>` : ''}
                    ${calc.macros.water !== null ? `<tr><td>${escapeHtml(L('Água (umidade)', 'Water (moisture)', 'Agua (humedad)'))}</td><td>${fmtNum(food.per100g.water, 1)}%</td></tr>` : ''}
                    <tr><td>${escapeHtml(L('Densidade energética', 'Energy density', 'Densidad energética'))}</td><td>${fmtNum(calc.energyDensity, 2)} kcal/g</td></tr>
                    <tr><td>${escapeHtml(L('Relação proteína / 100 kcal', 'Protein per 100 kcal', 'Relación proteína / 100 kcal'))}</td><td>${fmtNum(calc.proteinPer100Kcal, 1)} g / 100 kcal</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 style="margin:0 0 8px;">${escapeHtml(L('Micronutrientes Disponíveis na Fonte', 'Micronutrients Available in Source', 'Micronutrientes Disponibles en la Fuente'))}</h3>
              ${availMicros.length > 0 ? `
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>${escapeHtml(L('Micronutriente', 'Micronutrient', 'Micronutriente'))}</th><th>${escapeHtml(L('Quantidade', 'Amount', 'Cantidad'))}</th></tr></thead>
                    <tbody>
                      ${availMicros.map(([k, v]) => {
                        const [lbl, unit] = getMicroLabel(k);
                        return `<tr><td>${escapeHtml(lbl)}</td><td><strong>${fmtNum(v, 2)} ${unit}</strong></td></tr>`;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              ` : `<p class="text-muted text-sm">${escapeHtml(L('A fonte cadastrada não reporta micronutrientes adicionais para este registro.', 'The listed source does not report additional micronutrients for this entry.', 'La fuente registrada no informa micronutrientes adicionales para este registro.'))}</p>`}
            </div>
          </div>

          <p class="text-muted text-sm" style="margin-top:16px;">
            ⚠️ <strong>${escapeHtml(L('Aviso:', 'Notice:', 'Aviso:'))}</strong> ${escapeHtml(L(
              'Valores nutricionais são informativos e podem variar conforme safra, variedade, marca e preparo. Esta ferramenta não substitui orientação médica ou nutricional.',
              'Nutritional values are informational and may vary by harvest, variety, brand, and preparation. This tool does not replace medical or nutritional advice.',
              'Los valores nutricionales son informativos y pueden variar según cosecha, variedad, marca y preparación. Esta herramienta no sustituye la orientación médica ni nutricional.'
            ))}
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
        return { f, d: getFoodDisplay(f), g, s: scaleFoodNutrients(f, g) };
      });
      const maxProt = rows.length ? Math.max(...rows.map((r) => r.s.macros.protein)) : 0;
      const minKcal = rows.length ? Math.min(...rows.map((r) => r.s.macros.kcal)) : 0;
      const rmLbl = L('Remover', 'Remove', 'Eliminar');

      bodyEl.innerHTML = `
        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <h2 class="panel-title" style="margin:0;">${escapeHtml(L('Comparador de Alimentos', 'Food Comparator', 'Comparador de Alimentos'))}</h2>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn ${compMode === '100g' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="100g">${escapeHtml(L('Por 100 g', 'Per 100 g', 'Por 100 g'))}</button>
              <button type="button" class="btn ${compMode === 'portion' ? 'btn-primary' : 'btn-secondary'} btn-sm cmp-m" data-m="portion">${escapeHtml(L('Por porção', 'Per serving', 'Por ración'))}</button>
            </div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <select id="cmp-add-sel" class="form-select" style="flex:1;min-width:220px;max-width:360px;" aria-label="${escapeHtml(L('Selecionar alimento para comparar', 'Select food to compare', 'Seleccionar alimento para comparar'))}">
              ${FOOD_DATABASE.map((f) => {
                const fd = getFoodDisplay(f);
                return `<option value="${f.id}">${escapeHtml(fd.name)} (${escapeHtml(fd.prep)})</option>`;
              }).join('')}
            </select>
            <button type="button" id="cmp-add-btn" class="btn btn-primary btn-sm">+ ${escapeHtml(L('Adicionar à comparação', 'Add to comparison', 'Añadir a la comparación'))}</button>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${escapeHtml(L('Alimento', 'Food', 'Alimento'))}</th>
                  <th>${escapeHtml(L('Base', 'Base', 'Base'))}</th>
                  <th>${escapeHtml(L('Calorias', 'Calories', 'Calorías'))}</th>
                  <th>${escapeHtml(L('Proteínas', 'Protein', 'Proteínas'))}</th>
                  <th>${escapeHtml(L('Carboidratos', 'Carbs', 'Carbohidratos'))}</th>
                  <th>${escapeHtml(L('Fibras', 'Fiber', 'Fibras'))}</th>
                  <th>${escapeHtml(L('Gorduras', 'Fat', 'Grasas'))}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(({ f, d, g, s }) => `
                  <tr>
                    <td><strong>${escapeHtml(d.name)}</strong><br><span class="text-muted text-sm">${escapeHtml(d.prep)}</span></td>
                    <td>${g} g</td>
                    <td><strong>${fmtNum(s.macros.kcal, 1)} kcal</strong> ${rows.length > 1 && s.macros.kcal === minKcal ? `<span class="food-count-chip">${escapeHtml(L('Menor kcal', 'Lowest kcal', 'Menos kcal'))}</span>` : ''}</td>
                    <td><strong>${fmtNum(s.macros.protein, 1)} g</strong> ${rows.length > 1 && s.macros.protein === maxProt && maxProt > 0 ? `<span class="food-count-chip">${escapeHtml(L('+ Proteína', '+ Protein', '+ Proteína'))}</span>` : ''}</td>
                    <td>${fmtNum(s.macros.carbs, 1)} g</td>
                    <td>${fmtNum(s.macros.fiber, 1)} g</td>
                    <td>${fmtNum(s.macros.fat, 1)} g</td>
                    <td><button type="button" class="btn btn-ghost btn-sm cmp-del" data-id="${f.id}" aria-label="${escapeHtml(rmLbl)}">✕</button></td>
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
    const rmLbl = L('Remover', 'Remove', 'Eliminar');
    const fatInit = L('G', 'F', 'G');

    bodyEl.innerHTML = `
      <div class="panel" style="margin-bottom:16px;">
        <h2 class="panel-title">${escapeHtml(L('Montagem de Refeição', 'Meal Builder', 'Planificador de Comida'))}</h2>
        <div class="form-grid" style="align-items:end;margin:12px 0;">
          <div class="form-group">
            <label class="form-label" for="ml-food">${escapeHtml(L('Alimento', 'Food', 'Alimento'))}</label>
            <select id="ml-food" class="form-select">
              ${FOOD_DATABASE.map((f) => {
                const fd = getFoodDisplay(f);
                return `<option value="${f.id}">${escapeHtml(fd.name)} (${escapeHtml(fd.prep)})</option>`;
              }).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ml-grams">${escapeHtml(L('Quantidade (g)', 'Quantity (g)', 'Cantidad (g)'))}</label>
            <input type="number" id="ml-grams" class="form-input" value="100" min="1">
          </div>
          <div class="form-group">
            <button type="button" id="ml-add" class="btn btn-primary" style="width:100%;">+ ${escapeHtml(L('Adicionar alimento', 'Add food', 'Añadir alimento'))}</button>
          </div>
        </div>

        ${currentMeal.length === 0 ? `<p class="text-muted">${escapeHtml(L(
          'Nenhum alimento adicionado ainda. Selecione acima ou clique em "+ Refeição" na biblioteca.',
          'No foods added yet. Select one above or click "+ Meal" in the library.',
          'Ningún alimento añadido aún. Seleccione arriba o pulse "+ Comida" en la biblioteca.'
        ))}</p>` : `
          <div class="food-kpi-grid" style="margin-top:14px;">
            <div class="food-kpi-card accent"><span>${escapeHtml(L('Total', 'Total', 'Total'))} (<span class="num-unit">${fmtNum(totals.totalGrams, 0)}&nbsp;g</span>)</span><strong class="num-unit">${fmtNum(totals.kcal, 1)}&nbsp;kcal</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Proteínas', 'Protein', 'Proteínas'))}</span><strong class="num-unit">${fmtNum(totals.protein, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Carboidratos', 'Carbohydrates', 'Carbohidratos'))}</span><strong class="num-unit">${fmtNum(totals.carbs, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Fibras', 'Fiber', 'Fibras'))}</span><strong class="num-unit">${fmtNum(totals.fiber, 1)}&nbsp;g</strong></div>
            <div class="food-kpi-card"><span>${escapeHtml(L('Gorduras', 'Fat', 'Grasas'))}</span><strong class="num-unit">${fmtNum(totals.fat, 1)}&nbsp;g</strong></div>
          </div>

          <div style="margin-bottom:14px;">
            ${renderMacroBar(totals.protein, totals.carbs, totals.fat, true)}
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead><tr>
                <th>${escapeHtml(L('Alimento', 'Food', 'Alimento'))}</th>
                <th>${escapeHtml(L('Qtd (g)', 'Qty (g)', 'Cant. (g)'))}</th>
                <th>kcal</th>
                <th>${escapeHtml(L('Prot', 'Prot', 'Prot'))}</th>
                <th>${escapeHtml(L('Carb', 'Carb', 'Carb'))}</th>
                <th>${escapeHtml(L('Fibras', 'Fiber', 'Fibras'))}</th>
                <th>${escapeHtml(L('Gord', 'Fat', 'Grasa'))}</th>
                <th></th>
              </tr></thead>
              <tbody>
                ${currentMeal.map((entry, idx) => {
                  const s = scaleFoodNutrients(entry.food, entry.grams);
                  const d = getFoodDisplay(entry.food);
                  return `
                    <tr>
                      <td><strong>${escapeHtml(d.name)}</strong><br><span class="text-muted text-sm">${escapeHtml(d.prep)}</span></td>
                      <td><input type="number" class="form-input ml-edit-g" data-i="${idx}" value="${entry.grams}" min="1" style="width:82px;" aria-label="${escapeHtml(L('Quantidade em gramas', 'Quantity in grams', 'Cantidad en gramos'))}"></td>
                      <td><strong>${fmtNum(s.macros.kcal, 1)}</strong></td>
                      <td>${fmtNum(s.macros.protein, 1)} g</td>
                      <td>${fmtNum(s.macros.carbs, 1)} g</td>
                      <td>${fmtNum(s.macros.fiber, 1)} g</td>
                      <td>${fmtNum(s.macros.fat, 1)} g</td>
                      <td><button type="button" class="btn btn-ghost btn-sm ml-del" data-i="${idx}" aria-label="${escapeHtml(rmLbl)}">✕</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" id="ml-save" class="btn btn-primary btn-sm">💾 ${escapeHtml(L('Salvar refeição', 'Save meal', 'Guardar comida'))}</button>
            <button type="button" id="ml-csv" class="btn btn-secondary btn-sm">${escapeHtml(L('Exportar CSV', 'Export CSV', 'Exportar CSV'))}</button>
            <button type="button" id="ml-json" class="btn btn-secondary btn-sm">${escapeHtml(L('Exportar JSON', 'Export JSON', 'Exportar JSON'))}</button>
            <button type="button" id="ml-clear" class="btn btn-danger-outline btn-sm">${escapeHtml(L('Limpar', 'Clear', 'Limpiar'))}</button>
          </div>
        `}
      </div>

      ${savedMeals.length > 0 ? `
        <div class="panel">
          <h3 style="margin:0 0 10px;">${escapeHtml(L('Refeições Salvas Localmente', 'Locally Saved Meals', 'Comidas Guardadas Localmente'))}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${savedMeals.map((m, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid var(--border);padding:10px 12px;border-radius:10px;flex-wrap:wrap;gap:8px;">
                <div><strong>${escapeHtml(m.name)}</strong> · <span style="color:var(--accent);font-weight:700;">${fmtNum(m.totals.kcal, 0)} kcal</span> (P: ${fmtNum(m.totals.protein, 1)}g · C: ${fmtNum(m.totals.carbs, 1)}g · ${fatInit}: ${fmtNum(m.totals.fat, 1)}g)</div>
                <button type="button" class="btn btn-ghost btn-sm ml-del-saved" data-i="${i}">${escapeHtml(L('Excluir', 'Delete', 'Eliminar'))}</button>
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
      const loc = getLocale();
      const now = new Date();
      const mealPrefix = L('Refeição', 'Meal', 'Comida', loc);
      savedMeals.unshift({
        name: `${mealPrefix} ${now.toLocaleDateString(loc)} ${now.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}`,
        totals,
        items: currentMeal.map((c) => ({ id: c.food.id, name: getFoodDisplay(c.food, loc).name, grams: c.grams }))
      });
      saveArr(FOOD_MEALS_KEY, savedMeals);
      renderMealBuilder();
    });
    const csvBtn = bodyEl.querySelector('#ml-csv');
    if (csvBtn) csvBtn.addEventListener('click', () => {
      const fname = L('meridian-refeicao.csv', 'meridian-meal.csv', 'meridian-comida.csv');
      downloadText(fname, mealToCSV(currentMeal, totals, getLocale()), 'text/csv;charset=utf-8');
    });
    const jsonBtn = bodyEl.querySelector('#ml-json');
    if (jsonBtn) jsonBtn.addEventListener('click', () => {
      const loc = getLocale();
      const fname = L('meridian-refeicao.json', 'meridian-meal.json', 'meridian-comida.json', loc);
      downloadText(fname, JSON.stringify({ totals, items: currentMeal.map((c) => ({ food: getFoodDisplay(c.food, loc).name, grams: c.grams })) }, null, 2), 'application/json');
    });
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
        <h2 class="panel-title">${escapeHtml(L('Fontes Bibliográficas e Confiabilidade', 'Bibliographic Sources & Reliability', 'Fuentes Bibliográficas y Fiabilidad'))}</h2>
        <p class="text-muted text-sm" style="margin:6px 0 14px;">
          ${L(
            `Base atual: <strong>${FOOD_DATABASE.length} alimentos</strong> (${brCount} de fontes brasileiras e ${usCount} de base internacional USDA para complementação). Todos os valores por porção são calculados proporcionalmente a partir dos dados por 100 g.`,
            `Current database: <strong>${FOOD_DATABASE.length} foods</strong> (${brCount} from Brazilian sources and ${usCount} from USDA international database as complement). All per-serving values are computed proportionally from per-100 g data.`,
            `Base actual: <strong>${FOOD_DATABASE.length} alimentos</strong> (${brCount} de fuentes brasileñas y ${usCount} de la base internacional USDA como complemento). Todos los valores por ración se calculan proporcionalmente a partir de los datos por 100 g.`
          )}
        </p>
        <div style="display:grid;gap:10px;">
          ${FOOD_REFERENCES.map((ref) => {
            const rd = getFoodReferenceDisplay(ref);
            const badge = ref.origin === 'BR'
              ? L('Brasil', 'Brazil', 'Brasil')
              : L('Internacional', 'International', 'Internacional');
            return `
              <div style="border:1px solid var(--border);padding:14px;border-radius:12px;">
                <strong>${escapeHtml(rd.name)}</strong> <span class="food-count-chip">${escapeHtml(badge)}</span>
                <div class="text-muted text-sm" style="margin-top:4px;">${escapeHtml(rd.institution)}</div>
              </div>
            `;
          }).join('')}
        </div>
        <p class="text-muted text-sm" style="margin-top:16px;">
          ⚠️ <strong>${escapeHtml(L('Responsabilidade:', 'Disclaimer:', 'Responsabilidad:'))}</strong> ${escapeHtml(L(
            'O MERIDIAN Alimentos é uma ferramenta educativa e informativa. Não realiza diagnósticos nem prescreve dietas. Valores nutricionais podem variar conforme variedade, marca, safra e modo de preparo.',
            'MERIDIAN Food is an educational and informational tool. It does not perform medical diagnoses or prescribe diets. Nutritional values may vary by variety, brand, harvest, and preparation method.',
            'MERIDIAN Alimentos es una herramienta educativa e informativa. No realiza diagnósticos ni prescribe dietas. Los valores nutricionales pueden variar según variedad, marca, cosecha y método de preparación.'
          ))}
        </p>
      </div>
    `;
  }

  container.querySelector('#food-main-tabs')?.addEventListener('click', (e) => {
    const b = e.target.closest('.food-nav-pill');
    if (b) {
      activeSection = b.dataset.sec;
      selectedFood = null;
      renderSection();
    }
  });

  renderSection();
}
