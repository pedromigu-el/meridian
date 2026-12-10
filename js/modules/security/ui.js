// MERIDIAN Security 2.0 Module UI
import {
  PASSWORD_PROFILES,
  getEffectiveCharset,
  generatePasswordBatch,
  generatePassphrase,
  estimatePassphraseEntropy,
  analyzePasswordStrength
} from './calc.js';
import { copyToClipboard, escapeHtml } from '../../core/utils.js';
import { t, L } from '../../core/i18n.js';

const SECURITY_PANEL_INDEX = { passwords: 0, passphrases: 1, analyzer: 2 };

export function renderSecurityModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
  const charWord = (n) => (Number(n) === 1
    ? L('caractere', 'character', 'carácter')
    : L('caracteres', 'characters', 'caracteres'));

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('security.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('security.subtitle'))}</p>
      </div>
    </div>`}

    <div class="alert alert-info" style="margin-top:0; margin-bottom:18px;">
      ${escapeHtml(t('security.privacyNote'))}
    </div>

    <div style="display:grid; gap:20px;">
      <!-- 1. Gerador de Senhas 2.0 -->
      <section class="panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <h2 style="margin:0;">${escapeHtml(L('Gerador Avançado de Senhas (1 a 120 caracteres)', 'Advanced Password Generator (1 to 120 characters)', 'Generador Avanzado de Contraseñas (1 a 120 caracteres)'))}</h2>
          <span class="badge badge-normative">CSPRNG • crypto.getRandomValues()</span>
        </div>

        <form id="form-sec-pwd">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="sp-profile">${escapeHtml(L('Perfil de Caracteres', 'Character Profile', 'Perfil de Caracteres'))}</label>
              <select id="sp-profile" class="form-select">
                <option value="universal" selected>${escapeHtml(L('Compatibilidade Universal (ASCII comum)', 'Universal Compatibility (common ASCII)', 'Compatibilidad Universal (ASCII común)'))}</option>
                <option value="alphanumeric">${escapeHtml(L('Alfanumérico (A-Z, a-z, 0-9)', 'Alphanumeric (A-Z, a-z, 0-9)', 'Alfanumérico (A-Z, a-z, 0-9)'))}</option>
                <option value="easy">${escapeHtml(L('Fácil Digitação (sem ambíguos)', 'Easy Typing (no ambiguous chars)', 'Fácil Escritura (sin ambiguos)'))}</option>
                <option value="max">${escapeHtml(L('Máxima Complexidade (ASCII completo)', 'Maximum Complexity (full ASCII)', 'Máxima Complejidad (ASCII completo)'))}</option>
                <option value="custom">${escapeHtml(L('Personalizado', 'Custom', 'Personalizado'))}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-len-num">${escapeHtml(L('Comprimento exato', 'Exact length', 'Longitud exacta'))} <span class="form-unit" id="sp-len-badge">16 ${escapeHtml(charWord(16))}</span></label>
              <input id="sp-len-num" class="form-input mono" type="number" min="1" max="120" value="16">
              <input id="sp-len-range" type="range" min="1" max="120" value="16" aria-label="${escapeHtml(L('Controle deslizante de comprimento', 'Password length slider', 'Control deslizante de longitud'))}">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-count">${escapeHtml(L('Quantidade em lote (1–20)', 'Batch quantity (1–20)', 'Cantidad por lote (1–20)'))}</label>
              <input id="sp-count" class="form-input mono" type="number" min="1" max="20" value="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-min-sym">${escapeHtml(L('Mínimo de símbolos', 'Minimum symbols', 'Mínimo de símbolos'))}</label>
              <input id="sp-min-sym" class="form-input mono" type="number" min="0" max="30" value="0">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-excl">${escapeHtml(L('Excluir caracteres específicos', 'Exclude specific characters', 'Excluir caracteres específicos'))}</label>
              <input id="sp-excl" class="form-input mono" type="text" placeholder="${escapeHtml(L('Ex: {}[]~', 'e.g., {}[]~', 'Ej.: {}[]~'))}">
            </div>
            <div class="form-group hidden" id="sp-custom-wrap">
              <label class="form-label" for="sp-custom-chars">${escapeHtml(L('Conjunto personalizado (ASCII)', 'Custom character set (ASCII)', 'Conjunto personalizado (ASCII)'))}</label>
              <input id="sp-custom-chars" class="form-input mono" type="text" placeholder="${escapeHtml(L('Ex: ABCDEF0123456789!@#', 'e.g., ABCDEF0123456789!@#', 'Ej.: ABCDEF0123456789!@#'))}">
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:14px; margin-top:12px;">
            <label><input type="checkbox" id="sp-upper" checked> ${escapeHtml(L('Maiúsculas (A-Z)', 'Uppercase (A-Z)', 'Mayúsculas (A-Z)'))}</label>
            <label><input type="checkbox" id="sp-lower" checked> ${escapeHtml(L('Minúsculas (a-z)', 'Lowercase (a-z)', 'Minúsculas (a-z)'))}</label>
            <label><input type="checkbox" id="sp-num" checked> ${escapeHtml(L('Números (0-9)', 'Numbers (0-9)', 'Números (0-9)'))}</label>
            <label><input type="checkbox" id="sp-sym" checked> ${escapeHtml(L('Símbolos', 'Symbols', 'Símbolos'))}</label>
            <label><input type="checkbox" id="sp-amb"> ${escapeHtml(L('Excluir ambíguos (O, 0, I, l, 1, |)', 'Exclude ambiguous (O, 0, I, l, 1, |)', 'Excluir ambiguos (O, 0, I, l, 1, |)'))}</label>
          </div>

          <div id="sp-charset-preview" class="formula-bar" style="margin-top:12px; word-break:break-all; font-size:0.78rem;"></div>
          <p class="text-xs text-muted" style="margin:6px 0 0;">${escapeHtml(L(
            'Nota de compatibilidade: o perfil Compatibilidade Universal prioriza ASCII imprimível comum em Android, iOS, Windows, macOS e Linux; alguns serviços podem impor regras próprias de símbolos.',
            'Compatibility note: the Universal Compatibility profile prioritizes common printable ASCII across Android, iOS, Windows, macOS, and Linux; some services may enforce custom symbol rules.',
            'Nota de compatibilidad: el perfil Compatibilidad Universal prioriza ASCII imprimible común en Android, iOS, Windows, macOS y Linux; algunos servicios pueden imponer reglas propias de símbolos.'
          ))}</p>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Gerar Senha', 'Generate Password', 'Generar Contraseña'))}</button>
          </div>
        </form>
        <div id="res-sec-pwd"></div>
      </section>

      <!-- 2. Gerador de Frases-Senha -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Gerador de Frases-Senha', 'Passphrase Generator', 'Generador de Frases de Contraseña'))}</h2>
        <form id="form-sec-phrase">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pp-words">${escapeHtml(L('Quantidade de palavras (3–12)', 'Word count (3–12)', 'Cantidad de palabras (3–12)'))}</label>
              <input id="pp-words" class="form-input" type="number" min="3" max="12" value="4">
            </div>
            <div class="form-group">
              <label class="form-label" for="pp-sep">${escapeHtml(L('Separador', 'Separator', 'Separador'))}</label>
              <input id="pp-sep" class="form-input mono" type="text" maxlength="4" value="-">
            </div>
            <div class="form-group">
              <label class="form-label">${escapeHtml(L('Opções adicionais', 'Additional options', 'Opciones adicionales'))}</label>
              <div style="display:flex; flex-wrap:wrap; gap:12px; padding-top:8px;">
                <label><input type="checkbox" id="pp-num" checked> ${escapeHtml(L('Incluir número', 'Include number', 'Incluir número'))}</label>
                <label><input type="checkbox" id="pp-sym"> ${escapeHtml(L('Incluir símbolo', 'Include symbol', 'Incluir símbolo'))}</label>
                <label><input type="checkbox" id="pp-cap" checked> ${escapeHtml(L('Capitalizar', 'Capitalize', 'Capitalizar'))}</label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">${escapeHtml(L('Gerar Frase-Senha', 'Generate Passphrase', 'Generar Frase de Contraseña'))}</button>
          </div>
        </form>
        <div id="res-sec-phrase"></div>
      </section>

      <!-- 3. Analisador de Força -->
      <section class="panel">
        <h2 style="margin-top:0;">${escapeHtml(L('Analisador de Força de Senhas', 'Password Strength Analyzer', 'Analizador de Fortaleza de Contraseñas'))}</h2>
        <div class="form-group">
          <label class="form-label" for="sa-input">${escapeHtml(L('Digite uma senha para análise local', 'Enter a password for local analysis', 'Escriba una contraseña para análisis local'))}</label>
          <input id="sa-input" class="form-input mono" type="text" autocomplete="off" spellcheck="false" placeholder="${escapeHtml(L('Digite ou cole uma senha para avaliar...', 'Type or paste a password to evaluate...', 'Escriba o pegue una contraseña para evaluar...'))}">
        </div>
        <div id="res-sec-analyze"></div>
        <p class="text-xs text-muted" style="margin:12px 0 0;">${escapeHtml(L(
          'Nota: esta análise é local e estimativa baseada em entropia e padrões conhecidos. Não verifica bases externas de vazamentos nem garante inviolabilidade.',
          'Note: this analysis runs locally and estimates strength from entropy and known patterns. It does not query external breach databases or guarantee invulnerability.',
          'Nota: este análisis es local y estima la fortaleza a partir de la entropía y patrones conocidos. No consulta bases externas de filtraciones ni garantiza inviolabilidad.'
        ))}</p>
      </section>
    </div>
  `;

  const profSel = container.querySelector('#sp-profile');
  const numIn = container.querySelector('#sp-len-num');
  const rangeIn = container.querySelector('#sp-len-range');
  const badge = container.querySelector('#sp-len-badge');
  const countIn = container.querySelector('#sp-count');
  const minSymIn = container.querySelector('#sp-min-sym');
  const exclIn = container.querySelector('#sp-excl');
  const customWrap = container.querySelector('#sp-custom-wrap');
  const customIn = container.querySelector('#sp-custom-chars');
  const upperCb = container.querySelector('#sp-upper');
  const lowerCb = container.querySelector('#sp-lower');
  const numCb = container.querySelector('#sp-num');
  const symCb = container.querySelector('#sp-sym');
  const ambCb = container.querySelector('#sp-amb');
  const charsetPreview = container.querySelector('#sp-charset-preview');

  function getOpts() {
    return {
      length: Number(numIn.value),
      profile: profSel.value,
      upper: upperCb.checked,
      lower: lowerCb.checked,
      numbers: numCb.checked,
      symbols: symCb.checked,
      excludeAmbiguous: ambCb.checked,
      excludeChars: exclIn.value,
      customCharset: customIn.value,
      minSymbols: Number(minSymIn.value) || 0
    };
  }

  function updateCharsetPreview() {
    const { combined } = getEffectiveCharset(getOpts());
    const prefix = L('Caracteres habilitados', 'Enabled characters', 'Caracteres habilitados');
    const noneTxt = L('(nenhum)', '(none)', '(ninguno)');
    charsetPreview.textContent = `${prefix} (${combined.length}): ${combined || noneTxt}`;
  }

  profSel.addEventListener('change', () => {
    const p = PASSWORD_PROFILES[profSel.value];
    customWrap.classList.toggle('hidden', profSel.value !== 'custom');
    if (p && profSel.value !== 'custom') {
      upperCb.checked = p.upper;
      lowerCb.checked = p.lower;
      numCb.checked = p.numbers;
      symCb.checked = p.symbols;
      ambCb.checked = p.excludeAmbiguous;
    }
    updateCharsetPreview();
  });

  function syncLen(val) {
    badge.textContent = `${val} ${charWord(val)}`;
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

  [upperCb, lowerCb, numCb, symCb, ambCb, exclIn, customIn].forEach((el) => el.addEventListener('input', updateCharsetPreview));

  function runPwdGen() {
    const resEl = container.querySelector('#res-sec-pwd');
    try {
      const opts = getOpts();
      const count = Number(countIn.value) || 1;
      const batch = generatePasswordBatch(opts, count);
      const first = batch.items[0];
      const genTitle = L('Senha Gerada (CSPRNG)', 'Generated Password (CSPRNG)', 'Contraseña Generada (CSPRNG)');
      const regenTxt = L('Gerar Nova', 'Generate New', 'Generar Nueva');
      const copyTxt = L('Copiar', 'Copy', 'Copiar');
      const copyAllTxt = batch.items.length > 1
        ? `${L('Copiar Todas', 'Copy All', 'Copiar Todas')} (${batch.items.length})`
        : copyTxt;
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(genTitle)} — ${first.length} / ${opts.length} ${escapeHtml(charWord(opts.length))} • ${batch.entropyBits} bits</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm regen-btn">${escapeHtml(regenTxt)}</button>
              <button type="button" class="btn btn-primary btn-sm copy-all-btn">${escapeHtml(copyAllTxt)}</button>
            </div>
          </div>
          <div style="display:grid; gap:8px; margin-top:8px;">
            ${batch.items.map((pwd) => `
              <div class="history-item" style="background:var(--bg-surface);">
                <span class="mono" style="font-size:1.05rem; word-break:break-all; font-weight:700; color:var(--accent);">${escapeHtml(pwd)}</span>
                <button type="button" class="btn btn-ghost btn-sm copy-one" data-pwd="${escapeHtml(pwd)}">${escapeHtml(copyTxt)}</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      resEl.querySelector('.copy-all-btn').addEventListener('click', () => copyToClipboard(batch.items.join('\n')));
      resEl.querySelector('.regen-btn').addEventListener('click', runPwdGen);
      resEl.querySelectorAll('.copy-one').forEach((b) => b.addEventListener('click', () => copyToClipboard(b.dataset.pwd)));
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
      const opts = {
        wordCount: Number(container.querySelector('#pp-words').value),
        separator: container.querySelector('#pp-sep').value,
        includeNumber: container.querySelector('#pp-num').checked,
        includeSymbol: container.querySelector('#pp-sym').checked,
        capitalize: container.querySelector('#pp-cap').checked
      };
      const phrase = generatePassphrase(opts);
      const entropy = estimatePassphraseEntropy(opts);
      const phraseLbl = L('Frase-Senha Gerada', 'Generated Passphrase', 'Frase de Contraseña Generada');
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(phraseLbl)} (${phrase.length} ${escapeHtml(charWord(phrase.length))} • ~${entropy} bits)</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-secondary btn-sm regen-btn">${escapeHtml(L('Gerar Nova', 'Generate New', 'Generar Nueva'))}</button>
              <button type="button" class="btn btn-primary btn-sm copy-btn">${escapeHtml(L('Copiar', 'Copy', 'Copiar'))}</button>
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

  const saInput = container.querySelector('#sa-input');
  const saRes = container.querySelector('#res-sec-analyze');

  saInput.addEventListener('input', () => {
    const val = saInput.value;
    if (!val) { saRes.innerHTML = ''; return; }
    const r = analyzePasswordStrength(val);
    const scoreLbl = L('Nota de Força', 'Strength Score', 'Puntuación de Fortaleza');
    const levelLabel = r.level;
    const barColor = r.score >= 80 ? 'var(--success)' : r.score >= 60 ? '#60A5FA' : r.score >= 40 ? 'var(--warning)' : 'var(--danger)';
    const boxClass = r.status === 'ok' ? 'success' : r.status === 'fail' ? 'error' : '';
    saRes.innerHTML = `
      <div class="result-box ${boxClass}">
        <div class="result-header">
          <span class="result-label">${escapeHtml(scoreLbl)}</span>
          <span class="badge ${r.status === 'ok' ? 'badge-normative' : r.status === 'warn' ? 'badge-pending' : 'badge-didactic'}">${escapeHtml(levelLabel)}</span>
        </div>
        <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:8px;">
          <span class="mono" style="font-size:2rem; font-weight:800; color:${barColor};">${r.score}/100</span>
          <span class="text-sm text-secondary">${escapeHtml(levelLabel)}</span>
        </div>
        <div style="width:100%; height:10px; background:var(--bg-code); border-radius:999px; overflow:hidden; margin-bottom:14px; border:1px solid var(--border-subtle);" role="progressbar" aria-label="${escapeHtml(scoreLbl)}" aria-valuenow="${r.score}" aria-valuemin="0" aria-valuemax="100">
          <div style="width:${r.score}%; height:100%; background:${barColor}; transition:width 180ms ease;"></div>
        </div>
        <div class="result-grid">
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Comprimento', 'Length', 'Longitud'))}</div><div class="result-metric-value">${r.length}</div></div>
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Entropia Estimada', 'Estimated Entropy', 'Entropía Estimada'))}</div><div class="result-metric-value">${r.entropyBits} bits</div></div>
          <div class="result-metric"><div class="result-metric-label">${escapeHtml(L('Resistência Estimada', 'Estimated Resistance', 'Resistencia Estimada'))}</div><div class="result-metric-value" style="font-size:0.95rem;">${escapeHtml(r.crackEstimate)}</div></div>
        </div>
        ${r.warnings.length ? `<div class="alert alert-warning"><strong>${escapeHtml(L('Alertas:', 'Warnings:', 'Alertas:'))}</strong><ul style="margin:6px 0 0; padding-left:18px;">${r.warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul></div>` : ''}
        ${r.recommendations.length ? `<div class="alert alert-info"><strong>${escapeHtml(L('Recomendações:', 'Recommendations:', 'Recomendaciones:'))}</strong><ul style="margin:6px 0 0; padding-left:18px;">${r.recommendations.map((rec) => `<li>${escapeHtml(rec)}</li>`).join('')}</ul></div>` : ''}
      </div>
    `;
  });

  updateCharsetPreview();
  runPwdGen();

  if (standalone && Object.prototype.hasOwnProperty.call(SECURITY_PANEL_INDEX, initialSub)) {
    const keepIdx = SECURITY_PANEL_INDEX[initialSub];
    container.querySelectorAll('section.panel').forEach((sec, idx) => {
      if (idx !== keepIdx) sec.classList.add('hidden');
    });
  }
}
