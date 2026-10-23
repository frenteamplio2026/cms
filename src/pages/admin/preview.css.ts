import type { APIRoute } from 'astro';
import css from '../../styles/news.css?raw';

// Estilos de las noticias en una URL fija, para la vista previa de /admin (CMS.registerPreviewStyle).
export const GET: APIRoute = () => new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
