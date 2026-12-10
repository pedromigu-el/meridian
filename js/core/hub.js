// MERIDIAN 6.0 — Editorial Bento Module Hubs (Level 2) & Individual Tool Page Shell (Level 3)
import { escapeHtml } from './utils.js';
import { t, getLocale } from './i18n.js';
import { storage } from './storage.js';
import { getHeroIllustration, getToolIllustration } from './illustrations.js';
import { getCategoryById, getToolsByCategory, getToolByRoute } from './registry.js';

const MODULE_ARCHETYPE = {
  electrical: 'technical',
  science: 'technical',
  digital: 'technical',
  converters: 'technical',
  colors: 'visual',
  world: 'visual',
  food: 'visual',
  image: 'visual',
  security: 'utility',
  everyday: 'utility',
  mobility: 'utility',
  general: 'utility',
  text: 'utility',
  productivity: 'utility'
};

const MODULE_BADGES = {
  electrical: ['NBR 5410', 'NR-10', 'SVG Técnico'],
  science: ['Safe Parser', 'DEG / RAD', 'SI'],
  world: ['IANA TZDB', '177 Países', 'IATA / ICAO'],
  colors: ['590 Cores', 'OKLCH', 'WCAG AA/AAA'],
  security: ['CSPRNG', 'Zero Storage', '0–100 Score'],
  digital: ['Myers Diff', 'ISO QR', 'JSON'],
  food: ['TACO / USDA', 'Macros', 'CSV'],
  everyday: ['CSPRNG', 'Canvas', 'Offline'],
  mobility: ['EV / Flex', 'A × B', 'Custo/km'],
  general: ['Alta Precisão', 'Instantâneo'],
  converters: ['SI & IEC', 'Tempo Real'],
  text: ['Instantâneo', 'Web Crypto'],
  productivity: ['Cronômetros', 'Datas Exatas'],
  image: ['Canvas API', 'PDF 1.4', 'Local']
};

function pickText(obj, field) {
  const loc = getLocale();
  if (loc === 'en-US' && obj[`${field}En`]) return obj[`${field}En`];
  if (loc === 'es-ES' && obj[`${field}Es`]) return obj[`${field}Es`];
  return obj[field] || '';
}

function getHubUiLabels() {
  const loc = getLocale();
  if (loc === 'en-US') {
    return {
      explore: 'Explore tools',
      openTool: 'Open tool',
      featuredTag: 'Featured',
      backTo: 'Back to',
      home: 'Home',
      related: 'More in this module',
      toolsCount: (n) => `${n} ${n === 1 ? 'tool' : 'tools'}`,
      favorite: 'Favorite'
    };
  }
  if (loc === 'es-ES') {
    return {
      explore: 'Explorar herramientas',
      openTool: 'Abrir herramienta',
      featuredTag: 'Destacada',
      backTo: 'Volver a',
      home: 'Inicio',
      related: 'Más en este módulo',
      toolsCount: (n) => `${n} ${n === 1 ? 'herramienta' : 'herramientas'}`,
      favorite: 'Favorito'
    };
  }
  return {
    explore: 'Explorar ferramentas',
    openTool: 'Abrir ferramenta',
    featuredTag: 'Destaque',
    backTo: 'Voltar para',
    home: 'Início',
    related: 'Mais neste módulo',
    toolsCount: (n) => `${n} ${n === 1 ? 'ferramenta' : 'ferramentas'}`,
    favorite: 'Favoritar'
  };
}

export function renderModuleHub(container, categoryId, onNavigate) {
  const cat = getCategoryById(categoryId);
  if (!cat) return;

  const tools = getToolsByCategory(categoryId);
  const ui = getHubUiLabels();
  const catName = t(`nav.${categoryId}`) || cat.name;
  const heroTitle = pickText(cat, 'heroTitle') || catName;
  const heroDesc = pickText(cat, 'heroDesc') || '';
  const specs = MODULE_BADGES[categoryId] || ['100% Offline'];

  // Group tools if any tool defines a group
  const hasGroups = tools.some((tl) => Boolean(tl.group));
  const groups = [];
  if (hasGroups) {
    const map = new Map();
    tools.forEach((tl) => {
      const gKey = tl.group || 'other';
      const gLabel = pickText(tl, 'groupLabel') || gKey;
      if (!map.has(gKey)) {
        const entry = { key: gKey, label: gLabel, items: [] };
        map.set(gKey, entry);
        groups.push(entry);
      }
      map.get(gKey).items.push(tl);
    });
  } else {
    groups.push({ key: 'all', label: '', items: tools });
  }

  const archetype = MODULE_ARCHETYPE[categoryId] || 'utility';

  const renderCard = (tl, isFeatured = false) => {
    const isFav = storage.isFavorite(tl.id);
    const title = pickText(tl, 'name');
    const desc = pickText(tl, 'desc');
    const badge = pickText(tl, 'groupLabel') || catName;
    const illus = getToolIllustration(tl.illustration || categoryId);

    if (archetype === 'technical' && !isFeatured) {
      return `
        <article class="hub-tool-card hub-card-tech" data-route="${escapeHtml(tl.route)}" tabindex="0" role="button" aria-label="${escapeHtml(title)}">
          <div class="hub-tech-thumb" aria-hidden="true">${illus}</div>
          <div class="hub-card-body">
            <div class="hub-card-top-meta">
              <span class="hub-card-eyebrow">${escapeHtml(badge)}</span>
              <button type="button" class="hub-fav-inline ${isFav ? 'active' : ''}" data-fav="${escapeHtml(tl.id)}" aria-label="${escapeHtml(ui.favorite)}" title="${escapeHtml(ui.favorite)}">${isFav ? '★' : '☆'}</button>
            </div>
            <h3 class="hub-card-title">${escapeHtml(title)}</h3>
            <p class="hub-card-desc">${escapeHtml(desc)}</p>
          </div>
          <span class="hub-tech-arrow" aria-hidden="true">→</span>
        </article>
      `;
    }

    if (archetype === 'utility') {
      return `
        <article class="hub-tool-card hub-card-utility" data-route="${escapeHtml(tl.route)}" tabindex="0" role="button" aria-label="${escapeHtml(title)}">
          <div class="hub-utility-thumb" aria-hidden="true">${illus}</div>
          <div class="hub-card-body">
            <div class="hub-card-top-meta">
              <span class="hub-card-eyebrow">${escapeHtml(badge)}</span>
              <button type="button" class="hub-fav-inline ${isFav ? 'active' : ''}" data-fav="${escapeHtml(tl.id)}" aria-label="${escapeHtml(ui.favorite)}" title="${escapeHtml(ui.favorite)}">${isFav ? '★' : '☆'}</button>
            </div>
            <h3 class="hub-card-title">${escapeHtml(title)}</h3>
            <p class="hub-card-desc">${escapeHtml(desc)}</p>
            <div class="hub-card-footer">
              <span class="hub-card-cta">${escapeHtml(ui.openTool)} <span class="hub-cta-arrow" aria-hidden="true">→</span></span>
            </div>
          </div>
        </article>
      `;
    }

    return `
      <article class="hub-tool-card ${isFeatured ? 'hub-card-featured' : ''}" data-route="${escapeHtml(tl.route)}" tabindex="0" role="button" aria-label="${escapeHtml(title)}">
        <div class="hub-card-visual">
          <div class="hub-card-illus-wrap">${illus}</div>
          ${isFeatured ? `<span class="hub-featured-pill">${escapeHtml(ui.featuredTag)}</span>` : ''}
        </div>
        <div class="hub-card-body">
          <div class="hub-card-top-meta">
            <span class="hub-card-eyebrow">${escapeHtml(badge)}</span>
            <button type="button" class="hub-fav-inline ${isFav ? 'active' : ''}" data-fav="${escapeHtml(tl.id)}" aria-label="${escapeHtml(ui.favorite)}" title="${escapeHtml(ui.favorite)}">${isFav ? '★' : '☆'}</button>
          </div>
          <h3 class="hub-card-title">${escapeHtml(title)}</h3>
          <p class="hub-card-desc">${escapeHtml(desc)}</p>
          <div class="hub-card-footer">
            <span class="hub-card-cta">${escapeHtml(ui.openTool)} <span class="hub-cta-arrow" aria-hidden="true">→</span></span>
          </div>
        </div>
      </article>
    `;
  };

  container.innerHTML = `
    <div class="module-hub-view ias-archetype-${archetype}" data-module="${escapeHtml(categoryId)}">
      <section class="module-hero">
        <div class="module-hero-copy">
          <div class="module-hero-meta">
            <span class="module-hero-eyebrow">${escapeHtml(catName)}</span>
            <span class="module-hero-count">${escapeHtml(ui.toolsCount(tools.length))}</span>
          </div>
          <h1 class="module-hero-title">${escapeHtml(heroTitle)}</h1>
          <p class="module-hero-desc">${escapeHtml(heroDesc)}</p>
          <div class="module-hero-specs">
            ${specs.map((sp) => `<span class="module-spec-pill">${escapeHtml(sp)}</span>`).join('')}
          </div>
          <div class="module-hero-actions">
            <button type="button" class="btn btn-primary module-hero-cta" id="hub-explore-btn">
              ${escapeHtml(ui.explore)} <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
        <div class="module-hero-visual">
          <div class="module-hero-stage">
            ${getHeroIllustration(categoryId)}
          </div>
        </div>
      </section>

      <div id="hub-catalog" class="hub-catalog">
        ${groups.map((g, gIdx) => `
          <section class="hub-group">
            ${g.label ? `
              <div class="hub-group-head">
                <h2 class="hub-group-title">${escapeHtml(g.label)}</h2>
                <span class="hub-group-count">${g.items.length}</span>
              </div>
            ` : ''}
            <div class="hub-tools-grid ${
              archetype === 'technical'
                ? 'hub-grid-tech'
                : archetype === 'utility'
                  ? 'hub-grid-utility'
                  : (g.items.length === 2 || (gIdx === 0 && (g.items.length === 3 || g.items.length === 5)) ? 'hub-grid-duo' : '')
            }">
              ${g.items.map((tl, i) => renderCard(tl, archetype === 'visual' && gIdx === 0 && i === 0 && g.items.length >= 3)).join('')}
            </div>
          </section>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelector('#hub-explore-btn')?.addEventListener('click', () => {
    container.querySelector('#hub-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelectorAll('.hub-tool-card').forEach((card) => {
    const open = () => onNavigate(card.dataset.route);
    card.addEventListener('click', (e) => {
      if (e.target.closest('.hub-fav-btn, .hub-fav-inline')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  container.querySelectorAll('.hub-fav-btn, .hub-fav-inline').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.fav;
      const nowFav = storage.toggleFavorite(id);
      btn.classList.toggle('active', nowFav);
      btn.textContent = nowFav ? '★' : '☆';
    });
  });
}

export function renderToolPageShell(container, categoryId, toolSlug, onNavigate) {
  const cat = getCategoryById(categoryId);
  const route = `${categoryId}/${toolSlug}`;
  const tool = getToolByRoute(route);
  const ui = getHubUiLabels();
  const catName = t(`nav.${categoryId}`) || (cat ? cat.name : categoryId);
  const toolTitle = tool ? pickText(tool, 'name') : toolSlug;
  const toolDesc = tool ? pickText(tool, 'desc') : '';
  const isFav = tool ? storage.isFavorite(tool.id) : false;

  const siblings = getToolsByCategory(categoryId).filter((tl) => tl.route !== route).slice(0, 6);

  container.innerHTML = `
    <div class="tool-page-view" data-module="${escapeHtml(categoryId)}">
      <nav class="tool-breadcrumb" aria-label="Breadcrumb">
        <a href="#/home" class="crumb-link" data-nav="home">${escapeHtml(ui.home)}</a>
        <span class="crumb-sep" aria-hidden="true">/</span>
        <a href="#/${escapeHtml(categoryId)}" class="crumb-link" data-nav="${escapeHtml(categoryId)}">${escapeHtml(catName)}</a>
        <span class="crumb-sep" aria-hidden="true">/</span>
        <span class="crumb-current">${escapeHtml(toolTitle)}</span>
      </nav>

      <header class="tool-page-header">
        <div class="tool-page-header-left">
          <button type="button" class="btn btn-ghost btn-sm tool-back-btn" id="tool-back-btn">
            ← ${escapeHtml(ui.backTo)} ${escapeHtml(catName)}
          </button>
          <div class="tool-page-identity">
            ${tool ? `<div class="tool-page-emblem" aria-hidden="true">${getToolIllustration(tool.illustration || categoryId)}</div>` : ''}
            <div>
              <h1 class="tool-page-title">${escapeHtml(toolTitle)}</h1>
              ${toolDesc ? `<p class="tool-page-desc">${escapeHtml(toolDesc)}</p>` : ''}
            </div>
          </div>
        </div>
        ${tool ? `
          <div class="tool-page-header-right">
            <button type="button" class="btn btn-secondary btn-sm" id="tool-fav-btn" data-fav="${escapeHtml(tool.id)}">
              ${isFav ? '★' : '☆'} ${escapeHtml(ui.favorite)}
            </button>
          </div>
        ` : ''}
      </header>

      <div id="tool-stage" class="tool-stage"></div>

      ${siblings.length ? `
        <section class="tool-related-section">
          <h2 class="tool-related-title">${escapeHtml(ui.related)}</h2>
          <div class="tool-related-grid">
            ${siblings.map((s) => `
              <a href="#/${escapeHtml(s.route)}" class="tool-related-pill" data-nav="${escapeHtml(s.route)}">
                <span class="tool-related-name">${escapeHtml(pickText(s, 'name'))}</span>
                <span class="tool-related-arrow" aria-hidden="true">→</span>
              </a>
            `).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;

  container.querySelector('#tool-back-btn')?.addEventListener('click', () => onNavigate(categoryId));
  container.querySelectorAll('[data-nav]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      onNavigate(a.dataset.nav);
    });
  });

  const favBtn = container.querySelector('#tool-fav-btn');
  if (favBtn) {
    favBtn.addEventListener('click', () => {
      const nowFav = storage.toggleFavorite(favBtn.dataset.fav);
      favBtn.innerHTML = `${nowFav ? '★' : '☆'} ${escapeHtml(ui.favorite)}`;
    });
  }

  return container.querySelector('#tool-stage');
}
