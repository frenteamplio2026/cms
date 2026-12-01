// Idiomas de la web. El castellano va en la raíz y los demás, bajo su prefijo.
export const LANGS = ['es', 'ca', 'gl', 'eu'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

const PREFIX: Record<Lang, string> = { es: '', ca: '/cat', gl: '/gal', eu: '/eu' };

/** Ruta en un idioma: localePath('ca', '/programa/') → '/cat/programa/'. */
export const localePath = (lang: Lang, path: string) => `${PREFIX[lang]}${path}`;

export const homePath = (lang: Lang) => localePath(lang, '/');

const ABOUT_SLUG: Record<Lang, string> = { es: 'quienes-somos', ca: 'qui-som', gl: 'quen-somos', eu: 'nor-gara' };
export const aboutPath = (lang: Lang) => localePath(lang, `/${ABOUT_SLUG[lang]}/`);

const PARTICIPATE_SLUG: Record<Lang, string> = { es: 'participa', ca: 'participa', gl: 'participa', eu: 'parte-hartu' };
export const participatePath = (lang: Lang) => localePath(lang, `/${PARTICIPATE_SLUG[lang]}/`);

const POSTAL_VOTE_SLUG: Record<Lang, string> = { es: 'voto-por-correo', ca: 'vot-per-correu', gl: 'voto-por-correo', eu: 'posta-bidezko-botoa' };
export const postalVotePath = (lang: Lang) => localePath(lang, `/${POSTAL_VOTE_SLUG[lang]}/`);

/** Guía de apoderadas en cada idioma. */
export const APODERADO_PATHS: Record<Lang, string> = {
  es: '/apoderadas/',
  ca: '/cat/apoderades/',
  gl: '/gal/apoderadas/',
  eu: '/eu/ahalordedunak/',
};

/** «Tu voto y 3 más»: el título sin espacios en cada idioma; es la dirección que va en los mensajes. */
const TRAE3_SLUG: Record<Lang, string> = { es: 'tuvotoy3mas', ca: 'elteuvoti3mes', gl: 'oteuvotoe3mais', eu: 'zurebotoaeta3gehiago' };
export const trae3Path = (lang: Lang) => localePath(lang, `/${TRAE3_SLUG[lang]}/`);

/** Página de donaciones (externa, la misma en todos los idiomas). */
export const DONATE_URL = 'https://cause.lundadonate.org/frenteamplio/colaboraultimosdias';

/** Formulario de voluntariado y apoderados (Action Network). */
export const VOLUNTEER_URL: Record<Lang, string> = {
  es: 'https://actionnetwork.org/forms/hazte-voluntarioa-del-frente-amplio/',
  ca: 'https://actionnetwork.org/forms/fes-te-voluntariaria-del-front-ampli/',
  gl: 'https://actionnetwork.org/forms/hazte-voluntarioa-del-frente-amplio/',
  eu: 'https://actionnetwork.org/forms/hazte-voluntarioa-del-frente-amplio/',
};

/** Imagen para redes de cada idioma (1200×630). */
export const OG_IMAGE: Record<Lang, string> = { es: '/img/og.jpg', ca: '/img/og-ca.jpg', gl: '/img/og-gl.jpg', eu: '/img/og-eu.jpg' };

export const OG_LOCALE: Record<Lang, string> = { es: 'es_ES', ca: 'ca_ES', gl: 'gl_ES', eu: 'eu_ES' };

/** Primer paso de las migas de pan. */
export const HOME_NAME: Record<Lang, string> = { es: 'Inicio', ca: 'Inici', gl: 'Inicio', eu: 'Hasiera' };
