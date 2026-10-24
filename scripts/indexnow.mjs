// Aviso a IndexNow (Bing y otros buscadores) de lo que cambia en cada despliegue (ver README). Sin dependencias.
//
//   node scripts/indexnow.mjs [dist]   tras el build: compara el /sitemap.xml publicado con el nuevo
//
// Escribe en $GITHUB_OUTPUT `body`, el JSON que el job de deploy envía a IndexNow tras publicar.
// Si no hay cambios o no se puede leer el sitemap publicado, no escribe nada y el despliegue sigue.

import { appendFileSync, readFileSync } from 'node:fs';

const DIST = process.argv[2] || 'dist';
const SITE = process.env.SITE_URL || 'https://frenteamplio.info';
// Clave pública por diseño: IndexNow la comprueba en /<clave>.txt.
const KEY = '6ca50d460f32ab58f22644533714a482';

/** URL del sitemap y su lastmod. */
function entries(xml) {
  return new Map(
    [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, url]) => [
      url.match(/<loc>(.*?)<\/loc>/)[1],
      url.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? '',
    ]),
  );
}

let published;
try {
  const res = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  published = entries(await res.text());
} catch (err) {
  console.log(`IndexNow: no se ha podido leer el sitemap publicado (${err.message}); no se avisa.`);
  process.exit(0);
}

const next = entries(readFileSync(`${DIST}/sitemap.xml`, 'utf8'));
const changed = [
  ...[...next].filter(([url, lastmod]) => published.get(url) !== lastmod).map(([url]) => url),
  ...[...published.keys()].filter((url) => !next.has(url)),
];

if (!changed.length) {
  console.log('IndexNow: el sitemap no cambia; no se avisa.');
  process.exit(0);
}

console.log(`IndexNow: se avisará de ${changed.length} URL tras publicar:\n  ${changed.join('\n  ')}`);
const body = { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: changed };
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `body=${JSON.stringify(body)}\n`);
