import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { imageFinder, slugOfFile } from './slug';

export type Medida = CollectionEntry<'medidas'>;

/** Categorías del programa, en el orden de la barra de filtros. Las mismas que en /admin. */
export const CATEGORIES = {
  vivienda: 'Vivienda',
  'cambio-climatico': 'Cambio climático',
  sanidad: 'Sanidad',
  impuestos: 'Impuestos',
  trabajo: 'Trabajo',
  exterior: 'Exterior',
} as const;
export type Category = keyof typeof CATEGORIES;

const findImage = imageFinder(
  import.meta.glob<ImageMetadata>('/src/assets/medidas/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' }),
  'src/assets/medidas/',
);

export const slugOf = (m: Medida) => slugOfFile(m.filePath!);
export const urlOf = (m: Medida) => `/programa/${slugOf(m)}/`;
export const altOf = (m: Medida) => m.data.image_alt?.trim() || m.data.summary;
/** URL del listado filtrado por una categoría. */
export const categoryUrl = (c: Category) => `/programa/?categoria=${c}`;

/**
 * Medidas publicadas (sin borradores), por el campo «Orden» y, a igualdad, por título.
 * Las que no tienen orden van al final. Falla si dos medidas dan la misma URL.
 */
export async function getMedidas(): Promise<Medida[]> {
  const all = await getCollection('medidas');
  const seen = new Map<string, string>();
  for (const m of all) {
    const slug = slugOf(m);
    if (seen.has(slug)) throw new Error(`${m.filePath} y ${seen.get(slug)} tendrían la misma URL /programa/${slug}/`);
    seen.set(slug, m.filePath!);
  }
  const order = (m: Medida) => m.data.order ?? Infinity;
  return all
    .filter((m) => !m.data.draft)
    .sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title, 'es'));
}

/** Descripción para buscadores y redes: el resumen, recortado a 160 caracteres. */
export function descriptionOf(m: Medida): string {
  const text = m.data.summary.replace(/\s+/g, ' ').trim();
  if (text.length <= 160) return text;
  return text.slice(0, 159).replace(/\s+\S*$/, '') + '…';
}

/** Miniatura de la tarjeta (16:9) e imagen para redes (1200×630), o null si la medida no tiene. */
export async function imagesOf(m: Medida) {
  if (!m.data.image) return null;
  const src = findImage(m.data.image);
  const thumb = (format: 'webp' | 'jpg') => getImage({ src, width: 810, height: 456, fit: 'cover', format });
  const [webp, jpg, og] = await Promise.all([
    thumb('webp'),
    thumb('jpg'),
    getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg' }),
  ]);
  return {
    thumb: { webp: webp.src, jpg: jpg.src, width: 810, height: 456 },
    og: { src: og.src, width: 1200, height: 630 },
  };
}

/** Respuesta de una pregunta en párrafos: se separan con una línea en blanco. */
export const paragraphsOf = (text: string) =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
