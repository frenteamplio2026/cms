import { execFileSync } from 'node:child_process';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { DEFAULT_LANG, LANGS, isLang, localePath, type Lang } from './i18n';
import { imageFinder, slugify, slugOfFile } from './slug';

type Entry = CollectionEntry<'medidas'>;

/**
 * Una medida en un idioma. Las traducciones de una medida comparten fichero en
 * src/content/medidas/<idioma>/ y se unen por su nombre (`key`).
 */
export interface Medida {
  entry: Entry;
  lang: Lang;
  /** Nombre del fichero, el mismo en todos los idiomas. */
  key: string;
  /** Última parte de la URL en este idioma. */
  slug: string;
  title: string;
  summary: string;
  data: Entry['data'];
}

/* ---------- Categorías y textos de la interfaz ---------- */

/** Categorías, en el orden de la barra. La clave es lo que guarda /admin; las mismas que allí. */
export const CATEGORY_KEYS = ['vivienda', 'cambio-climatico', 'sanidad', 'impuestos', 'trabajo', 'exterior'] as const;
export type Category = (typeof CATEGORY_KEYS)[number];

// Nombre en la etiqueta, URL y de qué trata (para la descripción de la página). Revisar con traducción.
const CATEGORIES: Record<Category, Record<Lang, { name: string; slug: string; about: string }>> = {
  vivienda: {
    es: { name: 'Vivienda', slug: 'vivienda', about: 'vivienda' },
    ca: { name: 'Habitatge', slug: 'habitatge', about: 'habitatge' },
    gl: { name: 'Vivenda', slug: 'vivenda', about: 'vivenda' },
    eu: { name: 'Etxebizitza', slug: 'etxebizitza', about: 'etxebizitza' },
  },
  'cambio-climatico': {
    es: { name: 'Cambio climático', slug: 'cambio-climatico', about: 'cambio climático' },
    ca: { name: 'Canvi climàtic', slug: 'canvi-climatic', about: 'canvi climàtic' },
    gl: { name: 'Cambio climático', slug: 'cambio-climatico', about: 'cambio climático' },
    eu: { name: 'Klima-aldaketa', slug: 'klima-aldaketa', about: 'klima-aldaketa' },
  },
  sanidad: {
    es: { name: 'Sanidad', slug: 'sanidad', about: 'sanidad' },
    ca: { name: 'Sanitat', slug: 'sanitat', about: 'sanitat' },
    gl: { name: 'Sanidade', slug: 'sanidade', about: 'sanidade' },
    eu: { name: 'Osasuna', slug: 'osasuna', about: 'osasuna' },
  },
  impuestos: {
    es: { name: 'Impuestos', slug: 'impuestos', about: 'impuestos' },
    ca: { name: 'Impostos', slug: 'impostos', about: 'impostos' },
    gl: { name: 'Impostos', slug: 'impostos', about: 'impostos' },
    eu: { name: 'Zergak', slug: 'zergak', about: 'zergak' },
  },
  trabajo: {
    es: { name: 'Trabajo', slug: 'trabajo', about: 'trabajo' },
    ca: { name: 'Treball', slug: 'treball', about: 'treball' },
    gl: { name: 'Traballo', slug: 'traballo', about: 'traballo' },
    eu: { name: 'Lana', slug: 'lana', about: 'lana' },
  },
  exterior: {
    es: { name: 'Exterior', slug: 'exterior', about: 'política exterior' },
    ca: { name: 'Exterior', slug: 'exterior', about: 'política exterior' },
    gl: { name: 'Exterior', slug: 'exterior', about: 'política exterior' },
    eu: { name: 'Kanpo-politika', slug: 'kanpo-politika', about: 'kanpo-politika' },
  },
};

export const categoryName = (c: Category, lang: Lang) => CATEGORIES[c][lang].name;
export const categoryUrl = (c: Category, lang: Lang) => programUrl(lang, CATEGORIES[c][lang].slug);

// Textos de la interfaz. Los de catalán, gallego y euskera son un borrador: revisar con traducción.
// PDF del programa en cada idioma, como ruta de public/ (p. ej. '/programa/programa-frente-amplio.pdf').
// Un idioma sin PDF usa el de castellano; sin ninguno, el módulo de descarga sale como «Próximamente».
// De momento ocultos: la barra de filtros del listado («Todas», «Principales medidas» y las categorías),
// la etiqueta de categoría de cada medida y el hueco para la imagen en la cabecera de las medidas.
// Las páginas de categoría y de principales siguen existiendo.
// Para volver a mostrarlos, poner a true.
export const SHOW_CATEGORIES = false;
export const SHOW_MEASURE_IMAGE = false;

/** Imagen para redes de los listados y de las medidas sin imagen propia (1200×630), en cada idioma. */
export const PROGRAM_OG_IMAGE: Record<Lang, string> = {
  es: '/img/og-programa.jpg',
  ca: '/img/og-programa-ca.jpg',
  gl: '/img/og-programa-gl.jpg',
  eu: '/img/og-programa-eu.jpg',
};

export const PROGRAM_PDF: Partial<Record<Lang, string>> = {
  es: '/pdf/ProgramaFrenteAmplio.pdf',
  ca: '/pdf/ProgramaFrenteAmplio.pdf',
  gl: '/pdf/ProgramaFrenteAmplio.pdf',
  eu: '/pdf/ProgramaFrenteAmplio.pdf',
};

export const TEXT = {
  es: {
    program: 'Programa',
    title: 'Un programa como una casa',
    intro: 'Un programa para recuperar el derecho al futuro',
    principales: 'Principales medidas',
    principalesSlug: 'principales',
    all: 'Todas',
    allSlug: 'todas',
    allName: 'Todas las medidas',
    principalesDescription: 'Las principales medidas del programa del Frente Amplio para las elecciones generales del 29N.',
    allDescription: 'Todas las medidas del programa del Frente Amplio para las elecciones generales del 29N.',
    categoryDescription: (about: string) => `Las medidas del programa del Frente Amplio sobre ${about}.`,
    empty: 'Todavía no hay medidas publicadas.',
    measures: 'Medidas',
    filters: 'Medidas por tema',
    back: '← Todo el programa',
    breadcrumbs: 'Migas de pan',
    published: 'Publicado',
    updated: 'Actualizado',
    faq: 'Preguntas y respuestas',
    share: 'Compartir',
    shareOn: (network: string) => `Compartir en ${network}`,
  },
  ca: {
    program: 'Programa',
    title: 'Un programa com una casa',
    intro: 'Un programa per recuperar el dret al futur',
    principales: 'Mesures principals',
    principalesSlug: 'principals',
    all: 'Totes',
    allSlug: 'totes',
    allName: 'Totes les mesures',
    principalesDescription: 'Les principals mesures del programa del Front Ampli per a les eleccions generals del 29N.',
    allDescription: 'Totes les mesures del programa del Front Ampli per a les eleccions generals del 29N.',
    categoryDescription: (about: string) => `Les mesures del programa del Front Ampli sobre ${about}.`,
    empty: 'Encara no hi ha mesures publicades.',
    measures: 'Mesures',
    filters: 'Mesures per tema',
    back: '← Tot el programa',
    breadcrumbs: 'Molles de pa',
    published: 'Publicat',
    updated: 'Actualitzat',
    faq: 'Preguntes i respostes',
    share: 'Comparteix',
    shareOn: (network: string) => `Comparteix a ${network}`,
  },
  gl: {
    program: 'Programa',
    title: 'Un programa coma unha casa',
    intro: 'Un programa para recuperar o dereito ao futuro',
    principales: 'Medidas principais',
    principalesSlug: 'principais',
    all: 'Todas',
    allSlug: 'todas',
    allName: 'Todas as medidas',
    principalesDescription: 'As principais medidas do programa da Fronte Ampla para as eleccións xerais do 29N.',
    allDescription: 'Todas as medidas do programa da Fronte Ampla para as eleccións xerais do 29N.',
    categoryDescription: (about: string) => `As medidas do programa da Fronte Ampla sobre ${about}.`,
    empty: 'Aínda non hai medidas publicadas.',
    measures: 'Medidas',
    filters: 'Medidas por tema',
    back: '← Todo o programa',
    breadcrumbs: 'Migas de pan',
    published: 'Publicado',
    updated: 'Actualizado',
    faq: 'Preguntas e respostas',
    share: 'Compartir',
    shareOn: (network: string) => `Compartir en ${network}`,
  },
  eu: {
    program: 'Programa',
    title: 'Etxe bat bezalako programa bat',
    intro: 'Etorkizunerako eskubidea berreskuratzeko programa bat',
    principales: 'Neurri nagusiak',
    principalesSlug: 'nagusiak',
    all: 'Guztiak',
    allSlug: 'guztiak',
    allName: 'Neurri guztiak',
    principalesDescription: 'Fronte Zabalaren programaren neurri nagusiak, 29N hauteskunde orokorretarako.',
    allDescription: 'Fronte Zabalaren programaren neurri guztiak, 29N hauteskunde orokorretarako.',
    categoryDescription: (about: string) => `Fronte Zabalaren programaren neurriak: ${about}.`,
    empty: 'Oraindik ez dago neurririk argitaratuta.',
    measures: 'Neurriak',
    filters: 'Neurriak gaika',
    back: '← Programa osoa',
    breadcrumbs: 'Ogi-apurrak',
    published: 'Argitaratua',
    updated: 'Eguneratua',
    faq: 'Galderak eta erantzunak',
    share: 'Partekatu',
    shareOn: (network: string) => `Partekatu ${network} bidez`,
  },
} satisfies Record<Lang, unknown>;

/** URL del programa en un idioma, o de una de sus páginas. */
export const programUrl = (lang: Lang, slug?: string) => localePath(lang, slug ? `/programa/${slug}/` : '/programa/');

/**
 * URLs de /programa/ que no puede usar una medida en ese idioma: las categorías y «todas».
 * /admin añade «-1» a la URL de una medida nueva que coincida (public/admin/index.html).
 */
export const reservedSlugs = (lang: Lang) =>
  new Set<string>([...CATEGORY_KEYS.map((c) => CATEGORIES[c][lang].slug), TEXT[lang].allSlug, TEXT[lang].principalesSlug]);

/* ---------- Medidas ---------- */

const findImage = imageFinder(
  import.meta.glob<ImageMetadata>('/src/assets/medidas/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' }),
  'src/assets/medidas/',
);

export const urlOf = (m: Medida) => programUrl(m.lang, m.slug);
export const altOf = (m: Medida) => m.data.image_alt?.trim() || m.summary;

let cache: Promise<Medida[]> | undefined;

/**
 * Todas las medidas publicadas, en todos los idiomas. En cada idioma solo cuentan las que tienen título,
 * resumen y texto: /admin solo los exige en castellano y guarda las traducciones vacías con los campos
 * comunes. Una traducción a medias se avisa en el log y no se publica.
 * Falla si dos medidas de un idioma dan la misma URL o si una usa la de un listado.
 */
function loadAll(): Promise<Medida[]> {
  if (import.meta.env.DEV) cache = undefined;
  cache ??= (async () => {
    const out: Medida[] = [];
    const seen = new Map<string, string>();
    for (const entry of await getCollection('medidas')) {
      const path = entry.filePath!;
      const lang = path.split('/').at(-2)!;
      if (!isLang(lang)) throw new Error(`${path}: la carpeta debe ser el idioma (${LANGS.join(', ')})`);
      const { title, summary } = entry.data;
      const hasBody = !!entry.body?.trim();
      const parts = [title, summary, hasBody].filter(Boolean).length;
      if (parts === 0) continue;
      if (parts < 3) {
        console.warn(`[programa] ${path}: traducción a medias (falta el título, el resumen o el texto); no se publica.`);
        continue;
      }
      const key = slugOfFile(path);
      // En castellano, la URL es el nombre del fichero; en los demás idiomas, su campo url.
      const slug = lang === DEFAULT_LANG ? key : (entry.data.url && slugify(entry.data.url)) || key;
      const where = `${lang}/${slug}`;
      if (seen.has(where)) throw new Error(`${path} y ${seen.get(where)} tendrían la misma URL ${programUrl(lang, slug)}`);
      if (reservedSlugs(lang).has(slug)) throw new Error(`${path} tendría la URL ${programUrl(lang, slug)}, que es la de un listado`);
      seen.set(where, path);
      if (entry.data.draft) continue;
      out.push({ entry, lang, key, slug, title: title!, summary: summary!, data: entry.data });
    }
    const order = (m: Medida) => m.data.order ?? Infinity;
    return out.sort((a, b) => order(a) - order(b) || a.title.localeCompare(b.title, a.lang));
  })();
  return cache;
}

/** Medidas publicadas en un idioma, por «Orden» y, a igualdad, por título. */
export async function getMedidas(lang: Lang): Promise<Medida[]> {
  return (await loadAll()).filter((m) => m.lang === lang);
}

/** La misma medida en cada idioma en que está publicada. */
export async function translationsOf(m: Medida): Promise<Partial<Record<Lang, Medida>>> {
  const all = await loadAll();
  return Object.fromEntries(all.filter((t) => t.key === m.key).map((t) => [t.lang, t]));
}

/** Primera fecha en Git del fichero, usada como fecha de publicación. */
export function publishedOf(m: Medida): Date | undefined {
  try {
    const out = execFileSync('git', ['log', '--follow', '--diff-filter=A', '--format=%cI', '--reverse', '--', m.entry.filePath!], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const first = out.split('\n')[0];
    return first ? new Date(first) : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Última modificación: la fecha del último commit que toca el fichero (los guardados desde /admin
 * y cualquier otro cambio del contenido). Sin commits, como en local antes de commitear, no hay fecha.
 */
export function modifiedOf(m: Medida): Date | undefined {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', m.entry.filePath!], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
}

/** La más reciente de las fechas de modificación, para un listado. */
export function latestOf(medidas: Medida[]): Date | undefined {
  const dates = medidas.map(modifiedOf).filter((d): d is Date => !!d);
  return dates.length ? new Date(Math.max(...dates.map((d) => d.valueOf()))) : undefined;
}

/** Descripción para buscadores y redes: el resumen, recortado a 160 caracteres. */
export function descriptionOf(m: Medida): string {
  const text = (m.data.description || m.summary).replace(/\s+/g, ' ').trim();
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

/**
 * Anclas de las preguntas (#cuanto-recaudaria-el-impuesto): las palabras de la pregunta, hasta 60
 * caracteres, sin repetirse en la página.
 */
export function faqAnchors(items: { question: string }[]): string[] {
  const used = new Set<string>();
  return items.map(({ question }) => {
    const slug = slugify(question);
    // Si es larga, se corta por la última palabra entera.
    const base = (slug.length > 60 ? slug.slice(0, 60).replace(/-[^-]*$/, '') : slug) || 'pregunta';
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

/** Respuesta de una pregunta en párrafos: se separan con una línea en blanco. */
export const paragraphsOf = (text: string) =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Trozos de un párrafo de respuesta: texto suelto y enlaces escritos como [texto](https://…). */
export function linkParts(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** El mismo texto sin la sintaxis de los enlaces, para el JSON-LD. */
export const withoutLinks = (text: string) => text.replace(LINK, '$1');

/* ---------- Listados ---------- */

/** Un listado de medidas en un idioma: las principales, todas o una categoría. Cada uno tiene su página. */
export interface Listing {
  lang: Lang;
  key: 'principales' | 'todas' | Category;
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

const listingsCache = new Map<Lang, Promise<Listing[]>>();

/**
 * Los listados de un idioma, en el orden de la barra. /programa/ muestra «Todas».
 * Una categoría sin medidas en ese idioma no tiene página.
 */
export function getListings(lang: Lang): Promise<Listing[]> {
  if (!listingsCache.has(lang)) listingsCache.set(lang, buildListings(lang));
  return listingsCache.get(lang)!;
}

async function buildListings(lang: Lang): Promise<Listing[]> {
  const t = TEXT[lang];
  const medidas = await getMedidas(lang);
  const principales = medidas.filter((m) => m.data.principal);
  const all = {
    lang,
    key: 'todas',
    label: t.all,
    name: t.allName,
    heading: t.allName,
    intro: t.title,
    description: t.allDescription,
    medidas,
  } as const;
  const listings: Listing[] = [{ ...all, path: programUrl(lang, t.allSlug), heading: t.title, intro: t.intro }];
  if (principales.length) listings.push({
    lang,
    key: 'principales',
    label: t.principales,
    path: programUrl(lang, t.principalesSlug),
    name: t.principales,
    heading: t.principales,
    intro: t.title,
    description: t.principalesDescription,
    medidas: principales,
  });
  for (const c of CATEGORY_KEYS) {
    const inCategory = medidas.filter((m) => m.data.category === c);
    if (!inCategory.length) continue;
    const { name, about } = CATEGORIES[c][lang];
    listings.push({
      lang,
      key: c,
      label: name,
      path: categoryUrl(c, lang),
      name,
      heading: name,
      intro: t.title,
      description: t.categoryDescription(about),
      medidas: inCategory,
    });
  }
  return listings;
}

/** El mismo listado en cada idioma en que existe. */
export async function translationsOfListing(l: Listing): Promise<Partial<Record<Lang, Listing>>> {
  const pairs = await Promise.all(LANGS.map(async (lang) => [lang, (await getListings(lang)).find((o) => o.key === l.key)] as const));
  return Object.fromEntries(pairs.filter(([, o]) => o));
}

/** Rutas de /programa/<x>/ en un idioma, para getStaticPaths: listados (salvo el primero) y medidas. */
export async function programPaths(lang: Lang) {
  const listings = await getListings(lang);
  return [
    ...listings
      .filter((l) => l.path !== programUrl(lang))
      .map((listing) => ({ params: { slug: listing.path.split('/').at(-2)! }, props: { listing, listings } })),
    ...(await getMedidas(lang)).map((medida) => ({ params: { slug: medida.slug }, props: { medida } })),
  ];
}
