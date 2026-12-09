// MERIDIAN General Calculators UI
import { evalBasicExpression, calcPercentage, calcCompoundInterest, calcRuleOfThree } from './calc.js';
import { formatNumber, escapeHtml, copyToClipboard } from '../../core/utils.js';
import { t } from '../../core/i18n.js';
import { storage } from '../../core/storage.js';

const GENERAL_PANEL_INDEX = { standard: 0, percentage: 1, compound: 2, rule3: 3 };

export function renderGeneralModule(container, initialSub = '', opts = {}) {
  const standalone = Boolean(opts.standalone);
  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('general.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('general.subtitle'))}</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <!-- Calculadora Padrão -->
      <section class="panel">
        <h2 style="margin-top:0;">Calculadora Padrão</h2>
        <div class="std-calc">
          <div class="std-calc-display">
            <div id="calc-expr" class="std-calc-expr"></div>
            <div id="calc-val" class="std-calc-val">0</div>
          </div>
          <div class="std-calc-keys" id="calc-keys">
            <button type="button" class="calc-key op" data-k="C">C</button>
            <button type="button" class="calc-key op" data-k="BS">⌫</button>
            <button type="button" class="calc-key op" data-k="(">(</button>
            <button type="button" class="calc-key op" data-k=")">)</button>
            <button type="button" class="calc-key" data-k="7">7</button>
            <button type="button" class="calc-key" data-k="8">8</button>
            <button type="button" class="calc-key" data-k="9">9</button>
            <button type="button" class="calc-key op" data-k="/">÷</button>
            <button type="button" class="calc-key" data-k="4">4</button>
            <button type="button" class="calc-key" data-k="5">5</button>
            <button type="button" class="calc-key" data-k="6">6</button>
            <button type="button" class="calc-key op" data-k="*">×</button>
            <button type="button" class="calc-key" data-k="1">1</button>
            <button type="button" class="calc-key" data-k="2">2</button>
            <button type="button" class="calc-key" data-k="3">3</button>
            <button type="button" class="calc-key op" data-k="-">−</button>
            <button type="button" class="calc-key" data-k="0">0</button>
            <button type="button" class="calc-key" data-k=".">.</button>
            <button type="button" class="calc-key eq" data-k="=">=</button>
            <button type="button" class="calc-key op" data-k="+">+</button>
          </div>
          <div style="margin-top:10px; text-align:right;">
            <button type="button" id="calc-copy-btn" class="btn btn-secondary btn-sm">Copiar Resultado</button>
          </div>
        </div>
      </section>

      <!-- Porcentagem -->
      <section class="panel">
        <h2 style="margin-top:0;">Calculadora de Porcentagem</h2>
        <form id="form-pct">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="pct-mode">Operação</label>
              <select id="pct-mode" class="form-select">
                <option value="of">Quanto é A% de B?</option>
                <option value="what-pct">A é quantos % de B?</option>
                <option value="increase">Acréscimo de A% sobre B</option>
                <option value="decrease">Desconto de A% sobre B</option>
                <option value="variation">Variação percentual de A para B</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="pct-a">Valor A</label>
              <input id="pct-a" class="form-input" type="number" step="any" value="15">
            </div>
            <div class="form-group">
              <label class="form-label" for="pct-b">Valor B</label>
              <input id="pct-b" class="form-input" type="number" step="any" value="200">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Porcentagem</button></div>
        </form>
        <div id="res-pct"></div>
      </section>

      <!-- Juros Compostos -->
      <section class="panel">
        <h2 style="margin-top:0;">Juros Compostos</h2>
        <form id="form-comp">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="cmp-p">Capital Inicial <span class="form-unit">R$</span></label>
              <input id="cmp-p" class="form-input" type="number" step="any" value="1000">
            </div>
            <div class="form-group">
              <label class="form-label" for="cmp-pmt">Aporte por Período <span class="form-unit">R$</span></label>
              <input id="cmp-pmt" class="form-input" type="number" step="any" value="200">
            </div>
            <div class="form-group">
              <label class="form-label" for="cmp-r">Taxa por Período <span class="form-unit">%</span></label>
              <input id="cmp-r" class="form-input" type="number" step="any" value="1">
            </div>
            <div class="form-group">
              <label class="form-label" for="cmp-n">Períodos <span class="form-unit">meses</span></label>
              <input id="cmp-n" class="form-input" type="number" step="1" value="12">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Simular Juros Compostos</button></div>
        </form>
        <div id="res-comp"></div>
      </section>

      <!-- Regra de Três -->
      <section class="panel">
        <h2 style="margin-top:0;">Regra de Três Simples</h2>
        <form id="form-r3">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="r3-a">Valor A (está para B)</label>
              <input id="r3-a" class="form-input" type="number" step="any" value="10">
            </div>
            <div class="form-group">
              <label class="form-label" for="r3-b">Valor B</label>
              <input id="r3-b" class="form-input" type="number" step="any" value="250">
            </div>
            <div class="form-group">
              <label class="form-label" for="r3-c">Valor C (está para X)</label>
              <input id="r3-c" class="form-input" type="number" step="any" value="16">
            </div>
            <div class="form-group">
              <label class="form-label" for="r3-inv">Proporcionalidade</label>
              <select id="r3-inv" class="form-select">
                <option value="false">Diretamente proporcional</option>
                <option value="true">Inversamente proporcional</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular X</button></div>
        </form>
        <div id="res-r3"></div>
      </section>
    </div>
  `;

  // Standard Calculator logic
  let expr = '';
  const exprEl = container.querySelector('#calc-expr');
  const valEl = container.querySelector('#calc-val');

  container.querySelector('#calc-keys').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-k]');
    if (!btn) return;
    const k = btn.dataset.k;
    if (k === 'C') {
      expr = '';
      exprEl.textContent = '';
      valEl.textContent = '0';
    } else if (k === 'BS') {
      expr = expr.slice(0, -1);
      valEl.textContent = expr || '0';
    } else if (k === '=') {
      try {
        const res = evalBasicExpression(expr);
        exprEl.textContent = `${expr} =`;
        expr = String(res);
        valEl.textContent = formatNumber(res, 8);
        storage.addHistory('gen-standard', `${exprEl.textContent} ${valEl.textContent}`);
      } catch (err) {
        valEl.textContent = 'Erro';
        exprEl.textContent = err.message;
      }
    } else {
      expr += k;
      valEl.textContent = expr;
    }
  });

  container.querySelector('#calc-copy-btn').addEventListener('click', () => {
    copyToClipboard(valEl.textContent);
  });

  // Percentage
  container.querySelector('#form-pct').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-pct');
    try {
      const r = calcPercentage({
        mode: container.querySelector('#pct-mode').value,
        a: container.querySelector('#pct-a').value,
        b: container.querySelector('#pct-b').value
      });
      const txt = `${formatNumber(r.value, 4)}${r.unit || ''}`;
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">${escapeHtml(r.label)}</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button>
          </div>
          <div class="result-value">${escapeHtml(txt)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
      storage.addHistory('gen-percent', `${r.label} = ${txt}`);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  // Compound Interest
  container.querySelector('#form-comp').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-comp');
    try {
      const r = calcCompoundInterest({
        principal: container.querySelector('#cmp-p').value,
        monthlyContribution: container.querySelector('#cmp-pmt').value,
        ratePct: container.querySelector('#cmp-r').value,
        periods: container.querySelector('#cmp-n').value
      });
      const txt = `R$ ${formatNumber(r.amount, 2)}`;
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Montante Final</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button>
          </div>
          <div class="result-value">${txt}</div>
          <div class="result-grid">
            <div class="result-metric"><div class="result-metric-label">Total Investido</div><div class="result-metric-value">R$ ${formatNumber(r.totalInvested, 2)}</div></div>
            <div class="result-metric"><div class="result-metric-label">Juros Acumulados</div><div class="result-metric-value">R$ ${formatNumber(r.totalInterest, 2)}</div></div>
          </div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
      storage.addHistory('gen-compound', `Montante: ${txt}`);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  // Rule of Three
  container.querySelector('#form-r3').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-r3');
    try {
      const r = calcRuleOfThree({
        a: container.querySelector('#r3-a').value,
        b: container.querySelector('#r3-b').value,
        c: container.querySelector('#r3-c').value,
        inverse: container.querySelector('#r3-inv').value === 'true'
      });
      const txt = formatNumber(r.x, 4);
      resEl.innerHTML = `
        <div class="result-box success">
          <div class="result-header">
            <span class="result-label">Valor de X</span>
            <button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button>
          </div>
          <div class="result-value">${txt}</div>
          <div class="formula-bar">${escapeHtml(r.formula)}</div>
        </div>
      `;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
      storage.addHistory('gen-rule3', `X = ${txt}`);
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  if (standalone && Object.prototype.hasOwnProperty.call(GENERAL_PANEL_INDEX, initialSub)) {
    const keepIdx = GENERAL_PANEL_INDEX[initialSub];
    container.querySelectorAll('section.panel').forEach((sec, idx) => {
      if (idx !== keepIdx) sec.classList.add('hidden');
    });
  }
}
