import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mismos campos que public/admin/config.yml. Lo obligatorio se exige en el formulario;
// aquí, además, los valores por defecto para noticias anteriores a algún campo.
const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string().max(160),
    // Para la pestaña y Google; si falta o está vacío, se usa title.
    seo_title: z.string().max(70).optional().transform((v) => v?.trim() || undefined),
    summary: z.string(),
    category: z.enum(['press-release', 'statement']).optional(),
    byline: z.string().default('Prensa Frente Amplio'),
    date: z.coerce.date(),
    // Ruta que escribe Decap; el fichero está en src/assets/noticias/ (ver src/lib/news.ts).
    image: z.string().optional(), // obligatoria en /admin; opcional aquí, y sin ella se usa og.jpg en redes
    image_alt: z.string().optional(),
    image_caption: z.string().optional(), // obligatorio en /admin; opcional aquí por las noticias anteriores
    featured: z.boolean().default(false),
    hide_image: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Medidas del programa, una carpeta por idioma (es, ca, gl, eu) con el mismo nombre de fichero.
// Mismos campos que la colección «medidas» de public/admin/config.yml. Título y resumen son opcionales
// porque /admin guarda las traducciones vacías solo con los campos comunes (ver src/lib/programa.ts).
// Las claves de category están en src/lib/programa.ts (CATEGORY_KEYS).
const medidas = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/medidas' }),
  // Decap escribe null en los campos vacíos de las traducciones: aquí cuentan como no puestos.
  schema: z.object({
    url: z.string().nullish(),
    title: z.string().max(160).nullish(),
    summary: z.string().nullish(),
    description: z.string().nullish(), // para buscadores y redes; si falta, se usa el resumen
    key_data: z.string().nullish(),
    category: z.enum([
      'vivienda', 'cambio-climatico', 'sanidad', 'impuestos', 'trabajo', 'exterior',
      'derechos-sociales', 'emprendimiento-industria', 'agricultura', 'despoblacion',
      'empleo-publico', 'territorios', 'municipalismo', 'economia', 'democracia-digital',
      'igualdad', 'migraciones', 'democracia',
    ]),
    principal: z.boolean().nullish().transform((v) => v ?? false),
    portada: z.boolean().nullish().transform((v) => v ?? false),
    order: z.number().nullish(),
    image: z.string().nullish(),
    image_alt: z.string().nullish(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).nullish().transform((v) => v ?? []),
    draft: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

export const collections = { noticias, medidas };
