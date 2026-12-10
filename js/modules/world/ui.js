// MERIDIAN World Module UI
import {
  WORLD_REGIONS,
  WORLD_LOCATIONS,
  getRegionDisplayName,
  getCountryDisplayName,
  getCityDisplayName,
  getLocationSearchText
} from '../../data/world-timezones.js';
import {
  WORLD_AIRPORTS,
  getAirportsMetadata,
  getAirportClassification,
  getAirportPopularDisplay,
  getAirportSearchText
} from '../../data/world-airports.js';
import {
  buildWorldHierarchy,
  convertTimeBetweenZones,
  convert12To24,
  convert24To12,
  getZoneSnapshot
} from './calc.js';
import { escapeHtml, normalizeText, copyToClipboard } from '../../core/utils.js';
import { t, getLocale, L } from '../../core/i18n.js';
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

// Remove apenas os segundos mantendo AM/PM em en-US
function formatShortTime(timeStr) {
  return String(timeStr || '').replace(/:\d{2}(\s*[AP]M)?$/i, '$1');
}

const SUBTABS = [
  { id: 'clock' },
  { id: 'converter' },
  { id: 'map' },
  { id: 'airports' },
  { id: 'format1224' }
];

export function renderWorldModule(container, initialSub = 'clock', opts = {}) {
  cleanupWorldTimers();
  let activeSub = SUBTABS.some((tb) => tb.id === initialSub) ? initialSub : 'clock';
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
  const locale = getLocale();
  el.innerHTML = `
    <div class="panel" style="margin-bottom:18px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="wc-search">${escapeHtml(t('world.searchCountryCity'))}</label>
          <input id="wc-search" class="form-input" type="search" placeholder="${escapeHtml(L('Ex: Brasil, Tóquio, Londres, Manaus...', 'e.g., Brazil, Tokyo, London, Manaus...', 'Ej.: Brasil, Tokio, Londres, Manaos...', locale))}">
        </div>
        <div class="form-group">
          <label class="form-label" for="wc-region">${escapeHtml(t('world.filterRegion'))}</label>
          <select id="wc-region" class="form-select">
            <option value="all">${escapeHtml(t('world.allRegions'))}</option>
            ${WORLD_REGIONS.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(getRegionDisplayName(r, locale))}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div id="wc-favs-wrap" style="margin-bottom:20px;"></div>
    <div id="wc-tree" style="display:grid; gap:16px;"></div>
    <p class="text-xs text-muted" style="margin-top:14px;">${L(
      'Baseado em identificadores IANA via <code>Intl.DateTimeFormat</code> do navegador (respeita horário de verão vigente automaticamente).',
      'Powered by IANA identifiers via browser <code>Intl.DateTimeFormat</code> (automatically adjusts for active daylight saving time).',
      'Basado en identificadores IANA mediante <code>Intl.DateTimeFormat</code> del navegador (ajusta automáticamente el horario de verano vigente).',
      locale
    )}</p>
  `;

  const searchIn = el.querySelector('#wc-search');
  if (searchPreset) searchIn.value = searchPreset;
  const regionSel = el.querySelector('#wc-region');
  const favsWrap = el.querySelector('#wc-favs-wrap');
  const treeEl = el.querySelector('#wc-tree');

  function renderAll() {
    const now = new Date();
    const curLoc = getLocale();
    const favTzs = getWorldFavs();
    const q = normalizeText(searchIn.value.trim());
    const regFilter = regionSel.value;

    // Favoritos
    const favLocs = favTzs.map((tz) => WORLD_LOCATIONS.find((l) => l.tz === tz)).filter(Boolean);
    if (favLocs.length) {
      favsWrap.innerHTML = `
        <h3 style="margin:0 0 10px;">${escapeHtml(t('world.favoriteLocations'))}</h3>
        <div class="card-grid">
          ${favLocs.map((loc) => {
            const s = getZoneSnapshot(loc.tz, now, undefined, curLoc);
            const dayTag = s.dayDiff === 1 ? ` (${t('world.nextDay')})` : s.dayDiff === -1 ? ` (${t('world.prevDay')})` : '';
            return `
              <div class="panel" style="padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>${escapeHtml(getCityDisplayName(loc.city, curLoc))}, ${escapeHtml(getCountryDisplayName(loc.country, curLoc))}</strong>
                  <span class="badge badge-reference">${escapeHtml(s.utcLabel)}</span>
                </div>
                <div class="mono" style="font-size:1.6rem; font-weight:700; color:var(--accent); margin:6px 0;">${s.timeStr}</div>
                <div class="text-xs text-secondary">${s.dateStr}${escapeHtml(dayTag)} • ${escapeHtml(t('world.diff'))}: ${s.diffHours >= 0 ? '+' : ''}${s.diffHours}h</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      favsWrap.innerHTML = '';
    }

    // Hierarquia
    const hierarchy = buildWorldHierarchy(now, undefined, curLoc);
    const favAria = L('Alternar favorito', 'Toggle favorite', 'Alternar favorito', curLoc);
    const html = hierarchy
      .filter((r) => regFilter === 'all' || r.region === regFilter)
      .map((r) => {
        const filteredCountries = r.countries
          .map((c) => ({
            country: c.country,
            countryDisplay: c.countryDisplay,
            items: c.items.filter((it) => !q || normalizeText(`${getLocationSearchText(it)} ${it.utcLabel}`).includes(q))
          }))
          .filter((c) => c.items.length > 0);

        if (!filteredCountries.length) return '';
        return `
          <section class="panel">
            <h3 style="margin:0 0 12px; color:var(--accent);">${escapeHtml(r.regionDisplay)}</h3>
            <div style="display:grid; gap:10px;">
              ${filteredCountries.map((c) => {
                const tzUnit = c.items.length > 1
                  ? L('fusos', 'time zones', 'husos', curLoc)
                  : L('fuso', 'time zone', 'huso', curLoc);
                return `
                <details open style="border:1px solid var(--border-subtle); border-radius:var(--radius-sm); padding:10px 12px; background:var(--bg-input);">
                  <summary style="cursor:pointer; font-weight:700;">${escapeHtml(c.countryDisplay)} <span class="text-xs text-muted">(${c.items.length} ${escapeHtml(tzUnit)})</span></summary>
                  <div style="margin-top:10px; display:grid; gap:8px;">
                    ${c.items.map((it) => {
                      const isFav = favTzs.includes(it.tz);
                      const dayTag = it.dayDiff === 1 ? ` (${t('world.nextDay')})` : it.dayDiff === -1 ? ` (${t('world.prevDay')})` : '';
                      return `
                        <div class="history-item">
                          <div>
                            <strong class="mono">${escapeHtml(it.utcLabel)}</strong>${it.abbreviation ? ` <span class="badge badge-reference mono">${escapeHtml(it.abbreviation)}</span>` : ''} — <strong>${escapeHtml(it.cityDisplay)}</strong>
                            <div class="text-xs text-secondary">${it.timeZoneName ? `${escapeHtml(it.timeZoneName)} • ` : ''}<span class="mono">IANA: ${escapeHtml(it.tz)}</span> • ${it.dateStr}${escapeHtml(dayTag)} • ${escapeHtml(t('world.diff'))}: ${it.diffHours >= 0 ? '+' : ''}${it.diffHours}h</div>
                          </div>
                          <div style="display:flex; align-items:center; gap:10px;">
                            <span class="mono" style="font-size:1.15rem; font-weight:700; color:var(--accent);">${it.timeStr}</span>
                            <button type="button" class="btn btn-ghost btn-sm wc-fav-btn" data-tz="${escapeHtml(it.tz)}" aria-label="${escapeHtml(favAria)}">${isFav ? '★' : '☆'}</button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </details>
              `;
              }).join('')}
            </div>
          </section>
        `;
      })
      .filter(Boolean)
      .join('');

    treeEl.innerHTML = html || `<div class="panel text-secondary">${escapeHtml(L('Nenhuma localização encontrada.', 'No locations found.', 'No se encontraron ubicaciones.', curLoc))}</div>`;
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
  const locale = getLocale();
  const todayISO = new Date().toISOString().slice(0, 10);
  const opts = WORLD_LOCATIONS.map((l) =>
    `<option value="${escapeHtml(l.tz)}">${escapeHtml(getCityDisplayName(l.city, locale))} (${escapeHtml(getCountryDisplayName(l.country, locale))})</option>`
  ).join('');

  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Conversor de Fusos Horários', 'Time Zone Converter', 'Conversor de Husos Horarios', locale))}</h2>
      <form id="form-tz-conv">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="tzc-from">${escapeHtml(L('Cidade de Origem', 'Origin City', 'Ciudad de Origen', locale))}</label>
            <select id="tzc-from" class="form-select">${opts}</select>
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-date">${escapeHtml(L('Data', 'Date', 'Fecha', locale))}</label>
            <input id="tzc-date" class="form-input" type="date" value="${todayISO}">
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-time">${escapeHtml(L('Horário', 'Time', 'Hora', locale))}</label>
            <input id="tzc-time" class="form-input" type="time" value="14:00">
          </div>
          <div class="form-group">
            <label class="form-label" for="tzc-targets">${escapeHtml(L('Cidades de Destino (Ctrl+Clique para múltiplas)', 'Target Cities (Ctrl+Click for multiple)', 'Ciudades de Destino (Ctrl+Clic para varias)', locale))}</label>
            <select id="tzc-targets" class="form-select" multiple size="5">${opts}</select>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">${escapeHtml(L('Comparar Horários', 'Compare Times', 'Comparar Horarios', locale))}</button>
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
    const curLoc = getLocale();
    try {
      const fromTz = el.querySelector('#tzc-from').value;
      const targets = [...targetSel.selectedOptions].map((o) => o.value);
      if (!targets.length) {
        throw new Error(L(
          'Selecione ao menos uma cidade de destino.',
          'Select at least one target city.',
          'Selecciona al menos una ciudad de destino.',
          curLoc
        ));
      }
      const snaps = convertTimeBetweenZones({
        dateISO: el.querySelector('#tzc-date').value,
        timeHM: el.querySelector('#tzc-time').value,
        fromTz,
        toTzs: targets
      });
      const summaryLines = snaps.map((s) => {
        const loc = WORLD_LOCATIONS.find((l) => l.tz === s.timeZone);
        const cityDisp = loc ? getCityDisplayName(loc.city, curLoc) : s.timeZone;
        const dayTag = s.dayDiff === 1 ? ` (${t('world.nextDay')})` : s.dayDiff === -1 ? ` (${t('world.prevDay')})` : '';
        return `${cityDisp}: ${formatShortTime(s.timeStr)} (${s.dateStr}${dayTag}) [${s.utcLabel}]`;
      });

      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(L('Comparação de Horários', 'Time Comparison', 'Comparación de Horarios', curLoc))}</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(L('Copiar Texto', 'Copy Text', 'Copiar Texto', curLoc))}</button>
          </div>
          <div class="result-grid">
            ${snaps.map((s) => {
              const loc = WORLD_LOCATIONS.find((l) => l.tz === s.timeZone);
              const cityDisp = loc ? getCityDisplayName(loc.city, curLoc) : s.timeZone;
              const countryDisp = loc ? getCountryDisplayName(loc.country, curLoc) : '';
              const dayTag = s.dayDiff === 1 ? t('world.nextDay') : s.dayDiff === -1 ? t('world.prevDay') : t('world.sameDay');
              return `
                <div class="result-metric">
                  <div class="result-metric-label">${escapeHtml(cityDisp)} (${escapeHtml(countryDisp)})</div>
                  <div class="result-metric-value">${escapeHtml(formatShortTime(s.timeStr))}</div>
                  <div class="text-xs text-muted">${s.dateStr} • ${escapeHtml(dayTag)} • ${s.utcLabel}</div>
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
  const locale = getLocale();
  el.innerHTML = `
    <div style="display:grid; gap:20px;">
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Converter 12h (AM/PM) → 24h', 'Convert 12h (AM/PM) → 24h', 'Convertir 12h (AM/PM) → 24h', locale))}</h2>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="f12-h">${escapeHtml(L('Hora (1–12)', 'Hour (1–12)', 'Hora (1–12)', locale))}</label>
            <input id="f12-h" class="form-input" type="number" min="1" max="12" value="12">
          </div>
          <div class="form-group">
            <label class="form-label" for="f12-m">${escapeHtml(L('Minutos (0–59)', 'Minutes (0–59)', 'Minutos (0–59)', locale))}</label>
            <input id="f12-m" class="form-input" type="number" min="0" max="59" value="0">
          </div>
          <div class="form-group">
            <label class="form-label" for="f12-p">${escapeHtml(L('Período', 'Period', 'Periodo', locale))}</label>
            <select id="f12-p" class="form-select">
              <option value="AM">${escapeHtml(L('AM (Manhã / Meia-noite)', 'AM (Morning / Midnight)', 'AM (Mañana / Medianoche)', locale))}</option>
              <option value="PM">${escapeHtml(L('PM (Tarde / Meio-dia)', 'PM (Afternoon / Noon)', 'PM (Tarde / Mediodía)', locale))}</option>
            </select>
          </div>
        </div>
        <div id="res-12to24"></div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Converter 24h → 12h (AM/PM)', 'Convert 24h → 12h (AM/PM)', 'Convertir 24h → 12h (AM/PM)', locale))}</h2>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="f24-h">${escapeHtml(L('Hora (0–23)', 'Hour (0–23)', 'Hora (0–23)', locale))}</label>
            <input id="f24-h" class="form-input" type="number" min="0" max="23" value="18">
          </div>
          <div class="form-group">
            <label class="form-label" for="f24-m">${escapeHtml(L('Minutos (0–59)', 'Minutes (0–59)', 'Minutos (0–59)', locale))}</label>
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
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">${escapeHtml(L('Formato 24h', '24h Format', 'Formato 24h', locale))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(t('common.copy'))}</button></div><div class="result-value">${val}</div></div>`;
      out.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(val));
    } catch (err) {
      out.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function update24() {
    const out = el.querySelector('#res-24to12');
    try {
      const val = convert24To12(el.querySelector('#f24-h').value, el.querySelector('#f24-m').value);
      out.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">${escapeHtml(L('Formato 12h', '12h Format', 'Formato 12h', locale))}</span><button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(t('common.copy'))}</button></div><div class="result-value">${val}</div></div>`;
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
  const locale = getLocale();
  const meta = getAirportsMetadata(locale);
  const countries = [...new Set(WORLD_AIRPORTS.map((a) => a.country))].sort((a, b) =>
    getCountryDisplayName(a, locale).localeCompare(getCountryDisplayName(b, locale), locale)
  );
  const apOpts = WORLD_AIRPORTS.map((a) =>
    `<option value="${a.iata}">${a.iata} — ${escapeHtml(getAirportPopularDisplay(a, locale))} (${escapeHtml(getCityDisplayName(a.city, locale))}, ${escapeHtml(getCountryDisplayName(a.country, locale))})</option>`
  ).join('');

  el.innerHTML = `
    <section class="panel" style="margin-bottom:16px;">
      <h2 style="margin-top:0;">${escapeHtml(t('world.compareAirports'))}</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="ap-cmp-a">${escapeHtml(L('Aeroporto A', 'Airport A', 'Aeropuerto A', locale))}</label>
          <select id="ap-cmp-a" class="form-select">${apOpts}</select>
        </div>
        <div class="form-group">
          <label class="form-label" for="ap-cmp-b">${escapeHtml(L('Aeroporto B', 'Airport B', 'Aeropuerto B', locale))}</label>
          <select id="ap-cmp-b" class="form-select">${apOpts}</select>
        </div>
      </div>
      <div id="ap-cmp-res" style="margin-top:12px;"></div>
    </section>

    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(t('world.airportBase'))} (${WORLD_AIRPORTS.length} ${escapeHtml(L('registros', 'entries', 'registros', locale))})</h2>
      <p class="text-xs text-muted" style="margin-top:0;">${escapeHtml(meta.policy)} ${escapeHtml(L('Fonte', 'Source', 'Fuente', locale))}: ${escapeHtml(meta.source)} (${escapeHtml(meta.license)}).</p>
      <div class="form-grid" style="margin-bottom:14px;">
        <div class="form-group">
          <label class="form-label" for="ap-search">${escapeHtml(L('Pesquisar por IATA, ICAO, cidade, país ou nome', 'Search by IATA, ICAO, city, country, or name', 'Buscar por IATA, OACI/ICAO, ciudad, país o nombre', locale))}</label>
          <input id="ap-search" class="form-input" type="search" placeholder="${escapeHtml(L('Ex: GRU, SBGR, JFK, Tóquio, Brasil...', 'e.g., GRU, SBGR, JFK, Tokyo, Brazil...', 'Ej.: GRU, SBGR, JFK, Tokio, Brasil...', locale))}">
        </div>
        <div class="form-group">
          <label class="form-label" for="ap-country">${escapeHtml(L('Filtrar por país', 'Filter by country', 'Filtrar por país', locale))}</label>
          <select id="ap-country" class="form-select">
            <option value="all">${escapeHtml(L('Todos os países', 'All countries', 'Todos los países', locale))} (${countries.length})</option>
            ${countries.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(getCountryDisplayName(c, locale))}</option>`).join('')}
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
    const curLoc = getLocale();
    const a = WORLD_AIRPORTS.find((x) => x.iata === selA.value);
    const b = WORLD_AIRPORTS.find((x) => x.iata === selB.value);
    if (!a || !b) return;
    const now = new Date();
    const sA = getZoneSnapshot(a.tz, now, a.tz, curLoc);
    const sB = getZoneSnapshot(b.tz, now, a.tz, curLoc);
    const diff = sB.diffHours;
    cmpRes.innerHTML = `
      <div class="result-grid" style="margin-top:0;">
        <div class="result-metric">
          <div class="result-metric-label">${a.iata} (${escapeHtml(getCityDisplayName(a.city, curLoc))}) — ${escapeHtml(sA.timeZoneName || a.tz)}</div>
          <div class="result-metric-value">${sA.timeStr} <span class="text-xs text-muted">${sA.utcLabel}</span></div>
        </div>
        <div class="result-metric">
          <div class="result-metric-label">${b.iata} (${escapeHtml(getCityDisplayName(b.city, curLoc))}) — ${escapeHtml(sB.timeZoneName || b.tz)}</div>
          <div class="result-metric-value">${sB.timeStr} <span class="text-xs text-muted">${sB.utcLabel} (${diff >= 0 ? '+' : ''}${diff}h)</span></div>
        </div>
      </div>
    `;
  }

  function paintList() {
    const curLoc = getLocale();
    const q = normalizeText(searchIn.value.trim());
    const cFilter = countrySel.value;
    const now = new Date();
    const items = WORLD_AIRPORTS.filter((a) => {
      if (cFilter !== 'all' && a.country !== cFilter) return false;
      if (!q) return true;
      return normalizeText(getAirportSearchText(a)).includes(q);
    });

    listEl.innerHTML = items.map((a) => {
      const s = getZoneSnapshot(a.tz, now, undefined, curLoc);
      return `
        <div class="panel" style="padding:14px; background:var(--bg-input);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong class="mono" style="color:var(--accent);">${a.iata} / ${a.icao}</strong>
            <span class="badge badge-manufacturer">${escapeHtml(getAirportClassification(a.classification, curLoc))}</span>
          </div>
          <div style="font-weight:600; margin-top:4px; font-size:0.9rem;">${escapeHtml(a.officialName)}</div>
          <div class="text-xs text-secondary">${escapeHtml(getCityDisplayName(a.city, curLoc))}, ${escapeHtml(getCountryDisplayName(a.country, curLoc))}</div>
          <div class="mono" style="font-size:1.25rem; font-weight:700; margin:6px 0;">${s.timeStr} <span class="text-xs text-muted">${s.utcLabel}</span></div>
          <div class="text-xs text-muted">${s.timeZoneName ? `${escapeHtml(s.timeZoneName)}${s.abbreviation ? ` (${s.abbreviation})` : ''} • ` : ''}IANA: ${escapeHtml(a.tz)}</div>
        </div>
      `;
    }).join('') || `<div class="text-secondary">${escapeHtml(L('Nenhum aeroporto encontrado.', 'No airports found.', 'No se encontraron aeropuertos.', curLoc))}</div>`;
  }

  selA.addEventListener('change', updateCompare);
  selB.addEventListener('change', updateCompare);
  searchIn.addEventListener('input', paintList);
  countrySel.addEventListener('change', paintList);
  updateCompare();
  paintList();
  worldClockInterval = setInterval(() => { updateCompare(); paintList(); }, 1000);
}
