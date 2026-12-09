// MERIDIAN Colors 2.1 Module UI (500 Main + 90 Pastel Unique OKLCH Colors, A-Z Families, WCAG, Exports)
import {
  COLOR_LIBRARY,
  COLOR_FAMILIES,
  COLOR_SHADES,
  PASTEL_LIBRARY,
  PASTEL_FAMILIES,
  ALL_COLORS_LIBRARY,
  getFamilyDisplayName,
  getSortedFamilies
} from '../../data/color-library.js';
import {
  getContrastingTextColor,
  getWcagContrast,
  generateHarmonyPalette,
  buildGradientCSS,
  extractSmartPalette
} from './calc.js';
import { hexToRgb, rgbToHex } from '../image/ui.js';
import { generateAllPalettes, normalizeBaseColor } from './palettes.js';
import { escapeHtml, normalizeText, copyToClipboard, showToast } from '../../core/utils.js';
import { t, getLocale } from '../../core/i18n.js';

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
  { id: 'library', label: 'Biblioteca (500 Cores)' },
  { id: 'gradients', label: 'Gradientes CSS' },
  { id: 'harmonies', label: 'Paletas Harmoniosas' },
  { id: 'extractor', label: 'Extrator de Imagens' }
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
  const isEn = locale === 'en-US';
  const sortedMainFamilies = getSortedFamilies(COLOR_FAMILIES, locale);

  el.innerHTML = `
    <div class="panel" style="margin-bottom:16px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="cl-search">${isEn ? 'Search by name or HEX code' : 'Pesquisar por nome ou código HEX'}</label>
          <input id="cl-search" class="form-input" type="search" placeholder="${isEn ? 'e.g. Emerald, Pastel Pink, #F5...' : 'Ex: Esmeralda, Rosa pastel, #F5...'}">
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-style">${isEn ? 'Color Style' : 'Estilo de Cor'}</label>
          <select id="cl-style" class="form-select">
            <option value="all">${isEn ? 'All styles (500 main + 90 pastel)' : 'Todos os estilos (500 principais + 90 pastel)'}</option>
            <option value="pastel">${isEn ? 'Pastel Colors (90 exclusive)' : 'Cores pastel (90 exclusivas)'}</option>
            <option value="vibrant">${isEn ? 'Vibrant Colors' : 'Cores vibrantes'}</option>
            <option value="natural">${isEn ? 'Natural Colors' : 'Cores naturais'}</option>
            <option value="neutral">${isEn ? 'Neutral Colors' : 'Cores neutras'}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-family">${isEn ? 'Family (50 families, A–Z)' : 'Família (50 famílias, A–Z)'}</label>
          <select id="cl-family" class="form-select">
            <option value="all">${isEn ? 'All 50 families (500 colors)' : 'Todas as 50 famílias (500 cores)'}</option>
            <option value="__favs__">${isEn ? '★ Favorites Only' : '★ Apenas favoritas'}</option>
            ${sortedMainFamilies.map((f) => `<option value="${escapeHtml(f.family)}">${escapeHtml(getFamilyDisplayName(f.family, locale))}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="cl-shade">${isEn ? 'Intensity (10 shades)' : 'Intensidade (10 tons)'}</label>
          <select id="cl-shade" class="form-select">
            <option value="all">${isEn ? 'All 10 intensities' : 'Todas as 10 intensidades'}</option>
            ${COLOR_SHADES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-actions" style="justify-content:space-between; align-items:center;">
        <span id="cl-count" class="text-sm text-secondary"></span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" id="cl-exp-json" class="btn btn-secondary btn-sm">${isEn ? 'Export JSON' : 'Exportar JSON'}</button>
          <button type="button" id="cl-exp-css" class="btn btn-secondary btn-sm">${isEn ? 'Export CSS Variables' : 'Exportar Variáveis CSS'}</button>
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
      ? (isEn ? 'All 18 pastel families (90 colors)' : 'Todas as 18 famílias pastel (90 cores)')
      : (isEn ? 'All 50 families (500 colors)' : 'Todas as 50 famílias (500 cores)');
    famSel.innerHTML = `
      <option value="all">${allLabel}</option>
      <option value="__favs__">${isEn ? '★ Favorites Only' : '★ Apenas favoritas'}</option>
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
      const dispFam = getFamilyDisplayName(c.family, locale);
      return normalizeText(`${c.name} ${c.family} ${dispFam} ${c.shade} ${c.hex} ${c.collection}`).includes(q);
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

    inspectorEl.innerHTML = `
      <div style="display:grid; grid-template-columns: minmax(180px, 240px) 1fr; gap:16px; align-items:center;">
        <div style="background:${c.hex}; color:${ink}; border-radius:var(--radius-md); padding:26px 16px; text-align:center; border:1px solid var(--border-strong);">
          <div style="font-weight:700; font-size:1.05rem;">${escapeHtml(c.name)}</div>
          <div class="mono" style="font-size:1.35rem; font-weight:800; margin-top:4px;">${c.hex}</div>
        </div>
        <div>
          <div class="result-grid" style="margin-top:0;">
            <div class="result-metric"><div class="result-metric-label">RGB</div><div class="result-metric-value" style="font-size:0.9rem;">${rgbStr}</div></div>
            <div class="result-metric"><div class="result-metric-label">HSL</div><div class="result-metric-value" style="font-size:0.9rem;">${hslStr}</div></div>
            <div class="result-metric"><div class="result-metric-label">OKLCH</div><div class="result-metric-value" style="font-size:0.9rem;">${oklchStr}</div></div>
            <div class="result-metric">
              <div class="result-metric-label">Contraste WCAG (Texto Sugerido: ${ink})</div>
              <div class="result-metric-value" style="font-size:0.85rem;">
                Claro: ${wcagLight.ratio}:1 (${wcagLight.aaNormal ? 'AA' : 'Baixo'}) | Escuro: ${wcagDark.ratio}:1 (${wcagDark.aaNormal ? 'AA' : 'Baixo'})
              </div>
            </div>
          </div>
          <div class="form-actions" style="margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm ins-copy" data-val="${c.hex}">Copiar HEX</button>
            <button type="button" class="btn btn-secondary btn-sm ins-copy" data-val="${rgbStr}">Copiar RGB</button>
            <button type="button" class="btn btn-secondary btn-sm ins-copy" data-val="${oklchStr}">Copiar OKLCH</button>
            <button type="button" class="btn btn-ghost btn-sm" id="ins-add-pal">+ Adicionar à Paleta</button>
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
        <span class="result-label">Paleta Personalizada (${customPalette.length} cores)</span>
        <div style="display:flex; gap:6px;">
          <button type="button" id="cp-copy-css" class="btn btn-secondary btn-sm">Copiar CSS</button>
          <button type="button" id="cp-clear" class="btn btn-ghost btn-sm">Limpar</button>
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
      const css = `:root {\n${customPalette.map((c, i) => `  --meridian-custom-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n')}\n}`;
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

    if (isPastelView) {
      countEl.textContent = isEn
        ? `Pastel Collection: ${filtered.length} exclusive colors (Total library: ${ALL_COLORS_LIBRARY.length} unique HEX)`
        : `Coleção Pastel: ${filtered.length} cores exclusivas (Biblioteca total: ${ALL_COLORS_LIBRARY.length} HEX únicos)`;
      grid.style.gridTemplateColumns = '1fr';

      const byFam = new Map();
      for (const c of filtered) {
        if (!byFam.has(c.family)) byFam.set(c.family, []);
        byFam.get(c.family).push(c);
      }

      const sortedKeys = [...byFam.keys()].sort((a, b) =>
        getFamilyDisplayName(a, locale).localeCompare(getFamilyDisplayName(b, locale), locale, { sensitivity: 'base' })
      );

      grid.innerHTML = sortedKeys.map((fam) => {
        const items = byFam.get(fam);
        return `
          <div class="panel" style="padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong>${escapeHtml(getFamilyDisplayName(fam, locale))}</strong>
              <span class="badge badge-reference">${items.length} ${isEn ? 'shades' : 'tons'}</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:8px;">
              ${items.map((c) => {
                const ink = getContrastingTextColor(c.hex);
                const isFav = favs.includes(c.hex);
                return `
                  <div class="cl-card" data-hex="${c.hex}" style="background:${c.hex}; color:${ink}; border-radius:var(--radius-sm); padding:14px 10px; cursor:pointer; border:1px solid rgba(0,0,0,0.08);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                      <span class="mono" style="font-weight:700; font-size:0.88rem;">${c.hex}</span>
                      <button type="button" class="btn btn-sm cl-fav" data-hex="${c.hex}" aria-label="Favoritar cor" style="background:rgba(0,0,0,0.16); color:${ink}; min-height:24px; padding:1px 6px;">${isFav ? '★' : '☆'}</button>
                    </div>
                    <div style="font-size:0.78rem; font-weight:600; margin-bottom:6px;">${escapeHtml(c.shade)}</div>
                    <button type="button" class="btn btn-sm copy-hex" data-hex="${c.hex}" style="background:rgba(0,0,0,0.16); color:${ink}; min-height:24px; padding:2px 8px; width:100%;">${isEn ? 'Copy' : 'Copiar'}</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('') || `<div class="panel text-secondary">${isEn ? 'No pastel colors found.' : 'Nenhuma cor pastel encontrada.'}</div>`;
      moreWrap.innerHTML = '';
      return;
    }

    grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(180px, 1fr))';
    const slice = filtered.slice(0, visibleCount);
    countEl.textContent = isEn
      ? `Showing ${slice.length} of ${filtered.length} colors (Main: 500 + Pastel: 90 = ${ALL_COLORS_LIBRARY.length} unique)`
      : `Exibindo ${slice.length} de ${filtered.length} cores (Principais: 500 + Pastel: 90 = ${ALL_COLORS_LIBRARY.length} únicas)`;

    grid.innerHTML = slice.map((c) => {
      const ink = getContrastingTextColor(c.hex);
      const isFav = favs.includes(c.hex);
      const dispFam = getFamilyDisplayName(c.family, locale);
      return `
        <div class="panel cl-card" data-hex="${c.hex}" style="padding:0; overflow:hidden; cursor:pointer;">
          <div style="background:${c.hex}; color:${ink}; padding:16px 12px; font-family:var(--font-mono); font-weight:700; display:flex; justify-content:space-between; align-items:center;">
            <span>${c.hex}</span>
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn btn-sm cl-fav" data-hex="${c.hex}" aria-label="Favoritar cor" style="background:rgba(0,0,0,0.22); color:${ink}; min-height:26px; padding:2px 7px;">${isFav ? '★' : '☆'}</button>
              <button type="button" class="btn btn-sm copy-hex" data-hex="${c.hex}" style="background:rgba(0,0,0,0.22); color:${ink}; min-height:26px; padding:2px 8px;">${isEn ? 'Copy' : 'Copiar'}</button>
            </div>
          </div>
          <div style="padding:9px 11px;">
            <div style="font-weight:600; font-size:0.86rem;">${escapeHtml(dispFam)} ${escapeHtml(c.shade)}</div>
            <div class="text-xs text-muted">${escapeHtml(dispFam)} • ${escapeHtml(c.shade)}</div>
          </div>
        </div>
      `;
    }).join('') || `<div class="panel text-secondary">${isEn ? 'No colors found.' : 'Nenhuma cor encontrada.'}</div>`;

    if (filtered.length > visibleCount) {
      moreWrap.innerHTML = `<button type="button" id="cl-load-more" class="btn btn-secondary">${isEn ? `Load more colors (${filtered.length - visibleCount} remaining)` : `Carregar mais cores (${filtered.length - visibleCount} restantes)`}</button>`;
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
    showToast(`${data.length} cores exportadas em JSON.`, 'success');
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
  let stops = [
    { color: '#15191F', pos: 0 },
    { color: '#F5CB45', pos: 100 }
  ];

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Gerador de Gradientes CSS</h2>
      <div id="grad-preview" style="height:160px; border-radius:var(--radius-md); border:1px solid var(--border-strong); margin-bottom:16px;"></div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="grad-type">Tipo</label>
          <select id="grad-type" class="form-select">
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
            <option value="conic">Cônico</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="grad-angle">Ângulo <span class="form-unit" id="grad-angle-val">135°</span></label>
          <input id="grad-angle" class="form-input" type="range" min="0" max="360" value="135">
        </div>
      </div>

      <div id="grad-stops" style="display:grid; gap:10px; margin-top:14px;"></div>

      <div class="form-actions">
        <button type="button" id="grad-add" class="btn btn-secondary btn-sm">+ Adicionar Cor</button>
        <button type="button" id="grad-expand" class="btn btn-secondary btn-sm">Ampliar Pré-visualização</button>
        <button type="button" id="grad-reset" class="btn btn-ghost btn-sm">Reiniciar</button>
      </div>

      <div class="result-box success">
        <div class="result-header">
          <span class="result-label">Código CSS</span>
          <button type="button" id="grad-copy" class="btn btn-primary btn-sm">Copiar CSS</button>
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
    stopsWrap.innerHTML = stops.map((st, idx) => `
      <div class="history-item">
        <div style="display:flex; align-items:center; gap:10px; flex:1;">
          <input type="color" class="st-col" data-i="${idx}" value="${st.color}" aria-label="Cor ${idx + 1}" style="width:42px; height:34px; border:none; background:none;">
          <input type="range" class="st-pos" data-i="${idx}" min="0" max="100" value="${st.pos}" aria-label="Posição ${idx + 1}" style="flex:1;">
          <span class="mono text-sm">${st.pos}%</span>
        </div>
        ${stops.length > 2 ? `<button type="button" class="btn btn-ghost btn-sm st-del" data-i="${idx}">Remover</button>` : ''}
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
  const L = locale === 'en-US' ? {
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
    copyPal: 'Copy Palette',
    preview: 'Preview',
    previewTitle: 'Compact UI Preview',
    previewCardTitle: 'Sample Interface Card',
    previewCardText: 'Typography, hierarchy, and visual balance applied from your selected palette.',
    previewBtn: 'Primary Action',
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
    copyPal: 'Copiar Paleta',
    preview: 'Vista previa',
    previewTitle: 'Vista Previa Compacta de UI',
    previewCardTitle: 'Tarjeta de Ejemplo',
    previewCardText: 'Tipografía, jerarquía y equilibrio visual aplicados desde la paleta seleccionada.',
    previewBtn: 'Acción Principal',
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
    copyPal: 'Copiar Paleta',
    preview: 'Pré-visualizar',
    previewTitle: 'Pré-visualização Compacta de UI',
    previewCardTitle: 'Cartão de Exemplo',
    previewCardText: 'Tipografia, hierarquia e equilíbrio visual aplicados a partir da paleta selecionada.',
    previewBtn: 'Ação Principal',
    close: 'Fechar'
  };

  const libSampleOptions = COLOR_FAMILIES.map((f) => {
    const origHex = f.hexes[5];
    return `<option value="${origHex}">${escapeHtml(getFamilyDisplayName(f.family, locale))} (${origHex})</option>`;
  }).join('');

  el.innerHTML = `
    <section class="panel" style="margin-bottom:18px;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
        <h2 style="margin:0;">${escapeHtml(L.title)}</h2>
        <span id="hm-base-match" class="badge badge-reference"></span>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="hm-picker">${escapeHtml(L.basePicker)}</label>
          <input id="hm-picker" class="form-input" type="color" value="#F5CB45" style="padding:4px; height:42px;">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-hex">${escapeHtml(L.hexLabel)}</label>
          <input id="hm-hex" class="form-input mono" type="text" value="#F5CB45">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-rgb">RGB (R, G, B)</label>
          <input id="hm-rgb" class="form-input mono" type="text" value="245, 203, 69" placeholder="245, 203, 69">
        </div>
        <div class="form-group">
          <label class="form-label" for="hm-lib">${escapeHtml(L.libPick)}</label>
          <select id="hm-lib" class="form-select">
            <option value="">${escapeHtml(L.libPlaceholder)}</option>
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
      <h2 style="margin:0;">${escapeHtml(L.techTitle)}</h2>
      <p class="text-sm text-secondary" style="margin:2px 0 0;">${escapeHtml(L.techSub)}</p>
    </div>
    <div id="hm-tech-grid" class="card-grid" style="margin-bottom:28px;"></div>

    <!-- Seção 2: ✦ Inspirações Inteligentes (IA) -->
    <div style="margin-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
      <h2 style="margin:0;">${escapeHtml(L.aiTitle)}</h2>
      <span class="badge badge-reference" style="font-family:var(--font-mono);">${escapeHtml(L.aiBadge)}</span>
      <p class="text-sm text-secondary" style="margin:0; width:100%;">${escapeHtml(L.aiSub)}</p>
    </div>
    <div id="hm-ai-wrap" style="display:grid; gap:22px; margin-bottom:28px;"></div>

    <!-- Seção 3: ✦ Estilo & Vestuário (IA) -->
    <div style="margin-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
      <h2 style="margin:0;">${escapeHtml(L.fashionTitle)}</h2>
      <span class="badge badge-reference" style="font-family:var(--font-mono);">${escapeHtml(L.aiBadge)}</span>
      <p class="text-sm text-secondary" style="margin:0; width:100%;">${escapeHtml(L.fashionSub)}</p>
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
      ? `<div class="text-xs mono text-secondary" style="margin-top:6px;">WCAG: ${pal.wcag.bgTextContrast.ratio}:1 (${pal.wcag.bgTextContrast.aaaNormal ? 'AAA' : pal.wcag.bgTextContrast.aaNormal ? 'AA' : 'Baixo'})</div>`
      : '';

    return `
      <article class="panel hm-card" data-pal-id="${pal.id}" style="padding:14px; display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 style="margin:0; font-size:0.96rem;">${escapeHtml(pal.name)}</h3>
            <p class="text-xs text-secondary" style="margin:2px 0 0;">${escapeHtml(pal.description)}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm hm-fav-btn" data-pal-id="${pal.id}" aria-label="Favoritar paleta" style="min-height:28px; padding:2px 7px; color:${isFav ? 'var(--accent)' : 'var(--text-muted)'};">${isFav ? '★' : '☆'}</button>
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
          <button type="button" class="btn btn-ghost btn-sm hm-prev-btn" data-pal-id="${pal.id}">${escapeHtml(L.preview)}</button>
          <button type="button" class="btn btn-secondary btn-sm hm-copy-pal" data-hexes="${pal.hexes.join(', ')}">${escapeHtml(L.copyPal)}</button>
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
        <span class="result-label">${escapeHtml(L.favsTitle)} (${favs.length})</span>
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
              <button type="button" class="btn btn-secondary btn-sm fav-copy-btn" data-hexes="${f.hexes.join(', ')}">${escapeHtml(L.copyPal)}</button>
              <button type="button" class="btn btn-ghost btn-sm fav-del-btn" data-key="${escapeHtml(f.key)}" aria-label="Remover favorito">✕</button>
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
        <span class="result-label">${escapeHtml(L.previewTitle)} — ${escapeHtml(pal.name)}</span>
        <button type="button" id="hm-prev-close" class="btn btn-ghost btn-sm">${escapeHtml(L.close)}</button>
      </div>
      <div style="background:${bg}; color:${inkBg}; padding:20px; border-radius:var(--radius-md); border:1px solid var(--border-strong);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <strong style="font-size:1.05rem;">MERIDIAN UI</strong>
          <span class="mono text-xs">WCAG ${contrast.ratio}:1 (${contrast.aaaNormal ? 'AAA' : contrast.aaNormal ? 'AA' : 'Check'})</span>
        </div>
        <div style="background:${surface}; color:${getContrastingTextColor(surface)}; padding:14px; border-radius:var(--radius-sm); margin-bottom:12px;">
          <strong>${escapeHtml(L.previewCardTitle)}</strong>
          <p class="text-sm" style="margin:4px 0 0; opacity:0.9;">${escapeHtml(L.previewCardText)}</p>
        </div>
        <button type="button" style="background:${accent}; color:${inkAcc}; border:none; padding:8px 16px; border-radius:6px; font-weight:700; cursor:default;">${escapeHtml(L.previewBtn)}</button>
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
        ? `≈ ${getFamilyDisplayName(data.baseNearest.family, locale)} (${data.baseNearest.name})`
        : data.baseHex;

      const favKeys = new Set(getPaletteFavs().map((x) => x.key));
      techGrid.innerHTML = data.technical.map((p) => renderPaletteCard(p, data.baseHex, favKeys)).join('');

      const groupsOrder = ['styles', 'nature', 'functional'];
      aiWrap.innerHTML = groupsOrder.map((gKey) => {
        const items = data.inspirations.filter((p) => p.group === gKey);
        return `
          <div>
            <h3 style="margin:0 0 10px; font-size:0.98rem; color:var(--accent);">${escapeHtml(L.groups[gKey])} (${items.length})</h3>
            <div class="card-grid">${items.map((p) => renderPaletteCard(p, data.baseHex, favKeys)).join('')}</div>
          </div>
        `;
      }).join('');

      const fashionOrder = ['urban', 'casual', 'sport', 'formal'];
      fashionWrap.innerHTML = fashionOrder.map((gKey) => {
        const items = data.fashion.filter((p) => p.group === gKey);
        return `
          <div>
            <h3 style="margin:0 0 10px; font-size:0.98rem; color:var(--accent);">${escapeHtml(L.fashionGroups[gKey])} (${items.length})</h3>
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
  let extracted = [];
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Paleta Inteligente de Imagens (Canvas Local + MERIDIAN Colors)</h2>
      <p class="text-sm text-secondary" style="margin-top:0;">Envie uma imagem (PNG, JPG ou WebP) para extrair localmente cores representativas com deduplicação, proporção visual e correspondência automática com as 590 cores do MERIDIAN.</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="ext-file">Imagem</label>
          <input id="ext-file" class="form-input" type="file" accept="image/png,image/jpeg,image/webp">
        </div>
        <div class="form-group">
          <label class="form-label" for="ext-level">Nível de Extração</label>
          <select id="ext-level" class="form-select">
            <option value="6">Essencial (até 6 cores)</option>
            <option value="12" selected>Detalhada (até 12 cores)</option>
            <option value="20">Avançada (até 20 cores)</option>
            <option value="32">Máxima Diversidade (até 32 cores)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="ext-tol">Tolerância de Deduplicação <span class="form-unit" id="ext-tol-val">28</span></label>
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
        <span class="result-label">Paleta Inteligente Extraída (${extracted.length} cores representativas)</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm copy-all">Copiar HEX</button>
          <button type="button" class="btn btn-secondary btn-sm copy-css">Copiar CSS</button>
          <button type="button" class="btn btn-primary btn-sm export-pal">Exportar JSON</button>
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
          const matchTxt = near ? (c.match.exact ? `Exata: ${near.name}` : `≈ ${near.family} (${near.shade})`) : '';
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
    if (file.size > 15 * 1024 * 1024) return showToast('Arquivo muito grande (máx. 15 MB).', 'error');
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        currentImg = img;
        preview.classList.remove('hidden');
        preview.innerHTML = `<img src="${reader.result}" alt="Imagem carregada">`;
        extractFromImage(img);
      };
      img.onerror = () => showToast('Formato de imagem inválido ou corrompido.', 'error');
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  levelSel.addEventListener('change', () => { if (currentImg) extractFromImage(currentImg); });
  tolIn.addEventListener('input', () => { tolVal.textContent = tolIn.value; if (currentImg) extractFromImage(currentImg); });
}
