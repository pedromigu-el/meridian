// MERIDIAN Deterministic Color Harmonies & Smart Inspirations Engine
// Algorithm Version: 1.0.0 — 100% deterministic (zero Math.random, zero timestamps, zero external APIs)
import { hexToRgb, rgbToHex } from '../image/ui.js';
import { hexToOklch, oklchToHex, getWcagContrast, matchNearestMeridianColor } from './calc.js';
import { ALL_COLORS_LIBRARY, getFamilyDisplayName, getColorDisplayName } from '../../data/color-library.js';
import { L } from '../../core/i18n.js';

export const PALETTE_ALGO_VERSION = '1.0.0';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function wrapHue(h) {
  return ((h % 360) + 360) % 360;
}

export function normalizeBaseColor(input) {
  if (typeof input === 'string') {
    const clean = input.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      const exp = clean.split('').map((c) => c + c).join('');
      return '#' + exp.toUpperCase();
    }
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return '#' + clean.toUpperCase();
    }
    const rgbMatch = input.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
    if (rgbMatch) {
      return rgbToHex(Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3]));
    }
  } else if (input && typeof input === 'object') {
    if ('r' in input && 'g' in input && 'b' in input) {
      return rgbToHex(Number(input.r), Number(input.g), Number(input.b));
    }
  }
  throw new Error(L(
    'Cor base inválida. Informe um código HEX (#RRGGBB) ou RGB válido.',
    'Invalid base color. Enter a valid HEX (#RRGGBB) or RGB code.',
    'Color base no válido. Introduce un código HEX (#RRGGBB) o RGB válido.'
  ));
}

function mkColor(L, C, H) {
  return oklchToHex(clamp(L, 0.08, 0.97), clamp(C, 0.005, 0.28), wrapHue(H));
}

// Blend deterministic hue toward a target anchor while preserving base color identity
function blendHue(baseH, targetH, weight) {
  const diff = ((((targetH - baseH) % 360) + 540) % 360) - 180;
  return wrapHue(baseH + diff * weight);
}

// 8 Technical Harmonies (strict color theory rules)
const TECHNICAL_SPECS = [
  {
    id: 'tech-mono',
    names: { 'pt-BR': 'Monocromática', 'en-US': 'Monochromatic', 'es-ES': 'Monocromática' },
    descs: {
      'pt-BR': 'Variações progressivas de luminosidade e croma no mesmo matiz.',
      'en-US': 'Progressive lightness and chroma variations on the same hue.',
      'es-ES': 'Variaciones progresivas de luminosidad y croma en el mismo matiz.'
    },
    build: ({ L, C, H }, baseHex) => [
      mkColor(clamp(L + 0.26, 0.78, 0.95), C * 0.45, H),
      mkColor(clamp(L + 0.13, 0.65, 0.88), C * 0.78, H),
      baseHex,
      mkColor(clamp(L - 0.15, 0.25, 0.58), C * 0.90, H),
      mkColor(clamp(L - 0.30, 0.14, 0.42), C * 0.65, H)
    ]
  },
  {
    id: 'tech-analogous',
    names: { 'pt-BR': 'Análoga', 'en-US': 'Analogous', 'es-ES': 'Análoga' },
    descs: {
      'pt-BR': 'Cores adjacentes no círculo cromático (−30°, 0°, +30°, +60°).',
      'en-US': 'Adjacent colors on the color wheel (−30°, 0°, +30°, +60°).',
      'es-ES': 'Colores adyacentes en el círculo cromático (−30°, 0°, +30°, +60°).'
    },
    build: ({ L, C, H }, baseHex) => [
      mkColor(L, C, H - 30),
      baseHex,
      mkColor(L, C, H + 30),
      mkColor(clamp(L - 0.06, 0.22, 0.86), C * 0.92, H + 60)
    ]
  },
  {
    id: 'tech-complementary',
    names: { 'pt-BR': 'Complementar', 'en-US': 'Complementary', 'es-ES': 'Complementaria' },
    descs: {
      'pt-BR': 'Contraste direto entre matizes opostos (0° e +180°) com apoios tonais.',
      'en-US': 'Direct contrast between opposite hues (0° and +180°) with tonal supports.',
      'es-ES': 'Contraste directo entre matices opuestos (0° y +180°) con apoyos tonales.'
    },
    build: ({ L, C, H }, baseHex) => [
      mkColor(clamp(L + 0.16, 0.70, 0.93), C * 0.6, H),
      baseHex,
      mkColor(L, C, H + 180),
      mkColor(clamp(L - 0.16, 0.20, 0.60), C * 0.85, H + 180)
    ]
  },
  {
    id: 'tech-split-comp',
    names: { 'pt-BR': 'Complementar dividida', 'en-US': 'Split Complementary', 'es-ES': 'Complementaria dividida' },
    descs: {
      'pt-BR': 'Cor base combinada com os dois vizinhos da sua oposta (+150° e +210°).',
      'en-US': 'Base color paired with the two neighbors of its complement (+150° and +210°).',
      'es-ES': 'Color base combinado con los dos vecinos de su opuesto (+150° y +210°).'
    },
    build: ({ L, C, H }, baseHex) => [
      baseHex,
      mkColor(L, C, H + 150),
      mkColor(L, C, H + 210),
      mkColor(clamp(L - 0.18, 0.18, 0.55), C * 0.55, H + 180)
    ]
  },
  {
    id: 'tech-triadic',
    names: { 'pt-BR': 'Triádica', 'en-US': 'Triadic', 'es-ES': 'Triádica' },
    descs: {
      'pt-BR': 'Três matizes equidistantes no círculo cromático (0°, +120°, +240°).',
      'en-US': 'Three evenly spaced hues around the color wheel (0°, +120°, +240°).',
      'es-ES': 'Tres matices equidistantes en el círculo cromático (0°, +120°, +240°).'
    },
    build: ({ L, C, H }, baseHex) => [
      baseHex,
      mkColor(L, C, H + 120),
      mkColor(L, C, H + 240)
    ]
  },
  {
    id: 'tech-tetradic',
    names: { 'pt-BR': 'Tetrádica', 'en-US': 'Tetradic (Rectangular)', 'es-ES': 'Tetrádica' },
    descs: {
      'pt-BR': 'Retângulo cromático com dois pares complementares (0°, +60°, +180°, +240°).',
      'en-US': 'Rectangular harmony with two complementary pairs (0°, +60°, +180°, +240°).',
      'es-ES': 'Rectángulo cromático con dos pares complementarios (0°, +60°, +180°, +240°).'
    },
    build: ({ L, C, H }, baseHex) => [
      baseHex,
      mkColor(L, C, H + 60),
      mkColor(L, C, H + 180),
      mkColor(L, C, H + 240)
    ]
  },
  {
    id: 'tech-square',
    names: { 'pt-BR': 'Quadrada', 'en-US': 'Square', 'es-ES': 'Cuadrada' },
    descs: {
      'pt-BR': 'Quatro matizes espaçados exatamente a 90° (0°, +90°, +180°, +270°).',
      'en-US': 'Four hues spaced evenly at 90° intervals (0°, +90°, +180°, +270°).',
      'es-ES': 'Cuatro matices espaciados exactamente a 90° (0°, +90°, +180°, +270°).'
    },
    build: ({ L, C, H }, baseHex) => [
      baseHex,
      mkColor(L, C, H + 90),
      mkColor(L, C, H + 180),
      mkColor(L, C, H + 270)
    ]
  },
  {
    id: 'tech-double-comp',
    names: { 'pt-BR': 'Dupla complementar', 'en-US': 'Double Complementary', 'es-ES': 'Doble complementaria' },
    descs: {
      'pt-BR': 'Dois matizes análogos (0°, +30°) e seus opostos exatos (+180°, +210°).',
      'en-US': 'Two analogous hues (0°, +30°) paired with their exact opposites (+180°, +210°).',
      'es-ES': 'Dos matices análogos (0°, +30°) y sus opuestos exactos (+180°, +210°).'
    },
    build: ({ L, C, H }, baseHex) => [
      baseHex,
      mkColor(L, C, H + 30),
      mkColor(L, C, H + 180),
      mkColor(L, C, H + 210)
    ]
  }
];

// 32 Smart Inspirations (IA local determinística — Estilos 1–20, Natureza 21–28, Funcionais 29–32)
const INSPIRATION_SPECS = [
  // Estilos e sensações (1–20)
  { id: 'ai-elegant', group: 'styles', pt: 'Elegante e sofisticada', en: 'Elegant & Sophisticated', es: 'Elegante y sofisticada',
    descPt: 'Contraste refinado com neutros profundos e brilho contido.', descEn: 'Refined contrast with deep neutrals and restrained brilliance.', descEs: 'Contraste refinado con neutros profundos y brillo contenido.',
    build: ({ L, C, H }, b) => [mkColor(0.20, 0.02, H), mkColor(0.34, C * 0.45, H - 12), b, mkColor(0.84, C * 0.25, H + 15), mkColor(0.94, 0.012, H)] },
  { id: 'ai-luxury', group: 'styles', pt: 'Luxuosa', en: 'Luxurious', es: 'Lujosa',
    descPt: 'Base escura nobre com acento metálico dourado e profundidade.', descEn: 'Noble dark base with warm metallic gold accent and depth.', descEs: 'Base oscura noble con acento metálico dorado y profundidad.',
    build: ({ C, H }, b) => [mkColor(0.16, 0.02, H), mkColor(0.28, C * 0.5, H + 20), b, mkColor(0.76, 0.14, blendHue(H, 86, 0.65)), mkColor(0.92, 0.02, 85)] },
  { id: 'ai-minimal', group: 'styles', pt: 'Minimalista', en: 'Minimalist', es: 'Minimalista',
    descPt: 'Equilíbrio limpo entre neutros arquitetônicos e a cor base.', descEn: 'Clean balance between architectural neutrals and the base color.', descEs: 'Equilibrio limpio entre neutros arquitectónicos y el color base.',
    build: ({ C, H }, b) => [mkColor(0.96, 0.008, H), mkColor(0.88, 0.015, H), b, mkColor(0.45, C * 0.22, H), mkColor(0.22, 0.015, H)] },
  { id: 'ai-modern-tech', group: 'styles', pt: 'Moderna e tecnológica', en: 'Modern & Tech', es: 'Moderna y tecnológica',
    descPt: 'Contraste digital preciso com acento ciano/azul contemporâneo.', descEn: 'Precise digital contrast with contemporary cyan/blue accent.', descEs: 'Contraste digital preciso con acento cian/azul contemporáneo.',
    build: ({ C, H }, b) => [mkColor(0.18, 0.025, 250), mkColor(0.30, 0.04, 245), b, mkColor(0.72, clamp(C * 1.1, 0.12, 0.22), blendHue(H, 215, 0.55)), mkColor(0.93, 0.01, 240)] },
  { id: 'ai-futuristic', group: 'styles', pt: 'Futurista', en: 'Futuristic', es: 'Futurista',
    descPt: 'Alto impacto luminoso sobre superfícies escuras de alto contraste.', descEn: 'High-luminance impact over deep high-contrast surfaces.', descEs: 'Alto impacto luminoso sobre superficies oscuras de alto contraste.',
    build: ({ H }, b) => [mkColor(0.15, 0.03, 275), mkColor(0.26, 0.08, H + 150), b, mkColor(0.76, 0.20, H + 135), mkColor(0.72, 0.22, H - 65)] },
  { id: 'ai-clean-bright', group: 'styles', pt: 'Clean e iluminada', en: 'Clean & Bright', es: 'Limpia y luminosa',
    descPt: 'Superfícies claras e arejadas destacando a cor principal.', descEn: 'Airy light surfaces highlighting the primary color.', descEs: 'Superficies claras y luminosas destacando el color principal.',
    build: ({ C, H }, b) => [mkColor(0.97, 0.008, H), mkColor(0.92, C * 0.28, H + 15), mkColor(0.84, C * 0.55, H - 15), b, mkColor(0.35, C * 0.35, H)] },
  { id: 'ai-dark-dramatic', group: 'styles', pt: 'Escura e dramática', en: 'Dark & Dramatic', es: 'Oscura y dramática',
    descPt: 'Atmosfera intensa com sombras densas e contraste marcante.', descEn: 'Intense atmosphere with dense shadows and bold contrast.', descEs: 'Atmósfera intensa con sombras densas y contraste marcado.',
    build: ({ C, H }, b) => [mkColor(0.13, 0.02, H), mkColor(0.23, C * 0.55, H - 20), mkColor(0.36, C * 0.85, H + 18), b, mkColor(0.55, C * 0.75, H + 165)] },
  { id: 'ai-vibrant', group: 'styles', pt: 'Vibrante e energética', en: 'Vibrant & Energetic', es: 'Vibrante y energética',
    descPt: 'Alta saturação e dinamismo com triângulo energético.', descEn: 'High saturation and dynamism with an energetic triad.', descEs: 'Alta saturación y dinamismo con un triángulo energético.',
    build: ({ H }, b) => [b, mkColor(0.68, 0.22, H + 45), mkColor(0.64, 0.22, H + 135), mkColor(0.62, 0.20, H - 75), mkColor(0.24, 0.04, H)] },
  { id: 'ai-soft-delicate', group: 'styles', pt: 'Suave e delicada', en: 'Soft & Delicate', es: 'Suave y delicada',
    descPt: 'Croma reduzido e luminosidade elevada para conforto visual.', descEn: 'Reduced chroma and high lightness for visual comfort.', descEs: 'Croma reducido y luminosidad elevada para confort visual.',
    build: ({ C, H }, b) => [mkColor(0.95, 0.02, H), mkColor(0.89, clamp(C * 0.45, 0.03, 0.08), H - 18), mkColor(0.85, clamp(C * 0.50, 0.04, 0.09), H + 22), b, mkColor(0.62, C * 0.38, H)] },
  { id: 'ai-romantic', group: 'styles', pt: 'Romântica', en: 'Romantic', es: 'Romántica',
    descPt: 'Nuances rosadas, cremosas e acolhedoras harmonizadas à base.', descEn: 'Rosy, creamy, welcoming nuances harmonized with the base.', descEs: 'Matices rosados, cremosos y acogedores armonizados con la base.',
    build: ({ C, H }, b) => [mkColor(0.94, 0.025, 15), mkColor(0.84, 0.09, blendHue(H, 355, 0.55)), b, mkColor(0.56, clamp(C * 0.8, 0.08, 0.16), blendHue(H, 340, 0.5)), mkColor(0.32, 0.07, 350)] },
  { id: 'ai-tropical', group: 'styles', pt: 'Tropical', en: 'Tropical', es: 'Tropical',
    descPt: 'Frescor de folhagens, turquesa e frutas solares.', descEn: 'Fresh foliage, turquoise, and sunny fruit tones.', descEs: 'Frescura de follaje, turquesa y tonos frutales solares.',
    build: ({ H }, b) => [b, mkColor(0.72, 0.17, blendHue(H, 160, 0.6)), mkColor(0.76, 0.15, blendHue(H, 195, 0.6)), mkColor(0.74, 0.18, blendHue(H, 45, 0.6)), mkColor(0.93, 0.04, 95)] },
  { id: 'ai-natural-organic', group: 'styles', pt: 'Natural e orgânica', en: 'Natural & Organic', es: 'Natural y orgánica',
    descPt: 'Tons botânicos equilibrados com fibras claras e musgo.', descEn: 'Balanced botanical tones with light fibers and moss.', descEs: 'Tonos botánicos equilibrados con fibras claras y musgo.',
    build: ({ C, H }, b) => [mkColor(0.93, 0.025, 90), mkColor(0.74, 0.09, blendHue(H, 135, 0.55)), b, mkColor(0.48, clamp(C * 0.65, 0.06, 0.12), blendHue(H, 115, 0.55)), mkColor(0.32, 0.05, 65)] },
  { id: 'ai-earthy', group: 'styles', pt: 'Terrosa', en: 'Earthy', es: 'Terrosa',
    descPt: 'Argila, areia, ocre e madeira conectados à cor base.', descEn: 'Clay, sand, ochre, and wood connected to the base color.', descEs: 'Arcilla, arena, ocre y madera conectados al color base.',
    build: ({ H }, b) => [mkColor(0.90, 0.035, 80), mkColor(0.68, 0.10, blendHue(H, 55, 0.6)), b, mkColor(0.48, 0.09, blendHue(H, 42, 0.65)), mkColor(0.30, 0.06, 48)] },
  { id: 'ai-urban', group: 'styles', pt: 'Urbana', en: 'Urban', es: 'Urbana',
    descPt: 'Concreto, grafite e aço realçando o acento principal.', descEn: 'Concrete, graphite, and steel elevating the main accent.', descEs: 'Hormigón, grafito y acero realzando el acento principal.',
    build: ({ H }, b) => [mkColor(0.22, 0.012, 250), mkColor(0.38, 0.018, 245), mkColor(0.62, 0.015, 240), b, mkColor(0.86, 0.012, H)] },
  { id: 'ai-retro', group: 'styles', pt: 'Retrô e vintage', en: 'Retro & Vintage', es: 'Retro y vintage',
    descPt: 'Saturação levemente dessaturada com calor nostálgico.', descEn: 'Slightly desaturated warmth with nostalgic character.', descEs: 'Saturación suavemente atenuada con calidez nostálgica.',
    build: ({ C, H }, b) => [mkColor(0.91, 0.04, 85), mkColor(0.68, clamp(C * 0.72, 0.07, 0.14), H - 35), b, mkColor(0.52, 0.10, blendHue(H, 40, 0.5)), mkColor(0.34, 0.06, H + 155)] },
  { id: 'ai-corporate', group: 'styles', pt: 'Corporativa e profissional', en: 'Corporate & Professional', es: 'Corporativa y profesional',
    descPt: 'Sobriedade executiva com azul-ardósia e neutros confiáveis.', descEn: 'Executive sobriety with slate blue and trustworthy neutrals.', descEs: 'Sobriedad ejecutiva con azul pizarra y neutros confiables.',
    build: ({ H }, b) => [mkColor(0.24, 0.05, blendHue(H, 255, 0.6)), mkColor(0.42, 0.06, blendHue(H, 245, 0.5)), b, mkColor(0.86, 0.015, 245), mkColor(0.96, 0.006, 245)] },
  { id: 'ai-playful', group: 'styles', pt: 'Divertida e descontraída', en: 'Playful & Casual', es: 'Divertida y desenfadada',
    descPt: 'Cores alegres e luminosas com ritmo criativo.', descEn: 'Cheerful, luminous colors with creative rhythm.', descEs: 'Colores alegres y luminosos con ritmo creativo.',
    build: ({ H }, b) => [b, mkColor(0.78, 0.16, H + 75), mkColor(0.74, 0.17, H + 165), mkColor(0.76, 0.16, H - 85), mkColor(0.94, 0.03, H + 30)] },
  { id: 'ai-pastel', group: 'styles', pt: 'Pastel', en: 'Pastel', es: 'Pastel',
    descPt: 'Harmonia etérea de alta luminosidade e croma gentil.', descEn: 'Ethereal high-lightness harmony with gentle chroma.', descEs: 'Armonía etérea de alta luminosidad y croma suave.',
    build: ({ H }, b) => [mkColor(0.92, 0.055, H - 25), mkColor(0.88, 0.065, H), b, mkColor(0.89, 0.060, H + 40), mkColor(0.91, 0.055, H + 145)] },
  { id: 'ai-warm-cozy', group: 'styles', pt: 'Quente e aconchegante', en: 'Warm & Cozy', es: 'Cálida y acogedora',
    descPt: 'Temperatura acolhedora com notas âmbar e caramelo.', descEn: 'Welcoming warmth with amber and caramel notes.', descEs: 'Temperatura acogedora con notas ámbar y caramelo.',
    build: ({ H }, b) => [mkColor(0.94, 0.03, 75), mkColor(0.78, 0.11, blendHue(H, 68, 0.55)), b, mkColor(0.54, 0.12, blendHue(H, 42, 0.6)), mkColor(0.30, 0.06, 45)] },
  { id: 'ai-cool-contemporary', group: 'styles', pt: 'Fria e contemporânea', en: 'Cool & Contemporary', es: 'Fría y contemporánea',
    descPt: 'Frescor moderno com tons gelo, azul-aço e ciano suave.', descEn: 'Modern crispness with ice, steel blue, and soft cyan.', descEs: 'Frescura moderna con tonos hielo, azul acero y cian suave.',
    build: ({ H }, b) => [mkColor(0.94, 0.018, 225), mkColor(0.78, 0.08, blendHue(H, 215, 0.55)), b, mkColor(0.46, 0.09, blendHue(H, 245, 0.6)), mkColor(0.24, 0.04, 250)] },

  // Paletas inspiradas na natureza (21–28)
  { id: 'ai-forest', group: 'nature', pt: 'Floresta', en: 'Forest', es: 'Bosque',
    descPt: 'Folhagem densa, pinho e casca de árvore com a cor base.', descEn: 'Dense foliage, pine, and bark harmonized with the base.', descEs: 'Follaje denso, pino y corteza armonizados con la base.',
    build: ({ H }, b) => [mkColor(0.24, 0.06, 145), mkColor(0.42, 0.10, blendHue(H, 142, 0.65)), b, mkColor(0.68, 0.10, blendHue(H, 125, 0.55)), mkColor(0.36, 0.06, 55)] },
  { id: 'ai-ocean', group: 'nature', pt: 'Oceano', en: 'Ocean', es: 'Océano',
    descPt: 'Águas profundas, turquesa costeira e espuma clara.', descEn: 'Deep waters, coastal turquoise, and light seafoam.', descEs: 'Aguas profundas, turquesa costera y espuma clara.',
    build: ({ H }, b) => [mkColor(0.24, 0.08, 252), mkColor(0.46, 0.12, blendHue(H, 225, 0.65)), b, mkColor(0.76, 0.10, blendHue(H, 195, 0.65)), mkColor(0.94, 0.02, 200)] },
  { id: 'ai-sunset', group: 'nature', pt: 'Pôr do sol', en: 'Sunset', es: 'Atardecer',
    descPt: 'Transição crepuscular de violeta, coral e dourado.', descEn: 'Twilight transition of violet, coral, and golden light.', descEs: 'Transición crepuscular de violeta, coral y dorado.',
    build: ({ H }, b) => [mkColor(0.28, 0.10, 295), mkColor(0.54, 0.16, blendHue(H, 25, 0.6)), b, mkColor(0.74, 0.16, blendHue(H, 60, 0.65)), mkColor(0.86, 0.12, 85)] },
  { id: 'ai-desert', group: 'nature', pt: 'Deserto', en: 'Desert', es: 'Desierto',
    descPt: 'Dunas douradas, terracota seca e céu árido.', descEn: 'Golden dunes, dry terracotta, and arid sky.', descEs: 'Dunas doradas, terracota seca y cielo árido.',
    build: ({ H }, b) => [mkColor(0.91, 0.04, 82), mkColor(0.78, 0.08, blendHue(H, 72, 0.6)), b, mkColor(0.56, 0.11, blendHue(H, 42, 0.65)), mkColor(0.38, 0.07, 38)] },
  { id: 'ai-spring', group: 'nature', pt: 'Primavera', en: 'Spring', es: 'Primavera',
    descPt: 'Brotos frescos, pétalas suaves e luz matinal.', descEn: 'Fresh sprouts, soft petals, and morning light.', descEs: 'Brotes frescos, pétalos suaves y luz matinal.',
    build: ({ H }, b) => [mkColor(0.93, 0.04, 120), mkColor(0.82, 0.12, blendHue(H, 138, 0.55)), b, mkColor(0.82, 0.11, blendHue(H, 350, 0.55)), mkColor(0.88, 0.10, 95)] },
  { id: 'ai-summer', group: 'nature', pt: 'Verão', en: 'Summer', es: 'Verano',
    descPt: 'Sol intenso, azul-céu aberto e energia vibrante.', descEn: 'Bright sun, open sky blue, and vibrant energy.', descEs: 'Sol intenso, azul cielo abierto y energía vibrante.',
    build: ({ H }, b) => [b, mkColor(0.80, 0.16, blendHue(H, 88, 0.6)), mkColor(0.72, 0.15, blendHue(H, 228, 0.6)), mkColor(0.68, 0.18, blendHue(H, 40, 0.55)), mkColor(0.95, 0.025, 92)] },
  { id: 'ai-autumn', group: 'nature', pt: 'Outono', en: 'Autumn', es: 'Otoño',
    descPt: 'Folhas secas, ferrugem, mostarda e marrom profundo.', descEn: 'Dry leaves, rust, mustard, and deep brown.', descEs: 'Hojas secas, óxido, mostaza y marrón profundo.',
    build: ({ H }, b) => [mkColor(0.30, 0.07, 42), mkColor(0.48, 0.12, blendHue(H, 38, 0.65)), b, mkColor(0.66, 0.13, blendHue(H, 74, 0.6)), mkColor(0.86, 0.05, 82)] },
  { id: 'ai-winter', group: 'nature', pt: 'Inverno', en: 'Winter', es: 'Invierno',
    descPt: 'Branco-neve, azul-glacial e sombras frias nítidas.', descEn: 'Snow white, glacial blue, and crisp cool shadows.', descEs: 'Blanco nieve, azul glacial y sombras frías nítidas.',
    build: ({ H }, b) => [mkColor(0.96, 0.01, 235), mkColor(0.84, 0.05, blendHue(H, 225, 0.6)), b, mkColor(0.42, 0.07, blendHue(H, 250, 0.6)), mkColor(0.20, 0.04, 255)] },

  // Combinações funcionais (29–32)
  { id: 'ai-neutrals', group: 'functional', pt: 'Neutros que combinam', en: 'Matching Neutrals', es: 'Neutros que combinan',
    descPt: 'Escala neutra sutilmente matizada pela temperatura da cor base.', descEn: 'Neutral scale subtly tinted by the base color temperature.', descEs: 'Escala neutra sutilmente matizada por la temperatura de la base.',
    build: ({ H }, b) => [mkColor(0.96, 0.008, H), mkColor(0.82, 0.014, H), mkColor(0.56, 0.018, H), mkColor(0.24, 0.016, H), b] },
  { id: 'ai-balanced-contrast', group: 'functional', pt: 'Contraste equilibrado', en: 'Balanced Contrast', es: 'Contraste equilibrado',
    descPt: 'Hierarquia clara entre fundo, superfície, base e apoio.', descEn: 'Clear hierarchy across background, surface, base, and accent.', descEs: 'Jerarquía clara entre fondo, superficie, base y apoyo.',
    build: ({ L, C, H }, b) => [mkColor(0.18, 0.02, H), mkColor(0.28, 0.03, H), b, mkColor(clamp(L > 0.55 ? 0.38 : 0.78, 0.25, 0.85), clamp(C * 0.85, 0.06, 0.16), H + 165), mkColor(0.95, 0.01, H)] },
  { id: 'ai-bg-text', group: 'functional', pt: 'Fundo e texto', en: 'Background & Text', es: 'Fondo y texto',
    descPt: 'Pares de fundo e tipografia com verificação de contraste WCAG.', descEn: 'Background and typography pairs with WCAG contrast verification.', descEs: 'Pares de fondo y tipografía con verificación de contraste WCAG.',
    isBgText: true,
    build: ({ L, H }, b) => {
      const darkBg = mkColor(0.16, 0.018, H);
      const lightText = mkColor(0.96, 0.008, H);
      const lightBg = mkColor(0.96, 0.012, H);
      const darkText = mkColor(0.18, 0.022, H);
      return L >= 0.55 ? [darkBg, b, lightText, lightBg, darkText] : [lightBg, b, darkText, darkBg, lightText];
    }
  },
  { id: 'ai-accents-ui', group: 'functional', pt: 'Destaques e elementos visuais', en: 'Accents & UI Elements', es: 'Destacados y elementos visuales',
    descPt: 'Cor primária, hover, destaque secundário, sucesso e superfície.', descEn: 'Primary, hover, secondary accent, status, and surface.', descEs: 'Primario, hover, acento secundario, estado y superficie.',
    build: ({ L, C, H }, b) => [b, mkColor(clamp(L + 0.08, 0.25, 0.90), clamp(C * 1.05, 0.04, 0.24), H), mkColor(0.64, 0.15, H + 150), mkColor(0.68, 0.15, 150), mkColor(0.22, 0.02, H)] }
];

const LOOK_ROLES = {
  'pt-BR': ['Cor principal', 'Cor secundária', 'Cor de apoio', 'Cor de destaque', 'Cor neutra'],
  'en-US': ['Main color', 'Secondary color', 'Support color', 'Accent color', 'Neutral color'],
  'es-ES': ['Color principal', 'Color secundario', 'Color de apoyo', 'Color de acento', 'Color neutro']
};

// 23 Fashion & Apparel Styles (✦ IA — 4 groups: urban, casual, sport, formal)
const FASHION_SPECS = [
  // Estilo urbano (5)
  { id: 'fash-streetwear', group: 'urban', pt: 'Streetwear', en: 'Streetwear', es: 'Streetwear',
    descPt: 'Alto contraste urbano com base expressiva e pretos profundos.', descEn: 'Bold urban contrast with expressive base and deep blacks.', descEs: 'Alto contraste urbano con base expresiva y negros profundos.',
    build: ({ H }, b) => [b, mkColor(0.16, 0.015, 250), mkColor(0.32, 0.02, 245), mkColor(0.68, 0.21, H + 150), mkColor(0.94, 0.01, H)] },
  { id: 'fash-urban-casual', group: 'urban', pt: 'Urban casual', en: 'Urban Casual', es: 'Urbano casual',
    descPt: 'Jeans, cinza concreto e a cor base no dia a dia da cidade.', descEn: 'Denim, concrete gray, and the base color for city wear.', descEs: 'Denim, gris hormigón y el color base para el día a día.',
    build: ({ H }, b) => [b, mkColor(0.38, 0.07, 252), mkColor(0.58, 0.02, 240), mkColor(0.76, 0.11, H + 30), mkColor(0.92, 0.012, 80)] },
  { id: 'fash-urban-min', group: 'urban', pt: 'Minimalismo urbano', en: 'Urban Minimalism', es: 'Minimalismo urbano',
    descPt: 'Silhueta monocromática limpa com grafite e off-white.', descEn: 'Clean monochrome silhouette with graphite and off-white.', descEs: 'Silueta monocromática limpia con grafito y blanco roto.',
    build: ({ C, H }, b) => [b, mkColor(0.22, 0.014, 250), mkColor(0.46, C * 0.2, H), mkColor(0.78, 0.016, H), mkColor(0.95, 0.008, H)] },
  { id: 'fash-contemp-casual', group: 'urban', pt: 'Casual contemporâneo', en: 'Contemporary Casual', es: 'Casual contemporáneo',
    descPt: 'Equilíbrio moderno entre neutros quentes e acento autoral.', descEn: 'Modern balance between warm neutrals and signature accent.', descEs: 'Equilibrio moderno entre neutros cálidos y acento actual.',
    build: ({ C, H }, b) => [b, mkColor(0.34, 0.04, 55), mkColor(0.70, C * 0.45, H - 25), mkColor(0.62, 0.14, H + 120), mkColor(0.91, 0.02, 82)] },
  { id: 'fash-urban-soph', group: 'urban', pt: 'Urbano sofisticado', en: 'Sophisticated Urban', es: 'Urbano sofisticado',
    descPt: 'Tons profundos de alfaiataria urbana com brilho discreto.', descEn: 'Deep urban tailoring tones with understated polish.', descEs: 'Tonos profundos de sastrería urbana con elegancia discreta.',
    build: ({ C, H }, b) => [b, mkColor(0.20, 0.025, H), mkColor(0.38, C * 0.4, H + 20), mkColor(0.72, 0.10, blendHue(H, 78, 0.55)), mkColor(0.90, 0.014, 75)] },

  // Estilo casual (7)
  { id: 'fash-basic-casual', group: 'casual', pt: 'Casual básico', en: 'Basic Casual', es: 'Casual básico',
    descPt: 'Peças versáteis fáceis de combinar no cotidiano.', descEn: 'Versatile everyday staples that pair effortlessly.', descEs: 'Prendas versátiles fáciles de combinar a diario.',
    build: ({ H }, b) => [b, mkColor(0.36, 0.06, 255), mkColor(0.72, 0.02, 240), mkColor(0.66, 0.09, H - 20), mkColor(0.95, 0.01, 85)] },
  { id: 'fash-smart-casual', group: 'casual', pt: 'Smart casual', en: 'Smart Casual', es: 'Smart casual',
    descPt: 'Harmonia entre blazer neutro, camisa clara e ponto de cor.', descEn: 'Balance between neutral blazer, crisp shirt, and color accent.', descEs: 'Equilibrio entre americana neutra, camisa clara y toque de color.',
    build: ({ C, H }, b) => [b, mkColor(0.28, 0.05, 255), mkColor(0.84, 0.03, 80), mkColor(0.56, clamp(C * 0.75, 0.06, 0.14), H + 165), mkColor(0.96, 0.008, 240)] },
  { id: 'fash-classic-casual', group: 'casual', pt: 'Classic casual', en: 'Classic Casual', es: 'Casual clásico',
    descPt: 'Marinho, cáqui e branco atemporais unidos à cor base.', descEn: 'Timeless navy, khaki, and white paired with the base.', descEs: 'Marino, caqui y blanco atemporales unidos al color base.',
    build: ({ H }, b) => [b, mkColor(0.26, 0.065, 260), mkColor(0.74, 0.055, 82), mkColor(0.52, 0.09, blendHue(H, 45, 0.5)), mkColor(0.95, 0.01, 90)] },
  { id: 'fash-old-money', group: 'casual', pt: 'Old money', en: 'Old Money', es: 'Old Money',
    descPt: 'Tons sóbrios, creme, camelo, oliva e marinho refinado.', descEn: 'Understated cream, camel, olive, and refined navy tones.', descEs: 'Tonos sobrios, crema, camel, oliva y marino refinado.',
    build: ({ H }, b) => [b, mkColor(0.93, 0.025, 85), mkColor(0.68, 0.065, 72), mkColor(0.36, 0.055, blendHue(H, 130, 0.6)), mkColor(0.24, 0.045, 258)] },
  { id: 'fash-elegant-casual', group: 'casual', pt: 'Casual elegante', en: 'Elegant Casual', es: 'Casual elegante',
    descPt: 'Paleta polida com tecidos leves e contraste suave.', descEn: 'Polished palette with light fabrics and soft contrast.', descEs: 'Paleta pulida con tejidos ligeros y contraste suave.',
    build: ({ C, H }, b) => [b, mkColor(0.88, 0.025, 75), mkColor(0.56, C * 0.45, H + 15), mkColor(0.42, 0.06, 52), mkColor(0.96, 0.008, 80)] },
  { id: 'fash-minimalist', group: 'casual', pt: 'Minimalista', en: 'Minimalist', es: 'Minimalista',
    descPt: 'Menos é mais: neutros puros destacando uma única peça-chave.', descEn: 'Less is more: pure neutrals spotlighting one key piece.', descEs: 'Menos es más: neutros puros destacando una sola prenda clave.',
    build: ({ H }, b) => [b, mkColor(0.96, 0.006, H), mkColor(0.84, 0.01, H), mkColor(0.48, 0.015, H), mkColor(0.18, 0.012, H)] },
  { id: 'fash-summer-casual', group: 'casual', pt: 'Casual de verão', en: 'Summer Casual', es: 'Casual de verano',
    descPt: 'Linho claro, areia e frescor solar para dias quentes.', descEn: 'Light linen, sand, and sunny freshness for warm days.', descEs: 'Lino claro, arena y frescura solar para días cálidos.',
    build: ({ H }, b) => [b, mkColor(0.94, 0.028, 86), mkColor(0.80, 0.09, blendHue(H, 195, 0.5)), mkColor(0.76, 0.14, H + 40), mkColor(0.97, 0.008, 90)] },

  // Estilo esportivo (5)
  { id: 'fash-sportwear', group: 'sport', pt: 'Sportwear', en: 'Sportswear', es: 'Sportwear',
    descPt: 'Energia atlética com contraste dinâmico de alta visibilidade.', descEn: 'Athletic energy with dynamic high-visibility contrast.', descEs: 'Energía atlética con contraste dinámico de alta visibilidad.',
    build: ({ H }, b) => [b, mkColor(0.18, 0.02, 250), mkColor(0.40, 0.04, 240), mkColor(0.74, 0.21, H + 125), mkColor(0.95, 0.01, 240)] },
  { id: 'fash-athleisure', group: 'sport', pt: 'Athleisure', en: 'Athleisure', es: 'Athleisure',
    descPt: 'Conforto esportivo sofisticado com tons foscos modernos.', descEn: 'Elevated athletic comfort with modern matte tones.', descEs: 'Comodidad deportiva sofisticada con tonos mate modernos.',
    build: ({ C, H }, b) => [b, mkColor(0.28, 0.025, 245), mkColor(0.68, C * 0.4, H - 15), mkColor(0.78, 0.06, 155), mkColor(0.92, 0.015, 85)] },
  { id: 'fash-sport-min', group: 'sport', pt: 'Esportivo minimalista', en: 'Minimalist Sport', es: 'Deportivo minimalista',
    descPt: 'Preto técnico, cinza-gelo e detalhe preciso na cor base.', descEn: 'Technical black, ice gray, and crisp base-color detail.', descEs: 'Negro técnico, gris hielo y detalle preciso en el color base.',
    build: ({ H }, b) => [b, mkColor(0.17, 0.012, 250), mkColor(0.42, 0.015, 245), mkColor(0.84, 0.012, 240), mkColor(0.96, 0.006, H)] },
  { id: 'fash-sport-urban', group: 'sport', pt: 'Esportivo urbano', en: 'Urban Sport', es: 'Deportivo urbano',
    descPt: 'Tênis marcante, moletom grafite e acento vibrante.', descEn: 'Statement sneakers, graphite fleece, and vibrant accent.', descEs: 'Zapatillas llamativas, sudadera grafito y acento vibrante.',
    build: ({ H }, b) => [b, mkColor(0.24, 0.02, 255), mkColor(0.50, 0.03, 250), mkColor(0.70, 0.19, H - 60), mkColor(0.93, 0.012, 90)] },
  { id: 'fash-gym', group: 'sport', pt: 'Combinações para academia', en: 'Gym & Training', es: 'Combinaciones de gimnasio',
    descPt: 'Funcionalidade e contraste limpo para treino.', descEn: 'Functional clean contrast built for training.', descEs: 'Funcionalidad y contraste limpio para entrenar.',
    build: ({ H }, b) => [b, mkColor(0.16, 0.018, 250), mkColor(0.34, 0.03, 235), mkColor(0.76, 0.18, H + 165), mkColor(0.90, 0.012, 240)] },

  // Estilo formal e gala (6)
  { id: 'fash-classic-formal', group: 'formal', pt: 'Social clássico', en: 'Classic Formal', es: 'Formal clásico',
    descPt: 'Terno escuro estruturado, camisa branca e gravata na cor base.', descEn: 'Structured dark suit, crisp white shirt, and base-color tie.', descEs: 'Traje oscuro estructurado, camisa blanca y corbata en el color base.',
    build: ({ C, H }, b) => [b, mkColor(0.20, 0.035, 258), mkColor(0.36, C * 0.35, H), mkColor(0.58, 0.04, 60), mkColor(0.97, 0.005, 240)] },
  { id: 'fash-business', group: 'formal', pt: 'Business formal', en: 'Business Formal', es: 'Business formal',
    descPt: 'Autoridade executiva com cinza-chumbo, marinho e acento sóbrio.', descEn: 'Executive authority with charcoal, navy, and sober accent.', descEs: 'Autoridad ejecutiva con gris marengo, marino y acento sobrio.',
    build: ({ H }, b) => [b, mkColor(0.24, 0.04, 255), mkColor(0.40, 0.02, 248), mkColor(0.54, 0.07, blendHue(H, 245, 0.5)), mkColor(0.95, 0.008, 245)] },
  { id: 'fash-black-tie', group: 'formal', pt: 'Black tie', en: 'Black Tie', es: 'Etiqueta (Black Tie)',
    descPt: 'Smoking preto absoluto, branco impecável e detalhe precioso.', descEn: 'Jet-black tuxedo, crisp white, and a precious accent.', descEs: 'Esmoquin negro absoluto, blanco impecable y detalle precioso.',
    build: ({ H }, b) => [b, mkColor(0.12, 0.008, 250), mkColor(0.24, 0.012, 250), mkColor(0.76, 0.11, blendHue(H, 86, 0.6)), mkColor(0.98, 0.004, 240)] },
  { id: 'fash-gala', group: 'formal', pt: 'Gala', en: 'Gala', es: 'Gala',
    descPt: 'Brilho noturno de alto impacto com veludo escuro e champanhe.', descEn: 'High-impact evening brilliance with dark velvet and champagne.', descEs: 'Brillo nocturno de alto impacto con terciopelo oscuro y champán.',
    build: ({ C, H }, b) => [b, mkColor(0.16, 0.03, H), mkColor(0.32, clamp(C * 0.7, 0.06, 0.14), H - 15), mkColor(0.84, 0.065, 84), mkColor(0.95, 0.012, 85)] },
  { id: 'fash-evening', group: 'formal', pt: 'Elegância noturna', en: 'Evening Elegance', es: 'Elegancia nocturna',
    descPt: 'Profundidade sofisticada para jantares e eventos à noite.', descEn: 'Sophisticated depth tailored for evening occasions.', descEs: 'Profundidad sofisticada para cenas y eventos nocturnos.',
    build: ({ C, H }, b) => [b, mkColor(0.18, 0.025, 265), mkColor(0.34, C * 0.5, H + 25), mkColor(0.72, 0.09, 78), mkColor(0.92, 0.014, 80)] },
  { id: 'fash-tailoring', group: 'formal', pt: 'Alfaiataria contemporânea', en: 'Contemporary Tailoring', es: 'Sastrería contemporánea',
    descPt: 'Corte moderno com neutros quentes e cor-assinatura equilibrada.', descEn: 'Modern cut with warm neutrals and balanced signature hue.', descEs: 'Corte moderno con neutros cálidos y tono firma equilibrado.',
    build: ({ C, H }, b) => [b, mkColor(0.28, 0.025, 60), mkColor(0.62, 0.035, 72), mkColor(0.46, C * 0.55, H - 18), mkColor(0.94, 0.014, 82)] }
];

function enrichColors(hexList, roles = null, locale = 'pt-BR') {
  return hexList.map((hex, idx) => {
    const match = matchNearestMeridianColor(hex, ALL_COLORS_LIBRARY);
    const closeEnough = match && match.distance <= 32 ? match : null;
    return {
      hex,
      role: roles ? roles[idx] || '' : '',
      libraryMatch: closeEnough
        ? {
            name: getColorDisplayName(closeEnough.nearest, locale),
            family: getFamilyDisplayName(closeEnough.nearest.family, locale),
            distance: closeEnough.distance,
            exact: closeEnough.exact
          }
        : null
    };
  });
}

export function generateAllPalettes(baseInput, locale = 'pt-BR') {
  const baseHex = normalizeBaseColor(baseInput);
  const oklch = hexToOklch(baseHex);
  const rgb = hexToRgb(baseHex);
  const loc = ['pt-BR', 'en-US', 'es-ES'].includes(locale) ? locale : 'pt-BR';
  const baseMatch = matchNearestMeridianColor(baseHex, ALL_COLORS_LIBRARY);

  const technical = TECHNICAL_SPECS.map((spec) => {
    const hexes = spec.build(oklch, baseHex);
    return {
      id: spec.id,
      section: 'technical',
      name: spec.names[loc],
      description: spec.descs[loc],
      colors: enrichColors(hexes, null, loc),
      hexes
    };
  });

  const inspirations = INSPIRATION_SPECS.map((spec) => {
    const hexes = spec.build(oklch, baseHex);
    const name = loc === 'en-US' ? spec.en : loc === 'es-ES' ? spec.es : spec.pt;
    const description = loc === 'en-US' ? spec.descEn : loc === 'es-ES' ? spec.descEs : spec.descPt;
    let wcag = null;
    if (spec.isBgText) {
      wcag = {
        bgHex: hexes[0],
        accentHex: hexes[1],
        textHex: hexes[2],
        bgTextContrast: getWcagContrast(hexes[0], hexes[2]),
        bgAccentContrast: getWcagContrast(hexes[0], hexes[1])
      };
    }
    return {
      id: spec.id,
      section: 'inspirations',
      group: spec.group,
      name,
      description,
      colors: enrichColors(hexes, null, loc),
      hexes,
      wcag
    };
  });

  const roles = LOOK_ROLES[loc] || LOOK_ROLES['pt-BR'];
  const fashion = FASHION_SPECS.map((spec) => {
    const hexes = spec.build(oklch, baseHex);
    const name = loc === 'en-US' ? spec.en : loc === 'es-ES' ? spec.es : spec.pt;
    const description = loc === 'en-US' ? spec.descEn : loc === 'es-ES' ? spec.descEs : spec.descPt;
    return {
      id: spec.id,
      section: 'fashion',
      group: spec.group,
      name,
      description,
      colors: enrichColors(hexes, roles, loc),
      hexes
    };
  });

  return {
    algorithmVersion: PALETTE_ALGO_VERSION,
    baseHex,
    baseRgb: rgb,
    baseOklch: oklch,
    baseNearest: baseMatch && baseMatch.distance <= 40
      ? {
          ...baseMatch.nearest,
          name: getColorDisplayName(baseMatch.nearest, loc),
          family: getFamilyDisplayName(baseMatch.nearest.family, loc)
        }
      : null,
    technical,
    inspirations,
    fashion
  };
}
