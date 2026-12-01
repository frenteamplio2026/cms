// Datos de la coalición y del sitio para el JSON-LD de todas las páginas indexables, que los pintan
// con src/components/JsonLd.astro. Tras el build, scripts/comprobar-jsonld.mjs comprueba que no
// falten en ninguna.
export const SITE = 'https://frenteamplio.info/';
export const ORGANIZATION_ID = `${SITE}#organization`;
export const WEBSITE_ID = `${SITE}#website`;

/** Un mismo texto en cada idioma de la web, como valores JSON-LD con su idioma. */
const inLanguages = (texts: Record<string, string>) =>
  Object.entries(texts).map(([lang, value]) => ({ '@value': value, '@language': lang }));

export const ORGANIZATION = {
  '@type': 'PoliticalParty',
  '@id': ORGANIZATION_ID,
  name: 'Frente Amplio',
  alternateName: ['Front Ampli', 'Fronte Ampla', 'Fronte Zabala'],
  disambiguatingDescription: inLanguages({
    es: 'Coalición electoral en España',
    ca: 'Coalició electoral a Espanya',
    gl: 'Coalición electoral en España',
    eu: 'Hauteskunde-koalizioa Espainian',
  }),
  description: inLanguages({
    es: 'Coalición electoral que se presenta a las elecciones generales del 29 de noviembre de 2026 (29N) en España.',
    ca: 'Coalició electoral que es presenta a les eleccions generals del 29 de novembre de 2026 (29N) a Espanya.',
    gl: 'Coalición electoral que se presenta ás eleccións xerais do 29 de novembro de 2026 (29N) en España.',
    eu: 'Espainiako 2026ko azaroaren 29ko (29N) hauteskunde orokorretara aurkezten den hauteskunde-koalizioa.',
  }),
  // El lema, como en el h1 de cada portada.
  slogan: inLanguages({
    es: 'Un voto como una casa',
    ca: 'Un vot com una casa',
    gl: 'Un voto coma unha casa',
    eu: 'Etxe bat bezalako boto bat',
  }),
  url: SITE,
  logo: `${SITE}favicon/web-app-manifest-512x512.png`,
  address: { '@type': 'PostalAddress', addressCountry: 'ES' },
  areaServed: { '@type': 'Country', name: 'España' },
  sameAs: [
    'https://www.facebook.com/people/Frente-Amplio/61595389439288/',
    'https://www.instagram.com/elfrenteamplio/',
    'https://www.tiktok.com/@elfrenteamplio',
    'https://x.com/Frente_Amplio_',
    'https://bsky.app/profile/frenteamplio.info',
    'https://www.youtube.com/@FrenteAmplioYa',
    'https://whatsapp.com/channel/0029Vb9LywUFcow8dwKxpd25',
    'https://t.me/elfrenteamplio',
    'https://es.wikipedia.org/wiki/Frente_Amplio_(Espa%C3%B1a)',
    'https://ca.wikipedia.org/wiki/Front_Ampli_(Espanya)',
    'https://gl.wikipedia.org/wiki/Frente_Amplio_(Espa%C3%B1a)',
    'https://en.wikipedia.org/wiki/Broad_Front_(Spain)',
    'https://www.wikidata.org/wiki/Q138573554',
  ],
  member: [
    { '@type': 'PoliticalParty', name: 'Movimiento Sumar', url: 'https://movimientosumar.es/', sameAs: 'https://www.wikidata.org/wiki/Q119458764' },
    { '@type': 'PoliticalParty', name: 'Izquierda Unida', url: 'https://izquierdaunida.org/', sameAs: 'https://www.wikidata.org/wiki/Q623740' },
    { '@type': 'PoliticalParty', name: 'Catalunya en Comú', url: 'https://comuns.cat/', sameAs: 'https://www.wikidata.org/wiki/Q28043093' },
    { '@type': 'PoliticalParty', name: 'Más Madrid', url: 'https://masmadrid.org/', sameAs: 'https://www.wikidata.org/wiki/Q59986766' },
    { '@type': 'PoliticalParty', name: 'Chunta Aragonesista', url: 'https://www.chunta.org/', sameAs: 'https://www.wikidata.org/wiki/Q1089640' },
    { '@type': 'PoliticalParty', name: 'Izquierda Asturiana', sameAs: 'https://www.wikidata.org/wiki/Q3307624' },
    { '@type': 'PoliticalParty', name: 'Recortes Cero', url: 'https://recortescero.es/', sameAs: 'https://www.wikidata.org/wiki/Q30596000' },
    { '@type': 'PoliticalParty', name: 'Batzarre', url: 'https://batzarre.org/', sameAs: 'https://www.wikidata.org/wiki/Q385005' },
    { '@type': 'PoliticalParty', name: 'Verdes Equo', url: 'https://verdesequo.es/', sameAs: 'https://www.wikidata.org/wiki/Q3320917' },
    { '@type': 'PoliticalParty', name: 'Iniciativa del Pueblo Andaluz', url: 'https://iniciativadelpuebloandaluz.org/', sameAs: 'https://www.wikidata.org/wiki/Q63761258' },
    { '@type': 'PoliticalParty', name: 'Somos Asturies', sameAs: 'https://www.wikidata.org/wiki/Q141750765' },
    { '@type': 'PoliticalParty', name: 'Alternativa Republicana', url: 'https://alternativarepublicana.es/', sameAs: 'https://www.wikidata.org/wiki/Q48967320' },
  ],
  potentialAction: { '@type': 'DonateAction', target: 'https://cause.lundadonate.org/frenteamplio/colaboraultimosdias' },
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE,
  name: 'Frente Amplio',
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: ['es', 'ca', 'gl', 'eu'],
};

/** Página dentro del sitio (en castellano si no se dice otro idioma), sobre la coalición, con sus migas (ver breadcrumbs). */
export function webPage(path: string, fields: Record<string, unknown>, lang = 'es') {
  const url = new URL(path, SITE).href;
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...fields,
  };
}

/** Portada de un idioma: sin migas, con la imagen para redes como imagen principal. */
export function homePage(path: string, lang: string, name: string, description: string) {
  const url = new URL(path, SITE).href;
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    primaryImageOfPage: `${SITE}img/${{ es: 'og', ca: 'og-ca', gl: 'og-gl', eu: 'og-eu' }[lang] ?? 'og'}.jpg`,
  };
}

/** JSON para un <script type="application/ld+json">, sin que un "<" pueda cerrar la etiqueta. */
export const jsonLd = (data: unknown) => JSON.stringify(data, null, 2).replace(/</g, '\\u003c');

/** Migas de pan: [nombre, ruta] desde la portada hasta la página. */
export function breadcrumbs(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${new URL(items[items.length - 1][1], SITE).href}#breadcrumb`,
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(path, SITE).href,
    })),
  };
}
