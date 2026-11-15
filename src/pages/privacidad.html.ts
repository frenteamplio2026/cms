import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const destination = `${import.meta.env.BASE_URL}privacidad/`;
  return new Response(`<!doctype html><html lang="es"><head><meta charset="UTF-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${destination}"><title>Política de privacidad - Frente Amplio</title><script>window.location.replace(${JSON.stringify(destination)});</script></head><body><p>Esta página se ha trasladado. <a href="${destination}">Ir a la política de privacidad</a>.</p></body></html>`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
};