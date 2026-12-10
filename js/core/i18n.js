// MERIDIAN Centralized i18n Engine (pt-BR default | en-US | es-ES)
import ptBR from '../i18n/pt-BR.js';
import enUS from '../i18n/en-US.js';
import esES from '../i18n/es-ES.js';
import { translatePhraseToEn } from '../i18n/en-US-phrases.js';

export const SUPPORTED_LOCALES = ['pt-BR', 'en-US', 'es-ES'];
const DICTIONARIES = { 'pt-BR': ptBR, 'en-US': enUS, 'es-ES': esES };

let currentLocale = 'pt-BR';
const listeners = new Set();

function resolveKey(dict, key) {
  return String(key).split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
}

export function getLocale() {
  return currentLocale;
}

export function setLocale(locale) {
  const next = SUPPORTED_LOCALES.includes(locale) ? locale : 'pt-BR';
  if (next === currentLocale) return currentLocale;
  currentLocale = next;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
    document.title = t('app.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('app.metaDesc'));
  }
  listeners.forEach((fn) => fn(currentLocale));
  return currentLocale;
}

export function initLocale(savedLocale) {
  currentLocale = SUPPORTED_LOCALES.includes(savedLocale) ? savedLocale : 'pt-BR';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = currentLocale;
    document.title = t('app.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('app.metaDesc'));
  }
  return currentLocale;
}

export function L(pt, en, es, locale = null) {
  const loc = locale || currentLocale;
  if (loc === 'en-US') return en;
  if (loc === 'es-ES') return es;
  return pt;
}

export function subscribeLocale(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key, params = null) {
  let val = resolveKey(DICTIONARIES[currentLocale], key);
  if (val === undefined) {
    val = resolveKey(DICTIONARIES['pt-BR'], key);
  }
  if (typeof val !== 'string') return key;
  if (params && typeof params === 'object') {
    return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : `{${k}}`));
  }
  return val;
}

export function getCurrencyCode() {
  if (currentLocale === 'en-US') return 'USD';
  if (currentLocale === 'es-ES') return 'EUR';
  return 'BRL';
}

export function getCurrencySymbol() {
  if (currentLocale === 'en-US') return '$';
  if (currentLocale === 'es-ES') return '€';
  return 'R$';
}

export function flattenKeys(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      Object.assign(out, flattenKeys(v, full));
    } else {
      out[full] = v;
    }
  }
  return out;
}

export function auditTranslations() {
  const ptKeys = flattenKeys(ptBR);
  const enKeys = flattenKeys(enUS);
  const esKeys = flattenKeys(esES);
  const missingInEn = Object.keys(ptKeys).filter((k) => !(k in enKeys) || !String(enKeys[k]).trim());
  const missingInEs = Object.keys(ptKeys).filter((k) => !(k in esKeys) || !String(esKeys[k]).trim());
  const missingInPt = Object.keys(enKeys).filter((k) => !(k in ptKeys) || !String(ptKeys[k]).trim());
  return {
    ptCount: Object.keys(ptKeys).length,
    enCount: Object.keys(enKeys).length,
    esCount: Object.keys(esKeys).length,
    missingInEn,
    missingInEs,
    missingInPt
  };
}

const localizedNodes = new WeakSet();
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'INPUT', 'TEXTAREA']);

// Localiza automaticamente nós de texto e placeholders no DOM quando en-US está ativo
// Sem tocar em valores digitados pelo usuário, códigos técnicos ou resultados numéricos.
export function localizeDOM(root) {
  if (currentLocale !== 'en-US' || !root || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    if (localizedNodes.has(node)) continue;
    const parent = node.parentElement;
    if (!parent || SKIP_TAGS.has(parent.tagName)) continue;
    if (parent.classList.contains('result-value') && /^[\d.,+\-\s%°A-Za-zΩµ/]+$/.test(node.nodeValue || '')) continue;
    const orig = node.nodeValue;
    if (!orig || !orig.trim()) continue;
    const translated = translatePhraseToEn(orig);
    if (translated !== orig) {
      node.nodeValue = translated;
    }
    localizedNodes.add(node);
  }
  root.querySelectorAll?.('input[placeholder], textarea[placeholder]').forEach((el) => {
    const ph = el.getAttribute('placeholder');
    if (ph) {
      const tr = translatePhraseToEn(ph);
      if (tr !== ph) el.setAttribute('placeholder', tr);
    }
  });
}
