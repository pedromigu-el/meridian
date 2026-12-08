// MERIDIAN LocalStorage Manager (Favorites, History, Preferences, JSON Export/Import)

const STORAGE_KEY = 'meridian_v1_state';

const DEFAULT_STATE = {
  version: 1,
  theme: 'dark',
  locale: 'pt-BR',
  favorites: [],
  history: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE, favorites: [], history: [] };
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      locale: parsed.locale === 'en-US' ? 'en-US' : 'pt-BR',
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 30) : []
    };
  } catch {
    return { ...DEFAULT_STATE, favorites: [], history: [] };
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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
    state.theme = theme === 'light' ? 'light' : 'dark';
    persist();
  },

  getLocale() {
    return state.locale;
  },

  setLocale(locale) {
    state.locale = locale === 'en-US' ? 'en-US' : 'pt-BR';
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

  addHistory(toolId, summary = '') {
    const entry = {
      toolId,
      summary,
      timestamp: new Date().toISOString()
    };
    state.history = [
      entry,
      ...state.history.filter((item) => !(item.toolId === toolId && item.summary === summary))
    ].slice(0, 25);
    persist();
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
      throw new Error('Arquivo JSON inválido.');
    }
    state = {
      version: 1,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      locale: parsed.locale === 'en-US' ? 'en-US' : 'pt-BR',
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter((x) => typeof x === 'string') : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 25) : []
    };
    persist();
    return state;
  }
};
