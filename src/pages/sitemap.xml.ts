import type { APIRoute } from 'astro';
import pages from '../sitemap-pages.xml?raw';
import { getNoticias, modifiedOf, urlOf } from '../lib/news';
import { getListings, getMedidas, latestOf, modifiedOf as medidaModifiedOf, urlOf as medidaUrlOf } from '../lib/programa';

// /sitemap.xml = las páginas de src/sitemap-pages.xml (a mano) + las noticias y el programa.
export const GET: APIRoute = async ({ site }) => {
  const noticias = await getNoticias();
  const url = (path: string) => new URL(path, site).href;
  const entry = (path: string, lastmod: Date) =>
    `  <url>\n    <loc>${url(path)}</loc>\n    <lastmod>${lastmod.toISOString()}</lastmod>\n  </url>\n`;

  const updated = noticias.map((n) => ({ n, lastmod: modifiedOf(n) ?? n.data.date }));
  const entries = updated.length
    ? entry('/noticias/', new Date(Math.max(...updated.map((u) => u.lastmod.valueOf())))) +
      updated.map(({ n, lastmod }) => entry(urlOf(n), lastmod)).join('')
    : '';

  // Medidas: la fecha del último commit de cada una; cada listado, la más reciente de las suyas.
  const medidas = await getMedidas();
  const listings = await getListings();
  const maybe = (path: string, lastmod?: Date) =>
    lastmod ? entry(path, lastmod) : `  <url>\n    <loc>${url(path)}</loc>\n  </url>\n`;
  const programa = medidas.length
    ? listings.map((l) => maybe(l.path, latestOf(l.medidas))).join('') + medidas.map((m) => maybe(medidaUrlOf(m), medidaModifiedOf(m))).join('')
    : '';

  // Sin los comentarios de src/sitemap-pages.xml, que son para quien lo edita.
  const manual = pages.replace(/<!--[\s\S]*?-->\n?/g, '');
  return new Response(manual.replace('</urlset>', `${entries}${programa}</urlset>`), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
