const L = require('./lib');
const G = require('./grados');
const { P, C, H3, B, N, BR, SP, table } = L;

const ch = [];
// Registro de capítulos para reutilizarlos en el documento integrado (final.js)
const caps = [];
const RN = t => (global.PLAN_RENAME && global.PLAN_RENAME(t)) || t;
const H1 = t => { caps.push({ t, i: ch.length }); return L.H1(RN(t)); };
const H2 = t => L.H2(RN(t));
const add = (...x) => x.flat().forEach(e => ch.push(e));

add(L.portada("PLAN DE ÁREA", "HUMANIDADES – IDIOMA EXTRANJERO: INGLÉS", null));

// ÍNDICE
add(H1("ÍNDICE"));
[
 "Identificación institucional", "Introducción", "Justificación", "Objetivos y metas de aprendizaje",
 "Marco legal", "Marco teórico", "Marco contextual", "Marco conceptual", "Fundamentos históricos",
 "Enfoque etnoeducativo afrocaribe del área", "Logros generales y específicos del área", "Estándares básicos de competencia",
 "Competencias básicas", "Derechos Básicos de Aprendizaje (DBA)", "Diseño curricular: mallas por grado y periodo",
 "Metodología", "Recursos y ambientes de aprendizaje", "Intensidad horaria", "Evaluación",
 "Proyectos transversales y articulación con otras áreas", "Planes de apoyo, nivelación y profundización",
 "Atención a la diversidad e inclusión", "Cronograma general del año lectivo", "Bibliografía y webgrafía"
].forEach((t, i) => add(P(`${i + 1}. ${t}`, { after: 40, align: 0 })));
add(BR());

// 1
add(H1("1. IDENTIFICACIÓN INSTITUCIONAL"));
add(table(null, [
 ["Institución", "Institución Educativa Puerto Rey – “Hagamos de la escuela el bien de todos”"],
 ["Ubicación", "Vereda Puerto Rey, Anillo Vial, Corregimiento de La Boquilla (entrando por Tierra Baja), zona norte del Distrito de Cartagena de Indias, Bolívar"],
 ["Naturaleza / carácter / modalidad", "Oficial – Etnoeducativa – Académica"],
 ["Niveles y jornadas", "Preescolar, Básica Primaria, Básica Secundaria y Media Académica; jornadas diurna y nocturna (ciclos de adultos 23, 24 y 25)"],
 ["NIT / Código DANE", "806.004.078-6 / 213001000075"],
 ["Reconocimiento oficial", "Resolución No. 1754 del 29 de mayo de 2008; ciclos de adultos: Decreto 1397 del 19 de septiembre de 2016"],
 ["Rectora / Coordinación", `${L.CFG.directivos.rector} / ${L.CFG.directivos.coordinador}`],
 ["Área", "Humanidades – Idioma Extranjero: Inglés"],
 ["Docente responsable", `${L.CFG.docente.nombre} – ${L.CFG.docente.titulo}`],
 ["Organización del año lectivo", "Tres (3) periodos académicos por año, según el calendario de la Secretaría de Educación Distrital"],
 ["Enfoque pedagógico del área", "Comunicativo, por competencias, con perspectiva etnoeducativa afrocaribe e intercultural"],
 ["Articulación PEI", "Enfoque diferencial afrocolombiano – Cátedra de Estudios Afrocolombianos"],
], [1, 3], { firstBold: true }));

// 2
add(H1("2. INTRODUCCIÓN"));
add(P("En la era de la globalización el inglés se ha consolidado como lengua franca de la ciencia, la tecnología, el comercio, el turismo y la cultura. Su dominio ya no es un lujo sino una necesidad: amplía las oportunidades académicas y laborales de los jóvenes y les permite comunicarse con personas de otras culturas, comprender el mundo y dar a conocer el propio."));
add(P("La educación avanza de la mano con el desarrollo de la sociedad. El contexto actual se caracteriza por la comunicación intercultural, el ritmo creciente de los avances científicos y tecnológicos y los procesos de internacionalización. Por ello, el Ministerio de Educación Nacional (MEN) establece la enseñanza de una lengua extranjera como área obligatoria (Ley 115 de 1994, art. 21 y 23) y, mediante la Ley 1651 de 2013 (Ley de Bilingüismo) y el Programa Nacional de Bilingüismo, orienta a las instituciones para que los estudiantes alcancen niveles de desempeño comunicativo acordes con el Marco Común Europeo de Referencia (MCER)."));
add(P("La lengua posibilita en el educando el desarrollo de habilidades de pensamiento como deducir, argumentar, abstraer, comprender, memorizar y expresar ideas, sentimientos y deseos. Como instrumento de conocimiento, media en la adquisición de saberes de todas las áreas y en la formación de valores, actitudes y destrezas; como instrumento de socialización, facilita la integración del individuo en la sociedad."));
add(P("El presente Plan de Área de Inglés de la Institución Educativa Puerto Rey se fundamenta en los Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés (Guía 22, MEN 2006), los Derechos Básicos de Aprendizaje (DBA) de inglés y el Currículo Sugerido de Inglés (MEN 2016 y 2018). Desarrolla las competencias **lingüística, pragmática y sociolingüística** a través de las cuatro habilidades —**Listening, Reading, Writing y Speaking**— e incorpora de manera transversal el **enfoque etnoeducativo afrocaribe**, de modo que el inglés sea una herramienta para documentar, narrar y difundir la historia, la música, la danza, la gastronomía y las tradiciones de la comunidad de Puerto Rey."));
add(P("El estudio del inglés es además indispensable para la prueba de Estado Saber 11, que evalúa el componente de inglés, y para las oportunidades laborales y de estudio que ofrece Cartagena, una de las principales ciudades turísticas del país, con La Boquilla y la zona norte como destinos de visitantes nacionales y extranjeros."));

// 3
add(H1("3. JUSTIFICACIÓN"));
add(P("Puerto Rey es una vereda afrodescendiente del corregimiento de La Boquilla, en la zona norte de Cartagena, cercana a la Ciénaga de la Virgen (o de Tesca) y a las playas de La Boquilla, destino turístico visitado por personas nacionales y extranjeras. La zona norte vive además un fuerte crecimiento urbanístico, hotelero y de servicios. Este desarrollo trae consigo la demanda de talento humano capaz de comunicarse en inglés. Sin una formación sólida en lengua extranjera, los jóvenes de la comunidad quedan en desventaja frente a estas oportunidades de empleo, emprendimiento y estudio."));
add(P("Por otra parte, los resultados históricos de las pruebas Saber en inglés en las instituciones oficiales rurales de la región se concentran en los niveles A- y A1, lo que evidencia la necesidad de un plan de área progresivo, contextualizado y con metas claras por grado. A la vez, la institución reconoce en su PEI el enfoque diferencial afrocolombiano, por lo que el aprendizaje del inglés no debe desligar al estudiante de su identidad, sino fortalecerla: aprender inglés para contar al mundo quiénes somos."));
add(P("Por ello, esta propuesta se fundamenta en estrategias y metodologías activas —aprendizaje basado en proyectos, enfoque comunicativo, aprendizaje basado en tareas, juegos, canciones, dramatizaciones y uso de TIC— que permitan a los educandos adentrarse en el mundo de escuchar, hablar, leer y escribir en inglés con sentido, partiendo de su realidad cultural, social y económica."));

// 4
add(H1("4. OBJETIVOS Y METAS DE APRENDIZAJE"));
add(H2("4.1 Objetivo general"));
add(P("Desarrollar en los estudiantes de Preescolar (grado Transición) a Undécimo la competencia comunicativa en inglés —lingüística, pragmática y sociolingüística— en las cuatro habilidades, de manera progresiva y acorde con los Estándares, los DBA y el MCER, integrando la cultura afrocaribe de Puerto Rey como contenido y motor del aprendizaje."));
add(H2("4.2 Objetivos específicos"));
[
 "Desarrollar la comprensión y producción oral y escrita en inglés, integrando la cultura afrocaribeña.",
 "Fomentar el reconocimiento y la valoración de la identidad cultural mediante la lengua extranjera.",
 "Utilizar herramientas digitales para crear proyectos de difusión cultural en inglés (podcasts, videos, blogs, murales digitales).",
 "Integrar las tradiciones locales (música, danza, relatos, gastronomía, oficios) en las actividades de aprendizaje del inglés.",
 "Promover la participación comunitaria a través de proyectos bilingües y del English Day institucional.",
 "Preparar a los estudiantes de la Media para la prueba Saber 11 y para el mundo laboral, en especial el sector turístico y de servicios.",
 "Formar actitudes de respeto, tolerancia y valoración de la diversidad cultural propia y de otros pueblos.",
].forEach(t => add(N(t)));
add(H2("4.3 Metas de aprendizaje por nivel (Guía 22 – MCER)"));
add(table(["Grados", "Nivel MCER", "Denominación MEN", "Meta anual en la IE Puerto Rey"], [
 ["Preescolar (Transición)", "Pre-A1", "Sensibilización", "Reconoce y responde a saludos, instrucciones, canciones y vocabulario básico de su entorno."],
 ["1° a 3°", "A1", "Principiante", "Comprende y usa expresiones cotidianas y frases muy básicas sobre sí mismo, su familia y su entorno."],
 ["4° a 5°", "A2.1", "Básico 1", "Comprende frases y expresiones frecuentes; intercambia información sencilla sobre temas conocidos."],
 ["6° a 7°", "A2.2", "Básico 2", "Se comunica en tareas simples y cotidianas; describe su entorno, rutinas y experiencias."],
 ["8° a 9°", "B1.1", "Pre-intermedio 1", "Comprende las ideas principales de textos claros; narra experiencias y expresa opiniones sencillas."],
 ["10° a 11°", "B1.2", "Pre-intermedio 2", "Produce textos sencillos y coherentes; argumenta y defiende ideas sobre temas conocidos."],
], [1.2, 1, 1.4, 5]));
add(P("**Meta institucional anual (Saber 11):** reducir el porcentaje de estudiantes en nivel A- y aumentar el porcentaje en A1 y A2 respecto a los resultados del año anterior. [Completar con los porcentajes reales del reporte de resultados institucional del ICFES]."));

// 5
add(H1("5. MARCO LEGAL"));
add(table(["Norma", "Aspecto que regula para el área de inglés"], [
 ["Constitución Política de Colombia (1991), arts. 7, 10, 67, 68 y 70", "Reconoce la diversidad étnica y cultural de la nación, el derecho a la educación y a una formación que respete y desarrolle la identidad cultural de los grupos étnicos."],
 ["Ley 115 de 1994 – Ley General de Educación", "Art. 21 (literal m) y art. 22 (literal l): adquisición de elementos de conversación, lectura, comprensión y capacidad de expresarse en al menos una lengua extranjera. Art. 23: Humanidades, lengua castellana e idiomas extranjeros como área obligatoria. Arts. 55 a 63: etnoeducación."],
 ["Ley 70 de 1993", "Reconoce los derechos de las comunidades negras, incluido el derecho a una educación acorde con sus necesidades y aspiraciones etnoculturales (arts. 32 a 42)."],
 ["Decreto 804 de 1995", "Reglamenta la atención educativa para grupos étnicos (etnoeducación) y sus principios: integralidad, diversidad lingüística, autonomía, participación comunitaria, interculturalidad."],
 ["Decreto 1122 de 1998", "Establece la Cátedra de Estudios Afrocolombianos en todos los establecimientos educativos."],
 ["Ley 1651 de 2013 – Ley de Bilingüismo", "Modifica la Ley 115 para fortalecer el desarrollo de habilidades comunicativas en lengua extranjera desde la educación básica."],
 ["Decreto 1075 de 2015", "Decreto Único Reglamentario del Sector Educación; compila la normativa sobre currículo, evaluación y etnoeducación."],
 ["Decreto 1290 de 2009 (compilado en el Decreto 1075 de 2015)", "Evaluación del aprendizaje y promoción de los estudiantes; base del Sistema Institucional de Evaluación (SIEE)."],
 ["Decreto 1421 de 2017", "Atención educativa a la población con discapacidad en el marco de la educación inclusiva (PIAR)."],
 ["Ley 1620 de 2013", "Sistema Nacional de Convivencia Escolar y formación para los derechos humanos."],
 ["Guía 22 (MEN, 2006)", "Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés. Adopta el MCER como referente (adoptado por el MEN desde 2004)."],
 ["Currículo Sugerido de Inglés y DBA (MEN, 2016) – grados 6° a 11°", "Mallas de aprendizaje, Derechos Básicos de Aprendizaje y módulos temáticos (Democracia y paz, Salud, Sostenibilidad, Globalización)."],
 ["Currículo Sugerido de Inglés Transición a 5° (MEN, 2018)", "Orientaciones, principios pedagógicos y DBA de inglés para preescolar y primaria."],
 ["Plan Nacional Decenal de Educación 2016–2026", "Lineamientos de calidad, equidad y pertinencia. Al terminar su vigencia se aplica el plan decenal que lo reemplace."],
 ["Lineamientos Curriculares de Idiomas Extranjeros (MEN, 1999)", "Fundamentos del enfoque comunicativo y de la competencia comunicativa."],
 ["PEI y SIEE de la Institución Educativa Puerto Rey", "Horizonte institucional, enfoque diferencial afrocolombiano, escala de valoración y criterios de promoción."],
], [2, 5]));
add(P("A finales de 2004 el Ministerio de Educación adoptó el Marco Común Europeo de Referencia para las Lenguas por la solidez de su propuesta y su aplicabilidad al sector educativo. A partir de este marco se establecieron metas de nivel de lengua para las diferentes poblaciones y se formularon los estándares de competencia en inglés para la educación básica y media, publicados en diciembre de 2006."));

// 6
add(H1("6. MARCO TEÓRICO"));
add(H2("6.1 Enfoque comunicativo (Communicative Language Teaching)"));
add(P("Parte del concepto de **competencia comunicativa** (Hymes, 1972; Canale y Swain, 1980): saber una lengua no es solo conocer su gramática, sino saber usarla de forma adecuada en situaciones reales. El MCER y la Guía 22 organizan esta competencia en tres componentes: **lingüístico** (léxico, gramática, fonología, ortografía), **pragmático** (discursivo y funcional) y **sociolingüístico** (normas sociales y culturales del uso). La finalidad del área no es enseñar la lengua como objeto, sino enseñar a comunicarse con ella."));
add(H2("6.2 Aprendizaje basado en tareas y en proyectos (TBLT y ABP)"));
add(P("Las unidades se organizan alrededor de tareas comunicativas con propósito real (entrevistar a un pescador, guiar a un turista, grabar un podcast) y de proyectos que culminan en un producto socializado ante la comunidad. Estas metodologías son las que propone el Currículo Sugerido del MEN (2016) y favorecen la motivación, el trabajo colaborativo y la autonomía."));
add(H2("6.3 Hipótesis del input comprensible y del filtro afectivo (Krashen, 1982)"));
add(P("El estudiante adquiere la lengua cuando recibe mensajes comprensibles ligeramente por encima de su nivel (i+1) en un ambiente de baja ansiedad. Por ello el aula privilegia canciones, cuentos, imágenes, gestos (Respuesta Física Total – TPR, Asher) y un clima afectivo en el que el error es parte del aprendizaje y objeto de reflexión, no de sanción."));
add(H2("6.4 Aprendizaje significativo y sociocultural"));
add(P("Siguiendo a Ausubel, el nuevo conocimiento se ancla en lo que el estudiante ya sabe; y siguiendo a Vygotsky, se construye en interacción social dentro de la zona de desarrollo próximo, con el andamiaje del docente y de los pares. Por eso los temas parten del entorno del estudiante: su familia, su vereda, sus oficios y su cultura."));
add(H2("6.5 Enfoque intercultural y etnoeducativo"));
add(P("La interculturalidad (Byram, 1997) plantea que aprender una lengua implica desarrollar la competencia comunicativa intercultural: comprender otras culturas sin perder la propia. Desde la etnoeducación afrocolombiana (Ley 70 de 1993, Decreto 804 de 1995), el inglés se convierte en un vehículo para valorar y difundir la cultura afrocaribe y para reconocer la diáspora africana en el Caribe anglófono (Jamaica, Trinidad y Tobago, San Andrés y Providencia)."));
add(H2("6.6 Aprendizaje integrado de contenidos y lengua (CLIL / AICLE)"));
add(P("Siempre que sea posible, el inglés se integra con contenidos de Ciencias Sociales, Ciencias Naturales, Educación Artística y Tecnología, de modo que el estudiante use la lengua para aprender y no solo aprenda la lengua."));

// 7
add(H1("7. MARCO CONTEXTUAL"));
add(P("**El territorio.** Puerto Rey es un asentamiento, vereda del corregimiento de La Boquilla, en la zona norte del Distrito de Cartagena de Indias. Se levanta cerca de la Ciénaga de la Virgen (de Tesca), rodeada de mangles, cangrejos y eneas, la planta con la que antes se tejían las esteras. La institución se ubica en el Anillo Vial, entrando por la vereda de Tierra Baja; el acceso no es sencillo, pues se debe recorrer un largo tramo de carretera abierta."));
add(P("**La población.** La vereda cuenta con aproximadamente 2.300 habitantes, mayoritariamente afrodescendientes, y ha recibido familias migrantes de Venezuela que buscan un mejor porvenir. La comunidad conserva expresiones culturales propias del Caribe colombiano: la música de champeta, bullerengue y picó, la tradición oral de cuentos y relatos de los mayores, la gastronomía basada en el coco, el pescado, la yuca y el plátano, y las celebraciones comunitarias. La presencia de estudiantes venezolanos enriquece el aula con una perspectiva intercultural."));
add(P("**La economía.** Antes, el sustento de los habitantes era la caza de cangrejos y la elaboración de esteras de enea, actividades que han disminuido. Hoy las familias viven principalmente de la agricultura (melón, patilla, arroz, maíz y yuca), afectada por las sequías, y del trabajo en la construcción, el comercio, la pesca y los servicios turísticos de La Boquilla y la zona norte. La comunidad señala que las grandes construcciones y las invasiones de manglares han afectado la naturaleza y las actividades tradicionales. El inglés es una herramienta para que los jóvenes accedan a empleos de calidad, emprendan en turismo comunitario y ecoturismo de manglar y continúen estudios superiores."));
add(P("**Los estudiantes.** Niños, niñas y jóvenes con gran riqueza oral, musical y corporal, que en su mayoría tienen escaso contacto con el inglés fuera del aula y acceso limitado a internet y dispositivos en casa. Por ello el plan privilegia actividades orales, lúdicas y colaborativas, materiales de bajo costo y el uso planificado de los recursos tecnológicos de la institución."));
add(P(`**La institución.** La IE Puerto Rey fue fundada en 1970 y hoy, bajo la rectoría de ${L.CFG.directivos.rector} y la coordinación de ${L.CFG.directivos.coordinador}, ofrece Preescolar, Básica y Media Académica en jornada diurna y ciclos de adultos en jornada nocturna, con carácter etnoeducativo (Ley 70 de 1993 y Decreto 804 de 1995) y articulación entre el PEI y el Proyecto Educativo Comunitario (PEC). [Completar con número de estudiantes y resultados de Saber 11 en inglés de los últimos años].`));
add(H2("7.1 Diagnóstico del área (DOFA)"));
add(table(["Fortalezas", "Debilidades", "Oportunidades", "Amenazas"], [[
 ["Riqueza cultural, musical y oral de los estudiantes.", `Docente de inglés con formación profesional (${L.CFG.docente.titulo}).`, "Gusto de los estudiantes por la música y las actividades lúdicas.", "Materiales del MEN (Way to Go, English Please!, Bunny Bonita)."],
 ["Bajo nivel de inglés de entrada (A- / A1).", "Poco contacto con el idioma fuera del aula.", "Conectividad y dispositivos limitados.", "Intensidad horaria reducida en primaria."],
 ["Turismo de La Boquilla y crecimiento de la zona norte con demanda de personal bilingüe.", "Programas nacionales de bilingüismo y plataformas gratuitas.", "Alianzas con SENA, universidades y voluntarios nativos.", "Cátedra de Estudios Afrocolombianos como eje integrador."],
 ["Deserción escolar y trabajo infantil.", "Percepción del inglés como algo ajeno o difícil.", "Difícil acceso vial e inasistencia en temporadas de lluvia.", "Pérdida de manglares y de oficios tradicionales; sequías que afectan a las familias."],
]].map(r => r.map(x => x.map(t => "• " + t))), [1, 1, 1, 1]));

// 8
add(H1("8. MARCO CONCEPTUAL"));
add(table(["Concepto", "Definición aplicada al área"], [
 ["Competencia comunicativa", "Conjunto de saberes, conocimientos, destrezas y características individuales que permite a una persona realizar acciones en un contexto determinado usando la lengua (MEN, Guía 22)."],
 ["Competencia lingüística", "Conocimiento de los recursos formales de la lengua (léxico, gramática, fonología, ortografía) y capacidad para usarlos en mensajes bien formados."],
 ["Competencia pragmática", "Uso funcional de los recursos lingüísticos: organización del discurso (cohesión y coherencia) y funciones comunicativas (saludar, describir, opinar, persuadir)."],
 ["Competencia sociolingüística", "Conocimiento de las condiciones sociales y culturales del uso de la lengua: registros, normas de cortesía, dialectos y expresiones propias de cada cultura."],
 ["Habilidades comunicativas", "Escucha (Listening), lectura (Reading), escritura (Writing), monólogos y conversación (Speaking: spoken production and spoken interaction)."],
 ["MCER", "Marco Común Europeo de Referencia para las Lenguas: escala de niveles A1, A2, B1, B2, C1, C2 adoptada por el MEN."],
 ["Estándares básicos", "Criterios claros y públicos que permiten establecer los niveles básicos de calidad a los que tienen derecho los estudiantes."],
 ["DBA", "Derechos Básicos de Aprendizaje: conjunto de aprendizajes estructurantes que los estudiantes deben alcanzar en cada grado."],
 ["Bilingüismo", "Diferentes grados de dominio con los que un individuo logra comunicarse en más de una lengua y una cultura."],
 ["Lengua extranjera", "Lengua que no se habla en el ambiente inmediato y local del estudiante y que se aprende principalmente en el aula (caso del inglés en Puerto Rey)."],
 ["Etnoeducación", "Educación para grupos étnicos ligada al ambiente, al proceso productivo, social y cultural, con el debido respeto de sus creencias y tradiciones (Ley 115, art. 55)."],
 ["Interculturalidad", "Capacidad de conocer la cultura propia y otras culturas, de interactuar y enriquecerse mutuamente en relaciones de respeto e igualdad."],
 ["Afrocaribeño", "Relativo a las expresiones culturales de los pueblos de origen africano asentados en el Caribe, como la comunidad de Puerto Rey."],
 ["Diáspora africana", "Dispersión de los pueblos africanos por el mundo como consecuencia de la trata esclavista, que dio origen a las comunidades afrodescendientes de América."],
], [1.3, 5]));
add(P("El fundamento teórico de la enseñanza del inglés se basa en el aspecto semántico-comunicativo: significado y comunicación son dos caras de una misma moneda. Las cuatro habilidades se desarrollan siempre con una clara función social y pedagógica. La lengua es instrumento de comunicación, de pensamiento y de conocimiento, y el contacto con el estilo de vida y la cultura de otros pueblos permite al estudiante desarrollar actitudes de tolerancia y respeto hacia una sociedad multicultural como la colombiana. Los errores que cometen los estudiantes se consideran objeto de reflexión y orientación, no un paso hacia atrás."));

// 9
add(H1("9. FUNDAMENTOS HISTÓRICOS"));
add(H2("9.1 Origen y evolución de la lengua inglesa"));
add(P("El inglés es una lengua germánica occidental originada en los dialectos anglo-frisones llevados a Britania por pueblos germánicos (anglos, sajones y jutos) desde lo que hoy es el noroeste de Alemania, el sur de Dinamarca y el norte de los Países Bajos, a partir del siglo V. El inglés antiguo era un conjunto de dialectos que reflejaba el variado origen de los reinos anglosajones; uno de ellos, el sajón occidental tardío, llegó a dominar."));
add(P("Esta lengua recibió dos grandes influencias: la de los vikingos escandinavos que colonizaron partes de Britania en los siglos VIII y IX, y la de los normandos, que conquistaron Inglaterra en 1066 y aportaron miles de palabras de origen francés y latino. Así surgió el inglés medio (siglos XII–XV), y luego el inglés moderno temprano, la lengua de Shakespeare, marcada por el Gran Cambio Vocálico. Con la expansión colonial británica y, en el siglo XX, con el liderazgo económico y tecnológico de Estados Unidos, el inglés se convirtió en la principal lengua internacional."));
add(H2("9.2 El inglés en el Caribe y la diáspora africana"));
add(P("El inglés también llegó al Caribe con la colonización británica. Allí, el contacto entre lenguas africanas e inglés dio origen a lenguas criollas como el creole de Jamaica y el creole de San Andrés, Providencia y Santa Catalina (Colombia), habladas por comunidades afrodescendientes. Esto demuestra que el inglés es también una lengua de la diáspora africana, y que aprenderlo permite a los estudiantes de Puerto Rey conectarse con pueblos hermanos del Caribe que comparten su historia, su música y su herencia africana, del mismo modo que San Basilio de Palenque conserva la lengua palenquera."));
add(H2("9.3 La enseñanza del inglés en Colombia"));
add(P("Hasta mediados del siglo XX la enseñanza de lenguas en Colombia privilegió el francés y el latín; después de la Segunda Guerra Mundial el inglés ganó protagonismo. El método de gramática-traducción dominó por décadas, seguido del audiolingual. Con los Lineamientos Curriculares (1999), los Estándares (2006), el Programa Nacional de Bilingüismo (2004–2019), la Ley 1651 de 2013, Colombia Bilingüe (2014–2018) y el Currículo Sugerido (2016), el país adoptó el enfoque comunicativo y por competencias, con metas medibles según el MCER."));

// 10
add(H1("10. ENFOQUE ETNOEDUCATIVO AFROCARIBE DEL ÁREA"));
add(P("El área de Inglés con enfoque etnoeducativo afrocaribe busca que los estudiantes desarrollen competencias comunicativas en inglés incorporando contenidos culturales de la comunidad afrocaribe, promoviendo la identidad cultural, la apreciación de la diversidad y la participación activa en la comunidad. La lengua extranjera se utiliza como herramienta para documentar, narrar y difundir tradiciones, historias, música, danza y cultura afrocaribeña, fortaleciendo la competencia comunicativa, digital y cultural."));
add(H2("10.1 Competencias etnoculturales por ciclo"));
add(table(["Ciclo", "Competencias etnoculturales", "Contenidos culturales", "Evidencias"], [
 ["Preescolar (Transición)", "Reconoce saludos, palabras y canciones en inglés relacionadas con su entorno cultural.", "Saludos, rondas, canciones y juegos tradicionales afrocaribeños; vocabulario de la vida cotidiana; dramatización de historias simples.", "Dibujos, dramatizaciones, canciones grabadas y juegos bilingües."],
 ["Primaria (1° a 5°)", "Comprende y produce expresiones básicas en inglés integrando cuentos, canciones y juegos afrocaribeños.", "Vocabulario sobre la comunidad y sus tradiciones; cuentos y leyendas; diálogos, canciones y dramatizaciones bilingües; proyectos digitales simples.", "Presentaciones orales, videos de dramatizaciones, murales bilingües, canciones grabadas."],
 ["Secundaria (6° a 9°)", "Interactúa en inglés con fluidez básica, narrando historias y tradiciones afrocaribeñas.", "Lectura y escritura de textos sobre la cultura afrocaribe; podcasts, videos y presentaciones sobre música, danza y festividades; debates y dramatizaciones; TIC.", "Proyectos, podcasts, videos, diálogos grabados, proyectos multimedia."],
 ["Media (10° y 11°)", "Comunica ideas complejas y difunde la cultura local en inglés.", "Ensayos, artículos y blogs bilingües; documentales y videos educativos; defensa oral de proyectos ante la comunidad; talleres bilingües comunitarios.", "Documentales, blogs, presentaciones bilingües, talleres comunitarios."],
], [1, 2, 3, 2]));
add(H2("10.2 Ejes etnoculturales transversales"));
[
 "**Identidad y territorio:** quiénes somos, nuestra vereda, la ciénaga, el manglar, el mar y la tierra.",
 "**Memoria y tradición oral:** cuentos, leyendas, relatos de los mayores y la historia de la comunidad.",
 "**Música y danza:** champeta, bullerengue, mapalé, picó y sus raíces africanas.",
 "**Gastronomía y oficios:** cocina tradicional, pesca, agricultura, ventas y turismo.",
 "**Derechos y diáspora:** Ley 70, Cátedra de Estudios Afrocolombianos, Benkos Biohó, el Caribe anglófono.",
 "**Ambiente y sostenibilidad:** cuidado de la Ciénaga de la Virgen, los manglares, las playas y la biodiversidad local.",
].forEach(t => add(B(t)));
add(H2("10.3 Participación comunitaria"));
["Grabación de historias, canciones y danzas locales en inglés.", "Creación de material digital bilingüe para difundir la cultura afrocaribeña.", "Talleres de inglés y cultura afrocaribe con la comunidad y los padres de familia.", "Invitación a líderes, sabedores y portadores de tradición para compartir sus saberes, que los estudiantes traducen y presentan en inglés.", "Presentación de proyectos en el English Day y en eventos escolares y comunitarios."].forEach(t => add(B(t)));

// 11
add(H1("11. LOGROS GENERALES Y ESPECÍFICOS DEL ÁREA"));
add(H2("11.1 Logro general"));
add(P("Desarrollar las cuatro habilidades comunicativas —escucha, lectura, escritura y habla— para una educación integral, de modo que el estudiante sea competente comunicativamente: que combine el conocimiento del sistema de la lengua con el de las convenciones del discurso y de la cultura para transmitir y recibir mensajes significativos, valorando su identidad afrocaribe."));
add(H2("11.2 Logros específicos"));
[
 "Reconocer y usar vocabulario en inglés relacionado con su entorno personal, escolar y comunitario a través de la práctica constante.",
 "Identificar y aplicar estructuras gramaticales en diferentes tiempos verbales en contextos comunicativos reales.",
 "Practicar diálogos y juegos de roles para desarrollar la interacción oral.",
 "Comprender textos orales y escritos sencillos aplicando estrategias de lectura y escucha.",
 "Producir textos escritos cortos (descripciones, narraciones, cartas, correos, ensayos) con coherencia y cohesión.",
 "Difundir en inglés elementos de la cultura afrocaribe de Puerto Rey por medio de proyectos y herramientas digitales.",
 "Mostrar respeto, tolerancia y valoración de la diversidad cultural propia y ajena.",
].forEach(t => add(N(t)));
add(H2("11.3 Logros por grado"));
add(table(["Grado", "Nivel", "Logro anual del grado"], G.map(g => [g.grado, g.nivel, g.meta]), [1, 1.4, 5]));

// 12 Estándares
add(H1("12. ESTÁNDARES BÁSICOS DE COMPETENCIA EN INGLÉS (GUÍA 22)"));
const est = {
 "Grados 1° a 3° – Principiante (A1)": {
  "Escucha": ["Entiendo cuando me saludan y se despiden de mí.", "Demuestro comprensión de preguntas sencillas sobre mi familia y mi entorno.", "Sigo la secuencia de un cuento corto apoyado en imágenes.", "Comprendo descripciones cortas y sencillas de objetos y lugares conocidos.", "Identifico a las personas que participan en una conversación.", "Comprendo secuencias relacionadas con hábitos y rutinas."],
  "Lectura": ["Identifico palabras relacionadas entre sí sobre temas que me son familiares.", "Reconozco palabras y frases cortas en inglés en libros, objetos, juguetes, propagandas y lugares de mi escuela.", "Utilizo diagramas para organizar la información de cuentos leídos en clase.", "Disfruto la lectura como una actividad de esparcimiento que me ayuda a descubrir el mundo."],
  "Escritura": ["Copio y transcribo palabras que comprendo y que uso con frecuencia en el salón de clase.", "Escribo el nombre de lugares y elementos que reconozco en una ilustración.", "Escribo mensajes de invitación y felicitación usando formatos sencillos.", "Demuestro conocimiento de las estructuras básicas del inglés."],
  "Monólogos y conversación": ["Respondo a saludos y despedidas.", "Respondo a preguntas sobre cómo me siento.", "Expreso e indico necesidades personales básicas relacionadas con el aula.", "Respondo a preguntas sobre personas, objetos y lugares de mi entorno.", "Pido que me repitan el mensaje cuando no lo comprendo.", "Participo activamente en juegos de palabras y rondas.", "Refuerzo con gestos lo que digo para hacerme entender."]},
 "Grados 4° y 5° – Básico 1 (A2.1)": {
  "Escucha": ["Sigo atentamente lo que dicen mi profesor y mis compañeros durante un juego o una actividad.", "Participo en juegos y actividades siguiendo instrucciones simples.", "Identifico de quién me hablan a partir de su descripción física.", "Identifico objetos, personas y acciones que me son conocidas en un texto descriptivo corto leído por el profesor.", "Memorizo y sigo el ritmo de canciones populares de países angloparlantes."],
  "Lectura": ["Asocio un dibujo con su descripción escrita.", "Utilizo gráficas para representar la información más relevante de un texto.", "Utilizo el diccionario como apoyo a la comprensión de textos.", "Identifico elementos culturales como nombres propios y lugares en textos sencillos.", "Participo en juegos de búsqueda de palabras desconocidas."],
  "Escritura": ["Escribo sobre temas de mi interés.", "Escribo descripciones y narraciones cortas basadas en una secuencia de ilustraciones."],
  "Monólogos y conversación": ["Respondo a preguntas personales como nombre, edad, nacionalidad y dirección, con apoyo de repeticiones cuando sea necesario.", "Mantengo una conversación simple en inglés con un compañero cuando desarrollo una actividad de aula.", "Puedo cortésmente llamar la atención de mi profesor con una frase corta."]},
 "Grados 6° y 7° – Básico 2 (A2.2)": {
  "Escucha": ["Comprendo información básica sobre temas relacionados con mis actividades cotidianas y con mi entorno.", "Comprendo mensajes cortos y simples relacionados con mi entorno y mis intereses personales y académicos.", "Comprendo una descripción oral sobre una situación, persona, lugar u objeto.", "Comprendo la idea general en una descripción y en una narración."],
  "Lectura": ["Comprendo textos literarios, académicos y de interés general escritos con un lenguaje sencillo.", "Comprendo relaciones establecidas por palabras como and (adición), but (contraste), first, second (orden temporal) en enunciados sencillos.", "Valoro la lectura como un hábito importante de enriquecimiento personal y académico."],
  "Escritura": ["Describo con frases cortas personas, lugares, objetos o hechos relacionados con temas y situaciones que me son familiares.", "Completo información personal básica en formatos y documentos sencillos.", "Utilizo vocabulario adecuado para darle coherencia a mis escritos."],
  "Monólogos y conversación": ["Describo con oraciones simples a una persona, lugar u objeto que me son familiares.", "Participo en situaciones comunicativas cotidianas tales como pedir favores, disculparme y agradecer.", "Respondo con frases cortas a preguntas sencillas sobre temas que me son familiares."]},
 "Grados 8° y 9° – Pre-intermedio 1 (B1.1)": {
  "Escucha": ["Sigo las instrucciones dadas en clase para realizar actividades académicas.", "Reconozco los elementos de enlace de un texto oral para identificar su secuencia.", "Muestro una actitud respetuosa y tolerante al escuchar a otros.", "Infiero información específica a partir de un texto oral.", "Identifico la información clave en conversaciones breves tomadas de la vida real, si están acompañadas por imágenes."],
  "Lectura": ["Represento en forma gráfica la información que encuentro en textos que comparan y contrastan objetos, animales y personas.", "Valoro la lectura como una actividad importante para todas las áreas de mi vida.", "Comprendo la información implícita en textos relacionados con temas de mi interés.", "Identifico elementos culturales presentes en textos sencillos."],
  "Escritura": ["Escribo narraciones sobre experiencias personales y hechos a mi alrededor.", "Escribo mensajes en diferentes formatos sobre temas de mi interés.", "Contesto en forma escrita preguntas relacionadas con textos que he leído.", "Produzco textos sencillos con diferentes funciones (describir, narrar y argumentar) sobre temas personales y relacionados con otras asignaturas.", "Edito mis escritos en clase, teniendo en cuenta reglas de ortografía, adecuación del vocabulario y estructuras gramaticales."],
  "Monólogos y conversación": ["Narro historias cortas enlazando mis ideas de manera apropiada.", "Expreso mi opinión sobre asuntos de interés general para mí y mis compañeros.", "Participo espontáneamente en conversaciones sobre temas de mi interés utilizando un lenguaje claro y sencillo."]},
 "Grados 10° y 11° – Pre-intermedio 2 (B1.2)": {
  "Escucha": ["Entiendo instrucciones para ejecutar acciones cotidianas.", "Identifico la idea principal de un texto oral cuando tengo conocimiento previo del tema.", "Identifico personas, situaciones, lugares y el tema en conversaciones sencillas.", "Identifico el propósito de un texto oral.", "Muestro una actitud respetuosa y tolerante cuando escucho a otros.", "Utilizo estrategias adecuadas al propósito y al tipo de texto (activación de conocimientos previos, apoyo en el lenguaje corporal y gestual, uso de imágenes) para comprender lo que escucho."],
  "Lectura": ["Identifico palabras clave dentro del texto que me permiten comprender su sentido general.", "Valoro la lectura como un medio para adquirir información de diferentes disciplinas que amplían mi conocimiento.", "Utilizo estrategias adecuadas al propósito y al tipo de texto.", "Analizo textos descriptivos, narrativos y argumentativos con el fin de comprender las ideas principales y específicas.", "Comprendo variedad de textos informativos provenientes de diferentes fuentes."],
  "Escritura": ["Estructuro mis textos teniendo en cuenta elementos formales del lenguaje como la puntuación, la ortografía, la sintaxis, la coherencia y la cohesión.", "Planeo, reviso y edito mis escritos con la ayuda de mis compañeros y del profesor.", "Valoro la escritura como un medio de expresión de mis ideas y pensamientos.", "Escribo textos expositivos sobre temas de mi interés."],
  "Monólogos y conversación": ["Hago presentaciones orales sobre temas de mi interés y relacionados con el currículo escolar.", "Sustento mis opiniones, planes y proyectos.", "Participo espontáneamente en conversaciones sobre temas de mi interés utilizando un lenguaje claro y sencillo.", "Uso mi conocimiento previo para participar en una conversación."]},
};
Object.entries(est).forEach(([g, hab]) => {
  add(H2(g));
  add(table(["Habilidad", "Estándares"], Object.entries(hab).map(([h, l]) => [h, l.map(x => "• " + x)]), [1, 5], { firstBold: true }));
});

// 13
add(H1("13. COMPETENCIAS BÁSICAS"));
add(table(["Competencia", "Descripción", "Desempeños esperados en el área"], [
 ["Interpretativa", "Comprender e interpretar textos orales, escritos e icónicos en inglés.", ["• Observa láminas de personajes afrocolombianos y de países angloparlantes e identifica su nacionalidad y oficio.", "• Identifica la oración temática y la idea principal en textos propuestos.", "• Analiza la organización gramatical de las oraciones y las identifica en textos."]],
 ["Argumentativa", "Dar razones y explicar sus puntos de vista en inglés.", ["• Demuestra con ejemplos la organización gramatical de las oraciones apoyándose en la información recibida.", "• Expone ventajas y desventajas de un tema (la televisión, las redes sociales, el turismo en su comunidad).", "• Sustenta opiniones con conectores (because, however, therefore)."]],
 ["Propositiva", "Plantear soluciones, crear y transformar textos y situaciones.", ["• Construye sus propias oraciones y textos aplicando las reglas gramaticales estudiadas.", "• Organiza el English Day de la IE Puerto Rey con canciones, dramatizaciones y proyectos culturales en inglés.", "• Recrea cuentos y leyendas locales en inglés utilizando el vocabulario trabajado."]],
 ["Lingüística", "Conocer y usar los recursos formales de la lengua.", ["• Usa vocabulario, gramática y pronunciación adecuados a su nivel."]],
 ["Pragmática", "Organizar el discurso y usarlo con un propósito comunicativo.", ["• Saluda, describe, narra, pide, recomienda y opina según la situación."]],
 ["Sociolingüística", "Usar la lengua de acuerdo con el contexto social y cultural.", ["• Emplea normas de cortesía y reconoce diferencias culturales entre su comunidad y las comunidades angloparlantes."]],
 ["Ciudadana e intercultural", "Convivir, respetar la diferencia y valorar la identidad propia.", ["• Valora la cultura afrocaribe y respeta otras culturas; trabaja en equipo y resuelve conflictos por el diálogo."]],
 ["Digital", "Usar las TIC para aprender y comunicar.", ["• Produce podcasts, videos, murales digitales y blogs en inglés con responsabilidad."]],
], [1, 2, 4]));

// 14 DBA
add(H1("14. DERECHOS BÁSICOS DE APRENDIZAJE (DBA)"));
add(P("Los DBA de inglés (MEN, 2016 y 2018) se distribuyen por periodo en las mallas del numeral 15. A continuación se presentan los DBA de cada grado de Básica Secundaria y Media y los aprendizajes de referencia de Primaria."));
const dba = {
 "Grado 1° y 2° (aprendizajes de referencia)": ["Reconoce instrucciones sencillas relacionadas con su entorno inmediato y responde a ellas.", "Nombra y describe con palabras y frases cortas personas, animales, objetos y lugares de su entorno.", "Expresa gustos y sentimientos con frases memorizadas.", "Participa en canciones, rondas y juegos de palabras."],
 "Grado 3°": ["Comprende y describe algunos detalles en textos cortos y sencillos sobre temas familiares, a partir de imágenes y frases conocidas.", "Responde, de manera oral o escrita, preguntas sencillas sobre textos descriptivos cortos alusivos a temas conocidos y de clase.", "Intercambia ideas y opiniones sencillas con compañeros y profesores, siguiendo modelos o a través de imágenes.", "Describe, de manera oral y escrita, objetos, lugares, personas y comunidades, usando oraciones simples; por ejemplo, su barrio y lo que allí encuentra."],
 "Grado 4°": ["Comprende la idea general y algunos detalles en un texto informativo corto y sencillo.", "Pregunta y responde, de forma oral o escrita, interrogantes relacionados con el quién, cuándo y dónde.", "Intercambia opiniones sencillas sobre un tema de interés a través de oraciones simples y conocidas.", "Compara características básicas de personas, objetos y lugares de su escuela y comunidad a través de oraciones simples."],
 "Grado 5°": ["Comprende información general y específica en un texto narrativo corto sobre temas conocidos y de interés.", "Produce un texto narrativo oral y/o escrito, corto y sencillo, que responde al qué, quién, cuándo y dónde de un evento o anécdota.", "Intercambia información sobre hábitos, gustos y preferencias acerca de temas conocidos siguiendo modelos provistos por el profesor.", "Explica causas y consecuencias de una situación a través de oraciones simples de manera oral y escrita siguiendo un modelo establecido."],
 "Grado 6°": ["Participa en una conversación corta para decir su nombre, edad y datos básicos a profesores, amigos y familiares.", "Solicita y brinda aclaraciones sobre cómo se escriben nombres y palabras desconocidas en una conversación corta.", "Comprende y utiliza palabras familiares y frases cortas sobre rutinas, actividades cotidianas y gustos.", "Comprende instrucciones relacionadas con las actividades y tareas de la clase, la escuela y su comunidad y expresa de manera escrita y oral lo que entiende de estas.", "Describe las características básicas de personas, cosas y lugares de su escuela, ciudad y comunidad a través de frases y oraciones sencillas.", "Responde a preguntas relacionadas con el qué, quién y cuándo después de leer o escuchar un texto corto y sencillo sobre eventos familiares.", "Escribe información personal básica en formatos preestablecidos (nombre, edad, fecha de nacimiento, género, nacionalidad, dirección, teléfono).", "Comprende el tema e información general de un texto corto y sencillo, valiéndose de imágenes, títulos y palabras clave."],
 "Grado 7°": ["Participa en conversaciones cortas en las que brinda información sobre sí mismo, sobre personas, lugares y eventos familiares, usando frases y oraciones sencillas previamente memorizadas.", "Describe, de manera oral, personas, actividades, eventos y experiencias personales con frases y oraciones sencillas previamente ensayadas.", "Escribe textos cortos y sencillos sobre acciones, experiencias y planes familiares, con ayuda de una secuencia de imágenes y un modelo preestablecido.", "Entiende la idea principal y algunos detalles relacionados con actividades, lugares y personas en un texto descriptivo corto, apoyándose en palabras y frases familiares.", "Reconoce información específica relacionada con objetos, personas y acciones cuando le son conocidos y le hablan de manera pausada, con apoyo de ayudas visuales.", "Describe acciones relacionadas con un tema de su entorno familiar o escolar usando oraciones sencillas y apoyándose en imágenes."],
 "Grado 8°": ["Solicita y brinda información sobre experiencias y planes de manera clara y breve.", "Explica por escrito, de forma coherente y sencilla, situaciones y hechos que le son familiares, estableciendo relaciones de adición, secuencia, causa-efecto y comparaciones sencillas.", "Reconoce información específica en textos cortos orales y escritos sobre temas de interés general, usando estrategias de lectura (pre-visualización, predicción, palabras clave, skimming).", "Intercambia información sobre temas académicos del entorno escolar y de interés general a través de conversaciones sencillas, diálogos y juegos de roles.", "Realiza recomendaciones a personas de su comunidad sobre qué hacer, dónde, cuándo o cómo.", "Hace exposiciones breves sobre un tema académico relacionado con su entorno escolar o su comunidad.", "Expresa sus emociones y sentimientos sobre una situación o tema específico de su entorno familiar o escolar, presentando sus razones de forma clara y sencilla.", "Narra brevemente hechos actuales, situaciones cotidianas o sus experiencias propias, en forma oral o escrita."],
 "Grado 9°": ["Explica el porqué de planes y acciones relacionadas con su entorno personal, escolar y comunitario.", "Reconoce relaciones de causa y efecto en lecturas cortas sobre temas académicos.", "Resume la información que ha leído o escuchado sobre temas de su entorno escolar y académico a través de escritos estructurados.", "Realiza exposiciones cortas sobre un tema académico de su interés.", "Expresa su opinión sobre un tema discutido en clase y relacionado con su entorno académico.", "Intercambia información sobre temas del entorno escolar y de interés general en una conversación.", "Identifica el propósito, las partes y el tipo de textos en una lectura o audio cortos y los comparte con sus compañeros.", "Redacta textos de mediana longitud en los cuales realiza recomendaciones o sugerencias sobre situaciones de interés personal, escolar o social."],
 "Grado 10°": ["Distingue información general y específica en textos de opinión y discusiones orales y escritos sobre temas conocidos.", "Explica las ideas de un texto oral o escrito acerca de temas de su interés a partir de su conocimiento previo, inferencias e interpretaciones.", "Redacta textos narrativos, descriptivos y expositivos relacionados con temas de su interés o que le resultan familiares.", "Produce mensajes escritos, tales como cartas y correos electrónicos, claros y bien estructurados teniendo en cuenta el contexto.", "Intercambia opiniones sobre situaciones de interés personal, escolar o social.", "Sostiene conversaciones espontáneas y sencillas acerca de temas de su conocimiento, interés personal o académico.", "Responde preguntas e inquietudes después de hacer una exposición oral sobre temas generales o académicos de interés."],
 "Grado 11°": ["Identifica el propósito de textos orales y escritos de mediana longitud relacionados con temas de interés general y de su entorno académico y lo comparte con otros.", "Explica, tanto en forma oral como escrita, las causas y los efectos, así como el problema y la solución de una situación.", "Redacta textos argumentativos con una estructura clara y sencilla sobre temas académicos.", "Expresa de manera oral y escrita su posición acerca de un tema conocido teniendo en cuenta a quién está dirigido el texto.", "Expresa de manera oral su punto de vista acerca de un tema controversial previamente estudiado.", "Mantiene discusiones formales acerca de temas académicos que ha preparado previamente.", "Narra de manera oral o escrita experiencias personales o historias conocidas."],
};
add(table(["Grado", "Derechos Básicos de Aprendizaje"], Object.entries(dba).map(([g, l]) => [g, l.map((x, i) => `${i + 1}. ${x}`)]), [1, 6], { firstBold: true }));

// 15 Mallas
add(BR());
add(H1("15. DISEÑO CURRICULAR: MALLAS POR GRADO Y PERIODO"));
add(P("Las mallas organizan para cada grado los tres periodos académicos del año lectivo. Cada periodo integra el DBA y el estándar priorizados, los contenidos gramaticales y de vocabulario, el componente etnocultural afrocaribe, los desempeños (saber, hacer, ser) y las evidencias de aprendizaje. Al final de cada periodo se socializa un producto en inglés; el tercer periodo culmina con el **English Day institucional**."));
const filas = [["Unidad / eje temático", "u"], ["DBA", "dba"], ["Estándar", "est"], ["Gramática (Language focus)", "gram"], ["Vocabulario", "voc"], ["Componente etnocultural afrocaribe", "etno"], ["Desempeño – Saber (cognitivo)", "saber"], ["Desempeño – Hacer (procedimental)", "hacer"], ["Desempeño – Ser (actitudinal)", "ser"], ["Evidencias de aprendizaje", "evid"]];
G.forEach((g, i) => {
  if (i > 0) add(BR());
  add(H2(`GRADO ${g.grado}`));
  add(P(`**Nivel de referencia:** ${g.nivel}   ·   **Intensidad:** ${g.horas} hora(s) semanal(es)   ·   **Docente:** ${L.CFG.docente.nombre}`));
  add(P(`**Meta anual del grado:** ${g.meta}`));
  add(table(["Componente", "I PERIODO", "II PERIODO", "III PERIODO"], filas.map(([lab, k]) => [lab, ...g.p.map(p => p[k])]), [1.15, 2, 2, 2], { firstBold: true }));
});

// 16
add(BR());
add(H1("16. METODOLOGÍA"));
add(P("El área adopta el **enfoque comunicativo**, que emplea técnicas integrales para enseñar gramática, vocabulario, expresión oral, comprensión auditiva, lectura y escritura en función de la comunicación real. La gramática no se abandona: se trabaja de manera inductiva y contextualizada (focus on form), y la traducción se usa como apoyo puntual, no como método central."));
add(H2("16.1 Estrategias metodológicas"));
[
 "**Aprendizaje basado en proyectos (ABP):** un proyecto cultural por periodo que termina en un producto en inglés (mural, podcast, video, folleto, documental).",
 "**Aprendizaje basado en tareas (TBLT):** tareas comunicativas con propósito real (entrevistas, encuestas, juegos de roles, guías turísticas).",
 "**Respuesta Física Total (TPR) y aprendizaje lúdico:** canciones, rondas, juegos, competencias de palabras y dinámicas, especialmente en Transición y Primaria.",
 "**Integración cultural:** uso de cuentos, música, danzas y relatos afrocaribeños como textos de trabajo en inglés.",
 "**Trabajo colaborativo:** grupos de creación, roles rotativos, coevaluación y exposiciones.",
 "**Dramatización de diálogos:** práctica de la habilidad del habla en situaciones cotidianas.",
 "**Uso de TIC:** grabación de videos y podcasts con celular, presentaciones, murales digitales, plataformas gratuitas y materiales del MEN (Colombia Aprende).",
 "**Preparación para Saber 11:** talleres semanales en 10° y 11° con preguntas tipo ICFES por partes.",
 "**Participación comunitaria:** sabedores y líderes locales comparten historias que los estudiantes llevan al inglés.",
].forEach(t => add(B(t)));
add(H2("16.2 Estructura de la clase"));
add(table(["Momento", "Propósito", "Actividades sugeridas", "Tiempo aprox."], [
 ["Warm-up (Inicio)", "Activar saberes previos y motivar", "Saludo, canción, juego, pregunta del día, repaso", "10%"],
 ["Presentation (Exploración)", "Presentar el nuevo vocabulario o estructura en contexto", "Imágenes, audio, video, lectura corta, objetos reales", "20%"],
 ["Practice (Práctica controlada)", "Ejercitar la forma con apoyo", "Ejercicios guiados, completar, emparejar, repetir, dictado", "30%"],
 ["Production (Producción libre)", "Usar la lengua con un propósito", "Diálogos, juegos de roles, escritura, exposiciones, proyecto", "30%"],
 ["Wrap-up (Cierre)", "Evaluar y reflexionar", "Exit ticket, autoevaluación, compromiso, tarea", "10%"],
], [1.3, 2, 3, 1]));

// 17
add(H1("17. RECURSOS Y AMBIENTES DE APRENDIZAJE"));
add(table(["Tipo", "Recursos"], [
 ["Físicos", "Tablero, borrador, marcadores, fotocopias, cartulinas, láminas, afiches, flashcards, material reciclable, grabadora/parlante, memoria USB."],
 ["Textos del MEN", "Bunny Bonita (primaria), Way to Go! (6° a 8°), English, Please! (9° a 11°), English for Diversity and Equity (cuando esté disponible), Currículo Sugerido y DBA."],
 ["Consulta", "Diccionarios bilingües (Oxford, Cambridge, Longman, Norma), English Grammar in Use (R. Murphy), cuadernillos y guías de orientación Saber 11 del ICFES."],
 ["Tecnológicos", "Video beam, computadores o tabletas de la sala de informática, celular para grabaciones, YouTube (canales educativos), Colombia Aprende, British Council LearnEnglish Kids/Teens, BBC Learning English, Duolingo, Quizlet, Kahoot, Wordwall, Canva."],
 ["Humanos", "Docente del área, estudiantes monitores, padres de familia, sabedores y líderes de la comunidad, voluntarios y aliados (SENA, universidades)."],
 ["Ambientes", "Aula, rincón bilingüe (English Corner), biblioteca, sala de informática, patio y espacios comunitarios (el manglar, la ciénaga, el parque comunal y la cancha) para salidas pedagógicas."],
], [1, 5], { firstBold: true }));

// 18
add(H1("18. INTENSIDAD HORARIA"));
add(table(["Nivel / grados", "Horas semanales", "Semanas lectivas", "Horas anuales"], [
 ["Preescolar (Transición)", "1", "40", "40"], ["Primaria (1° a 5°)", "2", "40", "80"], ["Secundaria (6° a 9°)", "3", "40", "120"], ["Media (10° y 11°)", "3", "40", "120"],
], [2, 1, 1, 1]));
add(P("Nota: ajustar estas cifras al plan de estudios aprobado por el Consejo Directivo para cada año lectivo. El año lectivo comprende 40 semanas de trabajo académico distribuidas en tres periodos según el calendario académico de la Secretaría de Educación Distrital de Cartagena."));

// 19
add(H1("19. EVALUACIÓN"));
add(P("La evaluación es formativa, continua, integral y participativa, conforme al Decreto 1290 de 2009 y al SIEE institucional. Valora el proceso y el producto, las cuatro habilidades y el componente etnocultural, y utiliza los resultados para retroalimentar y mejorar."));
add(H2("19.1 Tipos y procesos de evaluación"));
["Evaluación diagnóstica (inicio del año y de cada periodo).", "Prueba escrita y quiz.", "Prueba oral (diálogos, exposiciones, lectura en voz alta).", "Prueba práctica (proyectos, productos, dramatizaciones).", "Evaluación de competencias tipo Saber.", "Participación en clase y trabajo colaborativo.", "Heteroevaluación, coevaluación y autoevaluación.", "Portafolio de evidencias (físico o digital)."].forEach(t => add(B(t)));
add(H2("19.2 Criterios y porcentajes"));
add(table(["Dimensión", "Qué se evalúa", "Instrumentos", "%"], [
 ["Saber (cognitivo)", "Vocabulario, gramática, comprensión de lectura y escucha", "Quiz, pruebas escritas, pruebas tipo Saber", "35%"],
 ["Hacer (procedimental)", "Producción oral y escrita, proyectos, tareas, uso de TIC", "Rúbricas, listas de chequeo, portafolio", "40%"],
 ["Ser (actitudinal)", "Responsabilidad, respeto, participación, valoración cultural", "Observación, registro, autoevaluación", "15%"],
 ["Autoevaluación y coevaluación", "Reflexión sobre el propio proceso y el de los pares", "Formatos de auto y coevaluación", "10%"],
], [1.3, 3, 2.5, 0.6]));
add(P("Nota: ajustar los porcentajes a lo establecido en el SIEE de la institución."));
add(H2("19.3 Escala de valoración (Decreto 1290 de 2009)"));
add(table(["Desempeño", "Rango", "Descripción en el área"], [
 ["Superior", "4.5 – 5.0", "Comunica con fluidez y precisión para su nivel, supera los desempeños propuestos y lidera proyectos."],
 ["Alto", "4.0 – 4.49", "Alcanza todos los desempeños con pocos errores que no impiden la comunicación."],
 ["Básico", "3.0 – 3.99", "Alcanza los desempeños mínimos con apoyo del docente o de modelos."],
 ["Bajo", "1.0 – 2.99", "No alcanza los desempeños mínimos; requiere plan de apoyo."],
], [1, 1, 5]));
add(P("Escala del SIEE de la Institución Educativa Puerto Rey: Superior 4.5–5.0, Alto 4.0–4.49, Básico 3.0–3.99 y Bajo 1.0–2.99. Los informes de periodo tienen un peso de 35 % para el primero y el segundo periodo y de 30 % para el tercero."));
add(H2("19.4 Rúbrica general de producción oral (Speaking)"));
add(table(["Criterio", "Superior (5)", "Alto (4)", "Básico (3)", "Bajo (2)"], [
 ["Fluidez", "Habla con naturalidad y pocas pausas", "Algunas pausas que no afectan", "Pausas frecuentes, se apoya en notas", "Lee o no logra expresarse"],
 ["Pronunciación", "Clara y comprensible", "Errores menores", "Errores que a veces dificultan", "Difícil de comprender"],
 ["Vocabulario y gramática", "Variados y precisos para su nivel", "Adecuados con errores menores", "Limitados, errores frecuentes", "Muy limitados"],
 ["Contenido cultural", "Integra con profundidad la cultura local", "Integra la cultura local", "Menciona la cultura local", "No la integra"],
 ["Actitud y trabajo en equipo", "Lidera y apoya a otros", "Participa activamente", "Participa con apoyo", "No participa"],
], [1.3, 1.5, 1.5, 1.5, 1.5], { firstBold: true }));
add(H2("19.5 Rúbrica general de producción escrita (Writing)"));
add(table(["Criterio", "Superior (5)", "Alto (4)", "Básico (3)", "Bajo (2)"], [
 ["Cumplimiento de la tarea", "Cumple completamente el propósito", "Cumple el propósito", "Cumple parcialmente", "No cumple"],
 ["Organización y coherencia", "Ideas claras y bien conectadas", "Ideas claras con conectores básicos", "Ideas poco conectadas", "Ideas desordenadas"],
 ["Gramática y ortografía", "Muy pocos errores", "Errores que no afectan el sentido", "Errores que afectan parcialmente", "Errores que impiden la comprensión"],
 ["Vocabulario", "Amplio y pertinente", "Adecuado", "Básico y repetitivo", "Insuficiente"],
 ["Presentación y creatividad", "Original y cuidada", "Cuidada", "Aceptable", "Descuidada"],
], [1.3, 1.5, 1.5, 1.5, 1.5], { firstBold: true }));

// 20
add(H1("20. PROYECTOS TRANSVERSALES Y ARTICULACIÓN CON OTRAS ÁREAS"));
add(table(["Proyecto / área", "Aporte del área de inglés"], [
 ["English Day institucional (III periodo)", "Muestra de canciones, dramatizaciones, cuentos, danzas presentadas en inglés, stands culturales bilingües y socialización de proyectos de todos los grados."],
 ["Proyecto de aula 'Puerto Rey Speaks English'", "Producción de un archivo digital bilingüe (podcasts, videos, murales) sobre la cultura de Puerto Rey."],
 ["Cátedra de Estudios Afrocolombianos", "Biografías de líderes afro, historia de la diáspora, Ley 70, en inglés."],
 ["PRAE – Proyecto Ambiental Escolar", "Campañas bilingües de cuidado de la ciénaga, los manglares y las playas; vocabulario ambiental."],
 ["Proyecto de Educación Sexual y Construcción de Ciudadanía / Convivencia (Ley 1620)", "Vocabulario de emociones, respeto, derechos; diálogos de resolución de conflictos."],
 ["Aprovechamiento del tiempo libre", "Canciones, deportes y juegos en inglés; club de inglés."],
 ["Lengua Castellana", "Comparación de estructuras, estrategias de lectura y escritura, tradición oral."],
 ["Ciencias Sociales", "Historia, geografía y cultura del Caribe y del mundo angloparlante."],
 ["Ciencias Naturales", "Animales, plantas, cuerpo humano, salud y ambiente (CLIL)."],
 ["Educación Artística", "Música, danza, teatro y artes plásticas en los proyectos."],
 ["Tecnología e Informática", "Creación de contenidos digitales bilingües."],
 ["Emprendimiento", "Inglés para turismo comunitario y atención al cliente (10° y 11°)."],
], [2, 5], { firstBold: true }));

// 21
add(H1("21. PLANES DE APOYO, NIVELACIÓN Y PROFUNDIZACIÓN"));
add(table(["Tipo", "Para quién", "Estrategias", "Momento"], [
 ["Nivelación", "Estudiantes nuevos o que ingresan con vacíos", "Diagnóstico, guía de nivelación, tutoría entre pares", "Inicio del año / ingreso"],
 ["Plan de apoyo / recuperación", "Estudiantes con desempeño Bajo en el periodo", "Taller con actividades de las cuatro habilidades, sustentación oral, trabajo práctico, acompañamiento de padres", "Al finalizar cada periodo según el SIEE"],
 ["Profundización", "Estudiantes con desempeño Superior", "Monitoría, club de inglés, liderazgo del English Day, lecturas graduadas, retos digitales", "Durante todo el año"],
 ["Preparación Saber 11", "Estudiantes de 10° y 11°", "Talleres por partes de la prueba, simulacros, análisis de resultados", "Semanal en I y II periodo"],
], [1.2, 1.6, 3, 1.4], { firstBold: true }));

// 22
add(H1("22. ATENCIÓN A LA DIVERSIDAD E INCLUSIÓN"));
add(P("En cumplimiento del Decreto 1421 de 2017, el área implementa los ajustes razonables establecidos en el Plan Individual de Ajustes Razonables (PIAR) de cada estudiante con discapacidad o con necesidades particulares de aprendizaje, bajo los principios del Diseño Universal para el Aprendizaje (DUA):"));
["**Múltiples formas de representación:** imágenes, gestos, objetos reales, audio, video y subtítulos.", "**Múltiples formas de acción y expresión:** el estudiante puede demostrar lo aprendido dibujando, señalando, dramatizando, grabando o escribiendo.", "**Múltiples formas de implicación:** temas cercanos a su cultura, trabajo en parejas, retos graduados y refuerzo positivo.", "Evaluación flexible: más tiempo, instrucciones simplificadas, menos ítems y apoyo visual.", "Reconocimiento del habla y la cultura propia del estudiante como punto de partida."].forEach(t => add(B(t)));

// 23
add(H1("23. CRONOGRAMA GENERAL DEL AÑO LECTIVO"));
add(table(["Periodo", "Duración aproximada", "Actividades clave del área"], [
 ["I Periodo", "Semanas 1 a 13", "Diagnóstico; unidad 1 en todos los grados; proyecto 1 (identidad y territorio); simulacro Saber 11 diagnóstico (11°)."],
 ["II Periodo", "Semanas 14 a 26", "Unidad 2; proyecto 2 (salud, oficios, música y gastronomía); taller Saber 11; mitad de año: comisión de evaluación."],
 ["III Periodo", "Semanas 27 a 40", "Unidad 3; proyecto 3 (patrimonio y sostenibilidad); ENGLISH DAY institucional; planes de apoyo finales; informe final."],
], [1, 1.5, 5], { firstBold: true }));
add(P("Las fechas exactas se ajustan al calendario académico de cada año expedido por la Secretaría de Educación Distrital de Cartagena."));

// 24
add(H1("24. BIBLIOGRAFÍA Y WEBGRAFÍA"));
[
 "Asher, J. (1969). The Total Physical Response approach to second language learning. The Modern Language Journal, 53(1).",
 "Ausubel, D. (1968). Educational Psychology: A Cognitive View. Holt, Rinehart and Winston.",
 "Byram, M. (1997). Teaching and Assessing Intercultural Communicative Competence. Multilingual Matters.",
 "Canale, M. y Swain, M. (1980). Theoretical bases of communicative approaches to second language teaching and testing. Applied Linguistics, 1(1).",
 "Congreso de la República de Colombia. Ley 70 de 1993; Ley 115 de 1994; Ley 1620 de 2013; Ley 1651 de 2013.",
 "Consejo de Europa (2001). Marco Común Europeo de Referencia para las Lenguas: aprendizaje, enseñanza, evaluación. Volumen complementario (2020).",
 "Harmer, J. (2015). The Practice of English Language Teaching (5th ed.). Pearson.",
 "Hymes, D. (1972). On communicative competence. En Pride y Holmes (eds.), Sociolinguistics. Penguin.",
 "ICFES. Guías de orientación Saber 11 y marcos de referencia de la prueba de inglés.",
 "Krashen, S. (1982). Principles and Practice in Second Language Acquisition. Pergamon.",
 "Ministerio de Educación Nacional (1999). Lineamientos Curriculares: Idiomas Extranjeros.",
 "Ministerio de Educación Nacional (2006). Guía 22. Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés.",
 "Ministerio de Educación Nacional (2016). Derechos Básicos de Aprendizaje de Inglés grados 6° a 11° y Currículo Sugerido de Inglés.",
 "Ministerio de Educación Nacional (2018). Currículo Sugerido de Inglés para Transición a 5° de Primaria.",
 "Ministerio de Educación Nacional. Decreto 804 de 1995; Decreto 1122 de 1998; Decreto 1290 de 2009; Decreto 1075 de 2015; Decreto 1421 de 2017.",
 "Ministerio de Educación Nacional. Textos Way to Go! (6° a 8°), English, Please! (9° a 11°) y Bunny Bonita (primaria).",
 "Murphy, R. English Grammar in Use. Cambridge University Press.",
 "Richards, J. y Rodgers, T. (2014). Approaches and Methods in Language Teaching (3rd ed.). Cambridge University Press.",
 "Vygotsky, L. (1978). Mind in Society. Harvard University Press.",
].forEach(t => add(B(t)));
add(H2("Webgrafía"));
["Colombia Aprende – https://www.colombiaaprende.edu.co", "Ministerio de Educación Nacional – https://www.mineducacion.gov.co", "ICFES – https://www.icfes.gov.co", "British Council LearnEnglish – https://learnenglish.britishcouncil.org", "BBC Learning English – https://www.bbc.co.uk/learningenglish", "YouTube (canales educativos de inglés)."].forEach(t => add(B(t)));

add(SP(), SP());
add(table(null, [[["", "", "________________________________", `**${L.DOC}**`, `Docente de Inglés – ${L.CFG.docente.titulo}`], ["", "", "________________________________", "**Vo. Bo. Coordinación Académica**", `${L.CFG.directivos.coordinador} – IE Puerto Rey`]]], [1, 1]));

if (require.main === module) L.save(L.makeDoc("Plan de Área de Inglés", ch), process.argv[2]);
module.exports = { ch, caps };
