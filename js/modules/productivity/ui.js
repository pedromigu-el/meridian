// MERIDIAN Productivity Module UI
import { calcAge, calcDateDiff, shiftDateDays, calcEventCountdown } from './calc.js';
import { escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { t } from '../../core/i18n.js';

let activeIntervals = [];
export function cleanupProductivityTimers() {
  activeIntervals.forEach((id) => clearInterval(id));
  activeIntervals = [];
}

function formatClockMs(ms) {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60) % 60;
  const hr = Math.floor(totalSec / 3600);
  return `${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export function renderProductivityModule(container, initialSub = '', opts = {}) {
  cleanupProductivityTimers();
  const todayISO = new Date().toISOString().slice(0, 10);
  const standalone = Boolean(opts.standalone);

  container.innerHTML = `
    ${standalone ? '' : `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t('productivity.title'))}</h1>
        <p class="page-subtitle">${escapeHtml(t('productivity.subtitle'))}</p>
      </div>
    </div>`}

    <div style="display:grid; gap:20px;">
      <!-- Idade -->
      <section class="panel">
        <h2 style="margin-top:0;">Calculadora de Idade</h2>
        <form id="form-age">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="age-birth">Data de Nascimento</label>
              <input id="age-birth" class="form-input" type="date" value="1995-05-15">
            </div>
            <div class="form-group">
              <label class="form-label" for="age-ref">Data de Referência</label>
              <input id="age-ref" class="form-input" type="date" value="${todayISO}">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Idade</button></div>
        </form>
        <div id="res-age"></div>
      </section>

      <!-- Diferença entre Datas -->
      <section class="panel">
        <h2 style="margin-top:0;">Diferença entre Datas</h2>
        <form id="form-diff">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="diff-d1">Data Inicial</label>
              <input id="diff-d1" class="form-input" type="date" value="${todayISO}">
            </div>
            <div class="form-group">
              <label class="form-label" for="diff-d2">Data Final</label>
              <input id="diff-d2" class="form-input" type="date" value="${todayISO}">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Diferença</button></div>
        </form>
        <div id="res-diff"></div>
      </section>

      <!-- Adicionar / Subtrair Dias -->
      <section class="panel">
        <h2 style="margin-top:0;">Adicionar ou Subtrair Dias de uma Data</h2>
        <form id="form-shift">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="sh-date">Data Base</label>
              <input id="sh-date" class="form-input" type="date" value="${todayISO}">
            </div>
            <div class="form-group">
              <label class="form-label" for="sh-days">Quantidade de Dias</label>
              <input id="sh-days" class="form-input" type="number" step="1" value="30">
            </div>
            <div class="form-group">
              <label class="form-label" for="sh-op">Operação</label>
              <select id="sh-op" class="form-select">
                <option value="add">Adicionar dias</option>
                <option value="sub">Subtrair dias</option>
              </select>
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">Calcular Nova Data</button></div>
        </form>
        <div id="res-shift"></div>
      </section>

      <!-- Cronômetro -->
      <section class="panel">
        <h2 style="margin-top:0;">Cronômetro</h2>
        <div id="sw-display" class="clock-display">00:00:00.00</div>
        <div class="form-actions" style="justify-content:center;">
          <button type="button" id="sw-start" class="btn btn-primary">Iniciar</button>
          <button type="button" id="sw-lap" class="btn btn-secondary">Volta</button>
          <button type="button" id="sw-reset" class="btn btn-ghost">Zerar</button>
        </div>
        <div id="sw-laps" class="history-list" style="margin-top:12px;"></div>
      </section>

      <!-- Temporizador -->
      <section class="panel">
        <h2 style="margin-top:0;">Temporizador (Contagem Regressiva)</h2>
        <div class="form-grid" style="margin-bottom:14px;">
          <div class="form-group">
            <label class="form-label" for="tm-min">Minutos</label>
            <input id="tm-min" class="form-input" type="number" min="0" max="999" value="1">
          </div>
          <div class="form-group">
            <label class="form-label" for="tm-sec">Segundos</label>
            <input id="tm-sec" class="form-input" type="number" min="0" max="59" value="0">
          </div>
        </div>
        <div id="tm-display" class="clock-display">00:01:00.00</div>
        <div class="form-actions" style="justify-content:center;">
          <button type="button" id="tm-start" class="btn btn-primary">Iniciar Temporizador</button>
          <button type="button" id="tm-reset" class="btn btn-ghost">Reiniciar</button>
        </div>
      </section>

      <!-- Cronômetros Múltiplos -->
      <section class="panel">
        <h2 style="margin-top:0;">Cronômetros Múltiplos</h2>
        <div class="form-grid" style="margin-bottom:12px;">
          <div class="form-group">
            <label class="form-label" for="msw-name">Nome do novo cronômetro</label>
            <input id="msw-name" class="form-input" type="text" placeholder="Ex: Ensaio Motor 1">
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="button" id="msw-add" class="btn btn-primary">+ Criar Cronômetro</button>
          </div>
        </div>
        <div id="msw-list" class="card-grid"></div>
      </section>

      <!-- Contagem Regressiva por Eventos -->
      <section class="panel">
        <h2 style="margin-top:0;">Contagem Regressiva por Eventos</h2>
        <form id="form-evt">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="evt-name">Nome do Evento</label>
              <input id="evt-name" class="form-input" type="text" placeholder="Ex: Manutenção Preventiva" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="evt-date">Data</label>
              <input id="evt-date" class="form-input" type="date" value="${todayISO}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="evt-time">Horário</label>
              <input id="evt-time" class="form-input" type="time" value="18:00" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="evt-desc">Descrição (opcional)</label>
              <input id="evt-desc" class="form-input" type="text" placeholder="Detalhes...">
            </div>
          </div>
          <div class="form-actions"><button type="submit" class="btn btn-primary">+ Adicionar Evento</button></div>
        </form>
        <div id="evt-list" class="card-grid" style="margin-top:14px;"></div>
      </section>
    </div>
  `;

  // Age
  container.querySelector('#form-age').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-age');
    try {
      const r = calcAge(container.querySelector('#age-birth').value, container.querySelector('#age-ref').value);
      const txt = `${r.years} anos, ${r.months} meses e ${r.days} dias (${r.totalDays} dias no total)`;
      resEl.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Idade Exata</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value" style="font-size:1.35rem;">${escapeHtml(txt)}</div></div>`;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  // Diff
  container.querySelector('#form-diff').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-diff');
    try {
      const r = calcDateDiff(container.querySelector('#diff-d1').value, container.querySelector('#diff-d2').value);
      const txt = `${r.diffDays} dias (${r.weeks} semanas e ${r.remDays} dias)`;
      resEl.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Diferença</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value" style="font-size:1.35rem;">${escapeHtml(txt)}</div></div>`;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(txt));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  // Shift
  container.querySelector('#form-shift').addEventListener('submit', (e) => {
    e.preventDefault();
    const resEl = container.querySelector('#res-shift');
    try {
      const days = Number(container.querySelector('#sh-days').value);
      const delta = container.querySelector('#sh-op').value === 'sub' ? -Math.abs(days) : Math.abs(days);
      const iso = shiftDateDays(container.querySelector('#sh-date').value, delta);
      const br = iso.split('-').reverse().join('/');
      resEl.innerHTML = `<div class="result-box success"><div class="result-header"><span class="result-label">Data Resultante</span><button type="button" class="btn btn-secondary btn-sm copy-btn">Copiar</button></div><div class="result-value">${escapeHtml(br)}</div></div>`;
      resEl.querySelector('.copy-btn').addEventListener('click', () => copyToClipboard(br));
    } catch (err) {
      resEl.innerHTML = `<div class="result-box error">${escapeHtml(err.message)}</div>`;
    }
  });

  // Stopwatch
  let swRunning = false;
  let swElapsed = 0;
  let swStartTs = 0;
  let swTimer = null;
  let laps = [];
  const swDisp = container.querySelector('#sw-display');
  const swBtn = container.querySelector('#sw-start');
  const swLaps = container.querySelector('#sw-laps');

  swBtn.addEventListener('click', () => {
    if (!swRunning) {
      swRunning = true;
      swStartTs = performance.now() - swElapsed;
      swBtn.textContent = 'Pausar';
      swTimer = setInterval(() => {
        swElapsed = performance.now() - swStartTs;
        swDisp.textContent = formatClockMs(swElapsed);
      }, 33);
      activeIntervals.push(swTimer);
    } else {
      swRunning = false;
      clearInterval(swTimer);
      swBtn.textContent = 'Continuar';
    }
  });

  container.querySelector('#sw-lap').addEventListener('click', () => {
    if (swElapsed <= 0) return;
    laps.unshift(formatClockMs(swElapsed));
    swLaps.innerHTML = laps.map((l, idx) => `<div class="history-item"><span>Volta #${laps.length - idx}</span><strong class="mono">${l}</strong></div>`).join('');
  });

  container.querySelector('#sw-reset').addEventListener('click', () => {
    swRunning = false;
    clearInterval(swTimer);
    swElapsed = 0;
    laps = [];
    swDisp.textContent = '00:00:00.00';
    swBtn.textContent = 'Iniciar';
    swLaps.innerHTML = '';
  });

  // Timer
  let tmRunning = false;
  let tmRemainingMs = 60000;
  let tmEndTs = 0;
  let tmInterval = null;
  const tmDisp = container.querySelector('#tm-display');
  const tmBtn = container.querySelector('#tm-start');

  function readTimerInputMs() {
    const m = Math.max(0, Number(container.querySelector('#tm-min').value) || 0);
    const s = Math.max(0, Math.min(59, Number(container.querySelector('#tm-sec').value) || 0));
    return (m * 60 + s) * 1000;
  }

  tmBtn.addEventListener('click', () => {
    if (!tmRunning) {
      if (tmRemainingMs <= 0) tmRemainingMs = readTimerInputMs();
      if (tmRemainingMs <= 0) return showToast('Defina um tempo maior que zero.', 'error');
      tmRunning = true;
      tmEndTs = performance.now() + tmRemainingMs;
      tmBtn.textContent = 'Pausar';
      tmInterval = setInterval(() => {
        tmRemainingMs = Math.max(0, tmEndTs - performance.now());
        tmDisp.textContent = formatClockMs(tmRemainingMs);
        if (tmRemainingMs <= 0) {
          tmRunning = false;
          clearInterval(tmInterval);
          tmBtn.textContent = 'Iniciar Temporizador';
          showToast('Temporizador concluído!', 'success');
        }
      }, 50);
      activeIntervals.push(tmInterval);
    } else {
      tmRunning = false;
      clearInterval(tmInterval);
      tmBtn.textContent = 'Continuar';
    }
  });

  container.querySelector('#tm-reset').addEventListener('click', () => {
    tmRunning = false;
    clearInterval(tmInterval);
    tmRemainingMs = readTimerInputMs();
    tmDisp.textContent = formatClockMs(tmRemainingMs);
    tmBtn.textContent = 'Iniciar Temporizador';
  });

  // Cronômetros Múltiplos
  let multiSw = [
    { id: 1, name: 'Cronômetro 1', elapsed: 0, running: false, startTs: 0 }
  ];
  let nextSwId = 2;
  const mswList = container.querySelector('#msw-list');

  function renderMultiSw() {
    mswList.innerHTML = multiSw.map((sw) => `
      <div class="panel" style="padding:14px; background:var(--bg-input);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong>${escapeHtml(sw.name)}</strong>
          <button type="button" class="btn btn-ghost btn-sm msw-del" data-id="${sw.id}">✕</button>
        </div>
        <div class="mono msw-time" data-id="${sw.id}" style="font-size:1.5rem; font-weight:700; color:var(--accent); margin-bottom:10px;">${formatClockMs(sw.elapsed)}</div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-primary btn-sm msw-toggle" data-id="${sw.id}">${sw.running ? 'Pausar' : 'Iniciar'}</button>
          <button type="button" class="btn btn-secondary btn-sm msw-reset" data-id="${sw.id}">Zerar</button>
        </div>
      </div>
    `).join('');

    mswList.querySelectorAll('.msw-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sw = multiSw.find((x) => x.id === Number(btn.dataset.id));
        if (!sw) return;
        if (!sw.running) {
          sw.running = true;
          sw.startTs = performance.now() - sw.elapsed;
        } else {
          sw.running = false;
          sw.elapsed = performance.now() - sw.startTs;
        }
        renderMultiSw();
      });
    });

    mswList.querySelectorAll('.msw-reset').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sw = multiSw.find((x) => x.id === Number(btn.dataset.id));
        if (!sw) return;
        sw.running = false;
        sw.elapsed = 0;
        renderMultiSw();
      });
    });

    mswList.querySelectorAll('.msw-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        multiSw = multiSw.filter((x) => x.id !== Number(btn.dataset.id));
        renderMultiSw();
      });
    });
  }

  container.querySelector('#msw-add').addEventListener('click', () => {
    const nameIn = container.querySelector('#msw-name');
    const name = nameIn.value.trim() || `Cronômetro ${nextSwId}`;
    multiSw.push({ id: nextSwId++, name, elapsed: 0, running: false, startTs: 0 });
    nameIn.value = '';
    renderMultiSw();
  });

  renderMultiSw();
  const mswTick = setInterval(() => {
    multiSw.forEach((sw) => {
      if (sw.running) {
        sw.elapsed = performance.now() - sw.startTs;
        const el = mswList.querySelector(`.msw-time[data-id="${sw.id}"]`);
        if (el) el.textContent = formatClockMs(sw.elapsed);
      }
    });
  }, 50);
  activeIntervals.push(mswTick);

  // Contagem Regressiva por Eventos (LocalStorage)
  const EVT_KEY = 'meridian_v1_events';
  function loadEvents() {
    try { return JSON.parse(localStorage.getItem(EVT_KEY) || '[]'); } catch { return []; }
  }
  function saveEvents(evts) {
    localStorage.setItem(EVT_KEY, JSON.stringify(evts));
  }

  const evtList = container.querySelector('#evt-list');
  function renderEvents() {
    const evts = loadEvents();
    if (!evts.length) {
      evtList.innerHTML = '<div class="text-secondary text-sm">Nenhum evento salvo. Crie um evento acima para acompanhar a contagem regressiva.</div>';
      return;
    }
    const now = new Date();
    evtList.innerHTML = evts.map((ev) => {
      const c = calcEventCountdown(ev.targetISO, now);
      return `
        <div class="panel" style="padding:14px; background:var(--bg-input);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <div>
              <strong>${escapeHtml(ev.name)}</strong>
              ${ev.desc ? `<div class="text-xs text-secondary">${escapeHtml(ev.desc)}</div>` : ''}
            </div>
            <button type="button" class="btn btn-ghost btn-sm evt-del" data-id="${ev.id}">✕</button>
          </div>
          <div class="mono" style="font-size:1.25rem; font-weight:700; color:${c.isPast ? 'var(--text-muted)' : 'var(--accent)'}; margin:8px 0;">
            ${c.isPast ? 'Encerrado há ' : ''}${c.days}d ${String(c.hours).padStart(2, '0')}h ${String(c.minutes).padStart(2, '0')}m ${String(c.seconds).padStart(2, '0')}s
          </div>
          <div class="text-xs text-muted">${escapeHtml(ev.targetISO.replace('T', ' '))}</div>
        </div>
      `;
    }).join('');

    evtList.querySelectorAll('.evt-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        saveEvents(loadEvents().filter((x) => x.id !== btn.dataset.id));
        renderEvents();
      });
    });
  }

  container.querySelector('#form-evt').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = container.querySelector('#evt-name').value.trim();
    const date = container.querySelector('#evt-date').value;
    const time = container.querySelector('#evt-time').value;
    const desc = container.querySelector('#evt-desc').value.trim();
    if (!name || !date || !time) return;
    const evts = loadEvents();
    evts.push({ id: String(Date.now()), name, targetISO: `${date}T${time}:00`, desc });
    saveEvents(evts);
    container.querySelector('#evt-name').value = '';
    container.querySelector('#evt-desc').value = '';
    renderEvents();
    showToast('Evento adicionado à contagem regressiva.', 'success');
  });

  renderEvents();
  activeIntervals.push(setInterval(renderEvents, 1000));

  if (standalone && initialSub) {
    const panels = container.querySelectorAll('section.panel');
    const keepMap = {
      age: [0],
      datediff: [1],
      dateshift: [2],
      stopwatch: [3, 4, 5],
      events: [6]
    };
    const keep = keepMap[initialSub];
    if (keep) {
      panels.forEach((sec, idx) => {
        if (!keep.includes(idx)) sec.classList.add('hidden');
      });
    }
  }
}
