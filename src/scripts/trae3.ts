// Lógica de /tuvotoy3mas/, adaptada de votetripling.netlify.app.
// Lo personal (marcador, lista de a quién se escribe, nivel) se guarda solo en el móvil.
// El total común está en Supabase (contador-comun.ts). Cada envío entra en una cola local
// que se manda al momento; si no hay red, se reintenta en la siguiente lectura o visita.

import { rellenar, type Mensaje } from '../data/trae3-mensajes';
import { f, type TextosScript } from '../data/trae3-textos';
import { contadorActivo, leerTotal, sumarUno } from './contador-comun';

const raiz = document.getElementById('t3');
if (raiz) iniciar(raiz);

function iniciar(raiz: HTMLElement) {
  const ENLACE = raiz.dataset.enlace ?? location.href;
  // Mensajes y textos del idioma de la página (Trae3Page.astro los deja en #t3-datos).
  const { mensajes: MENSAJES, textos: X } = JSON.parse(document.getElementById('t3-datos')?.textContent || '{}') as
    { mensajes: Mensaje[]; textos: TextosScript };
  const AVISO_MS = 3000;
  const LECTURA_MS = 20000;
  const INACTIVO_MS = 10 * 60 * 1000;

  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(`t3-${id}`) as T;
  const store = {
    get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
  };
  const textoDe = (m: Mensaje) => rellenar(m.texto, ENLACE, (document.getElementById('t3-nombre') as HTMLInputElement | null)?.value ?? '');

  let actual = MENSAJES[0];
  let editado = false;

  /* ---------- Mensaje ---------- */
  const texto = $<HTMLTextAreaElement>('texto');
  function render() {
    if (!editado) texto.value = textoDe(actual);
    actualizarEnlace();
  }
  function pintarChips() {
    $('chips').querySelectorAll<HTMLButtonElement>('button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.id === actual.id));
    });
  }
  $('chips').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-id]');
    const m = b && MENSAJES.find((x) => x.id === b.dataset.id);
    if (!m) return;
    actual = m; editado = false; store.set('tri_msg', m.id); pintarChips(); render();
  });
  texto.addEventListener('input', () => { editado = true; actualizarEnlace(); });
  $('restaurar').addEventListener('click', () => { editado = false; render(); });

  /* ---------- Contacto elegido de la agenda (solo Android/Chrome) ----------
     El teléfono se queda en este móvil: no se guarda en ningún servidor. */
  let telContacto = '';
  function normalizarTel(t: string) {
    let d = String(t || '').trim();
    const mas = d.startsWith('+');
    d = d.replace(/\D/g, '');
    if (!mas && d.startsWith('00')) d = d.slice(2);
    else if (!mas && d.length === 9 && /^[6789]/.test(d)) d = '34' + d;
    return d.length >= 8 ? d : '';
  }
  function pintarContacto(nombre?: string) {
    if (telContacto) {
      $('contacto-txt').textContent = f(X.enviandoA, { nombre: nombre || X.contacto, tel: telContacto });
      $('contacto-sel').hidden = false;
    } else {
      $('contacto-sel').hidden = true;
    }
  }
  function quitarContacto() { telContacto = ''; pintarContacto(); actualizarEnlace(); }
  const nav = navigator as Navigator & { contacts?: { select(p: string[], o: object): Promise<{ name?: string[]; tel?: string[] }[]> } };
  if (nav.contacts && 'ContactsManager' in window) {
    $('elegir').hidden = false;
    $('elegir').addEventListener('click', async () => {
      try {
        const res = await nav.contacts!.select(['name', 'tel'], { multiple: false });
        if (!res?.length) return;
        const c = res[0];
        const nombreCompleto = c.name?.[0] || '';
        const tel = (c.tel || []).map(normalizarTel).find(Boolean) || '';
        if (!tel) { aviso(X.telInvalido); return; }
        telContacto = tel;
        nombre.value = nombreCompleto.split(' ')[0] || '';
        pintarContacto(nombreCompleto);
        render(); revisarYaEscrito();
      } catch { /* se cerró el selector */ }
    });
  }
  $('quitar').addEventListener('click', () => { quitarContacto(); nombre.value = ''; render(); revisarYaEscrito(); });

  /* Tres enlaces, como en dogcrm:
     - Android: wa.me, también en Firefox. Firefox pregunta si abrir la app o quedarse en el navegador;
       con wa.me, quedarse lleva a la web de WhatsApp. Con whatsapp:// pregunta igual y quedarse no abre nada.
     - iPhone: whatsapp:// abre la app directamente (wa.me pasa por una página intermedia
       que a veces corta el texto); wa.me queda como alternativa.
     - Ordenador: api.whatsapp.com/send. Su página deja elegir entre la app de escritorio y WhatsApp Web,
       y los emojis llegan bien en las dos (probado el 20 nov). wa.me redirige ahí pero rompe los emojis («�»),
       y web.whatsapp.com/send obliga a escanear el QR aunque se tenga la app. whatsapp:// queda como alternativa. */
  const UA = navigator.userAgent;
  const IOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const MOVIL = IOS || /Android|Mobi/i.test(UA);
  // Donde se abre la app directamente con whatsapp://, y wa.me queda como alternativa.
  const APP_DIRECTA = IOS;
  /* WhatsApp en iPhone se queda solo con el enlace si el texto lleva uno con https://.
     Sin https:// ni barra final llega el texto entero y el enlace sigue siendo pulsable (probado el 20 nov). */
  const enlaceIos = (t: string) => t.replace(/https:\/\/(\S+?)\/?(?=\s|$)/g, '$1');
  function enlaceWa(t: string, tel = '') {
    const txt = encodeURIComponent(IOS ? enlaceIos(t) : t);
    const wame = `https://wa.me/${tel}?text=${txt}`;
    const app = `whatsapp://send?${tel ? `phone=${tel}&` : ''}text=${txt}`;
    const api = `https://api.whatsapp.com/send?${tel ? `phone=${tel}&` : ''}text=${txt}`;
    if (APP_DIRECTA) return { principal: app, alternativa: wame };
    if (MOVIL) return { principal: wame, alternativa: app };
    return { principal: api, alternativa: app };
  }
  const enviar = $<HTMLAnchorElement>('enviar');
  const enviarApp = $<HTMLAnchorElement>('enviar-app');
  if (APP_DIRECTA) {
    enviar.removeAttribute('target');
    enviarApp.textContent = X.abrirAppIos;
    enviarApp.target = '_blank';
    enviarApp.rel = 'noopener';
  } else if (!MOVIL) {
    enviarApp.textContent = X.abrirAppPc;
    $('planb-txt').innerHTML = X.planBPc;
  }
  function actualizarEnlace() {
    const t = texto.value;
    const { principal, alternativa } = enlaceWa(t, telContacto);
    enviar.href = principal;
    enviarApp.href = alternativa;
    $('chars').textContent = f(X.caracteres, { n: t.length });
  }

  /* ---------- Fechas ----------
     Para probar: añade #prueba-23, #prueba-28 o #prueba-29 a la dirección. */
  function ahora() {
    const m = /^#prueba-(\d\d)$/.exec(location.hash || '');
    return m ? new Date(`2026-11-${m[1]}T12:00:00`).getTime() : Date.now();
  }
  // Hora local del móvil: los colegios abren a las 9:00 y cierran a las 20:00 de cada sitio (en Canarias, una hora después).
  const T = (d: string) => new Date(d).getTime();
  function fase() {
    const t = ahora();
    if (t >= T('2026-11-29T00:00:00')) return 'dia';
    if (t >= T('2026-11-22T00:00:00')) return 'recordatorio';
    return null;
  }
  window.addEventListener('hashchange', () => { if (/^#prueba-/.test(location.hash)) location.reload(); });

  const faseHoy = fase();
  if (faseHoy && store.get('tri_fase') !== faseHoy) { store.set('tri_fase', faseHoy); store.set('tri_msg', faseHoy); }
  const guardado = MENSAJES.find((m) => m.id === store.get('tri_msg'));
  if (guardado) actual = guardado;
  pintarChips(); render();

  /* ---------- Cuenta atrás al 29N ---------- */
  const ABREN = T('2026-11-29T09:00:00');
  const CIERRAN = T('2026-11-29T20:00:00');
  function pintarCuenta() {
    const c = $('cuenta'), t = ahora();
    if (t >= CIERRAN) { c.innerHTML = `<div class="t3-cuenta-txt">${X.cerrado}</div>`; return; }
    if (t >= ABREN) { c.innerHTML = `<div class="t3-cuenta-txt">${X.hoy}</div>`; return; }
    let r = Math.floor((ABREN - t) / 1000);
    const d = Math.floor(r / 86400); r %= 86400;
    const h = Math.floor(r / 3600); r %= 3600;
    const m = Math.floor(r / 60), s = r % 60;
    const dd = (n: number) => String(n).padStart(2, '0');
    const [n, l, resto] = d > 0
      ? [d, d === 1 ? X.dia : X.dias, `<b>${dd(h)} h ${dd(m)} min ${dd(s)} s</b>`]
      : [h, h === 1 ? X.hora : X.horas, `<b>${dd(m)} min ${dd(s)} s</b>`];
    c.innerHTML = `<div class="t3-dias"><span class="t3-dias-n">${n}</span><span class="t3-dias-l">${l}</span></div>`
      + `<div class="t3-resto">${resto}<br>${X.paraQueAbran}</div>`;
  }
  pintarCuenta(); setInterval(pintarCuenta, 1000);

  /* ---------- Copiar ---------- */
  function copiarViejo() {
    try { texto.focus(); texto.setSelectionRange(0, texto.value.length); document.execCommand('copy'); texto.blur(); } catch { /* nada */ }
  }
  function copiar() {
    try { if (navigator.clipboard?.writeText) { navigator.clipboard.writeText(texto.value).catch(copiarViejo); return; } } catch { /* nada */ }
    copiarViejo();
  }
  $('copiar').addEventListener('click', () => {
    copiar(); $('copiar').textContent = X.copiado;
    setTimeout(() => { $('copiar').textContent = X.copiar; }, 2000);
  });

  /* ---------- Marcadores ---------- */
  const NIVELES = [
    { n: 3, nombre: X.niveles[0], emoji: '🧡' },
    { n: 5, nombre: X.niveles[1], emoji: '🔥' },
    { n: 10, nombre: X.niveles[2], emoji: '🗳️' },
  ];
  type Nivel = (typeof NIVELES)[number];
  let mios = parseInt(store.get('tri_local') || '0', 10) || 0;
  let remoto: number | null = null;
  // 'always': en español y otros idiomas los navegadores no ponen punto por debajo de 10.000 («7655»).
  const numeros = new Intl.NumberFormat(X.locale, { useGrouping: 'always' } as Intl.NumberFormatOptions);
  const fmt = (n: number) => numeros.format(Math.round(n));
  const aviso = (t: string) => { $('aviso').textContent = t; };

  /* Cola de sumas pendientes: { id, listo, mensaje, idioma }. Se envía cuando listo <= ahora.
     mensaje e idioma solo sirven para el total por tipo de mensaje (las entradas antiguas no los llevan). */
  type Pendiente = { id: string; listo: number; mensaje?: string; idioma?: string };
  function leerCola(): Pendiente[] { try { return JSON.parse(store.get('tri_cola') || '[]'); } catch { return []; } }
  function guardarCola(c: Pendiente[]) { store.set('tri_cola', JSON.stringify(c.slice(-500))); }
  const comun = () => (remoto === null ? null : remoto + leerCola().length);

  function nivelDe(n: number) { let l: Nivel | null = null; NIVELES.forEach((x) => { if (n >= x.n) l = x; }); return l as Nivel | null; }
  function pintarNivel() {
    const n = mios, act = nivelDe(n), sig = NIVELES.find((x) => n < x.n);
    const base = act ? act.n : 0;
    let cab: string, pct: number;
    if (sig) {
      const faltan = sig.n - n;
      const nivel = `${sig.emoji} ${sig.nombre}`;
      cab = `<span class="t3-insignia">${act ? `${act.emoji} ${act.nombre}` : X.empieza}</span>`
        + `<span>${faltan === 1 ? f(X.falta1, { nivel }) : f(X.faltanN, { n: faltan, nivel })}</span>`;
      pct = Math.round(((n - base) / (sig.n - base)) * 100);
    } else {
      cab = `<span class="t3-insignia">${act!.emoji} ${f(X.maximo, { nivel: act!.nombre })}</span><span>${X.sigue}</span>`;
      pct = 100;
    }
    const hitos = NIVELES.map((x) => `<div class="t3-hito${n >= x.n ? ' t3-ok' : ''}">${x.emoji} ${x.n}</div>`).join('');
    $('nivel').innerHTML = `<div class="t3-fila-n">${cab}</div><div class="t3-barra"><i style="width:${pct}%"></i></div><div class="t3-hitos">${hitos}</div>`;
  }

  const RETOS = [1000, 5000, 10000, 20000, 30000, 40000, 50000, 60000, 70000, 75000, 80000, 90000, 100000];
  const GRANDES = [50000, 75000, 100000];
  const siguienteReto = (n: number) => RETOS.find((r) => n < r) ?? (Math.floor(n / 10000) + 1) * 10000;
  const esGrande = (r: number) => GRANDES.includes(r) || (r > 100000 && r % 50000 === 0);
  /* Medidor bajo el total: barra desde el último objetivo cumplido hasta el siguiente. */
  function pintarReto() {
    const n = comun(), el = $('reto');
    const meta = siguienteReto(n ?? 0);
    const prev = RETOS.filter((r) => r <= (n ?? 0)).pop() || 0;
    const base = (n ?? 0) >= RETOS[RETOS.length - 1] ? Math.floor((n ?? 0) / 10000) * 10000 : prev;
    const pct = n === null ? 0 : Math.max(2, Math.round(((n - base) / (meta - base)) * 100));
    const nombre = n === null || prev === 0 ? X.primerObj : esGrande(meta) ? X.granObj : X.sigObj;
    el.innerHTML = `<div class="t3-barra" role="progressbar" aria-label="${nombre}" aria-valuemin="${base}" aria-valuemax="${meta}" aria-valuenow="${n ?? 0}"><i style="width:${pct}%"></i></div>`
      + `<div class="t3-reto-pie"><span>${n === null ? '' : f(X.faltan, { n: `<b>${fmt(meta - n)}</b>` })}</span>`
      + `<span class="t3-reto-meta">${nombre} <b>${fmt(meta)}</b></span></div>`;
  }
  function pintarContador(anim = false) {
    const n = comun();
    $('total').textContent = n === null ? '—' : fmt(n);
    $('mios').textContent = fmt(mios);
    $('cta').textContent = mios > 0 ? X.ctaOtro : X.cta1;
    pintarNivel(); pintarReto();
    if (anim) ['total', 'mios'].forEach((id) => { const e = $(id); e.classList.remove('t3-pop'); void e.offsetWidth; e.classList.add('t3-pop'); });
  }

  /* ---------- Subida de nivel ---------- */
  function celebrar(nv: Nivel) {
    $('m-emoji').textContent = nv.emoji;
    $('m-nombre').textContent = nv.nombre;
    $('m-txt').textContent = f(X.modalTxt, { n: mios });
    const txt = f(X.compartirTxt, { emoji: nv.emoji, nivel: nv.nombre, n: mios, enlace: ENLACE });
    const compartir = $<HTMLAnchorElement>('m-compartir');
    compartir.href = enlaceWa(txt).principal;
    if (APP_DIRECTA) compartir.removeAttribute('target');
    $('modal').hidden = false;
    focoAntes = document.activeElement as HTMLElement | null;
    compartir.focus();
  }
  /* Ventana de nivel: se cierra con el botón, tocando fuera o con Escape; el foco no sale de ella y vuelve a donde estaba. */
  let focoAntes: HTMLElement | null = null;
  function cerrarModal() {
    if ($('modal').hidden) return;
    $('modal').hidden = true;
    (focoAntes && focoAntes !== document.body ? focoAntes : enviar).focus();
  }
  $('m-cerrar').addEventListener('click', cerrarModal);
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) cerrarModal(); });
  document.addEventListener('keydown', (e) => {
    if ($('modal').hidden) return;
    if (e.key === 'Escape') { cerrarModal(); return; }
    if (e.key === 'Tab') {
      const [a, b] = [$('m-compartir'), $('m-cerrar')];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
      else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
    }
  });
  function revisarNivel() {
    const ya = parseInt(store.get('tri_nivel') || '0', 10) || 0;
    const nv = nivelDe(mios);
    if (nv && nv.n > ya) { store.set('tri_nivel', String(nv.n)); setTimeout(() => { if (mios >= nv.n) celebrar(nv); }, 2500); }
  }

  /* ---------- Segunda vuelta (28 y 29 de noviembre) ---------- */
  function pintarVuelta() {
    const t = ahora(), v = $('vuelta');
    const activo = t >= T('2026-11-28T00:00:00') && t < CIERRAN && mios > 0;
    if (!activo) { v.hidden = true; return; }
    const hoy = t >= T('2026-11-29T00:00:00');
    const etiqueta = (id: string) => MENSAJES.find((m) => m.id === id)?.etiqueta ?? '';
    v.innerHTML = `🔁 <b>${X.vueltaTitulo}</b> ${mios === 1 ? X.vueltaUna : f(X.vueltaVarias, { n: mios })} `
      + (hoy ? f(X.vueltaHoy, { msg: etiqueta('dia') }) : f(X.vueltaManana, { msg: etiqueta('recordatorio') }));
    v.hidden = false;
  }

  /* ---------- Contador común ---------- */
  let vaciando = false;
  let proximoVaciado: number | undefined;
  async function vaciarCola() {
    if (vaciando || !contadorActivo) return;
    vaciando = true;
    try {
      for (;;) {
        const e = leerCola().find((x) => x.listo <= Date.now());
        if (!e) break;
        const res = await sumarUno(e.mensaje, e.idioma);
        guardarCola(leerCola().filter((x) => x.id !== e.id));
        if (res !== 'limite') remoto = res;
        pintarContador();
      }
      if (remoto !== null) aviso('');
    } catch {
      aviso(X.sinConexion);
    } finally {
      vaciando = false;
    }
    const futuros = leerCola().map((x) => x.listo).filter((t) => t > Date.now());
    clearTimeout(proximoVaciado);
    if (futuros.length) proximoVaciado = window.setTimeout(vaciarCola, Math.min(...futuros) - Date.now() + 200);
  }

  let ultimaActividad = Date.now();
  async function refrescar() {
    if (!contadorActivo || document.hidden || Date.now() - ultimaActividad > INACTIVO_MS) return;
    try {
      remoto = await leerTotal();
      if (!leerCola().length) aviso('');
    } catch {
      if (remoto === null) aviso(X.sinConexionComun);
    }
    pintarContador();
    vaciarCola();
  }
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => {
    const dormida = Date.now() - ultimaActividad > INACTIVO_MS;
    ultimaActividad = Date.now();
    if (dormida) refrescar();
  }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refrescar(); });

  /* ---------- Sumar ---------- */
  function sumar() {
    mios += 1; store.set('tri_local', String(mios));
    if (contadorActivo) {
      const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
      const c = leerCola(); c.push({ id, listo: Date.now(), mensaje: actual.id, idioma: document.documentElement.lang }); guardarCola(c);
      vaciarCola();
    }
    pintarContador(true); revisarNivel(); pintarVuelta();
  }

  let toastT: number | undefined;
  function toast(t: string) {
    $('toast').textContent = t;
    $('toast').classList.add('t3-on');
    clearTimeout(toastT);
    toastT = window.setTimeout(() => $('toast').classList.remove('t3-on'), AVISO_MS);
  }

  enviar.addEventListener('click', () => {
    setTimeout(() => { if (telContacto) quitarContacto(); nombre.value = ''; render(); revisarYaEscrito(); }, 1500);
    copiar();
    $('planb').hidden = false;
    apuntar();
    sumar();
    toast(X.toast);
  });

  /* ---------- A quién has escrito (solo en este móvil) ---------- */
  type Entrada = { nombre: string; tel: string; msg: string; ts: number };
  const nombre = $<HTMLInputElement>('nombre');
  function leerHist(): Entrada[] { try { return JSON.parse(store.get('tri_hist') || '[]'); } catch { return []; } }
  function guardarHist(h: Entrada[]) { store.set('tri_hist', JSON.stringify(h.slice(-300))); }
  const clave = (n: string) => String(n || '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function fechaCorta(ts: number) {
    const d = new Date(ts);
    return `${d.getDate()}/${d.getMonth() + 1} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  // Las listas guardadas antes del 2026-11-20 apuntaban «Sin nombre» en lugar de dejarlo vacío.
  const sinNombre = (n: string) => !n || n === 'Sin nombre';
  const etiquetaMsg = (id: string) => MENSAJES.find((x) => x.id === id)?.etiqueta ?? '';
  function apuntar() {
    const h = leerHist();
    h.push({ nombre: nombre.value.trim(), tel: telContacto, msg: actual.id, ts: Date.now() });
    guardarHist(h); pintarHist(); revisarYaEscrito();
  }
  function pintarHist() {
    const h = leerHist();
    $('historial').hidden = h.length === 0;
    $('hist-resumen').textContent = h.length === 1 ? X.histUna : f(X.histVarias, { n: h.length });
    const ul = $('hist-lista'); ul.textContent = '';
    h.slice().reverse().forEach((e) => {
      const li = document.createElement('li');
      const nom = document.createElement('span'); nom.className = 't3-h-nom'; nom.textContent = sinNombre(e.nombre) ? X.sinNombre : e.nombre;
      const info = document.createElement('span'); info.className = 't3-h-info';
      info.textContent = fechaCorta(e.ts) + (etiquetaMsg(e.msg) ? ` · ${etiquetaMsg(e.msg)}` : '');
      nom.appendChild(info);
      const b = document.createElement('button'); b.type = 'button'; b.className = 't3-h-btn'; b.textContent = X.volverEscribir;
      b.addEventListener('click', () => {
        nombre.value = sinNombre(e.nombre) ? '' : e.nombre;
        telContacto = e.tel || ''; pintarContacto(nombre.value);
        const fa = fase();
        const m = fa && MENSAJES.find((x) => x.id === fa);
        if (m) { actual = m; editado = false; pintarChips(); }
        render(); revisarYaEscrito();
        texto.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      li.append(nom, b); ul.appendChild(li);
    });
  }
  function revisarYaEscrito() {
    const k = clave(nombre.value), el = $('ya-escrito');
    if (!k || sinNombre(nombre.value.trim())) { el.hidden = true; return; }
    const prev = leerHist().filter((e) => clave(e.nombre) === k);
    if (!prev.length) { el.hidden = true; return; }
    const u = prev[prev.length - 1];
    el.textContent = prev.length > 1 ? f(X.yaEscritoN, { fecha: fechaCorta(u.ts), n: prev.length }) : f(X.yaEscrito, { fecha: fechaCorta(u.ts) });
    el.hidden = false;
  }
  nombre.addEventListener('input', () => { render(); revisarYaEscrito(); });
  $('hist-borrar').addEventListener('click', () => { $('hist-confirmar').hidden = false; $('hist-borrar').hidden = true; });
  $('hist-no').addEventListener('click', () => { $('hist-confirmar').hidden = true; $('hist-borrar').hidden = false; });
  $('hist-si').addEventListener('click', () => {
    guardarHist([]); $('hist-confirmar').hidden = true; $('hist-borrar').hidden = false; pintarHist(); revisarYaEscrito();
  });

  /* ---------- Arranque ---------- */
  pintarContador(); pintarVuelta(); pintarHist();
  if (contadorActivo) {
    refrescar();
    setInterval(refrescar, LECTURA_MS);
  }
}
