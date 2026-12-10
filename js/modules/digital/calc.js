// MERIDIAN Digital Tools — Pure Logic (JSON Validator/Formatter & Text Diff)
import { L } from '../../core/i18n.js';

export function validateAndFormatJSON(raw, mode = 'format') {
  const input = String(raw ?? '');
  if (!input.trim()) {
    throw new Error(L(
      'Informe um conteúdo JSON para validar.',
      'Enter JSON content to validate.',
      'Introduzca contenido JSON para validar.'
    ));
  }
  try {
    const parsed = JSON.parse(input);
    const output = mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2);
    return { valid: true, output, parsed };
  } catch (err) {
    const msg = err.message || L('JSON inválido.', 'Invalid JSON.', 'JSON no válido.');
    let line = null;
    let col = null;
    const posMatch = msg.match(/position\s+(\d+)/i);
    if (posMatch) {
      const pos = Number(posMatch[1]);
      const upTo = input.slice(0, pos);
      const lines = upTo.split('\n');
      line = lines.length;
      col = lines[lines.length - 1].length + 1;
    }
    return { valid: false, error: msg, line, col };
  }
}

export function diffTexts(textA, textB) {
  const a = String(textA ?? '').split(/\r?\n/);
  const b = String(textB ?? '').split(/\r?\n/);
  const maxLen = Math.max(a.length, b.length);
  const rows = [];
  let added = 0;
  let removed = 0;
  let modified = 0;

  for (let i = 0; i < maxLen; i++) {
    const hasA = i < a.length;
    const hasB = i < b.length;
    if (hasA && hasB) {
      if (a[i] === b[i]) {
        rows.push({ line: i + 1, type: 'equal', left: a[i], right: b[i] });
      } else {
        modified++;
        rows.push({ line: i + 1, type: 'modified', left: a[i], right: b[i] });
      }
    } else if (!hasA && hasB) {
      added++;
      rows.push({ line: i + 1, type: 'added', left: '', right: b[i] });
    } else {
      removed++;
      rows.push({ line: i + 1, type: 'removed', left: a[i], right: '' });
    }
  }

  return {
    rows,
    counts: { added, removed, modified, totalDiffs: added + removed + modified }
  };
}
