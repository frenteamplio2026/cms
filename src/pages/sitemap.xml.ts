import type { APIRoute } from 'astro';
import pages from '../sitemap-pages.xml?raw';
import { getNoticias, modifiedOf, urlOf } from '../lib/news';

// /sitemap.xml = las páginas de src/sitemap-pages.xml (a mano) + el listado y las noticias.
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

  // Sin los comentarios de src/sitemap-pages.xml, que son para quien lo edita.
  const manual = pages.replace(/<!--[\s\S]*?-->\n?/g, '');
  return new Response(manual.replace('</urlset>', `${entries}</urlset>`), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
