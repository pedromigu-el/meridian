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
import { t, getLocale } from '../../core/i18n.js';

const SECURITY_PANEL_INDEX = { passwords: 0, passphrases: 1, analyzer: 2 };

export function renderSecurityModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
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
          <h2 style="margin:0;">Gerador Avançado de Senhas (1 a 120 caracteres)</h2>
          <span class="badge badge-normative">CSPRNG • crypto.getRandomValues()</span>
        </div>

        <form id="form-sec-pwd">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="sp-profile">Perfil de Caracteres</label>
              <select id="sp-profile" class="form-select">
                <option value="universal" selected>Compatibilidade Universal (ASCII comum)</option>
                <option value="alphanumeric">Alfanumérico (A-Z, a-z, 0-9)</option>
                <option value="easy">Fácil Digitação (sem ambíguos)</option>
                <option value="max">Máxima Complexidade (ASCII completo)</option>
                <option value="custom">Personalizado</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-len-num">Comprimento exato <span class="form-unit" id="sp-len-badge">16 caracteres</span></label>
              <input id="sp-len-num" class="form-input mono" type="number" min="1" max="120" value="16">
              <input id="sp-len-range" type="range" min="1" max="120" value="16" aria-label="Controle deslizante de comprimento">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-count">Quantidade em lote (1–20)</label>
              <input id="sp-count" class="form-input mono" type="number" min="1" max="20" value="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-min-sym">Mínimo de símbolos</label>
              <input id="sp-min-sym" class="form-input mono" type="number" min="0" max="30" value="0">
            </div>
            <div class="form-group">
              <label class="form-label" for="sp-excl">Excluir caracteres específicos</label>
              <input id="sp-excl" class="form-input mono" type="text" placeholder="Ex: {}[]~">
            </div>
            <div class="form-group hidden" id="sp-custom-wrap">
              <label class="form-label" for="sp-custom-chars">Conjunto personalizado (ASCII)</label>
              <input id="sp-custom-chars" class="form-input mono" type="text" placeholder="Ex: ABCDEF0123456789!@#">
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:14px; margin-top:12px;">
            <label><input type="checkbox" id="sp-upper" checked> Maiúsculas (A-Z)</label>
            <label><input type="checkbox" id="sp-lower" checked> Minúsculas (a-z)</label>
            <label><input type="checkbox" id="sp-num" checked> Números (0-9)</label>
            <label><input type="checkbox" id="sp-sym" checked> Símbolos</label>
            <label><input type="checkbox" id="sp-amb"> Excluir ambíguos (O, 0, I, l, 1, |)</label>
          </div>

          <div id="sp-charset-preview" class="formula-bar" style="margin-top:12px; word-break:break-all; font-size:0.78rem;"></div>
          <p class="text-xs text-muted" style="margin:6px 0 0;">Nota de compatibilidade: o perfil Compatibilidade Universal prioriza ASCII imprimível comum em Android, iOS, Windows, macOS e Linux; alguns serviços podem impor regras próprias de símbolos.</p>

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
        <p class="text-xs text-muted" style="margin:12px 0 0;">Nota: esta análise é local e estimativa baseada em entropia e padrões conhecidos. Não verifica bases externas de vazamentos nem garante inviolabilidade.</p>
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
    charsetPreview.textContent = `Caracteres habilitados (${combined.length}): ${combined || '(nenhum)'}`;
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

  [upperCb, lowerCb, numCb, symCb, ambCb, exclIn, customIn].forEach((el) => el.addEventListener('input', updateCharsetPreview));

  function runPwdGen() {
    const resEl = container.querySelector('#res-sec-pwd');
    try {
      const opts = getOpts();
      const count = Number(countIn.value) || 1;
      const batch = generatePasswordBatch(opts, count);
      const first = batch.items[0];
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Senha Gerada (CSPRNG) — ${first.length} / ${opts.length} caracteres • ${batch.entropyBits} bits</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm regen-btn">Gerar Nova</button>
              <button type="button" class="btn btn-primary btn-sm copy-all-btn">${batch.items.length > 1 ? `Copiar Todas (${batch.items.length})` : 'Copiar'}</button>
            </div>
          </div>
          <div style="display:grid; gap:8px; margin-top:8px;">
            ${batch.items.map((pwd) => `
              <div class="history-item" style="background:var(--bg-surface);">
                <span class="mono" style="font-size:1.05rem; word-break:break-all; font-weight:700; color:var(--accent);">${escapeHtml(pwd)}</span>
                <button type="button" class="btn btn-ghost btn-sm copy-one" data-pwd="${escapeHtml(pwd)}">Copiar</button>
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
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Frase-Senha Gerada (${phrase.length} caracteres • ~${entropy} bits)</span>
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

  const saInput = container.querySelector('#sa-input');
  const saRes = container.querySelector('#res-sec-analyze');
  const LEVEL_I18N = {
    'pt-BR': { extremelyWeak: 'Extremamente fraca', weak: 'Fraca', moderate: 'Moderada', strong: 'Forte', veryStrong: 'Muito forte', excellent: 'Excelente', scoreLbl: 'Nota de Força' },
    'en-US': { extremelyWeak: 'Extremely Weak', weak: 'Weak', moderate: 'Moderate', strong: 'Strong', veryStrong: 'Very Strong', excellent: 'Excellent', scoreLbl: 'Strength Score' },
    'es-ES': { extremelyWeak: 'Extremadamente débil', weak: 'Débil', moderate: 'Moderada', strong: 'Fuerte', veryStrong: 'Muy fuerte', excellent: 'Excelente', scoreLbl: 'Puntuación' }
  };

  saInput.addEventListener('input', () => {
    const val = saInput.value;
    if (!val) { saRes.innerHTML = ''; return; }
    const r = analyzePasswordStrength(val);
    const loc = LEVEL_I18N[getLocale()] || LEVEL_I18N['pt-BR'];
    const levelLabel = loc[r.levelKey] || r.level;
    const barColor = r.score >= 80 ? 'var(--success)' : r.score >= 60 ? '#60A5FA' : r.score >= 40 ? 'var(--warning)' : 'var(--danger)';
    const boxClass = r.status === 'ok' ? 'success' : r.status === 'fail' ? 'error' : '';
    saRes.innerHTML = `
      <div class="result-box ${boxClass}">
        <div class="result-header">
          <span class="result-label">${escapeHtml(loc.scoreLbl)}</span>
          <span class="badge ${r.status === 'ok' ? 'badge-normative' : r.status === 'warn' ? 'badge-pending' : 'badge-didactic'}">${escapeHtml(levelLabel)}</span>
        </div>
        <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:8px;">
          <span class="mono" style="font-size:2rem; font-weight:800; color:${barColor};">${r.score}/100</span>
          <span class="text-sm text-secondary">${escapeHtml(levelLabel)}</span>
        </div>
        <div style="width:100%; height:10px; background:var(--bg-code); border-radius:999px; overflow:hidden; margin-bottom:14px; border:1px solid var(--border-subtle);" role="progressbar" aria-valuenow="${r.score}" aria-valuemin="0" aria-valuemax="100">
          <div style="width:${r.score}%; height:100%; background:${barColor}; transition:width 180ms ease;"></div>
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

  updateCharsetPreview();
  runPwdGen();

  if (standalone && Object.prototype.hasOwnProperty.call(SECURITY_PANEL_INDEX, initialSub)) {
    const keepIdx = SECURITY_PANEL_INDEX[initialSub];
    container.querySelectorAll('section.panel').forEach((sec, idx) => {
      if (idx !== keepIdx) sec.classList.add('hidden');
    });
  }
}
