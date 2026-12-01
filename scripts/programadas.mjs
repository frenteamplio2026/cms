// Publicación de noticias programadas (ver README). Sin dependencias, para no hacer `npm ci` en cada comprobación.
//
//   node scripts/programadas.mjs desplegado   tras el build: activa o desactiva las comprobaciones
//   node scripts/programadas.mjs comprobar    desde las comprobaciones: despliega si alguna ha llegado a su hora
//
// Necesita GH_TOKEN y GH_REPO (owner/repo) para la API de GitHub.

import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

const DIR = 'src/content/noticias';
const BRANCH = 'main';
// Mismas horas que el cron de .github/workflows/programadas-lejos.yml (UTC).
const LEJOS = { minute: 17, hoursUtc: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22] };
const MARGIN = 15 * 60_000;

/** Fecha de las noticias que no son borrador, leída del front matter que escribe Decap. */
function publishable() {
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .flatMap((f) => {
      const front = readFileSync(`${DIR}/${f}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const field = (name) => front.match(new RegExp(`^${name}:\\s*(.*?)\\s*$`, 'm'))?.[1].replace(/^['"]|['"]$/g, '');
      const date = new Date(field('date'));
      return field('draft') === 'true' || isNaN(date) ? [] : [{ file: f, date }];
    });
}

/** Próxima ejecución de programadas-lejos después de `now`. */
function nextLejos(now) {
  for (let day = 0; day <= 1; day++) {
    for (const hour of LEJOS.hoursUtc) {
      const t = new Date(now);
      t.setUTCDate(t.getUTCDate() + day);
      t.setUTCHours(hour, LEJOS.minute, 0, 0);
      if (t > now) return t;
    }
  }
}

/** ninguna, lejos o cerca: qué comprobaciones hacen falta para lo programado después de `now`. */
function state(now) {
  const next = publishable()
    .map((n) => n.date)
    .filter((d) => d > now)
    .sort((a, b) => a - b)[0];
  if (!next) return { state: 'ninguna' };
  return { state: next - nextLejos(now) < MARGIN ? 'cerca' : 'lejos', next };
}

const api = (...args) => execFileSync('gh', ['api', ...args], { encoding: 'utf8' });
const repo = () => `repos/${process.env.GH_REPO}/actions/workflows`;
// GitHub da error al desactivar un workflow que ya está desactivado: solo se cambia si hace falta.
function toggle(workflow, on) {
  const active = JSON.parse(api(`${repo()}/${workflow}`)).state === 'active';
  if (active !== on) api('-X', 'PUT', `${repo()}/${workflow}/${on ? 'enable' : 'disable'}`);
}

function apply({ state, next }) {
  toggle('programadas-lejos.yml', state !== 'ninguna');
  toggle('programadas-cerca.yml', state === 'cerca');
  console.log(next ? `Próxima programada: ${next.toISOString()} → ${state}` : 'Nada programado');
}

function deployRuns(query) {
  return JSON.parse(api(`${repo()}/deploy.yml/runs?branch=${BRANCH}&per_page=5${query}`)).workflow_runs;
}

const command = process.argv[2];

if (command === 'desplegado') {
  const until = Number(process.env.PUBLICAR_HASTA);
  apply(state(until ? new Date(until * 1000) : new Date()));
} else if (command === 'comprobar') {
  const now = new Date();
  const lastDeploy = new Date(deployRuns('&status=success')[0]?.created_at ?? 0);
  const due = publishable().filter((n) => n.date > lastDeploy && n.date <= now);
  if (!due.length) {
    apply(state(now));
  } else if (deployRuns('').some((run) => run.status !== 'completed')) {
    console.log(`Ha llegado la hora de ${due.map((n) => n.file).join(', ')}, pero ya hay un despliegue en marcha`);
  } else {
    api('-X', 'POST', `${repo()}/deploy.yml/dispatches`, '-f', `ref=${BRANCH}`);
    console.log(`Desplegando: ${due.map((n) => n.file).join(', ')}`);
  }
} else {
  console.error('Uso: node scripts/programadas.mjs desplegado|comprobar');
  process.exit(1);
}
