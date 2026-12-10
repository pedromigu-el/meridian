// MERIDIAN Security 2.0 — Pure Logic (CSPRNG Passwords, Universal ASCII Profiles, Batch, Passphrases, Analyzer)
import { PASSPHRASE_WORDS, getPassphraseWordlist } from '../../data/wordlist.js';
import { L } from '../../core/i18n.js';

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

export function getPasswordProfiles(locale = null) {
  return {
    universal: {
      ...PASSWORD_PROFILES.universal,
      name: L('Compatibilidade Universal', 'Universal Compatibility', 'Compatibilidad Universal', locale),
      desc: L(
        'ASCII imprimível amplamente disponível em Android, iOS, Windows, macOS e Linux.',
        'Printable ASCII widely supported on Android, iOS, Windows, macOS, and Linux.',
        'ASCII imprimible ampliamente compatible con Android, iOS, Windows, macOS y Linux.',
        locale
      )
    },
    alphanumeric: {
      ...PASSWORD_PROFILES.alphanumeric,
      name: L('Alfanumérico', 'Alphanumeric', 'Alfanumérico', locale),
      desc: L(
        'Apenas letras (A-Z, a-z) e números (0-9).',
        'Letters (A-Z, a-z) and numbers (0-9) only.',
        'Solo letras (A-Z, a-z) y números (0-9).',
        locale
      )
    },
    easy: {
      ...PASSWORD_PROFILES.easy,
      name: L('Fácil Digitação', 'Easy Typing', 'Fácil Escritura', locale),
      desc: L(
        'Remove caracteres ambíguos (O, 0, I, l, 1, |) mantendo boa legibilidade.',
        'Removes ambiguous characters (O, 0, I, l, 1, |) for clear readability.',
        'Elimina caracteres ambiguos (O, 0, I, l, 1, |) manteniendo buena legibilidad.',
        locale
      )
    },
    max: {
      ...PASSWORD_PROFILES.max,
      name: L('Máxima Complexidade', 'Maximum Complexity', 'Máxima Complejidad', locale),
      desc: L(
        'Conjunto ASCII imprimível mais amplo para máxima entropia.',
        'Broadest printable ASCII set for maximum entropy.',
        'Conjunto ASCII imprimible más amplio para máxima entropía.',
        locale
      )
    },
    custom: {
      ...PASSWORD_PROFILES.custom,
      name: L('Personalizado', 'Custom', 'Personalizado', locale),
      desc: L(
        'Define exatamente os caracteres permitidos.',
        'Defines the exact allowed character set.',
        'Define exactamente los caracteres permitidos.',
        locale
      )
    }
  };
}

const AMBIGUOUS_RE = /[O0Il1|]/g;

function secureRandomInt(maxExclusive) {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || !cryptoObj.getRandomValues) {
    throw new Error(L(
      'crypto.getRandomValues() não disponível neste ambiente.',
      'crypto.getRandomValues() is not available in this environment.',
      'crypto.getRandomValues() no está disponible en este entorno.'
    ));
  }
  if (maxExclusive <= 0) {
    throw new Error(L(
      'Limite inválido para aleatoriedade.',
      'Invalid upper bound for randomness.',
      'Límite no válido para la aleatoriedad.'
    ));
  }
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
    throw new Error(L(
      'O comprimento da senha deve ser um número inteiro entre 1 e 120.',
      'Password length must be an integer between 1 and 120.',
      'La longitud de la contraseña debe ser un número entero entre 1 y 120.'
    ));
  }

  const { pools, combined } = getEffectiveCharset({
    profile, upper, lower, numbers, symbols, excludeAmbiguous, excludeChars, customCharset
  });

  if (!combined.length) {
    throw new Error(L(
      'Selecione ao menos uma categoria de caracteres válida.',
      'Select at least one valid character category.',
      'Seleccione al menos una categoría de caracteres válida.'
    ));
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
    throw new Error(L(
      'A quantidade de senhas em lote deve ser entre 1 e 20.',
      'Batch password count must be between 1 and 20.',
      'La cantidad de contraseñas por lote debe estar entre 1 y 20.'
    ));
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
  capitalize = false,
  locale = null
} = {}) {
  const count = Number(wordCount);
  if (!Number.isInteger(count) || count < 3 || count > 12) {
    throw new Error(L(
      'A quantidade de palavras deve estar entre 3 e 12.',
      'Word count must be between 3 and 12.',
      'La cantidad de palabras debe estar entre 3 y 12.',
      locale
    ));
  }
  const wordlist = getPassphraseWordlist(locale);
  const sep = String(separator ?? '-');
  const words = [];
  for (let i = 0; i < count; i++) {
    let w = wordlist[secureRandomInt(wordlist.length)];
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

export function estimatePassphraseEntropy({ wordCount = 4, includeNumber = true, includeSymbol = false, locale = null } = {}) {
  const wordlist = getPassphraseWordlist(locale);
  const size = wordlist.length || PASSPHRASE_WORDS.length;
  let bits = Number(wordCount) * Math.log2(size);
  if (includeNumber) bits += Math.log2(90);
  if (includeSymbol) bits += Math.log2(8);
  return Math.round(bits * 10) / 10;
}

const COMMON_PATTERNS = [
  '123456', 'password', 'senha', 'qwerty', 'admin', 'abc123', 'letmein', 'welcome', '111111', '000000'
];

export function analyzePasswordStrength(password, locale = null) {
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
  if (hasRepeated) {
    warnings.push(L(
      'Contém caracteres repetidos em sequência (ex.: aaa, 111).',
      'Contains repeated consecutive characters (e.g., aaa, 111).',
      'Contiene caracteres repetidos en secuencia (p. ej., aaa, 111).',
      locale
    ));
  }

  const hasSeq = /(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|asdf|zxcv)/i.test(pwd);
  if (hasSeq) {
    warnings.push(L(
      'Contém sequência comum de teclado ou numérica.',
      'Contains a common keyboard or numeric sequence.',
      'Contiene una secuencia común de teclado o numérica.',
      locale
    ));
  }

  const hasCommon = COMMON_PATTERNS.some((p) => lower.includes(p));
  if (hasCommon) {
    warnings.push(L(
      'Contém termo ou padrão muito frequente em listas de senhas vazadas.',
      'Contains a term or pattern frequently found in leaked password lists.',
      'Contiene un término o patrón muy frecuente en listas de contraseñas filtradas.',
      locale
    ));
  }

  const hasYear = /(19[5-9]\d|20[0-2]\d)/.test(pwd);
  if (hasYear) {
    warnings.push(L(
      'Contém padrão semelhante a um ano (ex.: 1995, 2024).',
      'Contains a year-like pattern (e.g., 1995, 2024).',
      'Contiene un patrón similar a un año (p. ej., 1995, 2024).',
      locale
    ));
  }

  if (length < 12) {
    recommendations.push(L(
      'Aumente o comprimento para pelo menos 12 a 16 caracteres.',
      'Increase the length to at least 12 to 16 characters.',
      'Aumente la longitud al menos a entre 12 y 16 caracteres.',
      locale
    ));
  }
  if (!hasUpper) {
    recommendations.push(L('Adicione letras maiúsculas.', 'Add uppercase letters.', 'Añada letras mayúsculas.', locale));
  }
  if (!hasLower) {
    recommendations.push(L('Adicione letras minúsculas.', 'Add lowercase letters.', 'Añada letras minúsculas.', locale));
  }
  if (!hasDigits) {
    recommendations.push(L('Adicione números.', 'Add numbers.', 'Añada números.', locale));
  }
  if (!hasSymbols) {
    recommendations.push(L('Adicione símbolos especiais.', 'Add special symbols.', 'Añada símbolos especiales.', locale));
  }
  if (hasRepeated || hasSeq || hasCommon) {
    recommendations.push(L(
      'Evite sequências previsíveis, repetições e palavras comuns.',
      'Avoid predictable sequences, repetitions, and common words.',
      'Evite secuencias previsibles, repeticiones y palabras comunes.',
      locale
    ));
  }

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
  let level = L('Extremamente fraca', 'Extremely Weak', 'Extremadamente débil', locale);
  let status = 'fail';
  let crackEstimate = L('Instantes a poucos minutos', 'Instants to a few minutes', 'Instantes a pocos minutos', locale);
  if (score >= 90) {
    levelKey = 'excellent';
    level = L('Excelente', 'Excellent', 'Excelente', locale);
    status = 'ok';
    crackEstimate = L(
      'Séculos (em ataques offline convencionais)',
      'Centuries (under conventional offline attacks)',
      'Siglos (ante ataques sin conexión convencionales)',
      locale
    );
  } else if (score >= 80) {
    levelKey = 'veryStrong';
    level = L('Muito forte', 'Very Strong', 'Muy fuerte', locale);
    status = 'ok';
    crackEstimate = L('Décadas a séculos', 'Decades to centuries', 'Décadas a siglos', locale);
  } else if (score >= 60) {
    levelKey = 'strong';
    level = L('Forte', 'Strong', 'Fuerte', locale);
    status = 'ok';
    crackEstimate = L('Anos a décadas', 'Years to decades', 'Años a décadas', locale);
  } else if (score >= 40) {
    levelKey = 'moderate';
    level = L('Moderada', 'Moderate', 'Moderada', locale);
    status = 'warn';
    crackEstimate = L('Horas a semanas', 'Hours to weeks', 'Horas a semanas', locale);
  } else if (score >= 20) {
    levelKey = 'weak';
    level = L('Fraca', 'Weak', 'Débil', locale);
    status = 'fail';
    crackEstimate = L('Segundos a horas', 'Seconds to hours', 'Segundos a horas', locale);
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
