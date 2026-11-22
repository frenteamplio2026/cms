// Contador común de /tuvotoy3mas/ en Supabase. Solo se pueden ejecutar dos funciones:
// sumar_uno() (suma 1) y leer_total(). SQL en docs/plan-trae3.md.
// sumar_uno() recibe también el tipo de mensaje y el idioma, que solo suman a un total por tipo.
// No se guarda nada de quien suma: ni IP ni hora.
// La clave es la pública (publishable/anon) del proyecto: está pensada para ir en el navegador.

const URL_SUPABASE = String(import.meta.env.PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '');
const CLAVE = String(import.meta.env.PUBLIC_SUPABASE_KEY ?? '');

/** Sin URL o sin clave, la página funciona solo con el contador de cada móvil. */
export const contadorActivo = Boolean(URL_SUPABASE && CLAVE);

/** Suma uno y devuelve el total nuevo, o 'limite' si el servidor devolviera 429 (hoy no tiene límite).
    `mensaje` es el id del tipo de mensaje (decisivo, util…) e `idioma`, es/ca/gl/eu. */
export async function sumarUno(mensaje?: string, idioma?: string): Promise<number | 'limite'> {
  const r = await fetch(`${URL_SUPABASE}/rest/v1/rpc/sumar_uno`, {
    method: 'POST',
    headers: { apikey: CLAVE, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_mensaje: mensaje ?? null, p_idioma: idioma ?? null }),
  });
  if (r.status === 429) return 'limite';
  if (!r.ok) throw new Error(`sumar_uno: HTTP ${r.status}`);
  return Number(await r.json());
}

export async function leerTotal(): Promise<number> {
  const r = await fetch(`${URL_SUPABASE}/rest/v1/rpc/leer_total`, {
    headers: { apikey: CLAVE },
    cache: 'no-store',
  });
  if (!r.ok) throw new Error(`leer_total: HTTP ${r.status}`);
  return Number(await r.json());
}
