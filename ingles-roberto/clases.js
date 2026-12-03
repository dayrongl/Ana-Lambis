// Genera la planeación detallada de clases (formato oficial "Planeación de aprendizaje")
// Uso: node clases.js <carpeta_salida>
const L = require('./lib');
const { d, P, C, H1, H2, H3, B, BR, SP, cell, VERDE, CLARO, AZUL } = L;
const { Paragraph, TextRun, Table, TableRow, AlignmentType, WidthType } = d;
const path = require('path');
L.setOrientation('portrait');

const GRADOS = [...require('./clases_6_8'), ...require('./clases_9_11')];
const FECHAS = [["05/05/2026", "08/05/2026"], ["11/05/2026", "15/05/2026"], ["18/05/2026", "22/05/2026"], ["25/05/2026", "29/05/2026"], ["01/06/2026", "05/06/2026"], ["08/06/2026", "12/06/2026"]];
const VERDE_CLARO = "D8E4BC";

const para = (t, o = {}) => new Paragraph({ children: L.runs(t, { size: o.size || 19, bold: o.bold, italics: o.italics }), alignment: o.align || AlignmentType.JUSTIFIED, spacing: { after: o.after ?? 60 }, indent: o.indent ? { left: o.indent } : undefined });
const bul = t => new Paragraph({ numbering: { reference: "bul", level: 0 }, children: L.runs(t, { size: 19 }), alignment: AlignmentType.JUSTIFIED, spacing: { after: 40 } });

// Recuadro: fila de título verde + fila de contenido
function box(title, content) {
  const W = L.CW;
  return [new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [
    new TableRow({ cantSplit: true, children: [cell(title, W, { bold: true, fill: VERDE, align: AlignmentType.CENTER, size: 20 })] }),
    new TableRow({ children: [cell(content.flat(), W)] }),
  ] }), SP()];
}

function encabezado(g, c, i) {
  const W = L.CW, w = [0.17, 0.33, 0.17, 0.33].map(x => Math.round(W * x)); w[3] = W - w[0] - w[1] - w[2];
  const k = (t, wi, span) => cell(t, wi, { bold: true, fill: VERDE_CLARO, size: 18, span });
  const v = (t, wi, span) => cell(t, wi, { size: 18, span });
  return [new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w, rows: [
    new TableRow({ children: [k("DOCENTE", w[0]), v(L.DOC, w[1]), k("PERIODO", w[2]), v("II (segundo)", w[3])] }),
    new TableRow({ children: [k("GRADO", w[0]), v(`${g.grado} – Nivel ${g.nivel}`, w[1]), k("ASIGNATURA", w[2]), v("Inglés (Humanidades – Lengua Extranjera)", w[3])] }),
    new TableRow({ children: [k("EJE TEMÁTICO", w[0]), v(`Clase ${i + 1}: ${c.t} — ${c.eje}`, w[1] + w[2] + w[3], 3)] }),
    new TableRow({ children: [k("UNIDAD / MÓDULO", w[0]), v(g.modulo, w[1] + w[2] + w[3], 3)] }),
    new TableRow({ children: [k("FECHA INICIAL", w[0]), v(FECHAS[i][0], w[1]), k("FECHA FINAL", w[2]), v(FECHAS[i][1], w[3])] }),
    new TableRow({ children: [k("NÚMERO DE SESIONES", w[0]), v("4 sesiones (ajustar a la intensidad horaria del grado)", w[1]), k("COMPETENCIAS", w[2]), v("Lingüística, pragmática y sociolingüística", w[3])] }),
  ] }), SP()];
}

function sesiones(c) {
  const W = L.CW - 260, w = [0.13, 0.62, 0.25].map(x => Math.round(W * x)); w[2] = W - w[0] - w[1];
  const rows = [
    ["Sesión 1", `Exploración: ${c.intro.split('.')[0]}. Preguntas diagnósticas y presentación de objetivos y producto.`, "Diagnóstica: participación oral y lista de chequeo."],
    ["Sesión 2", `Estructuración: explicación de ${c.eje.toLowerCase()} con ejemplos contextualizados; lectura "${c.read.title}" (antes, durante y después).`, "Formativa: preguntas de comprensión literal."],
    ["Sesión 3", "Práctica: actividad individual y grupal; preguntas inferenciales y críticas; borrador de la producción escrita.", "Formativa: taller, coevaluación entre pares."],
    ["Sesión 4", "Transferencia: producción oral y escrita final; evaluación tipo Saber (10 preguntas); retroalimentación y cierre.", "Sumativa: prueba, rúbrica de producción."],
  ];
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w, rows: [
    new TableRow({ children: ["Sesión", "Momento y actividad principal", "Evaluación"].map((h, j) => cell(h, w[j], { bold: true, fill: VERDE_CLARO, align: AlignmentType.CENTER, size: 18 })) }),
    ...rows.map(r => new TableRow({ children: r.map((t, j) => cell(t, w[j], { size: 18, bold: j === 0 })) })),
  ] });
}

function rubrica(c) {
  const W = L.CW - 260, w = [0.2, 0.8].map(x => Math.round(W * x)); w[1] = W - w[0];
  const R = [
    ["Superior (4.6 – 5.0)", `Comprende completamente la lectura, usa con precisión ${c.eje.toLowerCase()} y produce un texto oral y escrito claro, coherente y contextualizado en su comunidad, con muy pocos errores. Participa con liderazgo y respeto.`],
    ["Alto (4.0 – 4.5)", "Comprende la mayor parte de la información, usa adecuadamente las estructuras con errores menores que no impiden la comunicación y cumple todos los criterios de la producción."],
    ["Básico (3.0 – 3.9)", "Comprende información literal con apoyo; usa las estructuras con errores frecuentes; su producción es corta pero comunica la idea principal. Requiere acompañamiento."],
    ["Bajo (1.0 – 2.9)", "Presenta dificultades para comprender y producir; no alcanza los criterios mínimos. Debe desarrollar el plan de apoyo y la recuperación."],
  ];
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w, rows: [
    new TableRow({ children: ["Desempeño", "Descriptor (escala nacional, Decreto 1290 de 2009 – ajustar al SIEE institucional)"].map((h, j) => cell(h, w[j], { bold: true, fill: VERDE_CLARO, align: AlignmentType.CENTER, size: 18 })) }),
    ...R.map(r => new TableRow({ children: [cell(r[0], w[0], { bold: true, size: 18 }), cell(r[1], w[1], { size: 18 })] })),
  ] });
}

function clase(g, c, i) {
  const out = [];
  out.push(new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "PLANEACIÓN DE APRENDIZAJE", bold: true, font: "Arial", size: 26, color: "375623" })] }));
  out.push(encabezado(g, c, i));
  out.push(box("ESTÁNDAR", c.est.map(t => bul(t))));
  out.push(box("OBJETIVOS DE APRENDIZAJE", c.obj.map(t => bul(t))));
  out.push(box("DBA – COMPETENCIAS", [...c.dba.map(t => bul(t)), para("**Competencias:** lingüística (vocabulario y gramática), pragmática (organización del discurso e intención comunicativa) y sociolingüística (uso del idioma en el contexto afrocaribe de Puerto Rey).")]));
  out.push(box("SABERES", [
    para("**Preguntas orientadoras:**"), ...c.preg.map(t => bul(t)),
    para(`**Actividad introductoria:** ${c.intro}`),
    para(`**Relación con experiencias reales de los estudiantes:** ${c.rel}`),
  ]));
  out.push(box("EVIDENCIAS DE APRENDIZAJE", c.evid.map(t => bul(t))));
  out.push(box("EXPLORACIÓN", [
    para(`**Estrategia:** ${c.expl}`),
    para("**Preguntas diagnósticas:**"), ...c.diag.map(t => bul(t)),
  ]));
  out.push(box("ESTRUCTURACIÓN", [
    para("**Explicación del tema (Language focus):**"), ...c.conc.map(t => bul(t)),
    para(`**Lectura contextualizada: "${c.read.title}"**`, { after: 40 }),
    para("Antes de leer: predicción a partir del título y activación de vocabulario. Durante: lectura en voz alta del docente, luego lectura silenciosa y subrayado de palabras clave. Después: preguntas de comprensión.", { italics: true, size: 17 }),
    para(c.read.text, { indent: 300 }),
  ]));
  out.push(box("PRÁCTICA Y TRANSFERENCIA", [
    para(`**Actividad individual:** ${c.ind}`),
    para(`**Actividad grupal:** ${c.grp}`),
    para("**Preguntas literales:**"), ...c.lit.map(t => bul(t)),
    para("**Preguntas inferenciales:**"), ...c.inf.map(t => bul(t)),
    para("**Preguntas críticas:**"), ...c.cri.map(t => bul(t)),
    para(`**Producción escrita:** ${c.prod}`),
    para(`**Producción oral:** ${c.oral}`),
    para(`**Actividad de transferencia:** ${c.transf}`),
  ]));
  out.push(box("EVALUACIÓN", [
    para("**Evaluación tipo Saber (selección múltiple con única respuesta).** Lee el texto de la clase y elige la opción correcta.", { after: 80 }),
    ...c.q.flatMap((q, n) => [
      para(`**${n + 1}. ${q[0]}**`, { after: 20, align: AlignmentType.LEFT }),
      para(`A. ${q[1]}     B. ${q[2]}     C. ${q[3]}     D. ${q[4]}`, { after: 60, indent: 300, align: AlignmentType.LEFT }),
    ]),
    para(`**Clave de respuestas (uso del docente):** ${c.q.map((q, n) => `${n + 1}-${q[5]}`).join("   ")}`, { after: 100 }),
    para("**Rúbrica de la producción escrita y oral:**"),
    rubrica(c), para("", { after: 40 }),
    para("**Distribución sugerida de la nota:** Saber 35% (prueba) · Hacer 40% (producciones y talleres) · Ser 15% (actitud, respeto, trabajo en equipo) · Autoevaluación y coevaluación 10%. Ajustar al SIEE.", { size: 17 }),
  ]));
  out.push(box("DISTRIBUCIÓN DE LAS SESIONES", [sesiones(c), para("", { after: 20 })]));
  out.push(box("ACTIVIDADES DE APOYO", [
    para(`**Refuerzo:** guía con ejemplos resueltos y ejercicios graduados sobre ${c.eje.toLowerCase()}; relectura guiada de "${c.read.title}" con glosario.`),
    para("**Estudiantes con PIAR (Decreto 1421 de 2017):** instrucciones cortas y una a la vez, apoyo visual (imágenes, flashcards), banco de palabras, menor número de preguntas (5 de 10), tiempo adicional, evaluación oral cuando la escritura sea una barrera, tutoría de un compañero monitor."),
    para(`**Recuperación:** taller escrito sobre el tema, versión individual de la producción ("${c.prod.split('.')[0]}") y sustentación oral breve. Criterio: desempeño mínimo Básico (3.0).`),
    para("**Vinculación familiar:** el estudiante comparte con su familia lo aprendido (enseña 5 palabras o expresiones en inglés) y recoge información o saberes del hogar relacionados con el tema."),
    para("**Estrategias inclusivas:** trabajo cooperativo con roles, ubicación cercana al tablero, materiales con letra ampliada, valoración de la lengua y la cultura de estudiantes migrantes y afrodescendientes, y uso flexible del español como apoyo."),
  ]));
  out.push(box("RECURSOS", [para(`Tablero, marcadores, fotocopias de la lectura "${c.read.title}", guía de trabajo, flashcards e imágenes, diccionario bilingüe, celular o computador (si hay conectividad) para audio y video, cuaderno, materiales reciclables para carteleras, recursos del Currículo Sugerido de Inglés del MEN y del programa Colombia Bilingüe.`)]));
  out.push(box("OBSERVACIONES", [para("Espacio para el docente: ajustes realizados, asistencia, avances y dificultades del grupo."), para("_______________________________________________________________________________"), para("_______________________________________________________________________________")]));
  return out;
}

async function main() {
  const outDir = process.argv[2] || '.';
  for (const g of GRADOS) {
    const ch = [];
    const add = (...x) => x.flat(Infinity).forEach(e => ch.push(e));
    add(C(`PLANEACIÓN DE CLASES – INGLÉS – GRADO ${g.grado}`, { bold: true, size: 30, color: AZUL }));
    add(C(`II periodo 2026 · ${g.modulo}`, { bold: true, size: 22 }));
    add(C(`Nivel MCER esperado: ${g.nivel} · Docente: ${L.DOC}`, { size: 20 }));
    add(SP());
    add(P("Este documento contiene seis planeaciones de aprendizaje en el formato institucional de la Institución Educativa Puerto Rey. Cada clase está organizada en cuatro sesiones e incluye estándar, objetivos, DBA, saberes, evidencias, exploración, estructuración con lectura contextualizada en Puerto Rey y La Boquilla, práctica y transferencia, evaluación tipo Saber con clave de respuestas, rúbrica, actividades de apoyo (refuerzo, PIAR, recuperación y vinculación familiar), recursos y observaciones.", { size: 20 }));
    add(L.table(["Clase", "Fechas", "Eje temático", "Producto"], g.clases.map((c, i) => [String(i + 1), `${FECHAS[i][0]} – ${FECHAS[i][1]}`, c.t, c.prod.split('.')[0] + '.']), [0.6, 1.6, 3.2, 3.6], { headFill: "375623" }));
    add(P("**Nota:** las fechas son una propuesta según el calendario académico 2026; ajustarlas al cronograma institucional y a los días festivos. Las lecturas son textos originales elaborados para la clase; los personajes son ficticios salvo cuando se indique lo contrario.", { size: 18 }));
    g.clases.forEach((c, i) => add(clase(g, c, i)));
    const name = `2_PLANEACION_CLASES_INGLES_GRADO_${g.grado.replace('°', '')}_II_PERIODO_2026.docx`;
    await L.save(L.makeDoc(`Planeación de clases – Inglés ${g.grado}`, ch), path.join(outDir, name));
  }
}
main();
