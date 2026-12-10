// MERIDIAN Text Tools UI
import {
  analyzeText,
  toUpperCaseText,
  toLowerCaseText,
  capitalizeText,
  removeDuplicateSpaces,
  removeEmptyLines,
  generateSecurePassword
} from './calc.js';
import { copyToClipboard, escapeHtml } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';
import { storage } from '../../core/storage.js';

const TEXT_PANEL_INDEX = { analyzer: 0, password: 1 };

export function renderTextModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('text.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('text.subtitle'))}</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Analisador e Formatador de Texto', 'Text Analyzer & Formatter', 'Analizador y formateador de texto'))}</h2>
        <div class="result-grid" style="margin-bottom:14px;">
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Palavras', 'Words', 'Palabras'))}</div><div class="result-metric-value" id="txt-words">0</div></div>
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Caracteres', 'Characters', 'Caracteres'))}</div><div class="result-metric-value" id="txt-chars">0</div></div>
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Sem Espaços', 'No Spaces', 'Sin espacios'))}</div><div class="result-metric-value" id="txt-nospace">0</div></div>
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Linhas', 'Lines', 'Líneas'))}</div><div class="result-metric-value" id="txt-lines">0</div></div>
        </div>
        <textarea id="txt-input" class="form-textarea" placeholder="${escapeHtml(L('Digite ou cole seu texto aqui...', 'Type or paste your text here...', 'Escribe o pega tu texto aquí...'))}"></textarea>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-act="upper">${escapeHtml(L('MAIÚSCULAS', 'UPPERCASE', 'MAYÚSCULAS'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="lower">${escapeHtml(L('minúsculas', 'lowercase', 'minúsculas'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="cap">${escapeHtml(L('Capitalizar', 'Capitalize', 'Capitalizar'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="spaces">${escapeHtml(L('Remover Espaços Duplicados', 'Remove Duplicate Spaces', 'Eliminar espacios duplicados'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="lines">${escapeHtml(L('Remover Linhas Vazias', 'Remove Empty Lines', 'Eliminar líneas vacías'))}</button>
          <button type="button" class="btn btn-primary btn-sm" data-act="copy">${escapeHtml(L('Copiar Texto', 'Copy Text', 'Copiar texto'))}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-act="clear">${escapeHtml(L('Limpar', 'Clear', 'Limpiar'))}</button>
        </div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Gerador de Senhas Seguras (Web Crypto API)', 'Secure Password Generator (Web Crypto API)', 'Generador de contraseñas seguras (Web Crypto API)'))}</h2>
        <form id="form-pwd">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pwd-len">${escapeHtml(L('Comprimento (4–128)', 'Length (4–128)', 'Longitud (4–128)'))}</label>
              <input id="pwd-len" class="form-input" type="number" min="4" max="128" value="16">
            </div>
            <div class="form-group">
              <label class="form-label">${escapeHtml(L('Conjuntos de caracteres', 'Character sets', 'Conjuntos de caracteres'))}</label>
              <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:8px;">
                <label><input type="checkbox" id="pwd-upper" checked> ${escapeHtml(L('Maiúsculas', 'Uppercase', 'Mayúsculas'))}</label>
                <label><input type="checkbox" id="pwd-lower" checked> ${escapeHtml(L('Minúsculas', 'Lowercase', 'Minúsculas'))}</label>
                <label><input type="checkbox" id="pwd-num" checked> ${escapeHtml(L('Números', 'Numbers', 'Números'))}</label>
                <label><input type="checkbox" id="pwd-sym" checked> ${escapeHtml(L('Símbolos', 'Symbols', 'Símbolos'))}</label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Gerar Senha Segura', 'Generate Secure Password', 'Generar contraseña segura'))}</button>
          </div>
        </form>
        <div id="res-pwd"></div>
      </section>
    </div>
  `;

  const ta = container.querySelector('#txt-input');
  function updateStats() {
    const s = analyzeText(ta.value);
    container.querySelector('#txt-words').textContent = s.words;
    container.querySelector('#txt-chars').textContent = s.chars;
    container.querySelector('#txt-nospace').textContent = s.charsNoSpaces;
    container.querySelector('#txt-lines').textContent = s.lines;
  }
  ta.addEventListener('input', updateStats);

  container.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      if (act === 'upper') ta.value = toUpperCaseText(ta.value);
      else if (act === 'lower') ta.value = toLowerCaseText(ta.value);
      else if (act === 'cap') ta.value = capitalizeText(ta.value);
      else if (act === 'spaces') ta.value = removeDuplicateSpaces(ta.value);
      else if (act === 'lines') ta.value = removeEmptyLines(ta.value);
      else if (act === 'copy') copyToClipboard(ta.value);
      else if (act === 'clear') ta.value = '';
      updateStats();
    });
  });

  container.querySelector('#form-pwd').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-pwd');
    try {
      const pwd = generateSecurePassword({
        length: Number(container.querySelector('#pwd-len').value),
        upper: container.querySelector('#pwd-upper').checked,
        lower: container.querySelector('#pwd-lower').checked,
        numbers: container.querySelector('#pwd-num').checked,
        symbols: container.querySelector('#pwd-sym').checked
      });
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(L('Senha Gerada (CSPRNG)', 'Generated Password (CSPRNG)', 'Contraseña generada (CSPRNG)'))}</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">${escapeHtml(t('common.copy'))}</button>
          </div>
          <div class="result-value" style="font-size:1.3rem;">${escapeHtml(pwd)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(pwd));
      storage.addHistory('text-password', L(
        `Senha de ${pwd.length} caracteres gerada`,
        `${pwd.length}-character password generated`,
        `Contraseña de ${pwd.length} caracteres generada`
      ));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  if (standalone && Object.prototype.hasOwnProperty.call(TEXT_PANEL_INDEX, initialSub)) {
    const keepIdx = TEXT_PANEL_INDEX[initialSub];
    container.querySelectorAll('section.panel').forEach((sec, idx) => {
      if (idx !== keepIdx) sec.classList.add('hidden');
    });
  }
}
