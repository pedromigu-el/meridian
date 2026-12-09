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
import { t } from '../../core/i18n.js';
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
        <h2 style="margin-top:0;">Analisador e Formatador de Texto</h2>
        <div class="result-grid" style="margin-bottom:14px;">
          <div class="result-metric"><div class="result-metric-label">Palavras</div><div class="result-metric-value" id="txt-words">0</div></div>
          <div class="result-metric"><div class="result-metric-label">Caracteres</div><div class="result-metric-value" id="txt-chars">0</div></div>
          <div class="result-metric"><div class="result-metric-label">Sem Espaços</div><div class="result-metric-value" id="txt-nospace">0</div></div>
          <div class="result-metric"><div class="result-metric-label">Linhas</div><div class="result-metric-value" id="txt-lines">0</div></div>
        </div>
        <textarea id="txt-input" class="form-textarea" placeholder="Digite ou cole seu texto aqui..."></textarea>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-act="upper">MAIÚSCULAS</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="lower">minúsculas</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="cap">Capitalizar</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="spaces">Remover Espaços Duplicados</button>
          <button type="button" class="btn btn-secondary btn-sm" data-act="lines">Remover Linhas Vazias</button>
          <button type="button" class="btn btn-primary btn-sm" data-act="copy">Copiar Texto</button>
          <button type="button" class="btn btn-ghost btn-sm" data-act="clear">Limpar</button>
        </div>
      </section>

      <section class="panel">
        <h2 style="margin-top:0;">Gerador de Senhas Seguras (Web Crypto API)</h2>
        <form id="form-pwd">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pwd-len">Comprimento (4–128)</label>
              <input id="pwd-len" class="form-input" type="number" min="4" max="128" value="16">
            </div>
            <div class="form-group">
              <label class="form-label">Conjuntos de caracteres</label>
              <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:8px;">
                <label><input type="checkbox" id="pwd-upper" checked> Maiúsculas</label>
                <label><input type="checkbox" id="pwd-lower" checked> Minúsculas</label>
                <label><input type="checkbox" id="pwd-num" checked> Números</label>
                <label><input type="checkbox" id="pwd-sym" checked> Símbolos</label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Gerar Senha Segura</button>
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
            <span class="result-label">Senha Gerada (CSPRNG)</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button>
          </div>
          <div class="result-value" style="font-size:1.3rem;">${escapeHtml(pwd)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(pwd));
      storage.addHistory('text-password', `Senha de ${pwd.length} caracteres gerada`);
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
