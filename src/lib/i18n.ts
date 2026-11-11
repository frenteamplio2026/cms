// Idiomas de la web. El castellano va en la raíz y los demás, bajo su prefijo.
export const LANGS = ['es', 'ca', 'gl', 'eu'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

const PREFIX: Record<Lang, string> = { es: '', ca: '/cat', gl: '/gal', eu: '/eu' };

/** Ruta en un idioma: localePath('ca', '/programa/') → '/cat/programa/'. */
export const localePath = (lang: Lang, path: string) => `${PREFIX[lang]}${path}`;

export const homePath = (lang: Lang) => localePath(lang, '/');

export const aboutPath = (lang: Lang) => localePath(lang, '/quienes-somos/');

export const participatePath = (lang: Lang) => localePath(lang, '/participa/');

const POSTAL_VOTE_SLUG: Record<Lang, string> = { es: 'voto-por-correo', ca: 'vot-per-correu', gl: 'voto-por-correo', eu: 'posta-bidezko-botoa' };
export const postalVotePath = (lang: Lang) => localePath(lang, `/${POSTAL_VOTE_SLUG[lang]}/`);

/** Página de donaciones (externa, la misma en todos los idiomas). */
export const DONATE_URL = 'https://cause.lundadonate.org/frenteamplio/donar';

export const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', ca: 'ca_ES', gl: 'gl_ES', eu: 'eu_ES' };

/** Primer paso de las migas de pan. */
export const HOME_NAME: Record<Lang, string> = { es: 'Inicio', ca: 'Inici', gl: 'Inicio', eu: 'Hasiera' };
