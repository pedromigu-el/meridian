// MERIDIAN Science — Pure Calculations (Bases, Geometry, Resistors, Waves, Pressure, Energy)
import { parsePositive, parseNumber, roundSmart } from '../../core/utils.js';
import { L } from '../../core/i18n.js';

// 1. Conversor de Bases Numéricas (BigInt)
const BASE_VALIDATORS = {
  2: /^[+-]?[01]+$/,
  8: /^[+-]?[0-7]+$/,
  10: /^[+-]?[0-9]+$/,
  16: /^[+-]?[0-9a-fA-F]+$/
};

export function convertBase(valueStr, fromBase) {
  const base = Number(fromBase);
  const raw = String(valueStr ?? '').trim();
  if (!BASE_VALIDATORS[base]) {
    throw new Error(L(
      'Base de origem inválida (use 2, 8, 10 ou 16).',
      'Invalid source base (use 2, 8, 10, or 16).',
      'Base de origen no válida (usa 2, 8, 10 o 16).'
    ));
  }
  if (!raw || !BASE_VALIDATORS[base].test(raw)) {
    throw new Error(L(
      `Valor inválido para a base ${base}.`,
      `Invalid value for base ${base}.`,
      `Valor no válido para la base ${base}.`
    ));
  }

  const isNeg = raw.startsWith('-');
  const digits = raw.replace(/^[+-]/, '');
  let big;
  if (base === 10) big = BigInt(digits);
  else if (base === 2) big = BigInt('0b' + digits);
  else if (base === 8) big = BigInt('0o' + digits);
  else big = BigInt('0x' + digits);

  const prefix = isNeg && big !== 0n ? '-' : '';
  return {
    bin: prefix + big.toString(2),
    oct: prefix + big.toString(8),
    dec: prefix + big.toString(10),
    hex: prefix + big.toString(16).toUpperCase()
  };
}

// 2. Calculadora Geométrica (2D e 3D)
export function calcGeometry(shape, p) {
  const PI = Math.PI;
  switch (shape) {
    case 'square': {
      const a = parsePositive(p.a, L('Lado (a)', 'Side (a)', 'Lado (a)'));
      return { area: roundSmart(a * a, 4), perimeter: roundSmart(4 * a, 4), formula: 'A = a² | P = 4a' };
    }
    case 'rectangle': {
      const a = parsePositive(p.a, L('Base (b)', 'Base (b)', 'Base (b)'));
      const b = parsePositive(p.b, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      return { area: roundSmart(a * b, 4), perimeter: roundSmart(2 * (a + b), 4), formula: 'A = b × h | P = 2(b + h)' };
    }
    case 'triangle': {
      const b = parsePositive(p.a, L('Base (b)', 'Base (b)', 'Base (b)'));
      const h = parsePositive(p.b, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      return { area: roundSmart((b * h) / 2, 4), formula: 'A = (b × h) / 2' };
    }
    case 'circle': {
      const r = parsePositive(p.a, L('Raio (r)', 'Radius (r)', 'Radio (r)'));
      return { area: roundSmart(PI * r * r, 4), perimeter: roundSmart(2 * PI * r, 4), formula: 'A = π·r² | C = 2·π·r' };
    }
    case 'trapezoid': {
      const B = parsePositive(p.a, L('Base maior (B)', 'Major base (B)', 'Base mayor (B)'));
      const b = parsePositive(p.b, L('Base menor (b)', 'Minor base (b)', 'Base menor (b)'));
      const h = parsePositive(p.c, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      return { area: roundSmart(((B + b) * h) / 2, 4), formula: 'A = [(B + b) × h] / 2' };
    }
    case 'rhombus': {
      const D = parsePositive(p.a, L('Diagonal maior (D)', 'Major diagonal (D)', 'Diagonal mayor (D)'));
      const d = parsePositive(p.b, L('Diagonal menor (d)', 'Minor diagonal (d)', 'Diagonal menor (d)'));
      const side = Math.sqrt((D / 2) ** 2 + (d / 2) ** 2);
      return { area: roundSmart((D * d) / 2, 4), perimeter: roundSmart(4 * side, 4), formula: 'A = (D × d) / 2 | P = 4·√((D/2)² + (d/2)²)' };
    }
    case 'cube': {
      const a = parsePositive(p.a, L('Aresta (a)', 'Edge (a)', 'Arista (a)'));
      return { volume: roundSmart(a ** 3, 4), area: roundSmart(6 * a * a, 4), formula: 'V = a³ | A = 6a²' };
    }
    case 'box': {
      const a = parsePositive(p.a, L('Comprimento (a)', 'Length (a)', 'Longitud (a)'));
      const b = parsePositive(p.b, L('Largura (b)', 'Width (b)', 'Anchura (b)'));
      const c = parsePositive(p.c, L('Altura (c)', 'Height (c)', 'Altura (c)'));
      return { volume: roundSmart(a * b * c, 4), area: roundSmart(2 * (a * b + a * c + b * c), 4), formula: 'V = a·b·c | A = 2(ab + ac + bc)' };
    }
    case 'cylinder': {
      const r = parsePositive(p.a, L('Raio (r)', 'Radius (r)', 'Radio (r)'));
      const h = parsePositive(p.b, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      return { volume: roundSmart(PI * r * r * h, 4), area: roundSmart(2 * PI * r * (r + h), 4), formula: 'V = π·r²·h | A = 2·π·r(r + h)' };
    }
    case 'cone': {
      const r = parsePositive(p.a, L('Raio (r)', 'Radius (r)', 'Radio (r)'));
      const h = parsePositive(p.b, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      const g = Math.sqrt(r * r + h * h);
      return { volume: roundSmart((PI * r * r * h) / 3, 4), area: roundSmart(PI * r * (r + g), 4), formula: 'V = (π·r²·h)/3 | A = π·r(r + g)' };
    }
    case 'sphere': {
      const r = parsePositive(p.a, L('Raio (r)', 'Radius (r)', 'Radio (r)'));
      return { volume: roundSmart((4 / 3) * PI * r ** 3, 4), area: roundSmart(4 * PI * r * r, 4), formula: 'V = (4/3)·π·r³ | A = 4·π·r²' };
    }
    case 'pyramid': {
      const b = parsePositive(p.a, L('Lado da base quadrada (b)', 'Square base side (b)', 'Lado de la base cuadrada (b)'));
      const h = parsePositive(p.b, L('Altura (h)', 'Height (h)', 'Altura (h)'));
      const slant = Math.sqrt((b / 2) ** 2 + h * h);
      return { volume: roundSmart((b * b * h) / 3, 4), area: roundSmart(b * b + 2 * b * slant, 4), formula: 'V = (b²·h)/3 | A = b² + 2·b·ap' };
    }
    default:
      throw new Error(L('Forma geométrica inválida.', 'Invalid geometric shape.', 'Forma geométrica no válida.'));
  }
}

// 3. Código de Cores de Resistores (4, 5 e 6 faixas)
export const RESISTOR_COLORS = {
  black:  { name: 'Preto',    nameEn: 'Black',  nameEs: 'Negro',    hex: '#111111', digit: 0, mult: 1,       tol: null,  tcr: 250 },
  brown:  { name: 'Marrom',   nameEn: 'Brown',  nameEs: 'Marrón',   hex: '#8B4513', digit: 1, mult: 10,      tol: 1,     tcr: 100 },
  red:    { name: 'Vermelho', nameEn: 'Red',    nameEs: 'Rojo',     hex: '#DC2626', digit: 2, mult: 100,     tol: 2,     tcr: 50 },
  orange: { name: 'Laranja',  nameEn: 'Orange', nameEs: 'Naranja',  hex: '#EA580C', digit: 3, mult: 1e3,     tol: null,  tcr: 15 },
  yellow: { name: 'Amarelo',  nameEn: 'Yellow', nameEs: 'Amarillo', hex: '#EAB308', digit: 4, mult: 1e4,     tol: null,  tcr: 25 },
  green:  { name: 'Verde',    nameEn: 'Green',  nameEs: 'Verde',    hex: '#16A34A', digit: 5, mult: 1e5,     tol: 0.5,   tcr: 20 },
  blue:   { name: 'Azul',     nameEn: 'Blue',   nameEs: 'Azul',     hex: '#2563EB', digit: 6, mult: 1e6,     tol: 0.25,  tcr: 10 },
  violet: { name: 'Violeta',  nameEn: 'Violet', nameEs: 'Violeta',  hex: '#7C3AED', digit: 7, mult: 1e7,     tol: 0.1,   tcr: 5 },
  gray:   { name: 'Cinza',    nameEn: 'Gray',   nameEs: 'Gris',     hex: '#6B7280', digit: 8, mult: 1e8,     tol: 0.05,  tcr: 1 },
  white:  { name: 'Branco',   nameEn: 'White',  nameEs: 'Blanco',   hex: '#F4F5F7', digit: 9, mult: 1e9,     tol: null,  tcr: null },
  gold:   { name: 'Dourado',  nameEn: 'Gold',   nameEs: 'Dorado',   hex: '#D4AF37', digit: null, mult: 0.1,  tol: 5,     tcr: null },
  silver: { name: 'Prata',    nameEn: 'Silver', nameEs: 'Plateado', hex: '#C0C0C0', digit: null, mult: 0.01, tol: 10,    tcr: null }
};

export function getResistorColorName(colorOrKey, locale = null) {
  const c = typeof colorOrKey === 'string' ? RESISTOR_COLORS[colorOrKey] : colorOrKey;
  if (!c) return String(colorOrKey ?? '');
  return L(c.name, c.nameEn || c.name, c.nameEs || c.name, locale);
}

export function decodeResistor({ bands = 4, d1, d2, d3 = 'black', mult, tol = 'gold', tcr = 'brown' }) {
  const c1 = RESISTOR_COLORS[d1];
  const c2 = RESISTOR_COLORS[d2];
  const c3 = RESISTOR_COLORS[d3];
  const cm = RESISTOR_COLORS[mult];
  const ct = RESISTOR_COLORS[tol];
  const cTcr = RESISTOR_COLORS[tcr];

  if (!c1 || c1.digit === null || !c2 || c2.digit === null) {
    throw new Error(L('Cores de dígitos inválidas.', 'Invalid digit colors.', 'Colores de dígitos no válidos.'));
  }
  if (bands >= 5 && (!c3 || c3.digit === null)) {
    throw new Error(L('Cor do 3º dígito inválida.', 'Invalid 3rd digit color.', 'Color del 3.er dígito no válido.'));
  }
  if (!cm || cm.mult === null) {
    throw new Error(L('Cor do multiplicador inválida.', 'Invalid multiplier color.', 'Color del multiplicador no válido.'));
  }
  if (!ct || ct.tol === null) {
    throw new Error(L('Cor da tolerância inválida.', 'Invalid tolerance color.', 'Color de la tolerancia no válido.'));
  }

  const baseDigits = bands === 4 ? c1.digit * 10 + c2.digit : c1.digit * 100 + c2.digit * 10 + c3.digit;
  const ohms = roundSmart(baseDigits * cm.mult, 4);

  let formatted = `${ohms} Ω`;
  if (ohms >= 1e6) formatted = `${roundSmart(ohms / 1e6, 3)} MΩ`;
  else if (ohms >= 1e3) formatted = `${roundSmart(ohms / 1e3, 3)} kΩ`;

  return {
    ohms,
    formatted,
    tolerancePct: ct.tol,
    tcrPpm: bands === 6 ? (cTcr?.tcr ?? null) : null
  };
}

// 4. Frequência, Período e Comprimento de Onda
export function calcWave({ mode, value, unit, velocityMs }) {
  const v = parsePositive(velocityMs, L('Velocidade de propagação (m/s)', 'Propagation velocity (m/s)', 'Velocidad de propagación (m/s)'));
  const val = parsePositive(value, L('Valor de entrada', 'Input value', 'Valor de entrada'));

  let freqHz;
  if (mode === 'freq') {
    const mult = { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 }[unit];
    if (!mult) throw new Error(L('Unidade de frequência inválida.', 'Invalid frequency unit.', 'Unidad de frecuencia no válida.'));
    freqHz = val * mult;
  } else if (mode === 'period') {
    const mult = { s: 1, ms: 1e-3, us: 1e-6 }[unit];
    if (!mult) throw new Error(L('Unidade de período inválida.', 'Invalid period unit.', 'Unidad de período no válida.'));
    freqHz = 1 / (val * mult);
  } else if (mode === 'wavelength') {
    const mult = { m: 1, km: 1e3 }[unit];
    if (!mult) throw new Error(L('Unidade de comprimento de onda inválida.', 'Invalid wavelength unit.', 'Unidad de longitud de onda no válida.'));
    freqHz = v / (val * mult);
  } else {
    throw new Error(L('Modo inválido.', 'Invalid mode.', 'Modo no válido.'));
  }

  const periodS = 1 / freqHz;
  const wavelengthM = v / freqHz;

  return {
    freqHz: roundSmart(freqHz, 6),
    periodS: Number(periodS.toPrecision(6)),
    wavelengthM: Number(wavelengthM.toPrecision(6)),
    velocityMs: v,
    formula: 'T = 1 / f  |  λ = v / f'
  };
}

// 5. Conversor de Pressão (base: Pascal)
export const PRESSURE_UNITS = {
  Pa: 1,
  kPa: 1e3,
  MPa: 1e6,
  bar: 1e5,
  mbar: 100,
  atm: 101325,
  psi: 6894.757293168,
  mmHg: 133.322387415
};

export function convertPressure(value, from, to) {
  const v = parseNumber(value, L('Pressão', 'Pressure', 'Presión'));
  if (!PRESSURE_UNITS[from] || !PRESSURE_UNITS[to]) {
    throw new Error(L('Unidade de pressão inválida.', 'Invalid pressure unit.', 'Unidad de presión no válida.'));
  }
  return roundSmart((v * PRESSURE_UNITS[from]) / PRESSURE_UNITS[to], 6);
}

// 6. Conversor de Energia (base: Joule)
export const ENERGY_UNITS = {
  J: 1,
  kJ: 1e3,
  Wh: 3600,
  kWh: 3.6e6,
  cal: 4.184,
  kcal: 4184,
  BTU: 1055.05585262
};

export function convertEnergy(value, from, to) {
  const v = parseNumber(value, L('Energia', 'Energy', 'Energía'));
  if (!ENERGY_UNITS[from] || !ENERGY_UNITS[to]) {
    throw new Error(L('Unidade de energia inválida.', 'Invalid energy unit.', 'Unidad de energía no válida.'));
  }
  return roundSmart((v * ENERGY_UNITS[from]) / ENERGY_UNITS[to], 6);
}
