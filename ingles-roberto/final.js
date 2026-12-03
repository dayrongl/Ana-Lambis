// Plan de Área de Inglés – versión final integrada (reestructurada)
// Une los capítulos clásicos del plan (plan.js) con la propuesta reestructurada y la malla etnocurricular (propuesta.js),
// siguiendo los dos modelos institucionales de Lengua Castellana de la IE Puerto Rey.
// Uso: node final.js salida.docx
const L = require('./lib');
const { d, P, C, B, SP } = L;
const { Paragraph, TextRun, AlignmentType } = d;

// ---------- renumeración de capítulos ----------
// número del plan clásico -> número en el documento final
const MAPA = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 16: 13, 11: 14, 12: 15, 13: 16, 14: 17, 18: 19, 19: 21, 17: 22, 20: 23, 21: 24, 22: 25, 23: 26, 24: 27 };
global.PLAN_RENAME = t => {
  const m = t.match(/^(\d+)(\.\d+)?(\.?)\s(.*)$/);
  if (!m || !MAPA[m[1]]) return t;
  if (!m[2]) L.BR(); // cada capítulo inicia en página nueva
  return `${MAPA[m[1]]}${m[2] || ''}${m[3]} ${m[4]}`;
};
const PROP = {
  "Presentación": ["PRESENTACIÓN", true],
  "I. Diagnóstico y decisiones de mejora": ["11. DIAGNÓSTICO Y DECISIONES DE MEJORA", true],
  "Correcciones lingüísticas y curriculares relevantes": ["11.1 Correcciones lingüísticas y curriculares relevantes"],
  "II. Enfoque curricular, metodológico y de evaluación": ["12. ENFOQUE CURRICULAR Y EJES DEL ÁREA", true],
  "Propósito general": ["12.1 Propósito general"],
  "Ejes permanentes del área": ["12.2 Ejes permanentes del área"],
  "Estrategias didácticas transversales": ["12.3 Estrategias didácticas transversales"],
  "III. Trayectoria de aprendizaje de Transición a Once": ["18. TRAYECTORIA DE APRENDIZAJE DE TRANSICIÓN A UNDÉCIMO", true],
  "Espacios comunes en cada grado": ["18.1 Espacios comunes en cada grado"],
  "Evaluación diagnóstica y seguimiento": ["21.6 Evaluación diagnóstica y seguimiento por ciclos"],
  "Rúbrica orientativa general para 1.º–11.º": ["21.7 Rúbrica orientativa general para 1.º–11.º"],
  "Inclusión y flexibilidad": ["25.1 Inclusión y flexibilidad en el aula de inglés"],
  "Proyectos integradores por ciclos («Puerto Rey Speaks English»)": ["23.1 Proyectos integradores por ciclos («Puerto Rey Speaks English»)"],
  "Orientaciones para Prejardín y Jardín, cuando la institución los ofrezca": ["25.2 Orientaciones para Prejardín y Jardín, cuando la institución los ofrezca"],
  "VI. Anexo de trazabilidad temática del documento fuente": ["ANEXO A. TRAZABILIDAD TEMÁTICA DEL PLAN FUENTE", true],
};
global.PROP_RENAME = t => { const r = PROP[t]; if (!r) return t; if (r[1]) L.BR(); return r[0]; };
global.PROP_VERSION = "Versión: 02 – Reestructurada";
global.PROP_VIGENCIA = "Vigencia: desde su aprobación";
global.PROP_PIE = "Plan de Área de Inglés – Versión reestructurada";

L.setOrientation('portrait');
const PL = require('./plan');
const PR = require('./propuesta');
L.setOrientation('portrait');

// ---------- utilidades para extraer bloques ----------
const capIdx = n => PL.caps.findIndex(c => c.t.startsWith(`${n}. `));
const firma = PL.ch.slice(-3); // dos espacios y la tabla de firmas
const finPlan = PL.ch.length - 3;
const cap = n => { const k = capIdx(n); if (k < 0) throw new Error("capítulo " + n); const fin = k + 1 < PL.caps.length ? PL.caps[k + 1].i : finPlan; return PL.ch.slice(PL.caps[k].i, Math.min(fin, finPlan)); };
const SEC = { s1: PR.s1, s3: PR.s3 };
const prop = (t, { sin = [], desde = 0 } = {}) => {
  const k = PR.MARKS.findIndex(m => m.t === t); if (k < 0) throw new Error("bloque " + t);
  const m = PR.MARKS[k], arr = SEC[m.sec];
  const sig = PR.MARKS.slice(k + 1).find(x => x.sec === m.sec && x.lvl <= m.lvl);
  let out = arr.slice(m.i + desde, sig ? sig.i : arr.length);
  sin.forEach(s => { const ex = prop(s); out = out.filter(e => !ex.includes(e)); });
  return out;
};

// ---------- SECCIÓN 1 (vertical): portada a capítulo 19 ----------
const s1 = [];
const a = (...x) => x.flat(Infinity).forEach(e => s1.push(e));
a(L.portada("PLAN DE ÁREA", "HUMANIDADES – IDIOMA EXTRANJERO: INGLÉS", null));
a(C("Versión 02 – Reestructurada · Malla etnocurricular de Preescolar (Transición) a Undécimo", { bold: true, size: 22, color: PR.AZ2 }));
a(L.H1("CONTENIDO"));
const IND = [
  ["Presentación", ""], ["1.", "Identificación institucional"], ["2.", "Introducción"], ["3.", "Justificación"], ["4.", "Objetivos y metas de aprendizaje"],
  ["5.", "Marco legal"], ["6.", "Marco teórico"], ["7.", "Marco contextual y diagnóstico DOFA"], ["8.", "Marco conceptual"], ["9.", "Fundamentos históricos"],
  ["10.", "Enfoque etnoeducativo afrocaribe del área"], ["11.", "Diagnóstico y decisiones de mejora"], ["12.", "Enfoque curricular y ejes del área"],
  ["13.", "Metodología"], ["14.", "Logros generales y específicos del área"], ["15.", "Estándares básicos de competencia (Guía 22)"], ["16.", "Competencias básicas"],
  ["17.", "Derechos Básicos de Aprendizaje (DBA)"], ["18.", "Trayectoria de aprendizaje y decisiones curriculares por grado"], ["19.", "Intensidad horaria"],
  ["20.", "Mallas etnocurriculares por grado y período (36 mallas)"], ["21.", "Evaluación (SIEE institucional)"], ["22.", "Recursos y ambientes de aprendizaje"],
  ["23.", "Proyectos transversales y proyectos integradores"], ["24.", "Planes de apoyo, nivelación y profundización"], ["25.", "Atención a la diversidad e inclusión"],
  ["26.", "Cronograma general del año lectivo"], ["27.", "Bibliografía y webgrafía"], ["Anexo A.", "Trazabilidad temática del plan fuente"], ["Anexo B.", "Lista de verificación del comité de área"],
];
IND.forEach(([n, t]) => a(P(t ? `**${n}** ${t}` : `**${n}**`, { after: 30 })));
a(P("Este documento integra en una sola versión el plan de área completo (capítulos institucionales) y la propuesta de reestructuración curricular con la malla etnocurricular, siguiendo los modelos del área de Lengua Castellana de la institución.", { size: 18 }));

a(prop("Presentación", { sin: ["Contenido del documento"] }));
a(cap(1), prop("IDENTIFICACIÓN INSTITUCIONAL", { desde: 2 }));
[2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(n => a(cap(n)));
a(prop("I. Diagnóstico y decisiones de mejora"));
a(prop("II. Enfoque curricular, metodológico y de evaluación", { sin: ["Evaluación"] }));
a(cap(16), cap(11), cap(12), cap(13), cap(14));
a(prop("III. Trayectoria de aprendizaje de Transición a Once"));
a(L.H2("18.2 Decisiones curriculares por grado"), prop("Decisiones curriculares por grado", { desde: 1 }));
a(cap(18));

// ---------- SECCIÓN 2 (horizontal): mallas ----------
const s2 = [L.H1("20. MALLAS ETNOCURRICULARES POR GRADO Y PERÍODO"), ...PR.s2.slice(1)];

// ---------- SECCIÓN 3 (vertical): capítulos 21 a 27 y anexos ----------
const s3 = [];
const c = (...x) => x.flat(Infinity).forEach(e => s3.push(e));
c(cap(19), prop("Evaluación diagnóstica y seguimiento"), prop("Rúbrica orientativa general para 1.º–11.º"));
c(cap(17));
c(cap(20), prop("Proyectos integradores por ciclos («Puerto Rey Speaks English»)"));
c(cap(21));
c(cap(22), prop("Inclusión y flexibilidad"), prop("Orientaciones para Prejardín y Jardín, cuando la institución los ofrezca"));
c(cap(23));
c(cap(24));
c(B("Márquez Barros, R. (2026). Plan de Área de Inglés, IE Puerto Rey (documento fuente) y Etnocurrículo de Inglés."));
c(prop("VI. Anexo de trazabilidad temática del documento fuente"));
L.BR(); c(L.H1("ANEXO B. LISTA DE VERIFICACIÓN DEL COMITÉ DE ÁREA"), prop("Lista de verificación del comité de área", { desde: 1 }));
c(firma);

L.save(L.makeDocMulti("Plan de Área de Inglés – Versión reestructurada", [
  { landscape: false, children: s1 }, { landscape: true, children: s2 }, { landscape: false, children: s3 },
], PR.header, PR.footer), process.argv[2]);
