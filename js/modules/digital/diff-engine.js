// MERIDIAN Digital — Professional Local Diff Engine (Myers/LCS + Inline Word/Char Diff + Exporters)
// 100% offline, zero external dependencies, safe for large texts & XSS-free.
import { L, getLocale } from '../../core/i18n.js';

export const DEFAULT_DIFF_OPTIONS = {
  caseSensitive: true,
  ignoreWhitespace: false,
  ignoreEdgeSpaces: false,
  ignoreEmptyLines: false,
  ignoreTabs: false,
  ignoreLineEndings: true,
  ignoreAccents: false,
  granularity: 'word', // 'line' | 'word' | 'char'
  contextLines: 2
};

function normalizeString(str, opts) {
  let s = String(str ?? '');
  if (opts.ignoreTabs) s = s.replace(/\t/g, ' ');
  if (opts.ignoreEdgeSpaces) s = s.trim();
  if (opts.ignoreWhitespace) s = s.replace(/\s+/g, '');
  if (opts.ignoreAccents) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (!opts.caseSensitive) s = s.toLowerCase();
  return s;
}

function splitLines(text, ignoreLineEndings) {
  const raw = String(text ?? '');
  if (raw === '') return [];
  if (ignoreLineEndings) {
    return raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  }
  return raw.split('\n');
}

// Myers O((N+M)D) shortest edit script on arrays of normalized keys
function myersDiff(aKeys, bKeys, maxD = 2500) {
  const n = aKeys.length;
  const m = bKeys.length;
  const max = Math.min(n + m, maxD);
  const offset = max;
  const v = new Int32Array(2 * max + 1);
  const trace = [];

  for (let d = 0; d <= max; d++) {
    trace.push(v.slice());
    for (let k = -d; k <= d; k += 2) {
      let x;
      if (k === -d || (k !== d && v[k - 1 + offset] < v[k + 1 + offset])) {
        x = v[k + 1 + offset];
      } else {
        x = v[k - 1 + offset] + 1;
      }
      let y = x - k;
      while (x < n && y < m && aKeys[x] === bKeys[y]) {
        x++;
        y++;
      }
      v[k + offset] = x;
      if (x >= n && y >= m) {
        return backtrackMyers(trace, aKeys, bKeys, d, offset);
      }
    }
  }

  // Fallback for extremely divergent large files: linear aligned diff
  const ops = [];
  const common = Math.min(n, m);
  for (let i = 0; i < common; i++) {
    if (aKeys[i] === bKeys[i]) ops.push({ type: 'equal', ai: i, bi: i });
    else {
      ops.push({ type: 'removed', ai: i, bi: -1 });
      ops.push({ type: 'added', ai: -1, bi: i });
    }
  }
  for (let i = common; i < n; i++) ops.push({ type: 'removed', ai: i, bi: -1 });
  for (let i = common; i < m; i++) ops.push({ type: 'added', ai: -1, bi: i });
  return ops;
}

function backtrackMyers(trace, aKeys, bKeys, dFinal, offset) {
  let x = aKeys.length;
  let y = bKeys.length;
  const ops = [];

  for (let d = dFinal; d > 0; d--) {
    const v = trace[d];
    const k = x - y;
    let prevK;
    if (k === -d || (k !== d && v[k - 1 + offset] < v[k + 1 + offset])) {
      prevK = k + 1;
    } else {
      prevK = k - 1;
    }
    const prevX = v[prevK + offset];
    const prevY = prevX - prevK;

    while (x > prevX && y > prevY) {
      ops.push({ type: 'equal', ai: x - 1, bi: y - 1 });
      x--;
      y--;
    }
    if (x === prevX) {
      ops.push({ type: 'added', ai: -1, bi: y - 1 });
      y--;
    } else {
      ops.push({ type: 'removed', ai: x - 1, bi: -1 });
      x--;
    }
  }

  while (x > 0 && y > 0) {
    ops.push({ type: 'equal', ai: x - 1, bi: y - 1 });
    x--;
    y--;
  }
  while (x > 0) {
    ops.push({ type: 'removed', ai: x - 1, bi: -1 });
    x--;
  }
  while (y > 0) {
    ops.push({ type: 'added', ai: -1, bi: y - 1 });
    y--;
  }

  ops.reverse();
  return ops;
}

// Inline token diff (word or char) for modified line pairs
export function computeInlineDiff(leftStr, rightStr, opts = DEFAULT_DIFF_OPTIONS) {
  const mode = opts.granularity || 'word';
  if (mode === 'line') {
    return {
      leftTokens: [{ type: 'removed', text: leftStr }],
      rightTokens: [{ type: 'added', text: rightStr }]
    };
  }

  const tokenize = (s) => (mode === 'char'
    ? Array.from(s)
    : s.split(/(\s+|[^\p{L}\p{N}_]+)/u).filter((t) => t !== ''));

  const aTokens = tokenize(leftStr);
  const bTokens = tokenize(rightStr);

  // Guard for very long single lines
  if (aTokens.length + bTokens.length > 600) {
    return {
      leftTokens: [{ type: 'removed', text: leftStr }],
      rightTokens: [{ type: 'added', text: rightStr }]
    };
  }

  const aKeys = aTokens.map((tok) => normalizeString(tok, opts));
  const bKeys = bTokens.map((tok) => normalizeString(tok, opts));
  const ops = myersDiff(aKeys, bKeys, 600);

  const leftTokens = [];
  const rightTokens = [];

  for (const op of ops) {
    if (op.type === 'equal') {
      leftTokens.push({ type: 'equal', text: aTokens[op.ai] });
      rightTokens.push({ type: 'equal', text: bTokens[op.bi] });
    } else if (op.type === 'removed') {
      leftTokens.push({ type: 'removed', text: aTokens[op.ai] });
    } else if (op.type === 'added') {
      rightTokens.push({ type: 'added', text: bTokens[op.bi] });
    }
  }

  return { leftTokens, rightTokens };
}

export function computeAdvancedDiff(textA, textB, userOpts = {}) {
  const opts = { ...DEFAULT_DIFF_OPTIONS, ...userOpts };
  const rawA = splitLines(textA, opts.ignoreLineEndings);
  const rawB = splitLines(textB, opts.ignoreLineEndings);

  const itemsA = [];
  rawA.forEach((text, idx) => {
    if (opts.ignoreEmptyLines && text.trim() === '') return;
    itemsA.push({ lineNo: idx + 1, text, key: normalizeString(text, opts) });
  });

  const itemsB = [];
  rawB.forEach((text, idx) => {
    if (opts.ignoreEmptyLines && text.trim() === '') return;
    itemsB.push({ lineNo: idx + 1, text, key: normalizeString(text, opts) });
  });

  // Fast trim of common prefix & suffix
  let start = 0;
  while (start < itemsA.length && start < itemsB.length && itemsA[start].key === itemsB[start].key) {
    start++;
  }
  let endA = itemsA.length - 1;
  let endB = itemsB.length - 1;
  while (endA >= start && endB >= start && itemsA[endA].key === itemsB[endB].key) {
    endA--;
    endB--;
  }

  const midA = itemsA.slice(start, endA + 1);
  const midB = itemsB.slice(start, endB + 1);
  const midOps = myersDiff(midA.map((x) => x.key), midB.map((x) => x.key));

  const allOps = [];
  for (let i = 0; i < start; i++) {
    allOps.push({ type: 'equal', a: itemsA[i], b: itemsB[i] });
  }
  for (const op of midOps) {
    allOps.push({
      type: op.type,
      a: op.ai >= 0 ? midA[op.ai] : null,
      b: op.bi >= 0 ? midB[op.bi] : null
    });
  }
  for (let i = endA + 1, j = endB + 1; i < itemsA.length && j < itemsB.length; i++, j++) {
    allOps.push({ type: 'equal', a: itemsA[i], b: itemsB[j] });
  }

  // Pair consecutive removed + added blocks into modified rows
  const rows = [];
  let idx = 0;
  let added = 0;
  let removed = 0;
  let modified = 0;
  let equal = 0;

  while (idx < allOps.length) {
    const op = allOps[idx];
    if (op.type === 'equal') {
      equal++;
      rows.push({
        type: 'equal',
        leftLine: op.a.lineNo,
        rightLine: op.b.lineNo,
        left: op.a.text,
        right: op.b.text
      });
      idx++;
      continue;
    }

    const remBlock = [];
    const addBlock = [];
    while (idx < allOps.length && allOps[idx].type !== 'equal') {
      if (allOps[idx].type === 'removed') remBlock.push(allOps[idx].a);
      else if (allOps[idx].type === 'added') addBlock.push(allOps[idx].b);
      idx++;
    }

    const paired = Math.min(remBlock.length, addBlock.length);
    for (let p = 0; p < paired; p++) {
      modified++;
      const inline = computeInlineDiff(remBlock[p].text, addBlock[p].text, opts);
      rows.push({
        type: 'modified',
        leftLine: remBlock[p].lineNo,
        rightLine: addBlock[p].lineNo,
        left: remBlock[p].text,
        right: addBlock[p].text,
        leftTokens: inline.leftTokens,
        rightTokens: inline.rightTokens
      });
    }
    for (let r = paired; r < remBlock.length; r++) {
      removed++;
      rows.push({
        type: 'removed',
        leftLine: remBlock[r].lineNo,
        rightLine: null,
        left: remBlock[r].text,
        right: ''
      });
    }
    for (let a = paired; a < addBlock.length; a++) {
      added++;
      rows.push({
        type: 'added',
        leftLine: null,
        rightLine: addBlock[a].lineNo,
        left: '',
        right: addBlock[a].text
      });
    }
  }

  const totalLines = rows.length;
  const totalChanges = added + removed + modified;
  const diffPercent = totalLines === 0 ? 0 : Math.round((totalChanges / totalLines) * 1000) / 10;

  // Identify diff hunk indices for navigation ("Diferença 1 de N")
  const diffIndices = [];
  rows.forEach((row, i) => {
    if (row.type !== 'equal' && (i === 0 || rows[i - 1].type === 'equal')) {
      diffIndices.push(i);
    }
  });

  return {
    rows,
    diffIndices,
    stats: {
      totalLines,
      added,
      removed,
      modified,
      equal,
      totalChanges,
      diffPercent
    },
    options: opts
  };
}

export function filterRowsWithContext(rows, contextLines = 2) {
  const ctx = Math.max(0, Number(contextLines) || 0);
  const keep = new Uint8Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    if (rows[i].type !== 'equal') {
      const lo = Math.max(0, i - ctx);
      const hi = Math.min(rows.length - 1, i + ctx);
      for (let j = lo; j <= hi; j++) keep[j] = 1;
    }
  }
  const out = [];
  let skipping = false;
  for (let i = 0; i < rows.length; i++) {
    if (keep[i]) {
      out.push({ ...rows[i], rowIndex: i });
      skipping = false;
    } else if (!skipping) {
      out.push({ type: 'separator' });
      skipping = true;
    }
  }
  return out;
}

export function formatDiffAsText(diffResult, onlyChanges = false, locale = null) {
  const loc = locale || getLocale();
  const lines = [];
  const s = diffResult.stats;
  lines.push(L('Relatório de Diferenças MERIDIAN', 'MERIDIAN Text Diff Report', 'Informe de Diferencias MERIDIAN', loc));
  const diffLbl = L('Diferença', 'Diff', 'Diferencia', loc);
  lines.push(`Total: ${s.totalLines} | +${s.added} | -${s.removed} | ~${s.modified} | =${s.equal} | ${diffLbl}: ${s.diffPercent}%`);
  lines.push('------------------------------------------------------------');
  for (const row of diffResult.rows) {
    if (onlyChanges && row.type === 'equal') continue;
    if (row.type === 'equal') {
      lines.push(`  [${row.leftLine}|${row.rightLine}] ${row.left}`);
    } else if (row.type === 'removed') {
      lines.push(`- [${row.leftLine}|-] ${row.left}`);
    } else if (row.type === 'added') {
      lines.push(`+ [-|${row.rightLine}] ${row.right}`);
    } else if (row.type === 'modified') {
      lines.push(`- [${row.leftLine}|~] ${row.left}`);
      lines.push(`+ [~|${row.rightLine}] ${row.right}`);
    }
  }
  return lines.join('\n');
}

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatDiffAsHtml(diffResult, title = null, onlyChanges = false, locale = null) {
  const loc = locale || getLocale();
  const resolvedTitle = title || L('Relatório de Diferenças MERIDIAN', 'MERIDIAN Text Diff Report', 'Informe de Diferencias MERIDIAN', loc);
  const s = diffResult.stats;
  const rows = onlyChanges ? diffResult.rows.filter((row) => row.type !== 'equal') : diffResult.rows;
  const rowsHtml = rows.map((row) => {
    const cls = row.type;
    return `<tr class="${cls}"><td class="ln">${row.leftLine ?? ''}</td><td><pre>${escHtml(row.left)}</pre></td><td class="ln">${row.rightLine ?? ''}</td><td><pre>${escHtml(row.right)}</pre></td></tr>`;
  }).join('\n');

  const addedLbl = L('Adicionadas', 'Added', 'Añadidas', loc);
  const removedLbl = L('Removidas', 'Removed', 'Eliminadas', loc);
  const modifiedLbl = L('Modificadas', 'Modified', 'Modificadas', loc);
  const equalLbl = L('Idênticas', 'Equal', 'Idénticas', loc);
  const diffLbl = L('Diferença', 'Diff', 'Diferencia', loc);
  const colA = L('Original (A)', 'Original (A)', 'Original (A)', loc);
  const colB = L('Modificado (B)', 'Modified (B)', 'Modificado (B)', loc);

  return `<!DOCTYPE html>
<html lang="${escHtml(loc)}">
<head>
<meta charset="UTF-8">
<title>${escHtml(resolvedTitle)}</title>
<style>
body{font-family:system-ui,-apple-system,sans-serif;background:#15191F;color:#F4F5F7;margin:24px;}
h1{font-size:1.3rem;margin:0 0 8px;}
.stats{color:#A0A7B2;margin-bottom:16px;font-size:.9rem;}
table{width:100%;border-collapse:collapse;font-family:ui-monospace,Consolas,monospace;font-size:13px;}
th,td{border:1px solid #2A323F;padding:4px 8px;vertical-align:top;}
th{background:#222933;text-align:left;}
pre{margin:0;white-space:pre-wrap;word-break:break-word;}
.ln{width:46px;text-align:right;color:#8B94A3;user-select:none;}
tr.added td:nth-child(3),tr.added td:nth-child(4){background:rgba(16,185,129,.18);}
tr.removed td:nth-child(1),tr.removed td:nth-child(2){background:rgba(239,68,68,.18);}
tr.modified td:nth-child(1),tr.modified td:nth-child(2){background:rgba(239,68,68,.14);}
tr.modified td:nth-child(3),tr.modified td:nth-child(4){background:rgba(16,185,129,.14);}
</style>
</head>
<body>
<h1>${escHtml(resolvedTitle)}</h1>
<div class="stats">Total: ${s.totalLines} &middot; ${addedLbl}: +${s.added} &middot; ${removedLbl}: -${s.removed} &middot; ${modifiedLbl}: ~${s.modified} &middot; ${equalLbl}: ${s.equal} &middot; ${diffLbl}: ${s.diffPercent}%</div>
<table>
<thead><tr><th>#A</th><th>${escHtml(colA)}</th><th>#B</th><th>${escHtml(colB)}</th></tr></thead>
<tbody>${rowsHtml}</tbody>
</table>
</body>
</html>`;
}
