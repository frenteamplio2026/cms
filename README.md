# Frente Amplio – web + noticias

Astro (Vue) + Decap CMS + GitHub Actions/Pages.

- `public/`: web estática original (copiada de `frenteamplio-web`) servida tal cual.
- `src/content/noticias/*.md`: noticias (título, resumen, fecha, imagen opcional, contenido).
- `/noticias/`: listado y detalle. `/admin/`: Decap CMS (login con GitHub).
- Cada guardado en Decap hace un commit a `main` y `.github/workflows/deploy.yml` construye y despliega.

## Puesta en marcha

1. Repo > Settings > Pages > Source: **GitHub Actions**.
2. En [Decap Turbo](https://decapcms.org/turbo/): crear organización y sitio, conectar GitHub (repo `frenteamplio2026/cms`)
   y añadir `https://frenteamplio.info/admin/` (y `http://localhost:4321/admin/` para desarrollo) como Admin URL.
3. Copiar el UUID del sitio (pestaña Overview) en `turbo_site_id` de `public/admin/config.yml`.
4. Los editores entran en `/admin` con "Login with Turbo" (cuenta de Turbo con acceso al sitio, no de GitHub).
   Los commits los hace la GitHub App de Turbo.
5. Al guardar, `public/admin/index.html` rellena `created_by` y `updated_by` con «nombre <email>» de la sesión de Turbo
   (Decap solo pasa el nombre; el email se lee de `decap-cms-user` en localStorage). Solo se ven en `/admin`:
   no están en `src/content.config.ts`, así que la web no los lee. Lo que hay en `public/admin/` es público: sin comentarios ahí.

### Notas de `public/admin/config.yml`

- Las imágenes van a `src/assets/noticias` para que Astro las optimice. La ruta que se guarda en la noticia
  solo sirve para encontrar el fichero por su nombre (ver `src/lib/news.ts`).
- `slug.encoding: ascii` + `clean_accents`: nombres de fichero (y por tanto URLs) sin tildes ni ñ.
- El nombre del fichero es la URL (`/noticias/<url>/`) y se fija al crear la noticia. `url` lo calcula
  `admin/index.html` al guardar: las palabras clave del titular.
- Contenido: sin h1 (el único h1 es el título), sin imágenes y sin modo Markdown, para no poder escribir "#" a mano.

## Desarrollo

```
npm install
npm run dev
```
