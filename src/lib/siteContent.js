// The projects, services and numbers the site shows.
//
// The site starts with its own built-in content (./content.js), so it shows at once and
// works with no API. If VITE_API_URL is set, it then asks the API once; what the admin
// has published replaces the built-in content as soon as it arrives. If the API is
// asleep, slow or broken, the built-in content simply stays.
//
// Texts from the API are {en, ar} pairs, which tr() reads in the visitor's language.
import { useSyncExternalStore } from 'react';
import { api, API_URL } from './api';
import { PROJECTS, SERVICES, STATS } from './content';

const BUILT_IN = { projects: PROJECTS, services: SERVICES, stats: STATS };

// The laptop boards are drawn for exactly this many of each. Fewer would leave a hole,
// so the API's list is used only when it has at least this many; more are shown on phones.
export const SLOTS = { projects: 6, services: 6, stats: 4 };

const pairs = ({ en = [], ar = [] }) => en.map((t, i) => ({ en: t, ar: ar[i] ?? t }));

const FROM_API = {
  projects: ({ slug, tag, title, text, photo, sketch }) => ({
    slug,
    tag,
    title,
    text,
    photo,
    sketch,
  }),
  services: ({ slug, title, text, tags, photo, sketch }) => ({
    slug,
    title,
    text,
    tags: pairs(tags),
    photo,
    sketch,
  }),
  stats: ({ slug, value, suffix, label, text }) => ({ slug, n: value, suffix, label, text }),
};

let content = BUILT_IN;
let source = 'built-in';
const listeners = new Set();

async function load(kind) {
  const response = await api(`/api/${kind}`);
  if (!response.ok) throw new Error(`${kind}: ${response.status}`);
  const items = await response.json();
  if (!Array.isArray(items) || items.length < SLOTS[kind])
    throw new Error(`${kind}: ${items.length} published, the design needs ${SLOTS[kind]}`);
  return items.map(FROM_API[kind]);
}

if (API_URL && typeof window !== 'undefined') {
  const kinds = Object.keys(BUILT_IN);
  Promise.allSettled(kinds.map(load)).then((results) => {
    const next = { ...content };
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') next[kinds[i]] = r.value;
      else console.info('[content] keeping the built-in', kinds[i], '-', r.reason?.message);
    });
    if (results.some((r) => r.status === 'fulfilled')) {
      content = next;
      source = 'api';
      listeners.forEach((cb) => cb());
    }
  });
}

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** { projects, services, stats }: the built-in content, then the API's once it arrives. */
export function useContent() {
  return useSyncExternalStore(
    subscribe,
    () => content,
    () => BUILT_IN,
  );
}

/** 'built-in' or 'api': where the content on screen came from. */
export const contentSource = () => source;
