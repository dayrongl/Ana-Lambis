const L = require('./lib');
const { P, H1, H2, H3, B, N, BR, SP, table } = L;
const ch = [];
const add = (...x) => x.flat().forEach(e => ch.push(e));

add(L.portada("PROYECTO DE AULA, ENGLISH DAY E INSTRUMENTOS", "Inglés – Documentos complementarios del plan de área"));

add(H1("PARTE A. PROYECTO DE AULA “PUERTO REY SPEAKS ENGLISH”"));
add(H2("1. Identificación"));
add(table(null, [
 ["Nombre", "Puerto Rey Speaks English: nuestra cultura afrocaribe contada en inglés"],
 ["Responsable", `${L.CFG.docente.nombre} – Docente de Inglés`],
 ["Población", "Estudiantes de Preescolar (Transición) a Undécimo de la IE Puerto Rey"],
 ["Duración", "Año lectivo 2026 (tres fases, una por periodo)"],
 ["Áreas articuladas", "Inglés, Lengua Castellana, Ciencias Sociales (Cátedra de Estudios Afrocolombianos), Educación Artística, Tecnología e Informática, Ciencias Naturales (PRAE)"],
], [1, 5], { firstBold: true }));
add(H2("2. Planteamiento del problema"));
add(P("Los estudiantes de la IE Puerto Rey tienen poco contacto con el inglés fuera del aula y lo perciben como una lengua ajena a su realidad. Al mismo tiempo, la comunidad posee un rico patrimonio cultural afrocaribe que corre el riesgo de debilitarse, y la vereda está cerca de La Boquilla, un destino turístico, y de una zona norte en crecimiento que demanda personas capaces de comunicarse en inglés. **¿Cómo lograr que los estudiantes aprendan inglés con sentido, usándolo para conocer, valorar y difundir la cultura de su comunidad?**"));
add(H2("3. Objetivos"));
add(P("**General:** fortalecer la competencia comunicativa en inglés de los estudiantes mediante la producción de un archivo digital bilingüe sobre la cultura afrocaribe de Puerto Rey."));
["Recopilar con la comunidad relatos, canciones, recetas, oficios y lugares representativos de Puerto Rey.", "Traducir y producir en inglés textos orales y escritos sobre ese patrimonio, según el nivel de cada grado.", "Crear productos digitales y físicos (murales, podcasts, videos, folletos, blog) para difundir la cultura local.", "Realizar el English Day como espacio de socialización con la comunidad."].forEach(t => add(N(t)));
add(H2("4. Fases del proyecto"));
add(table(["Fase", "Periodo", "Tema", "Productos por nivel"], [
 ["1. ¿Quiénes somos?", "I", "Identidad, familia y territorio", "Transición–3°: dibujos y canciones · 4°–5°: mapa comunitario bilingüe · 6°–9°: fichas de identidad y videos de autopresentación · 10°–11°: textos expositivos sobre la historia afro de Cartagena."],
 ["2. Nuestros saberes", "II", "Oficios, salud, música y gastronomía", "Transición–3°: menú ilustrado · 4°–5°: encuesta musical y juego de roles del mercado · 6°–9°: entrevistas, folletos de salud y podcasts · 10°–11°: guía turística bilingüe y correos de servicio."],
 ["3. Nuestro patrimonio", "III", "Tradición oral, ambiente y futuro", "Transición–3°: mural de frutas y animales · 4°–5°: cuentos ilustrados · 6°–9°: campañas ambientales y exposiciones culturales · 10°–11°: documental o blog y debate formal."],
], [1.3, 0.6, 1.6, 5]));
add(H2("5. Cronograma de actividades del proyecto"));
add(table(["Actividad", "Responsables", "Fecha (semana)"], [
 ["Socialización del proyecto a estudiantes y padres", "Docente de Inglés", "Semanas 1–2"],
 ["Entrevistas a sabedores y familias", "Estudiantes por grupos", "Semanas 8–10 de cada periodo"],
 ["Elaboración de productos por grado", "Docente y estudiantes", "Semanas 11–12 de cada periodo"],
 ["Muestra parcial (fin del I y II periodo)", "Docente y monitores", "Semanas 12–13 y 25–26"],
 ["ENGLISH DAY institucional", "Toda la comunidad educativa", "Semanas 36–38 (III periodo)"],
 ["Evaluación del proyecto e informe", "Docente de Inglés", "Semana 40"],
], [3, 2, 1.5]));
add(H2("6. Recursos"));
add(P("Humanos: estudiantes, docentes, padres, sabedores y líderes comunitarios. Físicos: papel, cartulinas, pinturas, material reciclable, parlante, video beam. Tecnológicos: celulares para grabar, computadores de la sala de informática, aplicaciones gratuitas (Canva, CapCut, Anchor/Spotify for Podcasters, Padlet, Google Sites o Blogger)."));
add(H2("7. Evaluación del proyecto"));
add(table(["Criterio", "Superior (5)", "Alto (4)", "Básico (3)", "Bajo (2)"], [
 ["Uso del inglés", "Preciso y fluido para su nivel", "Adecuado con errores menores", "Comprensible con apoyo", "Muy limitado"],
 ["Contenido cultural", "Investigado, profundo y fiel a la comunidad", "Pertinente y completo", "Básico", "Superficial o ausente"],
 ["Creatividad y presentación", "Original y de alta calidad", "Creativo y ordenado", "Aceptable", "Descuidado"],
 ["Trabajo en equipo", "Todos participan y se apoyan", "Participación equilibrada", "Participación desigual", "Trabajo individual o nulo"],
 ["Uso de TIC / recursos", "Excelente manejo", "Buen manejo", "Uso básico", "No usa"],
], [1.3, 1.5, 1.5, 1.5, 1.5], { firstBold: true }));

add(BR());
add(H1("PARTE B. ENGLISH DAY 2026"));
add(P("**Lema sugerido:** “Our roots, our voice: Puerto Rey speaks English”."));
add(H2("Programa general"));
add(table(["Hora", "Actividad", "Responsables"], [
 ["7:00 – 7:30", "Acto de apertura: himnos, bienvenida en inglés y español, presentación del lema", "Estudiantes de 11° y docente"],
 ["7:30 – 8:30", "Presentaciones de Transición a 3°: canciones, rondas y dramatizaciones", "Docentes de primaria y docente de Inglés"],
 ["8:30 – 9:30", "Presentaciones de 4° y 5°: cuentos ilustrados, juego de roles del mercado", "Grados 4° y 5°"],
 ["9:30 – 10:00", "Descanso – muestra gastronómica bilingüe (Caribbean food fair)", "Padres de familia y estudiantes"],
 ["10:00 – 11:00", "Stands culturales de 6° a 9°: podcasts, exposiciones, campañas ambientales", "Grados 6° a 9°"],
 ["11:00 – 11:45", "Documentales, blogs y debate de 10° y 11°; spelling bee institucional", "Grados 10° y 11°"],
 ["11:45 – 12:00", "Premiación, reconocimientos y cierre", "Rectoría y docente de Inglés"],
], [1, 4, 2]));
add(H2("Concursos sugeridos"));
["Spelling Bee por niveles (primaria, secundaria y media).", "Best Song / Best Performance (canción o danza presentada en inglés).", "Best Cultural Stand.", "Storytelling: mejor cuento de la tradición oral narrado en inglés."].forEach(t => add(B(t)));
add(H2("Lista de verificación logística"));
add(table(["Tarea", "Responsable", "Fecha límite", "✔"], [
 ["Aprobación de la fecha por Consejo Académico", "Docente de Inglés", "Semana 28", ""],
 ["Asignación de números por grado", "Docente de Inglés", "Semana 30", ""],
 ["Invitación a padres y comunidad", "Coordinación", "Semana 33", ""],
 ["Sonido, decoración y escenario", "Comité logístico", "Semana 35", ""],
 ["Ensayo general", "Todos los grados", "Una semana antes", ""],
 ["Registro fotográfico y video", "Estudiantes de 10°", "Día del evento", ""],
], [3, 1.6, 1.2, 0.5]));

add(BR());
add(H1("PARTE C. INSTRUMENTOS DE EVALUACIÓN Y SEGUIMIENTO"));
add(H2("C1. Prueba diagnóstica de entrada (modelo para 6° a 11°)"));
add(table(["Habilidad", "Tarea", "Puntaje"], [
 ["Listening", "Escuchar un diálogo corto (presentación personal) y responder 5 preguntas de selección múltiple.", "5"],
 ["Reading", "Leer un texto corto sobre una comunidad del Caribe y responder 5 preguntas (verdadero/falso, ideas principales).", "5"],
 ["Writing", "Escribir 5 oraciones (6°–7°) o un párrafo de 60–80 palabras (8°–11°) sobre sí mismo y su comunidad.", "5"],
 ["Speaking", "Entrevista de 2 minutos con el docente: nombre, edad, familia, gustos, comunidad.", "5"],
 ["Grammar & Vocabulary", "10 ítems de completar con la forma correcta (to be, presente simple, pasado simple, preposiciones).", "10"],
], [1.3, 5, 0.8], { firstBold: true }));
add(P("Interpretación: 0–10 = nivel A-; 11–18 = A1; 19–25 = A2; 26–30 = B1 (referencial). Los resultados orientan los grupos de nivelación y profundización."));
add(H2("C2. Lista de chequeo de participación y desempeño (por clase)"));
add(table(["Estudiante", "Asiste puntual", "Trae materiales", "Participa en inglés", "Trabaja en equipo", "Cumple tareas", "Respeta a los demás", "Observaciones"], [1,2,3,4,5,6].map(n => [`${n}.`, "", "", "", "", "", "", ""]), [2, 1, 1, 1, 1, 1, 1, 2]));
add(H2("C3. Autoevaluación del estudiante (Self-assessment)"));
add(table(["Afirmación (Can-do statement)", "Yes, I can", "A little", "Not yet"], [
 ["I can understand the instructions of my teacher.", "", "", ""],
 ["I can use the new vocabulary of the unit.", "", "", ""],
 ["I can talk about my community in English.", "", "", ""],
 ["I can write sentences / texts about the topic.", "", "", ""],
 ["I participated actively and respected my classmates.", "", "", ""],
 ["I value the Afro-Caribbean culture of Puerto Rey.", "", "", ""],
], [4, 1, 1, 1]));
add(P("Nota que me asigno (1.0 – 5.0): ______   Mi compromiso para el próximo periodo: ____________________________________________"));
add(H2("C4. Coevaluación de trabajo en equipo (Peer assessment)"));
add(table(["Integrante evaluado", "Aportó ideas (1–5)", "Usó el inglés (1–5)", "Cumplió su rol (1–5)", "Respetó al equipo (1–5)", "Promedio"], [1,2,3,4].map(n => [`${n}.`, "", "", "", "", ""]), [2.5, 1, 1, 1, 1, 1]));
add(H2("C5. Rúbrica de comprensión lectora y auditiva"));
add(table(["Criterio", "Superior", "Alto", "Básico", "Bajo"], [
 ["Idea general", "Identifica la idea general y el propósito", "Identifica la idea general", "La identifica con apoyo", "No la identifica"],
 ["Información específica", "Encuentra todos los datos solicitados", "Encuentra la mayoría", "Encuentra algunos", "Encuentra pocos o ninguno"],
 ["Inferencia", "Infiere significados e intenciones", "Infiere significados", "Infiere con apoyo", "No infiere"],
 ["Estrategias", "Usa varias estrategias de forma autónoma", "Usa estrategias", "Usa estrategias con guía", "No usa estrategias"],
], [1.3, 1.5, 1.5, 1.5, 1.5], { firstBold: true }));

add(BR());
add(H2("C6. Formato de plan de apoyo / recuperación"));
add(table(null, [
 ["Estudiante", "", "Grado", ""],
 ["Periodo", "", "Fecha de entrega", ""],
 ["Desempeños no alcanzados", "", "", ""],
 ["Actividades asignadas", "1. Taller escrito   2. Producto   3. Sustentación oral", "", ""],
 ["Valoración obtenida", "", "Firma del acudiente", ""],
 ["Firma del docente", L.CFG.docente.nombre, "Firma del estudiante", ""],
], [1.4, 2.6, 1.4, 2.6], { firstBold: true }));
add(H2("C7. Seguimiento de PIAR en el área de inglés"));
add(table(["Estudiante / diagnóstico", "Barreras identificadas", "Ajustes razonables en inglés", "Seguimiento I P.", "Seguimiento II P.", "Seguimiento III P."], [["", "", "", "", "", ""], ["", "", "", "", "", ""]], [1.5, 1.5, 2, 1, 1, 1]));
add(H2("C8. Banco de preguntas tipo Saber 11 (modelo)"));
add(P("La prueba de inglés Saber 11 tiene siete partes. Ejemplo de ítems para practicar en 10° y 11°:"));
add(table(["Parte", "Qué evalúa", "Ejemplo"], [
 ["1", "Comprensión de avisos y su lugar", "“Please keep your belongings with you at all times.” ¿Dónde se ve? A. hospital  B. bus station  C. classroom"],
 ["2", "Vocabulario: relacionar descripciones con palabras", "“You can find fish and boats here.” → harbour / market / farm"],
 ["3", "Conversaciones cortas: respuesta adecuada", "“Would you like some coconut rice?” → A. Yes, please.  B. I am fine.  C. It's mine."],
 ["4", "Gramática en contexto (texto con espacios)", "“Puerto Rey ___ near the Ciénaga de la Virgen.” A. are  B. is  C. be"],
 ["5", "Comprensión de lectura literal", "Texto sobre el bullerengue con preguntas de información específica."],
 ["6", "Comprensión de lectura inferencial", "Texto de opinión sobre el turismo: propósito e intención del autor."],
 ["7", "Gramática y vocabulario en texto (cloze)", "Texto sobre Benkos Biohó con espacios de selección múltiple."],
], [0.6, 2, 5]));
add(SP());
add(P("Respuestas de los ejemplos: Parte 1 B; Parte 2 harbour; Parte 3 A; Parte 4 B."));

L.save(L.makeDoc("Proyecto, English Day e Instrumentos", ch), process.argv[2]);
