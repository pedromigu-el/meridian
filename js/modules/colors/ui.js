// MERIDIAN Colors 2.1 Module UI (500 Main + 90 Pastel Unique OKLCH Colors, A-Z Families, WCAG, Exports)
import {
  COLOR_LIBRARY,
  COLOR_FAMILIES,
  COLOR_SHADES,
  PASTEL_LIBRARY,
  PASTEL_FAMILIES,
  ALL_COLORS_LIBRARY,
  getFamilyDisplayName,
  getShadeDisplayName,
  getColorDisplayName,
  getSortedFamilies
} from '../../data/color-library.js';
import {
  getContrastingTextColor,
  getWcagContrast,
  buildGradientCSS,
  extractSmartPalette
} from './calc.js';
import { generateAllPalettes } from './palettes.js';
import { escapeHtml, normalizeText, copyToClipboard, showToast } from '../../core/utils.js';
import { t, getLocale, L } from '../../core/i18n.js';

const COLOR_FAVS_KEY = 'meridian_v1_color_favs';
function getColorFavs() {
  try { return JSON.parse(localStorage.getItem(COLOR_FAVS_KEY) || '[]'); } catch { return []; }
}
function toggleColorFav(hex) {
  const favs = getColorFavs();
  const next = favs.includes(hex) ? favs.filter((x) => x !== hex) : [hex, ...favs];
  localStorage.setItem(COLOR_FAVS_KEY, JSON.stringify(next));
  return next;
}

const SUBTABS = [
  { id: 'library' },
  { id: 'gradients' },
  { id: 'harmonies' },
  { id: 'extractor' }
];

export function renderColorsModule(container, initialSub = 'library', opts = {}) {
  let activeSub = SUBTABS.some((t) => t.id === initialSub) ? initialSub : 'library';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('colors.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('colors.subtitle'))}</p>
      </div>
    </div>
    <div class="tabs-bar" id="colors-tabs">
      ${SUBTABS.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeSub ? 'active' : ''}" data-sub="${tb.id}">${escapeHtml(t(`colors.tabs.${tb.id}`))}</button>`).join('')}
    </div>`}
    <div id="colors-sub-content"></div>
  `;

  const subEl = container.querySelector('#colors-sub-content');
  const tabsEl = container.querySelector('#colors-tabs');

  function loadSub(id) {
    activeSub = id;
    tabsEl?.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.sub === id));
    if (id === 'library') renderLibrary(subEl);
    else if (id === 'gradients') renderGradients(subEl);
    else if (id === 'harmonies') renderHarmonies(subEl);
    else if (id === 'extractor') renderExtractor(subEl);
  }

  tabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) loadSub(btn.dataset.sub);
  });

  loadSub(activeSub);
}

function renderLibrary(el) {
  let visibleCount = 50;
  let selectedColor = COLOR_LIBRARY[305] || COLOR_LIBRARY[0]; // Amarelo Original
  let customPalette = [];
  const locale = getLocale();
  const sortedMainFamilies = getSortedFamilies(COLOR_FAMILIES, locale);

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="cl-search">${escapeHtml(L('Pesquisar por nome ou código HEX', 'Search by name or HEX code', 'Buscar por nombre o código HEX', locale))}</label>
          <input id="cl-search" class="form-input" type="search" placeholder="${escapeHtml(L('Ex: Esmeralda, Rosa pastel, #F5...', 'e.g. Emerald, Pastel Pink, #F5...', 'Ej.: Esmeralda, Rosa pastel, #F5...', locale))}">
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-style">${escapeHtml(L('Estilo de Cor', 'Color Style', 'Estilo de Color', locale))}</label>
          <select id="cl-style" class="form-select">
            <option value="all">${escapeHtml(L('Todos os estilos (500 principais + 90 pastel)', 'All styles (500 main + 90 pastel)', 'Todos los estilos (500 principales + 90 pastel)', locale))}</option>
            <option value="pastel">${escapeHtml(L('Cores pastel (90 exclusivas)', 'Pastel Colors (90 exclusive)', 'Colores pastel (90 exclusivos)', locale))}</option>
            <option value="vibrant">${escapeHtml(L('Cores vibrantes', 'Vibrant Colors', 'Colores vibrantes', locale))}</option>
            <option value="natural">${escapeHtml(L('Cores naturais', 'Natural Colors', 'Colores naturales', locale))}</option>
            <option value="neutral">${escapeHtml(L('Cores neutras', 'Neutral Colors', 'Colores neutros', locale))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-family">${escapeHtml(L('Família (50 famílias, A–Z)', 'Family (50 families, A–Z)', 'Familia (50 familias, A–Z)', locale))}</label>
          <select id="cl-family" class="form-select">
            <option value="all">${escapeHtml(L('Todas as 50 famílias (500 cores)', 'All 50 families (500 colors)', 'Todas las 50 familias (500 colores)', locale))}</option>
            <option value="__favs__">${escapeHtml(L('★ Apenas favoritas', '★ Favorites Only', '★ Solo favoritas', locale))}</option>
            ${sortedMainFamilies.map((f) => `<option value="${escapeHtml(f.family)}">${escapeHtml(getFamilyDisplayName(f.family, locale))}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-shade">${escapeHtml(L('Intensidade (10 tons)', 'Intensity (10 shades)', 'Intensidad (10 tonos)', locale))}</label>
          <select id="cl-shade" class="form-select">
            <option value="all">${escapeHtml(L('Todas as 10 intensidades', 'All 10 intensities', 'Todas las 10 intensidades', locale))}</option>
            ${COLOR_SHADES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(getShadeDisplayName(s, locale))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-actions" style="justify-content:space-between; align-items:center;">
        <span id="cl-count" class="text-sm text-secondary"></span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="cl-exp-json" class="btn btn-secondary btn-sm">${escapeHtml(L('Exportar JSON', 'Export JSON', 'Exportar JSON', locale))}</button>
          <button type="button" id="cl-exp-css" class="btn btn-secondary btn-sm">${escapeHtml(L('Exportar Variáveis CSS', 'Export CSS Variables', 'Exportar Variables CSS', locale))}</button>
        </div>
      </div>
    </div>

    <!-- Inspetor Ampliado + Contraste WCAG -->
    <div id="cl-inspector" class="panel" style="margin-bottom:16px;"></div>

    <!-- Paleta Personalizada -->
    <div id="cl-custom-wrap" class="panel hidden" style="margin-bottom:16px;"></div>

    <!-- Grid Progressivo / Faixas Pastel -->
    <div id="cl-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(180px, 1fr)); gap:12px;"></div>
    <div id="cl-more-wrap" style="text-align:center; margin-top:16px;"></div>
  `;

  const searchIn = el.querySelector('#cl-search');
  const styleSel = el.querySelector('#cl-style');
  const famSel = el.querySelector('#cl-family');
  const shadeSel = el.querySelector('#cl-shade');
  const countEl = el.querySelector('#cl-count');
  const inspectorEl = el.querySelector('#cl-inspector');
  const customWrap = el.querySelector('#cl-custom-wrap');
  const grid = el.querySelector('#cl-grid');
  const moreWrap = el.querySelector('#cl-more-wrap');

  function syncFamilyOptions() {
    const style = styleSel.value;
    const prevVal = famSel.value;
    const fams = style === 'pastel' ? getSortedFamilies(PASTEL_FAMILIES, locale) : sortedMainFamilies;
    const allLabel = style === 'pastel'
      ? L('Todas as 18 famílias pastel (90 cores)', 'All 18 pastel families (90 colors)', 'Todas las 18 familias pastel (90 colores)', locale)
      : L('Todas as 50 famílias (500 cores)', 'All 50 families (500 colors)', 'Todas las 50 familias (500 colores)', locale);
    famSel.innerHTML = `
      <option value="all">${escapeHtml(allLabel)}</option>
      <option value="__favs__">${escapeHtml(L('★ Apenas favoritas', '★ Favorites Only', '★ Solo favoritas', locale))}</option>
      ${fams.map((f) => `<option value="${escapeHtml(f.family)}">${escapeHtml(getFamilyDisplayName(f.family, locale))}</option>`).join('')}
    `;
    if ([...famSel.options].some((o) => o.value === prevVal)) famSel.value = prevVal;
    else famSel.value = 'all';
  }

  function getFiltered() {
    const q = normalizeText(searchIn.value.trim());
    const style = styleSel.value;
    const fam = famSel.value;
    const shade = shadeSel.value;
    const favs = getColorFavs();

    const pool = style === 'pastel'
      ? PASTEL_LIBRARY
      : style === 'all'
        ? (q || fam === '__favs__' ? ALL_COLORS_LIBRARY : COLOR_LIBRARY)
        : COLOR_LIBRARY.filter((c) => c.styles.includes(style));

    return pool.filter((c) => {
      if (fam === '__favs__' && !favs.includes(c.hex)) return false;
      if (fam !== 'all' && fam !== '__favs__' && c.family !== fam) return false;
      if (shade !== 'all' && c.collection === 'main' && c.shade !== shade) return false;
      if (!q) return true;
      const searchBlob = [
        c.name,
        c.family,
        getFamilyDisplayName(c.family, 'en-US'),
        getFamilyDisplayName(c.family, 'es-ES'),
        c.shade,
        getShadeDisplayName(c.shade, 'en-US'),
        getShadeDisplayName(c.shade, 'es-ES'),
        c.hex,
        c.collection
      ].join(' ');
      return normalizeText(searchBlob).includes(q);
    });
  }

  function renderInspector(c) {
    selectedColor = c;
    const ink = getContrastingTextColor(c.hex);
    const wcagLight = getWcagContrast(c.hex, '#F4F5F7');
    const wcagDark = getWcagContrast(c.hex, '#15191F');
    const rgbStr = `rgb(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b})`;
    const hslStr = `hsl(${c.hsl.h}, ${c.hsl.s}%, ${c.hsl.l}%)`;
    const oklchStr = `oklch(${c.oklch.L} ${c.oklch.C} ${c.oklch.H})`;
    const dispName = getColorDisplayName(c, locale);
    const lightLbl = L('Claro', 'Light', 'Claro', locale);
    const darkLbl = L('Escuro', 'Dark', 'Oscuro', locale);
    const lowLbl = L('Baixo', 'Low', 'Bajo', locale);

    inspectorEl.innerHTML = `
      <div style="display:grid; grid-template-columns: minmax(180px, 240px) 1fr; gap:16px; align-items:center;">
        <div style="background:${c.hex}; color:${ink}; border-radius:var(--radius-md); padding:26px 16px; text-align:center; border:1px solid var(--border-strong);">
          <div style="font-weight:700; font-size:1.05rem;">${escapeHtml(dispName)}</div>
          <div class="mono" style="font-size:1.35rem; font-weight:800; margin-top:4px;">${c.hex}</div>
        </div>
        <div>
          <div class="result-grid" style="margin-top:0;">
            <div class="result-metric"><div class="result-metric-label">RGB</div><div class="result-metric-value" style="font-size:0.9rem;">${rgbStr}</div></div>
            <div class="result-metric"><div class="result-metric-label">HSL</div><div class="result-metric-value" style="font-size:0.9rem;">${hslStr}</div></div>
            <div class="result-metric"><div class="result-metric-label">OKLCH</div><div class="result-metric-value" style="font-size:0.9rem;">${oklchStr}</div></div>
            <div class="result-metric">
              <div class="result-metric-label">${escapeHtml(L(`Contraste WCAG (Texto Sugerido: ${ink})`, `WCAG Contrast (Suggested Text: ${ink})`, `Contraste WCAG (Texto Sugerido: ${ink})`, locale))}</div>
              <div class="result-metric-value" style="font-size:0.85rem;">
                ${escapeHtml(lightLbl)}: ${wcagLight.ratio}:1 (${wcagLight.aaNormal ? 'AA' : escapeHtml(lowLbl)}) | ${escapeHtml(darkLbl)}: ${wcagDark.ratio}:1 (${wcagDark.aaNormal ? 'AA' : escapeHtml(lowLbl)})
              </div>
            </div>
          </div>
          <div class="form-actions" style="margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm ins-copy" data-val="${c.hex}">${escapeHtml(L('Copiar HEX', 'Copy HEX', 'Copiar HEX', locale))}</button>
            <button type="button" class="btn btn-secondary btn-sm ins-copy" data-val="${rgbStr}">${escapeHtml(L('Copiar RGB', 'Copy RGB', 'Copiar RGB', locale))}</button>
            <button type="button" class="btn btn-secondary btn-sm ins-copy" data-val="${oklchStr}">${escapeHtml(L('Copiar OKLCH', 'Copy OKLCH', 'Copiar OKLCH', locale))}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="ins-add-pal">${escapeHtml(L('+ Adicionar à Paleta', '+ Add to Palette', '+ Añadir a la Paleta', locale))}</button>
          </div>
        </div>
      </div>
    `;

    inspectorEl.querySelectorAll('.ins-copy').forEach((b) => {
      b.addEventListener('click', () => copyToClipboard(b.dataset.val));
    });
    inspectorEl.querySelector('#ins-add-pal').addEventListener('click', () => {
      if (!customPalette.some((x) => x.hex === c.hex)) {
        customPalette.push(c);
        renderCustomPalette();
      }
    });
  }

  function renderCustomPalette() {
    if (!customPalette.length) {
      customWrap.classList.add('hidden');
      return;
    }
    customWrap.classList.remove('hidden');
    customWrap.innerHTML = `
      <div class="result-header" style="margin-bottom:10px;">
        <span class="result-label">${escapeHtml(L(`Paleta Personalizada (${customPalette.length} cores)`, `Custom Palette (${customPalette.length} colors)`, `Paleta Personalizada (${customPalette.length} colores)`, locale))}</span>
        <div style="display:flex; gap:6px;">
          <button type="button" id="cp-copy-css" class="btn btn-secondary btn-sm">${escapeHtml(L('Copiar CSS', 'Copy CSS', 'Copiar CSS', locale))}</button>
          <button type="button" id="cp-clear" class="btn btn-ghost btn-sm">${escapeHtml(L('Limpar', 'Clear', 'Limpiar', locale))}</button>
        </div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        ${customPalette.map((c) => `
          <span style="display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; background:${c.hex}; color:${getContrastingTextColor(c.hex)}; font-family:var(--font-mono); font-size:0.8rem; font-weight:700;">
            ${c.hex}
          </span>
        `).join('')}
      </div>
    `;
    customWrap.querySelector('#cp-copy-css').addEventListener('click', () => {
      const css = `:root {\n${customPalette.map((c, i) => `  --meridian-custom-${i + 1}: ${c.hex}; /* ${getColorDisplayName(c, locale)} */`).join('\n')}\n}`;
      copyToClipboard(css);
    });
    customWrap.querySelector('#cp-clear').addEventListener('click', () => {
      customPalette = [];
      renderCustomPalette();
    });
  }

  function paint() {
    const filtered = getFiltered();
    const favs = getColorFavs();
    const isPastelView = styleSel.value === 'pastel';
    const favAria = L('Favoritar cor', 'Favorite color', 'Marcar color como favorito', locale);
    const copyLbl = L('Copiar', 'Copy', 'Copiar', locale);

    if (isPastelView) {
      countEl.textContent = L(
        `Coleção Pastel: ${filtered.length} cores exclusivas (Biblioteca total: ${ALL_COLORS_LIBRARY.length} HEX únicos)`,
        `Pastel Collection: ${filtered.length} exclusive colors (Total library: ${ALL_COLORS_LIBRARY.length} unique HEX)`,
        `Colección Pastel: ${filtered.length} colores exclusivos (Biblioteca total: ${ALL_COLORS_LIBRARY.length} HEX únicos)`,
        locale
      );
      grid.style.gridTemplateColumns = '1fr';

      const byFam = new Map();
      for (const c of filtered) {
        if (!byFam.has(c.family)) byFam.set(c.family, []);
        byFam.get(c.family).push(c);
      }

      const sortedKeys = [...byFam.keys()].sort((a, b) =>
        getFamilyDisplayName(a, locale).localeCompare(getFamilyDisplayName(b, locale), locale, { sensitivity: 'base' })
      );

      const shadesWord = L('tons', 'shades', 'tonos', locale);
      grid.innerHTML = sortedKeys.map((fam) => {
        const items = byFam.get(fam);
        return `
          <div class="panel" style="padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>${escapeHtml(getFamilyDisplayName(fam, locale))}</strong>
              <span class="badge badge-reference">${items.length} ${escapeHtml(shadesWord)}</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:8px;">
              ${items.map((c) => {
                const ink = getContrastingTextColor(c.hex);
                const isFav = favs.includes(c.hex);
                return `
                  <div class="cl-card" data-hex="${c.hex}" style="background:${c.hex}; color:${ink}; border-radius:var(--radius-sm); padding:14px 10px; cursor:pointer; border:1px solid rgba(0,0,0,0.08);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <span class="mono" style="font-weight:700; font-size:0.88rem;">${c.hex}</span>
                      <button type="button" class="btn btn-sm cl-fav" data-hex="${c.hex}" aria-label="${escapeHtml(favAria)}" style="background:rgba(0,0,0,0.16); color:${ink}; min-height:24px; padding:1px 6px;">${isFav ? '★' : '☆'}</button>
                    </div>
                    <div style="font-size:0.78rem; font-weight:600; margin-bottom:6px;">${escapeHtml(getShadeDisplayName(c.shade, locale))}</div>
                    <button type="button" class="btn btn-sm copy-hex" data-hex="${c.hex}" style="background:rgba(0,0,0,0.16); color:${ink}; min-height:24px; padding:2px 8px; width:100%;">${escapeHtml(copyLbl)}</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('') || `<div class="panel text-secondary">${escapeHtml(L('Nenhuma cor pastel encontrada.', 'No pastel colors found.', 'No se encontraron colores pastel.', locale))}</div>`;
      moreWrap.innerHTML = '';
      return;
    }

    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(180px, 1fr))';
    const slice = filtered.slice(0, visibleCount);
    countEl.textContent = L(
      `Exibindo ${slice.length} de ${filtered.length} cores (Principais: 500 + Pastel: 90 = ${ALL_COLORS_LIBRARY.length} únicas)`,
      `Showing ${slice.length} of ${filtered.length} colors (Main: 500 + Pastel: 90 = ${ALL_COLORS_LIBRARY.length} unique)`,
      `Mostrando ${slice.length} de ${filtered.length} colores (Principales: 500 + Pastel: 90 = ${ALL_COLORS_LIBRARY.length} únicos)`,
      locale
    );

    grid.innerHTML = slice.map((c) => {
      const ink = getContrastingTextColor(c.hex);
      const isFav = favs.includes(c.hex);
      const dispFam = getFamilyDisplayName(c.family, locale);
      const dispShade = getShadeDisplayName(c.shade, locale);
      return `
        <div class="panel cl-card" data-hex="${c.hex}" style="padding:0; overflow:hidden; cursor:pointer;">
          <div style="background:${c.hex}; color:${ink}; padding:16px 12px; font-family:var(--font-mono); font-weight:700; display:flex; justify-content:space-between; align-items:center;">
            <span>${c.hex}</span>
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn btn-sm cl-fav" data-hex="${c.hex}" aria-label="${escapeHtml(favAria)}" style="background:rgba(0,0,0,0.22); color:${ink}; min-height:26px; padding:2px 7px;">${isFav ? '★' : '☆'}</button>
              <button type="button" class="btn btn-sm copy-hex" data-hex="${c.hex}" style="background:rgba(0,0,0,0.22); color:${ink}; min-height:26px; padding:2px 8px;">${escapeHtml(copyLbl)}</button>
            </div>
          </div>
          <div style="padding:9px 11px;">
            <div style="font-weight:600; font-size:0.86rem;">${escapeHtml(getColorDisplayName(c, locale))}</div>
            <div class="text-xs text-muted">${escapeHtml(dispFam)} • ${escapeHtml(dispShade)}</div>
          </div>
        </div>
      `;
    }).join('') || `<div class="panel text-secondary">${escapeHtml(L('Nenhuma cor encontrada.', 'No colors found.', 'No se encontraron colores.', locale))}</div>`;

    if (filtered.length > visibleCount) {
      const rem = filtered.length - visibleCount;
      moreWrap.innerHTML = `<button type="button" id="cl-load-more" class="btn btn-secondary">${escapeHtml(L(`Carregar mais cores (${rem} restantes)`, `Load more colors (${rem} remaining)`, `Cargar más colores (${rem} restantes)`, locale))}</button>`;
      moreWrap.querySelector('#cl-load-more').addEventListener('click', () => {
        visibleCount += 100;
        paint();
      });
    } else {
      moreWrap.innerHTML = '';
    }
  }

  // Event delegation (evita criar 500 listeners individuais)
  grid.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.copy-hex');
    if (copyBtn) {
      e.stopPropagation();
      copyToClipboard(copyBtn.dataset.hex);
      return;
    }
    const favBtn = e.target.closest('.cl-fav');
    if (favBtn) {
      e.stopPropagation();
      const next = toggleColorFav(favBtn.dataset.hex);
      favBtn.textContent = next.includes(favBtn.dataset.hex) ? '★' : '☆';
      return;
    }
    const card = e.target.closest('.cl-card');
    if (card) {
      const found = ALL_COLORS_LIBRARY.find((x) => x.hex === card.dataset.hex);
      if (found) renderInspector(found);
    }
  });

  // Debounced search
  let searchTimer = null;
  searchIn.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      visibleCount = 50;
      paint();
    }, 120);
  });
  styleSel.addEventListener('change', () => { visibleCount = 50; syncFamilyOptions(); paint(); });
  famSel.addEventListener('change', () => { visibleCount = 50; paint(); });
  shadeSel.addEventListener('change', () => { visibleCount = 50; paint(); });

  el.querySelector('#cl-exp-json').addEventListener('click', () => {
    const data = getFiltered();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meridian-colors-${data.length}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(
      L(`${data.length} cores exportadas em JSON.`, `${data.length} colors exported as JSON.`, `${data.length} colores exportados en JSON.`, locale),
      'success'
    );
  });

  el.querySelector('#cl-exp-css').addEventListener('click', () => {
    const data = getFiltered();
    const slug = (s) => normalizeText(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const css = `:root {\n${data.map((c) => `  --color-${slug(c.family)}-${c.shadeIndex + 1}: ${c.hex};`).join('\n')}\n}`;
    copyToClipboard(css);
  });

  renderInspector(selectedColor);
  paint();
}

function renderGradients(el) {
  const locale = getLocale();
  let stops = [
    { color: '#15191F', pos: 0 },
    { color: '#F5CB45', pos: 100 }
  ];

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Gerador de Gradientes CSS', 'CSS Gradient Generator', 'Generador de Degradados CSS', locale))}</h2>
      <div id="grad-preview" style="height:160px; border-radius:var(--radius-md); border:1px solid var(--border-strong); margin-bottom:16px;"></div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="grad-type">${escapeHtml(L('Tipo', 'Type', 'Tipo', locale))}</label>
          <select id="grad-type" class="form-select">
            <option value="linear">${escapeHtml(L('Linear', 'Linear', 'Lineal', locale))}</option>
            <option value="radial">${escapeHtml(L('Radial', 'Radial', 'Radial', locale))}</option>
            <option value="conic">${escapeHtml(L('Cônico', 'Conic', 'Cónico', locale))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="grad-angle">${escapeHtml(L('Ângulo', 'Angle', 'Ángulo', locale))} <span class="form-unit" id="grad-angle-val">135°</span></label>
          <input id="grad-angle" class="form-input" type="range" min="0" max="360" value="135">
        </div>
      </div>

      <div id="grad-stops" style="display:grid; gap:10px; margin-top:14px;"></div>

      <div class="form-actions">
        <button type="button" id="grad-add" class="btn btn-secondary btn-sm">${escapeHtml(L('+ Adicionar Cor', '+ Add Color', '+ Añadir Color', locale))}</button>
        <button type="button" id="grad-expand" class="btn btn-secondary btn-sm">${escapeHtml(L('Ampliar Pré-visualização', 'Expand Preview', 'Ampliar Vista Previa', locale))}</button>
        <button type="button" id="grad-reset" class="btn btn-ghost btn-sm">${escapeHtml(L('Reiniciar', 'Reset', 'Reiniciar', locale))}</button>
      </div>

      <div class="result-box success">
        <div class="result-header">
          <span class="result-label">${escapeHtml(L('Código CSS', 'CSS Code', 'Código CSS', locale))}</span>
          <button type="button" id="grad-copy" class="btn btn-primary btn-sm">${escapeHtml(L('Copiar CSS', 'Copy CSS', 'Copiar CSS', locale))}</button>
        </div>
        <div id="grad-css" class="formula-bar" style="margin-top:0;"></div>
      </div>
    </section>
  `;

  const preview = el.querySelector('#grad-preview');
  const typeSel = el.querySelector('#grad-type');
  const angleIn = el.querySelector('#grad-angle');
  const angleVal = el.querySelector('#grad-angle-val');
  const stopsWrap = el.querySelector('#grad-stops');
  const cssEl = el.querySelector('#grad-css');

  function update() {
    angleVal.textContent = `${angleIn.value}°`;
    const val = buildGradientCSS({ type: typeSel.value, angle: Number(angleIn.value), stops });
    preview.style.background = val;
    cssEl.textContent = `background: ${val};`;
  }

  function renderStops() {
    const removeLbl = L('Remover', 'Remove', 'Eliminar', locale);
    stopsWrap.innerHTML = stops.map((st, idx) => `
      <div class="history-item">
        <div style="display:flex; align-items:center; gap:10px; flex:1;">
          <input type="color" class="st-col" data-i="${idx}" value="${st.color}" aria-label="${escapeHtml(L(`Cor ${idx + 1}`, `Color ${idx + 1}`, `Color ${idx + 1}`, locale))}" style="width:42px; height:34px; border:none; background:none;">
          <input type="range" class="st-pos" data-i="${idx}" min="0" max="100" value="${st.pos}" aria-label="${escapeHtml(L(`Posição ${idx + 1}`, `Position ${idx + 1}`, `Posición ${idx + 1}`, locale))}" style="flex:1;">
          <span class="mono text-sm">${st.pos}%</span>
        </div>
        ${stops.length > 2 ? `<button type="button" class="btn btn-ghost btn-sm st-del" data-i="${idx}">${escapeHtml(removeLbl)}</button>` : ''}
      </div>
    `).join('');

    stopsWrap.querySelectorAll('.st-col').forEach((inp) => {
      inp.addEventListener('input', () => { stops[Number(inp.dataset.i)].color = inp.value; update(); });
    });
    stopsWrap.querySelectorAll('.st-pos').forEach((inp) => {
      inp.addEventListener('input', () => {
        stops[Number(inp.dataset.i)].pos = Number(inp.value);
        inp.nextElementSibling.textContent = `${inp.value}%`;
        update();
      });
    });
    stopsWrap.querySelectorAll('.st-del').forEach((btn) => {
      btn.addEventListener('click', () => { stops.splice(Number(btn.dataset.i), 1); renderStops(); update(); });
    });
  }

  el.querySelector('#grad-add').addEventListener('click', () => { stops.push({ color: '#34D399', pos: 50 }); renderStops(); update(); });
  el.querySelector('#grad-expand').addEventListener('click', () => { preview.style.height = preview.style.height === '360px' ? '160px' : '360px'; });
  el.querySelector('#grad-reset').addEventListener('click', () => { stops = [{ color: '#15191F', pos: 0 }, { color: '#F5CB45', pos: 100 }]; typeSel.value = 'linear'; angleIn.value = 135; renderStops(); update(); });
  el.querySelector('#grad-copy').addEventListener('click', () => copyToClipboard(cssEl.textContent));
  typeSel.addEventListener('change', update);
  angleIn.addEventListener('input', update);

  renderStops();
  update();
}

const PALETTE_FAVS_KEY = 'meridian_v1_palette_favs';
function getPaletteFavs() {
  try { return JSON.parse(localStorage.getItem(PALETTE_FAVS_KEY) || '[]'); } catch { return []; }
}
function togglePaletteFav(entry) {
  const list = getPaletteFavs();
  const exists = list.some((x) => x.key === entry.key);
  const next = exists ? list.filter((x) => x.key !== entry.key) : [entry, ...list].slice(0, 40);
  localStorage.setItem(PALETTE_FAVS_KEY, JSON.stringify(next));
  return !exists;
}

function renderHarmonies(el) {
  const locale = getLocale();
  const txt = locale === 'en-US' ? {
    title: 'Harmonious Palettes',
    basePicker: 'Base Color',
    hexLabel: 'HEX',
    libPick: 'Pick from MERIDIAN Library',
    libPlaceholder: 'Select a library color...',
    techTitle: 'Technical Combinations',
    techSub: 'Harmonies grounded in color theory.',
    aiTitle: '✦ Smart Inspirations',
    aiBadge: '✦ AI',
    aiSub: 'Intelligent combinations to spark new ideas (100% local deterministic engine).',
    groups: { styles: 'Styles & Moods', nature: 'Nature-Inspired Palettes', functional: 'Functional Combinations' },
    fashionTitle: '✦ Style & Apparel',
    fashionSub: 'Smart color combinations for outfits, looks, and occasions.',
    fashionGroups: { urban: 'Urban Style', casual: 'Casual Style', sport: 'Sport Style', formal: 'Formal & Gala' },
    favsTitle: 'Favorite Palettes',
    favAria: 'Favorite palette',
    removeFavAria: 'Remove favorite',
    copyPal: 'Copy Palette',
    preview: 'Preview',
    previewTitle: 'Compact UI Preview',
    previewBrand: 'MERIDIAN UI',
    previewCardTitle: 'Sample Interface Card',
    previewCardText: 'Typography, hierarchy, and visual balance applied from your selected palette.',
    previewBtn: 'Primary Action',
    lowContrast: 'Low',
    close: 'Close'
  } : locale === 'es-ES' ? {
    title: 'Paletas Armónicas',
    basePicker: 'Color Base',
    hexLabel: 'HEX',
    libPick: 'Elegir de la Biblioteca MERIDIAN',
    libPlaceholder: 'Selecciona un color de la biblioteca...',
    techTitle: 'Combinaciones Técnicas',
    techSub: 'Armonías fundamentadas en la teoría del color.',
    aiTitle: '✦ Inspiraciones Inteligentes',
    aiBadge: '✦ IA',
    aiSub: 'Combinaciones inteligentes para despertar nuevas ideas (motor determinista 100% local).',
    groups: { styles: 'Estilos y sensaciones', nature: 'Paletas inspiradas en la naturaleza', functional: 'Combinaciones funcionales' },
    fashionTitle: '✦ Estilo y Vestuario',
    fashionSub: 'Combinaciones cromáticas inteligentes para ropa, looks y diferentes ocasiones.',
    fashionGroups: { urban: 'Estilo urbano', casual: 'Estilo casual', sport: 'Estilo deportivo', formal: 'Estilo formal y gala' },
    favsTitle: 'Paletas Favoritas',
    favAria: 'Marcar paleta como favorita',
    removeFavAria: 'Eliminar favorito',
    copyPal: 'Copiar Paleta',
    preview: 'Vista previa',
    previewTitle: 'Vista Previa Compacta de UI',
    previewBrand: 'Interfaz MERIDIAN',
    previewCardTitle: 'Tarjeta de Ejemplo',
    previewCardText: 'Tipografía, jerarquía y equilibrio visual aplicados desde la paleta seleccionada.',
    previewBtn: 'Acción Principal',
    lowContrast: 'Bajo',
    close: 'Cerrar'
  } : {
    title: 'Paletas Harmoniosas',
    basePicker: 'Cor Base',
    hexLabel: 'HEX',
    libPick: 'Escolher da Biblioteca MERIDIAN',
    libPlaceholder: 'Selecione uma cor da biblioteca...',
    techTitle: 'Combinações Técnicas',
    techSub: 'Harmonias fundamentadas na teoria das cores.',
    aiTitle: '✦ Inspirações Inteligentes',
    aiBadge: '✦ IA',
    aiSub: 'Combinações inteligentes para despertar novas ideias (motor determinístico 100% local).',
    groups: { styles: 'Estilos e sensações', nature: 'Paletas inspiradas na natureza', functional: 'Combinações funcionais' },
    fashionTitle: '✦ Estilo & Vestuário',
    fashionSub: 'Combinações cromáticas inteligentes para roupas, looks e diferentes ocasiões.',
    fashionGroups: { urban: 'Estilo urbano', casual: 'Estilo casual', sport: 'Estilo esportivo', formal: 'Estilo formal e gala' },
    favsTitle: 'Paletas Favoritas',
    favAria: 'Favoritar paleta',
    removeFavAria: 'Remover favorito',
    copyPal: 'Copiar Paleta',
    preview: 'Pré-visualizar',
    previewTitle: 'Pré-visualização Compacta de UI',
    previewBrand: 'Interface MERIDIAN',
    previewCardTitle: 'Cartão de Exemplo',
    previewCardText: 'Tipografia, hierarquia e equilíbrio visual aplicados a partir da paleta selecionada.',
    previewBtn: 'Ação Principal',
    lowContrast: 'Baixo',
    close: 'Fechar'
  };

  const libSampleOptions = getSortedFamilies(COLOR_FAMILIES, locale).map((f) => {
    const origHex = f.hexes[5];
    return `<option value="${origHex}">${escapeHtml(getFamilyDisplayName(f.family, locale))} (${origHex})</option>`;
  }).join('');

  el.innerHTML = `
    <section class="panel" style="margin-bottom:18px;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
        <h2 style="margin:0;">${escapeHtml(txt.title)}</h2>
        <span id="hm-base-match" class="badge badge-reference"></span>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="hm-picker">${escapeHtml(txt.basePicker)}</label>
          <input id="hm-picker" class="form-input" type="color" value="#F5CB45" style="padding:4px; height:42px;">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-hex">${escapeHtml(txt.hexLabel)}</label>
          <input id="hm-hex" class="form-input mono" type="text" value="#F5CB45">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-rgb">RGB (R, G, B)</label>
          <input id="hm-rgb" class="form-input mono" type="text" value="245, 203, 69" placeholder="245, 203, 69">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-lib">${escapeHtml(txt.libPick)}</label>
          <select id="hm-lib" class="form-select">
            <option value="">${escapeHtml(txt.libPlaceholder)}</option>
            ${libSampleOptions}
          </select>
        </div>
      </div>
      <div id="hm-err"></div>
    </section>

    <!-- Pré-visualização Compacta -->
    <section id="hm-preview-panel" class="panel hidden" style="margin-bottom:18px;"></section>

    <!-- Paletas Favoritas -->
    <section id="hm-favs-panel" class="panel hidden" style="margin-bottom:18px;"></section>

    <!-- Seção 1: Combinações Técnicas -->
    <div style="margin-bottom:10px;">
      <h2 style="margin:0;">${escapeHtml(txt.techTitle)}</h2>
      <p class="text-sm text-secondary" style="margin:2px 0 0;">${escapeHtml(txt.techSub)}</p>
    </div>
    <div id="hm-tech-grid" class="card-grid" style="margin-bottom:28px;"></div>

    <!-- Seção 2: ✦ Inspirações Inteligentes (IA) -->
    <div style="margin-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
      <h2 style="margin:0;">${escapeHtml(txt.aiTitle)}</h2>
      <span class="badge badge-reference" style="font-family:var(--font-mono);">${escapeHtml(txt.aiBadge)}</span>
      <p class="text-sm text-secondary" style="margin:0; width:100%;">${escapeHtml(txt.aiSub)}</p>
    </div>
    <div id="hm-ai-wrap" style="display:grid; gap:22px; margin-bottom:28px;"></div>

    <!-- Seção 3: ✦ Estilo & Vestuário (IA) -->
    <div style="margin-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
      <h2 style="margin:0;">${escapeHtml(txt.fashionTitle)}</h2>
      <span class="badge badge-reference" style="font-family:var(--font-mono);">${escapeHtml(txt.aiBadge)}</span>
      <p class="text-sm text-secondary" style="margin:0; width:100%;">${escapeHtml(txt.fashionSub)}</p>
    </div>
    <div id="hm-fashion-wrap" style="display:grid; gap:22px;"></div>
  `;

  const picker = el.querySelector('#hm-picker');
  const hexIn = el.querySelector('#hm-hex');
  const rgbIn = el.querySelector('#hm-rgb');
  const libSel = el.querySelector('#hm-lib');
  const matchBadge = el.querySelector('#hm-base-match');
  const errEl = el.querySelector('#hm-err');
  const previewPanel = el.querySelector('#hm-preview-panel');
  const favsPanel = el.querySelector('#hm-favs-panel');
  const techGrid = el.querySelector('#hm-tech-grid');
  const aiWrap = el.querySelector('#hm-ai-wrap');
  const fashionWrap = el.querySelector('#hm-fashion-wrap');

  let currentData = null;

  function renderPaletteCard(pal, baseHex, favKeys) {
    const palKey = `${baseHex}::${pal.id}`;
    const isFav = favKeys.has(palKey);
    const wcagHtml = pal.wcag
      ? `<div class="text-xs mono text-secondary" style="margin-top:6px;">WCAG: ${pal.wcag.bgTextContrast.ratio}:1 (${pal.wcag.bgTextContrast.aaaNormal ? 'AAA' : pal.wcag.bgTextContrast.aaNormal ? 'AA' : escapeHtml(txt.lowContrast)})</div>`
      : '';

    return `
      <article class="panel hm-card" data-pal-id="${pal.id}" style="padding:14px; display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 style="margin:0; font-size:0.96rem;">${escapeHtml(pal.name)}</h3>
            <p class="text-xs text-secondary" style="margin:2px 0 0;">${escapeHtml(pal.description)}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm hm-fav-btn" data-pal-id="${pal.id}" aria-label="${escapeHtml(txt.favAria)}" style="min-height:28px; padding:2px 7px; color:${isFav ? 'var(--accent)' : 'var(--text-muted)'};">${isFav ? '★' : '☆'}</button>
        </div>

        <div style="display:flex; border-radius:var(--radius-sm); overflow:hidden; border:1px solid var(--border-subtle); min-height:64px;">
          ${pal.colors.map((c) => {
            const ink = getContrastingTextColor(c.hex);
            const title = c.libraryMatch ? `${c.hex} (≈ ${c.libraryMatch.name})` : c.hex;
            return `
              <button type="button" class="hm-swatch" data-hex="${c.hex}" title="${escapeHtml(title)}" style="flex:1; background:${c.hex}; color:${ink}; border:none; padding:6px 2px; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:2px; font-family:var(--font-mono); font-size:0.66rem; font-weight:700;">
                ${c.role ? `<span style="font-family:var(--font-sans); font-size:0.58rem; font-weight:600; opacity:0.9; line-height:1.1; text-align:center;">${escapeHtml(c.role)}</span>` : ''}
                <span>${c.hex}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${wcagHtml}
        <div style="display:flex; gap:6px; justify-content:flex-end; margin-top:auto;">
          <button type="button" class="btn btn-ghost btn-sm hm-prev-btn" data-pal-id="${pal.id}">${escapeHtml(txt.preview)}</button>
          <button type="button" class="btn btn-secondary btn-sm hm-copy-pal" data-hexes="${pal.hexes.join(', ')}">${escapeHtml(txt.copyPal)}</button>
        </div>
      </article>
    `;
  }

  function renderFavs() {
    const favs = getPaletteFavs();
    if (!favs.length) {
      favsPanel.classList.add('hidden');
      return;
    }
    favsPanel.classList.remove('hidden');
    favsPanel.innerHTML = `
      <div class="result-header" style="margin-bottom:10px;">
        <span class="result-label">${escapeHtml(txt.favsTitle)} (${favs.length})</span>
      </div>
      <div style="display:grid; gap:8px;">
        ${favs.map((f) => `
          <div class="history-item">
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <strong>${escapeHtml(f.name)}</strong>
              <span class="text-xs mono text-muted">${escapeHtml(f.baseHex)}</span>
              <div style="display:flex; gap:3px;">
                ${f.hexes.map((h) => `<span style="width:18px; height:18px; border-radius:4px; background:${h}; border:1px solid var(--border-subtle);" title="${h}"></span>`).join('')}
              </div>
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-secondary btn-sm fav-copy-btn" data-hexes="${f.hexes.join(', ')}">${escapeHtml(txt.copyPal)}</button>
              <button type="button" class="btn btn-ghost btn-sm fav-del-btn" data-key="${escapeHtml(f.key)}" aria-label="${escapeHtml(txt.removeFavAria)}">✕</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    favsPanel.querySelectorAll('.fav-copy-btn').forEach((b) => b.addEventListener('click', () => copyToClipboard(b.dataset.hexes)));
    favsPanel.querySelectorAll('.fav-del-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const next = getPaletteFavs().filter((x) => x.key !== b.dataset.key);
        localStorage.setItem(PALETTE_FAVS_KEY, JSON.stringify(next));
        renderFavs();
        if (currentData) paintAll(currentData.baseHex);
      });
    });
  }

  function openPreview(pal) {
    const bg = pal.hexes[0];
    const accent = pal.hexes[Math.min(2, pal.hexes.length - 1)];
    const surface = pal.hexes[1] || bg;
    const inkBg = getContrastingTextColor(bg);
    const inkAcc = getContrastingTextColor(accent);
    const contrast = getWcagContrast(bg, inkBg);

    previewPanel.classList.remove('hidden');
    previewPanel.innerHTML = `
      <div class="result-header" style="margin-bottom:12px;">
        <span class="result-label">${escapeHtml(txt.previewTitle)} — ${escapeHtml(pal.name)}</span>
        <button type="button" id="hm-prev-close" class="btn btn-ghost btn-sm">${escapeHtml(txt.close)}</button>
      </div>
      <div style="background:${bg}; color:${inkBg}; padding:20px; border-radius:var(--radius-md); border:1px solid var(--border-strong);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <strong style="font-size:1.05rem;">${escapeHtml(txt.previewBrand)}</strong>
          <span class="mono text-xs">WCAG ${contrast.ratio}:1 (${contrast.aaaNormal ? 'AAA' : contrast.aaNormal ? 'AA' : escapeHtml(txt.lowContrast)})</span>
        </div>
        <div style="background:${surface}; color:${getContrastingTextColor(surface)}; padding:14px; border-radius:var(--radius-sm); margin-bottom:12px;">
          <strong>${escapeHtml(txt.previewCardTitle)}</strong>
          <p class="text-sm" style="margin:4px 0 0; opacity:0.9;">${escapeHtml(txt.previewCardText)}</p>
        </div>
        <button type="button" style="background:${accent}; color:${inkAcc}; border:none; padding:8px 16px; border-radius:6px; font-weight:700; cursor:default;">${escapeHtml(txt.previewBtn)}</button>
      </div>
    `;
    previewPanel.querySelector('#hm-prev-close').addEventListener('click', () => previewPanel.classList.add('hidden'));
    previewPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function paintAll(rawInput) {
    errEl.innerHTML = '';
    try {
      const data = generateAllPalettes(rawInput, locale);
      currentData = data;
      picker.value = data.baseHex;
      hexIn.value = data.baseHex;
      rgbIn.value = `${data.baseRgb.r}, ${data.baseRgb.g}, ${data.baseRgb.b}`;
      matchBadge.textContent = data.baseNearest
        ? `≈ ${data.baseNearest.family} (${data.baseNearest.name})`
        : data.baseHex;

      const favKeys = new Set(getPaletteFavs().map((x) => x.key));
      techGrid.innerHTML = data.technical.map((p) => renderPaletteCard(p, data.baseHex, favKeys)).join('');

      const groupsOrder = ['styles', 'nature', 'functional'];
      aiWrap.innerHTML = groupsOrder.map((gKey) => {
        const items = data.inspirations.filter((p) => p.group === gKey);
        return `
          <div>
            <h3 style="margin:0 0 10px; font-size:0.98rem; color:var(--accent);">${escapeHtml(txt.groups[gKey])} (${items.length})</h3>
            <div class="card-grid">${items.map((p) => renderPaletteCard(p, data.baseHex, favKeys)).join('')}</div>
          </div>
        `;
      }).join('');

      const fashionOrder = ['urban', 'casual', 'sport', 'formal'];
      fashionWrap.innerHTML = fashionOrder.map((gKey) => {
        const items = data.fashion.filter((p) => p.group === gKey);
        return `
          <div>
            <h3 style="margin:0 0 10px; font-size:0.98rem; color:var(--accent);">${escapeHtml(txt.fashionGroups[gKey])} (${items.length})</h3>
            <div class="card-grid">${items.map((p) => renderPaletteCard(p, data.baseHex, favKeys)).join('')}</div>
          </div>
        `;
      }).join('');
    } catch (err) {
      errEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  // Event delegation para todos os 40 cards (performance máxima)
  el.addEventListener('click', (e) => {
    const sw = e.target.closest('.hm-swatch');
    if (sw) { copyToClipboard(sw.dataset.hex); return; }
    const cp = e.target.closest('.hm-copy-pal');
    if (cp) { copyToClipboard(cp.dataset.hexes); return; }
    const pv = e.target.closest('.hm-prev-btn');
    if (pv && currentData) {
      const all = [...currentData.technical, ...currentData.inspirations, ...currentData.fashion];
      const pal = all.find((x) => x.id === pv.dataset.palId);
      if (pal) openPreview(pal);
      return;
    }
    const fv = e.target.closest('.hm-fav-btn');
    if (fv && currentData) {
      const all = [...currentData.technical, ...currentData.inspirations, ...currentData.fashion];
      const pal = all.find((x) => x.id === fv.dataset.palId);
      if (pal) {
        const added = togglePaletteFav({ key: `${currentData.baseHex}::${pal.id}`, baseHex: currentData.baseHex, name: pal.name, hexes: pal.hexes });
        fv.textContent = added ? '★' : '☆';
        fv.style.color = added ? 'var(--accent)' : 'var(--text-muted)';
        renderFavs();
      }
    }
  });

  picker.addEventListener('input', () => paintAll(picker.value));
  hexIn.addEventListener('change', () => paintAll(hexIn.value));
  rgbIn.addEventListener('change', () => {
    const parts = rgbIn.value.split(',').map((s) => Number(s.trim()));
    if (parts.length === 3) paintAll({ r: parts[0], g: parts[1], b: parts[2] });
  });
  libSel.addEventListener('change', () => { if (libSel.value) paintAll(libSel.value); });

  renderFavs();
  paintAll('#F5CB45');
}

function renderExtractor(el) {
  const locale = getLocale();
  let extracted = [];
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L(
        `Paleta Inteligente de Imagens (Canvas Local + ${t('colors.title')})`,
        `Smart Image Palette (Local Canvas + ${t('colors.title')})`,
        `Paleta Inteligente de Imágenes (Canvas Local + ${t('colors.title')})`,
        locale
      ))}</h2>
      <p class="text-sm text-secondary" style="margin-top:0;">${escapeHtml(L(
        'Envie uma imagem (PNG, JPG ou WebP) para extrair localmente cores representativas com deduplicação, proporção visual e correspondência automática com as 590 cores do MERIDIAN.',
        'Upload an image (PNG, JPG, or WebP) to locally extract representative colors with deduplication, visual proportion, and automatic matching against all 590 MERIDIAN colors.',
        'Sube una imagen (PNG, JPG o WebP) para extraer localmente colores representativos con deduplicación, proporción visual y correspondencia automática con los 590 colores de MERIDIAN.',
        locale
      ))}</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="ext-file">${escapeHtml(L('Imagem', 'Image', 'Imagen', locale))}</label>
          <input id="ext-file" class="form-input" type="file" accept="image/png,image/jpeg,image/webp">
        </div>
        <div class="form-group">
          <label class="form-label" for="ext-level">${escapeHtml(L('Nível de Extração', 'Extraction Level', 'Nivel de Extracción', locale))}</label>
          <select id="ext-level" class="form-select">
            <option value="6">${escapeHtml(L('Essencial (até 6 cores)', 'Essential (up to 6 colors)', 'Esencial (hasta 6 colores)', locale))}</option>
            <option value="12" selected>${escapeHtml(L('Detalhada (até 12 cores)', 'Detailed (up to 12 colors)', 'Detallada (hasta 12 colores)', locale))}</option>
            <option value="20">${escapeHtml(L('Avançada (até 20 cores)', 'Advanced (up to 20 colors)', 'Avanzada (hasta 20 colores)', locale))}</option>
            <option value="32">${escapeHtml(L('Máxima Diversidade (até 32 cores)', 'Maximum Diversity (up to 32 colors)', 'Máxima Diversidad (hasta 32 colores)', locale))}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="ext-tol">${escapeHtml(L('Tolerância de Deduplicação', 'Deduplication Tolerance', 'Tolerancia de Deduplicación', locale))} <span class="form-unit" id="ext-tol-val">28</span></label>
          <input id="ext-tol" class="form-input" type="range" min="12" max="60" value="28">
        </div>
      </div>
      <div id="ext-preview" class="image-preview-box hidden"></div>
      <div id="ext-result" style="margin-top:16px;"></div>
    </section>
  `;

  const fileIn = el.querySelector('#ext-file');
  const levelSel = el.querySelector('#ext-level');
  const tolIn = el.querySelector('#ext-tol');
  const tolVal = el.querySelector('#ext-tol-val');
  const preview = el.querySelector('#ext-preview');
  const resEl = el.querySelector('#ext-result');

  function extractFromImage(img) {
    const maxColors = Number(levelSel.value) || 12;
    const tolerance = Number(tolIn.value) || 28;
    tolVal.textContent = String(tolerance);

    const canvas = document.createElement('canvas');
    const maxDim = 180;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    extracted = extractSmartPalette(data, ALL_COLORS_LIBRARY, { maxColors, tolerance });

    resEl.innerHTML = `
      <div class="result-header">
        <span class="result-label">${escapeHtml(L(
          `Paleta Inteligente Extraída (${extracted.length} cores representativas)`,
          `Extracted Smart Palette (${extracted.length} representative colors)`,
          `Paleta Inteligente Extraída (${extracted.length} colores representativos)`,
          locale
        ))}</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm copy-all">${escapeHtml(L('Copiar HEX', 'Copy HEX', 'Copiar HEX', locale))}</button>
          <button type="button" class="btn btn-secondary btn-sm copy-css">${escapeHtml(L('Copiar CSS', 'Copy CSS', 'Copiar CSS', locale))}</button>
          <button type="button" class="btn btn-primary btn-sm export-pal">${escapeHtml(L('Exportar JSON', 'Export JSON', 'Exportar JSON', locale))}</button>
        </div>
      </div>
      <!-- Barra proporcional -->
      <div style="display:flex; height:22px; border-radius:var(--radius-sm); overflow:hidden; margin-bottom:14px; border:1px solid var(--border-subtle);">
        ${extracted.map((c) => `<div style="flex:${Math.max(1, c.percent)}; background:${c.hex};" title="${c.hex} (${c.percent}%)"></div>`).join('')}
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(185px, 1fr)); gap:10px;">
        ${extracted.map((c) => {
          const ink = getContrastingTextColor(c.hex);
          const near = c.match?.nearest;
          const matchTxt = near
            ? (c.match.exact
                ? `${L('Exata', 'Exact', 'Exacta', locale)}: ${getColorDisplayName(near, locale)}`
                : `≈ ${getFamilyDisplayName(near.family, locale)} (${getShadeDisplayName(near.shade, locale)})`)
            : '';
          return `
            <div class="panel" style="padding:0; overflow:hidden;">
              <div style="background:${c.hex}; color:${ink}; padding:14px 10px; text-align:center;">
                <div class="mono" style="font-weight:700;">${c.hex}</div>
                <div class="text-xs mono">${c.percent}% • rgb(${c.r},${c.g},${c.b})</div>
              </div>
              <div style="padding:8px 10px; font-size:0.76rem;">
                <div style="font-weight:600;">${escapeHtml(matchTxt)}</div>
                <div class="text-muted mono">oklch(${c.oklch.L} ${c.oklch.C} ${c.oklch.H})</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    resEl.querySelector('.copy-all').addEventListener('click', () => copyToClipboard(extracted.map((c) => c.hex).join(', ')));
    resEl.querySelector('.copy-css').addEventListener('click', () => {
      const css = `:root {\n${extracted.map((c, i) => `  --img-color-${i + 1}: ${c.hex};`).join('\n')}\n}`;
      copyToClipboard(css);
    });
    resEl.querySelector('.export-pal').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(extracted, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meridian-smart-palette.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  let currentImg = null;
  fileIn.addEventListener('change', () => {
    const file = fileIn.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      return showToast(L('Arquivo muito grande (máx. 15 MB).', 'File is too large (max 15 MB).', 'Archivo demasiado grande (máx. 15 MB).', locale), 'error');
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        currentImg = img;
        preview.classList.remove('hidden');
        preview.innerHTML = `<img src="${reader.result}" alt="${escapeHtml(L('Imagem carregada', 'Uploaded image', 'Imagen cargada', locale))}">`;
        extractFromImage(img);
      };
      img.onerror = () => showToast(L('Formato de imagem inválido ou corrompido.', 'Invalid or corrupted image format.', 'Formato de imagen no válido o dañado.', locale), 'error');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  levelSel.addEventListener('change', () => { if (currentImg) extractFromImage(currentImg); });
  tolIn.addEventListener('input', () => { tolVal.textContent = tolIn.value; if (currentImg) extractFromImage(currentImg); });
}
