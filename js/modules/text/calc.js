// MERIDIAN Text Tools — Pure Logic (Node-testable)
import { L } from '../../core/i18n.js';

export function analyzeText(text) {
  const str = String(text ?? '');
  const trimmed = str.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = str.length;
  const charsNoSpaces = str.replace(/\s/g, '').length;
  const lines = str === '' ? 0 : str.split(/\r?\n/).length;
  return { words, chars, charsNoSpaces, lines };
}

export function toUpperCaseText(text) {
  return String(text ?? '').toUpperCase();
}

export function toLowerCaseText(text) {
  return String(text ?? '').toLowerCase();
}

export function capitalizeText(text) {
  return String(text ?? '').replace(/(^|[\s\n])([^\s])/g, (m, p1, p2) => p1 + p2.toUpperCase());
}

export function removeDuplicateSpaces(text) {
  return String(text ?? '').replace(/[ \t]{2,}/g, ' ').trim();
}

export function removeEmptyLines(text) {
  return String(text ?? '')
    .split(/\r?\n/)
    .filter((line) => line.trim() !== '')
    .join('\n');
}

export function generateSecurePassword({ length = 16, upper = true, lower = true, numbers = true, symbols = true } = {}) {
  const len = Number(length);
  if (!Number.isInteger(len) || len < 4 || len > 128) {
    throw new Error(L(
      'O comprimento da senha deve ser um inteiro entre 4 e 128.',
      'Password length must be an integer between 4 and 128.',
      'La longitud de la contraseña debe ser un número entero entre 4 y 128.'
    ));
  }
  let charset = '';
  if (upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (lower) charset += 'abcdefghijklmnopqrstuvwxyz';
  if (numbers) charset += '0123456789';
  if (symbols) charset += '!@#$%^&*()-_=+[]{}|;:,.<>?';
  if (!charset) {
    throw new Error(L(
      'Selecione ao menos um conjunto de caracteres.',
      'Select at least one character set.',
      'Selecciona al menos un conjunto de caracteres.'
    ));
  }

  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.getRandomValues) {
    throw new Error(L(
      'Web Crypto API não disponível neste ambiente.',
      'Web Crypto API is not available in this environment.',
      'La API Web Crypto no está disponible en este entorno.'
    ));
  }

  const maxValid = Math.floor(256 / charset.length) * charset.length;
  let password = '';
  const buf = new Uint8Array(64);
  while (password.length < len) {
    cryptoObj.getRandomValues(buf);
    for (let i = 0; i < buf.length && password.length < len; i++) {
      if (buf[i] < maxValid) {
        password += charset[buf[i] % charset.length];
      }
    }
  }
  return password;
}
