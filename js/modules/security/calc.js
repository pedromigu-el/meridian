// MERIDIAN Security — Pure Logic (CSPRNG Passwords, Passphrases, Strength Analyzer)
import { PASSPHRASE_WORDS } from '../../data/wordlist.js';

const CHARSETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?'
};

const AMBIGUOUS_RE = /[O0Il1|]/g;

function secureRandomInt(maxExclusive) {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.getRandomValues) {
    throw new Error('crypto.getRandomValues() não disponível neste ambiente.');
  }
  if (maxExclusive <= 0) throw new Error('Limite inválido para aleatoriedade.');
  const range = 0x100000000;
  const maxValid = Math.floor(range / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  while (true) {
    cryptoObj.getRandomValues(buf);
    if (buf[0] < maxValid) return buf[0] % maxExclusive;
  }
}

export function generatePassword({
  length = 16,
  upper = true,
  lower = true,
  numbers = true,
  symbols = true,
  excludeAmbiguous = false
} = {}) {
  const len = Number(length);
  if (!Number.isInteger(len) || len < 1 || len > 120) {
    throw new Error('O comprimento da senha deve ser um número inteiro entre 1 e 120.');
  }

  const activePools = [];
  if (upper) activePools.push(excludeAmbiguous ? CHARSETS.upper.replace(AMBIGUOUS_RE, '') : CHARSETS.upper);
  if (lower) activePools.push(excludeAmbiguous ? CHARSETS.lower.replace(AMBIGUOUS_RE, '') : CHARSETS.lower);
  if (numbers) activePools.push(excludeAmbiguous ? CHARSETS.numbers.replace(AMBIGUOUS_RE, '') : CHARSETS.numbers);
  if (symbols) activePools.push(excludeAmbiguous ? CHARSETS.symbols.replace(AMBIGUOUS_RE, '') : CHARSETS.symbols);

  const combined = activePools.join('');
  if (!combined.length) {
    throw new Error('Selecione ao menos uma categoria de caracteres.');
  }

  const chars = [];
  // Garante pelo menos 1 caractere de cada categoria selecionada quando o comprimento permite
  if (len >= activePools.length) {
    for (const pool of activePools) {
      chars.push(pool[secureRandomInt(pool.length)]);
    }
  }
  while (chars.length < len) {
    chars.push(combined[secureRandomInt(combined.length)]);
  }

  // Embaralhamento Fisher-Yates com CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join('');
}

export function generatePassphrase({
  wordCount = 4,
  separator = '-',
  includeNumber = true,
  includeSymbol = false,
  capitalize = false
} = {}) {
  const count = Number(wordCount);
  if (!Number.isInteger(count) || count < 3 || count > 12) {
    throw new Error('A quantidade de palavras deve estar entre 3 e 12.');
  }
  const sep = String(separator ?? '-');
  const words = [];
  for (let i = 0; i < count; i++) {
    let w = PASSPHRASE_WORDS[secureRandomInt(PASSPHRASE_WORDS.length)];
    if (capitalize) w = w[0].toUpperCase() + w.slice(1);
    words.push(w);
  }
  if (includeNumber) {
    const num = secureRandomInt(90) + 10; // 10..99
    words[secureRandomInt(words.length)] += String(num);
  }
  if (includeSymbol) {
    const syms = '!@#$%&*?';
    words[secureRandomInt(words.length)] += syms[secureRandomInt(syms.length)];
  }
  return words.join(sep);
}

const COMMON_PATTERNS = [
  '123456', 'password', 'senha', 'qwerty', 'admin', 'abc123', 'letmein', 'welcome', '111111', '000000'
];

export function analyzePasswordStrength(password) {
  const pwd = String(password ?? '');
  const length = pwd.length;
  const hasLower = /[a-z]/.test(pwd);
  const hasUpper = /[A-Z]/.test(pwd);
  const hasDigits = /[0-9]/.test(pwd);
  const hasSymbols = /[^a-zA-Z0-9]/.test(pwd);

  let poolSize = 0;
  if (hasLower) poolSize += 26;
  if (hasUpper) poolSize += 26;
  if (hasDigits) poolSize += 10;
  if (hasSymbols) poolSize += 32;

  const warnings = [];
  const recommendations = [];
  const lower = pwd.toLowerCase();

  const hasRepeated = /(.)\1{2,}/.test(pwd);
  if (hasRepeated) warnings.push('Contém caracteres repetidos em sequência (ex.: aaa, 111).');

  const hasSeq = /(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|asdf|zxcv)/i.test(pwd);
  if (hasSeq) warnings.push('Contém sequência comum de teclado ou numérica.');

  const hasCommon = COMMON_PATTERNS.some((p) => lower.includes(p));
  if (hasCommon) warnings.push('Contém termo ou padrão muito frequente em listas de senhas vazadas.');

  const hasYear = /(19[5-9]\d|20[0-2]\d)/.test(pwd);
  if (hasYear) warnings.push('Contém padrão semelhante a um ano (ex.: 1995, 2024).');

  if (length < 12) recommendations.push('Aumente o comprimento para pelo menos 12 a 16 caracteres.');
  if (!hasUpper) recommendations.push('Adicione letras maiúsculas.');
  if (!hasLower) recommendations.push('Adicione letras minúsculas.');
  if (!hasDigits) recommendations.push('Adicione números.');
  if (!hasSymbols) recommendations.push('Adicione símbolos especiais.');
  if (hasRepeated || hasSeq || hasCommon) recommendations.push('Evite sequências previsíveis, repetições e palavras comuns.');

  let entropyBits = length > 0 && poolSize > 0 ? length * Math.log2(poolSize) : 0;
  if (hasCommon) entropyBits *= 0.45;
  if (hasSeq) entropyBits *= 0.75;
  if (hasRepeated) entropyBits *= 0.85;
  entropyBits = Math.max(0, Math.round(entropyBits * 10) / 10);

  let level = 'Muito Fraca';
  let status = 'fail';
  let crackEstimate = 'Instantes a poucos minutos';
  if (entropyBits >= 80) {
    level = 'Muito Forte';
    status = 'ok';
    crackEstimate = 'Séculos (em ataques offline convencionais)';
  } else if (entropyBits >= 60) {
    level = 'Forte';
    status = 'ok';
    crackEstimate = 'Anos a décadas';
  } else if (entropyBits >= 40) {
    level = 'Moderada';
    status = 'warn';
    crackEstimate = 'Horas a semanas';
  } else if (entropyBits >= 25) {
    level = 'Fraca';
    status = 'fail';
    crackEstimate = 'Segundos a horas';
  }

  return {
    length,
    diversity: { hasLower, hasUpper, hasDigits, hasSymbols },
    entropyBits,
    level,
    status,
    crackEstimate,
    warnings,
    recommendations
  };
}
