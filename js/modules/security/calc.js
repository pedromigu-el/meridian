// MERIDIAN Security 2.0 — Pure Logic (CSPRNG Passwords, Universal ASCII Profiles, Batch, Passphrases, Analyzer)
import { PASSPHRASE_WORDS } from '../../data/wordlist.js';

const CHARSETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbolsUniversal: '!@#$%&*+-=?_',
  symbolsMax: '!@#$%^&*()-_=+[]{}|;:,.<>?/~'
};

export const PASSWORD_PROFILES = {
  universal: {
    id: 'universal',
    name: 'Compatibilidade Universal',
    desc: 'ASCII imprimível amplamente disponível em Android, iOS, Windows, macOS e Linux.',
    upper: true, lower: true, numbers: true, symbols: true,
    symbolsSet: CHARSETS.symbolsUniversal,
    excludeAmbiguous: false
  },
  alphanumeric: {
    id: 'alphanumeric',
    name: 'Alfanumérico',
    desc: 'Apenas letras (A-Z, a-z) e números (0-9).',
    upper: true, lower: true, numbers: true, symbols: false,
    symbolsSet: '',
    excludeAmbiguous: false
  },
  easy: {
    id: 'easy',
    name: 'Fácil Digitação',
    desc: 'Remove caracteres ambíguos (O, 0, I, l, 1, |) mantendo boa legibilidade.',
    upper: true, lower: true, numbers: true, symbols: true,
    symbolsSet: '!@#$%&*-_',
    excludeAmbiguous: true
  },
  max: {
    id: 'max',
    name: 'Máxima Complexidade',
    desc: 'Conjunto ASCII imprimível mais amplo para máxima entropia.',
    upper: true, lower: true, numbers: true, symbols: true,
    symbolsSet: CHARSETS.symbolsMax,
    excludeAmbiguous: false
  },
  custom: {
    id: 'custom',
    name: 'Personalizado',
    desc: 'Define exatamente os caracteres permitidos.',
    upper: true, lower: true, numbers: true, symbols: true,
    symbolsSet: CHARSETS.symbolsUniversal,
    excludeAmbiguous: false
  }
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

function dedupeChars(str) {
  return [...new Set(String(str ?? '').split(''))].join('');
}

export function getEffectiveCharset({
  profile = 'universal',
  upper = true,
  lower = true,
  numbers = true,
  symbols = true,
  excludeAmbiguous = false,
  excludeChars = '',
  customCharset = ''
} = {}) {
  const filterStr = (s) => {
    let out = excludeAmbiguous ? s.replace(AMBIGUOUS_RE, '') : s;
    if (excludeChars) {
      const excl = new Set(String(excludeChars).split(''));
      out = out.split('').filter((ch) => !excl.has(ch)).join('');
    }
    return dedupeChars(out);
  };

  if (profile === 'custom' && String(customCharset).trim()) {
    const clean = filterStr(String(customCharset).replace(/[^\x21-\x7E]/g, ''));
    return { pools: clean ? [clean] : [], combined: clean };
  }

  const prof = PASSWORD_PROFILES[profile] || PASSWORD_PROFILES.universal;
  const symPool = prof.symbolsSet || CHARSETS.symbolsUniversal;
  const pools = [];
  if (upper) pools.push(filterStr(CHARSETS.upper));
  if (lower) pools.push(filterStr(CHARSETS.lower));
  if (numbers) pools.push(filterStr(CHARSETS.numbers));
  if (symbols && symPool) pools.push(filterStr(symPool));

  const validPools = pools.filter((p) => p.length > 0);
  const combined = dedupeChars(validPools.join(''));
  return { pools: validPools, combined };
}

export function calcEntropyBits(length, poolSize) {
  if (length <= 0 || poolSize <= 1) return 0;
  return Math.round(length * Math.log2(poolSize) * 10) / 10;
}

export function generatePassword({
  length = 16,
  profile = 'universal',
  upper = true,
  lower = true,
  numbers = true,
  symbols = true,
  excludeAmbiguous = false,
  excludeChars = '',
  customCharset = '',
  minSymbols = 0
} = {}) {
  const len = Number(length);
  if (!Number.isInteger(len) || len < 1 || len > 120) {
    throw new Error('O comprimento da senha deve ser um número inteiro entre 1 e 120.');
  }

  const { pools, combined } = getEffectiveCharset({
    profile, upper, lower, numbers, symbols, excludeAmbiguous, excludeChars, customCharset
  });

  if (!combined.length) {
    throw new Error('Selecione ao menos uma categoria de caracteres válida.');
  }

  const chars = [];
  const reqSym = Math.max(0, Math.min(len, Number(minSymbols) || 0));
  if (reqSym > 0 && symbols) {
    const prof = PASSWORD_PROFILES[profile] || PASSWORD_PROFILES.universal;
    const symStr = dedupeChars((prof.symbolsSet || CHARSETS.symbolsUniversal).split('').filter((c) => combined.includes(c)).join(''));
    if (symStr.length) {
      for (let i = 0; i < reqSym && chars.length < len; i++) {
        chars.push(symStr[secureRandomInt(symStr.length)]);
      }
    }
  }

  if (len - chars.length >= pools.length) {
    for (const pool of pools) {
      chars.push(pool[secureRandomInt(pool.length)]);
    }
  }
  while (chars.length < len) {
    chars.push(combined[secureRandomInt(combined.length)]);
  }

  // Fisher-Yates CSPRNG shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  return chars.join('');
}

export function generatePasswordBatch(options = {}, count = 5) {
  const n = Number(count);
  if (!Number.isInteger(n) || n < 1 || n > 20) {
    throw new Error('A quantidade de senhas em lote deve ser entre 1 e 20.');
  }
  const { combined } = getEffectiveCharset(options);
  const entropyBits = calcEntropyBits(Number(options.length ?? 16), combined.length);
  const items = [];
  for (let i = 0; i < n; i++) {
    items.push(generatePassword(options));
  }
  return { items, charsetSize: combined.length, entropyBits, charsetPreview: combined };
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
    const num = secureRandomInt(90) + 10;
    words[secureRandomInt(words.length)] += String(num);
  }
  if (includeSymbol) {
    const syms = '!@#$%&*?';
    words[secureRandomInt(words.length)] += syms[secureRandomInt(syms.length)];
  }
  return words.join(sep);
}

export function estimatePassphraseEntropy({ wordCount = 4, includeNumber = true, includeSymbol = false } = {}) {
  let bits = Number(wordCount) * Math.log2(PASSPHRASE_WORDS.length);
  if (includeNumber) bits += Math.log2(90);
  if (includeSymbol) bits += Math.log2(8);
  return Math.round(bits * 10) / 10;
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

  // Deterministic 0–100 score combining length, diversity, entropy, and penalties
  let score = 0;
  if (length > 0) {
    const lenPts = Math.min(35, length * 2.2);
    const divCount = [hasLower, hasUpper, hasDigits, hasSymbols].filter(Boolean).length;
    const divPts = divCount * 6.5; // up to 26
    const entPts = Math.min(39, entropyBits * 0.42);
    score = lenPts + divPts + entPts;
    if (hasCommon) score -= 35;
    if (hasSeq) score -= 18;
    if (hasRepeated) score -= 12;
    if (hasYear) score -= 8;
    if (length < 6) score = Math.min(score, 22);
    score = Math.max(0, Math.min(100, Math.round(score)));
  }

  let levelKey = 'extremelyWeak';
  let level = 'Extremamente fraca';
  let status = 'fail';
  let crackEstimate = 'Instantes a poucos minutos';
  if (score >= 90) {
    levelKey = 'excellent';
    level = 'Excelente';
    status = 'ok';
    crackEstimate = 'Séculos (em ataques offline convencionais)';
  } else if (score >= 80) {
    levelKey = 'veryStrong';
    level = 'Muito forte';
    status = 'ok';
    crackEstimate = 'Décadas a séculos';
  } else if (score >= 60) {
    levelKey = 'strong';
    level = 'Forte';
    status = 'ok';
    crackEstimate = 'Anos a décadas';
  } else if (score >= 40) {
    levelKey = 'moderate';
    level = 'Moderada';
    status = 'warn';
    crackEstimate = 'Horas a semanas';
  } else if (score >= 20) {
    levelKey = 'weak';
    level = 'Fraca';
    status = 'fail';
    crackEstimate = 'Segundos a horas';
  }

  return {
    score,
    levelKey,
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
