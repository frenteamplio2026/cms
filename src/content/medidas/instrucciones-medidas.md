# Instrucciones para generar los archivos de las medidas del programa

Estas instrucciones son para una IA (o una persona) que tiene que convertir el documento del programa del Frente Amplio en los archivos Markdown que publica la web. Léelas enteras antes de generar nada. Junto a este documento se entrega la carpeta `medidas/` con las medidas ya publicadas: **úsalas como modelo de formato y de tono**.

La web está hecha con Astro y los textos se editan con Decap CMS. Cada medida es un archivo `.md` con una cabecera YAML (entre `---` y `---`) y, debajo, el texto de la medida en Markdown. **Si el formato no es exacto, la medida no se publica o la web falla al compilar**, así que sigue las reglas al pie de la letra.

---

## 1. Estructura de carpetas y nombres de archivo

```
medidas/
├── es/<nombre>.md      castellano (idioma base, obligatorio)
├── ca/<nombre>.md      catalán
├── gl/<nombre>.md      gallego
└── eu/<nombre>.md      euskera
```

- Cada medida son **4 archivos, uno por idioma, con exactamente el mismo nombre de archivo** (así se unen las traducciones). Ejemplo: `es/impuesto-antiespeculacion.md`, `ca/impuesto-antiespeculacion.md`, `gl/impuesto-antiespeculacion.md`, `eu/impuesto-antiespeculacion.md`.
- El nombre del archivo (sin `.md`) se escribe **en castellano**, en minúsculas, solo `a-z`, `0-9` y guiones `-`; sin tildes, sin `ñ`, sin espacios, sin fecha delante. Corto y descriptivo (3-6 palabras). Ejemplo: `proteccion-autonomos-pequeno-comercio`.
- Ese nombre es también la **URL en castellano** (`/programa/<nombre>/`). En los otros idiomas la URL sale del campo `url` (ver más abajo).
- El nombre no puede ser ninguno de estos, que están reservados para los listados: `todas`, `principales`, ni el de una categoría en castellano (`vivienda`, `cambio-climatico`, `sanidad`, `impuestos`, `trabajo`, `exterior`, `derechos-sociales`, `emprendimiento-industria`, `agricultura`, `despoblacion`, `empleo-publico`, `territorios`, `municipalismo`, `economia`, `democracia-digital`, `igualdad`, `migraciones`, `democracia`).
- Codificación UTF-8, saltos de línea `\n`, sin BOM.

---

## 2. Plantilla completa

```markdown
---
draft: false
url: impuesto-antiespeculacion
title: Todo el mundo tiene derecho a una casa
created_by: admin <admin@frenteamplio.info>
updated_by: Admin <admin@frenteamplio.info>
summary: El Frente Amplio creará un impuesto del 10% a la acumulación de viviendas
description: El Frente Amplio propone un impuesto del 10% a quienes acumulan viviendas para frenar la especulación y favorecer el alquiler asequible.
category: impuestos
principal: true
portada: false
order: 1
key_data: |-
  - **10%** sobre el valor de las viviendas afectadas.
  - Empresas: desde el primer inmueble.
  - Particulares: desde la cuarta vivienda y más de 800.000 € de valor conjunto.
faq:
  - question: ¿Cuánto se pagaría por acumular viviendas?
    answer: |-
      El Frente Amplio propone un impuesto del 10% sobre el valor de los pisos afectados.

      Las viviendas destinadas al alquiler asequible y estable quedarían exentas.
  - question: ¿Estarían exentas las viviendas destinadas al alquiler?
    answer: Sí, siempre que se destinen al alquiler habitual, asequible y estable.
---
Desde el Frente Amplio proponemos un impuesto estatal del 10% sobre el valor de las viviendas…

Segundo párrafo del texto de la medida.
```

---

## 3. Campos de la cabecera

Orden recomendado: `draft`, `url`, `title`, `created_by`, `updated_by`, `summary`, `description`, `category`, `principal`, `portada`, `order`, `key_data`, `faq`. No añadas otros campos. **No pongas** `image`/`image_alt` (las imágenes se añaden después desde el panel de administración).

| Campo | Obligatorio | Tipo | Qué es / reglas |
|---|---|---|---|
| `draft` | Sí | `true` / `false` | `true` = la medida no se publica. Usa `false` en las medidas listas para publicar y `true` en las que necesiten revisión. **Igual en los 4 idiomas.** |
| `url` | Sí | texto | Última parte de la URL de la medida **en ese idioma**. En `es` es igual que el nombre del archivo. En `ca`, `gl` y `eu` es el título corto **traducido** como slug. Ver reglas de slug abajo. |
| `title` | Sí | texto, máx. 160 caracteres | Nombre corto de la medida. Sale en grande en la tarjeta y en la página. Sin punto final. |
| `summary` | Sí | texto | Una o dos frases sobre de qué va la medida. Sale bajo el título, en la tarjeta y al compartir en redes. |
| `description` | No | texto, **máx. 160 caracteres** | Para Google y redes. Si no se pone, se usa `summary` (recortado a 160). Ponla si el `summary` es corto o poco informativo. Si no la usas, **omite la línea** (no la dejes vacía). |
| `category` | Sí | una de las 18 claves (sección 4) | **Igual en los 4 idiomas.** Siempre la clave, nunca el nombre traducido. |
| `principal` | No | `true` / `false` | `true` **solo** si la medida va en la sección «Medidas principales» del programa. En cualquier otro caso, `false`. **Igual en los 4 idiomas.** |
| `portada` | No | `true` / `false` | `true` **solo** si la medida va en la portada de la web. En cualquier otro caso, `false`. Recomendable que no haya más de 5 medidas con `portada: true` en total. **Igual en los 4 idiomas.** |
| `order` | No | número entero | Las de número más bajo salen primero. Sin número, van al final por orden alfabético. **Igual en los 4 idiomas.** |
| `key_data` | No | texto Markdown | «Datos clave»: bloque destacado que se muestra antes del texto. Ver sección 5. |
| `faq` | No | lista de `question` + `answer` | Preguntas y respuestas al final de la medida. Ver sección 6. |
| `created_by` | Sí | texto fijo | Siempre `admin <admin@frenteamplio.info>` (en minúsculas), en los 4 archivos. No lo cambies por nada del documento. |
| `updated_by` | Sí | texto fijo | Siempre `Admin <admin@frenteamplio.info>` (con mayúscula inicial), en los 4 archivos. No lo cambies por nada del documento. |

**Campos comunes** (`draft`, `category`, `principal`, `portada`, `order`): su valor tiene que ser **idéntico en `es`, `ca`, `gl` y `eu`**. Se repiten en cada archivo; no se heredan.

**Campos traducidos** (`url`, `title`, `summary`, `description`, `key_data`, `faq`, texto): cada idioma tiene los suyos, traducidos.

**No deduzcas `principal` ni `portada` del contenido**: se marcan solo según las reglas de la tabla, es decir, si la medida va en esas secciones. Si no hay indicación de ello, pon `false`. **`order`** solo se pone si el documento o el responsable lo indican; si no, omítelo.

### Reglas del campo `url` (slug)

- Solo `a-z`, `0-9` y guiones; minúsculas; sin tildes ni `ñ` ni `·` ni apóstrofos (`l'habitatge` → `habitatge`); sin guiones al principio o al final.
- En `ca`, `gl` y `eu`: traducción del nombre en ese idioma (p. ej. `impost-antiespeculacio`, `imposto-antiespeculacion`, `espekulazioaren-aurkako-zerga`).
- Debe ser **único dentro de su idioma**: dos medidas del mismo idioma no pueden tener el mismo `url`.
- No puede coincidir con una URL reservada de listado (por idioma):

| Categoría | es | ca | gl | eu |
|---|---|---|---|---|
| vivienda | vivienda | habitatge | vivenda | etxebizitza |
| cambio-climatico | cambio-climatico | canvi-climatic | cambio-climatico | klima-aldaketa |
| sanidad | sanidad | sanitat | sanidade | osasuna |
| impuestos | impuestos | impostos | impostos | zergak |
| trabajo | trabajo | treball | traballo | lana |
| exterior | exterior | exterior | exterior | kanpo-politika |
| derechos-sociales | derechos-sociales | drets-socials | dereitos-sociais | gizarte-eskubideak |
| emprendimiento-industria | emprendimiento-industria | emprenedoria-industria | emprendemento-industria | ekintzailetza-industria |
| agricultura | agricultura | agricultura | agricultura | nekazaritza |
| despoblacion | despoblacion | despoblament | despoboamento | despopulazioa |
| empleo-publico | empleo-publico | ocupacio-publica | emprego-publico | enplegu-publikoa |
| territorios | territorios | territoris | territorios | lurraldeak |
| municipalismo | municipalismo | municipalisme | municipalismo | udalismoa |
| economia | economia | economia | economia | ekonomia |
| democracia-digital | democracia-digital | democracia-digital | democracia-digital | demokrazia-digitala |
| igualdad | igualdad | igualtat | igualdade | berdintasuna |
| migraciones | migraciones | migracions | migracions | migrazioak |
| democracia | democracia | democracia | democracia | demokrazia |
| (listado «todas») | todas | totes | todas | guztiak |
| (listado «principales») | principales | principals | principais | nagusiak |

---

## 4. Categorías (`category`)

Pon **solo la clave** de la columna izquierda. Elige la categoría del programa en la que está la medida en el documento original.

| Clave (`category`) | Nombre en la web (castellano) |
|---|---|
| `vivienda` | Garantizar el derecho a la vivienda |
| `cambio-climatico` | Transición ecológica |
| `sanidad` | Servicios públicos de calidad |
| `impuestos` | Reforma fiscal |
| `trabajo` | Salarios y pensiones dignos, precios asequibles |
| `exterior` | Seguridad humana, paz, solidaridad y Europa |
| `derechos-sociales` | Derechos sociales para una vida digna |
| `emprendimiento-industria` | Estado emprendedor y política industrial |
| `agricultura` | Agricultura, ganadería y pesca sostenibles |
| `despoblacion` | Despoblación e insularidad |
| `empleo-publico` | Empleo público de calidad |
| `territorios` | Financiación autonómica y vertebración territorial |
| `municipalismo` | Ayuntamientos con recursos y autonomía |
| `economia` | Democracia económica |
| `democracia-digital` | Poder digital y pluralismo informativo |
| `igualdad` | Igualdad y más derechos |
| `migraciones` | Migraciones y antirracismo |
| `democracia` | Democracia avanzada |

Cualquier otro valor **rompe la compilación de la web**. Si una medida no encaja claramente, no la fuerces: señálalo en tu respuesta para que se decida.

---

## 5. Datos clave (`key_data`)

- Opcional. Resume en pocas líneas lo esencial (cifras, plazos, a quién afecta). Si el documento no tiene un resumen así, **no lo inventes**: omite el campo.
- Es **Markdown dentro de un texto YAML**: usa siempre bloque literal `|-` y sangra el contenido con 2 espacios:

  ```yaml
  key_data: |-
    - **10%** sobre el valor de las viviendas.
    - Desde la cuarta vivienda.
  ```
- **No escribas un título** («Datos clave», «Los datos clave»…): la web lo añade sola en el idioma correcto.
- Markdown permitido: negrita `**…**`, cursiva `*…*`, enlaces `[texto](https://…)`, listas con `-` o `1.`, citas `>` y subtítulos `##` / `###`. Nada de HTML, imágenes ni tablas.
- Se traduce a cada idioma (si existe en `es`, debe existir en los otros tres).

---

## 6. Preguntas y respuestas (`faq`)

- Opcional, pero recomendable: **3 a 6 preguntas** por medida si el documento da material para ellas. Salen al final de la medida, en desplegables, y buscadores y asistentes de IA citan cada respuesta **suelta, fuera de la página**.
- Estructura exacta:

  ```yaml
  faq:
    - question: ¿Cuánto se pagaría?
      answer: |-
        Primer párrafo.

        Segundo párrafo.
    - question: ¿A quién afecta?
      answer: Respuesta de un solo párrafo.
  ```
- `question`: como la haría la gente, con sus palabras. Una sola línea. Cada pregunta distinta de las demás de la misma medida.
- `answer`:
  - **Texto plano, sin Markdown** (sin `**`, sin listas, sin títulos). La única sintaxis permitida son los enlaces `[texto](https://…)` y solo con `http://` o `https://`.
  - Párrafos separados por **una línea en blanco** (usando `|-`, ver ejemplo).
  - La primera frase responde directamente a la pregunta.
  - Debe entenderse sola: nombra «el Frente Amplio» y la medida en vez de «esta medida» o «lo anterior», y da datos concretos (cifras, plazos, a quién afecta).
  - Solo información que esté en el documento de origen.
- Las preguntas y respuestas se **traducen**: mismo número y mismo orden en los 4 idiomas.

---

## 7. El texto de la medida (debajo de la cabecera)

- Todo lo que va después del segundo `---` es el texto de la medida, en **Markdown**. Es **obligatorio** (si está vacío, la medida no se publica).
- No repitas el título ni el resumen al principio: la web ya los muestra.
- **No uses `# Título` (nivel 1)**: el título de la página ya es el nivel 1. Si necesitas apartados, usa `##` y, dentro, `###`.
- Markdown permitido: párrafos, negrita, cursiva, enlaces `[texto](https://…)`, `##`, `###`, citas `>`, listas con `-` y numeradas `1.`. **Nada de HTML, imágenes, tablas ni notas al pie.**
- Párrafos separados por una línea en blanco. No pongas saltos de línea dentro de un párrafo.
- Respeta cifras, porcentajes, importes, plazos y nombres propios del original. Mantén el tono: claro, directo, en primera persona del plural cuando el original lo haga («proponemos», «queremos»).

---

## 8. Idiomas y traducciones

- **El castellano (`es`) es la fuente.** Lo redactas a partir del documento original; el resto son traducciones de ese texto.
- Traduce **todos** los campos traducidos (`title`, `summary`, `description`, `key_data`, `faq` y el texto) y crea el `url` en cada idioma.
- Una medida solo se publica en un idioma si ese archivo tiene **`title`, `summary` y texto**. Si falta alguno de los tres, no se publica en ese idioma (y la web lo avisa en el log). Si por ahora **no** vas a traducir una medida a un idioma, crea aun así el archivo con solo los campos comunes, **sin `title`, `summary`, `url` ni texto**:

  ```markdown
  ---
  draft: false
  category: impuestos
  principal: true
  portada: false
  order: 1
  ---
  ```
- Nombre de la coalición en cada idioma (úsalo siempre igual): **es** Frente Amplio · **ca** Front Ampli · **gl** Fronte Ampla · **eu** Frente Amplio. Si tienes `TRADUCCIONES.txt`, úsalo como glosario de términos ya traducidos en la web, y mira las medidas existentes para el estilo en cada idioma.
- No traduzcas los nombres oficiales de informes, leyes o instituciones citados (por ejemplo, *El problema de la concentración inmobiliaria en España*). Las cifras no cambian.
- Usa la ortografía, la puntuación y las comillas propias de cada idioma.

---

## 9. Reglas de formato YAML (la causa más habitual de errores)

1. La cabecera empieza en la **primera línea** del archivo con `---` y termina con otra línea `---`. Sin líneas en blanco antes.
2. Sangría de **2 espacios**, nunca tabuladores.
3. Un campo por línea: `clave: valor` (con un espacio tras los dos puntos).
4. **Entrecomilla con comillas dobles** (`"…"`) cualquier valor de una línea que:
   - contenga `: ` (dos puntos y espacio) o ` #`;
   - empiece por `%`, `@`, `*`, `&`, `!`, `|`, `>`, `-`, `?`, `[`, `{`, `"`, `'`, `` ` `` o `#`;
   - termine en `:`.

   Dentro de unas comillas dobles, escapa las comillas con `\"` y la barra con `\\`. Ejemplo: `title: "Ley «Casa para todos»: más vivienda"`. Los apóstrofos (`l'habitatge`) no necesitan escape dentro de comillas dobles. En la duda, entrecomilla.
5. `true`, `false` y los números van **sin comillas** (`principal: true`, `order: 3`). Los textos que parezcan otro tipo (`yes`, `no`, `null`, `2026`) van entrecomillados.
6. Para `key_data` y los `answer` de varios párrafos usa `|-` (bloque literal) con el contenido sangrado. Para `answer` de un solo párrafo basta una línea (entrecomillada si hace falta).
7. No dejes campos vacíos (`description:` sin valor, `image: null`…): **si no hay valor, omite la línea**.
8. Los textos largos de una línea (`summary`, `description`) pueden ir en una sola línea larga; no hace falta partirlos.

---

## 10. Lista de comprobación antes de entregar

Para cada medida, con sus 4 archivos:

- [ ] Los 4 archivos existen (`es`, `ca`, `gl`, `eu`) con **el mismo nombre**, en minúsculas y sin tildes.
- [ ] El archivo empieza con `---` en la primera línea y la cabecera se cierra con `---`.
- [ ] `category` es una de las 18 claves y es **idéntica** en los 4 idiomas. Lo mismo `draft`, `principal`, `portada` y `order`.
- [ ] `created_by` y `updated_by` tienen exactamente los valores fijos de la sección 3.
- [ ] `principal: true` solo si la medida va en «Medidas principales»; `portada: true` solo si va en portada.
- [ ] `title` (≤ 160), `summary` y texto presentes en cada idioma que se publica.
- [ ] `url` presente en cada idioma, válido (solo `a-z 0-9 -`), único dentro del idioma y no reservado. En `es` coincide con el nombre del archivo.
- [ ] `description`, si existe, ≤ 160 caracteres. No hay campos vacíos.
- [ ] `key_data` sin título propio, solo Markdown permitido.
- [ ] En `faq`, cada elemento tiene `question` y `answer`; respuestas en texto plano; mismo número y orden en los 4 idiomas.
- [ ] El texto no tiene `#` de nivel 1, ni HTML, ni imágenes, ni repite el título.
- [ ] No hay cifras, plazos ni datos que no estén en el documento original.
- [ ] Todos los YAML son válidos (valida cada cabecera con un parser YAML antes de entregar).

---

## 11. Entrega

- Entrega la carpeta `medidas/` con `es/`, `ca/`, `gl/`, `eu/` y los archivos `.md` dentro (solo `.md`, sin otros archivos), lista para copiar a `src/content/medidas/` de la web. No repitas el nombre de una medida que ya exista en la carpeta de ejemplo.
- Acompáñalo de un listado breve con las dudas o decisiones que no hayas podido resolver con el documento (categoría dudosa, traducciones pendientes, datos que parecían inconsistentes), para que las revise una persona. Si hay más de 5 medidas con `portada: true`, indícalo también en ese listado.
