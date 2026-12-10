// MERIDIAN Digital — Professional Text Diff Comparator UI (PT-BR / EN-US / ES-ES)
import {
  computeAdvancedDiff,
  filterRowsWithContext,
  formatDiffAsText,
  formatDiffAsHtml
} from './diff-engine.js';
import { escapeHtml, copyToClipboard, showToast } from '../../core/utils.js';
import { getLocale, L as LText } from '../../core/i18n.js';

const ACCEPTED_EXT = '.txt,.md,.json,.csv,.xml,.html,.css,.js,.ts,.py,.java,.c,.cpp,.sql,.log';

function getDiffLabels() {
  const loc = getLocale();
  if (loc === 'en-US') {
    return {
      title: 'Professional Text & Code Diff Comparator',
      subtitle: 'Compare documents, JSON, logs and source code locally with Myers Diff, inline highlights and 3 view modes.',
      panelA: 'Text A — Original',
      panelB: 'Text B — Modified',
      placeholderA: 'Paste or import original text (A)...',
      placeholderB: 'Paste or import modified text (B)...',
      empty: 'Empty',
      lines: 'lines',
      words: 'words',
      chars: 'chars',
      paste: 'Paste',
      copy: 'Copy',
      clear: 'Clear',
      importFile: 'Import file',
      compare: 'Compare',
      swap: 'Swap A ↔ B',
      example: 'Load Example',
      clearAll: 'Clear Both',
      optionsTitle: 'Comparison Options',
      caseSensitive: 'Case sensitive',
      ignoreWhitespace: 'Ignore all whitespace',
      ignoreEdgeSpaces: 'Trim line edges',
      ignoreEmptyLines: 'Ignore empty lines',
      ignoreTabs: 'Ignore tabs',
      ignoreLineEndings: 'Ignore line endings (CRLF/LF)',
      ignoreAccents: 'Ignore accents',
      granularity: 'Inline granularity',
      gLine: 'Line',
      gWord: 'Word',
      gChar: 'Character',
      context: 'Context lines',
      viewSide: 'Side by Side',
      viewUnified: 'Unified',
      viewDiffOnly: 'Only Differences',
      statTotal: 'Lines',
      statAdded: 'Added',
      statRemoved: 'Removed',
      statModified: 'Modified',
      statEqual: 'Identical',
      statChanges: 'Changes',
      statPercent: 'Difference',
      legendAdd: '+ Added',
      legendRem: '− Removed',
      legendMod: '~ Modified',
      legendEq: '= Identical',
      diffNav: (i, n) => `Difference ${i} of ${n}`,
      noDiffs: 'No differences found — texts are identical.',
      prevDiff: 'Previous',
      nextDiff: 'Next',
      copyFull: 'Copy Full Result',
      copyDiffs: 'Copy Diffs Only',
      exportTxt: 'Export TXT',
      exportHtml: 'Export HTML',
      emptyState: 'Enter text in both panels or click "Load Example" to start comparing.',
      fileTooLarge: 'File exceeds the 2 MB browser limit for instant diff.',
      fileLoaded: 'File loaded as plain text.'
    };
  }
  if (loc === 'es-ES') {
    return {
      title: 'Comparador Profesional de Textos y Código',
      subtitle: 'Compare documentos, JSON, registros y código fuente localmente con algoritmo Myers, resaltado en línea y 3 vistas.',
      panelA: 'Texto A — Original',
      panelB: 'Texto B — Modificado',
      placeholderA: 'Pegue o importe el texto original (A)...',
      placeholderB: 'Pegue o importe el texto modificado (B)...',
      empty: 'Vacío',
      lines: 'líneas',
      words: 'palabras',
      chars: 'caracteres',
      paste: 'Pegar',
      copy: 'Copiar',
      clear: 'Limpiar',
      importFile: 'Importar archivo',
      compare: 'Comparar',
      swap: 'Invertir A ↔ B',
      example: 'Cargar Ejemplo',
      clearAll: 'Limpiar Todo',
      optionsTitle: 'Opciones de Comparación',
      caseSensitive: 'Distinguir mayúsculas',
      ignoreWhitespace: 'Ignorar espacios',
      ignoreEdgeSpaces: 'Ignorar espacios al inicio/fin',
      ignoreEmptyLines: 'Ignorar líneas vacías',
      ignoreTabs: 'Ignorar tabulaciones',
      ignoreLineEndings: 'Ignorar saltos (CRLF/LF)',
      ignoreAccents: 'Ignorar acentos',
      granularity: 'Granularidad en línea',
      gLine: 'Línea',
      gWord: 'Palabra',
      gChar: 'Carácter',
      context: 'Líneas de contexto',
      viewSide: 'Lado a lado',
      viewUnified: 'Unificado',
      viewDiffOnly: 'Solo diferencias',
      statTotal: 'Líneas',
      statAdded: 'Añadidas',
      statRemoved: 'Eliminadas',
      statModified: 'Modificadas',
      statEqual: 'Idénticas',
      statChanges: 'Cambios',
      statPercent: 'Diferencia',
      legendAdd: '+ Añadida',
      legendRem: '− Eliminada',
      legendMod: '~ Modificada',
      legendEq: '= Idéntica',
      diffNav: (i, n) => `Diferencia ${i} de ${n}`,
      noDiffs: 'No se encontraron diferencias — los textos son idénticos.',
      prevDiff: 'Anterior',
      nextDiff: 'Siguiente',
      copyFull: 'Copiar Completo',
      copyDiffs: 'Copiar Solo Diferencias',
      exportTxt: 'Exportar TXT',
      exportHtml: 'Exportar HTML',
      emptyState: 'Ingrese texto en ambos paneles o pulse "Cargar Ejemplo" para comenzar.',
      fileTooLarge: 'El archivo supera el límite de 2 MB para comparación instantánea.',
      fileLoaded: 'Archivo cargado como texto plano.'
    };
  }
  return {
    title: 'Comparador Profissional de Textos e Código',
    subtitle: 'Compare documentos, JSON, registros e código-fonte localmente com algoritmo Myers, destaque intra-linha e 3 modos de visualização.',
    panelA: 'Texto A — Original',
    panelB: 'Texto B — Modificado',
    placeholderA: 'Cole ou importe o texto original (A)...',
    placeholderB: 'Cole ou importe o texto modificado (B)...',
    empty: 'Vazio',
    lines: 'linhas',
    words: 'palavras',
    chars: 'caracteres',
    paste: 'Colar',
    copy: 'Copiar',
    clear: 'Limpar',
    importFile: 'Importar arquivo',
    compare: 'Comparar',
    swap: 'Inverter A ↔ B',
    example: 'Inserir Exemplo',
    clearAll: 'Limpar Tudo',
    optionsTitle: 'Opções Avançadas de Comparação',
    caseSensitive: 'Diferenciar maiúsculas/minúsculas',
    ignoreWhitespace: 'Ignorar espaços em branco',
    ignoreEdgeSpaces: 'Ignorar espaços no início/fim',
    ignoreEmptyLines: 'Ignorar linhas vazias',
    ignoreTabs: 'Ignorar tabulações',
    ignoreLineEndings: 'Ignorar quebras (CRLF/LF)',
    ignoreAccents: 'Desconsiderar acentuação',
    granularity: 'Comparação intra-linha',
    gLine: 'Linha',
    gWord: 'Palavra',
    gChar: 'Caractere',
    context: 'Linhas de contexto',
    viewSide: 'Lado a lado',
    viewUnified: 'Unificado',
    viewDiffOnly: 'Apenas diferenças',
    statTotal: 'Linhas',
    statAdded: 'Adicionadas',
    statRemoved: 'Removidas',
    statModified: 'Modificadas',
    statEqual: 'Idênticas',
    statChanges: 'Alterações',
    statPercent: 'Diferença',
    legendAdd: '+ Adicionada',
    legendRem: '− Removida',
    legendMod: '~ Modificada',
    legendEq: '= Idêntica',
    diffNav: (i, n) => `Diferença ${i} de ${n}`,
    noDiffs: 'Nenhuma diferença encontrada — os textos são idênticos.',
    prevDiff: 'Anterior',
    nextDiff: 'Próxima',
    copyFull: 'Copiar Resultado',
    copyDiffs: 'Copiar Só Diferenças',
    exportTxt: 'Exportar TXT',
    exportHtml: 'Exportar HTML',
    emptyState: 'Digite ou cole conteúdo nos painéis acima, ou clique em "Inserir Exemplo" para comparar.',
    fileTooLarge: 'O arquivo excede o limite de 2 MB para comparação instantânea no navegador.',
    fileLoaded: 'Arquivo importado como texto simples.'
  };
}

function renderTokensHtml(tokens) {
  return tokens.map((tok) => {
    const safe = escapeHtml(tok.text);
    if (tok.type === 'added') return `<mark class="diff-tok-add">${safe}</mark>`;
    if (tok.type === 'removed') return `<mark class="diff-tok-rem">${safe}</mark>`;
    return safe;
  }).join('');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateGutter(textarea, gutterEl) {
  const lineCount = Math.max(1, textarea.value.split('\n').length);
  let out = '';
  for (let i = 1; i <= lineCount; i++) out += `${i}\n`;
  gutterEl.textContent = out;
  gutterEl.scrollTop = textarea.scrollTop;
}

function countMetrics(text) {
  const s = String(text ?? '');
  if (!s) return { lines: 0, words: 0, chars: 0, empty: true };
  const lines = s.split(/\r?\n/).length;
  const words = s.trim() ? s.trim().split(/\s+/).length : 0;
  return { lines, words, chars: s.length, empty: false };
}

export function renderProfessionalDiffTool(el) {
  const L = getDiffLabels();
  let viewMode = 'side'; // 'side' | 'unified' | 'diffOnly'
  let lastResult = null;
  let activeDiffPos = 0;

  el.innerHTML = `
    <div class="diff-studio">
      <!-- Diff Studio Pro Header -->
      <section class="diff-studio-hero">
        <div class="diff-studio-hero-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="6" width="18" height="36" rx="4" fill="#15191F" stroke="#F87171" stroke-width="2"/>
            <rect x="26" y="6" width="18" height="36" rx="4" fill="#15191F" stroke="#34D399" stroke-width="2"/>
            <line x1="9" y1="15" x2="17" y2="15" stroke="#F87171" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="9" y1="22" x2="15" y2="22" stroke="#A0A7B2" stroke-width="2" stroke-linecap="round"/>
            <line x1="9" y1="29" x2="17" y2="29" stroke="#F87171" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="31" y1="15" x2="39" y2="15" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="31" y1="22" x2="37" y2="22" stroke="#A0A7B2" stroke-width="2" stroke-linecap="round"/>
            <line x1="31" y1="29" x2="39" y2="29" stroke="#F5CB45" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="diff-studio-hero-copy">
          <div class="diff-studio-kicker">${escapeHtml(LText('ESTÚDIO DE COMPARAÇÃO MERIDIAN', 'MERIDIAN DIFF STUDIO', 'ESTUDIO DE COMPARACIÓN MERIDIAN'))}</div>
          <h2 class="diff-studio-title">${escapeHtml(L.title)}</h2>
          <p class="diff-studio-sub">${escapeHtml(L.subtitle)}</p>
        </div>
        <div class="diff-studio-pills">
          <span class="diff-cap-pill">Myers / LCS</span>
          <span class="diff-cap-pill">${escapeHtml(LText('Diferença na Linha', 'Inline Diff', 'Diferencia en Línea'))}</span>
          <span class="diff-cap-pill">TXT &amp; HTML</span>
        </div>
      </section>

      <!-- Top Action Bar -->
      <div class="diff-toolbar panel">
        <div class="diff-toolbar-left">
          <button type="button" id="diff-run" class="btn btn-primary">${escapeHtml(L.compare)}</button>
          <button type="button" id="diff-swap" class="btn btn-secondary btn-sm">${escapeHtml(L.swap)}</button>
          <button type="button" id="diff-example" class="btn btn-secondary btn-sm">${escapeHtml(L.example)}</button>
          <button type="button" id="diff-clear-all" class="btn btn-ghost btn-sm">${escapeHtml(L.clearAll)}</button>
        </div>
        <div class="diff-view-tabs" role="tablist">
          <button type="button" class="diff-view-btn active" data-view="side">${escapeHtml(L.viewSide)}</button>
          <button type="button" class="diff-view-btn" data-view="unified">${escapeHtml(L.viewUnified)}</button>
          <button type="button" class="diff-view-btn" data-view="diffOnly">${escapeHtml(L.viewDiffOnly)}</button>
        </div>
      </div>

      <!-- Dual Editors -->
      <div class="diff-editors-grid">
        <section class="diff-editor-card">
          <div class="diff-editor-head">
            <div class="diff-editor-title">
              <span class="diff-badge-a">A</span>
              <strong>${escapeHtml(L.panelA)}</strong>
              <span class="diff-empty-pill" id="diff-empty-a">${escapeHtml(L.empty)}</span>
            </div>
            <div class="diff-editor-actions">
              <button type="button" class="btn btn-ghost btn-sm" id="diff-paste-a">${escapeHtml(L.paste)}</button>
              <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
                ${escapeHtml(L.importFile)}
                <input type="file" id="diff-file-a" accept="${ACCEPTED_EXT}" class="hidden">
              </label>
              <button type="button" class="btn btn-ghost btn-sm" id="diff-copy-a">${escapeHtml(L.copy)}</button>
              <button type="button" class="btn btn-ghost btn-sm" id="diff-clear-a">${escapeHtml(L.clear)}</button>
            </div>
          </div>
          <div class="diff-editor-body">
            <pre class="diff-gutter" id="diff-gutter-a" aria-hidden="true">1</pre>
            <textarea id="diff-a" class="diff-textarea mono" spellcheck="false" placeholder="${escapeHtml(L.placeholderA)}"></textarea>
          </div>
          <div class="diff-editor-foot" id="diff-meta-a">0 ${escapeHtml(L.lines)} · 0 ${escapeHtml(L.words)} · 0 ${escapeHtml(L.chars)}</div>
        </section>

        <section class="diff-editor-card">
          <div class="diff-editor-head">
            <div class="diff-editor-title">
              <span class="diff-badge-b">B</span>
              <strong>${escapeHtml(L.panelB)}</strong>
              <span class="diff-empty-pill" id="diff-empty-b">${escapeHtml(L.empty)}</span>
            </div>
            <div class="diff-editor-actions">
              <button type="button" class="btn btn-ghost btn-sm" id="diff-paste-b">${escapeHtml(L.paste)}</button>
              <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
                ${escapeHtml(L.importFile)}
                <input type="file" id="diff-file-b" accept="${ACCEPTED_EXT}" class="hidden">
              </label>
              <button type="button" class="btn btn-ghost btn-sm" id="diff-copy-b">${escapeHtml(L.copy)}</button>
              <button type="button" class="btn btn-ghost btn-sm" id="diff-clear-b">${escapeHtml(L.clear)}</button>
            </div>
          </div>
          <div class="diff-editor-body">
            <pre class="diff-gutter" id="diff-gutter-b" aria-hidden="true">1</pre>
            <textarea id="diff-b" class="diff-textarea mono" spellcheck="false" placeholder="${escapeHtml(L.placeholderB)}"></textarea>
          </div>
          <div class="diff-editor-foot" id="diff-meta-b">0 ${escapeHtml(L.lines)} · 0 ${escapeHtml(L.words)} · 0 ${escapeHtml(L.chars)}</div>
        </section>
      </div>

      <!-- Advanced Options -->
      <details class="panel diff-options-panel">
        <summary class="diff-options-summary">${escapeHtml(L.optionsTitle)}</summary>
        <div class="diff-options-grid">
          <label class="diff-opt"><input type="checkbox" id="opt-case" checked> ${escapeHtml(L.caseSensitive)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-ws"> ${escapeHtml(L.ignoreWhitespace)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-edge"> ${escapeHtml(L.ignoreEdgeSpaces)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-empty"> ${escapeHtml(L.ignoreEmptyLines)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-tabs"> ${escapeHtml(L.ignoreTabs)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-eol" checked> ${escapeHtml(L.ignoreLineEndings)}</label>
          <label class="diff-opt"><input type="checkbox" id="opt-accents"> ${escapeHtml(L.ignoreAccents)}</label>
          <div class="diff-opt-select">
            <label for="opt-gran">${escapeHtml(L.granularity)}</label>
            <select id="opt-gran" class="form-select">
              <option value="word" selected>${escapeHtml(L.gWord)}</option>
              <option value="char">${escapeHtml(L.gChar)}</option>
              <option value="line">${escapeHtml(L.gLine)}</option>
            </select>
          </div>
          <div class="diff-opt-select">
            <label for="opt-ctx">${escapeHtml(L.context)}</label>
            <select id="opt-ctx" class="form-select">
              <option value="0">0</option>
              <option value="2" selected>2</option>
              <option value="5">5</option>
            </select>
          </div>
        </div>
      </details>

      <!-- Results Output -->
      <div id="diff-output-area">
        <div class="panel diff-empty-state">${escapeHtml(L.emptyState)}</div>
      </div>
    </div>
  `;

  const taA = el.querySelector('#diff-a');
  const taB = el.querySelector('#diff-b');
  const gutA = el.querySelector('#diff-gutter-a');
  const gutB = el.querySelector('#diff-gutter-b');
  const metaA = el.querySelector('#diff-meta-a');
  const metaB = el.querySelector('#diff-meta-b');
  const emptyA = el.querySelector('#diff-empty-a');
  const emptyB = el.querySelector('#diff-empty-b');
  const outputArea = el.querySelector('#diff-output-area');

  function syncEditorMeta(ta, gut, metaEl, emptyEl) {
    updateGutter(ta, gut);
    const m = countMetrics(ta.value);
    metaEl.textContent = `${m.lines} ${L.lines} · ${m.words} ${L.words} · ${m.chars} ${L.chars}`;
    emptyEl.classList.toggle('hidden', !m.empty);
  }

  taA.addEventListener('input', () => syncEditorMeta(taA, gutA, metaA, emptyA));
  taB.addEventListener('input', () => syncEditorMeta(taB, gutB, metaB, emptyB));
  taA.addEventListener('scroll', () => { gutA.scrollTop = taA.scrollTop; });
  taB.addEventListener('scroll', () => { gutB.scrollTop = taB.scrollTop; });

  function readOptions() {
    return {
      caseSensitive: el.querySelector('#opt-case').checked,
      ignoreWhitespace: el.querySelector('#opt-ws').checked,
      ignoreEdgeSpaces: el.querySelector('#opt-edge').checked,
      ignoreEmptyLines: el.querySelector('#opt-empty').checked,
      ignoreTabs: el.querySelector('#opt-tabs').checked,
      ignoreLineEndings: el.querySelector('#opt-eol').checked,
      ignoreAccents: el.querySelector('#opt-accents').checked,
      granularity: el.querySelector('#opt-gran').value,
      contextLines: Number(el.querySelector('#opt-ctx').value)
    };
  }

  function renderResult() {
    if (!lastResult) return;
    const { rows, diffIndices, stats, options } = lastResult;
    const displayRows = viewMode === 'diffOnly'
      ? filterRowsWithContext(rows, options.contextLines)
      : rows.map((r, i) => ({ ...r, rowIndex: i }));

    let tableHtml = '';
    if (viewMode === 'unified') {
      const body = displayRows.map((row) => {
        if (row.type === 'separator') {
          return `<tr class="diff-row-sep"><td colspan="4">···</td></tr>`;
        }
        if (row.type === 'equal') {
          return `<tr class="diff-row-eq" data-ri="${row.rowIndex}"><td class="diff-ln">${row.leftLine}</td><td class="diff-ln">${row.rightLine}</td><td class="diff-sym"> </td><td class="diff-code">${escapeHtml(row.left)}</td></tr>`;
        }
        if (row.type === 'removed') {
          return `<tr class="diff-row-rem" data-ri="${row.rowIndex}"><td class="diff-ln">${row.leftLine}</td><td class="diff-ln"></td><td class="diff-sym">−</td><td class="diff-code">${escapeHtml(row.left)}</td></tr>`;
        }
        if (row.type === 'added') {
          return `<tr class="diff-row-add" data-ri="${row.rowIndex}"><td class="diff-ln"></td><td class="diff-ln">${row.rightLine}</td><td class="diff-sym">+</td><td class="diff-code">${escapeHtml(row.right)}</td></tr>`;
        }
        return `
          <tr class="diff-row-rem" data-ri="${row.rowIndex}"><td class="diff-ln">${row.leftLine}</td><td class="diff-ln"></td><td class="diff-sym">−</td><td class="diff-code">${renderTokensHtml(row.leftTokens)}</td></tr>
          <tr class="diff-row-add" data-ri="${row.rowIndex}"><td class="diff-ln"></td><td class="diff-ln">${row.rightLine}</td><td class="diff-sym">+</td><td class="diff-code">${renderTokensHtml(row.rightTokens)}</td></tr>
        `;
      }).join('');
      tableHtml = `
        <div class="diff-table-wrap">
          <table class="diff-table mono">
            <thead><tr><th class="diff-ln">A</th><th class="diff-ln">B</th><th class="diff-sym"></th><th>${escapeHtml(L.viewUnified)}</th></tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      `;
    } else {
      const body = displayRows.map((row) => {
        if (row.type === 'separator') {
          return `<tr class="diff-row-sep"><td colspan="6">···</td></tr>`;
        }
        const leftHtml = row.type === 'modified' ? renderTokensHtml(row.leftTokens) : escapeHtml(row.left);
        const rightHtml = row.type === 'modified' ? renderTokensHtml(row.rightTokens) : escapeHtml(row.right);
        const lCls = row.type === 'removed' || row.type === 'modified' ? 'diff-cell-rem' : '';
        const rCls = row.type === 'added' || row.type === 'modified' ? 'diff-cell-add' : '';
        const lSym = row.type === 'removed' ? '−' : row.type === 'modified' ? '~' : ' ';
        const rSym = row.type === 'added' ? '+' : row.type === 'modified' ? '~' : ' ';
        return `
          <tr class="diff-row-${row.type}" data-ri="${row.rowIndex}">
            <td class="diff-ln">${row.leftLine ?? ''}</td>
            <td class="diff-sym ${lCls}">${lSym}</td>
            <td class="diff-code ${lCls}">${leftHtml}</td>
            <td class="diff-ln">${row.rightLine ?? ''}</td>
            <td class="diff-sym ${rCls}">${rSym}</td>
            <td class="diff-code ${rCls}">${rightHtml}</td>
          </tr>
        `;
      }).join('');
      tableHtml = `
        <div class="diff-table-wrap">
          <table class="diff-table diff-table-side mono">
            <thead><tr><th class="diff-ln">#A</th><th class="diff-sym"></th><th>${escapeHtml(L.panelA)}</th><th class="diff-ln">#B</th><th class="diff-sym"></th><th>${escapeHtml(L.panelB)}</th></tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      `;
    }

    const navHtml = diffIndices.length > 0
      ? `
        <div class="diff-nav-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="diff-prev">↑ ${escapeHtml(L.prevDiff)}</button>
          <span class="diff-nav-label mono" id="diff-nav-label">${escapeHtml(L.diffNav(activeDiffPos + 1, diffIndices.length))}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="diff-next">↓ ${escapeHtml(L.nextDiff)}</button>
        </div>
      `
      : `<div class="diff-identical-banner">${escapeHtml(L.noDiffs)}</div>`;

    outputArea.innerHTML = `
      <section class="panel diff-results-panel">
        <div class="diff-stats-grid">
          <div class="diff-stat"><span class="diff-stat-val mono">${stats.totalLines}</span><span class="diff-stat-lbl">${escapeHtml(L.statTotal)}</span></div>
          <div class="diff-stat add"><span class="diff-stat-val mono">+${stats.added}</span><span class="diff-stat-lbl">${escapeHtml(L.statAdded)}</span></div>
          <div class="diff-stat rem"><span class="diff-stat-val mono">−${stats.removed}</span><span class="diff-stat-lbl">${escapeHtml(L.statRemoved)}</span></div>
          <div class="diff-stat mod"><span class="diff-stat-val mono">~${stats.modified}</span><span class="diff-stat-lbl">${escapeHtml(L.statModified)}</span></div>
          <div class="diff-stat"><span class="diff-stat-val mono">${stats.equal}</span><span class="diff-stat-lbl">${escapeHtml(L.statEqual)}</span></div>
          <div class="diff-stat acc">
            <span class="diff-stat-val mono">${stats.diffPercent}%</span>
            <span class="diff-stat-lbl">${escapeHtml(L.statPercent)}</span>
            <div class="diff-pct-bar"><div class="diff-pct-fill" style="width:${Math.min(100, stats.diffPercent)}%"></div></div>
          </div>
        </div>

        <div class="diff-results-bar">
          <div class="diff-legend">
            <span class="diff-leg add">${escapeHtml(L.legendAdd)}</span>
            <span class="diff-leg rem">${escapeHtml(L.legendRem)}</span>
            <span class="diff-leg mod">${escapeHtml(L.legendMod)}</span>
            <span class="diff-leg eq">${escapeHtml(L.legendEq)}</span>
          </div>
          ${navHtml}
          <div class="diff-export-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="diff-copy-full">${escapeHtml(L.copyFull)}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="diff-copy-only">${escapeHtml(L.copyDiffs)}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="diff-exp-txt">${escapeHtml(L.exportTxt)}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="diff-exp-html">${escapeHtml(L.exportHtml)}</button>
          </div>
        </div>

        ${tableHtml}
      </section>
    `;

    outputArea.querySelector('#diff-copy-full')?.addEventListener('click', () => {
      copyToClipboard(formatDiffAsText(lastResult, false, getLocale()));
    });
    outputArea.querySelector('#diff-copy-only')?.addEventListener('click', () => {
      copyToClipboard(formatDiffAsText(lastResult, true, getLocale()));
    });
    outputArea.querySelector('#diff-exp-txt')?.addEventListener('click', () => {
      downloadFile('meridian-diff.txt', formatDiffAsText(lastResult, false, getLocale()), 'text/plain;charset=utf-8');
    });
    outputArea.querySelector('#diff-exp-html')?.addEventListener('click', () => {
      downloadFile('meridian-diff.html', formatDiffAsHtml(lastResult, null, false, getLocale()), 'text/html;charset=utf-8');
    });

    const jumpToDiff = (nextPos) => {
      if (!diffIndices.length) return;
      activeDiffPos = (nextPos + diffIndices.length) % diffIndices.length;
      const ri = diffIndices[activeDiffPos];
      const lbl = outputArea.querySelector('#diff-nav-label');
      if (lbl) lbl.textContent = L.diffNav(activeDiffPos + 1, diffIndices.length);
      outputArea.querySelectorAll('.diff-row-active').forEach((r) => r.classList.remove('diff-row-active'));
      const target = outputArea.querySelector(`tr[data-ri="${ri}"]`);
      if (target) {
        target.classList.add('diff-row-active');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    outputArea.querySelector('#diff-prev')?.addEventListener('click', () => jumpToDiff(activeDiffPos - 1));
    outputArea.querySelector('#diff-next')?.addEventListener('click', () => jumpToDiff(activeDiffPos + 1));
  }

  function runComparison() {
    lastResult = computeAdvancedDiff(taA.value, taB.value, readOptions());
    activeDiffPos = 0;
    renderResult();
  }

  el.querySelector('#diff-run').addEventListener('click', runComparison);
  el.querySelector('#diff-swap').addEventListener('click', () => {
    const tmp = taA.value;
    taA.value = taB.value;
    taB.value = tmp;
    syncEditorMeta(taA, gutA, metaA, emptyA);
    syncEditorMeta(taB, gutB, metaB, emptyB);
    if (lastResult) runComparison();
  });

  el.querySelector('#diff-example').addEventListener('click', () => {
    taA.value = LText(
      `{\n  "plataforma": "MERIDIAN",\n  "versao": "4.0",\n  "offline": true,\n  "modulos": 14,\n  "motor": "linha-simples"\n}`,
      `{\n  "platform": "MERIDIAN",\n  "version": "4.0",\n  "offline": true,\n  "modules": 14,\n  "diffEngine": "basic-line"\n}`,
      `{\n  "plataforma": "MERIDIAN",\n  "version": "4.0",\n  "sinConexion": true,\n  "modulos": 14,\n  "motor": "linea-basica"\n}`
    );
    taB.value = LText(
      `{\n  "plataforma": "MERIDIAN",\n  "versao": "5.0",\n  "offline": true,\n  "modulos": 14,\n  "motor": "myers-intralinha",\n  "exportacoes": ["txt", "html"]\n}`,
      `{\n  "platform": "MERIDIAN",\n  "version": "5.0",\n  "offline": true,\n  "modules": 14,\n  "diffEngine": "myers-inline",\n  "exports": ["txt", "html"]\n}`,
      `{\n  "plataforma": "MERIDIAN",\n  "version": "5.0",\n  "sinConexion": true,\n  "modulos": 14,\n  "motor": "myers-en-linea",\n  "exportaciones": ["txt", "html"]\n}`
    );
    syncEditorMeta(taA, gutA, metaA, emptyA);
    syncEditorMeta(taB, gutB, metaB, emptyB);
    runComparison();
  });

  el.querySelector('#diff-clear-all').addEventListener('click', () => {
    taA.value = '';
    taB.value = '';
    lastResult = null;
    syncEditorMeta(taA, gutA, metaA, emptyA);
    syncEditorMeta(taB, gutB, metaB, emptyB);
    outputArea.innerHTML = `<div class="panel diff-empty-state">${escapeHtml(L.emptyState)}</div>`;
  });

  el.querySelectorAll('.diff-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      viewMode = btn.dataset.view;
      el.querySelectorAll('.diff-view-btn').forEach((b) => b.classList.toggle('active', b === btn));
      if (lastResult) renderResult();
    });
  });

  el.querySelectorAll('.diff-options-panel input, .diff-options-panel select').forEach((ctrl) => {
    ctrl.addEventListener('change', () => {
      if (lastResult) runComparison();
    });
  });

  const bindSideActions = (side, ta, gut, metaEl, emptyEl) => {
    el.querySelector(`#diff-copy-${side}`).addEventListener('click', () => copyToClipboard(ta.value));
    el.querySelector(`#diff-clear-${side}`).addEventListener('click', () => {
      ta.value = '';
      syncEditorMeta(ta, gut, metaEl, emptyEl);
    });
    el.querySelector(`#diff-paste-${side}`).addEventListener('click', async () => {
      try {
        const clip = await navigator.clipboard.readText();
        ta.value = clip;
        syncEditorMeta(ta, gut, metaEl, emptyEl);
      } catch {
        ta.focus();
      }
    });
    el.querySelector(`#diff-file-${side}`).addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showToast(L.fileTooLarge, 'error');
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        ta.value = String(reader.result ?? '');
        syncEditorMeta(ta, gut, metaEl, emptyEl);
        showToast(`${L.fileLoaded} (${file.name})`, 'success');
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  };

  bindSideActions('a', taA, gutA, metaA, emptyA);
  bindSideActions('b', taB, gutB, metaB, emptyB);

  syncEditorMeta(taA, gutA, metaA, emptyA);
  syncEditorMeta(taB, gutB, metaB, emptyB);
}
