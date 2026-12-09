// MERIDIAN World Module UI
import { WORLD_REGIONS, WORLD_LOCATIONS } from '../../data/world-timezones.js';
import { WORLD_AIRPORTS, AIRPORTS_METADATA } from '../../data/world-airports.js';
import {
  buildWorldHierarchy,
  convertTimeBetweenZones,
  convert12To24,
  convert24To12,
  getZoneSnapshot
} from './calc.js';
import { escapeHtml, normalizeText, copyToClipboard } from '../../core/utils.js';
import { t } from '../../core/i18n.js';
import { mountInteractiveMap, cleanupMapListeners } from './map.js';

let worldClockInterval = null;
export function cleanupWorldTimers() {
  if (worldClockInterval) {
    clearInterval(worldClockInterval);
    worldClockInterval = null;
  }
  cleanupMapListeners();
}

const WORLD_FAVS_KEY = 'meridian_v1_world_favs';
function getWorldFavs() {
  try {
    return JSON.parse(localStorage.getItem(WORLD_FAVS_KEY) || '["America/Sao_Paulo","Europe/London","Asia/Tokyo"]');
  } catch {
    return ['America/Sao_Paulo'];
  }
}
function toggleWorldFav(tz) {
  const favs = getWorldFavs();
  const next = favs.includes(tz) ? favs.filter((x) => x !== tz) : [tz, ...favs];
  localStorage.setItem(WORLD_FAVS_KEY, JSON.stringify(next));
  return next;
}

const SUBTABS = [
  { id: 'clock', label: 'Relógio Mundial' },
  { id: 'converter', label: 'Conversor de Fusos' },
  { id: 'map', label: 'Mapa Interativo' },
  { id: 'airports', label: 'Aeroportos (IATA/ICAO)' },
  { id: 'format1224', label: 'Conversor 12h / 24h' }
];

export function renderWorldModule(container, initialSub = 'clock', opts = {}) {
  cleanupWorldTimers();
  let activeSub = SUBTABS.some((t) => t.id === initialSub) ? initialSub : 'clock';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('world.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('world.subtitle'))}</p>
      </div>
    </div>
    <div class="tabs-bar" id="world-tabs">
      ${SUBTABS.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeSub ? 'active' : ''}" data-sub="${tb.id}">${escapeHtml(t(`world.tabs.${tb.id}`))}</button>`).join('')}
    </div>`}
    <div id="world-sub-content"></div>
  `;

  const subEl = container.querySelector('#world-sub-content');
  const tabsEl = container.querySelector('#world-tabs');

  function loadSub(id, searchPreset = '') {
    cleanupWorldTimers();
    activeSub = id;
    tabsEl?.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.sub === id));
    if (id === 'clock') renderWorldClock(subEl, searchPreset);
    else if (id === 'converter') renderTimezoneConverter(subEl);
    else if (id === 'map') {
      mountInteractiveMap(subEl, {
        onOpenClockForCountry: (countryName) => loadSub('clock', countryName),
        registerInterval: (intervalId) => { worldClockInterval = intervalId; }
      });
    }
    else if (id === 'airports') renderAirportsTab(subEl);
    else if (id === 'format1224') renderFormat1224(subEl);
  }

  tabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) loadSub(btn.dataset.sub);
  });

  loadSub(activeSub);
}

function renderWorldClock(el, searchPreset = '') {
  el.innerHTML = `
    <div class="panel" style="margin-bottom:18px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="wc-search">Pesquisar país ou cidade</label>
          <input id="wc-search" class="form-input" type="search" placeholder="Ex: Brasil, Tóquio, Londres, Manaus...">
        </div>
        <div class="form-group">
          <label class="form-label" for="wc-region">Filtrar por região</label>
          <select id="wc-region" class="form-select">
            <option value="all">Todas as 9 regiões</option>
            ${WORLD_REGIONS.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div id="wc-favs-wrap" style="margin-bottom:20px;"></div>
    <div id="wc-tree" style="display:grid; gap:16px;"></div>
    <p class="text-xs text-muted" style="margin-top:14px;">Baseado em identificadores IANA via <code>Intl.DateTimeFormat</code> do navegador (respeita horário de verão vigente automaticamente).</p>
  `;

  const searchIn = el.querySelector('#wc-search');
  if (searchPreset) searchIn.value = searchPreset;
  const regionSel = el.querySelector('#wc-region');
  const favsWrap = el.querySelector('#wc-favs-wrap');
  const treeEl = el.querySelector('#wc-tree');

  function renderAll() {
    const now = new Date();
    const favTzs = getWorldFavs();
    const q = normalizeText(searchIn.value.trim());
    const regFilter = regionSel.value;

    // Favoritos
    const favLocs = favTzs.map((tz) => WORLD_LOCATIONS.find((l) => l.tz === tz)).filter(Boolean);
    if (favLocs.length) {
      favsWrap.innerHTML = `
        <h3 style="margin:0 0 10px;">Locais Favoritos</h3>
        <div class="card-grid">
          ${favLocs.map((loc) => {
            const s = getZoneSnapshot(loc.tz, now);
            const dayTag = s.dayDiff === 1 ? ' (+1 dia)' : s.dayDiff === -1 ? ' (-1 dia)' : '';
            return `
              <div class="panel" style="padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>${escapeHtml(loc.city)}, ${escapeHtml(loc.country)}</strong>
                  <span class="badge badge-reference">${escapeHtml(s.utcLabel)}</span>
                </div>
                <div class="mono" style="font-size:1.6rem; font-weight:700; color:var(--accent); margin:6px 0;">${s.timeStr}</div>
                <div class="text-xs text-secondary">${s.dateStr}${dayTag} • Dif.: ${s.diffHours >= 0 ? '+' : ''}${s.diffHours}h</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      favsWrap.innerHTML = '';
    }

    // Hierarquia
    const hierarchy = buildWorldHierarchy(now);
    const html = hierarchy
      .filter((r) => regFilter === 'all' || r.region === regFilter)
      .map((r) => {
        const filteredCountries = r.countries
          .map((c) => ({
            country: c.country,
            items: c.items.filter((it) => !q || normalizeText(`${it.country} ${it.city} ${it.tz} ${it.utcLabel}`).includes(q))
          }))
          .filter((c) => c.items.length > 0);

        if (!filteredCountries.length) return '';
        return `
          <section class="panel">
            <h3 style="margin:0 0 12px; color:var(--accent);">${escapeHtml(r.region)}</h3>
            <div style="display:grid; gap:10px;">
              ${filteredCountries.map((c) => `
                <details open style="border:1px solid var(--border-subtle); border-radius:var(--radius-sm); padding:10px 12px; background:var(--bg-input);">
                  <summary style="cursor:pointer; font-weight:700;">${escapeHtml(c.country)} <span class="text-xs text-muted">(${c.items.length} fuso${c.items.length > 1 ? 's' : ''})</span></summary>
                  <div style="margin-top:10px; display:grid; gap:8px;">
                    ${c.items.map((it) => {
                      const isFav = favTzs.includes(it.tz);
                      const dayTag = it.dayDiff === 1 ? ' (+1 dia)' : it.dayDiff === -1 ? ' (-1 dia)' : '';
                      return `
                        <div class="history-item">
                          <div>
                            <strong class="mono">${escapeHtml(it.utcLabel)}</strong>${it.abbreviation ? ` <span class="badge badge-reference mono">${escapeHtml(it.abbreviation)}</span>` : ''} — <strong>${escapeHtml(it.city)}</strong>
                            <div class="text-xs text-secondary">${it.timeZoneName ? `${escapeHtml(it.timeZoneName)} • ` : ''}<span class="mono">IANA: ${escapeHtml(it.tz)}</span> • ${it.dateStr}${dayTag} • Dif.: ${it.diffHours >= 0 ? '+' : ''}${it.diffHours}h</div>
                          </div>
                          <div style="display:flex; align-items:center; gap:10px;">
                            <span class="mono" style="font-size:1.15rem; font-weight:700; color:var(--accent);">${it.timeStr}</span>
                            <button type="button" class="btn btn-ghost btn-sm wc-fav-btn" data-tz="${escapeHtml(it.tz)}">${isFav ? '★' : '☆'}</button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </details>
              `).join('')}
            </div>
          </section>
        `;
      })
      .filter(Boolean)
      .join('');

    treeEl.innerHTML = html || '<div class="panel text-secondary">Nenhuma localização encontrada.</div>';
    treeEl.querySelectorAll('.wc-fav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleWorldFav(btn.dataset.tz);
        renderAll();
      });
    });
  }

  searchIn.addEventListener('input', renderAll);
  regionSel.addEventListener('change', renderAll);
  renderAll();
  worldClockInterval = setInterval(renderAll, 1000);
}

function renderTimezoneConverter(el) {
  const todayISO = new Date().toISOString().slice(0, 10);
  const opts = WORLD_LOCATIONS.map((l) => `<option value="${escapeHtml(l.tz)}">${escapeHtml(l.city)} (${escapeHtml(l.country)})</option>`).join('');

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Conversor de Fusos Horários</h2>
      <form id="form-tz-conv">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="tzc-from">Cidade de Origem</label>
            <select id="tzc-from" class="form-select">${opts}</select>
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-date">Data</label>
            <input id="tzc-date" class="form-input" type="date" value="${todayISO}">
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-time">Horário</label>
            <input id="tzc-time" class="form-input" type="time" value="14:00">
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-targets">Cidades de Destino (Ctrl+Clique para múltiplas)</label>
            <select id="tzc-targets" class="form-select" multiple size="5">${opts}</select>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Comparar Horários</button>
        </div>
      </form>
      <div id="res-tz-conv"></div>
    </section>
  `;

  el.querySelector('#tzc-from').value = 'America/Sao_Paulo';
  const targetSel = el.querySelector('#tzc-targets');
  ['America/New_York', 'Europe/London', 'Asia/Tokyo'].forEach((tz) => {
    const opt = [...targetSel.options].find((o) => o.value === tz);
    if (opt) opt.selected = true;
  });

  el.querySelector('#form-tz-conv').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = el.querySelector('#res-tz-conv');
    try {
      const fromTz = el.querySelector('#tzc-from').value;
      const targets = [...targetSel.selectedOptions].map((o) => o.value);
      if (!targets.length) throw new Error('Selecione ao menos uma cidade de destino.');
      const snaps = convertTimeBetweenZones({
        dateISO: el.querySelector('#tzc-date').value,
        timeHM: el.querySelector('#tzc-time').value,
        fromTz,
        toTzs: targets
      });
      const summaryLines = snaps.map((s) => {
        const loc = WORLD_LOCATIONS.find((l) => l.tz === s.timeZone);
        const dayTag = s.dayDiff === 1 ? ' (+1 dia)' : s.dayDiff === -1 ? ' (-1 dia)' : '';
        return `${loc?.city || s.timeZone}: ${s.timeStr.slice(0, 5)} (${s.dateStr}${dayTag}) [${s.utcLabel}]`;
      });

      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Comparação de Horários</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar Texto</button>
          </div>
          <div class="result-grid">
            ${snaps.map((s) => {
              const loc = WORLD_LOCATIONS.find((l) => l.tz === s.timeZone);
              const dayTag = s.dayDiff === 1 ? '+1 dia' : s.dayDiff === -1 ? '-1 dia' : 'Mesmo dia';
              return `
                <div class="result-metric">
                  <div class="result-metric-label">${escapeHtml(loc?.city || s.timeZone)} (${escapeHtml(loc?.country || '')})</div>
                  <div class="result-metric-value">${s.timeStr.slice(0, 5)}</div>
                  <div class="text-xs text-muted">${s.dateStr} • ${dayTag} • ${s.utcLabel}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(summaryLines.join('\n')));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });
}

function renderFormat1224(el) {
  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <section class="panel">
        <h2 style="margin-top:0;">Converter 12h (AM/PM) → 24h</h2>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="f12-h">Hora (1–12)</label>
            <input id="f12-h" class="form-input" type="number" min="1" max="12" value="12">
          </div>
          <div class="form-group">
            <label class="form-label" for="f12-m">Minutos (0–59)</label>
            <input id="f12-m" class="form-input" type="number" min="0" max="59" value="0">
          </div>
          <div class="form-group">
            <label class="form-label" for="f12-p">Período</label>
            <select id="f12-p" class="form-select">
              <option value="AM">AM (Manhã / Meia-noite)</option>
              <option value="PM">PM (Tarde / Meio-dia)</option>
            </select>
          </div>
        </div>
        <div id="res-12to24"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Converter 24h → 12h (AM/PM)</h2>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="f24-h">Hora (0–23)</label>
            <input id="f24-h" class="form-input" type="number" min="0" max="23" value="18">
          </div>
          <div class="form-group">
            <label class="form-label" for="f24-m">Minutos (0–59)</label>
            <input id="f24-m" class="form-input" type="number" min="0" max="59" value="30">
          </div>
        </div>
        <div id="res-24to12"></div>
      </section>
    </div>
  `;

  function update12() {
    const out = el.querySelector('#res-12to24');
    try {
      const val = convert12To24(el.querySelector('#f12-h').value, el.querySelector('#f12-m').value, el.querySelector('#f12-p').value);
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Formato 24h</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${val}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(val));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function update24() {
    const out = el.querySelector('#res-24to12');
    try {
      const val = convert24To12(el.querySelector('#f24-h').value, el.querySelector('#f24-m').value);
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Formato 12h</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${val}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(val));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  ['#f12-h', '#f12-m', '#f12-p'].forEach((s) => el.querySelector(s).addEventListener('input', update12));
  ['#f24-h', '#f24-m'].forEach((s) => el.querySelector(s).addEventListener('input', update24));
  update12();
  update24();
}

function renderAirportsTab(el) {
  const countries = [...new Set(WORLD_AIRPORTS.map((a) => a.country))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const apOpts = WORLD_AIRPORTS.map((a) => `<option value="${a.iata}">${a.iata} — ${escapeHtml(a.popularName)} (${escapeHtml(a.city)}, ${escapeHtml(a.country)})</option>`).join('');

  el.innerHTML = `
    <section class="panel" style="margin-bottom:16px;">
      <h2 style="margin-top:0;">Comparar Horário entre Aeroportos</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="ap-cmp-a">Aeroporto A</label>
          <select id="ap-cmp-a" class="form-select">${apOpts}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="ap-cmp-b">Aeroporto B</label>
          <select id="ap-cmp-b" class="form-select">${apOpts}</select>
        </div>
      </div>
      <div id="ap-cmp-res" style="margin-top:12px;"></div>
    </section>

    <section class="panel">
      <h2 style="margin-top:0;">Base Internacional de Aeroportos (${WORLD_AIRPORTS.length} registros)</h2>
      <p class="text-xs text-muted" style="margin-top:0;">${escapeHtml(AIRPORTS_METADATA.policy)} Fonte: ${escapeHtml(AIRPORTS_METADATA.source)} (${escapeHtml(AIRPORTS_METADATA.license)}).</p>
      <div class="form-grid" style="margin-bottom:14px;">
        <div class="form-group">
          <label class="form-label" for="ap-search">Pesquisar por IATA, ICAO, cidade, país ou nome</label>
          <input id="ap-search" class="form-input" type="search" placeholder="Ex: GRU, SBGR, JFK, Tóquio, Brasil...">
        </div>
        <div class="form-group">
          <label class="form-label" for="ap-country">Filtrar por país</label>
          <select id="ap-country" class="form-select">
            <option value="all">Todos os países (${countries.length})</option>
            ${countries.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div id="ap-list" class="card-grid"></div>
    </section>
  `;

  const selA = el.querySelector('#ap-cmp-a');
  const selB = el.querySelector('#ap-cmp-b');
  selA.value = 'GRU';
  selB.value = 'HND';
  const cmpRes = el.querySelector('#ap-cmp-res');
  const searchIn = el.querySelector('#ap-search');
  const countrySel = el.querySelector('#ap-country');
  const listEl = el.querySelector('#ap-list');

  function updateCompare() {
    const a = WORLD_AIRPORTS.find((x) => x.iata === selA.value);
    const b = WORLD_AIRPORTS.find((x) => x.iata === selB.value);
    if (!a || !b) return;
    const now = new Date();
    const sA = getZoneSnapshot(a.tz, now, a.tz);
    const sB = getZoneSnapshot(b.tz, now, a.tz);
    const diff = sB.diffHours;
    cmpRes.innerHTML = `
      <div class="result-grid" style="margin-top:0;">
        <div class="result-metric">
          <div class="result-metric-label">${a.iata} (${escapeHtml(a.city)}) — ${escapeHtml(sA.timeZoneName || a.tz)}</div>
          <div class="result-metric-value">${sA.timeStr} <span class="text-xs text-muted">${sA.utcLabel}</span></div>
        </div>
        <div class="result-metric">
          <div class="result-metric-label">${b.iata} (${escapeHtml(b.city)}) — ${escapeHtml(sB.timeZoneName || b.tz)}</div>
          <div class="result-metric-value">${sB.timeStr} <span class="text-xs text-muted">${sB.utcLabel} (${diff >= 0 ? '+' : ''}${diff}h)</span></div>
        </div>
      </div>
    `;
  }

  function paintList() {
    const q = normalizeText(searchIn.value.trim());
    const cFilter = countrySel.value;
    const now = new Date();
    const items = WORLD_AIRPORTS.filter((a) => {
      if (cFilter !== 'all' && a.country !== cFilter) return false;
      if (!q) return true;
      return normalizeText(`${a.iata} ${a.icao} ${a.officialName} ${a.popularName} ${a.city} ${a.country}`).includes(q);
    });

    listEl.innerHTML = items.map((a) => {
      const s = getZoneSnapshot(a.tz, now);
      return `
        <div class="panel" style="padding:14px; background:var(--bg-input);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong class="mono" style="color:var(--accent);">${a.iata} / ${a.icao}</strong>
            <span class="badge badge-manufacturer">${escapeHtml(a.classification)}</span>
          </div>
          <div style="font-weight:600; margin-top:4px; font-size:0.9rem;">${escapeHtml(a.officialName)}</div>
          <div class="text-xs text-secondary">${escapeHtml(a.city)}, ${escapeHtml(a.country)}</div>
          <div class="mono" style="font-size:1.25rem; font-weight:700; margin:6px 0;">${s.timeStr} <span class="text-xs text-muted">${s.utcLabel}</span></div>
          <div class="text-xs text-muted">${s.timeZoneName ? `${escapeHtml(s.timeZoneName)}${s.abbreviation ? ` (${s.abbreviation})` : ''} • ` : ''}IANA: ${escapeHtml(a.tz)}</div>
        </div>
      `;
    }).join('') || '<div class="text-secondary">Nenhum aeroporto encontrado.</div>';
  }

  selA.addEventListener('change', updateCompare);
  selB.addEventListener('change', updateCompare);
  searchIn.addEventListener('input', paintList);
  countrySel.addEventListener('change', paintList);
  updateCompare();
  paintList();
  worldClockInterval = setInterval(() => { updateCompare(); paintList(); }, 1000);
}
