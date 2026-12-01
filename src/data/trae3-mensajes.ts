// Mensajes de /tuvotoy3mas/ y sus versiones en catalán, gallego y euskera.
// Castellano: copys corregidos recibidos el 2026-11-20, con retoques de ortografía.
// Catalán, gallego y euskera: borradores de traducción del 2026-11-20, PENDIENTES DE VALIDAR por cada territorio.
// Marcas que rellena rellenar():
//   {enlace}      URL de la página en ese idioma.
//   {nombre|Hola} «Lucía» si se ha escrito un nombre; «Hola» (o lo que vaya tras la barra) si no.
//   {, nombre}    «, Lucía» si se ha escrito un nombre; nada si no.
//   {, nombre,}   «, Lucía,» si se ha escrito un nombre; nada si no.

import type { Lang } from '../lib/i18n';

export interface Mensaje {
  id: string;
  etiqueta: string;
  texto: string;
}

const ES: Mensaje[] = [
  {
    id: 'decisivo',
    etiqueta: 'Voto decisivo',
    texto: `{nombre|Hola}, sobre las elecciones, te quería contar que para mí el Frente Amplio es el voto decisivo.

Frena a la extrema derecha y consigue cosas de verdad, ya lo han demostrado. La subida del salario mínimo, la reforma laboral, los alquileres… y ahora, son los que dicen que se regule la vivienda y que el dentista, las gafas y el audífono estén en la pública. Nos jugamos mucho…

Yo voy a votar, para mí es importante. Estoy haciendo campaña para que otras 3 personas más voten. ¿Vas a votar? ¿Se lo puedes decir a 3 personas? 🧡

👉 Es un minuto, hazlo desde aquí: {enlace}`,
  },
  {
    id: 'util',
    etiqueta: 'Voto útil',
    texto: `{nombre|Hola}, mucha gente piensa que el voto útil es el PSOE. Pero si el Frente Amplio no es fuerte, no habrá gobierno de izquierdas. Por ejemplo: sin ellos no habría salido la subida del salario mínimo ni la prórroga de los alquileres o la ampliación de los permisos por nacimiento. Son estas políticas las que el PSOE solo ni quiere ni puede hacer.

Por eso creo que las personas que somos realmente de izquierdas tenemos que votar al Frente Amplio, porque es doblemente útil: frena a la derecha y empuja para que el Gobierno cumpla.

Yo voy a votarles, para mí es importante. Estoy haciendo campaña para que otras 3 personas más voten. ¿Vas a votar? ¿Se lo puedes decir a 3 personas? 🧡

👉 Es un minuto, hazlo desde aquí: {enlace}`,
  },
  {
    id: 'futuro',
    etiqueta: 'Lo que viene',
    texto: `El domingo voy a votar al Frente Amplio, pero no por lo que ya han conseguido (la reforma laboral, la subida del salario mínimo, los decretos de vivienda…), sino por lo que van a luchar:

✅ Que pague más quien más tiene.
✅ Recuperar las viviendas de los fondos buitre.
✅ Dentista, gafas y audífonos cubiertos por la sanidad pública.

Estoy haciendo campaña para que otras 3 personas más voten. ¿Vas a votar? ¿Se lo puedes decir a 3 personas? 🧡

👉 Es un momento, desde aquí: {enlace}`,
  },
  {
    id: 'cercano',
    etiqueta: 'Familia y amigos/as',
    texto: `Oye{, nombre}, prometo no dar mucho la lata, pero para mí esto es importante. Me preocupa que, si entra la extrema derecha en las elecciones, todo lo que hemos ganado estos últimos años (el salario mínimo, los alquileres, los derechos sociales…) pueda desaparecer.

Yo voy a votar al Frente Amplio, para mí es importante. Estoy haciendo campaña para que otras 3 personas más voten. ¿Vas a votar? ¿Se lo puedes decir a 3 personas? 🧡

Un abrazo enorme.

👉 Es un momento, desde aquí: {enlace}`,
  },
  {
    id: 'jovenes',
    etiqueta: 'Voto joven',
    texto: `¿Sigues compartiendo piso o viviendo con tus padres? Pues este domingo tienes que votar.

Mira, yo votaré a los del Frente Amplio, porque son los que van a luchar para bajar los precios de los alquileres… Y también para frenar a la extrema derecha, como ya se está haciendo en todo el mundo.

Estoy haciendo este reto para convencer a otras 3 personas de que voten. ¿Vas a votar? ¿Se lo puedes decir a 3 personas? 🧡

👉 Es un momento: {enlace}`,
  },
  {
    id: 'recordatorio',
    etiqueta: 'Recordatorio amistoso',
    texto: `¡Hola{, nombre}! Te mando un recordatorio amistoso: el 29 de noviembre hay elecciones y hay que ir a votar sí o sí. Cada voto es importantísimo, y el Frente Amplio es el voto decisivo frente a la extrema derecha.

Dos cosas rápidas: ¿Sabes ya dónde te toca votar? Lo puedes mirar en la web del INE: https://sede.ine.gob.es/ce-mesas/presentacion

Y comparte este mensaje con 3 personas más para que nadie se olvide de ir a votar.`,
  },
  {
    id: 'dia',
    etiqueta: 'Día de ir a votar',
    texto: `¡¡¡Holaaa{, nombre}!!! ¿Ya has ido a votar? Si no, aún estás a tiempo: los colegios cierran a las 20:00.

Estoy mandando este WhatsApp a 3 personas para recordarles que voten. Te animo a hacerlo tú también, a ver si conseguimos llegar a más gente. 🧡`,
  },
];

const CA: Mensaje[] = [
  {
    id: 'decisivo',
    etiqueta: 'Vot decisiu',
    texto: `{nombre|Hola}, sobre les eleccions, et volia dir que per a mi el Front Ampli és el vot decisiu.

Frena l'extrema dreta i aconsegueix coses de veritat, ja ho han demostrat. La pujada del salari mínim, la reforma laboral, els lloguers… i ara, són els que diuen que cal regular l'habitatge i que el dentista, les ulleres i l'audiòfon siguin a la pública. Ens hi juguem molt…

Jo aniré a votar, per a mi és important. Estic fent campanya perquè 3 persones més votin. Aniràs a votar? Ho pots dir a 3 persones? 🧡

👉 És un minut, fes-ho des d'aquí: {enlace}`,
  },
  {
    id: 'util',
    etiqueta: 'Vot útil',
    texto: `{nombre|Hola}, molta gent pensa que el vot útil és el PSC. Però si el Front Ampli no és fort, no hi haurà govern d'esquerres. Per exemple: sense ells no hauria sortit la pujada del salari mínim ni la pròrroga dels lloguers o l'ampliació dels permisos per naixement. Són aquestes polítiques les que el PSC sol ni vol ni pot fer.

Per això crec que les persones que som realment d'esquerres hem de votar el Front Ampli, perquè és doblement útil: frena la dreta i empeny perquè el Govern compleixi.

Jo els votaré, per a mi és important. Estic fent campanya perquè 3 persones més votin. Aniràs a votar? Ho pots dir a 3 persones? 🧡

👉 És un minut, fes-ho des d'aquí: {enlace}`,
  },
  {
    id: 'futuro',
    etiqueta: 'El que ve',
    texto: `Diumenge votaré el Front Ampli, però no pel que ja han aconseguit (la reforma laboral, la pujada del salari mínim, els decrets d'habitatge…), sinó pel que lluitaran:

✅ Que pagui més qui més té.
✅ Recuperar els habitatges dels fons voltor.
✅ Dentista, ulleres i audiòfons coberts per la sanitat pública.

Estic fent campanya perquè 3 persones més votin. Aniràs a votar? Ho pots dir a 3 persones? 🧡

👉 És un moment, des d'aquí: {enlace}`,
  },
  {
    id: 'cercano',
    etiqueta: 'Família i amistats',
    texto: `Escolta{, nombre}, prometo no donar gaire la tabarra, però per a mi això és important. Em preocupa que, si entra l'extrema dreta a les eleccions, tot el que hem guanyat aquests darrers anys (el salari mínim, els lloguers, els drets socials…) pugui desaparèixer.

Jo votaré el Front Ampli, per a mi és important. Estic fent campanya perquè 3 persones més votin. Aniràs a votar? Ho pots dir a 3 persones? 🧡

Una abraçada molt forta.

👉 És un moment, des d'aquí: {enlace}`,
  },
  {
    id: 'jovenes',
    etiqueta: 'Vot jove',
    texto: `Encara comparteixes pis o vius amb els teus pares? Doncs aquest diumenge has de votar.

Mira, jo votaré els del Front Ampli, perquè són els que lluitaran per abaixar els preus dels lloguers… I també per frenar l'extrema dreta, com ja s'està fent a tot el món.

Faig aquest repte per convèncer 3 persones més que votin. Aniràs a votar? Ho pots dir a 3 persones? 🧡

👉 És un moment: {enlace}`,
  },
  {
    id: 'recordatorio',
    etiqueta: 'Recordatori amistós',
    texto: `Hola{, nombre}! T'envio un recordatori amistós: el 29 de novembre hi ha eleccions i cal anar a votar sí o sí. Cada vot és importantíssim, i el Front Ampli és el vot decisiu davant l'extrema dreta.

Dues coses ràpides: ja saps on et toca votar? Ho pots mirar al web de l'INE: https://sede.ine.gob.es/ce-mesas/presentacion

I comparteix aquest missatge amb 3 persones més perquè ningú no s'oblidi d'anar a votar.`,
  },
  {
    id: 'dia',
    etiqueta: "Dia d'anar a votar",
    texto: `Holaaa{, nombre}!!! Ja has anat a votar? Si no, encara hi ets a temps: els col·legis tanquen a les 20.00.

Estic enviant aquest WhatsApp a 3 persones per recordar-los que votin. T'animo a fer-ho tu també, a veure si arribem a més gent. 🧡`,
  },
];

const GL: Mensaje[] = [
  {
    id: 'decisivo',
    etiqueta: 'Voto decisivo',
    texto: `{nombre|Ola}, sobre as eleccións, quería contarche que para min a Fronte Ampla é o voto decisivo.

Frea a extrema dereita e consegue cousas de verdade, xa o demostraron. A suba do salario mínimo, a reforma laboral, os alugueres… e agora, son os que din que se regule a vivenda e que o dentista, as lentes e o audiófono estean na pública. Xogámonos moito…

Eu vou votar, para min é importante. Estou facendo campaña para que outras 3 persoas máis voten. Vas votar? Podes dicirllelo a 3 persoas? 🧡

👉 É un minuto, faino desde aquí: {enlace}`,
  },
  {
    id: 'util',
    etiqueta: 'Voto útil',
    texto: `{nombre|Ola}, moita xente pensa que o voto útil é o PSOE. Pero se a Fronte Ampla non é forte, non haberá goberno de esquerdas. Por exemplo: sen eles non tería saído a suba do salario mínimo nin a prórroga dos alugueres ou a ampliación dos permisos por nacemento. Son estas políticas as que o PSOE só nin quere nin pode facer.

Por iso creo que as persoas que somos realmente de esquerdas temos que votar a Fronte Ampla, porque é dobremente útil: frea a dereita e empurra para que o Goberno cumpra.

Eu vou votalos, para min é importante. Estou facendo campaña para que outras 3 persoas máis voten. Vas votar? Podes dicirllelo a 3 persoas? 🧡

👉 É un minuto, faino desde aquí: {enlace}`,
  },
  {
    id: 'futuro',
    etiqueta: 'O que vén',
    texto: `O domingo vou votar a Fronte Ampla, pero non polo que xa conseguiron (a reforma laboral, a suba do salario mínimo, os decretos de vivenda…), senón polo que van loitar:

✅ Que pague máis quen máis ten.
✅ Recuperar as vivendas dos fondos voitre.
✅ Dentista, lentes e audiófonos cubertos pola sanidade pública.

Estou facendo campaña para que outras 3 persoas máis voten. Vas votar? Podes dicirllelo a 3 persoas? 🧡

👉 É un momento, desde aquí: {enlace}`,
  },
  {
    id: 'cercano',
    etiqueta: 'Familia e amizades',
    texto: `Escoita{, nombre}, prometo non dar moito a lata, pero para min isto é importante. Preocúpame que, se entra a extrema dereita nas eleccións, todo o que gañamos estes últimos anos (o salario mínimo, os alugueres, os dereitos sociais…) poida desaparecer.

Eu vou votar a Fronte Ampla, para min é importante. Estou facendo campaña para que outras 3 persoas máis voten. Vas votar? Podes dicirllelo a 3 persoas? 🧡

Unha aperta moi forte.

👉 É un momento, desde aquí: {enlace}`,
  },
  {
    id: 'jovenes',
    etiqueta: 'Voto novo',
    texto: `Segues compartindo piso ou vivindo cos teus pais? Pois este domingo tes que votar.

Mira, eu votarei os da Fronte Ampla, porque son os que van loitar para baixar os prezos dos alugueres… E tamén para frear a extrema dereita, como xa se está a facer en todo o mundo.

Estou facendo este reto para convencer outras 3 persoas de que voten. Vas votar? Podes dicirllelo a 3 persoas? 🧡

👉 É un momento: {enlace}`,
  },
  {
    id: 'recordatorio',
    etiqueta: 'Recordatorio amigable',
    texto: `Ola{, nombre}! Mándoche un recordatorio amigable: o 29 de novembro hai eleccións e hai que ir votar si ou si. Cada voto é importantísimo, e a Fronte Ampla é o voto decisivo fronte á extrema dereita.

Dúas cousas rápidas: xa sabes onde che toca votar? Podes miralo na web do INE: https://sede.ine.gob.es/ce-mesas/presentacion

E comparte esta mensaxe con 3 persoas máis para que ninguén se esqueza de ir votar.`,
  },
  {
    id: 'dia',
    etiqueta: 'Día de ir votar',
    texto: `Olaaa{, nombre}!!! Xa fuches votar? Se non, aínda estás a tempo: os colexios pechan ás 20:00.

Estou mandando este WhatsApp a 3 persoas para lembrarlles que voten. Anímote a facelo ti tamén, a ver se chegamos a máis xente. 🧡`,
  },
];

const EU: Mensaje[] = [
  {
    id: 'decisivo',
    etiqueta: 'Boto erabakigarria',
    texto: `{nombre|Kaixo}, hauteskundeei buruz, kontatu nahi nizun niretzat Fronte Zabala dela boto erabakigarria.

Eskuin muturra geldiarazten du eta benetako gauzak lortzen ditu, frogatu dute jada. Gutxieneko soldataren igoera, lan-erreforma, alokairuak… eta orain, haiek eskatzen dute etxebizitza arautzea eta dentista, betaurrekoak eta audifonoak osasun publikoak ordaintzea. Asko dugu jokoan…

Nik bozkatuko dut, garrantzitsua da niretzat. Kanpaina egiten ari naiz beste 3 pertsonak ere bozka dezaten. Bozkatuko duzu? Esan diezaiekezu 3 pertsonari? 🧡

👉 Minutu bat da, egin hemendik: {enlace}`,
  },
  {
    id: 'util',
    etiqueta: 'Boto erabilgarria',
    texto: `{nombre|Kaixo}, jende askok uste du boto erabilgarria PSOE dela. Baina Fronte Zabala indartsua ez bada, ez da ezkerreko gobernurik izango. Adibidez: haiek gabe ez zen aterako gutxieneko soldataren igoera, ezta alokairuen luzapena edo jaiotza-baimenen handitzea ere. PSOEk bakarrik ez ditu politika horiek egin nahi, ezta egin ahal ere.

Horregatik uste dut benetan ezkertiarrak garenok Fronte Zabalari eman behar diogula botoa, bi aldiz delako erabilgarria: eskuina geldiarazten du eta Gobernuak bete dezan bultzatzen du.

Nik haiei emango diet botoa, garrantzitsua da niretzat. Kanpaina egiten ari naiz beste 3 pertsonak ere bozka dezaten. Bozkatuko duzu? Esan diezaiekezu 3 pertsonari? 🧡

👉 Minutu bat da, egin hemendik: {enlace}`,
  },
  {
    id: 'futuro',
    etiqueta: 'Datorrena',
    texto: `Igandean Fronte Zabalari emango diot botoa, baina ez lortu dutenagatik (lan-erreforma, gutxieneko soldataren igoera, etxebizitza-dekretuak…), baizik eta borrokatuko dutenagatik:

✅ Gehien duenak gehiago ordaintzea.
✅ Funts putreen etxebizitzak berreskuratzea.
✅ Dentista, betaurrekoak eta audifonoak osasun publikoak estaltzea.

Kanpaina egiten ari naiz beste 3 pertsonak ere bozka dezaten. Bozkatuko duzu? Esan diezaiekezu 3 pertsonari? 🧡

👉 Momentu bat da, hemendik: {enlace}`,
  },
  {
    id: 'cercano',
    etiqueta: 'Familia eta lagunak',
    texto: `Aizu{, nombre}, agintzen dizut ez zaitudala asko gogaituko, baina hau garrantzitsua da niretzat. Kezkatzen nau, hauteskundeetan eskuin muturra sartzen bada, azken urteotan irabazitako guztia (gutxieneko soldata, alokairuak, eskubide sozialak…) desagertu daitekeela.

Nik Fronte Zabalari emango diot botoa, garrantzitsua da niretzat. Kanpaina egiten ari naiz beste 3 pertsonak ere bozka dezaten. Bozkatuko duzu? Esan diezaiekezu 3 pertsonari? 🧡

Besarkada handi bat.

👉 Momentu bat da, hemendik: {enlace}`,
  },
  {
    id: 'jovenes',
    etiqueta: 'Gazteen botoa',
    texto: `Oraindik pisua partekatzen duzu edo gurasoekin bizi zara? Ba igande honetan bozkatu behar duzu.

Begira, nik Fronte Zabalakoei emango diet botoa, alokairuen prezioak jaisteko borrokatuko dutenak direlako… Eta eskuin muturra geldiarazteko ere bai, mundu osoan egiten ari den bezala.

Erronka hau egiten ari naiz beste 3 pertsona bozkatzera konbentzitzeko. Bozkatuko duzu? Esan diezaiekezu 3 pertsonari? 🧡

👉 Momentu bat da: {enlace}`,
  },
  {
    id: 'recordatorio',
    etiqueta: 'Oroigarri adeitsua',
    texto: `Kaixo{, nombre}! Oroigarri adeitsu bat bidaltzen dizut: azaroaren 29an hauteskundeak daude eta bai ala bai joan behar da bozkatzera. Boto bakoitza oso garrantzitsua da, eta Fronte Zabala da boto erabakigarria eskuin muturraren aurrean.

Bi gauza azkar: badakizu non egokitzen zaizun bozkatzea? INEren webgunean begiratu dezakezu: https://sede.ine.gob.es/ce-mesas/presentacion

Eta partekatu mezu hau beste 3 pertsonarekin, inori ahaztu ez dakion bozkatzera joatea.`,
  },
  {
    id: 'dia',
    etiqueta: 'Bozkatzeko eguna',
    texto: `Kaixooo{, nombre}!!! Bozkatzera joan zara jada? Bestela, oraindik garaiz zaude: hauteslekuak 20:00etan ixten dira.

WhatsApp hau 3 pertsonari bidaltzen ari naiz, bozkatzea gogorarazteko. Zuk ere egitera animatzen zaitut, ea jende gehiagorengana iristen garen. 🧡`,
  },
];

export const MENSAJES: Record<Lang, Mensaje[]> = { es: ES, ca: CA, gl: GL, eu: EU };

/** Texto listo para enviar: con el enlace y, si lo hay, el nombre en el saludo. */
export function rellenar(texto: string, enlace: string, nombre = ''): string {
  const n = nombre.trim();
  return texto
    .replaceAll('{enlace}', enlace)
    .replace(/\{nombre\|([^}]*)\}/g, (_, sin: string) => n || sin)
    .replaceAll('{, nombre,}', n ? `, ${n},` : '')
    .replaceAll('{, nombre}', n ? `, ${n}` : '');
}
