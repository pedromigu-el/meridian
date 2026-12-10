// MERIDIAN Unit Converters — Pure Logic (Node-testable)
import { parseNumber, roundSmart } from '../../core/utils.js';
import { L } from '../../core/i18n.js';

export const CONVERTER_GROUPS = {
  length: {
    name: 'Comprimento',
    nameEn: 'Length',
    nameEs: 'Longitud',
    units: {
      mm: { label: 'Milímetro (mm)', labelEn: 'Millimeter (mm)', labelEs: 'Milímetro (mm)', symbol: 'mm', factor: 0.001 },
      cm: { label: 'Centímetro (cm)', labelEn: 'Centimeter (cm)', labelEs: 'Centímetro (cm)', symbol: 'cm', factor: 0.01 },
      m: { label: 'Metro (m)', labelEn: 'Meter (m)', labelEs: 'Metro (m)', symbol: 'm', factor: 1 },
      km: { label: 'Quilômetro (km)', labelEn: 'Kilometer (km)', labelEs: 'Kilómetro (km)', symbol: 'km', factor: 1000 },
      in: { label: 'Polegada (in)', labelEn: 'Inch (in)', labelEs: 'Pulgada (in)', symbol: 'in', factor: 0.0254 },
      ft: { label: 'Pé (ft)', labelEn: 'Foot (ft)', labelEs: 'Pie (ft)', symbol: 'ft', factor: 0.3048 },
      yd: { label: 'Jarda (yd)', labelEn: 'Yard (yd)', labelEs: 'Yarda (yd)', symbol: 'yd', factor: 0.9144 },
      mi: { label: 'Milha (mi)', labelEn: 'Mile (mi)', labelEs: 'Milla (mi)', symbol: 'mi', factor: 1609.344 }
    }
  },
  mass: {
    name: 'Massa',
    nameEn: 'Mass',
    nameEs: 'Masa',
    units: {
      mg: { label: 'Miligrama (mg)', labelEn: 'Milligram (mg)', labelEs: 'Miligramo (mg)', symbol: 'mg', factor: 0.000001 },
      g: { label: 'Grama (g)', labelEn: 'Gram (g)', labelEs: 'Gramo (g)', symbol: 'g', factor: 0.001 },
      kg: { label: 'Quilograma (kg)', labelEn: 'Kilogram (kg)', labelEs: 'Kilogramo (kg)', symbol: 'kg', factor: 1 },
      t: { label: 'Tonelada (t)', labelEn: 'Metric ton (t)', labelEs: 'Tonelada (t)', symbol: 't', factor: 1000 },
      oz: { label: 'Onça (oz)', labelEn: 'Ounce (oz)', labelEs: 'Onza (oz)', symbol: 'oz', factor: 0.028349523125 },
      lb: { label: 'Libra (lb)', labelEn: 'Pound (lb)', labelEs: 'Libra (lb)', symbol: 'lb', factor: 0.45359237 }
    }
  },
  storage: {
    name: 'Armazenamento Digital',
    nameEn: 'Digital Storage',
    nameEs: 'Almacenamiento digital',
    units: {
      bit: { label: 'Bit (b)', labelEn: 'Bit (b)', labelEs: 'Bit (b)', symbol: 'b', factor: 0.125 },
      B: { label: 'Byte (B)', labelEn: 'Byte (B)', labelEs: 'Byte (B)', symbol: 'B', factor: 1 },
      KB: { label: 'Kilobyte (KB - 1000)', labelEn: 'Kilobyte (KB - 1000)', labelEs: 'Kilobyte (KB - 1000)', symbol: 'KB', factor: 1e3 },
      MB: { label: 'Megabyte (MB - 1000²)', labelEn: 'Megabyte (MB - 1000²)', labelEs: 'Megabyte (MB - 1000²)', symbol: 'MB', factor: 1e6 },
      GB: { label: 'Gigabyte (GB - 1000³)', labelEn: 'Gigabyte (GB - 1000³)', labelEs: 'Gigabyte (GB - 1000³)', symbol: 'GB', factor: 1e9 },
      TB: { label: 'Terabyte (TB - 1000⁴)', labelEn: 'Terabyte (TB - 1000⁴)', labelEs: 'Terabyte (TB - 1000⁴)', symbol: 'TB', factor: 1e12 },
      KiB: { label: 'Kibibyte (KiB - 1024)', labelEn: 'Kibibyte (KiB - 1024)', labelEs: 'Kibibyte (KiB - 1024)', symbol: 'KiB', factor: 1024 },
      MiB: { label: 'Mebibyte (MiB - 1024²)', labelEn: 'Mebibyte (MiB - 1024²)', labelEs: 'Mebibyte (MiB - 1024²)', symbol: 'MiB', factor: 1048576 },
      GiB: { label: 'Gibibyte (GiB - 1024³)', labelEn: 'Gibibyte (GiB - 1024³)', labelEs: 'Gibibyte (GiB - 1024³)', symbol: 'GiB', factor: 1073741824 },
      TiB: { label: 'Tebibyte (TiB - 1024⁴)', labelEn: 'Tebibyte (TiB - 1024⁴)', labelEs: 'Tebibyte (TiB - 1024⁴)', symbol: 'TiB', factor: 1099511627776 }
    }
  },
  area: {
    name: 'Área',
    nameEn: 'Area',
    nameEs: 'Área',
    units: {
      mm2: { label: 'Milímetro quadrado (mm²)', labelEn: 'Square millimeter (mm²)', labelEs: 'Milímetro cuadrado (mm²)', symbol: 'mm²', factor: 1e-6 },
      cm2: { label: 'Centímetro quadrado (cm²)', labelEn: 'Square centimeter (cm²)', labelEs: 'Centímetro cuadrado (cm²)', symbol: 'cm²', factor: 1e-4 },
      m2: { label: 'Metro quadrado (m²)', labelEn: 'Square meter (m²)', labelEs: 'Metro cuadrado (m²)', symbol: 'm²', factor: 1 },
      km2: { label: 'Quilômetro quadrado (km²)', labelEn: 'Square kilometer (km²)', labelEs: 'Kilómetro cuadrado (km²)', symbol: 'km²', factor: 1e6 },
      ha: { label: 'Hectare (ha)', labelEn: 'Hectare (ha)', labelEs: 'Hectárea (ha)', symbol: 'ha', factor: 1e4 },
      acre: { label: 'Acre (ac)', labelEn: 'Acre (ac)', labelEs: 'Acre (ac)', symbol: 'ac', factor: 4046.8564224 },
      ft2: { label: 'Pé quadrado (ft²)', labelEn: 'Square foot (ft²)', labelEs: 'Pie cuadrado (ft²)', symbol: 'ft²', factor: 0.09290304 }
    }
  },
  volume: {
    name: 'Volume',
    nameEn: 'Volume',
    nameEs: 'Volumen',
    units: {
      mL: { label: 'Mililitro (mL)', labelEn: 'Milliliter (mL)', labelEs: 'Mililitro (mL)', symbol: 'mL', factor: 0.001 },
      cm3: { label: 'Centímetro cúbico (cm³)', labelEn: 'Cubic centimeter (cm³)', labelEs: 'Centímetro cúbico (cm³)', symbol: 'cm³', factor: 0.001 },
      L: { label: 'Litro (L)', labelEn: 'Liter (L)', labelEs: 'Litro (L)', symbol: 'L', factor: 1 },
      m3: { label: 'Metro cúbico (m³)', labelEn: 'Cubic meter (m³)', labelEs: 'Metro cúbico (m³)', symbol: 'm³', factor: 1000 },
      gal: { label: 'Galão americano (gal)', labelEn: 'US gallon (gal)', labelEs: 'Galón estadounidense (gal)', symbol: 'gal', factor: 3.785411784 },
      ft3: { label: 'Pé cúbico (ft³)', labelEn: 'Cubic foot (ft³)', labelEs: 'Pie cúbico (ft³)', symbol: 'ft³', factor: 28.316846592 }
    }
  },
  time: {
    name: 'Tempo',
    nameEn: 'Time',
    nameEs: 'Tiempo',
    units: {
      ms: { label: 'Milissegundo (ms)', labelEn: 'Millisecond (ms)', labelEs: 'Milisegundo (ms)', symbol: 'ms', factor: 0.001 },
      s: { label: 'Segundo (s)', labelEn: 'Second (s)', labelEs: 'Segundo (s)', symbol: 's', factor: 1 },
      min: { label: 'Minuto (min)', labelEn: 'Minute (min)', labelEs: 'Minuto (min)', symbol: 'min', factor: 60 },
      h: { label: 'Hora (h)', labelEn: 'Hour (h)', labelEs: 'Hora (h)', symbol: 'h', factor: 3600 },
      d: { label: 'Dia (d)', labelEn: 'Day (d)', labelEs: 'Día (d)', symbol: 'd', factor: 86400 },
      wk: { label: 'Semana (sem)', labelEn: 'Week (wk)', labelEs: 'Semana (sem)', symbol: 'sem', symbolEn: 'wk', symbolEs: 'sem', factor: 604800 }
    }
  },
  speed: {
    name: 'Velocidade',
    nameEn: 'Speed',
    nameEs: 'Velocidad',
    units: {
      ms: { label: 'Metro/segundo (m/s)', labelEn: 'Meter per second (m/s)', labelEs: 'Metro por segundo (m/s)', symbol: 'm/s', factor: 1 },
      kmh: { label: 'Quilômetro/hora (km/h)', labelEn: 'Kilometer per hour (km/h)', labelEs: 'Kilómetro por hora (km/h)', symbol: 'km/h', factor: 1 / 3.6 },
      mph: { label: 'Milha/hora (mph)', labelEn: 'Mile per hour (mph)', labelEs: 'Milla por hora (mph)', symbol: 'mph', factor: 0.44704 },
      kn: { label: 'Nó (kn)', labelEn: 'Knot (kn)', labelEs: 'Nudo (kn)', symbol: 'kn', factor: 0.5144444444 }
    }
  }
};

export const TEMPERATURE_GROUP = {
  name: 'Temperatura',
  nameEn: 'Temperature',
  nameEs: 'Temperatura',
  units: {
    C: { label: 'Celsius (°C)', labelEn: 'Celsius (°C)', labelEs: 'Celsius (°C)', symbol: '°C' },
    F: { label: 'Fahrenheit (°F)', labelEn: 'Fahrenheit (°F)', labelEs: 'Fahrenheit (°F)', symbol: '°F' },
    K: { label: 'Kelvin (K)', labelEn: 'Kelvin (K)', labelEs: 'Kelvin (K)', symbol: 'K' }
  }
};

export function getGroupLabel(groupKey, locale = null) {
  const group = groupKey === 'temperature' ? TEMPERATURE_GROUP : CONVERTER_GROUPS[groupKey];
  if (!group) return String(groupKey ?? '');
  return L(group.name, group.nameEn || group.name, group.nameEs || group.name, locale);
}

export function getUnitLabel(groupKey, unitKey, locale = null) {
  const group = groupKey === 'temperature' ? TEMPERATURE_GROUP : CONVERTER_GROUPS[groupKey];
  const unit = group?.units?.[unitKey];
  if (!unit) return String(unitKey ?? '');
  return L(unit.label, unit.labelEn || unit.label, unit.labelEs || unit.label, locale);
}

export function getUnitSymbol(groupKey, unitKey, locale = null) {
  const group = groupKey === 'temperature' ? TEMPERATURE_GROUP : CONVERTER_GROUPS[groupKey];
  const unit = group?.units?.[unitKey];
  if (!unit) return String(unitKey ?? '');
  const base = unit.symbol || String(unitKey);
  return L(base, unit.symbolEn || base, unit.symbolEs || base, locale);
}

export function convertUnit(groupKey, value, fromUnit, toUnit) {
  const num = parseNumber(value, L('Valor', 'Value', 'Valor'));
  if (groupKey === 'temperature') {
    let c;
    if (fromUnit === 'C') c = num;
    else if (fromUnit === 'F') c = (num - 32) * (5 / 9);
    else if (fromUnit === 'K') c = num - 273.15;
    else {
      throw new Error(L(
        'Unidade de temperatura inválida.',
        'Invalid temperature unit.',
        'Unidad de temperatura no válida.'
      ));
    }

    if (c < -273.15) {
      throw new Error(L(
        'Temperatura abaixo do zero absoluto (-273,15 °C).',
        'Temperature below absolute zero (-273.15 °C).',
        'Temperatura por debajo del cero absoluto (-273,15 °C).'
      ));
    }

    let out;
    if (toUnit === 'C') out = c;
    else if (toUnit === 'F') out = c * (9 / 5) + 32;
    else if (toUnit === 'K') out = c + 273.15;
    else {
      throw new Error(L(
        'Unidade de destino inválida.',
        'Invalid target unit.',
        'Unidad de destino no válida.'
      ));
    }

    return roundSmart(out, 4);
  }

  const group = CONVERTER_GROUPS[groupKey];
  if (!group || !group.units[fromUnit] || !group.units[toUnit]) {
    throw new Error(L(
      'Categoria ou unidade de conversão inválida.',
      'Invalid conversion category or unit.',
      'Categoría o unidad de conversión no válida.'
    ));
  }
  const baseVal = num * group.units[fromUnit].factor;
  return roundSmart(baseVal / group.units[toUnit].factor, 6);
}
