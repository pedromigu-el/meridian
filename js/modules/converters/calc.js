// MERIDIAN Unit Converters — Pure Logic (Node-testable)
import { parseNumber, roundSmart } from '../../core/utils.js';

export const CONVERTER_GROUPS = {
  length: {
    name: 'Comprimento',
    units: {
      mm: { label: 'Milímetro (mm)', factor: 0.001 },
      cm: { label: 'Centímetro (cm)', factor: 0.01 },
      m: { label: 'Metro (m)', factor: 1 },
      km: { label: 'Quilômetro (km)', factor: 1000 },
      in: { label: 'Polegada (in)', factor: 0.0254 },
      ft: { label: 'Pé (ft)', factor: 0.3048 },
      yd: { label: 'Jarda (yd)', factor: 0.9144 },
      mi: { label: 'Milha (mi)', factor: 1609.344 }
    }
  },
  mass: {
    name: 'Massa',
    units: {
      mg: { label: 'Miligrama (mg)', factor: 0.000001 },
      g: { label: 'Grama (g)', factor: 0.001 },
      kg: { label: 'Quilograma (kg)', factor: 1 },
      t: { label: 'Tonelada (t)', factor: 1000 },
      oz: { label: 'Onça (oz)', factor: 0.028349523125 },
      lb: { label: 'Libra (lb)', factor: 0.45359237 }
    }
  },
  storage: {
    name: 'Armazenamento Digital',
    units: {
      bit: { label: 'Bit (b)', factor: 0.125 },
      B: { label: 'Byte (B)', factor: 1 },
      KB: { label: 'Kilobyte (KB - 1000)', factor: 1e3 },
      MB: { label: 'Megabyte (MB - 1000²)', factor: 1e6 },
      GB: { label: 'Gigabyte (GB - 1000³)', factor: 1e9 },
      TB: { label: 'Terabyte (TB - 1000⁴)', factor: 1e12 },
      KiB: { label: 'Kibibyte (KiB - 1024)', factor: 1024 },
      MiB: { label: 'Mebibyte (MiB - 1024²)', factor: 1048576 },
      GiB: { label: 'Gibibyte (GiB - 1024³)', factor: 1073741824 },
      TiB: { label: 'Tebibyte (TiB - 1024⁴)', factor: 1099511627776 }
    }
  },
  area: {
    name: 'Área',
    units: {
      mm2: { label: 'Milímetro quadrado (mm²)', factor: 1e-6 },
      cm2: { label: 'Centímetro quadrado (cm²)', factor: 1e-4 },
      m2: { label: 'Metro quadrado (m²)', factor: 1 },
      km2: { label: 'Quilômetro quadrado (km²)', factor: 1e6 },
      ha: { label: 'Hectare (ha)', factor: 1e4 },
      acre: { label: 'Acre (ac)', factor: 4046.8564224 },
      ft2: { label: 'Pé quadrado (ft²)', factor: 0.09290304 }
    }
  },
  volume: {
    name: 'Volume',
    units: {
      mL: { label: 'Mililitro (mL)', factor: 0.001 },
      cm3: { label: 'Centímetro cúbico (cm³)', factor: 0.001 },
      L: { label: 'Litro (L)', factor: 1 },
      m3: { label: 'Metro cúbico (m³)', factor: 1000 },
      gal: { label: 'Galão americano (gal)', factor: 3.785411784 },
      ft3: { label: 'Pé cúbico (ft³)', factor: 28.316846592 }
    }
  },
  time: {
    name: 'Tempo',
    units: {
      ms: { label: 'Milissegundo (ms)', factor: 0.001 },
      s: { label: 'Segundo (s)', factor: 1 },
      min: { label: 'Minuto (min)', factor: 60 },
      h: { label: 'Hora (h)', factor: 3600 },
      d: { label: 'Dia (d)', factor: 86400 },
      wk: { label: 'Semana (sem)', factor: 604800 }
    }
  },
  speed: {
    name: 'Velocidade',
    units: {
      ms: { label: 'Metro/segundo (m/s)', factor: 1 },
      kmh: { label: 'Quilômetro/hora (km/h)', factor: 1 / 3.6 },
      mph: { label: 'Milha/hora (mph)', factor: 0.44704 },
      kn: { label: 'Nó (kn)', factor: 0.5144444444 }
    }
  }
};

export function convertUnit(groupKey, value, fromUnit, toUnit) {
  const num = parseNumber(value, 'Valor');
  if (groupKey === 'temperature') {
    let c;
    if (fromUnit === 'C') c = num;
    else if (fromUnit === 'F') c = (num - 32) * (5 / 9);
    else if (fromUnit === 'K') c = num - 273.15;
    else throw new Error('Unidade de temperatura inválida.');

    if (c < -273.15) throw new Error('Temperatura abaixo do zero absoluto (-273,15 °C).');

    let out;
    if (toUnit === 'C') out = c;
    else if (toUnit === 'F') out = c * (9 / 5) + 32;
    else if (toUnit === 'K') out = c + 273.15;
    else throw new Error('Unidade de destino inválida.');

    return roundSmart(out, 4);
  }

  const group = CONVERTER_GROUPS[groupKey];
  if (!group || !group.units[fromUnit] || !group.units[toUnit]) {
    throw new Error('Categoria ou unidade de conversão inválida.');
  }
  const baseVal = num * group.units[fromUnit].factor;
  return roundSmart(baseVal / group.units[toUnit].factor, 6);
}
