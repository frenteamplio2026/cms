# Frente Amplio – web + noticias

Astro (Vue) + Decap CMS + GitHub Actions/Pages.

- `src/pages/` y `src/components/`: portadas en los cuatro idiomas, páginas legales y de agradecimiento.
- `public/`: ficheros estáticos servidos tal cual (CSS, fuentes, imágenes, `llms.txt`, `robots.txt`, `/admin/`).
- `src/content/noticias/*.md`: noticias (título, resumen, fecha, imagen opcional, contenido).
- `src/content/medidas/<idioma>/*.md`: medidas del programa, una carpeta por idioma (`es`, `ca`, `gl`, `eu`) con el mismo nombre de fichero. Ver `docs/plan-programa.md` y `docs/plan-programa-idiomas.md`.
- `/noticias/`: listado y detalle. `/programa/` (y `/cat/`, `/gal/`, `/eu/programa/`): medidas por categoría. `/admin/`: Decap CMS (login con GitHub).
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

## Fotos en /admin

Las noticias guardan la foto como `/uploads/noticias/<fichero>` (`public_folder`), pero el fichero está en
`src/assets/noticias` y esa URL no existe en la web. Decap toma toda ruta que empieza por `/` como URL pública,
así que la miniatura del campo y la vista previa piden la foto por su nombre (`noticia-image` en `admin/index.html`),
y Decap la busca en `media_folder`, en el repo. Mientras la descarga devuelve una imagen vacía (`empty.svg`)
y el campo vuelve a pedirla.

## Borradores y noticias programadas

- **Borrador:** no se publica mientras la casilla esté marcada. En `/admin` el listado los marca con «BORRADOR ·» y
  tiene el filtro «Borradores». Al desmarcarla, si la fecha ya ha pasado y no se ha cambiado desde el último guardado
  como borrador, `admin/index.html` pone la de ese momento (el campo oculto `was_draft` guarda la fecha del borrador).
- **Programada:** una noticia con fecha futura no se publica hasta esa hora. Sale sola con 10-25 minutos de retraso.
  Para que salga a la hora exacta: Actions › Deploy to GitHub Pages › Run workflow, a esa hora.
- **Vista previa:** el panel de vista previa de `/admin` muestra el artículo con los estilos de la web
  (`/css/style.css` y `/admin/preview.css`, que sirve `src/styles/news.css`). Sin cabecera ni pie, y con la foto original.
  Encima, la URL que tendrá la noticia: la del nombre del fichero o, si aún no se ha guardado, la que calculará
  `shortUrl()` (si ya existe, Decap añadirá `-1`). El campo «URL» del formulario la muestra desde el primer guardado
  (Decap no repinta un campo cuando cambia otro, así que antes de guardar no puede seguir al título).
- La web solo muestra lo que no es borrador y tiene fecha anterior al build (`getNoticias()` en `src/lib/news.ts`).
  El despliegue fija esa hora en `PUBLICAR_HASTA`.

Cómo salen solas, gastando minutos de Actions solo mientras hay algo programado (`scripts/programadas.mjs`):

- Tras cada build, `deploy.yml` mira la próxima noticia programada y activa o desactiva dos workflows:
  - `programadas-lejos.yml`: cada hora a las :17, de 5 a 22 UTC (7:17-0:17 en verano, 6:17-23:17 en invierno).
    Activo mientras haya algo programado. Si se cambian las horas, hay que cambiarlas también en `LEJOS` del script.
  - `programadas-cerca.yml`: cada 10 minutos, a cualquier hora. Activo cuando la próxima sale antes de la siguiente
    ejecución de `programadas-lejos` (con 15 minutos de margen). Así también salen a su hora las de madrugada.
- Los dos ejecutan `comprobar`: si alguna noticia tiene fecha posterior al último despliegue correcto y ya ha llegado
  su hora, lanzan `deploy.yml` (salvo que ya haya uno en marcha). Si no, ajustan qué workflow queda activo.
- Todo con el `GITHUB_TOKEN` (`actions: write`), sin tokens ni servicios externos. En Actions se ve si están
  activos (un workflow desactivado aparece como *disabled*).

## Traducir medidas en /admin

Una medida se publica en un idioma cuando tiene título, resumen y texto en ese idioma. La categoría,
«Principal», el orden y la imagen se ponen una vez, en castellano, y valen para todos.
«Datos clave» es opcional, se traduce por idioma y aparece con formato y un título automático antes del texto de la medida.

Decap enseña dos paneles. El de la derecha es o el otro idioma o la vista previa:

- **Traducir** (botón de la página, «Toggle i18n»): castellano a la izquierda e idioma de destino a la derecha.
  «Fill in from another locale» copia el texto de otro idioma para traducir encima.
- **Revisar** (botón del ojo, «Toggle preview»): en la columna izquierda, elegir el idioma en «Writing in …».
  La vista previa muestra ese idioma, con su URL, y se actualiza mientras se escribe.

Para traducir a varios idiomas: elegir uno, traducir, revisar, guardar y pasar al siguiente.

## SEO e IA

- **Datos estructurados (JSON-LD):** la coalición y el sitio (`WebSite`) están en `src/lib/organization.ts`, junto con
  `webPage()`, `homePage()` y `breadcrumbs()`. Las portadas y las páginas legales los pintan con
  `src/components/JsonLd.astro`; las noticias, el listado y `/taxtherich/` montan su propio `@graph`. Una página
  indexable nueva tiene que llevarlos también. `npm run build` termina con `scripts/comprobar-jsonld.mjs`, que falla
  si en alguna página indexable falta la coalición o el sitio, no coinciden con los de la portada o hay un `@id` al que
  se hace referencia sin definirlo. El lema es el titular de cada portada, en su idioma. En privacidad y cookies,
  `dateModified` es la fecha de actualización que dice el texto: si cambia el texto, hay que cambiarla.
- **`public/llms.txt`:** escrito a mano. Si cambian los partidos, las redes o las páginas principales, hay que
  cambiarlo también, igual que `sameAs` en el JSON-LD.
- **RSS:** `/feed.xml` (`src/pages/feed.xml.ts`), con las mismas noticias que el listado.
- **IndexNow:** tras el build, `scripts/indexnow.mjs` compara el `/sitemap.xml` publicado con el nuevo. Tras
  publicar, el job de deploy avisa a `api.indexnow.org` de las URL nuevas, cambiadas o eliminadas. La clave es
  pública por diseño (`public/<clave>.txt`, la misma que en el script). Si algo falla, el despliegue sigue.
- **Páginas hechas a mano** (portadas, aviso legal, privacidad y cookies): al cambiar su contenido, hay que poner
  la fecha del día en su `lastmod` de `src/sitemap-pages.xml`. Si no, ni el sitemap ni IndexNow lo reflejan.
  Las noticias no hace falta: su fecha sale sola.

## Desarrollo

Con Node 24 (`nvm use`):

```
npm install
npm run dev
```

### Probar /admin en local

El login de Turbo no funciona en `localhost` y, aunque funcionara, guardaría en `main`. Para probar contra los
ficheros de tu copia del repo, sin login ni commits:

1. En `public/admin/config.yml`, **sin commitearlo**: cambiar `name: turbo-github` por `name: proxy`,
   añadir debajo `proxy_url: http://localhost:8081/api/v1` y quitar la línea `turbo_site_id`.
   `local_backend: true` no sirve: el backend de Turbo no lo tiene en cuenta.
2. En dos terminales: `npx decap-server` y `npm run dev`.
3. Abrir `http://localhost:4321/admin/index.html` (en desarrollo, `/admin/` sin `index.html` da 404) y pulsar «Iniciar sesión».
4. Al terminar, `git checkout public/admin/config.yml` si no hay más cambios en él, o deshacer esas líneas a mano.
