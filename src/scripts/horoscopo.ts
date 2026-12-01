// Lógica de /horoscopo/. La dirección manda: #virgo muestra Virgo (sirve para compartir y para el botón atrás).
// No guarda nada: lo ya visto se recuerda solo mientras dura la visita.

import DATOS from '../data/horoscopo.json';

interface Medida {
  t: string; // título
  r: string; // resumen
  a: string; // área del programa
  e: boolean; // estrella: puede tocarle a cualquier signo
  s: boolean; // tema sensible: sin intro ni cierre en broma
}
interface Signo {
  nombre: string; fechas: string; elemento: string; glifo: string; lema?: string;
  intros: string[]; cierres: string[];
  ganchos: Record<string, string>; // por id de medida
  medidas: number[]; // las propias del signo
  primera?: number; // la del carrusel de Instagram, que sale la primera vez
}
const D = DATOS as unknown as { probEstrella: number; medidas: Record<string, Medida>; signos: Record<string, Signo> };

const raiz = document.getElementById('hs');
if (raiz) iniciar(raiz);

function iniciar(raiz: HTMLElement) {
  const ENLACE = raiz.dataset.enlace ?? location.href.split('#')[0];
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(`hs-${id}`) as T;
  const portada = raiz.querySelector<HTMLElement>('.hs-portada')!;
  const FE = '︎';
  const ESTRELLAS = Object.keys(D.medidas).map(Number).filter((i) => D.medidas[i].e);
  const azar = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- Elegir propuesta ----------
     La primera vez que se abre cada signo sale su «primera». Después, con probabilidad probEstrella,
     una estrella; si no, una del signo. Dentro de cada bolsa no repite hasta haberlas visto todas. */
  const vistas: Record<string, Set<number>> = {};
  const primeraVista = new Set<string>();
  let actual: number | null = null;

  function elegir(k: string) {
    const s = D.signos[k];
    if (s.primera && !primeraVista.has(k)) {
      primeraVista.add(k);
      const clave = k + (D.medidas[s.primera].e ? ':e' : ':n');
      (vistas[clave] ??= new Set()).add(s.primera);
      return s.primera;
    }
    const esEstrella = Math.random() < D.probEstrella;
    const bolsa = esEstrella ? ESTRELLAS : s.medidas;
    const v = (vistas[k + (esEstrella ? ':e' : ':n')] ??= new Set());
    let libres = bolsa.filter((i) => !v.has(i) && i !== actual);
    if (!libres.length) { v.clear(); libres = bolsa.filter((i) => i !== actual); }
    const id = azar(libres);
    v.add(id);
    return id;
  }

  function pintar(k: string) {
    const s = D.signos[k];
    const id = elegir(k);
    actual = id;
    const m = D.medidas[id];
    const intro = m.s ? '' : (s.intros.length ? azar(s.intros) : `${s.nombre}, los astros han hablado…`);
    // Une intro y gancho: fuera los puntos suspensivos del principio del gancho, y mayúscula si la intro acaba en punto.
    let gancho = (s.ganchos[id] || 'y esta es tu propuesta:').replace(/^(\.\.\.|…)\s*/, '');
    if (!intro || /[.!?]$/.test(intro.trim())) gancho = gancho.charAt(0).toUpperCase() + gancho.slice(1);
    const horoscopo = intro ? `${intro} ${gancho}` : gancho;
    $('glifo').textContent = s.glifo + FE;
    $('nombre').textContent = s.nombre;
    $('fechas').textContent = `${s.fechas} · ${s.elemento}`;
    $('lema').textContent = s.lema || '';
    $('horoscopo').textContent = horoscopo;
    $('titulo').textContent = m.t;
    $('resumen').textContent = m.r;
    $('area').textContent = m.a;
    $('cierre').textContent = m.s ? 'Hay cosas que no se dejan en manos de los astros.'
      : (s.cierres.length ? azar(s.cierres) : 'Los astros no votan. Tú sí.');
    $('aviso').textContent = '';
    prepararCompartir(k, s, m, horoscopo, gancho);
    const t = $('tarjeta');
    t.classList.remove('hs-animar'); void t.offsetWidth; t.classList.add('hs-animar');
  }

  /* ---------- Rutas ---------- */
  const signoActual = () => decodeURIComponent(location.hash.slice(1));
  function ruta() {
    const k = signoActual();
    const hay = Object.hasOwn(D.signos, k);
    portada.hidden = hay;
    $('resultado').hidden = !hay;
    if (hay) { actual = null; pintar(k); }
    window.scrollTo({ top: 0 });
  }
  $('volver').addEventListener('click', () => {
    // Quita el #signo sin dejar un «#» suelto en la dirección.
    history.pushState(null, '', location.pathname + location.search);
    ruta();
  });
  $('otra').addEventListener('click', () => pintar(signoActual()));
  window.addEventListener('hashchange', ruta);

  /* ---------- Compartir ----------
     Un solo texto que vale para uno mismo o para mandárselo a alguien de ese signo: empieza por «♌️ Leo: ».
     X y Bluesky, versión ajustada a su límite. WhatsApp: nunca wa.me, que al redirigir cambia los emojis por
     signos de interrogación. En ordenador, directo a WhatsApp Web; en móvil, api.whatsapp.com (abre la app). */
  const MOVIL = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  const WA = MOVIL ? 'https://api.whatsapp.com/send?text=' : 'https://web.whatsapp.com/send/?text=';
  const LEMA = 'Los astros no votan. Tú sí. Este 29N vota Frente Amplio.';
  // Bluesky cuenta caracteres visibles; X cuenta doble todo lo que no es alfabeto latino (emojis, «…», «»…).
  type Medidor = (t: string) => number;
  const largo: Medidor = (t) => [...t].reduce((n, c) => n + (c.codePointAt(0)! > 0xFFFF ? 2 : 1), 0);
  const largoX: Medidor = (t) => [...t].reduce((n, c) => {
    const p = c.codePointAt(0)!;
    return n + (p === 0xFE0F ? 0 : p > 0x10FF ? 2 : 1);
  }, 0);
  // «♉️ Tauro: …», salvo que el texto ya empiece por «Tauro» (entonces solo el emoji).
  const cabecera = (s: Signo, t: string) =>
    `${s.glifo}️ ` + (t.toLowerCase().startsWith(s.nombre.toLowerCase()) ? '' : `${s.nombre}: `);
  function recortar(t: string, libre: number) {
    let r = [...t].slice(0, libre - 1).join('');
    const pausa = Math.max(r.lastIndexOf(','), r.lastIndexOf(':'), r.lastIndexOf(';'));
    r = pausa > r.length * 0.6 ? r.slice(0, pausa) : r.replace(/[\s,;:]+\S*$/, '');
    return r + '…';
  }
  // El horóscopo entero si cabe; si no, el gancho; si tampoco, el gancho sin su remate
  // («Así que las estrellas te traen esto:»); y en último caso, recortado.
  function textoRedes(s: Signo, m: Medida, horoscopo: string, gancho: string, max: number, medir: Medidor) {
    const cola = `\n\n👉 ${m.t}\n\n${LEMA}`;
    const g = gancho.charAt(0).toUpperCase() + gancho.slice(1);
    const sinRemate = g.replace(/\s*[^.!?…]*:\s*$/, '');
    for (const t of [horoscopo, g, sinRemate].filter(Boolean)) {
      const cab = cabecera(s, t);
      if (medir(cab + t + cola) <= max) return cab + t + cola;
    }
    const t = sinRemate || g, cab = cabecera(s, t);
    return cab + recortar(t, max - medir(cab) - medir(cola)) + cola;
  }

  let textoLargo = '';
  function prepararCompartir(k: string, s: Signo, m: Medida, horoscopo: string, gancho: string) {
    const url = `${ENLACE}#${k}`;
    const e = encodeURIComponent;
    const tg = `${cabecera(s, horoscopo)}${horoscopo}\n\n👉 Propuesta del Frente Amplio: ${m.t}\n\n${LEMA}`;
    textoLargo = `${tg}\n\n${url}`;
    const paraX = textoRedes(s, m, horoscopo, gancho, 280 - 24, largoX); // X añade el enlace (23 + espacio)
    const paraBsky = textoRedes(s, m, horoscopo, gancho, 300 - largo('\n' + url), largo) + '\n' + url;
    $<HTMLAnchorElement>('whatsapp').href = WA + e(textoLargo);
    $<HTMLAnchorElement>('telegram').href = `https://t.me/share/url?url=${e(url)}&text=${e(tg)}`;
    $<HTMLAnchorElement>('x').href = `https://x.com/intent/post?text=${e(paraX)}&url=${e(url)}`;
    $<HTMLAnchorElement>('bluesky').href = `https://bsky.app/intent/compose?text=${e(paraBsky)}`;
    $<HTMLAnchorElement>('facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${e(url)}`;
    abrirPanel(false);
  }
  function abrirPanel(abierto: boolean) {
    $('modo').setAttribute('aria-expanded', String(abierto));
    $('redes').hidden = !abierto;
  }
  $('modo').addEventListener('click', () => abrirPanel($('modo').getAttribute('aria-expanded') !== 'true'));
  $('copiar').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(textoLargo);
      $('aviso').textContent = 'Copiado. Pégalo donde quieras.';
    } catch {
      $('aviso').textContent = textoLargo;
    }
  });

  ruta();
}
