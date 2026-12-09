// MERIDIAN Digital Tools UI (QR Code, JSON Formatter/Validator, Text Diff)
import { encodeQRMatrix, buildWifiPayload } from './qrcode.js';
import { validateAndFormatJSON } from './calc.js';
import { renderProfessionalDiffTool } from './diff-ui.js';
import { escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { t } from '../../core/i18n.js';

const SUBTABS = [
  { id: 'qrcode', label: 'Gerador de QR Code' },
  { id: 'json', label: 'Formatador / Validador JSON' },
  { id: 'diff', label: 'Comparador de Textos' }
];

export function renderDigitalModule(container, initialSub = 'qrcode', opts = {}) {
  let activeSub = SUBTABS.some((t) => t.id === initialSub) ? initialSub : 'qrcode';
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
      <h2 style="margin-top:0;">Gerador de QR Code Local (ISO/IEC 18004)</h2>
      <form id="form-qr">
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="qr-type">Tipo de Conteúdo</label>
            <select id="qr-type" class="form-select">
              <option value="text">Texto / URL</option>
              <option value="wifi">Rede Wi-Fi</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="qr-size">Tamanho <span class="form-unit">px</span></label>
            <input id="qr-size" class="form-input" type="number" min="160" max="600" value="260">
          </div>
          <div class="form-group">
            <label class="form-label" for="qr-fg">Cor dos Módulos</label>
            <input id="qr-fg" class="form-input" type="color" value="#15191F" style="padding:4px; height:42px;">
          </div>
        </div>

        <div id="qr-text-fields" style="margin-top:12px;">
          <div class="form-group">
            <label class="form-label" for="qr-text">Texto ou URL</label>
            <input id="qr-text" class="form-input" type="text" value="https://meridian.local" placeholder="Digite o texto ou URL...">
          </div>
        </div>

        <div id="qr-wifi-fields" class="hidden" style="margin-top:12px;">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="qr-ssid">Nome da Rede (SSID)</label>
              <input id="qr-ssid" class="form-input" type="text" placeholder="Ex: MERIDIAN_LAB">
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-sec">Segurança</label>
              <select id="qr-sec" class="form-select">
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Aberta (sem senha)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="qr-pass">Senha</label>
              <input id="qr-pass" class="form-input" type="text" placeholder="Senha da rede">
            </div>
            <div class="form-group" style="justify-content:flex-end;">
              <label><input type="checkbox" id="qr-hidden"> Rede oculta</label>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Gerar QR Code</button>
          <button type="button" id="qr-dl-btn" class="btn btn-secondary">Baixar PNG</button>
          <button type="button" id="qr-copy-btn" class="btn btn-ghost">Copiar Conteúdo</button>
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
    showToast('QR Code salvo em PNG.', 'success');
  });

  el.querySelector('#qr-copy-btn').addEventListener('click', () => {
    if (lastPayload) copyToClipboard(lastPayload);
  });

  drawQR();
}

function renderJSONTool(el) {
  el.innerHTML = `
    <section class="panel">
      <h2 style="margin-top:0;">Formatador e Validador de JSON</h2>
      <div class="form-group">
        <label class="form-label" for="json-in">Entrada JSON</label>
        <textarea id="json-in" class="form-textarea mono" placeholder='{"meridian": true, "version": "2.0"}'></textarea>
      </div>
      <div class="form-actions">
        <button type="button" id="json-fmt" class="btn btn-primary btn-sm">Formatar (Pretty)</button>
        <button type="button" id="json-min" class="btn btn-secondary btn-sm">Minificar</button>
        <button type="button" id="json-val" class="btn btn-secondary btn-sm">Apenas Validar</button>
        <button type="button" id="json-copy" class="btn btn-ghost btn-sm">Copiar</button>
        <button type="button" id="json-clear" class="btn btn-ghost btn-sm">Limpar</button>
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
        resEl.innerHTML = `<div class="result-box success"><strong>JSON válido!</strong> ${applyToInput ? (mode === 'minify' ? 'Conteúdo minificado.' : 'Conteúdo formatado.') : 'Sintaxe verificada sem erros.'}</div>`;
      } else {
        const loc = r.line ? ` (Linha ${r.line}, Coluna ${r.col})` : '';
        resEl.innerHTML = `<div class="result-box error"><strong>Erro de sintaxe JSON${loc}:</strong> ${escapeHtml(r.error)}</div>`;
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
      <h2 style="margin-top:0;">Comparador de Textos (Diff)</h2>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="diff-a">Texto Original (A)</label>
          <textarea id="diff-a" class="form-textarea mono" placeholder="Cole o primeiro texto..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="diff-b">Texto Comparado (B)</label>
          <textarea id="diff-b" class="form-textarea mono" placeholder="Cole o segundo texto..."></textarea>
        </div>
      </div>
      <div class="form-actions">
        <button type="button" id="diff-run" class="btn btn-primary">Comparar Textos</button>
      </div>
      <div id="diff-res" style="margin-top:16px;"></div>
    </section>
  `;

  el.querySelector('#diff-run').addEventListener('click', () => {
    const r = diffTexts(el.querySelector('#diff-a').value, el.querySelector('#diff-b').value);
    const resEl = el.querySelector('#diff-res');
    const summary = `Diferenças: ${r.counts.totalDiffs} (${r.counts.added} adicionadas, ${r.counts.removed} removidas, ${r.counts.modified} modificadas)`;

    resEl.innerHTML = `
      <div class="result-header">
        <span class="result-label">${escapeHtml(summary)}</span>
        <button type="button" class="btn btn-secondary btn-sm copy-diff">Copiar Resumo</button>
      </div>
      <div class="table-wrap">
        <table class="data-table mono">
          <thead><tr><th>#</th><th>Status</th><th>Texto A</th><th>Texto B</th></tr></thead>
          <tbody>
            ${r.rows.map((row) => {
              const bg = row.type === 'added' ? 'var(--success-bg)' : row.type === 'removed' ? 'var(--danger-bg)' : row.type === 'modified' ? 'var(--warning-bg)' : 'transparent';
              return `<tr style="background:${bg};"><td>${row.line}</td><td>${row.type}</td><td>${escapeHtml(row.left)}</td><td>${escapeHtml(row.right)}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    resEl.querySelector('.copy-diff').addEventListener('click', () => {
      const txt = r.rows.filter((x) => x.type !== 'equal').map((x) => `L${x.line} [${x.type}]: "${x.left}" -> "${x.right}"`).join('\n') || 'Sem diferenças.';
      copyToClipboard(txt);
    });
  });
}
