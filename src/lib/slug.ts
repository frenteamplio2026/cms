import type { ImageMetadata } from 'astro';

/** Slug de URL a partir del nombre de un fichero: sin fecha delante, sin tildes y en minúsculas. */
export function slugify(name: string): string {
  return name
    .replace(/\.md$/, '')
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Slug a partir de la ruta del fichero de una entrada de colección. */
export const slugOfFile = (filePath: string) => slugify(filePath.split('/').pop()!);

/**
 * Busca por nombre de fichero las imágenes subidas desde /admin, que guardan una ruta.
 * `assets` es el resultado de un import.meta.glob con eager e import: 'default'.
 */
export function imageFinder(assets: Record<string, ImageMetadata>, folder: string) {
  const byName = new Map(
    Object.entries(assets).map(([path, img]) => [path.split('/').pop()!.normalize('NFC'), img]),
  );
  return (path: string): ImageMetadata => {
    const name = path.split('/').pop()!.normalize('NFC');
    const img = byName.get(name);
    if (!img) throw new Error(`No existe la imagen ${name} en ${folder}`);
    return img;
  };
}
