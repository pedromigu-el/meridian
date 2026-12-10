// MERIDIAN Image Tools UI (100% Local Canvas API + PDF 1.4 Exporter + HEX/RGB Color Converter)
import { copyToClipboard, escapeHtml, formatNumber, showToast } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';
import { buildPdfFromJpegBytes } from './pdf.js';

export function hexToRgb(hex) {
  const clean = String(hex ?? '').trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(L(
      'Código HEX inválido. Use o formato #RRGGBB.',
      'Invalid HEX code. Use the #RRGGBB format.',
      'Código HEX no válido. Usa el formato #RRGGBB.'
    ));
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
    throw new Error(L(
      'Valores RGB devem ser inteiros entre 0 e 255.',
      'RGB values must be integers between 0 and 255.',
      'Los valores RGB deben ser números enteros entre 0 y 255.'
    ));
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
        <h2 style="margin-top:0;">${escapeHtml(L('Redimensionar, Converter e Comprimir Imagem', 'Resize, Convert & Compress Image', 'Redimensionar, convertir y comprimir imagen'))}</h2>
        <p class="text-sm text-secondary" style="margin-top:0;">${escapeHtml(L(
          'Processamento executado inteiramente no seu navegador (HTML5 Canvas). Nenhuma imagem é enviada a servidores externos. Nota: PNG é sem perdas (o controle de qualidade aplica-se a JPG e WebP).',
          'Processing runs entirely in your browser (HTML5 Canvas). No image is uploaded to external servers. Note: PNG is lossless (the quality slider applies to JPG and WebP).',
          'El procesamiento se ejecuta íntegramente en tu navegador (HTML5 Canvas). Ninguna imagen se envía a servidores externos. Nota: PNG es sin pérdidas (el control de calidad se aplica a JPG y WebP).'
        ))}</p>

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="img-file">${escapeHtml(L('Selecionar Imagem', 'Select Image', 'Seleccionar imagen'))}</label>
            <input id="img-file" class="form-input" type="file" accept="image/png,image/jpeg,image/webp">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-w">${escapeHtml(L('Largura', 'Width', 'Ancho'))} <span class="form-unit">px</span></label>
            <input id="img-w" class="form-input" type="number" min="1" max="8000" placeholder="${escapeHtml(L('Original', 'Original', 'Original'))}">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-h">${escapeHtml(L('Altura', 'Height', 'Alto'))} <span class="form-unit">px</span></label>
            <input id="img-h" class="form-input" type="number" min="1" max="8000" placeholder="${escapeHtml(L('Original', 'Original', 'Original'))}">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-fmt">${escapeHtml(L('Formato de Saída', 'Output Format', 'Formato de salida'))}</label>
            <select id="img-fmt" class="form-select">
              <option value="image/jpeg">JPEG (.jpg)</option>
              <option value="image/png">${escapeHtml(L('PNG (.png — sem perdas)', 'PNG (.png — lossless)', 'PNG (.png — sin pérdidas)'))}</option>
              <option value="image/webp">WebP (.webp)</option>
              <option value="application/pdf">${escapeHtml(L('PDF (.pdf — documento válido)', 'PDF (.pdf — valid document)', 'PDF (.pdf — documento válido)'))}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="img-name">${escapeHtml(L('Nome do Arquivo', 'File Name', 'Nombre del archivo'))}</label>
            <input id="img-name" class="form-input" type="text" value="meridian-image" placeholder="meridian-image">
          </div>
          <div class="form-group">
            <label class="form-label" for="img-q">${escapeHtml(L('Qualidade (JPG/WebP/PDF)', 'Quality (JPG/WebP/PDF)', 'Calidad (JPG/WebP/PDF)'))} <span class="form-unit" id="img-q-val">85%</span></label>
            <input id="img-q" class="form-input" type="range" min="10" max="100" value="85">
          </div>
        </div>
        <p class="text-xs text-muted" style="margin:8px 0 0;">${escapeHtml(L(
          'Nota de formatos: PNG, JPEG, WebP e PDF geram arquivos reais e válidos localmente. Codificação HEIC/HEIF não é suportada nativamente pela Canvas API dos navegadores e portanto não é simulada.',
          'Format note: PNG, JPEG, WebP, and PDF generate real, valid files locally. HEIC/HEIF encoding is not natively supported by browser Canvas APIs and is therefore not simulated.',
          'Nota sobre formatos: PNG, JPEG, WebP y PDF generan archivos reales y válidos localmente. La codificación HEIC/HEIF no es compatible de forma nativa con la API Canvas de los navegadores y, por tanto, no se simula.'
        ))}</p>

        <div class="form-actions">
          <button type="button" id="img-process-btn" class="btn btn-primary">${escapeHtml(L('Processar e Baixar Imagem', 'Process & Download Image', 'Procesar y descargar imagen'))}</button>
        </div>
        <div id="img-preview" class="image-preview-box hidden"></div>
      </section>

      <!-- Seletor e Conversor de Cores -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Seletor de Cores e Conversor HEX ↔ RGB', 'Color Picker & HEX ↔ RGB Converter', 'Selector de colores y conversor HEX ↔ RGB'))}</h2>
        <div id="color-swatch" class="color-swatch-large" style="background:#F5CB45;"></div>
        <div class="form-grid">
          <div class="form-group">
            <label class="form-label" for="col-picker">${escapeHtml(L('Seletor Visual', 'Visual Picker', 'Selector visual'))}</label>
            <input id="col-picker" class="form-input" type="color" value="#F5CB45" style="padding:4px; height:44px;">
          </div>
          <div class="form-group">
            <label class="form-label" for="col-hex">${escapeHtml(L('Código HEX', 'HEX Code', 'Código HEX'))}</label>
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
          <button type="button" id="copy-hex-btn" class="btn btn-secondary btn-sm">${escapeHtml(L('Copiar HEX', 'Copy HEX', 'Copiar HEX'))}</button>
          <button type="button" id="copy-rgb-btn" class="btn btn-secondary btn-sm">${escapeHtml(L('Copiar RGB', 'Copy RGB', 'Copiar RGB'))}</button>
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
        const altTxt = L('Pré-visualização', 'Preview', 'Vista previa');
        const infoTxt = `${L('Original', 'Original', 'Original')}: ${formatNumber(img.naturalWidth, 0)} × ${formatNumber(img.naturalHeight, 0)} px (${formatNumber(file.size / 1024, 1)} KB)`;
        preview.innerHTML = `<img src="${reader.result}" alt="${escapeHtml(altTxt)}"><p class="text-xs text-muted" style="margin:8px 0 0;">${escapeHtml(infoTxt)}</p>`;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  container.querySelector('#img-process-btn').addEventListener('click', () => {
    if (!loadedImg) {
      return showToast(L(
        'Selecione uma imagem primeiro.',
        'Please select an image first.',
        'Selecciona una imagen primero.'
      ), 'error');
    }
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
        if (!jpegBlob) {
          return showToast(L('Erro ao gerar PDF.', 'Error generating PDF.', 'Error al generar el PDF.'), 'error');
        }
        try {
          const buf = new Uint8Array(await jpegBlob.arrayBuffer());
          const pdfBytes = buildPdfFromJpegBytes(buf, w, h);
          const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
          const url = URL.createObjectURL(pdfBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${baseName}-${w}x${h}.pdf`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          const kb = formatNumber(pdfBlob.size / 1024, 1);
          showToast(L(`PDF gerado (${kb} KB).`, `PDF generated (${kb} KB).`, `PDF generado (${kb} KB).`), 'success');
        } catch (err) {
          showToast(err.message || L('Erro ao gerar PDF.', 'Error generating PDF.', 'Error al generar el PDF.'), 'error');
        }
      }, 'image/jpeg', quality);
      return;
    }

    canvas.toBlob((blob) => {
      if (!blob) {
        return showToast(L(
          'Erro ao processar imagem neste formato.',
          'Error processing image in this format.',
          'Error al procesar la imagen en este formato.'
        ), 'error');
      }
      const ext = mime.split('/')[1].replace('jpeg', 'jpg');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${baseName}-${w}x${h}.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      const kb = formatNumber(blob.size / 1024, 1);
      showToast(L(`Imagem exportada (${kb} KB).`, `Image exported (${kb} KB).`, `Imagen exportada (${kb} KB).`), 'success');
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
