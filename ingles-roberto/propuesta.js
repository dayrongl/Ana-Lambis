// Propuesta reestructurada del Plan de Área de Inglés – Malla etnocurricular Preescolar a Undécimo
// Estructura inspirada en la propuesta reestructurada de Lengua Castellana de la IE Puerto Rey.
// Uso: node propuesta.js salida.docx
const L = require('./lib');
const G = require('./grados');
const { d, P, C, B, SP, cell, CFG } = L;
// Registro de títulos para reutilizar bloques en el documento integrado (final.js)
const MARKS = [];
let CUR = null;
const RN = t => (global.PROP_RENAME && global.PROP_RENAME(t)) || t;
const H1 = t => { if (CUR) MARKS.push({ t, lvl: 1, sec: CUR.name, i: CUR.arr.length }); return L.H1(RN(t)); };
const H2 = t => { if (CUR) MARKS.push({ t, lvl: 2, sec: CUR.name, i: CUR.arr.length }); return L.H2(RN(t)); };
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, ShadingType, BorderStyle, VerticalAlign, PageNumber } = d;
const fs = require('fs'), path = require('path');

const AZ = "1F4E79", AZ2 = "2E75B6", GRIS = "EDEDED", VCL = "EEF3E2", ACL = "E8F0F8";
const LOGO = path.join(__dirname, 'assets', 'logo_ie_puerto_rey.png');
const PER = ["I", "II", "III"];
const NOMBRE = ["TRANSICIÓN", "PRIMERO", "SEGUNDO", "TERCERO", "CUARTO", "QUINTO", "SEXTO", "SÉPTIMO", "OCTAVO", "NOVENO", "DÉCIMO", "UNDÉCIMO"];
const banda = i => i === 0 ? 't' : i <= 3 ? 'p1' : i <= 5 ? 'p2' : i <= 7 ? 's1' : i <= 9 ? 's2' : 'm';

// ---------- encabezado y pie (formato de la propuesta institucional) ----------
function header(total) {
  const lw = Math.round(total * 0.28), rw = total - lw;
  const nb = { style: BorderStyle.SINGLE, size: 6, color: "000000" };
  const bb = { top: nb, bottom: nb, left: nb, right: nb };
  const I = CFG.institucion;
  const t = (text, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text, font: o.font || "Arial", size: o.size || 13, bold: o.bold, italics: o.italics, color: o.color || AZ })] });
  const logo = fs.existsSync(LOGO) ? new d.ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 50, height: 53 } }) : new TextRun({ text: "[LOGO]", size: 16 });
  const c = (children, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: bb, verticalAlign: VerticalAlign.CENTER, margins: { left: 80, right: 80, top: 30, bottom: 30 }, children, columnSpan: o.span });
  const s = (text) => new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text, font: "Arial", size: 13, bold: true })] });
  return [new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: [lw, rw], rows: [
    new TableRow({ children: [c([new Paragraph({ alignment: AlignmentType.CENTER, children: [logo] })], lw),
      c([t(I.nombre, { font: "Georgia", size: 28, bold: true, italics: true, color: "000000" }), t(`“${I.lema}”`, { bold: true }), t(`NIT. ${I.nit}  ·  ${I.resolucion}`, { bold: true }), t(`${I.direccion} · Cartagena de Indias`, { size: 12 })], rw)] }),
    new TableRow({ children: [c([s(global.PROP_VERSION || "Versión: PROPUESTA")], lw), c([s(`${global.PROP_VIGENCIA || "Vigencia propuesta: 2026"}   |   Código DANE: ${I.dane}`)], rw)] }),
  ] })];
}
const footer = () => [new Paragraph({ alignment: AlignmentType.CENTER, children: [
  new TextRun({ text: `Institución Educativa Puerto Rey  •  ${global.PROP_PIE || "Propuesta de reestructuración curricular 2026 – Inglés"}  •  Página `, font: "Arial", size: 14, color: "7F7F7F" }),
  new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 14, color: "7F7F7F" })] })];

const nota = t => new Paragraph({ spacing: { before: 60, after: 120 }, children: L.runs(t, { size: 16, italics: true, color: "404040" }) });
const sub = t => new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: t, font: "Arial", size: 21, italics: true, color: AZ2 })] });
const tb = (h, rows, prop, o = {}) => L.table(h, rows, prop, { headFill: o.headFill || AZ, firstBold: o.firstBold, ...o });

// ---------- estándares sintetizados por banda y componente (Guía 22 / Currículo Sugerido) ----------
const COMP = ["ESCUCHA (Listening)", "LECTURA (Reading)", "ESCRITURA (Writing)", "MONÓLOGOS (Spoken production)", "CONVERSACIÓN (Spoken interaction)", "INTERCULTURALIDAD Y TERRITORIO (transversal)"];
const EST = {
  t: ["Reconoce sonidos, palabras y expresiones del inglés en canciones, rondas e instrucciones.", "Interpreta imágenes, cuentos ilustrados y rótulos con apoyo del docente.", "Se expresa gráficamente (dibujo, color, rótulos copiados) sobre lo que aprende.", "Canta, recita y nombra con palabras sueltas elementos de su entorno.", "Responde a saludos y preguntas muy sencillas con gestos y palabras.", "Valora su familia, su cultura y su territorio a través del juego y el canto."],
  p1: ["Sigue instrucciones y comprende palabras y frases muy sencillas con apoyo visual.", "Reconoce palabras y frases cortas en textos ilustrados.", "Copia y escribe palabras y frases cortas sobre su entorno.", "Describe con palabras y frases memorizadas personas, objetos y lugares.", "Responde preguntas sencillas sobre sí mismo y su entorno.", "Reconoce y respeta la diversidad de su comunidad."],
  p2: ["Comprende la idea general de textos orales cortos sobre temas familiares.", "Comprende textos cortos descriptivos y narrativos con apoyo de imágenes.", "Escribe oraciones y textos cortos sobre su vida y su comunidad.", "Describe con oraciones simples personas, rutinas y lugares.", "Participa en diálogos cortos e intercambia información personal.", "Reconoce elementos culturales propios y de otras culturas."],
  s1: ["Identifica ideas generales y específicas en textos orales sobre temas conocidos.", "Comprende relaciones de significado y secuencia en textos cortos.", "Escribe textos cortos que narran y describen hechos de su entorno.", "Hace presentaciones cortas y ensayadas sobre temas cotidianos.", "Participa en conversaciones cortas sobre temas familiares.", "Valora la identidad afrocolombiana y el patrimonio de su territorio."],
  s2: ["Comprende información clave en conversaciones y audios de la vida real.", "Aplica estrategias de lectura (predecir, skimming, scanning, inferir).", "Escribe narraciones, recomendaciones y textos de opinión sencillos.", "Expone de forma breve y preparada sobre temas de su comunidad.", "Intercambia opiniones, planes y experiencias.", "Analiza problemáticas de su territorio y propone acciones."],
  m: ["Identifica la intención del hablante y el punto de vista en textos orales.", "Analiza textos auténticos y la intención del autor; responde preguntas tipo Saber 11.", "Escribe textos expositivos y argumentativos con coherencia y cohesión.", "Sustenta opiniones, planes y proyectos.", "Participa en discusiones y debates formales preparados.", "Asume una postura crítica y propositiva frente a su territorio y el mundo."],
};
const TPL = {
  escucha: { t: "Escucha canciones, rondas e instrucciones y responde con movimiento (TPR) al vocabulario de: ", p1: "Reconoce en canciones, comandos y diálogos cortos el vocabulario de: ", p2: "Comprende textos orales cortos (audios, canciones, diálogos) con vocabulario de: ", s1: "Identifica información general y específica en audios y diálogos sobre: ", s2: "Comprende información clave y relaciones de causa-efecto en audios y conversaciones sobre: ", m: "Identifica propósito y punto de vista en audios, entrevistas y discusiones sobre: " },
  lectura: { t: "Interpreta imágenes, cuentos ilustrados y rótulos sobre «", p1: "Lee palabras y frases cortas apoyadas en imágenes sobre «", p2: "Lee textos cortos descriptivos o narrativos sobre «", s1: "Comprende la idea principal y detalles de textos cortos sobre «", s2: "Aplica estrategias de lectura (predicción, skimming, scanning, inferencia) en textos sobre «", m: "Analiza textos auténticos e infiere la intención del autor en textos sobre «" },
  escritura: { t: "Expresión gráfica (dibujo, color y rótulos copiados) y uso oral de: ", p1: "Copia y completa palabras y frases con: ", p2: "Escribe oraciones y párrafos cortos usando: ", s1: "Escribe textos cortos (descripciones, narraciones, mensajes) usando: ", s2: "Redacta textos de mediana extensión (narraciones, recomendaciones, opiniones) usando: ", m: "Redacta textos expositivos y argumentativos con coherencia y cohesión usando: " },
  monologo: { t: "Canta, recita y nombra con palabras sueltas elementos de «", p1: "Describe con palabras y frases memorizadas aspectos de «", p2: "Describe con oraciones simples y apoyo visual aspectos de «", s1: "Hace presentaciones cortas y ensayadas sobre «", s2: "Expone de forma breve y preparada, con opinión propia, sobre «", m: "Sustenta oralmente opiniones, propuestas y proyectos sobre «" },
  conv: { t: "Responde a saludos y preguntas sencillas con gestos y palabras en juegos de roles sobre «", p1: "Pregunta y responde con frases modelo en juegos y diálogos sobre «", p2: "Participa en diálogos cortos e intercambia información sobre «", s1: "Participa en conversaciones cortas y juegos de roles sobre «", s2: "Intercambia experiencias, planes y opiniones en conversaciones sobre «", m: "Participa en discusiones y debates formales preparados sobre «" },
};
const REC = {
  t: "Flashcards, canciones y rondas, títeres, objetos reales, semillas y conchas para contar, papel y colores.",
  p1: "Flashcards, canciones, cuentos ilustrados, carteleras bilingües, material reciclado y juegos.",
  p2: "Flashcards, cuentos, audios, carteleras bilingües, diccionario ilustrado, material de Colombia Bilingüe.",
  s1: "Textos 'Way to Go!' del MEN, guías, audios y videos, diccionario bilingüe, celular para grabar, carteleras.",
  s2: "Textos 'Way to Go!' (8°) y 'English, please!' (9°) del MEN, lecturas contextualizadas, audios, celular para grabar.",
  m: "Textos 'English, please!' del MEN, textos auténticos, simulacros tipo Saber 11, audios, computador o celular.",
};

// ---------- preguntas esenciales (una por grado y periodo) ----------
const PE = [
 ["¿Cómo saludamos y nombramos en inglés lo que hay en nuestra escuela, nuestra casa y nuestro cuerpo?", "¿Cómo presentamos a nuestra familia y nuestros juguetes con colores y números en inglés?", "¿Qué frutas y animales de Puerto Rey podemos nombrar y cantar en inglés?"],
 ["¿Cómo me presento y saludo a mis amigos en inglés?", "¿Cómo describo mi cuerpo, mi familia y los transportes de mi vereda?", "¿Cómo contamos los juguetes y los animales de nuestro patio?"],
 ["¿Cómo digo quién soy y cómo me siento?", "¿Qué vive en la ciénaga y el manglar, y cómo lo nombro en inglés?", "¿Qué comemos en Puerto Rey y cómo es mi día?"],
 ["¿Quiénes forman mi familia y qué historia cuentan nuestros apellidos?", "¿Cómo es mi casa y qué sé hacer?", "¿Qué se cultiva y qué animales hay en las fincas de Puerto Rey?"],
 ["¿Cómo describo a las personas y lo que sienten?", "¿Qué compramos y vestimos en nuestra comunidad?", "¿Cómo es un día de trabajo en mi comunidad?"],
 ["¿Qué lugares y oficios hacen única a mi comunidad?", "¿Qué nos gusta hacer y con qué frecuencia?", "¿Qué historias del pasado cuentan nuestros mayores?"],
 ["¿Quién soy y qué raíces compartimos como comunidad afrocolombiana?", "¿Cómo influyen las rutinas, el clima y los hábitos en nuestra salud?", "¿Cómo describimos y cuidamos nuestra escuela y nuestro entorno?"],
 ["¿Qué hacen las personas de mi comunidad cada día?", "¿Cómo narramos experiencias y vidas que nos inspiran?", "¿En qué se parecen y se diferencian los lugares del Caribe?"],
 ["¿Qué historias guarda la memoria de Puerto Rey?", "¿Qué recomendaciones y planes mejoran la salud de mi comunidad?", "¿Qué ha hecho nuestra comunidad para conservar su patrimonio?"],
 ["¿Cuáles son nuestros derechos y cómo expresamos nuestras opiniones con respeto?", "¿Qué causas y consecuencias tienen los cambios de nuestro territorio?", "¿Qué podemos hacer para transformar nuestra comunidad?"],
 ["¿Cómo explica la historia de la diáspora africana nuestra identidad diversa?", "¿Cómo usamos el inglés para ofrecer un turismo comunitario responsable?", "¿Qué necesito para construir mi proyecto de vida y prepararme para Saber 11?"],
 ["¿Cómo narramos en inglés la memoria histórica de Puerto Rey?", "¿Cómo argumentamos para defender soluciones a los problemas del territorio?", "¿Cómo mostramos al mundo la cultura de Puerto Rey y demostramos lo aprendido?"],
];

// ---------- decisiones curriculares por grado (contraste con el plan fuente del docente) ----------
const DEC = [
 "Se conservan los temas del plan fuente (saludos, mi escuela, mi casa, mi cuerpo, vocales, colores, juguetes, familia, números 1–10, frutas y animales de granja). El inglés se trabaja como sensibilización oral, desde las actividades rectoras (juego, arte, literatura y exploración del medio), sin lectura ni escritura formal en inglés.",
 "Se conservan saludos, familia, útiles escolares, comandos, cuerpo, opuestos, colores, transportes, números, juguetes y animales domésticos. Se añaden los transportes propios de la vereda (mototaxi, lancha, burro) y los animales del manglar.",
 "Se conservan saludos, I am / he is / she is, la escuela, el cuerpo, plurales, familia, colores, animales acuáticos, números, comida y acciones diarias. Se corrige la escritura de algunos temas («Theese» → «These», «I Drinks» → «I drink») y se integra la gastronomía local.",
 "Se conservan presentación, objetos del salón, familia, casa, juguetes, colores, can/can't, cumpleaños, mascotas, preposiciones y la finca. La progresión de números se amplía (1–50) y el presente progresivo («I am …ing») se introduce de forma oral y con modelos.",
 "Se reconstruye la malla de 4.°, porque en el plan fuente la tabla de 4.° quedó mezclada con la de 5.°. Se conservan familia, sentimientos, cuerpo, números, cara, ropa, frutas y verduras, rutina y vacaciones, y se ordenan en tres periodos.",
 "Se conservan nuevos amigos, pertenencias, posesivos, demostrativos, have/has, la ciudad, there is/are, preposiciones, oficios, habilidades, deportes, el universo, la hora y el clima. Se agregan narraciones sencillas en pasado (was/were y verbos regulares) para cumplir el DBA de 5.° de narrar un evento.",
 "Se conservan saludos, pronombres, to be, artículos, demostrativos, nacionalidades, apariencia física, presente simple y progresivo, preposiciones de tiempo, Wh- questions, clima, calendario, there is/are y números. Se organizan en los módulos del Currículo Sugerido (Democracia y paz, Salud, Sostenibilidad).",
 "Se conservan rutinas, do/does, contables e incontables, can, was/were, la hora, pasado simple, pronombres objeto, posesivos, adjetivos, comparativos y superlativos. El pasado se distribuye de forma progresiva: regulares en el II periodo e irregulares en el III.",
 "Se conservan los tiempos del presente y del pasado, adverbios de frecuencia, pronombres posesivos, modales, comparativos, futuro y presente perfecto. El presente perfecto continuo y el pasado perfecto se trabajan de manera receptiva (introducción), coherente con el nivel B1.1.",
 "Se conservan el repaso de tiempos, modales, comparativos, presente perfecto, like/love/hate, preposiciones y adverbios de tiempo, participio, pasado perfecto, primer condicional y voz pasiva. Se eliminan las repeticiones literales (los DBA de 9.° aparecen dos veces en el plan fuente) y se añaden conectores para resumir y argumentar.",
 "Se conservan los tiempos verbales, preposiciones, phrasal verbs, imperativos, conectores de secuencia y el primer condicional. Se sustituyen contenidos de nivel A1 del plan fuente (frutas, números 1 a 100) por vocabulario de turismo, servicio y proyecto de vida, propio de B1.2.",
 "Se conservan el repaso gramatical para Saber 11, tag questions, adverbios de frecuencia, comparativos, imperativos y el taller ICFES. Los temas de nivel A1 (artículos, plurales, there is/are) pasan a repaso rápido, y se añaden argumentación, voz pasiva, condicionales y reported speech, propios de B1.2.",
];

// ---------- inventario temático del plan fuente (trazabilidad) ----------
const FUENTE = [
 ["Greetings / farewells; my school; my house; my body.", "Vowels; colors; toys; my family; numbers 1–10.", "Fruits; farm animals."],
 ["My friends: greetings, What is your name? My name is…; I love my family: family album, this is my house; my school: school objects, What is this?, commands.", "My body: parts of the body, commands; we are different: opposites; fruits and colors: What color is…?; transportation.", "Numbers and toys: 1–10, doll, car, ball; animals: domestic animals."],
 ["My friends: greetings, I am… he/she is…, What is your name?; my school: What is this? This is a…, commands; my body: parts of the body, plurals.", "My family: This is… / These are…; nature and colors: What color is…?; animals: aquatic animals; numbers 1–10.", "Food: I eat / I drink; my day: daily actions, actions I do at home."],
 ["My day: I am…, What's your name? What's his/her name?, greetings; my classroom: What is this/that?, commands; my family: This is… / These are…, he is… / she is…", "My house: parts of the house, numbers 1–10, there is/there are; my toys; colors: What color is/are…?; can/can't; happy birthday: Are you…? Is he/she/it…? How old are you?", "My pets: in the… / out of the…, Where is…?, I have… / Do you have…?; the farm: actions, I am …ing."],
 ["My family: I am…/you are…/he is/she is…; my feelings: Are you…? Is he/she…?; I have a body; numbers.", "My face: opposites, he/she/it has…; my clothes: prepositions, there is/are; numbers 20–40; fruit and vegetables: I like / I don't like, Do you like…?, he/she likes…", "Daily routine: actions, numbers 40–100; vacation: actions, questions, months of the year."],
 ["New friends: I am…/we are…, he/she is…/they are…, questions with be; my belongings: my/your/his/her, this/that/these/those, he/she has… / doesn't have…; around town: there is/are, prepositions, Where is…?", "Jobs: I work / he works; my skills: I can / I can't, Can you…?; sports: What are you doing? What is he/she doing?, Yesterday, I played…", "The universe: shapes, numbers 0–1,000; time and weather: the weather, celebrations, telling time, What time is it?, time and schedule."],
 ["Greetings and useful phrases; subject pronouns; verb to be; simple present; a/an/the; fruits; colors; physical appearance; countries and nationalities; classroom objects; this/that/these/those; What is this/that?; parts of the house.", "Prepositions of time; Wh- questions; adjectives; present progressive; animals; the weather; days of the week; months of the year; numbers 1–100.", "Prepositions of place; there is/there are; ordinal numbers 1st–20th; cardinal numbers."],
 ["Daily routines; simple present; present progressive; auxiliaries do/does; countable and uncountable nouns; verb can; was/were; cardinal and ordinal numbers.", "What time is it?; animals; simple past; object pronouns; possessive adjectives; demonstrative adjectives; adjectives (beautiful, long, rich).", "Regular and irregular verbs; comparative and superlative adjectives; English Day."],
 ["Simple present; simple past; regular and irregular verbs; present progressive; past progressive; adverbs of frequency; possessive pronouns; prepositions.", "Modal verbs can, could, would; comparatives and superlatives; future (will – going to); reading comprehension.", "Present perfect; present perfect continuous; past perfect."],
 ["Simple present; simple past; future will and going to; modal verbs can, could, be able to; comparatives and superlatives; present perfect; like/dislike, love and hate.", "Prepositions of time; adverbs of time; past participle; past perfect; first conditional; possessive adjectives.", "Passive voice; English Day."],
 ["Simple present; do/does; present progressive; simple past (regular and irregular verbs); past progressive; prepositions; food; fruits; numbers 1–100.", "Phrasal verbs; prepositions; imperatives and commands; sequence connectors (first, and, after that, finally); first conditional.", "English Day."],
 ["Simple present; simple past; regular and irregular verbs; auxiliary did; past progressive; future will / going to; verb to be; object pronouns; possessive adjectives; articles; plural nouns; prepositions of time; there is/are – there was/were.", "Tag questions; adverbs of frequency; comparatives and superlatives; imperatives.", "ICFES workshop; English Day."],
];

// ---------- malla por grado y periodo ----------
function malla(gi, k) {
  const g = G[gi], p = g.p[k], b = banda(gi), W = L.CW;
  const tema = p.u.includes(':') ? p.u.split(':').slice(1).join(':').trim() : p.u.split('–')[0].trim();
  const pr = [1.55, 1.35, 1.15, 2.0, 1.55, 1.05]; const sum = pr.reduce((a, c) => a + c);
  const w = pr.map(x => Math.floor(W * x / sum)); w[5] += W - w.reduce((a, c) => a + c);
  const H = ["ESTÁNDAR", "DBA", "PREGUNTAS ESENCIALES", "APRENDIZAJES", "EVIDENCIAS DE APRENDIZAJE", "RECURSOS"];
  const apr = [
    TPL.escucha[b] + p.voc,
    TPL.lectura[b] + tema + "».",
    TPL.escritura[b] + p.gram,
    TPL.monologo[b] + tema + "».",
    TPL.conv[b] + tema + "». Actitud: " + p.ser,
    p.etno,
  ];
  const sz = 15;
  const mk = (content, wi, o = {}) => new TableCell({ width: { size: wi, type: WidthType.DXA }, rowSpan: o.rs, verticalAlign: VerticalAlign.TOP,
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: "808080" }, bottom: { style: BorderStyle.SINGLE, size: 4, color: "808080" }, left: { style: BorderStyle.SINGLE, size: 4, color: "808080" }, right: { style: BorderStyle.SINGLE, size: 4, color: "808080" } },
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: "auto" } : undefined, margins: { top: 50, bottom: 50, left: 80, right: 80 },
    children: content.map(t => t instanceof Paragraph ? t : new Paragraph({ spacing: { after: 30 }, alignment: o.center ? AlignmentType.CENTER : AlignmentType.LEFT, children: L.runs(t, { size: sz, bold: o.bold }) })) });
  const it = t => new Paragraph({ spacing: { after: 30 }, children: [new TextRun({ text: t, font: "Arial", size: sz, italics: true })] });
  const rows = [new TableRow({ tableHeader: true, children: H.map((h, i) => mk([h], w[i], { bold: true, fill: GRIS, center: true })) })];
  for (let r = 0; r < 6; r++) {
    const cells = [mk([`**${COMP[r]}**`, EST[b][r]], w[0], { fill: VCL })];
    if (r === 0) {
      cells.push(mk(["Resultado institucional propuesto:", ...p.dba.split(/(?=DBA \d)/).map(s => s.trim()), it("Correspondencia con DBA oficiales: verificar redacción literal.")], w[1], { rs: 6, fill: ACL }));
      cells.push(mk([PE[gi][k]], w[2], { rs: 6 }));
    }
    cells.push(mk([apr[r]], w[3]));
    if (r === 0) {
      cells.push(mk(["**EVIDENCIA OBSERVABLE**", `${p.saber} ${p.hacer}`, "**PRODUCTO SIGNIFICATIVO**", p.evid], w[4], { rs: 6 }));
      cells.push(mk([REC[b]], w[5], { rs: 6 }));
    }
    rows.push(new TableRow({ cantSplit: true, children: cells }));
  }
  return [
    new Paragraph({ pageBreakBefore: !(gi === 0 && k === 0), alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: `MALLA ETNOCURRICULAR    ·    GRADO: ${NOMBRE[gi]}`, font: "Arial", bold: true, size: 22 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: `PERÍODO: ${PER[k]}   |   ${tema}   ·   Nivel esperado: ${g.nivel}   ·   ${g.horas} h/semana`, font: "Arial", bold: true, size: 19 })] }),
    new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w, rows }),
    nota(`Fuente temática institucional: Plan de Área de Inglés del docente (documento fuente; contenidos del ${PER[k]} periodo, ${gi === 0 ? 'Preescolar' : 'grado ' + NOMBRE[gi].toLowerCase()}). Se integran ajustes de progresión, nivel MCER y componente etnoeducativo.`),
  ];
}

// =================== SECCIÓN 1 (vertical) ===================
L.setOrientation('portrait');
const s1 = [];
CUR = { name: 's1', arr: s1 };
const a = (...x) => x.flat(Infinity).forEach(e => s1.push(e));
a(SP(), C("PLAN DE ÁREA DE HUMANIDADES – IDIOMA EXTRANJERO: INGLÉS", { bold: true, size: 36, color: AZ }),
  C("MALLA ETNOCURRICULAR · PREESCOLAR A UNDÉCIMO", { bold: true, size: 24 }),
  C("Propuesta reorganizada en el formato institucional de Puerto Rey", { italics: true, size: 21 }),
  C("Versión de trabajo para revisión, concertación y aprobación institucional", { bold: true, size: 20, color: AZ2 }), SP());
a(H1("IDENTIFICACIÓN INSTITUCIONAL"));
a(tb(null, [
  ["Institución", CFG.institucion.nombre],
  ["Ubicación", "Vereda Puerto Rey, Anillo Vial, corregimiento de La Boquilla, Cartagena de Indias (Bolívar)"],
  ["Carácter y enfoque", "Oficial · Etnoeducativo · Modalidad académica"],
  ["Área", "Humanidades – Idioma extranjero: Inglés"],
  ["Docente responsable", `${CFG.docente.nombre} – ${CFG.docente.titulo}`],
  ["Cobertura curricular propuesta", "Preescolar (Transición) · Primero a Undécimo · Tres periodos por grado (36 unidades)"],
], [1, 2.4], { firstBold: true }));
a(nota("**Nota de control:** los estándares y DBA de esta malla se presentan como resultados institucionales propuestos, redactados a partir de la Guía 22 y los DBA de Inglés del MEN. No son citas literales: deben cotejarse con los documentos oficiales antes de su aprobación. El código DANE se toma de los documentos institucionales y debe confirmarse con secretaría."));

a(H1("Presentación"));
a(sub("Documento de trabajo para fortalecer una trayectoria de aprendizaje del inglés coherente de Transición a 11.º"));
a(P("Esta propuesta reorganiza los aprendizajes del «Plan de Área de Inglés» elaborado por el docente, sin perder los temas reconocibles en sus mallas de Preescolar a Undécimo. Para cada grado y periodo presenta una malla etnocurricular en el formato institucional, con las columnas Estándar, DBA, Preguntas esenciales, Aprendizajes, Evidencias de aprendizaje y Recursos. Cada malla está organizada por las cinco habilidades de la Guía 22 (escucha, lectura, escritura, monólogos y conversación) y un componente transversal de interculturalidad y territorio."));
a(P("Los contenidos gramaticales del plan fuente se conservan, pero dejan de ser el centro del currículo: se convierten en herramientas para comunicarse sobre temas significativos de la vida en Puerto Rey, La Boquilla y la Ciénaga de la Virgen. Antes de adoptarla, el área debe cotejar los enunciados con los DBA oficiales, el PEI, el SIEE y la intensidad horaria vigente."));
a(H2("Contenido del documento"));
["I. Diagnóstico y decisiones de mejora", "II. Enfoque curricular, metodológico y de evaluación", "III. Trayectoria de aprendizaje de Transición a grado 11", "IV. Mallas etnocurriculares por grado y por periodo (36 unidades)", "V. Evaluación, inclusión, recursos y proyectos integradores", "VI. Anexo: inventario temático del plan fuente (Preescolar–Once)", "VII. Referentes y lista de verificación antes de aprobación"].forEach(t => a(B(t)));
a(H2("Alcance e interpretación"));
a(P("En Colombia la educación preescolar puede ofrecer prejardín, jardín y transición. La institución atiende el grado de Transición, por eso la malla de Preescolar se formula para ese grado; al final se incluyen orientaciones para prejardín y jardín, por si la institución llega a ofrecerlos. En preescolar el inglés se trabaja como sensibilización oral y lúdica: no implica alfabetización formal en inglés."));

a(H1("I. Diagnóstico y decisiones de mejora"));
[
 "**Progresión real.** En el plan fuente, el presente simple y el pasado simple abren el I periodo de casi todos los grados de 6.° a 11.°. En la propuesta cada tema se introduce, se amplía o se consolida según el grado, y se indica su función comunicativa.",
 "**Equilibrio entre habilidades.** El plan fuente organiza los contenidos como listas gramaticales y de vocabulario. La propuesta organiza cada periodo por las cinco habilidades de la Guía 22 y define aprendizajes observables para cada una.",
 "**Alineación con el MCER.** Las metas se ajustan a los niveles esperados: A1 en 1.°–3.°, A2.1 en 4.°–5.°, A2.2 en 6.°–7.°, B1.1 en 8.°–9.° y B1.2 en 10.°–11.°. Los temas de nivel A1 que aparecían en 10.° y 11.° pasan a repaso.",
 "**Identidad etnoeducativa.** Cada malla incorpora el territorio y la cultura afrocaribe: la ciénaga y los manglares, la pesca, la agricultura, la memoria de la caza de cangrejos y del tejido de esteras de enea, la música, la gastronomía, la Ley 70 y la Cátedra de Estudios Afrocolombianos.",
 "**Evidencias pertinentes.** Cada periodo tiene una evidencia observable y un producto significativo (infografías, biografías, folletos, juegos de roles grabados, ensayos, debates), articulados con el proyecto «Puerto Rey Speaks English» y el English Day.",
 "**Consistencia editorial del plan fuente.** Hay que corregir errores de digitación («PEERIODO», «PERIODOO», «BELONGINS», «Oposites», «Theese», «noven0»). Además, la tabla de 4.° quedó mezclada con la de 5.°, los DBA de 9.° aparecen dos veces y la bibliografía cita «internet (buscador Google)» y «YouTube» en lugar de referencias formales.",
].forEach(t => a(P(t)));
a(H2("Correcciones lingüísticas y curriculares relevantes"));
[
 "«Simple present progressive» y «simple past progressive» (10.°) deben denominarse **present progressive** y **past progressive**.",
 "La metodología del plan fuente combina el enfoque comunicativo con el método de gramática-traducción como método principal. Se propone el **enfoque comunicativo y el aprendizaje basado en tareas y proyectos**; la traducción se usa solo como estrategia de apoyo.",
 "En Transición no se exige lectura ni escritura formal en inglés: se privilegian la escucha, el canto, el juego y el movimiento (TPR), de acuerdo con las actividades rectoras del preescolar.",
 "El presente perfecto continuo y el pasado perfecto (8.°) superan el nivel esperado: se trabajan de forma receptiva y se consolidan en 9.° y 10.°.",
 "Los libros del MEN se citan con su nombre: **Way to Go!** (6.° a 8.°) y **English, please!** (9.° a 11.°).",
 "El marco contextual debe describir a Puerto Rey como una vereda rural del corregimiento de La Boquilla, en tierra firme junto a la Ciénaga de la Virgen. No es una isla ni una zona netamente turística.",
 "La estructura de tres periodos debe conciliarse con el calendario académico, el SIEE y la intensidad horaria aprobada por el Consejo Académico.",
].forEach(t => a(B(t)));

a(H1("II. Enfoque curricular, metodológico y de evaluación"));
a(H2("Propósito general"));
a(P("Desarrollar de forma progresiva la competencia comunicativa en inglés (lingüística, pragmática y sociolingüística) para que los estudiantes comprendan y produzcan textos orales y escritos sobre su vida, su comunidad y el mundo. Se busca que valoren su identidad afrocolombiana y su territorio, que se comuniquen con personas de otras culturas y que accedan a mejores oportunidades académicas y laborales."));
a(H2("Ejes permanentes del área"));
[
 "**Escucha (Listening):** comprender instrucciones, canciones, diálogos, audios y discursos, desde el vocabulario aislado hasta la intención del hablante.",
 "**Lectura (Reading):** comprender textos ilustrados, descriptivos, narrativos, informativos y argumentativos con estrategias de lectura y preguntas tipo Saber.",
 "**Escritura (Writing):** producir desde rótulos y frases hasta textos argumentativos, con planeación, borradores, revisión y publicación.",
 "**Monólogos (Spoken production):** describir, narrar, exponer y sustentar, con preparación previa y progresiva autonomía.",
 "**Conversación (Spoken interaction):** saludar, preguntar, intercambiar información y opiniones, negociar y debatir con respeto.",
 "**Interculturalidad y territorio (transversal):** reconocer y valorar la cultura afrocaribe de Puerto Rey en diálogo con otras culturas del mundo.",
].forEach(t => a(P(t)));
a(H2("Estrategias didácticas transversales"));
a(P("Diagnóstico inicial; Respuesta Física Total (TPR) y aprendizaje lúdico en Preescolar y primaria; presentación–práctica–producción y aprendizaje basado en tareas; proyectos de aula con producto por periodo; lectura con antes, durante y después; producción escrita por borradores; juegos de roles y simulaciones (turismo, salud, entrevistas); uso de canciones y ritmos afrocaribeños; investigación en la comunidad con sabedores y familias; uso de TIC y celular para grabar cuando sea posible, con alternativas sin internet; English Day institucional."));
a(H2("Evaluación"));
a(P("Evaluación continua, formativa y basada en producciones observables de las cinco habilidades: pruebas orales y escritas, rúbricas de producción, portafolio, autoevaluación y coevaluación. En 9.° a 11.° se suman simulacros tipo Saber. La escala y los porcentajes corresponden al SIEE institucional (Decreto 1290 de 2009); como referencia se sugiere Saber 35 %, Hacer 40 %, Ser 15 % y auto/coevaluación 10 %."));

a(H1("III. Trayectoria de aprendizaje de Transición a Once"));
a(H2("Espacios comunes en cada grado"));
a(P("En cada periodo: al menos una tarea comunicativa completa (preparación, práctica, producción y socialización); un producto del proyecto «Puerto Rey Speaks English»; una lectura o audio contextualizado en el territorio; registro en el portafolio. En el III periodo, la presentación en el English Day."));
a(tb(["Grado o ciclo", "Nivel esperado", "Énfasis de la trayectoria"], [
  ["Transición", "Pre-A1", "Sensibilización: sonidos, canciones, rondas, juego y vocabulario del entorno."],
  ["1.°–3.°", "A1", "Vocabulario y frases para presentarse, describir y seguir instrucciones; lectura de palabras y frases."],
  ["4.°–5.°", "A2.1", "Oraciones simples, textos cortos descriptivos y narrativos, rutinas, gustos y lugares de la comunidad."],
  ["6.°–7.°", "A2.2", "Conversaciones cortas, descripciones y narraciones de experiencias, rutinas, salud y comparación de lugares."],
  ["8.°–9.°", "B1.1", "Estrategias de lectura, recomendaciones, planes, causa-efecto, opinión y propuestas para la comunidad."],
  ["10.°–11.°", "B1.2", "Textos expositivos y argumentativos, turismo comunitario, debate formal y preparación Saber 11."],
], [1, 0.8, 3.6], { firstBold: true }));
a(H1("Decisiones curriculares por grado"));
DEC.forEach((t, i) => a(P(`**${NOMBRE[i]}:** ${t}`)));
a(nota("Estructura institucional de cada malla: ESTÁNDAR | DBA | PREGUNTAS ESENCIALES | APRENDIZAJES | EVIDENCIAS DE APRENDIZAJE | RECURSOS. Las filas corresponden a las habilidades de la Guía 22 y al componente intercultural."));

// =================== SECCIÓN 2 (horizontal): mallas ===================
L.setOrientation('landscape');
const s2 = [];
s2.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: "IV. MALLA ETNOCURRICULAR POR GRADOS Y PERÍODOS", font: "Arial", bold: true, size: 26, color: AZ })] }));
G.forEach((g, gi) => g.p.forEach((p, k) => malla(gi, k).forEach(e => s2.push(e))));

// =================== SECCIÓN 3 (vertical) ===================
L.setOrientation('portrait');
const s3 = [];
CUR = { name: 's3', arr: s3 };
const c3 = (...x) => x.flat(Infinity).forEach(e => s3.push(e));
c3(H1("V. Orientaciones para implementar la malla"));
c3(H2("Evaluación diagnóstica y seguimiento"));
[
 "**Transición:** registro cualitativo de la respuesta a canciones, instrucciones y vocabulario; participación en juegos y rondas; observación del desarrollo.",
 "**1.°–3.°:** reconocimiento oral de vocabulario, seguimiento de instrucciones, lectura de palabras y frases con imagen, copia y rotulación.",
 "**4.°–5.°:** comprensión de textos cortos, respuesta a preguntas qué/quién/cuándo/dónde, escritura de oraciones y diálogos cortos.",
 "**6.°–7.°:** comprensión de ideas generales y específicas, narración de experiencias, presentaciones cortas y conversaciones guiadas.",
 "**8.°–9.°:** estrategias de lectura, causa-efecto, recomendaciones, resumen, exposición breve y opinión.",
 "**10.°–11.°:** lectura crítica de textos auténticos, ensayo argumentativo, debate formal y simulacros tipo Saber 11 por partes de la prueba.",
].forEach(t => c3(B(t)));
c3(H2("Rúbrica orientativa general para 1.º–11.º"));
c3(tb(["Criterio", "Superior (4.5–5.0)", "Alto (4.0–4.49)", "Básico (3.0–3.99)", "Bajo (1.0–2.99)"], [
  ["Comprensión", "Comprende información general, específica e implícita.", "Comprende información general y específica.", "Comprende información literal con apoyo.", "No logra comprender la información básica."],
  ["Producción oral", "Se expresa con fluidez, claridad y pronunciación comprensible.", "Se expresa con claridad y pocos errores.", "Se expresa con frases cortas y apoyo.", "No logra expresar mensajes comprensibles."],
  ["Producción escrita", "Texto coherente, cohesionado y con muy pocos errores.", "Texto organizado con errores menores.", "Texto corto que comunica la idea principal.", "Texto incompleto o incomprensible."],
  ["Uso del lenguaje", "Usa con precisión las estructuras y el vocabulario del periodo.", "Usa adecuadamente las estructuras.", "Usa las estructuras con errores frecuentes.", "No usa las estructuras trabajadas."],
  ["Ser y convivir", "Lidera, respeta y valora la diversidad.", "Participa con respeto.", "Participa con poca constancia.", "No participa o irrespeta a otros."],
], [1.1, 1.5, 1.5, 1.5, 1.5], { firstBold: true }));
c3(nota("Graduar las exigencias según la edad y el nivel MCER. La escala debe coincidir con la del SIEE institucional."));
c3(H2("Inclusión y flexibilidad"));
c3(P("Ajustes razonables según el PIAR (Decreto 1421 de 2017): instrucciones cortas, apoyos visuales y pictogramas, bancos de palabras, audios repetibles, menor número de ítems, tiempo adicional, evaluación oral cuando la escritura sea una barrera y tutoría entre pares. Diseño Universal para el Aprendizaje: varias formas de presentar la información, de participar y de demostrar lo aprendido. Se valoran las lenguas y variedades de los estudiantes migrantes y el español como apoyo para aprender inglés."));
c3(H2("Proyectos integradores por ciclos («Puerto Rey Speaks English»)"));
[
 "**Transición a 2.º:** «Hello, Puerto Rey!»: canciones, rondas, álbum familiar, mural de frutas y animales.",
 "**3.º a 5.º:** «Little guides of my community»: mapa comunitario bilingüe, menú ilustrado, cuentos de la tradición oral.",
 "**6.º y 7.º:** «Voices of Puerto Rey»: entrevistas a trabajadores, biografías de referentes afrocolombianos, reporte del clima.",
 "**8.º y 9.º:** «Healthy and sustainable Puerto Rey»: folletos de salud, podcast de memoria, mapas causa-efecto y propuestas.",
 "**10.º y 11.º:** «Welcome to Puerto Rey / Our voice»: turismo comunitario, ensayo argumentativo, debate formal y documental o blog bilingüe.",
].forEach(t => c3(B(t)));
c3(H2("Orientaciones para Prejardín y Jardín, cuando la institución los ofrezca"));
c3(P("**Prejardín:** exposición a sonidos del inglés en arrullos, canciones y juegos de movimiento; saludos y despedidas; nombres de colores y objetos cercanos con objetos reales. **Jardín:** canciones y rondas con gestos, cuentos ilustrados cortos, juegos de imitación, conteo oral hasta 5 y vocabulario de la familia, animales y frutas del entorno. En ambos casos se trabaja desde el juego, sin exigencias de lectura ni de escritura."));

c3(H1("VI. Anexo de trazabilidad temática del documento fuente"));
c3(sub("Relación de los contenidos de las mallas originales del «Plan de Área de Inglés» del docente (documento fuente)"));
c3(P("Se incorpora el inventario de contenidos originales para facilitar el cotejo y evitar omisiones. Se corrigieron errores de digitación evidentes; la terminología se conserva en inglés, como en la fuente."));
G.forEach((g, gi) => {
  c3(H2(`Fuente original · ${gi === 0 ? 'Preescolar' : 'Grado ' + NOMBRE[gi].charAt(0) + NOMBRE[gi].slice(1).toLowerCase()}`));
  FUENTE[gi].forEach((t, k) => c3(P(`**Periodo ${k + 1}:** ${t}`, { after: 60 })));
});

c3(H1("VII. Referencias de consulta y verificación para aprobación"));
[
 "Ministerio de Educación Nacional (2006). Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés. Guía 22. Formar en lenguas extranjeras: ¡el reto!",
 "Ministerio de Educación Nacional (2016). Derechos Básicos de Aprendizaje de Inglés, grados 6.º a 11.º.",
 "Ministerio de Educación Nacional (2016). Currículo Sugerido de Inglés, grados 6.º a 11.º. Colombia Bilingüe.",
 "Ministerio de Educación Nacional (2018). Currículo Sugerido de Inglés para Transición a 5.º de primaria y DBA de Inglés Transición a 5.º.",
 "Consejo de Europa (2002, 2020). Marco Común Europeo de Referencia para las Lenguas y Volumen complementario.",
 "Ley 115 de 1994; Decreto 1290 de 2009; Decreto 1421 de 2017; Ley 70 de 1993; Decreto 804 de 1995; Decreto 1122 de 1998 (Cátedra de Estudios Afrocolombianos).",
 "ICFES. Guía de orientación Saber 11 – Prueba de Inglés (versión vigente).",
 "Ministerio de Educación Nacional. Textos Way to Go! (6.º a 8.º) y English, please! (9.º a 11.º).",
 "Márquez Barros, R. (2026). Plan de Área de Inglés, IE Puerto Rey (documento fuente) y Etnocurrículo de Inglés.",
].forEach((t, i) => c3(P(`${i + 1}. ${t}`, { after: 60 })));
c3(H2("Lista de verificación del comité de área"));
[
 "Validar la redacción de los DBA y los estándares contra los documentos oficiales del MEN.",
 "Confirmar la intensidad horaria por grado y la organización de los ciclos de adultos (CLEI), que requieren ajuste específico.",
 "Ratificar con los docentes de primaria quién orienta el inglés en Transición y en 1.° a 5.°.",
 "Confirmar el código DANE y los datos de identificación institucional.",
 "Conciliar los periodos, la escala y los porcentajes con el SIEE vigente.",
 "Revisar la pertinencia y representatividad de los contenidos afrocolombianos con sabedores y líderes de la comunidad.",
 "Registrar la socialización y aprobación en acta del Consejo Académico.",
].forEach(t => c3(B("☐ " + t)));
c3(P("**Estado del documento:** propuesta curricular completa para discusión y validación; no corresponde a un acto de aprobación del plantel.", { after: 60 }));

if (require.main === module) L.save(L.makeDocMulti("Propuesta reestructurada – Plan de Área de Inglés", [
  { landscape: false, children: s1 }, { landscape: true, children: s2 }, { landscape: false, children: s3 },
], header, footer), process.argv[2]);

module.exports = { s1, s2, s3, MARKS, header, footer, AZ, AZ2 };
