import type { APIRoute } from 'astro';
import pages from '../sitemap-pages.xml?raw';
import { getNoticias, modifiedOf, urlOf } from '../lib/news';
import { LANGS, DEFAULT_LANG, type Lang } from '../lib/i18n';
import {
  getListings, getMedidas, latestOf, modifiedOf as medidaModifiedOf, translationsOf, translationsOfListing,
  urlOf as medidaUrlOf,
} from '../lib/programa';

// /sitemap.xml = las páginas de src/sitemap-pages.xml (a mano) + las noticias y el programa en cada idioma.
export const GET: APIRoute = async ({ site }) => {
  const noticias = await getNoticias();
  const url = (path: string) => new URL(path, site).href;
  /** Una URL con su fecha, si la hay, y sus traducciones (hreflang), si tiene más de una. */
  const entry = (path: string, lastmod?: Date, translations: Partial<Record<Lang, string>> = {}) => {
    const langs = LANGS.filter((l) => translations[l]);
    const links = langs.length > 1
      ? [...langs.map((l) => [l, translations[l]!]), ...(translations[DEFAULT_LANG] ? [['x-default', translations[DEFAULT_LANG]!]] : [])]
          .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(p)}"/>\n`)
          .join('')
      : '';
    return `  <url>\n    <loc>${url(path)}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod.toISOString()}</lastmod>\n` : '') +
      links + '  </url>\n';
  };

  const updated = noticias.map((n) => ({ n, lastmod: modifiedOf(n) ?? n.data.date }));
  const entries = updated.length
    ? entry('/noticias/', new Date(Math.max(...updated.map((u) => u.lastmod.valueOf())))) +
      updated.map(({ n, lastmod }) => entry(urlOf(n), lastmod)).join('')
    : '';

  // Programa: cada listado con la fecha más reciente de sus medidas; cada medida, la de su último commit.
  let programa = '';
  for (const lang of LANGS) {
    const medidas = await getMedidas(lang);
    if (!medidas.length) continue;
    for (const l of await getListings(lang)) {
      const others = await translationsOfListing(l);
      programa += entry(l.path, latestOf(l.medidas), Object.fromEntries(Object.entries(others).map(([k, o]) => [k, o!.path])));
    }
    for (const m of medidas) {
      const others = await translationsOf(m);
      programa += entry(medidaUrlOf(m), medidaModifiedOf(m), Object.fromEntries(Object.entries(others).map(([k, o]) => [k, medidaUrlOf(o!)])));
    }
  }

  // Sin los comentarios de src/sitemap-pages.xml, que son para quien lo edita.
  const manual = pages.replace(/<!--[\s\S]*?-->\n?/g, '');
  return new Response(manual.replace('</urlset>', `${entries}${programa}</urlset>`), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
