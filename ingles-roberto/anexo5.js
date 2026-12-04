// Anexo 5 – Resumen de competencias, contribuciones, criterios y evidencias (docente de inglés)
// Uso: node anexo5.js salida.docx
const L = require('./lib');
const { d, P, C, H2, SP, cell, VERDE } = L;
const { Table, TableRow, WidthType, AlignmentType, Paragraph } = d;
L.setOrientation('landscape');
const VC = "D8E4BC";

const F = [
 ["Académica", "30", "Dominio curricular",
  "Actualizar y aplicar el plan de área de inglés 2026 articulado con la Guía 22, los DBA de inglés, el Currículo Sugerido del MEN, los niveles MCER y el enfoque etnoeducativo afrocaribe de la IE Puerto Rey.",
  ["Especifica en cada unidad los estándares, DBA y nivel MCER del grado.", "Integra el componente etnocultural del territorio (ciénaga, manglares, cultura afro) en las mallas.", "Participa en al menos una (1) jornada de actualización en enseñanza del inglés."],
  ["Plan de área de inglés 2026.", "Mallas curriculares por grado y periodo.", "Constancia o certificado de actualización."]],
 ["Académica", "30", "Planeación y organización académica",
  "Diseñar planeaciones en el formato institucional con lecturas contextualizadas, actividades de las cuatro habilidades, evaluación tipo Saber y actividades de apoyo; implementar el proyecto de aula 'Puerto Rey Speaks English'.",
  ["Entrega oportuna de las planeaciones por periodo.", "Cada clase incluye objetivos, DBA, evidencias, momentos, evaluación y apoyo (PIAR).", "Desarrolla el proyecto de aula con producto por periodo."],
  ["Planeaciones de clase por grado.", "Secuencias didácticas.", "Productos del proyecto de aula (infografías, folletos, videos)."]],
 ["Académica", "30", "Pedagógica y didáctica",
  "Implementar el enfoque comunicativo y estrategias activas (tareas, proyectos, juegos de roles, canciones, debates) con TIC y ambientes de aprendizaje dentro y fuera del aula.",
  ["Utiliza material didáctico variado y elaborado con los estudiantes.", "Usa el inglés como lengua de interacción en clase de forma progresiva.", "Realiza actividades en el entorno (manglar, comunidad) con fines comunicativos."],
  ["Fotografías y videos de clases.", "Material didáctico bilingüe elaborado.", "Registro de uso pedagógico de las TIC."]],
 ["Académica", "30", "Evaluación del aprendizaje",
  "Aplicar diagnósticos iniciales y evaluaciones tipo Saber 11 de inglés con rúbricas, retroalimentación y planes de refuerzo; socializar resultados con estudiantes y familias.",
  ["Aplica prueba diagnóstica al inicio del año.", "Usa rúbricas de producción oral y escrita.", "Aplica simulacros tipo Saber en 10° y 11° y analiza resultados por partes de la prueba."],
  ["Resultados del diagnóstico.", "Evaluaciones y rúbricas aplicadas.", "Registro de refuerzo y nivelación de estudiantes en riesgo."]],
 ["Administrativa", "20", "Uso de recursos",
  "Utilizar de manera responsable las plataformas, los materiales de Colombia Bilingüe y los equipos tecnológicos de la institución, promoviendo su cuidado.",
  ["Prevé y gestiona los recursos necesarios para la clase.", "Solicita y devuelve oportunamente equipos y espacios."],
  ["Registro de préstamo y uso de equipos.", "Registro de uso pedagógico de recursos digitales."]],
 ["Administrativa", "20", "Seguimiento de procesos",
  "Hacer seguimiento permanente a los procesos académicos en inglés, registrar evidencias en el portafolio del área y participar en actividades curriculares y extracurriculares.",
  ["Registra valoraciones a tiempo en la plataforma institucional.", "Mantiene el portafolio del área por periodo.", "Colabora en las actividades institucionales."],
  ["Informes por periodo.", "Portafolio del área.", "Actas o registros de participación."]],
 ["Comunitaria", "20", "Comunicación institucional",
  "Fortalecer la comunicación con las familias por canales institucionales y realizar actividades culturales bilingües (English Day, ferias) que favorezcan la convivencia.",
  ["Organiza el English Day institucional.", "Promueve el respeto y la convivencia en el aula.", "Comunica a tiempo avances y dificultades a las familias."],
  ["Programación y registro fotográfico del English Day.", "Actas de reuniones.", "Registro de comunicaciones con familias."]],
 ["Comunitaria", "20", "Interacción con la comunidad y el entorno",
  "Vincular a familias, sabedores y líderes de Puerto Rey en los proyectos del área (historias de vida, turismo comunitario, campañas de salud y ambiente).",
  ["Integra a la comunidad en al menos una actividad por periodo.", "Desarrolla productos que respondan a necesidades del territorio."],
  ["Entrevistas y productos con participación comunitaria.", "Fotografías (con consentimiento).", "Listas de asistencia."]],
];
const COMP = [
 ["Relaciones interpersonales y comunicación", "Mantener una comunicación asertiva y respetuosa con estudiantes, familias, colegas y directivos.", "Registros de reuniones, testimonios, mediación en situaciones de convivencia."],
 ["Orientación al logro", "Cumplir con calidad y oportunidad los compromisos del área (plan, planeaciones, valoraciones, proyecto).", "Entregas a tiempo, resultados de los estudiantes, productos del proyecto."],
 ["Trabajo en equipo", "Participar en el área de Humanidades y en proyectos transversales (PRAE, Cátedra de Estudios Afrocolombianos, salud).", "Actas del área, planeaciones conjuntas, actividades interdisciplinarias."],
];

const W = L.CW;
const hdr = (labels, w) => new TableRow({ tableHeader: true, children: labels.map((t, i) => cell(t, w[i], { bold: true, fill: VERDE, align: AlignmentType.CENTER })) });
const bl = a => a.map(t => `• ${t}`);

const w1 = [0.115, 0.04, 0.125, 0.26, 0.26, 0.2].map(x => Math.round(W * x)); w1[5] = W - w1.slice(0, 5).reduce((a, b) => a + b);
const t1 = new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w1, rows: [
  hdr(["Área de gestión", "%", "Competencia", "Contribución individual", "Criterios de evaluación", "Evidencias"], w1),
  ...F.map(r => new TableRow({ cantSplit: true, children: [cell(r[0], w1[0], { bold: true, fill: VC }), cell(r[1], w1[1], { align: AlignmentType.CENTER }), cell(r[2], w1[2], { bold: true }), cell(r[3], w1[3]), cell(bl(r[4]), w1[4]), cell(bl(r[5]), w1[5])] })),
] });
const w2 = [0.25, 0.4, 0.35].map(x => Math.round(W * x)); w2[2] = W - w2[0] - w2[1];
const t2 = new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w2, rows: [
  hdr(["Competencia comportamental", "Compromiso", "Evidencias"], w2),
  ...COMP.map(r => new TableRow({ cantSplit: true, children: [cell(r[0], w2[0], { bold: true, fill: VC }), cell(r[1], w2[1]), cell(r[2], w2[2])] })),
] });
const w3 = [W / 2, W / 2];
const firma = (a, b) => new TableRow({ children: [cell(a, w3[0]), cell(b, w3[1])] });
const t3 = new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: w3, rows: [
  firma([`**Nombre completo del evaluado:** ${L.DOC}`], [`**Nombre completo del evaluador:** ${L.CFG.directivos.rector.toUpperCase()} – Rectoría`]),
  firma(["**Firma y número de cédula:**", "", "_______________________________  C.C. ______________"], ["**Firma y número de cédula:**", "", "_______________________________  C.C. ______________"]),
  new TableRow({ children: [cell("**Ciudad y fecha de concertación:** Puerto Rey (Cartagena), ____ de __________ de 2026", W, { span: 2 })] }),
] });

const ch = [
  C("ANEXO 5. RESUMEN COMPETENCIAS, CONTRIBUCIONES, CRITERIOS Y EVIDENCIAS – DOCENTE", { bold: true, size: 24 }),
  C(`Evaluación anual de desempeño 2026 · Área: Inglés · Docente: ${L.DOC}`, { size: 20 }),
  SP(), H2("A. Competencias funcionales (70%)"), t1, SP(),
  H2("B. Competencias comportamentales (30%)"), t2, SP(), t3, SP(),
  P("Nota: documento para concertación con la rectoría. Los porcentajes corresponden al protocolo del MEN para docentes (Académica 30%, Administrativa 20%, Comunitaria 20% y Comportamentales 30%). Las competencias comportamentales elegidas deben coincidir con las seleccionadas en el protocolo en Excel.", { size: 18 }),
];
L.save(L.makeDoc("Anexo 5 – Evaluación de desempeño", ch), process.argv[2]);
