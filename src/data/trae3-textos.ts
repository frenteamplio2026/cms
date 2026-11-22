// Textos de la interfaz de /tuvotoy3mas/ por idioma. Los mensajes de WhatsApp están en trae3-mensajes.ts.
// Catalán, gallego y euskera: borradores del 2026-11-20, PENDIENTES DE VALIDAR por cada territorio.
// `pagina` se pinta en el servidor; `script` viaja como JSON a src/scripts/trae3.ts.
// {n}, {nivel}, {msg}… los rellena f(). Los que llevan <b> se pintan como HTML.

import type { Lang } from '../lib/i18n';

export interface TextosScript {
  locale: string;
  enviandoA: string; contacto: string; telInvalido: string;
  abrirAppIos: string; abrirAppPc: string; planBPc: string;
  caracteres: string;
  cerrado: string; hoy: string;
  dia: string; dias: string; hora: string; horas: string; paraQueAbran: string;
  copiado: string; copiar: string;
  niveles: [string, string, string];
  empieza: string; falta1: string; faltanN: string; maximo: string; sigue: string;
  primerObj: string; granObj: string; sigObj: string; faltan: string;
  cta1: string; ctaOtro: string;
  modalTxt: string; compartirTxt: string;
  vueltaTitulo: string; vueltaUna: string; vueltaVarias: string; vueltaHoy: string; vueltaManana: string;
  sinConexion: string; sinConexionComun: string;
  toast: string;
  sinNombre: string; volverEscribir: string;
  histUna: string; histVarias: string;
  yaEscrito: string; yaEscritoN: string;
}

export interface TextosPagina {
  title: string; description: string;
  badge: string; h1: string; minimo: string; sub: string;
  totalLbl: string;
  paso1: string; elegir: string; quitar: string; nombreLbl: string; nombrePh: string; nombreNota: string;
  paso2: string; chipsLbl: string;
  paso3: string; textoLbl: string; restaurar: string;
  enviar: string; planB: string; abrirApp: string;
  tuyoH: string; statL: string;
  histNota: string; borrarLista: string; seguro: string; siBorrar: string; no: string;
  modalKicker: string; compartirLogro: string; seguir: string;
}

export const TEXTOS: Record<Lang, { pagina: TextosPagina; script: TextosScript }> = {
  es: {
    pagina: {
      title: 'Tu voto y 3 más',
      description: 'Manda un WhatsApp a una persona que conozcas para que vote al Frente Amplio el 29N y se lo pida a 3 más. Elige el mensaje, ponlo a tu manera y suma en el marcador de todo el equipo.',
      badge: 'El voto decisivo', h1: 'Tu voto y 3 más', minimo: '(como mínimo)',
      sub: 'Manda un WhatsApp a una persona que conozcas para que vote al Frente Amplio el 29N y se lo pida a tres más. Mensaje a mensaje, así se mueve el voto.',
      totalLbl: 'WhatsApps enviados entre todos',
      paso1: '¿A quién escribes?', elegir: '📇 Elegir de mis contactos', quitar: 'Quitar',
      nombreLbl: 'Nombre de la persona', nombrePh: 'Nombre (opcional): Lucía, tía Carmen…',
      nombreNota: 'Se pone en el saludo del mensaje y en tu lista. Solo se guarda en tu móvil.',
      paso2: 'Elige un mensaje', chipsLbl: 'Mensajes',
      paso3: 'Revísalo y ponlo a tu manera', textoLbl: 'Mensaje', restaurar: 'Restaurar original',
      enviar: 'Enviar por WhatsApp',
      planB: '<b>¿No se ha abierto WhatsApp?</b> El mensaje ya está copiado: abre WhatsApp, elige a la persona y mantén pulsado para <b>pegar</b>.',
      abrirApp: 'Abrir la app de WhatsApp',
      tuyoH: 'Tus envíos', statL: 'WhatsApps enviados',
      histNota: 'Esta lista solo se guarda en tu móvil: no se envía a ningún sitio.',
      borrarLista: 'Borrar la lista', seguro: '¿Seguro?', siBorrar: 'Sí, borrar', no: 'No',
      modalKicker: '¡Nuevo nivel!', compartirLogro: 'Compartir mi logro', seguir: 'Seguir mandando mensajes',
    },
    script: {
      locale: 'es-ES',
      enviandoA: 'Enviando a: {nombre} (+{tel})', contacto: 'contacto', telInvalido: 'Ese contacto no tiene un teléfono válido.',
      abrirAppIos: 'Probar con el enlace web de WhatsApp', abrirAppPc: 'Abrir WhatsApp de escritorio',
      planBPc: '<b>¿No se ha abierto WhatsApp?</b> El mensaje ya está copiado: abre WhatsApp, elige a la persona y pega con <b>Ctrl+V</b> (o <b>⌘+V</b> en Mac).',
      caracteres: '{n} caracteres',
      cerrado: 'Los colegios ya han cerrado. ¡Gracias por cada mensaje! 🧡',
      hoy: '🗳️ ¡Hoy se vota! Colegios abiertos hasta las 20:00',
      dia: 'día', dias: 'días', hora: 'hora', horas: 'horas', paraQueAbran: 'para que abran<br>los colegios el 29N',
      copiado: '¡Copiado!', copiar: 'Copiar otra vez',
      niveles: ['Has activado tu círculo', 'Activista del 29N', 'Voto decisivo'],
      empieza: 'Empieza: manda tu primer mensaje', falta1: 'Te falta 1 para {nivel}', faltanN: 'Te faltan {n} para {nivel}',
      maximo: 'Nivel máximo: {nivel}', sigue: '¡Sigue sumando!',
      primerObj: 'Primer objetivo', granObj: 'Gran objetivo', sigObj: 'Siguiente objetivo', faltan: 'Faltan {n}',
      cta1: 'Manda tu primer mensaje', ctaOtro: 'Manda otro mensaje',
      modalTxt: 'Ya has mandado {n} mensajes para el 29N. Compártelo en tu estado o con tu gente para que se sumen más.',
      compartirTxt: '{emoji} ¡He llegado al nivel «{nivel}»! Ya he mandado {n} WhatsApps para que la gente vote el 29N. El Frente Amplio es el voto decisivo.\n\nSúmate tú también, es un momento: {enlace}',
      vueltaTitulo: 'Segunda vuelta.', vueltaUna: 'Ya escribiste a 1 persona.', vueltaVarias: 'Ya escribiste a {n} personas.',
      vueltaHoy: 'Hoy se vota: vuelve a escribirles para asegurarte de que van. El mensaje «{msg}» ya está preparado.',
      vueltaManana: 'Mañana se vota: vuelve a escribirles para recordárselo. El mensaje «{msg}» ya está preparado.',
      sinConexion: 'Sin conexión: tus envíos se guardan y se subirán solos.',
      sinConexionComun: 'Sin conexión con el contador común: tus envíos se guardan y se subirán solos.',
      toast: '+1 ¡Gracias por mover el voto!',
      sinNombre: 'Sin nombre', volverEscribir: 'Volver a escribir',
      histUna: 'Ya has escrito a 1 persona', histVarias: 'Ya has escrito a {n} personas',
      yaEscrito: '✔︎ Ya le escribiste el {fecha}.', yaEscritoN: '✔︎ Ya le escribiste el {fecha} ({n} veces).',
    },
  },

  ca: {
    pagina: {
      title: "El teu vot i 3 més",
      description: "Envia un WhatsApp a una persona que coneguis perquè voti el Front Ampli el 29N i ho demani a 3 més. Tria el missatge, posa-hi el teu toc i suma al marcador de tot l'equip.",
      badge: 'El vot decisiu', h1: "El teu vot i 3 més", minimo: '(com a mínim)',
      sub: 'Envia un WhatsApp a una persona que coneguis perquè voti el Front Ampli el 29N i ho demani a tres més. Missatge a missatge, així es mou el vot.',
      totalLbl: 'WhatsApps enviats entre tothom',
      paso1: 'A qui escrius?', elegir: '📇 Triar dels meus contactes', quitar: 'Treure',
      nombreLbl: 'Nom de la persona', nombrePh: 'Nom (opcional): Laia, tieta Carme…',
      nombreNota: 'Es posa a la salutació del missatge i a la teva llista. Només es desa al teu mòbil.',
      paso2: 'Tria un missatge', chipsLbl: 'Missatges',
      paso3: "Revisa'l i posa-hi el teu toc", textoLbl: 'Missatge', restaurar: "Restaurar l'original",
      enviar: 'Enviar per WhatsApp',
      planB: "<b>No s'ha obert WhatsApp?</b> El missatge ja està copiat: obre WhatsApp, tria la persona i mantén premut per <b>enganxar</b>.",
      abrirApp: "Obrir l'app de WhatsApp",
      tuyoH: 'Els teus enviaments', statL: 'WhatsApps enviats',
      histNota: "Aquesta llista només es desa al teu mòbil: no s'envia enlloc.",
      borrarLista: 'Esborrar la llista', seguro: 'Segur?', siBorrar: 'Sí, esborrar', no: 'No',
      modalKicker: 'Nou nivell!', compartirLogro: 'Compartir el meu assoliment', seguir: 'Continuar enviant missatges',
    },
    script: {
      locale: 'ca-ES',
      enviandoA: 'Enviant a: {nombre} (+{tel})', contacto: 'contacte', telInvalido: 'Aquest contacte no té un telèfon vàlid.',
      abrirAppIos: "Provar amb l'enllaç web de WhatsApp", abrirAppPc: "Obrir WhatsApp d'escriptori",
      planBPc: "<b>No s'ha obert WhatsApp?</b> El missatge ja està copiat: obre WhatsApp, tria la persona i enganxa'l amb <b>Ctrl+V</b> (o <b>⌘+V</b> al Mac).",
      caracteres: '{n} caràcters',
      cerrado: 'Els col·legis ja han tancat. Gràcies per cada missatge! 🧡',
      hoy: '🗳️ Avui es vota! Col·legis oberts fins a les 20.00',
      dia: 'dia', dias: 'dies', hora: 'hora', horas: 'hores', paraQueAbran: 'perquè obrin<br>els col·legis el 29N',
      copiado: 'Copiat!', copiar: 'Copiar una altra vegada',
      niveles: ['Has activat el teu cercle', 'Activista del 29N', 'Vot decisiu'],
      empieza: 'Comença: envia el teu primer missatge', falta1: "Te'n falta 1 per a {nivel}", faltanN: "Te'n falten {n} per a {nivel}",
      maximo: 'Nivell màxim: {nivel}', sigue: 'Continua sumant!',
      primerObj: 'Primer objectiu', granObj: 'Gran objectiu', sigObj: 'Següent objectiu', faltan: 'En falten {n}',
      cta1: 'Envia el teu primer missatge', ctaOtro: 'Envia un altre missatge',
      modalTxt: "Ja has enviat {n} missatges per al 29N. Comparteix-ho al teu estat o amb la teva gent perquè se n'hi sumin més.",
      compartirTxt: "{emoji} He arribat al nivell «{nivel}»! Ja he enviat {n} WhatsApps perquè la gent voti el 29N. El Front Ampli és el vot decisiu.\n\nSuma-t'hi tu també, és un moment: {enlace}",
      vueltaTitulo: 'Segona volta.', vueltaUna: 'Ja vas escriure a 1 persona.', vueltaVarias: 'Ja vas escriure a {n} persones.',
      vueltaHoy: 'Avui es vota: torna-los a escriure per assegurar-te que hi van. El missatge «{msg}» ja està preparat.',
      vueltaManana: "Demà es vota: torna-los a escriure per recordar-los-ho. El missatge «{msg}» ja està preparat.",
      sinConexion: 'Sense connexió: els teus enviaments es desen i es pujaran sols.',
      sinConexionComun: 'Sense connexió amb el comptador comú: els teus enviaments es desen i es pujaran sols.',
      toast: '+1 Gràcies per moure el vot!',
      sinNombre: 'Sense nom', volverEscribir: 'Tornar a escriure',
      histUna: 'Ja has escrit a 1 persona', histVarias: 'Ja has escrit a {n} persones',
      yaEscrito: '✔︎ Ja li vas escriure el {fecha}.', yaEscritoN: '✔︎ Ja li vas escriure el {fecha} ({n} vegades).',
    },
  },

  gl: {
    pagina: {
      title: 'O teu voto e 3 máis',
      description: 'Manda un WhatsApp a unha persoa que coñezas para que vote a Fronte Ampla o 29N e llelo pida a 3 máis. Escolle a mensaxe, pona ao teu xeito e suma no marcador de todo o equipo.',
      badge: 'O voto decisivo', h1: 'O teu voto e 3 máis', minimo: '(como mínimo)',
      sub: 'Manda un WhatsApp a unha persoa que coñezas para que vote a Fronte Ampla o 29N e llelo pida a outras tres. Mensaxe a mensaxe, así se move o voto.',
      totalLbl: 'WhatsApps enviados entre todas e todos',
      paso1: 'A quen lle escribes?', elegir: '📇 Escoller dos meus contactos', quitar: 'Quitar',
      nombreLbl: 'Nome da persoa', nombrePh: 'Nome (opcional): Uxía, tía Carme…',
      nombreNota: 'Ponse no saúdo da mensaxe e na túa lista. Só se garda no teu móbil.',
      paso2: 'Escolle unha mensaxe', chipsLbl: 'Mensaxes',
      paso3: 'Revísaa e pona ao teu xeito', textoLbl: 'Mensaxe', restaurar: 'Restaurar o orixinal',
      enviar: 'Enviar por WhatsApp',
      planB: '<b>Non se abriu WhatsApp?</b> A mensaxe xa está copiada: abre WhatsApp, escolle a persoa e mantén premido para <b>pegar</b>.',
      abrirApp: 'Abrir a app de WhatsApp',
      tuyoH: 'Os teus envíos', statL: 'WhatsApps enviados',
      histNota: 'Esta lista só se garda no teu móbil: non se envía a ningures.',
      borrarLista: 'Borrar a lista', seguro: 'Seguro?', siBorrar: 'Si, borrar', no: 'Non',
      modalKicker: 'Novo nivel!', compartirLogro: 'Compartir o meu logro', seguir: 'Seguir mandando mensaxes',
    },
    script: {
      locale: 'gl-ES',
      enviandoA: 'Enviando a: {nombre} (+{tel})', contacto: 'contacto', telInvalido: 'Ese contacto non ten un teléfono válido.',
      abrirAppIos: 'Probar coa ligazón web de WhatsApp', abrirAppPc: 'Abrir WhatsApp de escritorio',
      planBPc: '<b>Non se abriu WhatsApp?</b> A mensaxe xa está copiada: abre WhatsApp, escolle a persoa e pégaa con <b>Ctrl+V</b> (ou <b>⌘+V</b> no Mac).',
      caracteres: '{n} caracteres',
      cerrado: 'Os colexios xa pecharon. Grazas por cada mensaxe! 🧡',
      hoy: '🗳️ Hoxe vótase! Colexios abertos ata as 20:00',
      dia: 'día', dias: 'días', hora: 'hora', horas: 'horas', paraQueAbran: 'para que abran<br>os colexios o 29N',
      copiado: 'Copiada!', copiar: 'Copiar outra vez',
      niveles: ['Activaches o teu círculo', 'Activista do 29N', 'Voto decisivo'],
      empieza: 'Comeza: manda a túa primeira mensaxe', falta1: 'Fáltache 1 para {nivel}', faltanN: 'Fáltanche {n} para {nivel}',
      maximo: 'Nivel máximo: {nivel}', sigue: 'Segue sumando!',
      primerObj: 'Primeiro obxectivo', granObj: 'Gran obxectivo', sigObj: 'Seguinte obxectivo', faltan: 'Faltan {n}',
      cta1: 'Manda a túa primeira mensaxe', ctaOtro: 'Manda outra mensaxe',
      modalTxt: 'Xa mandaches {n} mensaxes para o 29N. Compárteo no teu estado ou coa túa xente para que se sumen máis.',
      compartirTxt: '{emoji} Cheguei ao nivel «{nivel}»! Xa mandei {n} WhatsApps para que a xente vote o 29N. A Fronte Ampla é o voto decisivo.\n\nSúmate ti tamén, é un momento: {enlace}',
      vueltaTitulo: 'Segunda volta.', vueltaUna: 'Xa lle escribiches a 1 persoa.', vueltaVarias: 'Xa lles escribiches a {n} persoas.',
      vueltaHoy: 'Hoxe vótase: volve escribirlles para asegurarte de que van. A mensaxe «{msg}» xa está preparada.',
      vueltaManana: 'Mañá vótase: volve escribirlles para lembrarllelo. A mensaxe «{msg}» xa está preparada.',
      sinConexion: 'Sen conexión: os teus envíos gárdanse e subirán sós.',
      sinConexionComun: 'Sen conexión co contador común: os teus envíos gárdanse e subirán sós.',
      toast: '+1 Grazas por mover o voto!',
      sinNombre: 'Sen nome', volverEscribir: 'Volver escribir',
      histUna: 'Xa lle escribiches a 1 persoa', histVarias: 'Xa lles escribiches a {n} persoas',
      yaEscrito: '✔︎ Xa lle escribiches o {fecha}.', yaEscritoN: '✔︎ Xa lle escribiches o {fecha} ({n} veces).',
    },
  },

  eu: {
    pagina: {
      title: 'Zure botoa eta 3 gehiago',
      description: 'Bidali WhatsApp bat ezagutzen duzun pertsona bati, azaroaren 29an Fronte Zabalari botoa eman diezaion eta beste 3ri gauza bera eska diezaien. Aukeratu mezua, egokitu zure erara eta gehitu talde osoaren markagailura.',
      badge: 'Boto erabakigarria', h1: 'Zure botoa eta 3 gehiago', minimo: '(gutxienez)',
      sub: 'Bidali WhatsApp bat ezagutzen duzun pertsona bati, azaroaren 29an Fronte Zabalari botoa eman diezaion eta beste hiruri gauza bera eska diezaien. Mezuz mezu, horrela mugitzen da botoa.',
      totalLbl: 'Guztion artean bidalitako WhatsAppak',
      paso1: 'Nori idazten diozu?', elegir: '📇 Aukeratu nire kontaktuetatik', quitar: 'Kendu',
      nombreLbl: 'Pertsonaren izena', nombrePh: 'Izena (aukerakoa): Ane, Miren izeba…',
      nombreNota: 'Mezuaren agurrean eta zure zerrendan jartzen da. Zure mugikorrean bakarrik gordetzen da.',
      paso2: 'Aukeratu mezu bat', chipsLbl: 'Mezuak',
      paso3: 'Berrikusi eta egokitu zure erara', textoLbl: 'Mezua', restaurar: 'Jatorrizkoa berreskuratu',
      enviar: 'Bidali WhatsApp bidez',
      planB: '<b>Ez da WhatsApp ireki?</b> Mezua kopiatuta dago: ireki WhatsApp, aukeratu pertsona eta sakatu luze <b>itsasteko</b>.',
      abrirApp: 'Ireki WhatsApp aplikazioa',
      tuyoH: 'Zure bidalketak', statL: 'Bidalitako WhatsAppak',
      histNota: 'Zerrenda hau zure mugikorrean bakarrik gordetzen da: ez da inora bidaltzen.',
      borrarLista: 'Ezabatu zerrenda', seguro: 'Ziur?', siBorrar: 'Bai, ezabatu', no: 'Ez',
      modalKicker: 'Maila berria!', compartirLogro: 'Partekatu nire lorpena', seguir: 'Jarraitu mezuak bidaltzen',
    },
    script: {
      locale: 'eu-ES',
      enviandoA: 'Hartzailea: {nombre} (+{tel})', contacto: 'kontaktua', telInvalido: 'Kontaktu horrek ez du telefono baliozkorik.',
      abrirAppIos: 'Saiatu WhatsAppen web-estekarekin', abrirAppPc: 'Ireki mahaigaineko WhatsApp',
      planBPc: '<b>Ez da WhatsApp ireki?</b> Mezua kopiatuta dago: ireki WhatsApp, aukeratu pertsona eta itsatsi <b>Ctrl+V</b> sakatuta (edo <b>⌘+V</b> Mac-en).',
      caracteres: '{n} karaktere',
      cerrado: 'Hauteslekuak itxi dira. Eskerrik asko mezu bakoitzagatik! 🧡',
      hoy: '🗳️ Gaur bozkatzen da! Hauteslekuak 20:00ak arte zabalik',
      dia: 'egun', dias: 'egun', hora: 'ordu', horas: 'ordu', paraQueAbran: 'hauteslekuak<br>azaroaren 29an zabaldu arte',
      copiado: 'Kopiatuta!', copiar: 'Kopiatu berriro',
      niveles: ['Zirkulua martxan', '29Nko aktibista', 'Boto erabakigarria'],
      empieza: 'Hasi: bidali zure lehen mezua', falta1: '{nivel} mailarako 1 falta zaizu', faltanN: '{nivel} mailarako {n} falta zaizkizu',
      maximo: 'Gehienezko maila: {nivel}', sigue: 'Jarraitu batzen!',
      primerObj: 'Lehen helburua', granObj: 'Helburu handia', sigObj: 'Hurrengo helburua', faltan: '{n} falta dira',
      cta1: 'Bidali zure lehen mezua', ctaOtro: 'Bidali beste mezu bat',
      modalTxt: 'Dagoeneko {n} mezu bidali dituzu azaroaren 29rako. Partekatu zure egoeran edo zure jendearekin, gehiago batu daitezen.',
      compartirTxt: '{emoji} «{nivel}» mailara iritsi naiz! Dagoeneko {n} WhatsApp bidali ditut jendeak azaroaren 29an bozka dezan. Fronte Zabala da boto erabakigarria.\n\nBatu zu ere, momentu bat da: {enlace}',
      vueltaTitulo: 'Bigarren itzulia.', vueltaUna: 'Dagoeneko pertsona bati idatzi zenion.', vueltaVarias: 'Dagoeneko {n} pertsonari idatzi zenien.',
      vueltaHoy: 'Gaur bozkatzen da: idatzi berriro, joaten direla ziurtatzeko. «{msg}» mezua prest dago.',
      vueltaManana: 'Bihar bozkatzen da: idatzi berriro, gogorarazteko. «{msg}» mezua prest dago.',
      sinConexion: 'Konexiorik gabe: zure bidalketak gordeta daude eta berez igoko dira.',
      sinConexionComun: 'Kontagailu komunarekin konexiorik gabe: zure bidalketak gordeta daude eta berez igoko dira.',
      toast: '+1 Eskerrik asko botoa mugitzeagatik!',
      sinNombre: 'Izenik gabe', volverEscribir: 'Idatzi berriro',
      histUna: 'Dagoeneko pertsona bati idatzi diozu', histVarias: 'Dagoeneko {n} pertsonari idatzi diezu',
      yaEscrito: '✔︎ Dagoeneko idatzi zenion: {fecha}.', yaEscritoN: '✔︎ Dagoeneko idatzi zenion: {fecha} ({n} aldiz).',
    },
  },
};

/** Rellena {clave} con los valores dados. */
export function f(plantilla: string, valores: Record<string, string | number>): string {
  return plantilla.replace(/\{(\w+)\}/g, (m, k: string) => (k in valores ? String(valores[k]) : m));
}
