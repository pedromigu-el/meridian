// MERIDIAN Digital Tools UI (QR Code, JSON Formatter/Validator, Text Diff)
import { encodeQRMatrix, buildWifiPayload } from './qrcode.js';
import { validateAndFormatJSON, diffTexts } from './calc.js';
import { renderProfessionalDiffTool } from './diff-ui.js';
import { escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';

const SUBTABS = [
  { id: 'qrcode', label: 'Gerador de QR Code' },
  { id: 'json', label: 'Formatador / Validador JSON' },
  { id: 'diff', label: 'Comparador de Textos' }
];

export function renderDigitalModule(container, initialSub = 'qrcode', opts = {}) {
  let activeSub = SUBTABS.some((tb) => tb.id === initialSub) ? initialSub : 'qrcode';
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('digital.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('digital.subtitle'))}</p>
      </div>
    </div>
    <div class="tabs-bar" id="dig-tabs">
      ${SUBTABS.map((tb) => `<button type="button" class="tab-btn ${tb.id === activeSub ? 'active' : ''}" data-sub="${tb.id}">${escapeHtml(t(`digital.tabs.${tb.id}`))}</button>`).join('')}
    </div>`}
    <div id="dig-sub-content"></div>
  `;

  const subEl = container.querySelector('#dig-sub-content');
  const tabsEl = container.querySelector('#dig-tabs');

  function loadSub(id) {
    activeSub = id;
    tabsEl?.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.sub === id));
    if (id === 'qrcode') renderQRTool(subEl);
    else if (id === 'json') renderJSONTool(subEl);
    else if (id === 'diff') renderProfessionalDiffTool(subEl);
  }

  tabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) loadSub(btn.dataset.sub);
  });

  loadSub(activeSub);
}

function renderQRTool(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Gerador de QR Code Local (ISO/IEC 18004)', 'Local QR Code Generator (ISO/IEC 18004)', 'Generador Local de Código QR (ISO/IEC 18004)'))}</h2>
      <form id="form-qr">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="qr-type">${escapeHtml(L('Tipo de Conteúdo', 'Content Type', 'Tipo de Contenido'))}</label>
            <select id="qr-type" class="form-select">
              <option value="text">${escapeHtml(L('Texto / URL', 'Text / URL', 'Texto / URL'))}</option>
              <option value="wifi">${escapeHtml(L('Rede Wi-Fi', 'Wi-Fi Network', 'Red Wi-Fi'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="qr-size">${escapeHtml(L('Tamanho', 'Size', 'Tamaño'))} <span class="form-unit">px</span></label>
            <input id="qr-size" class="form-input" type="number" min="160" max="600" value="260">
          </div>
          <div class="form-group">
            <label class="form-label" for="qr-fg">${escapeHtml(L('Cor dos Módulos', 'Module Color', 'Color de los Módulos'))}</label>
            <input id="qr-fg" class="form-input" type="color" value="#15191F" style="padding:4px; height:42px;">
          </div>
        </div>

        <div id="qr-text-fields" style="margin-top:12px;">
          <div class="form-group">
            <label class="form-label" for="qr-text">${escapeHtml(L('Texto ou URL', 'Text or URL', 'Texto o URL'))}</label>
            <input id="qr-text" class="form-input" type="text" value="https://meridian.local" placeholder="${escapeHtml(L('Digite o texto ou URL...', 'Enter text or URL...', 'Escriba el texto o URL...'))}">
          </div>
        </div>

        <div id="qr-wifi-fields" class="hidden" style="margin-top:12px;">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="qr-ssid">${escapeHtml(L('Nome da Rede (SSID)', 'Network Name (SSID)', 'Nombre de la Red (SSID)'))}</label>
              <input id="qr-ssid" class="form-input" type="text" placeholder="${escapeHtml(L('Ex: MERIDIAN_LAB', 'e.g., MERIDIAN_LAB', 'Ej.: MERIDIAN_LAB'))}">
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-sec">${escapeHtml(L('Segurança', 'Security', 'Seguridad'))}</label>
              <select id="qr-sec" class="form-select">
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">${escapeHtml(L('Aberta (sem senha)', 'Open (no password)', 'Abierta (sin contraseña)'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-pass">${escapeHtml(L('Senha', 'Password', 'Contraseña'))}</label>
              <input id="qr-pass" class="form-input" type="text" placeholder="${escapeHtml(L('Senha da rede', 'Network password', 'Contraseña de la red'))}">
            </div>
            <div class="form-group" style="justify-content:flex-end;">
              <label><input type="checkbox" id="qr-hidden"> ${escapeHtml(L('Rede oculta', 'Hidden network', 'Red oculta'))}</label>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">${escapeHtml(L('Gerar QR Code', 'Generate QR Code', 'Generar Código QR'))}</button>
          <button type="button" id="qr-dl-btn" class="btn btn-secondary">${escapeHtml(L('Baixar PNG', 'Download PNG', 'Descargar PNG'))}</button>
          <button type="button" id="qr-copy-btn" class="btn btn-ghost">${escapeHtml(L('Copiar Conteúdo', 'Copy Content', 'Copiar Contenido'))}</button>
        </div>
      </form>
      <div id="qr-err"></div>
      <div class="image-preview-box" style="margin-top:16px;">
        <canvas id="qr-canvas" width="260" height="260" style="background:#FFFFFF; padding:8px; border-radius:8px;"></canvas>
      </div>
    </section>
  `;

  const typeSel = el.querySelector('#qr-type');
  const canvas = el.querySelector('#qr-canvas');
  const errEl = el.querySelector('#qr-err');
  let lastPayload = '';

  typeSel.addEventListener('change', () => {
    const isWifi = typeSel.value === 'wifi';
    el.querySelector('#qr-text-fields').classList.toggle('hidden', isWifi);
    el.querySelector('#qr-wifi-fields').classList.toggle('hidden', !isWifi);
  });

  function drawQR() {
    errEl.innerHTML = '';
    try {
      const payload = typeSel.value === 'wifi'
        ? buildWifiPayload({
            ssid: el.querySelector('#qr-ssid').value,
            security: el.querySelector('#qr-sec').value,
            password: el.querySelector('#qr-pass').value,
            hidden: el.querySelector('#qr-hidden').checked
          })
        : el.querySelector('#qr-text').value;

      lastPayload = payload;
      const { size, matrix } = encodeQRMatrix(payload);
      const px = Math.max(160, Math.min(600, Number(el.querySelector('#qr-size').value) || 260));
      const quiet = 4;
      const cell = Math.floor(px / (size + quiet * 2));
      const actual = cell * (size + quiet * 2);
      canvas.width = actual;
      canvas.height = actual;

      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, actual, actual);
      ctx.fillStyle = el.querySelector('#qr-fg').value || '#15191F';

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (matrix[r][c] === 1) {
            ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
          }
        }
      }
    } catch (err) {
      errEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  el.querySelector('#form-qr').addEventListener('submit', (e) => {
    e.preventDefault();
    drawQR();
  });

  el.querySelector('#qr-dl-btn').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'meridian-qrcode.png';
    a.click();
    showToast(L('QR Code salvo em PNG.', 'QR Code saved as PNG.', 'Código QR guardado en PNG.'), 'success');
  });

  el.querySelector('#qr-copy-btn').addEventListener('click', () => {
    if (lastPayload) copyToClipboard(lastPayload);
  });

  drawQR();
}

function renderJSONTool(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Formatador e Validador de JSON', 'JSON Formatter & Validator', 'Formateador y Validador de JSON'))}</h2>
      <div class="form-group">
        <label class="form-label" for="json-in">${escapeHtml(L('Entrada JSON', 'JSON Input', 'Entrada JSON'))}</label>
        <textarea id="json-in" class="form-textarea mono" placeholder='${escapeHtml(L('{"meridian": true, "versao": "2.0"}', '{"meridian": true, "version": "2.0"}', '{"meridian": true, "version": "2.0"}'))}'></textarea>
      </div>
      <div class="form-actions">
        <button type="button" id="json-fmt" class="btn btn-primary btn-sm">${escapeHtml(L('Formatar (Identado)', 'Format (Pretty)', 'Formatear (Legible)'))}</button>
        <button type="button" id="json-min" class="btn btn-secondary btn-sm">${escapeHtml(L('Minificar', 'Minify', 'Minificar'))}</button>
        <button type="button" id="json-val" class="btn btn-secondary btn-sm">${escapeHtml(L('Apenas Validar', 'Validate Only', 'Solo Validar'))}</button>
        <button type="button" id="json-copy" class="btn btn-ghost btn-sm">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button>
        <button type="button" id="json-clear" class="btn btn-ghost btn-sm">${escapeHtml(L('Limpar', 'Clear', 'Limpiar'))}</button>
      </div>
      <div id="json-res"></div>
    </section>
  `;

  const ta = el.querySelector('#json-in');
  const resEl = el.querySelector('#json-res');

  function run(mode, applyToInput) {
    try {
      const r = validateAndFormatJSON(ta.value, mode);
      if (r.valid) {
        if (applyToInput) ta.value = r.output;
        const okTitle = L('JSON válido!', 'Valid JSON!', '¡JSON válido!');
        const okDetail = applyToInput
          ? (mode === 'minify'
              ? L('Conteúdo minificado.', 'Content minified.', 'Contenido minificado.')
              : L('Conteúdo formatado.', 'Content formatted.', 'Contenido formateado.'))
          : L('Sintaxe verificada sem erros.', 'Syntax verified with no errors.', 'Sintaxis verificada sin errores.');
        resEl.innerHTML = `<div class="result-box success"><strong>${escapeHtml(okTitle)}</strong> ${escapeHtml(okDetail)}</div>`;
      } else {
        const loc = r.line
          ? ` (${L('Linha', 'Line', 'Línea')} ${r.line}, ${L('Coluna', 'Column', 'Columna')} ${r.col})`
          : '';
        const errTitle = L('Erro de sintaxe JSON', 'JSON syntax error', 'Error de sintaxis JSON');
        resEl.innerHTML = `<div class="result-box error"><strong>${escapeHtml(errTitle)}${escapeHtml(loc)}:</strong> ${escapeHtml(r.error)}</div>`;
      }
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  el.querySelector('#json-fmt').addEventListener('click', () => run('format', true));
  el.querySelector('#json-min').addEventListener('click', () => run('minify', true));
  el.querySelector('#json-val').addEventListener('click', () => run('format', false));
  el.querySelector('#json-copy').addEventListener('click', () => copyToClipboard(ta.value));
  el.querySelector('#json-clear').addEventListener('click', () => {
    ta.value = '';
    resEl.innerHTML = '';
  });
}

function renderDiffTool(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">${escapeHtml(L('Comparador de Textos', 'Text Comparator', 'Comparador de Textos'))}</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="diff-a">${escapeHtml(L('Texto Original (A)', 'Original Text (A)', 'Texto Original (A)'))}</label>
          <textarea id="diff-a" class="form-textarea mono" placeholder="${escapeHtml(L('Cole o primeiro texto...', 'Paste the first text...', 'Pegue el primer texto...'))}"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="diff-b">${escapeHtml(L('Texto Comparado (B)', 'Compared Text (B)', 'Texto Comparado (B)'))}</label>
          <textarea id="diff-b" class="form-textarea mono" placeholder="${escapeHtml(L('Cole o segundo texto...', 'Paste the second text...', 'Pegue el segundo texto...'))}"></textarea>
        </div>
      </div>
      <div class="form-actions">
        <button type="button" id="diff-run" class="btn btn-primary">${escapeHtml(L('Comparar Textos', 'Compare Texts', 'Comparar Textos'))}</button>
      </div>
      <div id="diff-res" style="margin-top:16px;"></div>
    </section>
  `;

  const rowTypeLabel = (type) => {
    if (type === 'added') return L('adicionada', 'added', 'añadida');
    if (type === 'removed') return L('removida', 'removed', 'eliminada');
    if (type === 'modified') return L('modificada', 'modified', 'modificada');
    return L('idêntica', 'equal', 'idéntica');
  };

  el.querySelector('#diff-run').addEventListener('click', () => {
    const r = diffTexts(el.querySelector('#diff-a').value, el.querySelector('#diff-b').value);
    const resEl = el.querySelector('#diff-res');
    const summary = L(
      `Diferenças: ${r.counts.totalDiffs} (${r.counts.added} adicionadas, ${r.counts.removed} removidas, ${r.counts.modified} modificadas)`,
      `Differences: ${r.counts.totalDiffs} (${r.counts.added} added, ${r.counts.removed} removed, ${r.counts.modified} modified)`,
      `Diferencias: ${r.counts.totalDiffs} (${r.counts.added} añadidas, ${r.counts.removed} eliminadas, ${r.counts.modified} modificadas)`
    );

    resEl.innerHTML = `
      <div class="result-header">
        <span class="result-label">${escapeHtml(summary)}</span>
        <button type="button" class="btn btn-secondary btn-sm copy-diff">${escapeHtml(L('Copiar Resumo', 'Copy Summary', 'Copiar Resumen'))}</button>
      </div>
      <div class="table-wrap">
        <table class="data-table mono">
          <thead><tr><th>#</th><th>${escapeHtml(L('Status', 'Status', 'Estado'))}</th><th>${escapeHtml(L('Texto A', 'Text A', 'Texto A'))}</th><th>${escapeHtml(L('Texto B', 'Text B', 'Texto B'))}</th></tr></thead>
          <tbody>
            ${r.rows.map((row) => {
              const bg = row.type === 'added' ? 'var(--success-bg)' : row.type === 'removed' ? 'var(--danger-bg)' : row.type === 'modified' ? 'var(--warning-bg)' : 'transparent';
              return `<tr style="background:${bg};"><td>${row.line}</td><td>${escapeHtml(rowTypeLabel(row.type))}</td><td>${escapeHtml(row.left)}</td><td>${escapeHtml(row.right)}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    resEl.querySelector('.copy-diff').addEventListener('click', () => {
      const txt = r.rows.filter((x) => x.type !== 'equal').map((x) => `L${x.line} [${rowTypeLabel(x.type)}]: "${x.left}" -> "${x.right}"`).join('\n') || L('Sem diferenças.', 'No differences.', 'Sin diferencias.');
      copyToClipboard(txt);
    });
  });
}
