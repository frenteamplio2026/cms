import { execFileSync } from 'node:child_process';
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

/** De qué trata cada categoría, para la descripción de su página («Las medidas … sobre vivienda»). */
const ABOUT: Record<Category, string> = {
  vivienda: 'vivienda',
  'cambio-climatico': 'cambio climático',
  sanidad: 'sanidad',
  impuestos: 'impuestos',
  trabajo: 'trabajo',
  exterior: 'política exterior',
};

/** Ruta de la página con todas las medidas, cuando /programa/ muestra las principales. */
export const ALL = 'todas';

/**
 * URLs de /programa/ que no puede usar una medida: las categorías y «todas».
 * /admin añade «-1» a la URL de una medida nueva que coincida (public/admin/index.html).
 */
export const RESERVED = new Set<string>([...Object.keys(CATEGORIES), ALL]);

const findImage = imageFinder(
  import.meta.glob<ImageMetadata>('/src/assets/medidas/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' }),
  'src/assets/medidas/',
);

export const slugOf = (m: Medida) => slugOfFile(m.filePath!);
export const urlOf = (m: Medida) => `/programa/${slugOf(m)}/`;
export const altOf = (m: Medida) => m.data.image_alt?.trim() || m.data.summary;
export const categoryUrl = (c: Category) => `/programa/${c}/`;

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
    if (RESERVED.has(slug)) throw new Error(`${m.filePath} tendría la URL /programa/${slug}/, que es la de un listado`);
    seen.set(slug, m.filePath!);
  }
  const order = (m: Medida) => m.data.order ?? Infinity;
  return all
    .filter((m) => !m.data.draft)
    .sort((a, b) => order(a) - order(b) || a.data.title.localeCompare(b.data.title, 'es'));
}

/**
 * Última modificación: la fecha del último commit que toca el fichero (los guardados desde /admin
 * y cualquier otro cambio del contenido). Sin commits, como en local antes de commitear, no hay fecha.
 */
export function modifiedOf(m: Medida): Date | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', m.filePath!], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
}

/** La más reciente de las fechas de modificación, para el listado. */
export function latestOf(medidas: Medida[]): Date | undefined {
  const dates = medidas.map(modifiedOf).filter((d): d is Date => !!d);
  return dates.length ? new Date(Math.max(...dates.map((d) => d.valueOf()))) : undefined;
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

export const TITLE = 'Un programa de andar por casa';
// Entradilla de relleno, como en el diseño, hasta tener el texto definitivo.
const INTRO = 'loren ipsum';

/** Un listado de medidas: las principales, todas o una categoría. Cada uno tiene su página. */
export interface Listing {
  key: 'principales' | typeof ALL | Category;
  /** Texto de su etiqueta en la barra. */
  label: string;
  path: string;
  /** Título de la página (<title>) y nombre en las migas. */
  name: string;
  heading: string;
  intro: string;
  description: string;
  medidas: Medida[];
}

/**
 * Los listados, en el orden de la barra. /programa/ muestra las principales y «Todas» va a
 * /programa/todas/; si no hay principales, /programa/ muestra todas. Una categoría sin medidas
 * no tiene página.
 */
export async function getListings(): Promise<Listing[]> {
  const medidas = await getMedidas();
  const principales = medidas.filter((m) => m.data.principal);
  const all = {
    key: ALL,
    label: 'Todas',
    name: 'Todas las medidas',
    heading: 'Todas las medidas',
    intro: TITLE,
    description: 'Todas las medidas del programa del Frente Amplio para las elecciones generales del 29N.',
    medidas,
  } as const;
  const listings: Listing[] = principales.length
    ? [
        {
          key: 'principales',
          label: 'Principales medidas',
          path: '/programa/',
          name: 'Programa',
          heading: TITLE,
          intro: INTRO,
          description: 'Las principales medidas del programa del Frente Amplio para las elecciones generales del 29N.',
          medidas: principales,
        },
        { ...all, path: `/programa/${ALL}/` },
      ]
    : [{ ...all, path: '/programa/', name: 'Programa', heading: TITLE, intro: INTRO }];
  for (const c of Object.keys(CATEGORIES) as Category[]) {
    const inCategory = medidas.filter((m) => m.data.category === c);
    if (!inCategory.length) continue;
    listings.push({
      key: c,
      label: CATEGORIES[c],
      path: categoryUrl(c),
      name: CATEGORIES[c],
      heading: CATEGORIES[c],
      intro: TITLE,
      description: `Las medidas del programa del Frente Amplio sobre ${ABOUT[c]}.`,
      medidas: inCategory,
    });
  }
  return listings;
}
