// Candidaturas por provincia para la sección «En tu provincia» de Quiénes somos.
// Los datos salen de src/data/candidaturas.json (scripts/importar-candidaturas.mjs). Ver docs/plan-candidaturas.md.
import data from '../data/candidaturas.json';
import type { Lang } from './i18n';

export interface Person {
  name: string;
  party?: string;
  substitutes?: string[];
  /** Ruta de la foto, por ejemplo /img/candidaturas/ada-colau.jpg. Con foto o redes, la persona sale destacada. */
  photo?: string;
  /** URL completa del perfil. */
  instagram?: string;
  x?: string;
}

export interface Province {
  slug: string;
  province: string;
  region: string;
  name: string;
  acronym: string;
  congress: Person[];
  substitutes: Person[];
  senate: Person[];
  senateName?: string;
  senateAcronym?: string;
}

// Rótulo de cada comunidad en la franja («En Andalucía»), en el orden en que salen.
const REGIONS: Record<string, Record<Lang, string>> = {
  andalucia: { es: 'En Andalucía', ca: 'A Andalusia', gl: 'En Andalucía', eu: 'Andaluzian' },
  aragon: { es: 'En Aragón', ca: 'A l’Aragó', gl: 'En Aragón', eu: 'Aragoin' },
  asturias: { es: 'En Asturias', ca: 'A Astúries', gl: 'En Asturias', eu: 'Asturiasen' },
  baleares: { es: 'En Illes Balears', ca: 'A les Illes Balears', gl: 'Nas Illas Baleares', eu: 'Balear Uharteetan' },
  canarias: { es: 'En Canarias', ca: 'A les Canàries', gl: 'En Canarias', eu: 'Kanarietan' },
  cantabria: { es: 'En Cantabria', ca: 'A Cantàbria', gl: 'En Cantabria', eu: 'Kantabrian' },
  'castilla-la-mancha': { es: 'En Castilla-La Mancha', ca: 'A Castella-la Manxa', gl: 'En Castela-A Mancha', eu: 'Gaztela-Mantxan' },
  'castilla-y-leon': { es: 'En Castilla y León', ca: 'A Castella i Lleó', gl: 'En Castela e León', eu: 'Gaztela eta Leonen' },
  cataluna: { es: 'En Cataluña', ca: 'A Catalunya', gl: 'En Cataluña', eu: 'Katalunian' },
  ceuta: { es: 'En Ceuta', ca: 'A Ceuta', gl: 'En Ceuta', eu: 'Ceutan' },
  'comunitat-valenciana': { es: 'En la Comunitat Valenciana', ca: 'Al País Valencià', gl: 'Na Comunidade Valenciana', eu: 'Valentziako Erkidegoan' },
  extremadura: { es: 'En Extremadura', ca: 'A Extremadura', gl: 'En Estremadura', eu: 'Extremaduran' },
  galicia: { es: 'En Galicia', ca: 'A Galícia', gl: 'En Galicia', eu: 'Galizian' },
  madrid: { es: 'En Madrid', ca: 'A Madrid', gl: 'En Madrid', eu: 'Madrilen' },
  melilla: { es: 'En Melilla', ca: 'A Melilla', gl: 'En Melilla', eu: 'Melillan' },
  murcia: { es: 'En Murcia', ca: 'A Múrcia', gl: 'En Murcia', eu: 'Murtzian' },
  navarra: { es: 'En Navarra', ca: 'A Navarra', gl: 'En Navarra', eu: 'Nafarroan' },
  'pais-vasco': { es: 'En Euskadi', ca: 'Al País Basc', gl: 'En Euskadi', eu: 'Euskadin' },
  'la-rioja': { es: 'En La Rioja', ca: 'A La Rioja', gl: 'Na Rioxa', eu: 'Errioxan' },
};

export const TEXT = {
  es: {
    heading: 'En tu provincia',
    regions: 'Comunidades autónomas',
    provinces: 'Provincias',
    congress: 'Congreso',
    senate: 'Senado',
    substitutes: 'Suplentes',
    empty: 'Próximamente publicaremos la candidatura de esta provincia.',
    previous: 'Anterior',
    next: 'Siguiente',
  },
  ca: {
    heading: 'A la teva província',
    regions: 'Comunitats autònomes',
    provinces: 'Províncies',
    congress: 'Congrés',
    senate: 'Senat',
    substitutes: 'Suplents',
    empty: 'Aviat publicarem la candidatura d’aquesta província.',
    previous: 'Anterior',
    next: 'Següent',
  },
  gl: {
    heading: 'Na túa provincia',
    regions: 'Comunidades autónomas',
    provinces: 'Provincias',
    congress: 'Congreso',
    senate: 'Senado',
    substitutes: 'Suplentes',
    empty: 'Proximamente publicaremos a candidatura desta provincia.',
    previous: 'Anterior',
    next: 'Seguinte',
  },
  eu: {
    heading: 'Zure probintzian',
    regions: 'Autonomia erkidegoak',
    provinces: 'Probintziak',
    congress: 'Kongresua',
    senate: 'Senatua',
    substitutes: 'Ordezkoak',
    empty: 'Laster argitaratuko dugu probintzia honetako hautagaitza.',
    previous: 'Aurrekoa',
    next: 'Hurrengoa',
  },
} satisfies Record<Lang, Record<string, string>>;

const PROVINCES = data as Province[];

/** Comunidades en orden, cada una con sus provincias por orden alfabético. */
export const regions = (lang: Lang) =>
  Object.entries(REGIONS).map(([key, label]) => ({
    key,
    label: label[lang],
    provinces: PROVINCES.filter((p) => p.region === key).sort((a, b) => a.province.localeCompare(b.province, 'es')),
  }));
