const L = require('./lib');
const G = require('./grados');
const { P, H1, H2, H3, B, BR, SP, table } = L;
const ch = [];
const add = (...x) => x.flat().forEach(e => ch.push(e));

const banda = i => i <= 3 ? 'inicial' : i <= 5 ? 'primaria' : i <= 9 ? 'secundaria' : 'media';
const PER = ["I", "II", "III"];
const SEM = [["1 – 13"], ["14 – 26"], ["27 – 40"]];

function semanas(b, p, iPer, i) {
  const ini = {
    inicial: { warm: "Canción de saludo 'Hello, hello' con palmas y tambor; ronda de movimiento (TPR).", cierre: "Canción de despedida 'Goodbye song'; carita feliz de autoevaluación." },
    primaria: { warm: "Saludo, fecha y clima en inglés; juego 'Simon says' o 'Hot potato' con vocabulario.", cierre: "Exit ticket (una palabra u oración); autoevaluación con semáforo." },
    secundaria: { warm: "Warm-up con pregunta del día, canción o video corto; repaso con Wordwall/Kahoot o juego de tablero.", cierre: "Exit ticket escrito; reflexión 'What did I learn today?'." },
    media: { warm: "Warm-up con noticia, cita o pregunta de opinión; lluvia de ideas; pregunta tipo Saber.", cierre: "Síntesis oral o escrita; registro en bitácora de aprendizaje." },
  }[b];
  const rows = [];
  rows.push(["1", "Diagnóstico y motivación", [
    `**Inicio:** ${ini.warm}`,
    `**Desarrollo:** presentación de la unidad "${p.u}" y del producto final (${p.evid}). Actividad diagnóstica sobre saberes previos (${b === 'inicial' ? 'reconocimiento oral con imágenes' : 'prueba corta de las cuatro habilidades'}).`,
    `**Cierre:** acuerdos de clase y compromisos. ${ini.cierre}`], "Imágenes, flashcards, prueba diagnóstica", "Diagnóstica: lista de chequeo de saberes previos."]);
  rows.push(["2 – 4", "Vocabulario en contexto", [
    `**Inicio:** ${ini.warm}`,
    `**Desarrollo:** presentación del vocabulario: ${p.voc} ` + {
      inicial: "Uso de objetos reales, flashcards, mímica, canciones y juegos de memoria (Memory, ¿Qué falta?). Colorear, señalar y repetir en coro.",
      primaria: "Flashcards, juego de bingo, sopas de letras, emparejar palabra-imagen, canciones y diccionario ilustrado del grupo.",
      secundaria: "Mapas mentales, glosario personal, lecturas cortas con palabras clave, juegos de categorías y tarjetas Quizlet.",
      media: "Lectura de textos auténticos, inferencia de significado por contexto, glosario temático y colocaciones frecuentes.",
    }[b],
    `**Cierre:** ${ini.cierre}`], "Flashcards, carteleras, canciones, diccionario", "Formativa: participación oral, quiz de vocabulario."]);
  rows.push(["5 – 7", "Estructura gramatical (Language focus)", [
    `**Inicio:** ${ini.warm}`,
    `**Desarrollo:** trabajo de la estructura: ${p.gram} ` + {
      inicial: "Se presenta como fórmula oral dentro de canciones, juegos de roles y preguntas-respuestas con títeres; sin explicación gramatical formal.",
      primaria: "Presentación con ejemplos e imágenes, descubrimiento de la regla (inductivo), práctica controlada (completar, ordenar oraciones) y práctica oral en parejas.",
      secundaria: "Presentación en contexto (diálogo o texto), análisis inductivo de la regla, cuadro de síntesis, ejercicios graduados y práctica comunicativa en parejas o grupos.",
      media: "Análisis de la estructura en textos auténticos, contraste con el español, ejercicios tipo Saber 11 (gramática en contexto) y producción escrita breve.",
    }[b],
    `**Cierre:** ${ini.cierre}`], "Tablero, guías, textos del MEN, video", "Formativa: taller escrito y práctica oral."]);
  rows.push(["8 – 10", "Componente etnocultural y práctica comunicativa", [
    `**Inicio:** ${ini.warm}`,
    `**Desarrollo:** ${p.etno} ` + {
      inicial: "Se escucha un relato, canción o ronda tradicional; los niños dibujan, dramatizan y nombran en inglés los elementos. Visita o invitación de un abuelo o sabedor de la comunidad.",
      primaria: "Lectura o audición de un relato o canción, conversación guiada, juego de roles y elaboración de carteleras bilingües. Entrevista sencilla a un familiar.",
      secundaria: "Investigación en la comunidad (entrevista o encuesta), lectura y escucha de textos sobre el tema, diálogos y dramatizaciones, preparación del guion del producto.",
      media: "Investigación documental y de campo, lectura crítica, debate o mesa redonda, redacción de textos (crónica, ensayo, correo) y preparación del producto multimedia.",
    }[b],
    `**Cierre:** ${ini.cierre}`], "Relatos, música, sabedores, celular para grabar", "Formativa: rúbrica de producción oral."]);
  rows.push(["11 – 12", "Proyecto y socialización", [
    `**Inicio:** organización de equipos y roles.`,
    `**Desarrollo:** elaboración y ensayo del producto: ${p.evid} Revisión con el docente y coevaluación entre equipos.${iPer === 2 ? " Presentación en el **English Day institucional**." : " Socialización ante el grupo o la comunidad educativa."}`,
    `**Cierre:** autoevaluación y coevaluación del proyecto.`], "Materiales de arte, TIC, espacio comunitario", "Sumativa: rúbrica del proyecto, auto y coevaluación."]);
  rows.push(["13", "Evaluación del periodo y plan de apoyo", [
    `**Desarrollo:** prueba de periodo (${b === 'inicial' ? 'oral y gráfica' : b === 'media' ? 'tipo Saber 11 + producción escrita' : 'escrita y oral'}), entrega de portafolio, retroalimentación individual.`,
    "Estudiantes con desempeño Bajo reciben el plan de apoyo; estudiantes con desempeño Superior asumen monitorías."], "Prueba de periodo, portafolio", "Sumativa: prueba de periodo; heteroevaluación."]);
  return rows;
}

add(L.portada("PLANEACIONES DE AULA", "Inglés – Secuencias didácticas por grado y periodo"));
add(H1("PRESENTACIÓN"));
add(P("Este documento desarrolla el Plan de Área de Inglés 2026 de la Institución Educativa Puerto Rey en planeaciones de aula listas para usar: una secuencia didáctica por grado y por periodo (36 en total), organizada por semanas y con los momentos de la clase (inicio, desarrollo y cierre), los recursos y la evaluación. Cada planeación retoma el DBA, el estándar, los contenidos, el componente etnocultural afrocaribe y los desempeños definidos en las mallas del plan de área."));
add(H2("Convenciones"));
["**Semanas:** I periodo semanas 1–13; II periodo semanas 14–26; III periodo semanas 27–40 (ajustar al calendario de la SED Cartagena).",
 "**Momentos de la clase:** Warm-up, Presentation, Practice, Production y Wrap-up (ver numeral 16.2 del plan de área).",
 "**Evaluación:** Saber 35% – Hacer 40% – Ser 15% – Auto/coevaluación 10% (ajustar al SIEE).",
 "**Adaptaciones:** aplicar los ajustes del PIAR a los estudiantes que lo requieran (Decreto 1421 de 2017)."].forEach(t => add(B(t)));

G.forEach((g, i) => {
  g.p.forEach((p, k) => {
    add(BR());
    add(H1(`GRADO ${g.grado} – ${PER[k]} PERIODO`));
    add(table(null, [
      ["Institución", "Institución Educativa Puerto Rey", "Docente", L.CFG.docente.nombre],
      ["Área", "Humanidades – Inglés", "Año", "2026"],
      ["Grado", g.grado, "Periodo / semanas", `${PER[k]} / semanas ${SEM[k]}`],
      ["Intensidad", `${g.horas} h semanal(es)`, "Nivel MCER", g.nivel],
    ], [1, 2.2, 1, 2.2], { firstBold: true }));
    add(table(null, [
      ["Unidad", p.u],
      ["DBA", p.dba],
      ["Estándar", p.est],
      ["Contenidos", [`**Gramática:** ${p.gram}`, `**Vocabulario:** ${p.voc}`, `**Etnocultural:** ${p.etno}`]],
      ["Desempeños", [`**Saber:** ${p.saber}`, `**Hacer:** ${p.hacer}`, `**Ser:** ${p.ser}`]],
      ["Producto / evidencia", p.evid],
    ], [1, 6], { firstBold: true }));
    add(H3("Secuencia didáctica por semanas"));
    add(table(["Semana", "Tema / fase", "Actividades (inicio – desarrollo – cierre)", "Recursos", "Evaluación"], semanas(banda(i), p, k, i), [0.6, 1.2, 4.6, 1.3, 1.4]));
    add(H3("Plan de apoyo del periodo"));
    add(table(["Actividad", "Descripción", "Criterio de aprobación"], [
      ["1. Taller escrito", `Guía de actividades sobre: ${p.gram.split(';')[0]} y vocabulario de la unidad.`, "Desarrollo completo y correcto en al menos un 60%."],
      ["2. Producción", `Elaborar una versión individual del producto: ${p.evid}`, "Cumple los criterios básicos de la rúbrica."],
      ["3. Sustentación oral", "Explicar y responder preguntas sobre el trabajo realizado.", "Responde con apoyo, de forma comprensible."],
    ], [1, 4, 2], { firstBold: true })[0]);
  });
});

L.save(L.makeDoc("Planeaciones de Aula – Inglés", ch), process.argv[2]);
