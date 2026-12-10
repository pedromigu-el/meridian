// MERIDIAN Colors 2.1 — 50 Famílias × 10 Tonalidades = 500 Cores Únicas (OKLCH -> sRGB)
import { oklchToHex, rgbToHsl, hexToOklch } from '../modules/colors/calc.js';
import { hexToRgb, rgbToHex } from '../modules/image/ui.js';

export const COLOR_SHADES = [
  'Muito clara',
  'Extra clara',
  'Clara',
  'Suave',
  'Média clara',
  'Original',
  'Média escura',
  'Escura',
  'Extra escura',
  'Muito escura'
];

// Curva perceptual de luminosidade OKLCH (Original = índice 5)
const DEFAULT_L = [0.955, 0.905, 0.845, 0.775, 0.695, 0.605, 0.515, 0.425, 0.335, 0.245];
const DEFAULT_C_SCALE = [0.22, 0.36, 0.52, 0.68, 0.86, 1.0, 0.92, 0.80, 0.65, 0.48];

// 50 famílias com parâmetros OKLCH distintos (hue, chroma base, opcional customL)
const FAMILY_SPECS = [
  { family: 'Vermelho',      h: 27,  c: 0.22 },
  { family: 'Carmim',        h: 15,  c: 0.21 },
  { family: 'Escarlate',     h: 34,  c: 0.23 },
  { family: 'Coral',         h: 40,  c: 0.17 },
  { family: 'Salmão',        h: 36,  c: 0.13 },
  { family: 'Rosa',          h: 355, c: 0.17 },
  { family: 'Rosa antigo',   h: 8,   c: 0.085 },
  { family: 'Pink',          h: 342, c: 0.22 },
  { family: 'Magenta',       h: 328, c: 0.23 },
  { family: 'Fúcsia',        h: 318, c: 0.24 },
  { family: 'Roxo',          h: 300, c: 0.21 },
  { family: 'Violeta',       h: 288, c: 0.20 },
  { family: 'Lavanda',       h: 282, c: 0.11 },
  { family: 'Lilás',         h: 308, c: 0.12 },
  { family: 'Índigo',        h: 272, c: 0.19 },
  { family: 'Azul-marinho',  h: 262, c: 0.14, lShift: -0.09 },
  { family: 'Azul royal',    h: 256, c: 0.22 },
  { family: 'Azul',          h: 248, c: 0.19 },
  { family: 'Azul céu',      h: 232, c: 0.14 },
  { family: 'Azul aço',      h: 242, c: 0.08 },
  { family: 'Ciano',         h: 210, c: 0.16 },
  { family: 'Turquesa',      h: 192, c: 0.15 },
  { family: 'Azul petróleo', h: 215, c: 0.09, lShift: -0.06 },
  { family: 'Verde-água',    h: 176, c: 0.13 },
  { family: 'Menta',         h: 162, c: 0.12 },
  { family: 'Verde',         h: 145, c: 0.19 },
  { family: 'Esmeralda',     h: 155, c: 0.17 },
  { family: 'Verde floresta',h: 142, c: 0.12, lShift: -0.08 },
  { family: 'Oliva',         h: 112, c: 0.10, lShift: -0.04 },
  { family: 'Lima',          h: 128, c: 0.20 },
  { family: 'Amarelo',       h: 98,  c: 0.19, lShift: 0.05 },
  { family: 'Dourado',       h: 88,  c: 0.16 },
  { family: 'Mostarda',      h: 82,  c: 0.13, lShift: -0.03 },
  { family: 'Âmbar',         h: 72,  c: 0.18 },
  { family: 'Laranja',       h: 55,  c: 0.20 },
  { family: 'Tangerina',     h: 48,  c: 0.21 },
  { family: 'Pêssego',       h: 58,  c: 0.10, lShift: 0.04 },
  { family: 'Terracota',     h: 42,  c: 0.12, lShift: -0.04 },
  { family: 'Ferrugem',      h: 35,  c: 0.14, lShift: -0.08 },
  { family: 'Marrom',        h: 50,  c: 0.085, lShift: -0.07 },
  { family: 'Chocolate',     h: 44,  c: 0.075, lShift: -0.11 },
  { family: 'Café',          h: 56,  c: 0.055, lShift: -0.12 },
  { family: 'Caramelo',      h: 64,  c: 0.11 },
  { family: 'Bege',          h: 80,  c: 0.045, lShift: 0.03 },
  { family: 'Areia',         h: 86,  c: 0.055, lShift: 0.02 },
  { family: 'Creme',         h: 95,  c: 0.035, lShift: 0.06 },
  { family: 'Cinza',         h: 250, c: 0.008 },
  { family: 'Grafite',       h: 252, c: 0.018, lShift: -0.10 },
  { family: 'Preto',         h: 255, c: 0.012, customL: [0.42, 0.37, 0.32, 0.27, 0.22, 0.18, 0.14, 0.10, 0.06, 0.0] },
  { family: 'Branco',        h: 245, c: 0.006, customL: [1.0, 0.985, 0.97, 0.955, 0.94, 0.925, 0.905, 0.885, 0.865, 0.845] }
];

function buildUniqueLibrary() {
  const usedHex = new Set();
  const families = [];
  const allColors = [];

  for (const spec of FAMILY_SPECS) {
    const hexes = [];
    for (let idx = 0; idx < 10; idx++) {
      const baseL = spec.customL
        ? spec.customL[idx]
        : Math.max(0.14, Math.min(0.975, DEFAULT_L[idx] + (spec.lShift || 0)));
      const baseC = spec.c * DEFAULT_C_SCALE[idx];
      let hex = oklchToHex(baseL, baseC, spec.h);

      // Garantia determinística de unicidade absoluta no espaço sRGB
      if (usedHex.has(hex)) {
        const { r, g, b } = hexToRgb(hex);
        let found = false;
        for (let delta = 1; delta <= 12 && !found; delta++) {
          for (const [dr, dg, db] of [[delta, 0, 0], [0, delta, 0], [0, 0, delta], [-delta, 0, 0], [0, -delta, 0], [0, 0, -delta]]) {
            const nr = Math.max(0, Math.min(255, r + dr));
            const ng = Math.max(0, Math.min(255, g + dg));
            const nb = Math.max(0, Math.min(255, b + db));
            const cand = rgbToHex(nr, ng, nb);
            if (!usedHex.has(cand)) {
              hex = cand;
              found = true;
              break;
            }
          }
        }
      }
      usedHex.add(hex);
      hexes.push(hex);

      const rgb = hexToRgb(hex);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      const oklch = hexToOklch(hex);
      allColors.push({
        name: `${spec.family} ${COLOR_SHADES[idx]}`,
        family: spec.family,
        shade: COLOR_SHADES[idx],
        shadeIndex: idx,
        hex,
        rgb,
        hsl,
        oklch
      });
    }
    families.push({ family: spec.family, hexes });
  }

  return { families, allColors };
}

export const FAMILY_NAMES_EN = {
  'Vermelho': 'Red', 'Carmim': 'Crimson', 'Escarlate': 'Scarlet', 'Coral': 'Coral', 'Salmão': 'Salmon',
  'Rosa': 'Pink', 'Rosa antigo': 'Dusty Rose', 'Pink': 'Hot Pink', 'Magenta': 'Magenta', 'Fúcsia': 'Fuchsia',
  'Roxo': 'Purple', 'Violeta': 'Violet', 'Lavanda': 'Lavender', 'Lilás': 'Lilac', 'Índigo': 'Indigo',
  'Azul-marinho': 'Navy Blue', 'Azul royal': 'Royal Blue', 'Azul': 'Blue', 'Azul céu': 'Sky Blue', 'Azul aço': 'Steel Blue',
  'Ciano': 'Cyan', 'Turquesa': 'Turquoise', 'Azul petróleo': 'Teal', 'Verde-água': 'Aqua Green', 'Menta': 'Mint',
  'Verde': 'Green', 'Esmeralda': 'Emerald', 'Verde floresta': 'Forest Green', 'Oliva': 'Olive', 'Lima': 'Lime',
  'Amarelo': 'Yellow', 'Dourado': 'Gold', 'Mostarda': 'Mustard', 'Âmbar': 'Amber', 'Laranja': 'Orange',
  'Tangerina': 'Tangerine', 'Pêssego': 'Peach', 'Terracota': 'Terracotta', 'Ferrugem': 'Rust', 'Marrom': 'Brown',
  'Chocolate': 'Chocolate', 'Café': 'Coffee', 'Caramelo': 'Caramel', 'Bege': 'Beige', 'Areia': 'Sand',
  'Creme': 'Cream', 'Cinza': 'Gray', 'Grafite': 'Graphite', 'Preto': 'Black', 'Branco': 'White',
  // Pastel families
  'Rosa pastel': 'Pastel Pink', 'Azul pastel': 'Pastel Blue', 'Verde pastel': 'Pastel Green',
  'Amarelo pastel': 'Pastel Yellow', 'Lilás pastel': 'Pastel Lilac', 'Lavanda pastel': 'Pastel Lavender',
  'Pêssego pastel': 'Pastel Peach', 'Menta pastel': 'Pastel Mint', 'Coral pastel': 'Pastel Coral',
  'Turquesa pastel': 'Pastel Turquoise', 'Bege pastel': 'Pastel Beige', 'Cinza pastel': 'Pastel Gray',
  'Salmão pastel': 'Pastel Salmon', 'Violeta pastel': 'Pastel Violet', 'Azul-céu pastel': 'Pastel Sky Blue',
  'Verde-água pastel': 'Pastel Aqua', 'Areia pastel': 'Pastel Sand', 'Malva pastel': 'Pastel Mauve'
};

export const FAMILY_NAMES_ES = {
  'Vermelho': 'Rojo', 'Carmim': 'Carmesí', 'Escarlate': 'Escarlata', 'Coral': 'Coral', 'Salmão': 'Salmón',
  'Rosa': 'Rosa', 'Rosa antigo': 'Rosa antiguo', 'Pink': 'Rosa intenso', 'Magenta': 'Magenta', 'Fúcsia': 'Fucsia',
  'Roxo': 'Morado', 'Violeta': 'Violeta', 'Lavanda': 'Lavanda', 'Lilás': 'Lila', 'Índigo': 'Índigo',
  'Azul-marinho': 'Azul marino', 'Azul royal': 'Azul real', 'Azul': 'Azul', 'Azul céu': 'Azul cielo', 'Azul aço': 'Azul acero',
  'Ciano': 'Cian', 'Turquesa': 'Turquesa', 'Azul petróleo': 'Azul petróleo', 'Verde-água': 'Verde agua', 'Menta': 'Menta',
  'Verde': 'Verde', 'Esmeralda': 'Esmeralda', 'Verde floresta': 'Verde bosque', 'Oliva': 'Oliva', 'Lima': 'Lima',
  'Amarelo': 'Amarillo', 'Dourado': 'Dorado', 'Mostarda': 'Mostaza', 'Âmbar': 'Ámbar', 'Laranja': 'Naranja',
  'Tangerina': 'Mandarina', 'Pêssego': 'Melocotón', 'Terracota': 'Terracota', 'Ferrugem': 'Óxido', 'Marrom': 'Marrón',
  'Chocolate': 'Chocolate', 'Café': 'Café', 'Caramelo': 'Caramelo', 'Bege': 'Beige', 'Areia': 'Arena',
  'Creme': 'Crema', 'Cinza': 'Gris', 'Grafite': 'Grafito', 'Preto': 'Negro', 'Branco': 'Blanco',
  // Pastel families
  'Rosa pastel': 'Rosa pastel', 'Azul pastel': 'Azul pastel', 'Verde pastel': 'Verde pastel',
  'Amarelo pastel': 'Amarillo pastel', 'Lilás pastel': 'Lila pastel', 'Lavanda pastel': 'Lavanda pastel',
  'Pêssego pastel': 'Melocotón pastel', 'Menta pastel': 'Menta pastel', 'Coral pastel': 'Coral pastel',
  'Turquesa pastel': 'Turquesa pastel', 'Bege pastel': 'Beige pastel', 'Cinza pastel': 'Gris pastel',
  'Salmão pastel': 'Salmón pastel', 'Violeta pastel': 'Violeta pastel', 'Azul-céu pastel': 'Azul cielo pastel',
  'Verde-água pastel': 'Verde agua pastel', 'Areia pastel': 'Arena pastel', 'Malva pastel': 'Malva pastel'
};

export const SHADE_NAMES_EN = {
  'Muito clara': 'Very Light',
  'Extra clara': 'Extra Light',
  'Clara': 'Light',
  'Suave': 'Soft',
  'Média clara': 'Medium Light',
  'Original': 'Original',
  'Média escura': 'Medium Dark',
  'Escura': 'Dark',
  'Extra escura': 'Extra Dark',
  'Muito escura': 'Very Dark',
  // Pastel shades
  'Brisa': 'Breeze',
  'Névoa': 'Mist',
  'Doce': 'Sweet',
  'Profundo': 'Deep'
};

export const SHADE_NAMES_ES = {
  'Muito clara': 'Muy claro',
  'Extra clara': 'Extra claro',
  'Clara': 'Claro',
  'Suave': 'Suave',
  'Média clara': 'Medio claro',
  'Original': 'Original',
  'Média escura': 'Medio oscuro',
  'Escura': 'Oscuro',
  'Extra escura': 'Extra oscuro',
  'Muito escura': 'Muy oscuro',
  // Pastel shades
  'Brisa': 'Brisa',
  'Névoa': 'Niebla',
  'Doce': 'Dulce',
  'Profundo': 'Profundo'
};

export function getFamilyDisplayName(familyPt, locale = 'pt-BR') {
  if (locale === 'en-US') return FAMILY_NAMES_EN[familyPt] || familyPt;
  if (locale === 'es-ES') return FAMILY_NAMES_ES[familyPt] || familyPt;
  return familyPt;
}

export function getShadeDisplayName(shadePt, locale = 'pt-BR') {
  if (locale === 'en-US') return SHADE_NAMES_EN[shadePt] || shadePt;
  if (locale === 'es-ES') return SHADE_NAMES_ES[shadePt] || shadePt;
  return shadePt;
}

export function getColorDisplayName(color, locale = 'pt-BR') {
  if (!color) return '';
  const fam = getFamilyDisplayName(color.family, locale);
  const sh = getShadeDisplayName(color.shade, locale);
  return color.collection === 'pastel' ? `${fam} — ${sh}` : `${fam} ${sh}`;
}

export function getSortedFamilies(families, locale = 'pt-BR') {
  return [...families].sort((a, b) =>
    getFamilyDisplayName(a.family, locale).localeCompare(getFamilyDisplayName(b.family, locale), locale, { sensitivity: 'base' })
  );
}

const PASTEL_SHADES = ['Brisa', 'Névoa', 'Suave', 'Doce', 'Profundo'];
const PASTEL_L = [0.942, 0.910, 0.878, 0.844, 0.808];
const PASTEL_C_SCALE = [0.55, 0.72, 0.88, 0.96, 1.0];

const PASTEL_SPECS = [
  { family: 'Rosa pastel',       h: 354, c: 0.068 },
  { family: 'Azul pastel',       h: 246, c: 0.066 },
  { family: 'Verde pastel',      h: 146, c: 0.068 },
  { family: 'Amarelo pastel',    h: 98,  c: 0.072 },
  { family: 'Lilás pastel',      h: 308, c: 0.062 },
  { family: 'Lavanda pastel',    h: 282, c: 0.060 },
  { family: 'Pêssego pastel',    h: 56,  c: 0.064 },
  { family: 'Menta pastel',      h: 164, c: 0.062 },
  { family: 'Coral pastel',      h: 36,  c: 0.070 },
  { family: 'Turquesa pastel',   h: 194, c: 0.062 },
  { family: 'Bege pastel',       h: 80,  c: 0.032 },
  { family: 'Cinza pastel',      h: 252, c: 0.012 },
  { family: 'Salmão pastel',     h: 28,  c: 0.066 },
  { family: 'Violeta pastel',    h: 292, c: 0.065 },
  { family: 'Azul-céu pastel',   h: 228, c: 0.064 },
  { family: 'Verde-água pastel', h: 178, c: 0.060 },
  { family: 'Areia pastel',      h: 88,  c: 0.038 },
  { family: 'Malva pastel',      h: 332, c: 0.056 }
];

const NEUTRAL_FAMILIES = new Set(['Cinza', 'Grafite', 'Preto', 'Branco', 'Creme', 'Bege']);
const NATURAL_FAMILIES = new Set(['Verde', 'Verde floresta', 'Oliva', 'Marrom', 'Chocolate', 'Café', 'Caramelo', 'Terracota', 'Ferrugem', 'Areia', 'Bege', 'Menta', 'Esmeralda']);

function resolveUniqueHex(hex, usedHex) {
  if (!usedHex.has(hex)) return hex;
  const { r, g, b } = hexToRgb(hex);
  for (let delta = 1; delta <= 16; delta++) {
    for (const [dr, dg, db] of [[delta, 0, 0], [0, delta, 0], [0, 0, delta], [-delta, 0, 0], [0, -delta, 0], [0, 0, -delta]]) {
      const nr = Math.max(0, Math.min(255, r + dr));
      const ng = Math.max(0, Math.min(255, g + dg));
      const nb = Math.max(0, Math.min(255, b + db));
      const cand = rgbToHex(nr, ng, nb);
      if (!usedHex.has(cand)) return cand;
    }
  }
  return hex;
}

const built = buildUniqueLibrary();
export const COLOR_FAMILIES = built.families;
export const COLOR_LIBRARY = built.allColors.map((c) => ({
  ...c,
  collection: 'main',
  styles: [
    ...(NEUTRAL_FAMILIES.has(c.family) ? ['neutral'] : []),
    ...(NATURAL_FAMILIES.has(c.family) ? ['natural'] : []),
    ...(c.oklch.C >= 0.13 ? ['vibrant'] : [])
  ]
}));

// Constrói a coleção pastel exclusiva (90 cores) garantindo unicidade global de HEX
const globalUsedHex = new Set(COLOR_LIBRARY.map((c) => c.hex));
export const PASTEL_FAMILIES = [];
export const PASTEL_LIBRARY = [];

for (const spec of PASTEL_SPECS) {
  const hexes = [];
  for (let idx = 0; idx < PASTEL_SHADES.length; idx++) {
    const rawHex = oklchToHex(PASTEL_L[idx], spec.c * PASTEL_C_SCALE[idx], spec.h);
    const hex = resolveUniqueHex(rawHex, globalUsedHex);
    globalUsedHex.add(hex);
    hexes.push(hex);

    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const oklch = hexToOklch(hex);
    PASTEL_LIBRARY.push({
      name: `${spec.family} — ${PASTEL_SHADES[idx]}`,
      family: spec.family,
      shade: PASTEL_SHADES[idx],
      shadeIndex: idx,
      hex,
      rgb,
      hsl,
      oklch,
      collection: 'pastel',
      styles: ['pastel']
    });
  }
  PASTEL_FAMILIES.push({ family: spec.family, hexes });
}

export const ALL_COLORS_LIBRARY = [...COLOR_LIBRARY, ...PASTEL_LIBRARY];
