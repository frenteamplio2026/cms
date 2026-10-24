// Tras el build: la coalición tiene que ser idéntica en el JSON-LD de las portadas y de las noticias
// (src/lib/organization.ts y sus copias en public/cat/, public/gal/ y public/eu/). Ver README.
//
//   node scripts/comprobar-jsonld.mjs [dist]

import { existsSync, readdirSync, readFileSync } from 'node:fs';

const DIST = process.argv[2] || 'dist';
const ID = 'https://frenteamplio.info/#organization';

const pages = [
  'index.html', 'cat/index.html', 'gal/index.html', 'eu/index.html',
  ...(existsSync(`${DIST}/noticias`)
    ? readdirSync(`${DIST}/noticias`, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => `noticias/${d.name}/index.html`)
    : []),
];

/** Mismo JSON con las claves ordenadas, para comparar sin depender del orden. */
const canonical = (v) =>
  Array.isArray(v) ? v.map(canonical)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])]))
  : v;

function organizationOf(page) {
  const html = readFileSync(`${DIST}/${page}`, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const nodes = blocks.flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data['@graph'] ?? [data];
  });
  return nodes.find((n) => n['@id'] === ID && n.name);
}

const [first, ...rest] = pages;
const reference = organizationOf(first);
if (!reference) {
  console.error(`${first} no tiene la coalición (${ID}) en su JSON-LD.`);
  process.exit(1);
}
const expected = JSON.stringify(canonical(reference));
const wrong = rest.filter((page) => {
  const org = organizationOf(page);
  return !org || JSON.stringify(canonical(org)) !== expected;
});

if (wrong.length) {
  console.error(`La coalición del JSON-LD no coincide con la de ${first} (src/lib/organization.ts) en:`);
  for (const page of wrong) console.error(`  - ${page}`);
  process.exit(1);
}
console.log(`JSON-LD: la coalición coincide en ${pages.length} páginas.`);
