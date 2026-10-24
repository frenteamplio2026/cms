// Tras el build, en cada página indexable de dist/ (las que no llevan noindex):
// - la coalición y el sitio (WebSite) están en su JSON-LD e idénticos a los de la portada
//   (src/lib/organization.ts y sus copias en el HTML estático de public/). Ver README.
// - todo @id al que se hace referencia está definido en la propia página.
//
//   node scripts/comprobar-jsonld.mjs [dist]

import { readdirSync, readFileSync } from 'node:fs';

const DIST = process.argv[2] || 'dist';
const SHARED = ['https://frenteamplio.info/#organization', 'https://frenteamplio.info/#website'];

const pages = readdirSync(DIST, { recursive: true })
  .filter((f) => f.endsWith('.html') && !f.startsWith('admin/'))
  .filter((f) => !/<meta name="robots" content="noindex/.test(readFileSync(`${DIST}/${f}`, 'utf8')))
  .sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));

/** Mismo JSON con las claves ordenadas, para comparar sin depender del orden. */
const canonical = (v) =>
  Array.isArray(v) ? v.map(canonical)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])]))
  : v;

function nodesOf(page) {
  const html = readFileSync(`${DIST}/${page}`, 'utf8');
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data['@graph'] ?? [data];
  });
}

/** @id a los que se hace referencia ({"@id": …} sin más campos) dentro de los nodos. */
function references(value, found = new Set()) {
  if (Array.isArray(value)) value.forEach((v) => references(v, found));
  else if (value && typeof value === 'object') {
    if (value['@id'] && Object.keys(value).length === 1) found.add(value['@id']);
    Object.values(value).forEach((v) => references(v, found));
  }
  return found;
}

const errors = [];
const expected = new Map();
for (const page of pages) {
  const nodes = nodesOf(page);
  const defined = new Map(nodes.filter((n) => n['@id']).map((n) => [n['@id'], n]));
  for (const id of SHARED) {
    const node = defined.get(id);
    if (!node) {
      errors.push(`${page}: falta ${id}`);
      continue;
    }
    const json = JSON.stringify(canonical(node));
    if (!expected.has(id)) expected.set(id, json);
    else if (expected.get(id) !== json) errors.push(`${page}: ${id} no coincide con el de ${pages[0]}`);
  }
  for (const id of references(nodes)) {
    if (!defined.has(id)) errors.push(`${page}: hace referencia a ${id}, que no está en la página`);
  }
}

if (errors.length) {
  console.error('JSON-LD con errores (los datos compartidos salen de src/lib/organization.ts):');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`JSON-LD: la coalición y el sitio coinciden en ${pages.length} páginas, sin referencias sueltas.`);
