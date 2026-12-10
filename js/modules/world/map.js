// MERIDIAN World 2.1 — Professional Offline Interactive Map (Natural Earth 1:110m, Public Domain)
import {
  WORLD_REGIONS,
  WORLD_LOCATIONS,
  getRegionDisplayName,
  getCountryDisplayName,
  getCityDisplayName,
  getContinentDisplayName,
  getGeoCountryDisplayName,
  getLocationSearchText
} from '../../data/world-timezones.js';
import {
  WORLD_AIRPORTS,
  getAirportClassification,
  getAirportPopularDisplay,
  getAirportSearchText
} from '../../data/world-airports.js';
import { getZoneSnapshot } from './calc.js';
import { escapeHtml, normalizeText } from '../../core/utils.js';
import { t, getLocale, L } from '../../core/i18n.js';

const MAP_W = 1000;
const MAP_H = 500;
let cachedGeo = null;
let activeMouseUpHandler = null;

export function cleanupMapListeners() {
  if (activeMouseUpHandler && typeof window !== 'undefined') {
    window.removeEventListener('mouseup', activeMouseUpHandler);
    activeMouseUpHandler = null;
  }
}

export function projectLonLat(lon, lat) {
  return [((lon + 180) / 360) * MAP_W, ((90 - lat) / 180) * MAP_H];
}

// Converte anel de coordenadas em subpaths SVG, tratando cruzamento do antimeridiano (|Δlon| > 180)
export function ringToSvgPath(ring) {
  if (!ring || ring.length < 2) return '';
  let d = '';
  let prevLon = null;
  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    const [x, y] = projectLonLat(lon, lat);
    const cmd = i === 0 || (prevLon !== null && Math.abs(lon - prevLon) > 180) ? 'M' : 'L';
    d += `${cmd}${x.toFixed(1)},${y.toFixed(1)}`;
    prevLon = lon;
  }
  return d + 'Z';
}

export function geometryToSvgPath(geometry) {
  if (!geometry) return '';
  if (geometry.type === 'Polygon') {
    return geometry.coordinates.map(ringToSvgPath).join(' ');
  }
  if (geometry.type === 'MultiPolygon') {
    return geometry.coordinates.map((poly) => poly.map(ringToSvgPath).join(' ')).join(' ');
  }
  return '';
}

// Calcula o polígono da zona noturna (terminador solar aproximado) para a data UTC
export function buildNightPolygonPath(date = new Date()) {
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = (date.getTime() - startOfYear) / 86400000;
  const declRad = (-23.44 * Math.PI / 180) * Math.cos((2 * Math.PI / 365) * (dayOfYear + 10));
  const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60;
  const subSolarLon = (12 - utcHours) * 15;

  const pts = [];
  for (let lon = -180; lon <= 180; lon += 4) {
    const haRad = ((lon - subSolarLon) * Math.PI) / 180;
    const latRad = Math.atan(-Math.cos(haRad) / Math.tan(declRad || 0.0001));
    const lat = (latRad * 180) / Math.PI;
    pts.push(projectLonLat(lon, lat));
  }
  const nightPoleY = declRad >= 0 ? MAP_H : 0;
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += `L${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;
  }
  d += `L${MAP_W},${nightPoleY}L0,${nightPoleY}Z`;
  return d;
}

async function loadWorldGeo() {
  if (cachedGeo) return cachedGeo;
  const geoUrl = new URL('../../data/world-geo.json', import.meta.url);
  const res = await fetch(geoUrl);
  if (!res.ok) {
    throw new Error(L(
      'Não foi possível carregar os dados geográficos locais (world-geo.json).',
      'Could not load local geographic data (world-geo.json).',
      'No se pudieron cargar los datos geográficos locales (world-geo.json).'
    ));
  }
  cachedGeo = await res.json();
  return cachedGeo;
}

function findLocationsForCountry(feature) {
  const nPt = normalizeText(feature.name);
  const nEn = normalizeText(feature.nameEn);
  const nIntlPt = normalizeText(getGeoCountryDisplayName(feature, 'pt-BR'));
  return WORLD_LOCATIONS.filter((l) => {
    const lc = normalizeText(l.country);
    const lcEn = normalizeText(getCountryDisplayName(l.country, 'en-US'));
    return lc === nPt || lc === nIntlPt || lcEn === nEn || lc === nEn || nPt.includes(lc) || lc.includes(nPt);
  });
}

export async function mountInteractiveMap(el, { onOpenClockForCountry, registerInterval }) {
  const locale = getLocale();
  el.innerHTML = `
    <div class="panel" style="margin-bottom:14px;">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="map-search">${escapeHtml(t('world.mapSearch'))}</label>
          <input id="map-search" class="form-input" type="search" placeholder="${escapeHtml(L('Ex: Brasil, GRU, SBGR, JFK, Tóquio, Lisboa...', 'e.g., Brazil, GRU, SBGR, JFK, Tokyo, Lisbon...', 'Ej.: Brasil, GRU, SBGR, JFK, Tokio, Lisboa...', locale))}">
        </div>
        <div class="form-group">
          <label class="form-label" for="map-region">${escapeHtml(t('world.filterRegion'))}</label>
          <select id="map-region" class="form-select">
            <option value="all">${escapeHtml(L('Todas as regiões', 'All regions', 'Todas las regiones', locale))}</option>
            ${WORLD_REGIONS.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(getRegionDisplayName(r, locale))}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="map-mode">${escapeHtml(t('world.mapMode'))}</label>
          <select id="map-mode" class="form-select">
            <option value="political">${escapeHtml(t('world.modePolitical'))}</option>
            <option value="timezones">${escapeHtml(t('world.modeTimezones'))}</option>
          </select>
        </div>
      </div>
      <div class="form-actions" style="justify-content:space-between; align-items:center; margin-top:12px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" id="map-zoom-in" class="btn btn-secondary btn-sm" aria-label="${escapeHtml(L('Aproximar mapa', 'Zoom in map', 'Acercar mapa', locale))}">Zoom +</button>
          <button type="button" id="map-zoom-out" class="btn btn-secondary btn-sm" aria-label="${escapeHtml(L('Afastar mapa', 'Zoom out map', 'Alejar mapa', locale))}">Zoom −</button>
          <button type="button" id="map-reset" class="btn btn-secondary btn-sm">${escapeHtml(t('world.worldView'))}</button>
          <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.84rem; margin-left:8px; cursor:pointer;">
            <input type="checkbox" id="map-night-toggle" checked> ${escapeHtml(t('world.dayNight'))}
          </label>
          <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.84rem; margin-left:8px; cursor:pointer;">
            <input type="checkbox" id="map-airports-toggle" checked> ${escapeHtml(t('world.airports'))} (${WORLD_AIRPORTS.length})
          </label>
        </div>
        <span id="map-zoom-badge" class="text-xs mono text-muted">1.0×</span>
      </div>
    </div>

    <div class="world-map-layout">
      <div class="world-map-stage" id="map-stage">
        <div id="map-tooltip" class="map-tooltip hidden"></div>
        <div id="map-loading" class="text-secondary" style="padding:40px; text-align:center;">${escapeHtml(L('Carregando geometrias Natural Earth 1:110m...', 'Loading Natural Earth 1:110m geometries...', 'Cargando geometrías Natural Earth 1:110m...', locale))}</div>
        <svg id="world-svg-map" class="hidden" viewBox="0 0 1000 500" role="img" aria-label="${escapeHtml(L('Mapa-múndi interativo com fronteiras nacionais e capitais', 'Interactive world map with national borders and capitals', 'Mapamundi interactivo con fronteras nacionales y capitales', locale))}"></svg>
      </div>

      <aside id="map-side-panel" class="panel world-map-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:0.9rem; color:var(--accent);">${escapeHtml(t('world.geoInfo'))}</strong>
          <button type="button" id="map-panel-close" class="btn btn-ghost btn-sm" aria-label="${escapeHtml(L('Recolher painel', 'Collapse panel', 'Ocultar panel', locale))}">✕</button>
        </div>
        <div id="map-detail-body" class="text-sm text-secondary">
          ${escapeHtml(t('world.mapHint'))}
        </div>
      </aside>
    </div>

    <div class="text-xs text-muted" style="margin-top:10px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px;">
      <span>${L(
        'Legenda: <span style="color:var(--accent);">●</span> Capitais/Fusos • <span style="color:#38BDF8;">◆</span> Aeroportos (IATA/ICAO) • País selecionado em amarelo.',
        'Legend: <span style="color:var(--accent);">●</span> Capitals/Time Zones • <span style="color:#38BDF8;">◆</span> Airports (IATA/ICAO) • Selected country in yellow.',
        'Leyenda: <span style="color:var(--accent);">●</span> Capitales/Husos • <span style="color:#38BDF8;">◆</span> Aeropuertos (IATA/ICAO) • País seleccionado en amarillo.',
        locale
      )}</span>
      <span id="map-attribution">${escapeHtml(L(
        'Fontes: Natural Earth 1:110m & OurAirports/ICAO (Domínio Público / CC0) — 100% offline.',
        'Sources: Natural Earth 1:110m & OurAirports/ICAO (Public Domain / CC0) — 100% offline.',
        'Fuentes: Natural Earth 1:110m y OurAirports/OACI (Dominio Público / CC0) — 100% sin conexión.',
        locale
      ))}</span>
    </div>
  `;

  const svg = el.querySelector('#world-svg-map');
  const loadingEl = el.querySelector('#map-loading');
  const tooltip = el.querySelector('#map-tooltip');
  const detailBody = el.querySelector('#map-detail-body');
  const sidePanel = el.querySelector('#map-side-panel');
  const zoomBadge = el.querySelector('#map-zoom-badge');
  const searchIn = el.querySelector('#map-search');
  const regSel = el.querySelector('#map-region');
  const modeSel = el.querySelector('#map-mode');
  const nightToggle = el.querySelector('#map-night-toggle');
  const airportsToggle = el.querySelector('#map-airports-toggle');

  let geo;
  try {
    geo = await loadWorldGeo();
  } catch (err) {
    loadingEl.textContent = err.message;
    return;
  }

  // ViewBox pan/zoom state
  let vb = { x: 0, y: 0, w: MAP_W, h: MAP_H };
  let selectedIso = null;
  let selectedLoc = null;
  let selectedAirport = null;
  let isDragging = false;
  let dragStart = null;

  function applyViewBox() {
    vb.w = Math.max(140, Math.min(MAP_W, vb.w));
    vb.h = vb.w / 2;
    vb.x = Math.max(0, Math.min(MAP_W - vb.w, vb.x));
    vb.y = Math.max(0, Math.min(MAP_H - vb.h, vb.y));
    svg.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    const zoom = MAP_W / vb.w;
    zoomBadge.textContent = `${zoom.toFixed(1)}×`;
    updatePinDensity(zoom);
  }

  // Build SVG once (zero full SVG rebuilds during interactions)
  const tzStripes = Array.from({ length: 24 }, (_, i) => {
    const x = (i / 24) * MAP_W;
    return `<rect x="${x.toFixed(1)}" y="0" width="${(MAP_W / 24).toFixed(1)}" height="${MAP_H}" fill="${i % 2 === 0 ? 'rgba(245,203,69,0.04)' : 'transparent'}" stroke="rgba(245,203,69,0.12)" stroke-width="0.5"/>`;
  }).join('');

  const countryPaths = geo.features.map((f, idx) => {
    const d = geometryToSvgPath(f.geometry);
    return `<path class="geo-country" data-idx="${idx}" data-iso="${escapeHtml(f.iso)}" d="${d}"/>`;
  }).join('');

  // Capitais únicas por país + cidades com fusos
  const pinsMarkup = WORLD_LOCATIONS.map((loc, idx) => {
    const [cx, cy] = projectLonLat(loc.lon, loc.lat);
    const isMajor = idx % 2 === 0 || loc.city === loc.capital;
    return `
      <g class="geo-pin" data-loc-idx="${idx}" data-major="${isMajor ? '1' : '0'}" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <circle class="geo-pin-dot" r="3.4"/>
        <text class="geo-pin-label" x="5" y="2.5">${escapeHtml(getCityDisplayName(loc.city, locale))}</text>
      </g>
    `;
  }).join('');

  const airportPinsMarkup = WORLD_AIRPORTS.map((ap, idx) => {
    const [cx, cy] = projectLonLat(ap.lon, ap.lat);
    const isHub = idx % 2 === 0;
    return `
      <g class="geo-airport" data-ap-idx="${idx}" data-hub="${isHub ? '1' : '0'}" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        <polygon class="geo-airport-icon" points="0,-4 4,0 0,4 -4,0"/>
        <text class="geo-airport-label" x="5.5" y="2.5">${escapeHtml(ap.iata)}</text>
      </g>
    `;
  }).join('');

  svg.innerHTML = `
    <rect width="${MAP_W}" height="${MAP_H}" fill="#0F141B"/>
    <g id="layer-tz" class="hidden">${tzStripes}</g>
    <g id="layer-countries">${countryPaths}</g>
    <path id="layer-night" d="${buildNightPolygonPath()}" fill="rgba(5, 10, 20, 0.38)" pointer-events="none"/>
    <g id="layer-pins">${pinsMarkup}</g>
    <g id="layer-airports">${airportPinsMarkup}</g>
  `;

  loadingEl.classList.add('hidden');
  svg.classList.remove('hidden');

  const tzLayer = svg.querySelector('#layer-tz');
  const nightLayer = svg.querySelector('#layer-night');
  const airportsLayer = svg.querySelector('#layer-airports');
  const pinEls = [...svg.querySelectorAll('.geo-pin')];
  const airportEls = [...svg.querySelectorAll('.geo-airport')];
  const countryEls = [...svg.querySelectorAll('.geo-country')];

  function updatePinDensity(zoom) {
    const r = Math.max(1.4, 3.6 / Math.sqrt(zoom));
    const showLabels = zoom >= 2.2;
    pinEls.forEach((g) => {
      const isMajor = g.dataset.major === '1';
      const visibleByZoom = zoom >= 1.6 || isMajor;
      const hiddenByFilter = g.dataset.filteredOut === '1';
      g.style.display = visibleByZoom && !hiddenByFilter ? '' : 'none';
      const dot = g.querySelector('.geo-pin-dot');
      if (dot) dot.setAttribute('r', r.toFixed(2));
      const lbl = g.querySelector('.geo-pin-label');
      if (lbl) lbl.style.display = showLabels ? '' : 'none';
    });

    const apScale = Math.max(0.55, 1.0 / Math.sqrt(zoom));
    const showApLabels = zoom >= 2.0;
    airportEls.forEach((g) => {
      const isHub = g.dataset.hub === '1';
      const visibleByZoom = zoom >= 1.5 || isHub;
      const hiddenByFilter = g.dataset.filteredOut === '1';
      g.style.display = visibleByZoom && !hiddenByFilter ? '' : 'none';
      const poly = g.querySelector('.geo-airport-icon');
      if (poly) poly.setAttribute('transform', `scale(${apScale.toFixed(2)})`);
      const lbl = g.querySelector('.geo-airport-label');
      if (lbl) lbl.style.display = showApLabels ? '' : 'none';
    });
  }

  function renderPanelContent() {
    const locCode = getLocale();
    if (selectedAirport) {
      const s = getZoneSnapshot(selectedAirport.tz, new Date(), undefined, locCode);
      const clsDisp = getAirportClassification(selectedAirport.classification, locCode).toUpperCase();
      const popDisp = getAirportPopularDisplay(selectedAirport, locCode);
      const cityDisp = getCityDisplayName(selectedAirport.city, locCode);
      const countryDisp = getCountryDisplayName(selectedAirport.country, locCode);
      detailBody.innerHTML = `
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          <span class="badge badge-manufacturer">${escapeHtml(L('AEROPORTO', 'AIRPORT', 'AEROPUERTO', locCode))} • ${escapeHtml(clsDisp)}</span>
          <span class="badge badge-reference mono">${escapeHtml(selectedAirport.iata)} / ${escapeHtml(selectedAirport.icao)}</span>
        </div>
        <h3 style="margin:0 0 4px; font-size:1rem;">${escapeHtml(selectedAirport.officialName)}</h3>
        <div class="text-xs text-muted" style="margin-bottom:10px;">${escapeHtml(L('Popular', 'Common name', 'Nombre común', locCode))}: ${escapeHtml(popDisp)} • ${escapeHtml(cityDisp)}, ${escapeHtml(countryDisp)}</div>
        <div class="mono" style="font-size:1.7rem; font-weight:800; color:var(--accent);">${s.timeStr}</div>
        <div class="text-xs text-secondary" style="margin-bottom:10px;">
          ${s.timeZoneName ? `<strong>${escapeHtml(s.timeZoneName)}</strong>${s.abbreviation ? ` (${escapeHtml(s.abbreviation)})` : ''} • ` : ''}
          <span class="mono">${escapeHtml(s.utcLabel)}</span> • ${s.dateStr}
        </div>
        <div class="text-xs text-muted mono">IANA: ${escapeHtml(selectedAirport.tz)}</div>
        <div class="text-xs text-muted mono">Lat: ${selectedAirport.lat.toFixed(4)}° | Lon: ${selectedAirport.lon.toFixed(4)}°</div>
        <div class="text-xs text-muted" style="margin-top:8px;">${escapeHtml(L('Fonte', 'Source', 'Fuente', locCode))}: ${escapeHtml(selectedAirport.source)} (Rev. ${escapeHtml(selectedAirport.reviewedAt)})</div>
      `;
      return;
    }

    if (selectedLoc) {
      const s = getZoneSnapshot(selectedLoc.tz, new Date(), undefined, locCode);
      const regDisp = getRegionDisplayName(selectedLoc.region, locCode);
      const cityDisp = getCityDisplayName(selectedLoc.city, locCode);
      const countryDisp = getCountryDisplayName(selectedLoc.country, locCode);
      const capitalDisp = getCityDisplayName(selectedLoc.capital, locCode);
      detailBody.innerHTML = `
        <div class="badge badge-reference" style="margin-bottom:8px;">${escapeHtml(regDisp)}</div>
        <h3 style="margin:0 0 2px;">${escapeHtml(cityDisp)}</h3>
        <div class="text-xs text-muted" style="margin-bottom:10px;">${escapeHtml(countryDisp)} • ${escapeHtml(L('Capital', 'Capital', 'Capital', locCode))}: ${escapeHtml(capitalDisp)}</div>
        <div class="mono" style="font-size:1.7rem; font-weight:800; color:var(--accent);">${s.timeStr}</div>
        <div class="text-xs text-secondary" style="margin-bottom:8px;">
          ${s.timeZoneName ? `<strong>${escapeHtml(s.timeZoneName)}</strong>${s.abbreviation ? ` (${escapeHtml(s.abbreviation)})` : ''}<br>` : ''}
          <span class="mono">${escapeHtml(s.utcLabel)}</span> • ${s.dateStr}
        </div>
        <div class="text-xs text-muted mono">IANA: ${escapeHtml(selectedLoc.tz)}</div>
        <div class="text-xs text-muted mono">Lat: ${selectedLoc.lat.toFixed(2)}° | Lon: ${selectedLoc.lon.toFixed(2)}°</div>
        <div class="form-actions" style="margin-top:12px;">
          <button type="button" id="map-open-clock" class="btn btn-primary btn-sm btn-block">${escapeHtml(t('world.viewInClock'))}</button>
        </div>
      `;
      detailBody.querySelector('#map-open-clock')?.addEventListener('click', () => {
        onOpenClockForCountry?.(countryDisp);
      });
      return;
    }

    if (selectedIso) {
      const feat = geo.features.find((f) => f.iso === selectedIso);
      if (!feat) return;
      const locs = findLocationsForCountry(feat);
      const now = new Date();
      const countryDisp = getGeoCountryDisplayName(feat, locCode);
      const contDisp = getContinentDisplayName(feat.continent, locCode);
      detailBody.innerHTML = `
        <div class="badge badge-didactic" style="margin-bottom:8px;">${escapeHtml(contDisp)} • ${escapeHtml(feat.iso)}</div>
        <h3 style="margin:0 0 8px;">${escapeHtml(countryDisp)}</h3>
        ${locs.length ? `
          <div style="display:grid; gap:8px;">
            ${locs.map((l) => {
              const s = getZoneSnapshot(l.tz, now, undefined, locCode);
              return `
                <div class="result-metric">
                  <div class="result-metric-label">${escapeHtml(getCityDisplayName(l.city, locCode))} (${escapeHtml(s.utcLabel)})</div>
                  <div class="result-metric-value">${s.timeStr}</div>
                  <div class="text-xs text-muted">${s.dateStr} • ${escapeHtml(l.tz)}</div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="form-actions" style="margin-top:12px;">
            <button type="button" id="map-open-clock" class="btn btn-primary btn-sm btn-block">${escapeHtml(t('world.viewInClock'))}</button>
          </div>
        ` : `<p class="text-xs text-muted">${escapeHtml(L(
          'País representado geograficamente (Natural Earth). Fusos horários detalhados ainda não cadastrados na base local do Relógio Mundial.',
          'Country represented geographically (Natural Earth). Detailed time zones are not yet listed in the local World Clock database.',
          'País representado geográficamente (Natural Earth). Los husos horarios detallados aún no figuran en la base local del Reloj Mundial.',
          locCode
        ))}</p>`}
      `;
      detailBody.querySelector('#map-open-clock')?.addEventListener('click', () => {
        onOpenClockForCountry?.(countryDisp);
      });
    }
  }

  function selectCountry(iso) {
    selectedIso = iso;
    selectedLoc = null;
    selectedAirport = null;
    sidePanel.classList.remove('hidden');
    countryEls.forEach((p) => p.classList.toggle('selected', p.dataset.iso === iso));
    renderPanelContent();
  }

  function selectLocation(loc, centerOnPin = false) {
    selectedLoc = loc;
    selectedIso = null;
    selectedAirport = null;
    sidePanel.classList.remove('hidden');
    countryEls.forEach((p) => p.classList.remove('selected'));
    if (centerOnPin) {
      const [cx, cy] = projectLonLat(loc.lon, loc.lat);
      vb.w = 340;
      vb.h = 170;
      vb.x = cx - vb.w / 2;
      vb.y = cy - vb.h / 2;
      applyViewBox();
    }
    renderPanelContent();
  }

  function selectAirport(ap, centerOnPin = false) {
    selectedAirport = ap;
    selectedLoc = null;
    selectedIso = null;
    sidePanel.classList.remove('hidden');
    countryEls.forEach((p) => p.classList.remove('selected'));
    if (centerOnPin) {
      const [cx, cy] = projectLonLat(ap.lon, ap.lat);
      vb.w = 260;
      vb.h = 130;
      vb.x = cx - vb.w / 2;
      vb.y = cy - vb.h / 2;
      applyViewBox();
    }
    renderPanelContent();
  }

  // Click & Hover via event delegation
  svg.addEventListener('click', (e) => {
    const apEl = e.target.closest('.geo-airport');
    if (apEl) {
      e.stopPropagation();
      selectAirport(WORLD_AIRPORTS[Number(apEl.dataset.apIdx)], false);
      return;
    }
    const pin = e.target.closest('.geo-pin');
    if (pin) {
      e.stopPropagation();
      selectLocation(WORLD_LOCATIONS[Number(pin.dataset.locIdx)], false);
      return;
    }
    const country = e.target.closest('.geo-country');
    if (country) {
      selectCountry(country.dataset.iso);
    }
  });

  svg.addEventListener('mousemove', (e) => {
    if (isDragging && dragStart) {
      const rect = svg.getBoundingClientRect();
      const dx = ((e.clientX - dragStart.x) / rect.width) * vb.w;
      const dy = ((e.clientY - dragStart.y) / rect.height) * vb.h;
      vb.x = dragStart.vbx - dx;
      vb.y = dragStart.vby - dy;
      applyViewBox();
      return;
    }
    const apEl = e.target.closest('.geo-airport');
    const pin = e.target.closest('.geo-pin');
    const country = e.target.closest('.geo-country');
    if (apEl) {
      const ap = WORLD_AIRPORTS[Number(apEl.dataset.apIdx)];
      tooltip.textContent = `✈ ${ap.iata} — ${getAirportPopularDisplay(ap, locale)} (${getCityDisplayName(ap.city, locale)})`;
      tooltip.classList.remove('hidden');
    } else if (pin) {
      const loc = WORLD_LOCATIONS[Number(pin.dataset.locIdx)];
      tooltip.textContent = `${getCityDisplayName(loc.city, locale)} (${getCountryDisplayName(loc.country, locale)})`;
      tooltip.classList.remove('hidden');
    } else if (country) {
      const f = geo.features[Number(country.dataset.idx)];
      tooltip.textContent = getGeoCountryDisplayName(f, locale);
      tooltip.classList.remove('hidden');
    } else {
      tooltip.classList.add('hidden');
    }
    if (!tooltip.classList.contains('hidden')) {
      const stageRect = el.querySelector('#map-stage').getBoundingClientRect();
      tooltip.style.left = `${e.clientX - stageRect.left + 12}px`;
      tooltip.style.top = `${e.clientY - stageRect.top - 28}px`;
    }
  });

  svg.addEventListener('mouseleave', () => {
    isDragging = false;
    tooltip.classList.add('hidden');
  });

  svg.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStart = { x: e.clientX, y: e.clientY, vbx: vb.x, vby: vb.y };
  });
  cleanupMapListeners();
  activeMouseUpHandler = () => { isDragging = false; };
  window.addEventListener('mouseup', activeMouseUpHandler);

  // Scroll Zoom
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 1.2 : 0.82;
    const newW = vb.w * factor;
    const newH = newW / 2;
    vb.x += (vb.w - newW) / 2;
    vb.y += (vb.h - newH) / 2;
    vb.w = newW;
    vb.h = newH;
    applyViewBox();
  }, { passive: false });

  // Controls
  el.querySelector('#map-zoom-in').addEventListener('click', () => {
    const newW = vb.w * 0.72;
    vb.x += (vb.w - newW) / 2;
    vb.y += (vb.h - newW / 2) / 2;
    vb.w = newW;
    applyViewBox();
  });
  el.querySelector('#map-zoom-out').addEventListener('click', () => {
    const newW = vb.w * 1.38;
    vb.x += (vb.w - newW) / 2;
    vb.y += (vb.h - newW / 2) / 2;
    vb.w = newW;
    applyViewBox();
  });
  el.querySelector('#map-reset').addEventListener('click', () => {
    vb = { x: 0, y: 0, w: MAP_W, h: MAP_H };
    applyViewBox();
  });
  el.querySelector('#map-panel-close').addEventListener('click', () => sidePanel.classList.add('hidden'));

  modeSel.addEventListener('change', () => {
    tzLayer.classList.toggle('hidden', modeSel.value !== 'timezones');
  });
  nightToggle.addEventListener('change', () => {
    nightLayer.classList.toggle('hidden', !nightToggle.checked);
  });
  airportsToggle.addEventListener('change', () => {
    airportsLayer.classList.toggle('hidden', !airportsToggle.checked);
  });

  // Search & Region Filter (inclui busca por IATA/ICAO com zoom automático)
  let searchTimer = null;
  function applyFilters() {
    const q = normalizeText(searchIn.value.trim());
    const reg = regSel.value;
    let firstMatchLoc = null;
    let firstMatchAp = null;

    airportEls.forEach((g) => {
      const ap = WORLD_AIRPORTS[Number(g.dataset.apIdx)];
      const matchQ = !q || normalizeText(getAirportSearchText(ap)).includes(q);
      g.dataset.filteredOut = matchQ ? '0' : '1';
      if (q && matchQ && !firstMatchAp) firstMatchAp = ap;
    });

    pinEls.forEach((g) => {
      const loc = WORLD_LOCATIONS[Number(g.dataset.locIdx)];
      const matchReg = reg === 'all' || loc.region === reg;
      const matchQ = !q || normalizeText(getLocationSearchText(loc)).includes(q);
      const ok = matchReg && matchQ;
      g.dataset.filteredOut = ok ? '0' : '1';
      if (ok && !firstMatchLoc) firstMatchLoc = loc;
    });

    updatePinDensity(MAP_W / vb.w);
    if (q && firstMatchAp && (q.length === 3 || q.length === 4 || !firstMatchLoc)) {
      selectAirport(firstMatchAp, true);
    } else if (q && firstMatchLoc) {
      selectLocation(firstMatchLoc, true);
    }
  }

  searchIn.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(applyFilters, 180);
  });
  regSel.addEventListener('change', applyFilters);

  applyViewBox();

  // Atualiza apenas o texto do painel a cada segundo (zero redesenho do SVG!)
  const tickId = setInterval(() => {
    if (selectedAirport || selectedLoc || selectedIso) renderPanelContent();
  }, 1000);
  registerInterval?.(tickId);
}
