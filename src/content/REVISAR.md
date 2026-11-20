# Fichas de medidas: qué contiene la entrega y qué conviene revisar

## Qué hay

- `medidas/es`, `medidas/ca`, `medidas/gl`, `medidas/eu`: **75 fichas por idioma, 300 archivos**. Hay una ficha por cada sección del programa (de la 1.1 a la 18.8, incluida la 5.0).
- Se copian a `src/content/medidas/` de la web.
- Ningún nombre de archivo ni `url` coincide con las 7 medidas de ejemplo que ya existen.

Cada ficha lleva:
- **Cabecera:** `title`, `summary`, `description` (160 caracteres como máximo), `key_data` y entre 2 y 6 preguntas y respuestas.
- **Entradilla:** uno o dos párrafos.
- **«Lo que dice el programa»:** todas las medidas literales del PDF, con su número (1.1.1, 1.1.2…) y sus subtítulos. Así están las 908 medidas.

Valores comunes de todas las fichas: `draft: false`, `principal: false` y `portada: false`, sin `order`.

**Categorías:**
- Cada capítulo va a su categoría.
- Excepciones:
  - 2.4 Sanidad y 2.5 Educación van a `sanidad`.
  - 2.7 Feminismo va a `igualdad`.
  - Capítulo 8 (autónomos, pymes, economía social) va a `trabajo`.
- 5.7 Bienestar animal queda en `cambio-climatico` porque está en el capítulo 5; puede chocar en la web.

**Comprobado automáticamente en los 300 archivos:**
- El YAML es válido.
- Los campos y su orden son los que piden las instrucciones.
- Las `url` son únicas en cada idioma y ninguna está reservada.
- Cada traducción tiene el mismo número de preguntas, de datos clave y de medidas numeradas que el castellano.
- El nombre de la coalición es correcto en cada idioma: Front Ampli, Fronte Ampla y Frente Amplio.

## Revisión humana recomendada

1. **Euskera:** traducido con otro modelo (Fable 5.2) por ser el idioma más difícil. Aun así, debería revisarlo una persona nativa antes de publicarlo.
2. **Nombres de leyes:** los traductores han traducido los nombres de leyes vigentes («Llei d'arrendaments urbans», «Lei de estranxeiría», «Hiri Errentamenduen Legea»…), igual que en los ejemplos. Han dejado en castellano los títulos citados literalmente y algunos organismos. Si se quiere otro criterio, hay que unificarlo.
3. **Siglas en euskera:** se han adaptado (BEZ, PFEZ, BPG, LGS, BGDS por IMV, OSN por SNS…).
4. **Mayúsculas en nombres de leyes:** no son del todo uniformes entre fichas en catalán y gallego («Llei d'arrendaments urbans» frente a «Llei d'Arrendaments Urbans»).

## Posibles incoherencias del propio programa

- **1.1 / 1.8:** el 1 % del PIB (unos 17.000 M€) aparece como dinero del parque público en 1.1 y como coste de todo el paquete de vivienda en 1.8. ¿Es la misma partida?
- **2.1 / 2.2.9:** el IMV se fija en el «60 % de la renta mediana» y, en otro sitio, en el «40 % de la renta media».
- **2.1:** el subtítulo «Equiparación de familias monomarentales…» no tiene ninguna medida sobre ellas.
- **2.2 / 2.3:** la «Ley 4/2026» aparece como reforma de la ley de dependencia y como ley de discapacidad.
- **4.1:** jornada de 37,5 horas «en 2026»; el plazo puede leerse como desfasado.
- **6.1:** «10 % de calor residual en julio de 2026», una fecha ya pasada.
- **17.2:** 17.2.5 dice 30 % de la AOD para los derechos de mujeres y niñas, y 17.2.8 un 20 % con la igualdad de género como objetivo principal. La ficha solo usa el 30 %.

## Errores de la web anterior detectados al hacer las fichas

En la web del programa que hicimos antes, algunos textos de resumen mezclaban datos de otra sección. En las fichas ya están corregidos; en la web todavía no:

- **5.4 Turismo:** traía datos de 5.6 y 5.2 (aguas grises 35 %, muelles de cruceros).
- **5.3 Adaptación:** traía la prohibición de construir en los primeros 500 m del litoral, que es de la 5.6.10.
- **6.3 Banca pública:** el resumen habla de integrar el ICO y activar los votos del 18 % público de CaixaBank, pero las medidas literales no lo dicen.

## Títulos propios (el del PDF era largo o poco claro fuera de contexto)

- 1.1 «Un gran parque público de vivienda en alquiler»
- 1.3 «Bajar el precio del alquiler» (el título del PDF habla de hipotecas, pero la sección no tiene medidas sobre hipotecas)
- 1.9 «La vivienda, un derecho fundamental en la Constitución»
- 5.0 «Una transición ecológica justa»
- 5.2 «Transporte público asequible para una movilidad sostenible»
- 5.3 «Ciudades y territorios adaptados al cambio climático»
- 9.2 «Compensar la insularidad en Illes Balears y Canarias»
- 11.3 «Tren público e inversión en infraestructuras en todo el territorio»
- 14.1 «Supervisión de las plataformas y responsabilidad penal de directivos»
- 14.2 «Algoritmos transparentes y libertad para elegir y cambiar de red»
- 14.3 «Reglas para la inteligencia artificial, los videojuegos y los medios»
- 16.2 «Regularización estable y vías seguras para la migración y el asilo»
- 18.6 «Memoria democrática con reconocimiento, justicia y reparación»
- 18.7 «Una justicia moderna, renovada y accesible»
- Algo genéricos, conviene mirarlos: 2.7 «Feminismo que pone la vida en el centro y transforma lo cotidiano» y 17.3 «Hacia una Europa de los pueblos».

## Fichas con poco material

- **1.8:** solo 2 preguntas.
- **3.4, 3.6, 3.7 y 8.2:** solo 2 datos clave.
- **16.1:** poco sobre el Estatuto del Pueblo Gitano.

## Detalles de traducción concretos

- **ca, transporte:** «Cercanías» pasa a «Rodalies», y la misma ficha habla del «traspàs de Rodalies a la Generalitat», así que la palabra designa dos servicios.
- **eu:**
  - «Impuesto del 50 % en acciones» se ha interpretado como un impuesto que se paga en acciones.
  - «Inclusiones vinculantes abusivas» (banca) se ha interpretado como «produktu lotuak abusuz sartzea».
  - «Cero Contenciones» lleva una glosa añadida.
- **Anglicismos sin traducir en ca, gl y eu:** deepfakes, loot boxes, clawback, influencers, non-refoulement.

## Correcciones de formato hechas sobre el texto del PDF

- Se han quitado los puntos sueltos en negrita del PDF (« **.**»).
- Se han arreglado dos negritas que partían una palabra: 3.5.2 «desincentivar» y 7.2.15 «tradicional».
- Se ha recolocado la negrita de 2.8.10.
