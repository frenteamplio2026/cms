import type { APIRoute } from 'astro';
import { CATEGORIES, descriptionOf, getNoticias, urlOf } from '../lib/news';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// /feed.xml = RSS 2.0 con las noticias publicadas (sin borradores ni programadas).
export const GET: APIRoute = async ({ site }) => {
  const noticias = await getNoticias();
  const url = (path: string) => new URL(path, site).href;

  const items = noticias.map((n) => {
    const link = url(urlOf(n));
    const category = n.data.category && CATEGORIES[n.data.category];
    return [
      '    <item>',
      `      <title>${escape(n.data.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <pubDate>${n.data.date.toUTCString()}</pubDate>`,
      `      <description>${escape(descriptionOf(n))}</description>`,
      ...(category ? [`      <category>${escape(category)}</category>`] : []),
      '    </item>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Noticias – Frente Amplio</title>',
    `    <link>${url('/noticias/')}</link>`,
    `    <atom:link href="${url('/feed.xml')}" rel="self" type="application/rss+xml"/>`,
    '    <description>Notas de prensa y comunicados del Frente Amplio.</description>',
    '    <language>es-ES</language>',
    ...(noticias.length ? [`    <lastBuildDate>${noticias[0].data.date.toUTCString()}</lastBuildDate>`] : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
