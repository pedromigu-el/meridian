// MERIDIAN Main Application Bootstrap
import { CATEGORIES, TOOLS, getToolById, getCategoryById } from './core/registry.js';
import { renderModuleHub, renderToolPageShell } from './core/hub.js';
import { getHeroIllustration } from './core/illustrations.js';
import { ICONS } from './core/icons.js';
import { storage } from './core/storage.js';
import { escapeHtml, normalizeText, showToast } from './core/utils.js';
import { initLocale, setLocale, getLocale, subscribeLocale, t, localizeDOM } from './core/i18n.js';
import { THEMES, parseTheme, getThemeLabel, getThemeDescription, getAppearanceLabel } from './core/themes.js';

// Lazy-loaded module cache (carrega cada módulo sob demanda para inicialização ultrarrápida)
const loadedModules = new Map();
let activeCleanup = null;

async function loadModule(key, importer) {
  if (!loadedModules.has(key)) {
    loadedModules.set(key, await importer());
  }
  return loadedModules.get(key);
}

const mainEl = document.getElementById('app-main');
const sidebarNav = document.getElementById('sidebar-nav');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const searchInput = document.getElementById('global-search');
const searchDropdown = document.getElementById('search-results-dropdown');
const favCountBadge = document.getElementById('fav-count-badge');

// Theme System (Topbar Picker + Quick Dark/Light Toggle)
const themeSwitcher = document.getElementById('theme-switcher');
const themePickerBtn = document.getElementById('theme-picker-btn');
const themePickerMenu = document.getElementById('theme-picker-menu');
const themePickerGrid = document.getElementById('theme-picker-grid');
const themeTriggerSwatch = document.getElementById('theme-trigger-swatch');
const themeTriggerLabel = document.getElementById('theme-trigger-label');
const themeModeDarkBtn = document.getElementById('theme-mode-dark');
const themeModeLightBtn = document.getElementById('theme-mode-light');

function closeThemeMenu(returnFocus = false) {
  if (!themePickerMenu || !themePickerBtn) return;
  themePickerMenu.classList.add('hidden');
  themePickerBtn.setAttribute('aria-expanded', 'false');
  if (returnFocus) themePickerBtn.focus();
}

function openThemeMenu() {
  if (!themePickerMenu || !themePickerBtn) return;
  renderThemePicker();
  themePickerMenu.classList.remove('hidden');
  themePickerBtn.setAttribute('aria-expanded', 'true');
  const activeOpt = themePickerGrid?.querySelector('[aria-selected="true"]');
  if (activeOpt) activeOpt.focus();
}

function updateThemeTriggerUI(theme) {
  const { id, appearance } = parseTheme(theme);
  const loc = getLocale();
  const themeObj = THEMES.find((item) => item.id === id) || THEMES[0];
  const palette = themeObj[appearance] || themeObj.dark;
  const label = getThemeLabel(id, loc);
  const modeLabel = getAppearanceLabel(appearance, loc);
  if (themeTriggerLabel) themeTriggerLabel.textContent = label;
  if (themeTriggerSwatch) {
    themeTriggerSwatch.style.setProperty('--swatch-bg', palette.bg);
    themeTriggerSwatch.style.setProperty('--swatch-accent', palette.accent);
  }
  if (themePickerBtn) {
    themePickerBtn.setAttribute('title', `${t('app.themePickerTitle')}: ${label} (${modeLabel})`);
    themePickerBtn.setAttribute('aria-label', `${t('app.themePickerAria')}: ${label} (${modeLabel})`);
  }
  if (themeModeDarkBtn && themeModeLightBtn) {
    themeModeDarkBtn.classList.toggle('is-active', appearance === 'dark');
    themeModeDarkBtn.setAttribute('aria-pressed', String(appearance === 'dark'));
    themeModeLightBtn.classList.toggle('is-active', appearance === 'light');
    themeModeLightBtn.setAttribute('aria-pressed', String(appearance === 'light'));
  }
}

function applyTheme(theme) {
  const parsed = parseTheme(theme);
  document.documentElement.setAttribute('data-theme', parsed.id);
  document.documentElement.setAttribute('data-appearance', parsed.appearance);
  document.documentElement.style.colorScheme = parsed.appearance;
  document.getElementById('theme-icon-sun')?.classList.toggle('hidden', parsed.appearance === 'dark');
  document.getElementById('theme-icon-moon')?.classList.toggle('hidden', parsed.appearance === 'light');
  updateThemeTriggerUI(parsed.full);
  if (themePickerMenu && !themePickerMenu.classList.contains('hidden')) {
    renderThemePicker();
  }
}

function renderThemePicker() {
  if (!themePickerGrid) return;
  const loc = getLocale();
  const current = parseTheme(storage.getTheme());
  const modeLabel = getAppearanceLabel(current.appearance, loc);

  const titleEl = document.getElementById('theme-picker-title');
  const subEl = document.getElementById('theme-picker-subtitle');
  if (titleEl) titleEl.textContent = t('app.themePickerTitle');
  if (subEl) subEl.textContent = t('app.themePickerSubtitle');
  if (themeModeDarkBtn) themeModeDarkBtn.textContent = getAppearanceLabel('dark', loc);
  if (themeModeLightBtn) themeModeLightBtn.textContent = getAppearanceLabel('light', loc);
  if (themePickerMenu) themePickerMenu.setAttribute('aria-label', t('app.themePickerAria'));
  themePickerGrid.setAttribute('aria-label', t('app.themeListAria'));

  themePickerGrid.innerHTML = THEMES.map((theme) => {
    const pal = theme[current.appearance] || theme.dark;
    const isActive = theme.id === current.id;
    const name = getThemeLabel(theme.id, loc);
    const desc = getThemeDescription(theme.id, loc);
    return `
      <button
        type="button"
        class="theme-option ${isActive ? 'is-active' : ''}"
        role="option"
        aria-selected="${isActive}"
        data-theme-id="${theme.id}"
        title="${escapeHtml(name)} (${escapeHtml(modeLabel)}) — ${escapeHtml(desc)}"
      >
        <span class="theme-option-swatch" style="--swatch-bg:${pal.bg};--swatch-surface:${pal.surface};--swatch-accent:${pal.accent}"></span>
        <span class="theme-option-meta">
          <span class="theme-option-name">${escapeHtml(name)}</span>
          <span class="theme-option-desc">${escapeHtml(desc)}</span>
        </span>
        <span class="theme-option-check" aria-hidden="true">${isActive ? '✓' : ''}</span>
      </button>
    `;
  }).join('');

  themePickerGrid.querySelectorAll('[data-theme-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { appearance } = parseTheme(storage.getTheme());
      const next = `${btn.dataset.themeId}-${appearance}`;
      storage.setTheme(next);
      applyTheme(storage.getTheme());
    });
  });
}

themePickerBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (themePickerMenu?.classList.contains('hidden')) {
    openThemeMenu();
  } else {
    closeThemeMenu();
  }
});

themeModeDarkBtn?.addEventListener('click', () => {
  const { id } = parseTheme(storage.getTheme());
  storage.setTheme(`${id}-dark`);
  applyTheme(storage.getTheme());
});

themeModeLightBtn?.addEventListener('click', () => {
  const { id } = parseTheme(storage.getTheme());
  storage.setTheme(`${id}-light`);
  applyTheme(storage.getTheme());
});

themePickerMenu?.addEventListener('keydown', (e) => {
  const options = Array.from(themePickerGrid?.querySelectorAll('[role="option"]') || []);
  if (!options.length) return;
  const idx = options.indexOf(document.activeElement);
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    options[(idx + 1) % options.length].focus();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    options[(idx - 1 + options.length) % options.length].focus();
  } else if (e.key === 'Home') {
    e.preventDefault();
    options[0].focus();
  } else if (e.key === 'End') {
    e.preventDefault();
    options[options.length - 1].focus();
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeThemeMenu(true);
  }
});

initLocale(storage.getLocale());
applyTheme(storage.getTheme());

const langTopbar = document.getElementById('lang-select-topbar');
const langModal = document.getElementById('lang-select-modal');

const FLAG_DATA_URIS = {
  'pt-BR': `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16"><rect width="24" height="16" rx="2" fill="#009B3A"/><polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00"/><circle cx="12" cy="8" r="3.4" fill="#002776"/><path d="M9.1 7.6c1.9-.6 3.9-.3 5.7.7" stroke="#FFFFFF" stroke-width="0.7" fill="none"/></svg>')}")`,
  'en-US': `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16"><rect width="24" height="16" rx="2" fill="#B22234"/><g fill="#FFFFFF"><rect y="1.6" width="24" height="1.3"/><rect y="4.2" width="24" height="1.3"/><rect y="6.8" width="24" height="1.3"/><rect y="9.4" width="24" height="1.3"/><rect y="12.0" width="24" height="1.3"/><rect y="14.6" width="24" height="1.4"/></g><rect width="10.5" height="8.5" fill="#3C3B6E"/></svg>')}")`,
  'es-ES': `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 16"><rect width="24" height="16" rx="2" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/><rect x="5" y="6" width="2.4" height="4" rx="0.6" fill="#AA151B"/></svg>')}")`
};

function applyStaticTranslations() {
  const loc = getLocale();
  const flagBg = FLAG_DATA_URIS[loc] || FLAG_DATA_URIS['pt-BR'];
  if (langTopbar) {
    langTopbar.value = loc;
    langTopbar.style.backgroundImage = flagBg;
  }
  if (langModal) {
    langModal.value = loc;
    langModal.style.backgroundImage = flagBg;
  }

  const tagline = document.querySelector('.brand-tagline');
  if (tagline) tagline.textContent = t('app.tagline');
  const offlineEl = document.getElementById('offline-indicator');
  if (offlineEl) offlineEl.setAttribute('title', t('app.offlineTitle'));
  const offlineSpan = document.querySelector('.offline-indicator span:last-child');
  if (offlineSpan) offlineSpan.textContent = t('app.offlineReady');
  const settingsBtnSpan = document.querySelector('#open-settings-btn span');
  if (settingsBtnSpan) settingsBtnSpan.textContent = t('app.dataBackup');
  const sidebarEl = document.getElementById('sidebar');
  if (sidebarEl) sidebarEl.setAttribute('aria-label', t('app.navAria'));
  const brandLink = document.getElementById('brand-link');
  if (brandLink) brandLink.setAttribute('aria-label', t('app.homeAria'));
  const closeSideBtn = document.getElementById('sidebar-close-btn');
  if (closeSideBtn) closeSideBtn.setAttribute('aria-label', t('app.closeMenuAria'));
  const openSideBtn = document.getElementById('sidebar-toggle-btn');
  if (openSideBtn) openSideBtn.setAttribute('aria-label', t('app.openMenuAria'));
  if (searchInput) {
    searchInput.placeholder = t('app.searchPlaceholder');
    searchInput.setAttribute('aria-label', t('app.searchAria'));
  }
  if (searchDropdown) searchDropdown.setAttribute('aria-label', t('app.searchResultsAria'));
  if (langTopbar) langTopbar.setAttribute('aria-label', t('app.languageLabel'));
  const favLink = document.getElementById('favorites-link');
  if (favLink) {
    favLink.setAttribute('title', t('app.favoritesTitle'));
    favLink.setAttribute('aria-label', t('app.favoritesAria'));
  }
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.setAttribute('title', t('app.themeTitle'));
    themeBtn.setAttribute('aria-label', t('app.themeAria'));
  }
  const closeModalBtn = document.getElementById('close-settings-btn');
  if (closeModalBtn) closeModalBtn.setAttribute('aria-label', t('app.closeModalAria'));
  const modalTitle = document.getElementById('settings-modal-title');
  if (modalTitle) modalTitle.textContent = t('settings.title');
  const langLabel = document.getElementById('settings-lang-label');
  if (langLabel) langLabel.textContent = t('settings.language');
  const descEl = document.getElementById('settings-desc');
  if (descEl) descEl.textContent = t('settings.desc');
  const expBtn = document.getElementById('export-json-btn');
  if (expBtn) expBtn.textContent = t('settings.exportBtn');
  const impText = document.getElementById('import-json-label-text');
  if (impText) impText.textContent = t('settings.importBtn');
  const impInput = document.getElementById('import-json-input');
  if (impInput) impInput.setAttribute('aria-label', t('app.importAria'));
  const clearHistTitle = document.getElementById('clear-history-title');
  if (clearHistTitle) clearHistTitle.textContent = t('settings.clearHistoryTitle');
  const clearHistDesc = document.getElementById('clear-history-desc');
  if (clearHistDesc) clearHistDesc.textContent = t('settings.clearHistoryDesc');
  const clearBtn = document.getElementById('clear-history-btn');
  if (clearBtn) clearBtn.textContent = t('settings.clearHistoryBtn');
  const histToggleLbl = document.getElementById('settings-history-toggle-label');
  if (histToggleLbl) histToggleLbl.textContent = t('settings.historyToggle');
  const histToggle = document.getElementById('history-enabled-toggle');
  if (histToggle) histToggle.checked = storage.isHistoryEnabled();
  updateThemeTriggerUI(storage.getTheme());
  if (themePickerMenu && !themePickerMenu.classList.contains('hidden')) {
    renderThemePicker();
  }
}

document.getElementById('history-enabled-toggle')?.addEventListener('change', (e) => {
  storage.setHistoryEnabled(e.target.checked);
  showToast(e.target.checked ? t('app.historyEnabledToast') : t('app.historyDisabledToast'), 'info');
});

function handleLocaleChange(nextLocale) {
  storage.setLocale(nextLocale);
  setLocale(nextLocale);
}

langTopbar?.addEventListener('change', (e) => handleLocaleChange(e.target.value));
langModal?.addEventListener('change', (e) => handleLocaleChange(e.target.value));

subscribeLocale(() => {
  applyStaticTranslations();
  route();
});
applyStaticTranslations();

document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
  const [name, mode] = storage.getTheme().split('-');
  const next = `${name}-${mode === 'dark' ? 'light' : 'dark'}`;
  storage.setTheme(next);
  applyTheme(next);
});

// Mobile Sidebar Drawer
function closeSidebar() {
  sidebar?.classList.remove('open');
  backdrop?.classList.remove('visible');
}

document.getElementById('sidebar-toggle-btn')?.addEventListener('click', () => {
  sidebar?.classList.add('open');
  backdrop?.classList.add('visible');
});
document.getElementById('sidebar-close-btn')?.addEventListener('click', closeSidebar);
backdrop?.addEventListener('click', closeSidebar);

// Sidebar Navigation
function renderSidebar(activeCategory) {
  sidebarNav.innerHTML = `
    <div class="nav-section-label">${escapeHtml(t('app.navSection'))}</div>
    ${CATEGORIES.map((c) => `
      <a href="#/${c.id}" class="nav-item ${c.id === activeCategory ? 'active' : ''}">
        ${ICONS[c.icon] || ''}
        <span>${escapeHtml(t(`nav.${c.id}`))}</span>
        ${c.badge ? `<span class="nav-badge">${escapeHtml(c.badge)}</span>` : ''}
      </a>
    `).join('')}
  `;
}

function updateFavBadge() {
  const count = storage.getFavorites().length;
  if (favCountBadge) {
    favCountBadge.textContent = count;
    favCountBadge.classList.toggle('hidden', count === 0);
  }
}

storage.subscribe(() => {
  updateFavBadge();
});
updateFavBadge();

function pickToolText(tool, field) {
  const loc = getLocale();
  if (loc === 'en-US' && tool[`${field}En`]) return tool[`${field}En`];
  if (loc === 'es-ES' && tool[`${field}Es`]) return tool[`${field}Es`];
  return tool[field] || '';
}

// Tool Card Renderer
function buildToolCardHtml(tool) {
  const isFav = storage.isFavorite(tool.id);
  const cat = getCategoryById(tool.category);
  const route = tool.route ? `#/${tool.route}` : `#/${tool.category}`;
  return `
    <article class="tool-card" data-route="${route}" data-tool-id="${tool.id}">
      <div class="tool-card-top">
        <span class="tool-icon">${ICONS[cat?.icon || 'bolt']}</span>
        <button type="button" class="fav-toggle-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${tool.id}" aria-label="${escapeHtml(t('app.favToggleAria'))}" title="${escapeHtml(t('app.favToggleTitle'))}">
          ${ICONS.star}
        </button>
      </div>
      <h3 class="tool-card-title">${escapeHtml(pickToolText(tool, 'name'))}</h3>
      <p class="tool-card-desc">${escapeHtml(pickToolText(tool, 'desc'))}</p>
      <div class="tool-card-footer">
        <span>${escapeHtml(t(`nav.${tool.category}`))}</span>
        <span>${escapeHtml(t('home.open'))}</span>
      </div>
    </article>
  `;
}

function bindCardEvents(root) {
  root.querySelectorAll('.fav-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.favId;
      const nowFav = storage.toggleFavorite(id);
      btn.classList.toggle('is-fav', nowFav);
      showToast(nowFav ? t('common.favAdded') : t('common.favRemoved'), 'info');
    });
  });

  root.querySelectorAll('.tool-card').forEach((card) => {
    card.addEventListener('click', () => {
      window.location.hash = card.dataset.route;
    });
  });
}

// Home View — IAS Master Editorial Discovery Experience
function getHomeEditorialCopy() {
  const loc = getLocale();
  if (loc === 'en-US') {
    return {
      lead: 'MERIDIAN.',
      sub: 'The refined way to calculate, convert and build.',
      railTitle: 'Explore 14 specialized studios.',
      railSub: 'Every discipline in its own focused workspace.',
      showcaseTitle: 'Built for precision.',
      showcaseSub: 'Start immediately with essential technical instruments.'
    };
  }
  if (loc === 'es-ES') {
    return {
      lead: 'MERIDIAN.',
      sub: 'La forma precisa de calcular, convertir y crear.',
      railTitle: 'Explore 14 módulos especializados.',
      railSub: 'Cada disciplina en su propio espacio de trabajo.',
      showcaseTitle: 'Diseñado para la precisión.',
      showcaseSub: 'Comience de inmediato con instrumentos técnicos esenciales.'
    };
  }
  return {
    lead: 'MERIDIAN.',
    sub: 'O jeito preciso de calcular, converter e criar.',
    railTitle: 'Explore 14 módulos especializados.',
    railSub: 'Cada disciplina em seu próprio espaço de trabalho.',
    showcaseTitle: 'Feito para precisão.',
    showcaseSub: 'Comece agora com instrumentos técnicos essenciais.'
  };
}

function renderHomeView(container) {
  const featuredIds = ['elec-ohm', 'elec-sizing', 'sci-calc', 'world-clock', 'col-harmonies', 'dig-diff', 'sec-pwd'];
  const featured = featuredIds.map(getToolById).filter(Boolean);
  const favTools = storage.getFavorites().map(getToolById).filter(Boolean);
  const history = storage.getHistory().slice(0, 6);
  const ed = getHomeEditorialCopy();
  const moduleCats = CATEGORIES.filter((c) => c.id !== 'home' && c.id !== 'favorites');

  container.innerHTML = `
    <div class="home-editorial-page">
      <section class="home-editorial-hero">
        <div class="home-editorial-headline">
          <h1 class="home-editorial-title">
            <span class="editorial-lead">${escapeHtml(ed.lead)}</span>
            <span class="editorial-sub">${escapeHtml(ed.sub)}</span>
          </h1>
          <p class="home-editorial-meta">${escapeHtml(t('home.heroDesc'))}</p>
        </div>
        <div class="home-editorial-quick">
          <a href="#/electrical" class="btn btn-primary">${escapeHtml(t('home.btnElectrical'))}</a>
          <a href="#/digital/diff" class="btn btn-secondary">${escapeHtml(t('home.btnDiffStudio'))}</a>
          <a href="#/science/geometry" class="btn btn-secondary">${escapeHtml(t('nav.science'))}</a>
        </div>
      </section>

      <!-- Horizontal Category Rail (14 Modules) -->
      <section class="home-editorial-section">
        <div class="home-section-head">
          <h2 class="home-section-title">
            <span class="editorial-lead">${escapeHtml(ed.railTitle)}</span>
            <span class="editorial-sub">${escapeHtml(ed.railSub)}</span>
          </h2>
          <div class="rail-controls">
            <button type="button" class="rail-btn" data-rail-prev="cat-rail" aria-label="${escapeHtml(t('app.prev'))}">‹</button>
            <button type="button" class="rail-btn" data-rail-next="cat-rail" aria-label="${escapeHtml(t('app.next'))}">›</button>
          </div>
        </div>
        <div class="home-cat-rail" id="cat-rail">
          ${moduleCats.map((c) => `
            <a href="#/${c.id}" class="home-rail-item" data-module="${escapeHtml(c.id)}">
              <div class="home-rail-art" aria-hidden="true">${getHeroIllustration(c.id)}</div>
              <span class="home-rail-name">${escapeHtml(t(`nav.${c.id}`))}</span>
            </a>
          `).join('')}
        </div>
      </section>

      <!-- Editorial Showcase Carousel (Curated Instruments) -->
      <section class="home-editorial-section">
        <div class="home-section-head">
          <h2 class="home-section-title">
            <span class="editorial-lead">${escapeHtml(ed.showcaseTitle)}</span>
            <span class="editorial-sub">${escapeHtml(ed.showcaseSub)}</span>
          </h2>
          <div class="rail-controls">
            <button type="button" class="rail-btn" data-rail-prev="showcase-rail" aria-label="${escapeHtml(t('app.prev'))}">‹</button>
            <button type="button" class="rail-btn" data-rail-next="showcase-rail" aria-label="${escapeHtml(t('app.next'))}">›</button>
          </div>
        </div>
        <div class="home-showcase-rail" id="showcase-rail">
          ${featured.map(buildToolCardHtml).join('')}
        </div>
      </section>

      ${favTools.length ? `
        <section class="home-editorial-section">
          <div class="home-section-head">
            <h2 class="home-section-title"><span class="editorial-lead">${escapeHtml(t('home.yourFavorites'))}</span></h2>
            <a href="#/favorites" class="text-sm" style="color:var(--accent); font-weight:600;">${escapeHtml(t('home.seeAll'))} →</a>
          </div>
          <div class="card-grid">${favTools.slice(0, 4).map(buildToolCardHtml).join('')}</div>
        </section>
      ` : ''}

      ${history.length ? `
        <section class="home-editorial-section">
          <div class="home-section-head">
            <h2 class="home-section-title"><span class="editorial-lead">${escapeHtml(t('home.recentHistory'))}</span></h2>
          </div>
          <div class="history-list" id="global-history-list">
            ${history.map((h) => {
              const tool = getToolById(h.toolId);
              const route = tool ? (tool.route ? `#/${tool.route}` : `#/${tool.category}`) : '#/home';
              return `
                <a href="${route}" class="history-item">
                  <div style="min-width:0; flex:1;">
                    <strong>${escapeHtml(tool ? pickToolText(tool, 'name') : h.toolId)}</strong>
                    <div class="text-xs text-secondary">${escapeHtml(h.summary)}</div>
                  </div>
                  <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                    <span class="text-xs text-muted mono">${new Date(h.timestamp).toLocaleTimeString(getLocale(), { hour: '2-digit', minute: '2-digit' })}</span>
                    <button type="button" class="btn btn-ghost btn-sm del-hist-btn" data-hist-id="${escapeHtml(h.id)}" aria-label="${escapeHtml(t('app.delHistoryAria'))}" title="${escapeHtml(t('app.delHistoryTitle'))}" style="min-height:28px; padding:2px 8px;">✕</button>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;

  container.querySelectorAll('[data-rail-prev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rail = container.querySelector(`#${btn.dataset.railPrev}`);
      rail?.scrollBy({ left: -340, behavior: 'smooth' });
    });
  });
  container.querySelectorAll('[data-rail-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rail = container.querySelector(`#${btn.dataset.railNext}`);
      rail?.scrollBy({ left: 340, behavior: 'smooth' });
    });
  });

  container.querySelectorAll('.del-hist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      storage.removeHistoryItem(btn.dataset.histId);
      renderHomeView(container);
    });
  });

  bindCardEvents(container);
}

// Favorites View
function renderFavoritesView(container) {
  const favTools = storage.getFavorites().map(getToolById).filter(Boolean);
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('nav.favorites'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('catDesc.favorites'))}</p>
      </div>
    </div>
    ${favTools.length
      ? `<div class="card-grid">${favTools.map(buildToolCardHtml).join('')}</div>`
      : `<div class="panel text-secondary">${escapeHtml(t('home.noFavorites'))}</div>`
    }
  `;
  bindCardEvents(container);
}

// Global Search
function performSearch(query) {
  const q = normalizeText(query.trim());
  if (!q) {
    searchDropdown.classList.add('hidden');
    return;
  }
  const matches = TOOLS.filter((tl) => {
    const cat = getCategoryById(tl.category);
    const haystack = normalizeText([
      tl.name, tl.nameEn || '', tl.nameEs || '',
      tl.desc, tl.descEn || '', tl.descEs || '',
      cat?.name || '', t(`nav.${tl.category}`), ...(tl.keywords || [])
    ].join(' '));
    return haystack.includes(q);
  }).slice(0, 8);

  if (!matches.length) {
    searchDropdown.innerHTML = `<div class="search-result-item"><span class="text-secondary">${escapeHtml(t('home.noSearchResults', { query }))}</span></div>`;
  } else {
    searchDropdown.innerHTML = matches.map((tl) => {
      const cat = getCategoryById(tl.category);
      const route = tl.route ? `#/${tl.route}` : `#/${tl.category}`;
      return `
        <div class="search-result-item" data-route="${route}">
          <div>
            <div class="search-result-title">${escapeHtml(pickToolText(tl, 'name'))}</div>
            <div class="search-result-meta">${escapeHtml(pickToolText(tl, 'desc'))}</div>
          </div>
          <span class="badge badge-didactic">${escapeHtml(t(`nav.${tl.category}`) || cat?.name || '')}</span>
        </div>
      `;
    }).join('');
    searchDropdown.querySelectorAll('[data-route]').forEach((item) => {
      item.addEventListener('click', () => {
        window.location.hash = item.dataset.route;
        searchInput.value = '';
        searchDropdown.classList.add('hidden');
      });
    });
  }
  searchDropdown.classList.remove('hidden');
}

searchInput?.addEventListener('input', (e) => performSearch(e.target.value));
document.addEventListener('click', (e) => {
  if (!e.target.closest('.global-search-wrap')) {
    searchDropdown?.classList.add('hidden');
  }
  if (themeSwitcher && !e.target.closest('#theme-switcher')) {
    closeThemeMenu();
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    searchInput?.focus();
  } else if (e.key === 'Escape') {
    searchDropdown?.classList.add('hidden');
    closeThemeMenu();
    document.getElementById('settings-modal')?.classList.add('hidden');
    closeSidebar();
  }
});

// Settings Modal (Data & Backup — Export / Import JSON / History)
const settingsModal = document.getElementById('settings-modal');
document.getElementById('open-settings-btn')?.addEventListener('click', () => {
  settingsModal?.classList.remove('hidden');
  closeSidebar();
});
document.getElementById('close-settings-btn')?.addEventListener('click', () => {
  settingsModal?.classList.add('hidden');
});

document.getElementById('export-json-btn')?.addEventListener('click', () => {
  const blob = new Blob([storage.exportJSON()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `meridian-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('settings.exportedToast'), 'success');
});

document.getElementById('import-json-input')?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const next = storage.importJSON(reader.result);
      applyTheme(next.theme);
      route();
      showToast(t('settings.importedToast'), 'success');
      settingsModal?.classList.add('hidden');
    } catch (err) {
      showToast(err.message || t('app.importErrorToast'), 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('clear-history-btn')?.addEventListener('click', () => {
  storage.clearHistory();
  showToast(t('settings.historyClearedToast'), 'info');
  if ((window.location.hash || '#/home').startsWith('#/home')) route();
});

// Router (Lazy-loading de módulos com proteção contra race conditions)
let routeToken = 0;
async function route() {
  const token = ++routeToken;
  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }
  closeSidebar();

  const hash = (window.location.hash || '#/home').replace(/^#\/?/, '');
  const [category, sub] = hash.split('/');
  const activeCat = CATEGORIES.some((c) => c.id === category) ? category : 'home';

  renderSidebar(activeCat);

  const navigateTo = (target) => {
    window.location.hash = `#/${String(target).replace(/^#\/?/, '')}`;
  };

  try {
    if (activeCat === 'home') {
      renderHomeView(mainEl);
    } else if (activeCat === 'favorites') {
      renderFavoritesView(mainEl);
    } else if (!sub) {
      // Level 2 — Dedicated Module Hub (Hero + Visual Tool Cards)
      renderModuleHub(mainEl, activeCat, navigateTo);
    } else {
      // Level 3 — Individual Tool Page (Breadcrumb + Back Button + Standalone Tool + Related Tools)
      const effectiveSub = (activeCat === 'electrical' && sub === 'calculators') ? 'ohm' : sub;
      const stage = renderToolPageShell(mainEl, activeCat, effectiveSub, navigateTo);

      if (activeCat === 'electrical') {
        const m = await loadModule('electrical', () => import('./modules/electrical/ui.js'));
        if (token !== routeToken) return;
        m.renderElectricalModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'science') {
        const m = await loadModule('science', () => import('./modules/science/ui.js'));
        if (token !== routeToken) return;
        m.renderScienceModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'world') {
        const m = await loadModule('world', () => import('./modules/world/ui.js'));
        if (token !== routeToken) return;
        activeCleanup = m.cleanupWorldTimers;
        m.renderWorldModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'colors') {
        const m = await loadModule('colors', () => import('./modules/colors/ui.js'));
        if (token !== routeToken) return;
        m.renderColorsModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'security') {
        const m = await loadModule('security', () => import('./modules/security/ui.js'));
        if (token !== routeToken) return;
        m.renderSecurityModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'digital') {
        const m = await loadModule('digital', () => import('./modules/digital/ui.js'));
        if (token !== routeToken) return;
        m.renderDigitalModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'mobility') {
        const m = await loadModule('mobility', () => import('./modules/mobility/ui.js'));
        if (token !== routeToken) return;
        m.renderMobilityModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'food') {
        const m = await loadModule('food', () => import('./modules/food/ui.js'));
        if (token !== routeToken) return;
        m.renderFoodModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'everyday') {
        const m = await loadModule('everyday', () => import('./modules/everyday/ui.js'));
        if (token !== routeToken) return;
        m.renderEverydayModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'general') {
        const m = await loadModule('general', () => import('./modules/general/ui.js'));
        if (token !== routeToken) return;
        m.renderGeneralModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'converters') {
        const m = await loadModule('converters', () => import('./modules/converters/ui.js'));
        if (token !== routeToken) return;
        m.renderConvertersModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'text') {
        const m = await loadModule('text', () => import('./modules/text/ui.js'));
        if (token !== routeToken) return;
        m.renderTextModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'productivity') {
        const m = await loadModule('productivity', () => import('./modules/productivity/ui.js'));
        if (token !== routeToken) return;
        activeCleanup = m.cleanupProductivityTimers;
        m.renderProductivityModule(stage, effectiveSub, { standalone: true });
      } else if (activeCat === 'image') {
        const m = await loadModule('image', () => import('./modules/image/ui.js'));
        if (token !== routeToken) return;
        m.renderImageModule(stage, effectiveSub, { standalone: true });
      }
    }
  } catch (err) {
    mainEl.innerHTML = `<div class="result-box error"><strong>${escapeHtml(t('app.loadModuleError'))}</strong> ${escapeHtml(err.message)}</div>`;
  }

  mainEl.scrollTop = 0;
  window.scrollTo(0, 0);
  localizeDOM(mainEl);
}

// Observa atualizações dinâmicas (sub-abas, resultados, tabelas) para manter en-US consistente
let domLocScheduled = false;
const domObserver = new MutationObserver(() => {
  if (getLocale() !== 'en-US' || domLocScheduled) return;
  domLocScheduled = true;
  requestAnimationFrame(() => {
    domLocScheduled = false;
    localizeDOM(mainEl);
  });
});
if (mainEl) domObserver.observe(mainEl, { childList: true, subtree: true });

window.addEventListener('hashchange', route);
route();
