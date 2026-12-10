// MERIDIAN Core Utilities (pure + browser helpers)
import { getLocale, t, L } from './i18n.js';

export function roundSmart(value, decimals = 4) {
  if (!Number.isFinite(value)) return NaN;
  const factor = Math.pow(10, decimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatNumber(value, maxDecimals = 4) {
  if (!Number.isFinite(value)) return '—';
  const rounded = roundSmart(value, maxDecimals);
  return rounded.toLocaleString(getLocale(), {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals
  });
}

export function parsePositive(raw, fieldName) {
  const num = Number(String(raw ?? '').replace(',', '.'));
  if (!Number.isFinite(num) || num <= 0) {
    throw new Error(L(
      `${fieldName} deve ser um número maior que zero.`,
      `${fieldName} must be a number greater than zero.`,
      `${fieldName} debe ser un número mayor que cero.`
    ));
  }
  return num;
}

export function parseNonNegative(raw, fieldName) {
  const num = Number(String(raw ?? '').replace(',', '.'));
  if (!Number.isFinite(num) || num < 0) {
    throw new Error(L(
      `${fieldName} deve ser um número maior ou igual a zero.`,
      `${fieldName} must be a number greater than or equal to zero.`,
      `${fieldName} debe ser un número mayor o igual que cero.`
    ));
  }
  return num;
}

export function parseNumber(raw, fieldName) {
  const num = Number(String(raw ?? '').replace(',', '.'));
  if (!Number.isFinite(num)) {
    throw new Error(L(
      `${fieldName} deve ser um número válido.`,
      `${fieldName} must be a valid number.`,
      `${fieldName} debe ser un número válido.`
    ));
  }
  return num;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(message, type = 'info') {
  if (typeof document === 'undefined') return;
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 3000);
}

export async function copyToClipboard(text) {
  if (typeof navigator === 'undefined') return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(String(text));
    } else {
      const ta = document.createElement('textarea');
      ta.value = String(text);
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(t('common.copiedToast'), 'success');
    return true;
  } catch {
    showToast(t('common.copyErrorToast'), 'error');
    return false;
  }
}

export function normalizeText(str) {
  return String(str ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
