// MERIDIAN Image Tools UI (100% Local Canvas API + PDF 1.4 Exporter + HEX/RGB Color Converter)
import { copyToClipboard, escapeHtml, showToast } from '../../core/utils.js';
import { t } from '../../core/i18n.js';
import { buildPdfFromJpegBytes } from './pdf.js';

export function hexToRgb(hex) {
  const clean = String(hex ?? '').trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error('Código HEX inválido. Use o formato #RRGGBB.');
  }
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

export function rgbToHex(r, g, b) {
  const nums = [r, g, b].map((v) => Number(v));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    throw new Error('Valores RGB devem ser inteiros entre 0 e 255.');
  }
  return '#' + nums.map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase();
}

const IMAGE_PANEL_INDEX = { processor: 0, colors: 1 };

export function renderImageModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('image.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('image.subtitle'))}</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <!-- Processador de Imagens -->
      <section class="panel">
        <h2 style="margin-top:0;">Redimensionar, Converter e Comprimir Imagem</h2>
        <p class="text-sm text-secondary" style="margin-top:0;">Processamento executado inteiramente no seu navegador (HTML5 Canvas). Nenhuma imagem é enviada a servidores externos. Nota: PNG é sem perdas (o controle de qualidade aplica-se a JPG e WebP).</p>

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="img-file">Selecionar Imagem</label>
            <input id="img-file" class="form-input" type="file" accept="image/png,image/jpeg,image/webp">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-w">Largura <span class="form-unit">px</span></label>
            <input id="img-w" class="form-input" type="number" min="1" max="8000" placeholder="Original">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-h">Altura <span class="form-unit">px</span></label>
            <input id="img-h" class="form-input" type="number" min="1" max="8000" placeholder="Original">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-fmt">Formato de Saída</label>
            <select id="img-fmt" class="form-select">
              <option value="image/jpeg">JPEG (.jpg)</option>
              <option value="image/png">PNG (.png — sem perdas)</option>
              <option value="image/webp">WebP (.webp)</option>
              <option value="application/pdf">PDF (.pdf — documento válido)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="img-name">Nome do Arquivo</label>
            <input id="img-name" class="form-input" type="text" value="meridian-image" placeholder="meridian-image">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-q">Qualidade (JPG/WebP/PDF) <span class="form-unit" id="img-q-val">85%</span></label>
            <input id="img-q" class="form-input" type="range" min="10" max="100" value="85">
          </div>
        </div>
        <p class="text-xs text-muted" style="margin:8px 0 0;">Nota de formatos: PNG, JPEG, WebP e PDF geram arquivos reais e válidos localmente. Codificação HEIC/HEIF não é suportada nativamente pela Canvas API dos navegadores e portanto não é simulada.</p>

        <div class="form-actions">
          <button type="button" id="img-process-btn" class="btn btn-primary">Processar e Baixar Imagem</button>
        </div>
        <div id="img-preview" class="image-preview-box hidden"></div>
      </section>

      <!-- Seletor e Conversor de Cores -->
      <section class="panel">
        <h2 style="margin-top:0;">Seletor de Cores e Conversor HEX ↔ RGB</h2>
        <div id="color-swatch" class="color-swatch-large" style="background:#F5CB45;"></div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="col-picker">Seletor Visual</label>
            <input id="col-picker" class="form-input" type="color" value="#F5CB45" style="padding:4px; height:44px;">
          </div>
          <div class="form-group">
            <label class="form-label" for="col-hex">Código HEX</label>
            <input id="col-hex" class="form-input mono" type="text" value="#F5CB45">
          </div>
          <div class="form-group">
            <label class="form-label" for="col-r">R (0–255)</label>
            <input id="col-r" class="form-input mono" type="number" min="0" max="255" value="245">
          </div>
          <div class="form-group">
            <label class="form-label" for="col-g">G (0–255)</label>
            <input id="col-g" class="form-input mono" type="number" min="0" max="255" value="203">
          </div>
          <div class="form-group">
            <label class="form-label" for="col-b">B (0–255)</label>
            <input id="col-b" class="form-input mono" type="number" min="0" max="255" value="69">
          </div>
        </div>
        <div class="form-actions">
          <button type="button" id="copy-hex-btn" class="btn btn-secondary btn-sm">Copiar HEX</button>
          <button type="button" id="copy-rgb-btn" class="btn btn-secondary btn-sm">Copiar RGB</button>
        </div>
        <div id="col-err"></div>
      </section>
    </div>
  `;

  // Image Processor Logic
  let loadedImg = null;
  const fileInput = container.querySelector('#img-file');
  const wInput = container.querySelector('#img-w');
  const hInput = container.querySelector('#img-h');
  const fmtSel = container.querySelector('#img-fmt');
  const qInput = container.querySelector('#img-q');
  const qVal = container.querySelector('#img-q-val');
  const preview = container.querySelector('#img-preview');

  qInput.addEventListener('input', () => {
    qVal.textContent = `${qInput.value}%`;
  });

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        loadedImg = img;
        wInput.value = img.naturalWidth;
        hInput.value = img.naturalHeight;
        preview.classList.remove('hidden');
        preview.innerHTML = `<img src="${reader.result}" alt="Pré-visualização"><p class="text-xs text-muted" style="margin:8px 0 0;">Original: ${img.naturalWidth} × ${img.naturalHeight} px (${(file.size / 1024).toFixed(1)} KB)</p>`;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  container.querySelector('#img-process-btn').addEventListener('click', () => {
    if (!loadedImg) return showToast('Selecione uma imagem primeiro.', 'error');
    const w = Math.max(1, Number(wInput.value) || loadedImg.naturalWidth);
    const h = Math.max(1, Number(hInput.value) || loadedImg.naturalHeight);
    const mime = fmtSel.value;
    const quality = Number(qInput.value) / 100;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (mime === 'image/jpeg' || mime === 'application/pdf') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(loadedImg, 0, 0, w, h);

    const baseName = (container.querySelector('#img-name')?.value || 'meridian-image').trim().replace(/[^a-zA-Z0-9_-]/g, '_') || 'meridian-image';

    if (mime === 'application/pdf') {
      canvas.toBlob(async (jpegBlob) => {
        if (!jpegBlob) return showToast('Erro ao gerar PDF.', 'error');
        const buf = new Uint8Array(await jpegBlob.arrayBuffer());
        const pdfBytes = buildPdfFromJpegBytes(buf, w, h);
        const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${baseName}-${w}x${h}.pdf`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`PDF gerado (${(pdfBlob.size / 1024).toFixed(1)} KB).`, 'success');
      }, 'image/jpeg', quality);
      return;
    }

    canvas.toBlob((blob) => {
      if (!blob) return showToast('Erro ao processar imagem neste formato.', 'error');
      const ext = mime.split('/')[1].replace('jpeg', 'jpg');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${baseName}-${w}x${h}.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`Imagem exportada (${(blob.size / 1024).toFixed(1)} KB).`, 'success');
    }, mime, quality);
  });

  // Color Converter Logic
  const swatch = container.querySelector('#color-swatch');
  const picker = container.querySelector('#col-picker');
  const hexIn = container.querySelector('#col-hex');
  const rIn = container.querySelector('#col-r');
  const gIn = container.querySelector('#col-g');
  const bIn = container.querySelector('#col-b');
  const errEl = container.querySelector('#col-err');

  function syncFromHex(hex) {
    try {
      const { r, g, b } = hexToRgb(hex);
      const norm = rgbToHex(r, g, b);
      swatch.style.background = norm;
      picker.value = norm;
      hexIn.value = norm;
      rIn.value = r;
      gIn.value = g;
      bIn.value = b;
      errEl.innerHTML = '';
    } catch (err) {
      errEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  function syncFromRgb() {
    try {
      const hex = rgbToHex(rIn.value, gIn.value, bIn.value);
      swatch.style.background = hex;
      picker.value = hex;
      hexIn.value = hex;
      errEl.innerHTML = '';
    } catch (err) {
      errEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  picker.addEventListener('input', () => syncFromHex(picker.value));
  hexIn.addEventListener('change', () => syncFromHex(hexIn.value));
  [rIn, gIn, bIn].forEach((el) => el.addEventListener('input', syncFromRgb));

  container.querySelector('#copy-hex-btn').addEventListener('click', () => copyToClipboard(hexIn.value));
  container.querySelector('#copy-rgb-btn').addEventListener('click', () => copyToClipboard(`rgb(${rIn.value}, ${gIn.value}, ${bIn.value})`));

  if (standalone && Object.prototype.hasOwnProperty.call(IMAGE_PANEL_INDEX, initialSub)) {
    const keepIdx = IMAGE_PANEL_INDEX[initialSub];
    container.querySelectorAll('section.panel').forEach((sec, idx) => {
      if (idx !== keepIdx) sec.classList.add('hidden');
    });
  }
}
