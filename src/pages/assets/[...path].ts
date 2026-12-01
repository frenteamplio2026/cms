import type { APIRoute, GetStaticPaths } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src/assets');

const types: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

const typeOf = (file: string) => types[path.extname(file).toLowerCase()];

// Sirve las imágenes de src/assets/** en /assets/** con URL estable.
export const getStaticPaths: GetStaticPaths = async () => {
  const entries = await readdir(root, { recursive: true });
  return entries
    .filter((f) => typeOf(f))
    .map((f) => ({ params: { path: f.split(path.sep).join('/') }, props: { file: f } }));
};

// props.file conserva el nombre real en disco (la normalización Unicode de params puede diferir).
export const GET: APIRoute = async ({ props }) => {
  const file = props.file as string;
  const body = await readFile(path.join(root, file));
  return new Response(body, { headers: { 'Content-Type': typeOf(file) } });
};
