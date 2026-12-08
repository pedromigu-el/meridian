// MERIDIAN Security Module UI
import { generatePassword, generatePassphrase, analyzePasswordStrength } from './calc.js';
import { copyToClipboard, escapeHtml } from '../../core/utils.js';
import { t } from '../../core/i18n.js';

export function renderSecurityModule(container) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('security.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('security.subtitle'))}</p>
      </div>
    </div>

    <div class="alert alert-info" style="margin-top:0; margin-bottom:18px;">
      ${escapeHtml(t('security.privacyNote'))}
    </div>

    <div style="display:grid; gap:20px;">
      <!-- 1. Gerador de Senhas Aprimorado -->
      <section class="panel">
        <h2 style="margin-top:0;">Gerador de Senhas Seguras (1 a 120 caracteres)</h2>
        <form id="form-sec-pwd">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="sp-len-num">Comprimento exato <span class="form-unit" id="sp-len-badge">16 caracteres</span></label>
              <input id="sp-len-num" class="form-input mono" type="number" min="1" max="120" value="16">
              <input id="sp-len-range" type="range" min="1" max="120" value="16" aria-label="Controle deslizante de comprimento">
            </div>
            <div class="form-group">
              <label class="form-label">Conjuntos de caracteres</label>
              <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:6px;">
                <label><input type="checkbox" id="sp-upper" checked> Maiúsculas (A-Z)</label>
                <label><input type="checkbox" id="sp-lower" checked> Minúsculas (a-z)</label>
                <label><input type="checkbox" id="sp-num" checked> Números (0-9)</label>
                <label><input type="checkbox" id="sp-sym" checked> Símbolos (!@#$)</label>
                <label><input type="checkbox" id="sp-amb"> Excluir ambíguos (O, 0, I, l, 1, |)</label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Gerar Senha</button>
          </div>
        </form>
        <div id="res-sec-pwd"></div>
      </section>

      <!-- 2. Gerador de Frases-Senha -->
      <section class="panel">
        <h2 style="margin-top:0;">Gerador de Frases-Senha (Passphrase)</h2>
        <form id="form-sec-phrase">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pp-words">Quantidade de palavras (3–12)</label>
              <input id="pp-words" class="form-input" type="number" min="3" max="12" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="pp-sep">Separador</label>
              <input id="pp-sep" class="form-input mono" type="text" maxlength="4" value="-">
            </div>
            <div class="form-group">
              <label class="form-label">Opções adicionais</label>
              <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:8px;">
                <label><input type="checkbox" id="pp-num" checked> Incluir número</label>
                <label><input type="checkbox" id="pp-sym"> Incluir símbolo</label>
                <label><input type="checkbox" id="pp-cap" checked> Capitalizar</label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Gerar Frase-Senha</button>
          </div>
        </form>
        <div id="res-sec-phrase"></div>
      </section>

      <!-- 3. Analisador de Força -->
      <section class="panel">
        <h2 style="margin-top:0;">Analisador de Força de Senhas</h2>
        <div class="form-group">
          <label class="form-label" for="sa-input">Digite uma senha para análise local</label>
          <input id="sa-input" class="form-input mono" type="text" autocomplete="off" spellcheck="false" placeholder="Digite ou cole uma senha para avaliar...">
        </div>
        <div id="res-sec-analyze"></div>
        <p class="text-xs text-muted" style="margin:12px 0 0;">Nota: esta análise é uma estimativa matemática baseada em entropia e padrões conhecidos, não uma garantia absoluta de segurança.</p>
      </section>
    </div>
  `;

  // Sync slider & number
  const numIn = container.querySelector('#sp-len-num');
  const rangeIn = container.querySelector('#sp-len-range');
  const badge = container.querySelector('#sp-len-badge');

  function syncLen(val) {
    badge.textContent = `${val} caractere${Number(val) === 1 ? '' : 's'}`;
  }
  numIn.addEventListener('input', () => {
    const v = Number(numIn.value);
    if (v >= 1 && v <= 120) rangeIn.value = v;
    syncLen(numIn.value);
  });
  rangeIn.addEventListener('input', () => {
    numIn.value = rangeIn.value;
    syncLen(rangeIn.value);
  });

  function runPwdGen() {
    const resEl = container.querySelector('#res-sec-pwd');
    try {
      const requested = Number(numIn.value);
      const pwd = generatePassword({
        length: requested,
        upper: container.querySelector('#sp-upper').checked,
        lower: container.querySelector('#sp-lower').checked,
        numbers: container.querySelector('#sp-num').checked,
        symbols: container.querySelector('#sp-sym').checked,
        excludeAmbiguous: container.querySelector('#sp-amb').checked
      });
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Senha Gerada (CSPRNG) — ${pwd.length} / ${requested} caracteres</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-secondary btn-sm regen-btn">Gerar Nova</button>
              <button type="button" class="btn btn-primary btn-sm copy-btn">Copiar</button>
            </div>
          </div>
          <div class="result-value" style="font-size:1.2rem;">${escapeHtml(pwd)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(pwd));
      resEl.querySelector('.regen-btn').addEventListener('click', runPwdGen);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  container.querySelector('#form-sec-pwd').addEventListener('submit', (e) => {
    e.preventDefault();
    runPwdGen();
  });

  function runPhraseGen() {
    const resEl = container.querySelector('#res-sec-phrase');
    try {
      const phrase = generatePassphrase({
        wordCount: Number(container.querySelector('#pp-words').value),
        separator: container.querySelector('#pp-sep').value,
        includeNumber: container.querySelector('#pp-num').checked,
        includeSymbol: container.querySelector('#pp-sym').checked,
        capitalize: container.querySelector('#pp-cap').checked
      });
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Frase-Senha Gerada (${phrase.length} caracteres)</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-secondary btn-sm regen-btn">Gerar Nova</button>
              <button type="button" class="btn btn-primary btn-sm copy-btn">Copiar</button>
            </div>
          </div>
          <div class="result-value" style="font-size:1.25rem;">${escapeHtml(phrase)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(phrase));
      resEl.querySelector('.regen-btn').addEventListener('click', runPhraseGen);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  }

  container.querySelector('#form-sec-phrase').addEventListener('submit', (e) => {
    e.preventDefault();
    runPhraseGen();
  });

  // Strength Analyzer
  const saInput = container.querySelector('#sa-input');
  const saRes = container.querySelector('#res-sec-analyze');
  saInput.addEventListener('input', () => {
    const val = saInput.value;
    if (!val) {
      saRes.innerHTML = '';
      return;
    }
    const r = analyzePasswordStrength(val);
    const boxClass = r.status === 'ok' ? 'success' : r.status === 'fail' ? 'error' : '';
    saRes.innerHTML = `
      <div class="result-box ${boxClass}">
        <div class="result-header">
          <span class="result-label">Classificação Estimada</span>
          <span class="badge ${r.status === 'ok' ? 'badge-normative' : r.status === 'warn' ? 'badge-pending' : 'badge-didactic'}">${escapeHtml(r.level)}</span>
        </div>
        <div class="result-grid">
          <div class="result-metric"><div class="result-metric-label">Comprimento</div><div class="result-metric-value">${r.length}</div></div>
          <div class="result-metric"><div class="result-metric-label">Entropia Estimada</div><div class="result-metric-value">${r.entropyBits} bits</div></div>
          <div class="result-metric"><div class="result-metric-label">Resistência Estimada</div><div class="result-metric-value" style="font-size:0.95rem;">${escapeHtml(r.crackEstimate)}</div></div>
        </div>
        ${r.warnings.length ? `<div class="alert alert-warning"><strong>Alertas:</strong><ul style="margin:6px 0 0; padding-left:18px;">${r.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>` : ''}
        ${r.recommendations.length ? `<div class="alert alert-info"><strong>Recomendações:</strong><ul style="margin:6px 0 0; padding-left:18px;">${r.recommendations.map((rec) => `<li>${escapeHtml(rec)}</li>`).join('')}</ul></div>` : ''}
      </div>
    `;
  });

  runPwdGen();
}
