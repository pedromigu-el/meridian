// MERIDIAN Official Theme System — 10 Atmospheres × 2 Variants (Dark & Light) = 20 Variants

export const THEMES = [
  {
    id: 'solar',
    dark: { bg: '#15191F', surface: '#1E242D', elevated: '#27303C', text: '#F2F5F9', secondary: '#B0BAC8', muted: '#8994A6', accent: '#F5CB45', secondaryAccent: '#38C6D9', ink: '#14171D' },
    light: { bg: '#FAF7EF', surface: '#FFFFFF', elevated: '#F2ECE0', text: '#161A20', secondary: '#4B5463', muted: '#5F697A', accent: '#8F6800', secondaryAccent: '#0E7490', ink: '#FFFFFF' }
  },
  {
    id: 'nebula',
    dark: { bg: '#151224', surface: '#211C36', elevated: '#2C2547', text: '#F0ECFA', secondary: '#BDB2D9', muted: '#978BB8', accent: '#B49BFF', secondaryAccent: '#E879F9', ink: '#151224' },
    light: { bg: '#F7F4FC', surface: '#FFFFFF', elevated: '#EFEAF8', text: '#1E1730', secondary: '#52466B', muted: '#655980', accent: '#623CEA', secondaryAccent: '#A21CAF', ink: '#FFFFFF' }
  },
  {
    id: 'aurora',
    dark: { bg: '#0E1F1E', surface: '#172E2C', elevated: '#203E3B', text: '#EBF7F5', secondary: '#A5C7C1', muted: '#80A8A1', accent: '#5EEAD4', secondaryAccent: '#86EFAC', ink: '#0B1A19' },
    light: { bg: '#F1FAF7', surface: '#FFFFFF', elevated: '#E3F3EE', text: '#0F2220', secondary: '#3E5E59', muted: '#50726C', accent: '#0D7466', secondaryAccent: '#15803D', ink: '#FFFFFF' }
  },
  {
    id: 'ocean',
    dark: { bg: '#0E1B2B', surface: '#16283E', elevated: '#1F3652', text: '#ECF6FE', secondary: '#A7C3DA', muted: '#82A2BC', accent: '#4CC3FA', secondaryAccent: '#60A5FA', ink: '#0B1624' },
    light: { bg: '#F1F7FC', surface: '#FFFFFF', elevated: '#E4EFF9', text: '#0F1D2E', secondary: '#415A73', muted: '#546E87', accent: '#0369A1', secondaryAccent: '#1D4ED8', ink: '#FFFFFF' }
  },
  {
    id: 'volcano',
    dark: { bg: '#1F1412', surface: '#2F1E1B', elevated: '#3E2824', text: '#FBECE9', secondary: '#D4B2A8', muted: '#B08C82', accent: '#FF7D59', secondaryAccent: '#FBBF24', ink: '#1F1412' },
    light: { bg: '#FCF5F2', surface: '#FFFFFF', elevated: '#F6E8E2', text: '#241613', secondary: '#634941', muted: '#755B52', accent: '#B83918', secondaryAccent: '#B45309', ink: '#FFFFFF' }
  },
  {
    id: 'forest',
    dark: { bg: '#121E17', surface: '#1C2D23', elevated: '#263C2F', text: '#EDF5ED', secondary: '#B0C7B3', muted: '#8BA68F', accent: '#8CC470', secondaryAccent: '#5DBB9A', ink: '#101B14' },
    light: { bg: '#F3F9F2', surface: '#FFFFFF', elevated: '#E7F2E5', text: '#142119', secondary: '#435E49', muted: '#55715B', accent: '#2D6A2E', secondaryAccent: '#0F766E', ink: '#FFFFFF' }
  },
  {
    id: 'eclipse',
    dark: { bg: '#101217', surface: '#1B1E26', elevated: '#252934', text: '#EFF1F5', secondary: '#ADB1BC', muted: '#888D9B', accent: '#DFB35B', secondaryAccent: '#A799D1', ink: '#101217' },
    light: { bg: '#F5F6F8', surface: '#FFFFFF', elevated: '#EAECEF', text: '#12141A', secondary: '#4C505C', muted: '#606573', accent: '#7D5A0D', secondaryAccent: '#5B4B9E', ink: '#FFFFFF' }
  },
  {
    id: 'coral',
    dark: { bg: '#21151B', surface: '#312029', elevated: '#412B37', text: '#FCF0F5', secondary: '#D5B5C4', muted: '#B28FA0', accent: '#FF8095', secondaryAccent: '#FDBA74', ink: '#21151B' },
    light: { bg: '#FCF3F6', surface: '#FFFFFF', elevated: '#F6E6EC', text: '#26171F', secondary: '#664B58', muted: '#785C6A', accent: '#BA2547', secondaryAccent: '#C2410C', ink: '#FFFFFF' }
  },
  {
    id: 'frost',
    dark: { bg: '#13202A', surface: '#1E303E', elevated: '#294052', text: '#EDF7FD', secondary: '#AEC6D6', muted: '#89A6B9', accent: '#9DDDFC', secondaryAccent: '#93C5FD', ink: '#101C25' },
    light: { bg: '#F2F8FC', surface: '#FFFFFF', elevated: '#E5F0F8', text: '#14222C', secondary: '#435D70', muted: '#567083', accent: '#0D6B99', secondaryAccent: '#1D4ED8', ink: '#FFFFFF' }
  },
  {
    id: 'desert',
    dark: { bg: '#211A14', surface: '#31271F', elevated: '#413429', text: '#F7EFE4', secondary: '#CEBBA5', muted: '#AB967E', accent: '#E0B277', secondaryAccent: '#E8C99B', ink: '#1E1712' },
    light: { bg: '#FAF6F0', surface: '#FFFFFF', elevated: '#F1E9DD', text: '#261E17', secondary: '#5F5041', muted: '#726252', accent: '#8A5616', secondaryAccent: '#9A6324', ink: '#FFFFFF' }
  }
];

export const VALID_THEME_IDS = THEMES.map((t) => t.id);

export const THEME_LABELS = {
  'pt-BR': {
    solar: 'Solar',
    nebula: 'Nebulosa',
    aurora: 'Aurora',
    ocean: 'Oceano',
    volcano: 'Vulcão',
    forest: 'Floresta',
    eclipse: 'Eclipse',
    coral: 'Coral',
    frost: 'Geada',
    desert: 'Deserto'
  },
  'en-US': {
    solar: 'Solar',
    nebula: 'Nebula',
    aurora: 'Aurora',
    ocean: 'Ocean',
    volcano: 'Volcano',
    forest: 'Forest',
    eclipse: 'Eclipse',
    coral: 'Coral',
    frost: 'Frost',
    desert: 'Desert'
  },
  'es-ES': {
    solar: 'Solar',
    nebula: 'Nebulosa',
    aurora: 'Aurora',
    ocean: 'Océano',
    volcano: 'Volcán',
    forest: 'Bosque',
    eclipse: 'Eclipse',
    coral: 'Coral',
    frost: 'Escarcha',
    desert: 'Desierto'
  }
};

export const THEME_DESCRIPTIONS = {
  'pt-BR': {
    solar: 'Âmbar técnico de alta precisão',
    nebula: 'Violeta estelar equilibrado',
    aurora: 'Turquesa boreal sereno',
    ocean: 'Azul marinho profundo',
    volcano: 'Terracota vulcânica quente',
    forest: 'Verde botânico orgânico',
    eclipse: 'Grafite neutro com ouro sóbrio',
    coral: 'Rosa coral editorial',
    frost: 'Azul glacial cristalino',
    desert: 'Areia quente de estúdio'
  },
  'en-US': {
    solar: 'High-precision technical amber',
    nebula: 'Balanced stellar violet',
    aurora: 'Serene boreal turquoise',
    ocean: 'Deep marine blue',
    volcano: 'Warm volcanic terracotta',
    forest: 'Organic botanical green',
    eclipse: 'Neutral graphite with muted gold',
    coral: 'Editorial coral rose',
    frost: 'Crystalline glacial blue',
    desert: 'Warm studio sandstone'
  },
  'es-ES': {
    solar: 'Ámbar técnico de alta precisión',
    nebula: 'Violeta estelar equilibrado',
    aurora: 'Turquesa boreal sereno',
    ocean: 'Azul marino profundo',
    volcano: 'Terracota volcánica cálida',
    forest: 'Verde botánico orgánico',
    eclipse: 'Grafito neutro con oro sobrio',
    coral: 'Rosa coral editorial',
    frost: 'Azul glacial cristalino',
    desert: 'Arena cálida de estudio'
  }
};

export const APPEARANCE_LABELS = {
  'pt-BR': { dark: 'Escuro', light: 'Claro' },
  'en-US': { dark: 'Dark', light: 'Light' },
  'es-ES': { dark: 'Oscuro', light: 'Claro' }
};

export function normalizeTheme(theme) {
  if (theme === 'light' || theme === 'dark') return `solar-${theme}`;
  const m = String(theme || '').trim().toLowerCase().match(/^([a-z]+)-(dark|light)$/);
  return m && VALID_THEME_IDS.includes(m[1]) ? `${m[1]}-${m[2]}` : 'solar-dark';
}

export function parseTheme(theme) {
  const normalized = normalizeTheme(theme);
  const [id, appearance] = normalized.split('-');
  return { id, appearance, full: normalized };
}

export function getThemeLabel(themeId, locale = 'pt-BR') {
  const map = THEME_LABELS[locale] || THEME_LABELS['pt-BR'];
  return map[themeId] || THEME_LABELS['pt-BR'][themeId] || 'Solar';
}

export function getThemeDescription(themeId, locale = 'pt-BR') {
  const map = THEME_DESCRIPTIONS[locale] || THEME_DESCRIPTIONS['pt-BR'];
  return map[themeId] || THEME_DESCRIPTIONS['pt-BR'][themeId] || '';
}

export function getAppearanceLabel(appearance, locale = 'pt-BR') {
  const map = APPEARANCE_LABELS[locale] || APPEARANCE_LABELS['pt-BR'];
  return map[appearance] || map.dark;
}
