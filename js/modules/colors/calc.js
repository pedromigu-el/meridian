// MERIDIAN Colors — Pure Color Math (sRGB, HSL, OKLCH, WCAG Contrast, Harmonies, CSS Gradients)
import { hexToRgb, rgbToHex } from '../image/ui.js';
import { L } from '../../core/i18n.js';

export function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h, s, l) {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0, g = 0, b = 0;
  if (hn < 60) [r, g, b] = [c, x, 0];
  else if (hn < 120) [r, g, b] = [x, c, 0];
  else if (hn < 180) [r, g, b] = [0, c, x];
  else if (hn < 240) [r, g, b] = [0, x, c];
  else if (hn < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex(Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255));
}

// OKLCH <-> sRGB (Björn Ottosson's Oklab matrices, with sRGB gamut clamping)
function linearToSrgb(c) {
  const clamped = Math.max(0, Math.min(1, c));
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function oklchToRgb(L, C, H) {
  const hRad = (H * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  return {
    r: Math.round(linearToSrgb(rLin) * 255),
    g: Math.round(linearToSrgb(gLin) * 255),
    b: Math.round(linearToSrgb(bLin) * 255)
  };
}

export function oklchToHex(L, C, H) {
  const { r, g, b } = oklchToRgb(L, C, H);
  return rgbToHex(r, g, b);
}

export function hexToOklch(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rl = srgbToLinear(r / 255);
  const gl = srgbToLinear(g / 255);
  const bl = srgbToLinear(b / 255);

  const l = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
  const m = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
  const s = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);

  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
  const bk = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;

  const C = Math.sqrt(a * a + bk * bk);
  let H = (Math.atan2(bk, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    L: Math.round(L * 1000) / 1000,
    C: Math.round(C * 1000) / 1000,
    H: Math.round(H * 10) / 10
  };
}

// WCAG 2.1 Relative Luminance & Contrast Ratio
export function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * srgbToLinear(r / 255) + 0.7152 * srgbToLinear(g / 255) + 0.0722 * srgbToLinear(b / 255);
}

export function getWcagContrast(hex1, hex2) {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  const rounded = Math.round(ratio * 100) / 100;
  return {
    ratio: rounded,
    aaNormal: rounded >= 4.5,
    aaLarge: rounded >= 3.0,
    aaaNormal: rounded >= 7.0
  };
}

export function getContrastingTextColor(hex) {
  const darkContrast = getWcagContrast(hex, '#15191F').ratio;
  const lightContrast = getWcagContrast(hex, '#F4F5F7').ratio;
  return darkContrast >= lightContrast ? '#15191F' : '#F4F5F7';
}

export function generateHarmonyPalette(baseHex, type = 'complementary') {
  const { r, g, b } = hexToRgb(baseHex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const normBase = rgbToHex(r, g, b);

  if (type === 'complementary') return [normBase, hslToHex(h + 180, s, l)];
  if (type === 'analogous') return [hslToHex(h - 30, s, l), normBase, hslToHex(h + 30, s, l)];
  if (type === 'triadic') return [normBase, hslToHex(h + 120, s, l), hslToHex(h + 240, s, l)];
  throw new Error(L('Tipo de harmonia inválido.', 'Invalid harmony type.', 'Tipo de armonía no válido.'));
}

export function buildGradientCSS({ type = 'linear', angle = 135, stops = [] }) {
  if (!Array.isArray(stops) || stops.length < 2) {
    throw new Error(L(
      'Informe pelo menos 2 cores para o gradiente.',
      'Provide at least 2 colors for the gradient.',
      'Indica al menos 2 colores para el degradado.'
    ));
  }
  const stopStr = stops.map((st) => `${st.color} ${st.pos}%`).join(', ');
  if (type === 'linear') return `linear-gradient(${angle}deg, ${stopStr})`;
  if (type === 'radial') return `radial-gradient(circle, ${stopStr})`;
  if (type === 'conic') return `conic-gradient(from ${angle}deg, ${stopStr})`;
  throw new Error(L('Tipo de gradiente inválido.', 'Invalid gradient type.', 'Tipo de degradado no válido.'));
}

// Paleta Inteligente de Imagens — Quantização, Deduplicação e Correspondência com MERIDIAN Colors
export function matchNearestMeridianColor(hex, library) {
  const { r, g, b } = hexToRgb(hex);
  let best = null;
  let bestDist = Infinity;
  for (const item of library) {
    const dr = r - item.rgb.r;
    const dg = g - item.rgb.g;
    const db = b - item.rgb.b;
    const d = Math.sqrt(dr * dr + dg * dg + db * db);
    if (d < bestDist) {
      bestDist = d;
      best = item;
    }
  }
  return {
    nearest: best,
    exact: bestDist === 0,
    distance: Math.round(bestDist * 10) / 10
  };
}

export function extractSmartPalette(rgbaData, library, { maxColors = 12, tolerance = 28 } = {}) {
  const step = Math.max(8, Math.min(32, Math.round(tolerance * 0.7)));
  const buckets = new Map();
  let totalValid = 0;

  for (let i = 0; i < rgbaData.length; i += 4) {
    if (rgbaData[i + 3] < 128) continue;
    totalValid++;
    const r = Math.min(255, Math.round(rgbaData[i] / step) * step);
    const g = Math.min(255, Math.round(rgbaData[i + 1] / step) * step);
    const b = Math.min(255, Math.round(rgbaData[i + 2] / step) * step);
    const key = `${r},${g},${b}`;
    buckets.set(key, (buckets.get(key) || 0) + 1);
  }

  const sorted = [...buckets.entries()].sort((a, b) => b[1] - a[1]);
  const selected = [];
  for (const [key, count] of sorted) {
    if (selected.length >= maxColors) break;
    const [r, g, b] = key.split(',').map(Number);
    const tooClose = selected.some((s) => {
      const d = Math.sqrt((r - s.r) ** 2 + (g - s.g) ** 2 + (b - s.b) ** 2);
      return d < tolerance;
    });
    if (tooClose) continue;
    const hex = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    const oklch = hexToOklch(hex);
    const match = library?.length ? matchNearestMeridianColor(hex, library) : null;
    selected.push({
      r, g, b, hex, hsl, oklch,
      percent: totalValid > 0 ? Math.round((count / totalValid) * 1000) / 10 : 0,
      match
    });
  }
  return selected;
}
