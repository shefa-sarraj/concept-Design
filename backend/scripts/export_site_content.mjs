// Writes backend/seed/site_content.json from the site's own text: the English in
// src/lib/content.js and its Arabic in src/lib/ar.js. The seed script loads that file
// into the database, so the API starts with exactly what the site shows today.
//
// Run from the repo root:  node backend/scripts/export_site_content.mjs

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PROJECTS, SERVICES, STATS } from '../../src/lib/content.js';
import AR from '../../src/lib/ar.js';

const missing = [];
const both = (en) => {
  if (!(en in AR)) missing.push(en);
  return { en, ar: AR[en] ?? en };
};
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const content = {
  projects: PROJECTS.map((p) => ({
    slug: slug(p.title),
    tag: both(p.tag),
    title: both(p.title),
    text: both(p.text),
    photo: p.photo,
    sketch: p.sketch,
  })),
  services: SERVICES.map((s) => ({
    slug: slug(s.title),
    title: both(s.title),
    text: both(s.text),
    tags: { en: s.tags, ar: s.tags.map((t) => both(t).ar) },
    photo: s.photo,
    sketch: s.sketch,
  })),
  stats: STATS.map((s) => ({
    slug: slug(s.label),
    value: s.n,
    suffix: s.suffix,
    label: both(s.label),
    text: both(s.text),
  })),
};

if (missing.length) {
  console.error('No Arabic in ar.js for:\n  ' + missing.join('\n  '));
  process.exit(1);
}
const out = fileURLToPath(new URL('../seed/site_content.json', import.meta.url));
writeFileSync(out, JSON.stringify(content, null, 2) + '\n');
console.log(
  `Wrote ${content.projects.length} projects, ${content.services.length} services, ${content.stats.length} stats.`,
);
