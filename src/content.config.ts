import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mismos campos que public/admin/config.yml. Lo obligatorio se exige en el formulario;
// aquí, además, los valores por defecto para noticias anteriores a algún campo.
const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string().max(160),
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

// Medidas del programa. Mismos campos que la colección «medidas» de public/admin/config.yml.
// Las claves de category están en src/lib/programa.ts (CATEGORIES).
const medidas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/medidas' }),
  schema: z.object({
    title: z.string().max(160),
    summary: z.string(),
    category: z.enum(['vivienda', 'cambio-climatico', 'sanidad', 'impuestos', 'trabajo', 'exterior']),
    principal: z.boolean().default(false),
    order: z.number().optional(),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { noticias, medidas };
