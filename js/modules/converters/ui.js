// MERIDIAN Unit Converters UI
import {
  CONVERTER_GROUPS,
  TEMPERATURE_GROUP,
  convertUnit,
  getGroupLabel,
  getUnitLabel,
  getUnitSymbol
} from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';

const ALL_CONVERTERS = [
  { key: 'length', units: CONVERTER_GROUPS.length.units, defFrom: 'm', defTo: 'cm' },
  { key: 'mass', units: CONVERTER_GROUPS.mass.units, defFrom: 'kg', defTo: 'lb' },
  { key: 'area', units: CONVERTER_GROUPS.area.units, defFrom: 'm2', defTo: 'ft2' },
  { key: 'volume', units: CONVERTER_GROUPS.volume.units, defFrom: 'L', defTo: 'mL' },
  { key: 'temperature', units: TEMPERATURE_GROUP.units, defFrom: 'C', defTo: 'F' },
  { key: 'storage', units: CONVERTER_GROUPS.storage.units, defFrom: 'GB', defTo: 'GiB' },
  { key: 'time', units: CONVERTER_GROUPS.time.units, defFrom: 'h', defTo: 'min' },
  { key: 'speed', units: CONVERTER_GROUPS.speed.units, defFrom: 'kmh', defTo: 'ms' }
];

function getConverterHeading(key) {
  if (key === 'storage') {
    return L(
      'Armazenamento Digital (Decimal SI e Binário IEC)',
      'Digital Storage (Decimal SI & Binary IEC)',
      'Almacenamiento digital (Decimal SI y Binario IEC)'
    );
  }
  return getGroupLabel(key);
}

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
          <h2 style="margin-top:0;">${escapeHtml(getConverterHeading(c.key))}</h2>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="val-${c.key}">${escapeHtml(L('Valor', 'Value', 'Valor'))}</label>
              <input id="val-${c.key}" class="form-input conv-input" type="number" step="any" value="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="from-${c.key}">${escapeHtml(L('De', 'From', 'De'))}</label>
              <select id="from-${c.key}" class="form-select conv-from">
                ${Object.keys(c.units).map((u) => `<option value="${u}" ${u === c.defFrom ? 'selected' : ''}>${escapeHtml(getUnitLabel(c.key, u))}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="to-${c.key}">${escapeHtml(L('Para', 'To', 'A'))}</label>
              <select id="to-${c.key}" class="form-select conv-to">
                ${Object.keys(c.units).map((u) => `<option value="${u}" ${u === c.defTo ? 'selected' : ''}>${escapeHtml(getUnitLabel(c.key, u))}</option>`).join('')}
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
        const unitSym = getUnitSymbol(c.key, toSel.value);
        const formatted = `${formatNumber(res, 6)} ${unitSym}`;
        outEl.innerHTML = `
          <div class="result-box success" style="margin-top:14px;">
            <div class="result-header">
              <span class="result-label">${escapeHtml(t('common.instantResult'))}</span>
              <button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(t('common.copy'))}</button>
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
