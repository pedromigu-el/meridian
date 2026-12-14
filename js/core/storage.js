// MERIDIAN LocalStorage Manager (Favorites, Global History w/ Privacy Guard, Preferences, JSON Export/Import)
import { L } from './i18n.js';

const STORAGE_KEY = 'meridian_v1_state';
const VALID_LOCALES = ['pt-BR', 'en-US', 'es-ES'];
const SENSITIVE_TOOL_RE = /(password|passphrase|security|sec-pwd|token|secret|credential)/i;

const VALID_THEMES = ['solar','nebula','aurora','ocean','volcano','forest','eclipse','coral','frost','desert'];
function normalizeTheme(theme) { if (theme === 'light' || theme === 'dark') return `solar-${theme}`; const m=String(theme||'').match(/^([a-z]+)-(dark|light)$/); return m && VALID_THEMES.includes(m[1]) ? `${m[1]}-${m[2]}` : 'solar-dark'; }
const DEFAULT_STATE = {
  version: 1,
  theme: 'solar-dark',
  locale: 'pt-BR',
  historyEnabled: true,
  favorites: [],
  history: []
};

function sanitizeHistoryList(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => item && typeof item.toolId === 'string' && !SENSITIVE_TOOL_RE.test(item.toolId))
    .slice(0, 50)
    .map((item, idx) => ({
      id: item.id || `h_${Date.now()}_${idx}`,
      toolId: item.toolId,
      summary: String(item.summary || '').slice(0, 180),
      category: item.category || '',
      timestamp: item.timestamp || new Date().toISOString()
    }));
}

function loadState() {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_STATE, favorites: [], history: [] };
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE, favorites: [], history: [] };
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      theme: normalizeTheme(parsed.theme),
      locale: VALID_LOCALES.includes(parsed.locale) ? parsed.locale : 'pt-BR',
      historyEnabled: parsed.historyEnabled !== false,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      history: sanitizeHistoryList(parsed.history)
    };
  } catch {
    return { ...DEFAULT_STATE, favorites: [], history: [] };
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore quota errors
  }
  listeners.forEach((fn) => fn(state));
}

export const storage = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  getTheme() {
    return state.theme;
  },

  setTheme(theme) {
    state.theme = normalizeTheme(theme);
    persist();
  },

  getLocale() {
    return state.locale;
  },

  setLocale(locale) {
    state.locale = VALID_LOCALES.includes(locale) ? locale : 'pt-BR';
    persist();
  },

  isHistoryEnabled() {
    return state.historyEnabled !== false;
  },

  setHistoryEnabled(enabled) {
    state.historyEnabled = Boolean(enabled);
    persist();
  },

  getFavorites() {
    return [...state.favorites];
  },

  isFavorite(toolId) {
    return state.favorites.includes(toolId);
  },

  toggleFavorite(toolId) {
    if (state.favorites.includes(toolId)) {
      state.favorites = state.favorites.filter((id) => id !== toolId);
    } else {
      state.favorites = [toolId, ...state.favorites];
    }
    persist();
    return state.favorites.includes(toolId);
  },

  getHistory() {
    return [...state.history];
  },

  addHistory(toolId, summary = '', category = '') {
    if (!state.historyEnabled) return false;
    // REGRA ABSOLUTA: nunca registrar senhas, frases-senha ou conteúdos sensíveis
    if (!toolId || SENSITIVE_TOOL_RE.test(String(toolId)) || SENSITIVE_TOOL_RE.test(String(summary))) {
      return false;
    }
    const cleanSummary = String(summary || '').trim().slice(0, 180);
    const entry = {
      id: `h_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
      toolId: String(toolId),
      summary: cleanSummary,
      category: String(category || ''),
      timestamp: new Date().toISOString()
    };
    state.history = [
      entry,
      ...state.history.filter((item) => !(item.toolId === entry.toolId && item.summary === entry.summary))
    ].slice(0, 50);
    persist();
    return entry;
  },

  removeHistoryItem(id) {
    const before = state.history.length;
    state.history = state.history.filter((item) => item.id !== id);
    if (state.history.length !== before) {
      persist();
      return true;
    }
    return false;
  },

  clearHistory() {
    state.history = [];
    persist();
  },

  exportJSON() {
    return JSON.stringify({
      app: 'MERIDIAN',
      exportedAt: new Date().toISOString(),
      ...state
    }, null, 2);
  },

  importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error(L('Arquivo JSON inválido.', 'Invalid JSON file.', 'Archivo JSON no válido.'));
    }
    state = {
      version: 1,
      theme: normalizeTheme(parsed.theme),
      locale: VALID_LOCALES.includes(parsed.locale) ? parsed.locale : 'pt-BR',
      historyEnabled: parsed.historyEnabled !== false,
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter((x) => typeof x === 'string') : [],
      history: sanitizeHistoryList(parsed.history)
    };
    persist();
    return state;
  }
};
