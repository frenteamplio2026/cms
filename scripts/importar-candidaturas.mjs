// Convierte el documento de candidaturas (Markdown exportado del .docx) en src/data/candidaturas.json.
// Se ejecuta una vez: node scripts/importar-candidaturas.mjs "ruta/al/Candidaturas_….docx.md"
// Ver docs/plan-candidaturas.md.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const source = process.argv[2];
if (!source) {
  console.error('Uso: node scripts/importar-candidaturas.mjs <documento.md>');
  process.exit(1);
}
const output = new URL('../src/data/candidaturas.json', import.meta.url);

// Circunscripciones con su comunidad. Las que no están en el documento salen vacías.
// Sin Teruel, Ceuta ni Melilla: el Frente Amplio no se presenta allí.
const REGIONS = {
  andalucia: ['Almería', 'Cádiz', 'Córdoba', 'Granada', 'Huelva', 'Jaén', 'Málaga', 'Sevilla'],
  aragon: ['Huesca', 'Zaragoza'],
  asturias: ['Asturias'],
  baleares: ['Illes Balears'],
  canarias: ['Las Palmas', 'Santa Cruz de Tenerife'],
  cantabria: ['Cantabria'],
  'castilla-la-mancha': ['Albacete', 'Ciudad Real', 'Cuenca', 'Guadalajara', 'Toledo'],
  'castilla-y-leon': ['Ávila', 'Burgos', 'León', 'Palencia', 'Salamanca', 'Segovia', 'Soria', 'Valladolid', 'Zamora'],
  cataluna: ['Barcelona', 'Girona', 'Lleida', 'Tarragona'],
  'comunitat-valenciana': ['Alicante', 'Castellón', 'Valencia'],
  extremadura: ['Badajoz', 'Cáceres'],
  galicia: ['A Coruña', 'Lugo', 'Ourense', 'Pontevedra'],
  madrid: ['Madrid'],
  murcia: ['Murcia'],
  navarra: ['Navarra'],
  'pais-vasco': ['Álava', 'Bizkaia', 'Gipuzkoa'],
  'la-rioja': ['La Rioja'],
};
const regionOf = new Map(Object.entries(REGIONS).flatMap(([region, provinces]) => provinces.map((p) => [p, region])));

// Nombre de la candidatura tal como se ve en la web, a partir de cómo viene en el documento.
const CANDIDACY_NAMES = {
  'frente amplio': 'Frente Amplio',
  'frente amplio andaluz': 'Frente Amplio Andaluz',
  'frente ampliu por asturies': 'Frente Ampliu por Asturies',
  'comuns-front ampli': 'Comuns-Front Ampli',
  'comuns-front ampli per la democràcia': 'Comuns-Front Ampli per la democràcia',
  'frente amplio-fronte ampla': 'Frente Amplio-Fronte Ampla',
  'frente amplio-fronte zabala': 'Frente Amplio-Fronte Zabala',
  'chunta aragonesista-frente amplio aragón': 'Chunta Aragonesista-Frente Amplio Aragón',
  'aramés-front ampli': 'ARAMÉS-Front Ampli',
};

// Anotaciones entre paréntesis que repiten la candidatura en vez de dar el partido: se quitan.
const NOT_A_PARTY = new Set(['FA', 'FRENTE AMPLIO', 'COMUNS-FRONT AMPLI', 'Frente Amplio Andaluz', 'ARAMÉS-EU-MS']);
// Paréntesis que forman parte del nombre (nombre por el que se conoce a la persona).
const PART_OF_NAME = new Set(['Xosé Lois']);

const slugify = (text) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const clean = (text) => text.replace(/\\-/g, '-').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();

function parseCandidacy(text) {
  const match = clean(text).match(/^(.*?) \(([^)]*)\)$/);
  if (!match) throw new Error(`Candidatura sin siglas: «${text}»`);
  const name = CANDIDACY_NAMES[match[1].toLowerCase()];
  if (!name) throw new Error(`Candidatura desconocida: «${match[1]}»`);
  return { name, acronym: match[2].toUpperCase() };
}

function parsePerson(text) {
  const substitutes = text.match(/^(.*?) \(suplentes: (.*)\)$/);
  if (substitutes) {
    return { ...parsePerson(substitutes[1]), substitutes: substitutes[2].split(',').map((s) => s.trim()) };
  }
  const match = text.match(/^(.*?) \(([^)]*)\)$/);
  if (!match || PART_OF_NAME.has(match[2])) return { name: text };
  if (NOT_A_PARTY.has(match[2])) return { name: match[1] };
  return { name: match[1], party: match[2] };
}

const lines = (await readFile(source, 'utf8')).split(/\r?\n/).map((line) => line.trim());
const found = new Map();
let province = null;
let list = null;
let numbered = 0;

for (const line of lines) {
  if (!line) continue;
  let m;
  if ((m = line.match(/^# \*\*(.+?)\*\*$/))) {
    const name = m[1].trim();
    if (name === 'Candidaturas del Frente Amplio') continue;
    if (!regionOf.has(name)) throw new Error(`Provincia desconocida: «${name}»`);
    province = { name, congress: [], substitutes: [], senate: [] };
    found.set(name, province);
    list = null;
  } else if ((m = line.match(/^Congreso: (.+)$/))) {
    Object.assign(province, parseCandidacy(m[1]));
    list = province.congress;
  } else if (line === 'Suplentes:') {
    list = province.substitutes;
  } else if ((m = line.match(/^Senado: (.+)$/))) {
    province.senateCandidacy = parseCandidacy(m[1]);
    list = province.senate;
  } else if (line === 'No proclamada.') {
    if (list !== province.senate) throw new Error(`«No proclamada» fuera del Senado en ${province.name}`);
    delete province.senateCandidacy;
    list = null;
  } else if ((m = line.match(/^(\d+)\\\. (.+)$/))) {
    if (!list) throw new Error(`Persona fuera de una lista en ${province.name}: «${line}»`);
    if (Number(m[1]) !== list.length + 1) throw new Error(`Numeración saltada en ${province.name}: «${line}»`);
    list.push(parsePerson(m[2].trim()));
    numbered++;
  } else {
    throw new Error(`Línea no reconocida: «${line}»`);
  }
}

const provinces = Object.entries(REGIONS).flatMap(([region, names]) =>
  names.map((name) => {
    const p = found.get(name);
    const base = { slug: slugify(name), province: name, region };
    if (!p) return { ...base, name: '', acronym: '', congress: [], substitutes: [], senate: [] };
    const senate = p.senateCandidacy && p.senate.length ? { senate: p.senate, senateName: p.senateCandidacy.name, senateAcronym: p.senateCandidacy.acronym } : { senate: [] };
    return { ...base, name: p.name, acronym: p.acronym, congress: p.congress, substitutes: p.substitutes, ...senate };
  }),
);

// Comprobación: las personas del JSON son las mismas que las líneas numeradas del documento.
const total = provinces.reduce((sum, p) => sum + p.congress.length + p.substitutes.length + p.senate.length, 0);
if (total !== numbered) throw new Error(`Se han leído ${numbered} personas y el JSON tiene ${total}`);
const missing = provinces.filter((p) => !p.name).map((p) => p.province);

await mkdir(new URL('.', output), { recursive: true });
await writeFile(output, `${JSON.stringify(provinces, null, 2)}\n`);
console.log(`${found.size} provincias con lista, ${missing.length} vacías (${missing.join(', ')}), ${total} personas.`);
