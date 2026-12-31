import { useSyncExternalStore } from 'react';
import AR from './ar';

/*
 * The visitor's two preferences: the language (English or Arabic) and the theme (light or dark).
 * Both are remembered in localStorage. Until the visitor picks a theme, it follows the device.
 * index.html applies the saved values before the first paint, so the page never flashes.
 */
const LANG_KEY = 'cd-lang';
const THEME_KEY = 'cd-theme';

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice lasts for this visit only */
  }
}

const darkQuery =
  typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

let lang = read(LANG_KEY) === 'ar' ? 'ar' : 'en';
let chosenTheme = read(THEME_KEY); // 'light' | 'dark' | null (follow the device)
const listeners = new Set();

function theme() {
  if (chosenTheme === 'light' || chosenTheme === 'dark') return chosenTheme;
  return darkQuery && darkQuery.matches ? 'dark' : 'light';
}

const META = {
  en: {
    title: 'Concept Design | Architecture and interior design in Palestine',
    description:
      'Concept Design: an architecture and interior design studio in Palestine. Interior, exterior and landscape design, architectural plans and commercial spaces.',
  },
  ar: {
    title: 'Concept Design | تصميم معماري وداخلي في فلسطين',
    description:
      'Concept Design: استوديو للتصميم المعماري والداخلي في فلسطين. تصميم داخلي وخارجي وتصميم حدائق، ومخططات معمارية، وتصميم تجاري.',
  },
};

function apply() {
  const html = document.documentElement;
  const t = theme();
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  html.dataset.theme = t;
  document.title = META[lang].title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', META[lang].description);
  const color = document.querySelector('meta[name="theme-color"]');
  if (color) color.setAttribute('content', t === 'dark' ? '#14110F' : '#F4EDE2');
}

function emit() {
  apply();
  listeners.forEach((cb) => cb());
}

if (darkQuery) darkQuery.addEventListener('change', () => chosenTheme || emit());
if (typeof document !== 'undefined') apply();

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useLang() {
  return useSyncExternalStore(
    subscribe,
    () => lang,
    () => 'en',
  );
}
// The language now, outside React (e.g. when sending a letter).
export function getLang() {
  return lang;
}
export function setLang(next) {
  lang = next === 'ar' ? 'ar' : 'en';
  write(LANG_KEY, lang);
  emit();
}

export function useTheme() {
  return useSyncExternalStore(subscribe, theme, () => 'light');
}
export function toggleTheme() {
  chosenTheme = theme() === 'dark' ? 'light' : 'dark';
  write(THEME_KEY, chosenTheme);
  emit();
}

/**
 * The text in the visitor's language. Keys are the English text itself, so the English site
 * reads exactly as before; the Arabic text lives in ./ar.js. `{n}`-style holes are filled from vars.
 */
export function tr(text, vars) {
  // Content from the API carries both languages: {en, ar}.
  if (text && typeof text === 'object') return (lang === 'ar' && text.ar) || text.en || '';
  let out = text;
  if (lang === 'ar') {
    if (AR[text] !== undefined) out = AR[text];
    else if (import.meta.env.DEV) console.warn('[ar] missing:', JSON.stringify(text));
  }
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return out;
}
