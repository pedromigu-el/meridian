// MERIDIAN Unit Converters UI
import { CONVERTER_GROUPS, convertUnit } from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard } from '../../core/utils.js';
import { t } from '../../core/i18n.js';

const ALL_CONVERTERS = [
  { key: 'length', name: 'Comprimento', units: CONVERTER_GROUPS.length.units, defFrom: 'm', defTo: 'cm' },
  { key: 'mass', name: 'Massa', units: CONVERTER_GROUPS.mass.units, defFrom: 'kg', defTo: 'lb' },
  { key: 'area', name: 'Área', units: CONVERTER_GROUPS.area.units, defFrom: 'm2', defTo: 'ft2' },
  { key: 'volume', name: 'Volume', units: CONVERTER_GROUPS.volume.units, defFrom: 'L', defTo: 'mL' },
  {
    key: 'temperature',
    name: 'Temperatura',
    units: {
      C: { label: 'Celsius (°C)' },
      F: { label: 'Fahrenheit (°F)' },
      K: { label: 'Kelvin (K)' }
    },
    defFrom: 'C',
    defTo: 'F'
  },
  { key: 'storage', name: 'Armazenamento Digital (Decimal SI e Binário IEC)', units: CONVERTER_GROUPS.storage.units, defFrom: 'GB', defTo: 'GiB' },
  { key: 'time', name: 'Tempo', units: CONVERTER_GROUPS.time.units, defFrom: 'h', defTo: 'min' },
  { key: 'speed', name: 'Velocidade', units: CONVERTER_GROUPS.speed.units, defFrom: 'kmh', defTo: 'ms' }
];

export function renderConvertersModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
  const list = standalone && initialSub
    ? ALL_CONVERTERS.filter((c) => c.key === initialSub)
    : ALL_CONVERTERS;
  const activeList = list.length ? list : ALL_CONVERTERS;

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('converters.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('converters.subtitle'))}</p>
      </div>
    </div>`}
    <div style="display:grid; gap:18px;">
      ${activeList.map((c) => `
        <section class="panel" data-conv="${c.key}">
          <h2 style="margin-top:0;">${escapeHtml(c.name)}</h2>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="val-${c.key}">Valor</label>
              <input id="val-${c.key}" class="form-input conv-input" type="number" step="any" value="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="from-${c.key}">De</label>
              <select id="from-${c.key}" class="form-select conv-from">
                ${Object.entries(c.units).map(([u, meta]) => `<option value="${u}" ${u === c.defFrom ? 'selected' : ''}>${escapeHtml(meta.label)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="to-${c.key}">Para</label>
              <select id="to-${c.key}" class="form-select conv-to">
                ${Object.entries(c.units).map(([u, meta]) => `<option value="${u}" ${u === c.defTo ? 'selected' : ''}>${escapeHtml(meta.label)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="conv-output"></div>
        </section>
      `).join('')}
    </div>
  `;

  activeList.forEach((c) => {
    const sec = container.querySelector(`[data-conv="${c.key}"]`);
    const input = sec.querySelector('.conv-input');
    const fromSel = sec.querySelector('.conv-from');
    const toSel = sec.querySelector('.conv-to');
    const outEl = sec.querySelector('.conv-output');

    function update() {
      try {
        const res = convertUnit(c.key, input.value, fromSel.value, toSel.value);
        const formatted = `${formatNumber(res, 6)} ${toSel.value}`;
        outEl.innerHTML = `
          <div class="result-box success" style="margin-top:14px;">
            <div class="result-header">
              <span class="result-label">Resultado Instantâneo</span>
              <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button>
            </div>
            <div class="result-value">${escapeHtml(formatted)}</div>
          </div>
        `;
        outEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(formatted));
      } catch (err) {
        outEl.innerHTML = `<div class="result-box error" style="margin-top:14px;">${escapeHtml(err.message)}</div>`;
      }
    }

    input.addEventListener('input', update);
    fromSel.addEventListener('change', update);
    toSel.addEventListener('change', update);
    update();
  });
}
