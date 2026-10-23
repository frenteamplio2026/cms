import { execFileSync } from 'node:child_process';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export type Noticia = CollectionEntry<'noticias'>;

export const CATEGORIES = { 'press-release': 'Nota de prensa', statement: 'Comunicado' } as const;
export const DEFAULT_OG_IMAGE = '/img/og.jpg';
const TZ = 'Europe/Madrid';

// Imágenes subidas desde /admin. La noticia guarda una ruta; se busca el fichero por su nombre.
const assets = import.meta.glob<ImageMetadata>('/src/assets/noticias/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
const assetsByName = new Map(
  Object.entries(assets).map(([path, img]) => [path.split('/').pop()!.normalize('NFC'), img]),
);

function findImage(path: string): ImageMetadata {
  const name = path.split('/').pop()!.normalize('NFC');
  const img = assetsByName.get(name);
  if (!img) throw new Error(`No existe la imagen ${name} en src/assets/noticias/`);
  return img;
}

/** Slug de la URL: el nombre del fichero, sin la fecha delante (noticias antiguas) y sin tildes. */
export function slugOf(n: Noticia): string {
  const name = n.filePath!.split('/').pop()!.replace(/\.md$/, '');
  return name
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const urlOf = (n: Noticia) => `/noticias/${slugOf(n)}/`;

/** Hora del último guardado desde /admin (commits de Decap "Noticia: editar"), si es posterior a la fecha. */
export function modifiedOf(n: Noticia): Date | undefined {
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cI', '--grep=^Noticia: editar', '--', n.filePath!],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim();
    const modified = out ? new Date(out) : undefined;
    return modified && modified > n.data.date ? modified : undefined;
  } catch {
    return undefined;
  }
}

/** Hasta cuándo se publica: la hora que fija el despliegue (PUBLICAR_HASTA, en segundos) o ahora. */
function publishUntil(): Date {
  const until = Number(process.env.PUBLICAR_HASTA);
  return until ? new Date(until * 1000) : new Date();
}

/**
 * Noticias publicadas (ni borradores ni con fecha futura), de la más reciente a la más antigua.
 * Falla si dos noticias, publicadas o no, dan la misma URL: así se ve al crearlas y no al publicarse.
 */
export async function getNoticias(): Promise<Noticia[]> {
  const all = (await getCollection('noticias')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const seen = new Map<string, string>();
  for (const n of all) {
    const slug = slugOf(n);
    if (seen.has(slug)) throw new Error(`${n.filePath} y ${seen.get(slug)} tendrían la misma URL /noticias/${slug}/`);
    seen.set(slug, n.filePath!);
  }
  const until = publishUntil();
  return all.filter((n) => !n.data.draft && n.data.date <= until);
}

const dateFormat = new Intl.DateTimeFormat('es-ES', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('es-ES', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false });
const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: TZ });

export const formatDate = (d: Date) => dateFormat.format(d);
export const formatTime = (d: Date) => `${timeFormat.format(d)}h`;

export function modifiedText(date: Date, modified: Date): string {
  return dayKey.format(date) === dayKey.format(modified)
    ? `Última modificación a las ${formatTime(modified)}`
    : `Última modificación el ${formatDate(modified)} a las ${formatTime(modified)}`;
}

/** Descripción para buscadores y redes: el resumen, recortado a 160 caracteres. */
export function descriptionOf(n: Noticia): string {
  const text = n.data.summary.replace(/\s+/g, ' ').trim();
  if (text.length <= 160) return text;
  return text.slice(0, 159).replace(/\s+\S*$/, '') + '…';
}

export const altOf = (n: Noticia) => n.data.image_alt?.trim() || n.data.summary;
// El pie es obligatorio en /admin. Si falta, no se muestra: repetir el resumen lo duplicaría.
export const captionOf = (n: Noticia) => n.data.image_caption?.trim() || undefined;

const FULL_WIDTHS = [800, 1600];
export const FULL_SIZES = '(max-width: 992px) calc(100vw - 32px), 960px';

/** Versiones optimizadas de la imagen de una noticia, o null si no tiene. */
export async function imagesOf(n: Noticia) {
  if (!n.data.image) return null;
  const src = findImage(n.data.image);
  const widths = FULL_WIDTHS.filter((w) => w <= src.width);
  if (!widths.length) widths.push(src.width);
  const full = async (format: 'webp' | 'jpg') => getImage({ src, widths, format });
  const width = widths[widths.length - 1];
  const thumb = async (format: 'webp' | 'jpg') => getImage({ src, width: 800, height: 450, fit: 'cover', format });
  const [fullWebp, fullJpg, fallback, thumbWebp, thumbJpg, og] = await Promise.all([
    full('webp'), full('jpg'), getImage({ src, width, format: 'jpg' }), thumb('webp'), thumb('jpg'),
    getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg' }),
  ]);
  return {
    full: {
      webp: fullWebp.srcSet.attribute,
      jpg: fullJpg.srcSet.attribute,
      src: fallback.src,
      width,
      height: Math.round((src.height * width) / src.width),
    },
    thumb: { webp: thumbWebp.src, jpg: thumbJpg.src, width: 800, height: 450 },
    og: { src: og.src, width: 1200, height: 630 },
  };
}

const updatedAt = (n: Noticia) => (modifiedOf(n) ?? n.data.date).valueOf();

/**
 * Noticias de la Home: si hay destacadas, primero la última actualizada de ellas;
 * después, las más recientes.
 */
export async function getHomeNoticias(count = 3): Promise<Noticia[]> {
  const all = await getNoticias();
  const featured = all.filter((n) => n.data.featured).sort((a, b) => updatedAt(b) - updatedAt(a))[0];
  const rest = all.filter((n) => n !== featured);
  return (featured ? [featured, ...rest] : rest).slice(0, count);
}
