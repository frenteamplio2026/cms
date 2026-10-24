import type { APIRoute } from 'astro';
import css from '../../styles/news.css?raw';

// Estilos de las noticias en una URL fija, para la vista previa de /admin (CMS.registerPreviewStyle).
// Sin los comentarios, que la web no publica.
const body = css.replace(/\/\*[\s\S]*?\*\//g, '');

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
