import type { APIRoute } from 'astro';
import news from '../../styles/news.css?raw';
import programa from '../../styles/programa.css?raw';

// Estilos de las noticias y del programa en una URL fija, para la vista previa de /admin (CMS.registerPreviewStyle).
// Sin los comentarios, que la web no publica.
const body = `${news}\n${programa}`.replace(/\/\*[\s\S]*?\*\//g, '');

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
