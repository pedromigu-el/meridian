// MERIDIAN Everyday Tools — Pure Calculation Engine (100% Offline)
import { L, getLocale } from '../../core/i18n.js';

function roundClean(num, decimals = 2) {
  const f = 10 ** decimals;
  return Math.round((num + Number.EPSILON) * f) / f;
}

// ============================================================================
// 1.1 CALCULADORA DE DESCONTOS E COMPARADOR DE OFERTAS
// ============================================================================

export function calcDiscount(originalPrice, percent) {
  if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
    throw new Error(L(
      'Informe um preço original maior que zero.',
      'Enter an original price greater than zero.',
      'Introduzca un precio original mayor que cero.'
    ));
  }
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new Error(L(
      'O desconto deve estar entre 0% e 100%.',
      'Discount must be between 0% and 100%.',
      'El descuento debe estar entre 0% y 100%.'
    ));
  }
  const saved = roundClean(originalPrice * (percent / 100), 4);
  const finalPrice = roundClean(originalPrice - saved, 4);
  return { originalPrice, percent, saved: roundClean(saved, 2), finalPrice: roundClean(finalPrice, 2) };
}

export function calcIncrease(originalPrice, percent) {
  if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
    throw new Error(L(
      'Informe um preço original maior que zero.',
      'Enter an original price greater than zero.',
      'Introduzca un precio original mayor que cero.'
    ));
  }
  if (!Number.isFinite(percent) || percent < 0) {
    throw new Error(L(
      'O aumento percentual não pode ser negativo.',
      'Percentage increase cannot be negative.',
      'El aumento porcentual no puede ser negativo.'
    ));
  }
  const added = roundClean(originalPrice * (percent / 100), 4);
  const finalPrice = roundClean(originalPrice + added, 4);
  return { originalPrice, percent, added: roundClean(added, 2), finalPrice: roundClean(finalPrice, 2) };
}

export function calcDiscountBetween(originalPrice, finalPrice) {
  if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
    throw new Error(L(
      'Informe um preço inicial maior que zero.',
      'Enter an initial price greater than zero.',
      'Introduzca un precio inicial mayor que cero.'
    ));
  }
  if (!Number.isFinite(finalPrice) || finalPrice < 0) {
    throw new Error(L(
      'Informe um preço final válido.',
      'Enter a valid final price.',
      'Introduzca un precio final válido.'
    ));
  }
  const diff = originalPrice - finalPrice;
  const percent = roundClean((Math.abs(diff) / originalPrice) * 100, 2);
  return {
    originalPrice,
    finalPrice,
    saved: roundClean(Math.abs(diff), 2),
    percent,
    isIncrease: finalPrice > originalPrice
  };
}

export function calcSuccessiveDiscounts(originalPrice, percents) {
  if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
    throw new Error(L(
      'Informe um preço original maior que zero.',
      'Enter an original price greater than zero.',
      'Introduzca un precio original mayor que cero.'
    ));
  }
  if (!Array.isArray(percents) || percents.length === 0) {
    throw new Error(L(
      'Informe ao menos um percentual de desconto.',
      'Enter at least one discount percentage.',
      'Introduzca al menos un porcentaje de descuento.'
    ));
  }
  let current = originalPrice;
  const steps = [];
  for (const p of percents) {
    if (!Number.isFinite(p) || p < 0 || p > 100) {
      throw new Error(L(
        'Todos os descontos devem estar entre 0% e 100%.',
        'All discounts must be between 0% and 100%.',
        'Todos los descuentos deben estar entre 0% y 100%.'
      ));
    }
    const saved = current * (p / 100);
    current = current - saved;
    steps.push({ percent: p, saved: roundClean(saved, 2), afterPrice: roundClean(current, 2) });
  }
  const totalSaved = roundClean(originalPrice - current, 2);
  const effectivePercent = roundClean(((originalPrice - current) / originalPrice) * 100, 2);
  return {
    originalPrice,
    finalPrice: roundClean(current, 2),
    totalSaved,
    effectivePercent,
    steps
  };
}

const OFFER_UNIT_BASE = {
  g: { group: 'mass', factorToBase: 1, baseLabel: () => '100 g', multiplier: 100 },
  kg: { group: 'mass', factorToBase: 1000, baseLabel: () => '100 g', multiplier: 100 },
  ml: { group: 'volume', factorToBase: 1, baseLabel: () => '100 mL', multiplier: 100 },
  l: { group: 'volume', factorToBase: 1000, baseLabel: () => '100 mL', multiplier: 100 },
  un: { group: 'unit', factorToBase: 1, baseLabel: () => L('1 un', '1 unit', '1 ud.'), multiplier: 1 }
};

export function compareOffers(offers) {
  if (!Array.isArray(offers) || offers.length < 2) {
    throw new Error(L(
      'Informe pelo menos 2 ofertas para comparar.',
      'Enter at least 2 offers to compare.',
      'Introduzca al menos 2 ofertas para comparar.'
    ));
  }
  const prodPrefix = L('Produto', 'Product', 'Producto');
  const evaluated = offers.map((o, idx) => {
    const price = Number(o.price);
    const quantity = Number(o.quantity);
    const meta = OFFER_UNIT_BASE[o.unit];
    if (!Number.isFinite(price) || price <= 0) {
      throw new Error(L(
        `Preço inválido na oferta ${idx + 1}.`,
        `Invalid price in offer ${idx + 1}.`,
        `Precio no válido en la oferta ${idx + 1}.`
      ));
    }
    if (!Number.isFinite(quantity) || quantity <= 0) {
      throw new Error(L(
        `Quantidade inválida na oferta ${idx + 1}.`,
        `Invalid quantity in offer ${idx + 1}.`,
        `Cantidad no válida en la oferta ${idx + 1}.`
      ));
    }
    if (!meta) {
      throw new Error(L(
        `Unidade inválida na oferta ${idx + 1}.`,
        `Invalid unit in offer ${idx + 1}.`,
        `Unidad no válida en la oferta ${idx + 1}.`
      ));
    }
    const totalBase = quantity * meta.factorToBase;
    const pricePerRef = roundClean((price / totalBase) * meta.multiplier, 4);
    return {
      name: o.name || `${prodPrefix} ${String.fromCharCode(65 + idx)}`,
      price: roundClean(price, 2),
      quantity,
      unit: o.unit,
      group: meta.group,
      baseLabel: meta.baseLabel(),
      pricePerRef: roundClean(pricePerRef, 2),
      rawPricePerRef: pricePerRef,
      bestValue: false
    };
  });

  const groups = new Set(evaluated.map((e) => e.group));
  if (groups.size > 1) {
    throw new Error(L(
      'Use unidades compatíveis entre as ofertas (ex.: g/kg entre si, mL/L entre si ou unidades entre si).',
      'Use compatible units across offers (e.g., g/kg together, mL/L together, or units together).',
      'Use unidades compatibles entre las ofertas (p. ej., g/kg entre sí, mL/L entre sí o unidades entre sí).'
    ));
  }

  let minVal = Infinity;
  for (const e of evaluated) {
    if (e.rawPricePerRef < minVal) minVal = e.rawPricePerRef;
  }
  evaluated.forEach((e) => {
    e.bestValue = Math.abs(e.rawPricePerRef - minVal) < 1e-6;
    e.diffPercent = minVal > 0 ? roundClean(((e.rawPricePerRef - minVal) / minVal) * 100, 1) : 0;
  });

  return {
    items: evaluated,
    best: evaluated.find((e) => e.bestValue)
  };
}

// ============================================================================
// 1.2 CONVERSOR CULINÁRIO (DENSIDADE REAL POR INGREDIENTE)
// ============================================================================

export const CULINARY_INGREDIENTS = [
  { id: 'water', name: 'Água', densityGPerMl: 1.0, source: 'Referência física padrão (20 °C)' },
  { id: 'milk', name: 'Leite integral', densityGPerMl: 1.03, source: 'Equivalência culinária / USDA' },
  { id: 'oil', name: 'Óleo vegetal / Azeite', densityGPerMl: 0.92, source: 'Equivalência culinária / USDA' },
  { id: 'wheat_flour', name: 'Farinha de trigo', densityGPerMl: 0.53, source: '1 xícara (240 mL) ≈ 127 g' },
  { id: 'refined_sugar', name: 'Açúcar refinado', densityGPerMl: 0.85, source: '1 xícara (240 mL) ≈ 204 g' },
  { id: 'brown_sugar', name: 'Açúcar mascavo', densityGPerMl: 0.75, source: '1 xícara (240 mL) ≈ 180 g' },
  { id: 'butter', name: 'Manteiga', densityGPerMl: 0.91, source: '1 xícara (240 mL) ≈ 218 g' },
  { id: 'raw_rice', name: 'Arroz branco cru', densityGPerMl: 0.85, source: '1 xícara (240 mL) ≈ 204 g' },
  { id: 'oats', name: 'Aveia em flocos', densityGPerMl: 0.38, source: '1 xícara (240 mL) ≈ 91 g' },
  { id: 'cocoa', name: 'Cacau em pó', densityGPerMl: 0.45, source: '1 xícara (240 mL) ≈ 108 g' },
  { id: 'honey', name: 'Mel', densityGPerMl: 1.42, source: '1 xícara (240 mL) ≈ 341 g' },
  { id: 'cornstarch', name: 'Amido de milho', densityGPerMl: 0.55, source: '1 xícara (240 mL) ≈ 132 g' },
  { id: 'salt', name: 'Sal fino', densityGPerMl: 1.20, source: '1 colher chá (5 mL) ≈ 6 g' },
  { id: 'cassava_flour', name: 'Farinha de mandioca', densityGPerMl: 0.62, source: '1 xícara (240 mL) ≈ 149 g' }
];

const CULINARY_I18N = {
  water: {
    'en-US': { name: 'Water', source: 'Standard physical reference (20 °C)' },
    'es-ES': { name: 'Agua', source: 'Referencia física estándar (20 °C)' }
  },
  milk: {
    'en-US': { name: 'Whole milk', source: 'Culinary equivalence / USDA' },
    'es-ES': { name: 'Leche entera', source: 'Equivalencia culinaria / USDA' }
  },
  oil: {
    'en-US': { name: 'Vegetable / Olive oil', source: 'Culinary equivalence / USDA' },
    'es-ES': { name: 'Aceite vegetal / de oliva', source: 'Equivalencia culinaria / USDA' }
  },
  wheat_flour: {
    'en-US': { name: 'All-purpose wheat flour', source: '1 cup (240 mL) ≈ 127 g' },
    'es-ES': { name: 'Harina de trigo', source: '1 taza (240 mL) ≈ 127 g' }
  },
  refined_sugar: {
    'en-US': { name: 'Granulated white sugar', source: '1 cup (240 mL) ≈ 204 g' },
    'es-ES': { name: 'Azúcar blanco refinado', source: '1 taza (240 mL) ≈ 204 g' }
  },
  brown_sugar: {
    'en-US': { name: 'Brown sugar', source: '1 cup (240 mL) ≈ 180 g' },
    'es-ES': { name: 'Azúcar moreno', source: '1 taza (240 mL) ≈ 180 g' }
  },
  butter: {
    'en-US': { name: 'Butter', source: '1 cup (240 mL) ≈ 218 g' },
    'es-ES': { name: 'Mantequilla', source: '1 taza (240 mL) ≈ 218 g' }
  },
  raw_rice: {
    'en-US': { name: 'Uncooked white rice', source: '1 cup (240 mL) ≈ 204 g' },
    'es-ES': { name: 'Arroz blanco crudo', source: '1 taza (240 mL) ≈ 204 g' }
  },
  oats: {
    'en-US': { name: 'Rolled oats', source: '1 cup (240 mL) ≈ 91 g' },
    'es-ES': { name: 'Copos de avena', source: '1 taza (240 mL) ≈ 91 g' }
  },
  cocoa: {
    'en-US': { name: 'Cocoa powder', source: '1 cup (240 mL) ≈ 108 g' },
    'es-ES': { name: 'Cacao en polvo', source: '1 taza (240 mL) ≈ 108 g' }
  },
  honey: {
    'en-US': { name: 'Honey', source: '1 cup (240 mL) ≈ 341 g' },
    'es-ES': { name: 'Miel', source: '1 taza (240 mL) ≈ 341 g' }
  },
  cornstarch: {
    'en-US': { name: 'Cornstarch', source: '1 cup (240 mL) ≈ 132 g' },
    'es-ES': { name: 'Maicena (almidón de maíz)', source: '1 taza (240 mL) ≈ 132 g' }
  },
  salt: {
    'en-US': { name: 'Fine table salt', source: '1 tsp (5 mL) ≈ 6 g' },
    'es-ES': { name: 'Sal fina', source: '1 cucharadita (5 mL) ≈ 6 g' }
  },
  cassava_flour: {
    'en-US': { name: 'Cassava flour', source: '1 cup (240 mL) ≈ 149 g' },
    'es-ES': { name: 'Harina de yuca', source: '1 taza (240 mL) ≈ 149 g' }
  }
};

export function getCulinaryIngredientDisplay(ing, locale = null) {
  if (!ing) return { name: '', source: '' };
  const loc = locale || getLocale();
  if (loc !== 'pt-BR' && CULINARY_I18N[ing.id]?.[loc]) {
    return CULINARY_I18N[ing.id][loc];
  }
  return { name: ing.name, source: ing.source };
}

const MASS_TO_G = { mg: 0.001, g: 1, kg: 1000 };
const VOL_TO_ML = { ml: 1, l: 1000, cup: 240, tbsp: 15, tsp: 5 };

export function convertCulinary(value, fromUnit, toUnit, ingredientId = '') {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(L(
      'Informe uma quantidade válida (>= 0).',
      'Enter a valid quantity (>= 0).',
      'Introduzca una cantidad válida (>= 0).'
    ));
  }
  if (fromUnit === toUnit) return { value: roundClean(value, 4), usedDensity: false };

  const fromMass = fromUnit in MASS_TO_G;
  const toMass = toUnit in MASS_TO_G;
  const fromVol = fromUnit in VOL_TO_ML;
  const toVol = toUnit in VOL_TO_ML;

  if (fromMass && toMass) {
    const grams = value * MASS_TO_G[fromUnit];
    return { value: roundClean(grams / MASS_TO_G[toUnit], 4), usedDensity: false };
  }
  if (fromVol && toVol) {
    const ml = value * VOL_TO_ML[fromUnit];
    return { value: roundClean(ml / VOL_TO_ML[toUnit], 4), usedDensity: false };
  }
  if ((fromMass && toVol) || (fromVol && toMass)) {
    const ing = CULINARY_INGREDIENTS.find((i) => i.id === ingredientId);
    if (!ing) {
      throw new Error(L(
        'Para converter entre massa (g/kg) e volume (mL/xícaras/colheres), selecione um ingrediente com densidade cadastrada.',
        'To convert between mass (g/kg) and volume (mL/cups/spoons), select an ingredient with known density.',
        'Para convertir entre masa (g/kg) y volumen (mL/tazas/cucharas), seleccione un ingrediente con densidad registrada.'
      ));
    }
    const localizedIng = { ...ing, ...getCulinaryIngredientDisplay(ing) };
    if (fromMass && toVol) {
      const grams = value * MASS_TO_G[fromUnit];
      const ml = grams / ing.densityGPerMl;
      return { value: roundClean(ml / VOL_TO_ML[toUnit], 2), usedDensity: true, ingredient: localizedIng };
    }
    const ml = value * VOL_TO_ML[fromUnit];
    const grams = ml * ing.densityGPerMl;
    return { value: roundClean(grams / MASS_TO_G[toUnit], 2), usedDensity: true, ingredient: localizedIng };
  }
  throw new Error(L(
    'Conversão direta não suportada para unidades/porções genéricas.',
    'Direct conversion is not supported for generic units/servings.',
    'La conversión directa no es compatible con unidades o raciones genéricas.'
  ));
}

export function convertOvenTemp(value, fromUnit) {
  if (!Number.isFinite(value)) {
    throw new Error(L('Informe uma temperatura válida.', 'Enter a valid temperature.', 'Introduzca una temperatura válida.'));
  }
  let c;
  if (fromUnit === 'C') c = value;
  else if (fromUnit === 'F') c = (value - 32) * (5 / 9);
  else if (fromUnit === 'K') c = value - 273.15;
  else {
    throw new Error(L('Unidade de temperatura inválida.', 'Invalid temperature unit.', 'Unidad de temperatura no válida.'));
  }

  if (c < -273.15) {
    throw new Error(L('Temperatura abaixo do zero absoluto.', 'Temperature below absolute zero.', 'Temperatura por debajo del cero absoluto.'));
  }
  const f = c * (9 / 5) + 32;
  const k = c + 273.15;

  let ovenLevel = L('Ambiente / Fora de forno', 'Ambient / Below oven range', 'Ambiente / Fuera de rango de horno');
  if (c >= 120 && c < 165) {
    ovenLevel = L('Forno baixo (120–160 °C)', 'Low oven (120–160 °C)', 'Horno bajo (120–160 °C)');
  } else if (c >= 165 && c < 205) {
    ovenLevel = L('Forno médio (170–200 °C)', 'Medium oven (170–200 °C)', 'Horno medio (170–200 °C)');
  } else if (c >= 205 && c <= 250) {
    ovenLevel = L('Forno alto (210–250 °C)', 'High oven (210–250 °C)', 'Horno alto (210–250 °C)');
  } else if (c > 250) {
    ovenLevel = L('Forno muito alto (> 250 °C)', 'Very high oven (> 250 °C)', 'Horno muy alto (> 250 °C)');
  }

  return { C: roundClean(c, 1), F: roundClean(f, 1), K: roundClean(k, 1), ovenLevel };
}

export function scaleRecipe(items, baseServings, targetServings) {
  if (!Number.isFinite(baseServings) || baseServings <= 0) {
    throw new Error(L(
      'Porções originais devem ser maiores que zero.',
      'Original servings must be greater than zero.',
      'Las raciones originales deben ser mayores que cero.'
    ));
  }
  if (!Number.isFinite(targetServings) || targetServings <= 0) {
    throw new Error(L(
      'Porções desejadas devem ser maiores que zero.',
      'Target servings must be greater than zero.',
      'Las raciones deseadas deben ser mayores que cero.'
    ));
  }
  const factor = targetServings / baseServings;
  return {
    factor: roundClean(factor, 4),
    items: items.map((it) => ({
      ...it,
      scaledQty: roundClean(Number(it.qty) * factor, 2)
    }))
  };
}

// ============================================================================
// 1.3 CALCULADORA DE VIAGENS
// ============================================================================

export const FUEL_TYPES = [
  { id: 'gasoline', name: 'Gasolina' },
  { id: 'ethanol', name: 'Etanol' },
  { id: 'diesel', name: 'Diesel' },
  { id: 'gnv', name: 'GNV (m³)' },
  { id: 'other', name: 'Outro combustível' }
];

const FUEL_TYPES_I18N = {
  gasoline: { 'en-US': 'Gasoline', 'es-ES': 'Gasolina' },
  ethanol: { 'en-US': 'Ethanol', 'es-ES': 'Etanol' },
  diesel: { 'en-US': 'Diesel', 'es-ES': 'Diésel' },
  gnv: { 'en-US': 'CNG (m³)', 'es-ES': 'GNC (m³)' },
  other: { 'en-US': 'Other fuel', 'es-ES': 'Otro combustible' }
};

export function getFuelTypeName(fuel, locale = null) {
  const loc = locale || getLocale();
  const id = typeof fuel === 'string' ? fuel : fuel?.id;
  if (loc !== 'pt-BR' && id && FUEL_TYPES_I18N[id]?.[loc]) {
    return FUEL_TYPES_I18N[id][loc];
  }
  if (typeof fuel === 'object' && fuel?.name) return fuel.name;
  const found = FUEL_TYPES.find((f) => f.id === id);
  return found ? found.name : String(id || '');
}

export function calcTrip({ distanceKm, consumptionKmL, fuelPrice, passengers = 1, tolls = 0, parking = 0, otherCosts = 0 }) {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) {
    throw new Error(L(
      'Informe uma distância maior que zero.',
      'Enter a distance greater than zero.',
      'Introduzca una distancia mayor que cero.'
    ));
  }
  if (!Number.isFinite(consumptionKmL) || consumptionKmL <= 0) {
    throw new Error(L(
      'Informe o consumo do veículo maior que zero.',
      'Enter vehicle fuel economy greater than zero.',
      'Introduzca un consumo del vehículo mayor que cero.'
    ));
  }
  if (!Number.isFinite(fuelPrice) || fuelPrice < 0) {
    throw new Error(L(
      'Informe um preço de combustível válido.',
      'Enter a valid fuel price.',
      'Introduzca un precio de combustible válido.'
    ));
  }
  if (!Number.isFinite(passengers) || passengers < 1) {
    throw new Error(L(
      'Informe ao menos 1 passageiro.',
      'Enter at least 1 passenger.',
      'Introduzca al menos 1 pasajero.'
    ));
  }

  const liters = distanceKm / consumptionKmL;
  const fuelCost = liters * fuelPrice;
  const extras = (Number(tolls) || 0) + (Number(parking) || 0) + (Number(otherCosts) || 0);
  const totalCost = fuelCost + extras;
  const costPerPassenger = totalCost / passengers;
  const costPerKm = totalCost / distanceKm;

  return {
    liters: roundClean(liters, 2),
    fuelCost: roundClean(fuelCost, 2),
    extras: roundClean(extras, 2),
    totalCost: roundClean(totalCost, 2),
    costPerPassenger: roundClean(costPerPassenger, 2),
    costPerKm: roundClean(costPerKm, 2)
  };
}

// ============================================================================
// 1.4 CALCULADORA DE DATAS E IDADE (COMPLETA)
// ============================================================================

const WEEKDAYS_BY_LOCALE = {
  'pt-BR': ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  'en-US': ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  'es-ES': ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
};

function getWeekdayName(dayIndex, locale = null) {
  const loc = locale || getLocale();
  const list = WEEKDAYS_BY_LOCALE[loc] || WEEKDAYS_BY_LOCALE['pt-BR'];
  return list[dayIndex] || '';
}

export function isLeapYear(year) {
  if (!Number.isInteger(year)) return false;
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function parseISODateUTC(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    throw new Error(L(
      'Data inválida. Use o formato AAAA-MM-DD.',
      'Invalid date. Use YYYY-MM-DD format.',
      'Fecha no válida. Use el formato AAAA-MM-DD.'
    ));
  }
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new Error(L(
      'Data inexistente no calendário.',
      'Calendar date does not exist.',
      'Fecha inexistente en el calendario.'
    ));
  }
  return dt;
}

export function calcBusinessDays(startStr, endStr) {
  let d1 = parseISODateUTC(startStr);
  let d2 = parseISODateUTC(endStr);
  if (d1 > d2) [d1, d2] = [d2, d1];
  let count = 0;
  const cur = new Date(d1.getTime());
  while (cur <= d2) {
    const day = cur.getUTCDay();
    if (day !== 0 && day !== 6) count++;
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return count;
}

export function calcDateDiffComplete(startStr, endStr) {
  const d1 = parseISODateUTC(startStr);
  const d2 = parseISODateUTC(endStr);
  const diffMs = d2.getTime() - d1.getTime();
  const totalDays = Math.round(Math.abs(diffMs) / 86400000);
  const businessDays = calcBusinessDays(startStr, endStr);
  return {
    totalDays,
    businessDays,
    weeks: roundClean(totalDays / 7, 2),
    monthsApprox: roundClean(totalDays / 30.4375, 2),
    yearsApprox: roundClean(totalDays / 365.25, 2),
    hours: totalDays * 24,
    direction: diffMs > 0 ? 'future' : diffMs < 0 ? 'past' : 'same',
    startWeekday: getWeekdayName(d1.getUTCDay()),
    endWeekday: getWeekdayName(d2.getUTCDay()),
    startLeap: isLeapYear(d1.getUTCFullYear()),
    endLeap: isLeapYear(d2.getUTCFullYear())
  };
}

export function calcExactAge(birthStr, refStr) {
  const birth = parseISODateUTC(birthStr);
  const ref = refStr ? parseISODateUTC(refStr) : new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  if (birth > ref) {
    throw new Error(L(
      'A data de nascimento não pode ser futura em relação à data de referência.',
      'Birth date cannot be in the future relative to the reference date.',
      'La fecha de nacimiento no puede ser posterior a la fecha de referencia.'
    ));
  }

  let years = ref.getUTCFullYear() - birth.getUTCFullYear();
  let months = ref.getUTCMonth() - birth.getUTCMonth();
  let days = ref.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    months--;
    const prevMonthLastDay = new Date(Date.UTC(ref.getUTCFullYear(), ref.getUTCMonth(), 0)).getUTCDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.round((ref.getTime() - birth.getTime()) / 86400000);
  return {
    years,
    months,
    days,
    totalDays,
    birthWeekday: getWeekdayName(birth.getUTCDay()),
    birthLeap: isLeapYear(birth.getUTCFullYear())
  };
}

export function shiftDateComplete(baseStr, deltaDays) {
  const dt = parseISODateUTC(baseStr);
  if (!Number.isFinite(deltaDays)) {
    throw new Error(L('Informe um número de dias válido.', 'Enter a valid number of days.', 'Introduzca un número de días válido.'));
  }
  dt.setUTCDate(dt.getUTCDate() + Math.trunc(deltaDays));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return {
    dateISO: `${y}-${m}-${d}`,
    weekday: getWeekdayName(dt.getUTCDay()),
    isLeap: isLeapYear(y)
  };
}

// ============================================================================
// 1.5 ROLETA E SORTEADOR PERSONALIZÁVEL (CSPRNG IMPARCIAL)
// ============================================================================

export function secureRandomIndex(max) {
  if (!Number.isInteger(max) || max <= 0) {
    throw new Error(L('O limite deve ser um inteiro positivo.', 'Limit must be a positive integer.', 'El límite debe ser un número entero positivo.'));
  }
  if (max === 1) return 0;
  const arr = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let val;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= limit);
  return val % max;
}

export function drawWinners(options, count = 1, allowRepeat = false) {
  if (!Array.isArray(options) || options.length === 0) {
    throw new Error(L(
      'Adicione pelo menos uma opção para sortear.',
      'Add at least one option to draw.',
      'Añada al menos una opción para sortear.'
    ));
  }
  const n = Math.max(1, Math.trunc(count));
  if (!allowRepeat && n > options.length) {
    throw new Error(L(
      'A quantidade de vencedores sem repetição não pode exceder o total de opções.',
      'The number of unique winners cannot exceed the total number of options.',
      'La cantidad de ganadores sin repetición no puede superar el total de opciones.'
    ));
  }
  const pool = [...options];
  const winners = [];
  for (let i = 0; i < n; i++) {
    const idx = secureRandomIndex(pool.length);
    winners.push(pool[idx]);
    if (!allowRepeat) pool.splice(idx, 1);
  }
  return winners;
}

export function drawNumberRange(min, max, count = 1, allowRepeat = false) {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new Error(L(
      'Informe um intervalo numérico inteiro válido (mínimo ≤ máximo).',
      'Enter a valid integer range (minimum ≤ maximum).',
      'Introduzca un rango numérico entero válido (mínimo ≤ máximo).'
    ));
  }
  const span = max - min + 1;
  if (!allowRepeat && count > span) {
    throw new Error(L(
      'Não há números suficientes no intervalo para sorteio sem repetição.',
      'Not enough numbers in the range for a draw without repetition.',
      'No hay suficientes números en el rango para un sorteo sin repetición.'
    ));
  }
  const results = [];
  const used = new Set();
  for (let i = 0; i < count; i++) {
    let num;
    do {
      num = min + secureRandomIndex(span);
    } while (!allowRepeat && used.has(num));
    used.add(num);
    results.push(num);
  }
  return results;
}

export function formTeams(names, teamCount) {
  const clean = names.map((s) => String(s).trim()).filter(Boolean);
  if (clean.length < 2) {
    throw new Error(L(
      'Informe pelo menos 2 participantes.',
      'Enter at least 2 participants.',
      'Introduzca al menos 2 participantes.'
    ));
  }
  if (!Number.isInteger(teamCount) || teamCount < 2 || teamCount > clean.length) {
    throw new Error(L(
      'Quantidade de equipes inválida.',
      'Invalid number of teams.',
      'Cantidad de equipos no válida.'
    ));
  }
  // Fisher-Yates CSPRNG shuffle
  const shuffled = [...clean];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const teamPrefix = L('Equipe', 'Team', 'Equipo');
  const teams = Array.from({ length: teamCount }, (_, i) => ({ name: `${teamPrefix} ${i + 1}`, members: [] }));
  shuffled.forEach((person, idx) => {
    teams[idx % teamCount].members.push(person);
  });
  return teams;
}
