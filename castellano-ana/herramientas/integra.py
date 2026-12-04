# Integra el Plan de Área v02 (texto extraído del PDF) con la propuesta reestructurada (docx) en un solo documento final.
# Uso: python3 integra.py bloques.json propuesta.docx salida.docx
import sys, json, re, copy
import docx
from docx.oxml.ns import qn
from docx.oxml import OxmlElement, parse_xml
from docx.shared import Pt

BJ, SRC, OUT = sys.argv[1:4]
B = json.load(open(BJ))
D = docx.Document(SRC)
body = D.element.body
src = list(body)
final_sect = src[-1]
txt = lambda e: ''.join(x.text or '' for x in e.iter(qn('w:t')))
sty = lambda e: (e.find(qn('w:pPr') + '/' + qn('w:pStyle')).get(qn('w:val')) if e.find(qn('w:pPr') + '/' + qn('w:pStyle')) is not None else '')

# ---------- localizar bloques de la propuesta ----------
heads = [(i, sty(e), txt(e)) for i, e in enumerate(src) if e.tag == qn('w:p') and sty(e) in ('Ttulo1', 'Ttulo2')]
sects = [i for i, e in enumerate(src) if e.tag == qn('w:p') and e.find('.//' + qn('w:sectPr')) is not None]
S1_END, S2_END = sects  # párrafos con el salto de sección
lvl = {'Ttulo1': 1, 'Ttulo2': 2}
def blk(title, desde=0, hasta=None):
    k = [j for j, h in enumerate(heads) if h[2].strip() == title]
    assert k, title
    i, s, _ = heads[k[0]]
    fin = None
    for h in heads[k[0] + 1:]:
        if lvl[h[1]] <= lvl[s]: fin = h[0]; break
    lim = [x for x in sects if x > i]
    c = [f for f in [fin] + lim[:1] if f is not None]
    fin = min(c) if c else len(src) - 1
    return src[i + desde: fin if hasta is None else hasta]

# ---------- constructores ----------
def runs(p, t, bold=False, size=None):
    for k, part in enumerate(re.split(r'\*\*', t)):
        if not part: continue
        r = p.add_run(part); r.bold = bold or (k % 2 == 1)
        if size: r.font.size = Pt(size)
def para(t, style=None, bold=False, size=None, center=False):
    p = D.add_paragraph(style=style)
    runs(p, t, bold, size)
    if center: p.alignment = 1
    e = p._p; e.getparent().remove(e); return e
def H(t, n=1, brk=True):
    e = para(t, 'Heading %d' % n)
    if brk and n == 1:
        pPr = e.find(qn('w:pPr')); pb = OxmlElement('w:pageBreakBefore'); pPr.insert(1, pb)
    return e
def LI(t): return para(t, 'List Bullet')
BOR = '<w:tcBorders %s><w:top w:val="single" w:sz="4" w:space="0" w:color="9B9B9B"/><w:left w:val="single" w:sz="4" w:space="0" w:color="9B9B9B"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="9B9B9B"/><w:right w:val="single" w:sz="4" w:space="0" w:color="9B9B9B"/></w:tcBorders>'
def tabla(filas, anchos, cab=True):
    t = D.add_table(rows=len(filas), cols=len(anchos))
    for r, fila in enumerate(filas):
        for c, val in enumerate(fila):
            cell = t.cell(r, c); cell.width = anchos[c]
            tcPr = cell._tc.get_or_add_tcPr()
            tcPr.append(parse_xml(BOR % 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'))
            if cab and r == 0:
                tcPr.append(parse_xml('<w:shd xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" w:val="clear" w:color="auto" w:fill="E8F1F6"/>'))
            p = cell.paragraphs[0]; runs(p, str(val), bold=(cab and r == 0) or (c == 0 and not cab), size=8.5)
            p.paragraph_format.space_after = Pt(2)
            if cab and r == 0 or c > 0 and len(str(val)) < 8: p.alignment = 1
    e = t._tbl; e.getparent().remove(e); return e

def rename(e, new):
    ts = list(e.iter(qn('w:t'))); ts[0].text = new
    for x in ts[1:]: x.text = ''
    return e
def pbreak(e):
    pPr = e.find(qn('w:pPr'))
    if pPr is None: pPr = OxmlElement('w:pPr'); e.insert(0, pPr)
    if pPr.find(qn('w:pageBreakBefore')) is None: pPr.insert(1, OxmlElement('w:pageBreakBefore'))
    return e

# ---------- capítulos del v02 ----------
FIX = [
 ("Plan de Área de Humanidades y Lengua Castellana 2026", "Plan de Área de Humanidades y Lengua Castellana"),
 ("El Plan de Área 2026", "El Plan de Área"), ("el Plan de Área 2026", "el Plan de Área"),
 ("El Plan 2026 ya establecía", "La versión anterior del plan ya establecía"),
 ("Esta articulación se mantiene en la propuesta 2027.", "Esta articulación se mantiene en la presente versión."),
 ("RECURSOS HUMANO:", "Recursos humanos"), ("RECURSOS FÌSICOS:", "Recursos físicos"), ("RECURSOS DE APOYO:", "Recursos de apoyo"),
 ("PROCEDIMIENTOS DE EVALUACIÓN", "Procedimientos de evaluación"),
]
def fix(t):
    for a, b in FIX: t = t.replace(a, b)
    return t
for b in B: b['t'] = fix(b['t'])
idx = {b['t']: i for i, b in enumerate(B) if b['k'] == 'h1'}
def v02(h1):
    i = idx[h1]; j = i + 1
    while j < len(B) and B[j]['k'] != 'h1': j += 1
    return B[i + 1:j]
def render(bl, num=None, sub0=0):
    out = []; k = sub0
    for b in bl:
        t = b['t']
        if b['k'] == 'h2':
            k += 1; out.append(H(f"{num}.{k} {t}" if num else t, 2))
        elif b['k'] == 'li': out.append(LI(t))
        else:
            m = re.match(r'^([a-h]\. (?:Participación activa|Aprendizaje significativo|Contextualización|Construcción colectiva|Lectura crítica|Producción y revisión|Inclusión y flexibilidad|Integración de saberes))\s*(.*)$', t)
            if m:
                out.append(para(f"**{m.group(1)}**"))
                if m.group(2): out.append(para(m.group(2)))
            else: out.append(para(t))
    return out

# ---------- armado ----------
s1, s2, s3 = [], [], []
a = lambda L, *x: [L.extend(i) if isinstance(i, list) else L.append(i) for i in x]

cover = [copy.deepcopy(e) for e in src[0:4]]
rename(cover[2], "Versión 03 – Reestructurada: plan de área completo y malla etnocurricular")
rename(cover[3], "Vigencia: desde su aprobación por el Consejo Académico")
DOCENTE = "Ana Rosa Lambis Arroyo"
DANE = "213001000075"
a(s1, cover, para(""), para("RESPONSABLE DEL ÁREA", bold=True, size=11, center=True),
  para(DOCENTE.upper(), bold=True, size=14, center=True),
  para("Docente de Humanidades y Lengua Castellana · Magíster en educación en español y comunicación", size=10, center=True))
a(s1, H("CONTENIDO"))
IND = ["Presentación", "1. Identificación institucional", "2. Introducción", "3. Contexto institucional", "4. Justificación", "5. Objetivos",
       "6. Marco legal", "7. Marco teórico", "8. Marco conceptual", "9. Diagnóstico y decisiones de mejora", "10. Enfoque curricular y ejes del área",
       "11. Metodología", "12. Trayectoria de aprendizaje y decisiones curriculares por grado", "13. Intensidad horaria",
       "14. Mallas etnocurriculares por grado y período (Transición a Undécimo)", "15. Evaluación", "16. Recursos",
       "17. Inclusión, proyectos integradores y orientaciones para Prejardín y Jardín", "18. Referencias bibliográficas",
       "Anexo A. Trazabilidad temática del documento fuente", "Anexo B. Lista de verificación del comité de área"]
for t in IND: a(s1, para(f"**{t}**" if t[0].isdigit() is False else t))
a(s1, para("Este documento integra en una sola versión el Plan de Área v02 (capítulos institucionales, evaluación, recursos y referencias) y la propuesta reestructurada (diagnóstico, enfoque, trayectoria, mallas etnocurriculares y anexos).", size=9))

pres = blk("Presentación"); pres = [rename(pbreak(copy.deepcopy(pres[0])), "PRESENTACIÓN")] + pres[1:]
a(s1, pres, blk("Alcance e interpretación"))
ident = blk("IDENTIFICACIÓN INSTITUCIONAL")
tb = [e for e in ident if e.tag == qn('w:tbl')][0]
filas = tb.findall(qn('w:tr'))
for etiqueta, valor in (("Código DANE", DANE), ("Área", "Humanidades y Lengua Castellana"), ("Docente responsable", DOCENTE)):
    nr = copy.deepcopy(filas[-1]); cs = nr.findall(qn('w:tc'))
    rename(cs[0], etiqueta); rename(cs[1], valor); tb.append(nr)
for e in ident:
    if e.tag == qn('w:p') and txt(e).startswith("Nota de control"):
        rename(e, "Nota de control: el código DANE de la institución es " + DANE + " (en el documento v02 aparecía con un dígito faltante en el encabezado). Los referentes de Estándar y DBA de esta malla son orientaciones institucionales propuestas, NO citas oficiales; requieren cotejo con los Estándares y DBA del MEN antes de aprobarse.")
a(s1, rename(pbreak(ident[0]), "1. IDENTIFICACIÓN INSTITUCIONAL"), ident[1:])
a(s1, H("2. INTRODUCCIÓN"), render(v02("INTRODUCCIÓN")))
a(s1, H("3. CONTEXTO INSTITUCIONAL"), render(v02("CONTEXTO INSTITUCIONAL")))
a(s1, H("4. JUSTIFICACIÓN"), render(v02("JUSTIFICACIÓN")))
a(s1, H("5. OBJETIVOS"), H("5.1 Objetivo general", 2), render(v02("OBJETIVO GENERAL")), H("5.2 Objetivos específicos", 2), render(v02("OBJETIVOS ESPECÍFICOS")))
a(s1, H("6. MARCO LEGAL"), render(v02("MARCO LEGAL"), 6))
a(s1, H("7. MARCO TEÓRICO"), render(v02("MARCO TEÓRICO"), 7))
a(s1, H("8. MARCO CONCEPTUAL"), render(v02("MARCO CONCEPTUAL"), 8))
dg = blk("I. Diagnóstico y decisiones de mejora")
a(s1, rename(pbreak(dg[0]), "9. DIAGNÓSTICO Y DECISIONES DE MEJORA"), dg[1:])
for e in s1:
    if e.tag == qn('w:p') and txt(e) == "Correcciones lingüísticas y curriculares relevantes": rename(e, "9.1 Correcciones lingüísticas y curriculares relevantes")
en = blk("II. Enfoque curricular, metodológico y de evaluación")
ev_prop = blk("Evaluación")
en = [e for e in en if e not in ev_prop]
a(s1, rename(pbreak(en[0]), "10. ENFOQUE CURRICULAR Y EJES DEL ÁREA"), en[1:])
for e in en:
    t = txt(e)
    for k, n in (("Propósito general", "10.1"), ("Ejes permanentes del área", "10.2"), ("Estrategias didácticas transversales", "10.3")):
        if t == k: rename(e, f"{n} {k}")
a(s1, H("11. METODOLOGÍA"), render(v02("METODOLOGÍA"), 11))
tr = blk("III. Trayectoria de aprendizaje de Transición a Once")
a(s1, rename(pbreak(tr[0]), "12. TRAYECTORIA DE APRENDIZAJE DE TRANSICIÓN A UNDÉCIMO"), tr[1:])
for e in tr:
    if txt(e) == "Espacios comunes en cada grado": rename(e, "12.1 Espacios comunes en cada grado")
dec = blk("Decisiones curriculares por grado")
a(s1, H("12.2 Decisiones curriculares por grado", 2), dec[1:])
# 13 intensidad horaria (tabla del v02 + texto que en el v02 quedó bajo EVALUACIÓN)
ev = v02("EVALUACIÓN")
intens = [b for b in ev if b.get('n') == 164]
ev = [b for b in ev if b.get('n') != 164]
for b in intens:
    if b['t'] in ("Comprensión e interpretación textual.", "Producción textual.", "Literatura.", "Oralidad y comunicación.", "Medios de comunicación y otros sistemas simbólicos.", "Ética de la comunicación."): b['k'] = 'li'
W = 9360
a(s1, H("13. INTENSIDAD HORARIA"),
  para("Horas de clase por nivel. LC: Lengua Castellana; CL: Comprensión Lectora (según el plan de estudios institucional)."),
  tabla([["Nivel", "Preescolar (0°) LC", "Preescolar (0°) CL", "Primaria (1°–5°) LC", "Primaria (1°–5°) CL", "Secundaria (6°–9°) LC", "Secundaria (6°–9°) CL", "Media (10°–11°) LC", "Media (10°–11°) CL"],
         ["Semanal", 4, 1, 4, 1, 4, 1, 4, 1], ["Mensual", 16, 4, 16, 4, 16, 4, 16, 4], ["Periódica", 53, 13, 53, 13, 53, 13, 53, 13], ["Anual", 160, 40, 160, 40, 160, 40, 160, 40]],
        [1400] + [995] * 8),
  render(intens))
a(s1, src[S1_END])

# ---------- sección 2: mallas ----------
mal = src[S1_END + 1:S2_END + 1]
t0 = mal[0]
new = H("14. MALLAS ETNOCURRICULARES POR GRADO Y PERÍODO", brk=False)
a(s2, new, mal[1:])

# ---------- sección 3 ----------
a(s3, H("15. EVALUACIÓN", brk=False))
ev_a = [b for b in ev if b['t'] != "Procedimientos de evaluación" and b.get('n') == 165]
ev_b = ev[len(ev_a):]
a(s3, render(ev_a))
a(s3, tabla([["Desempeño", "Valoración cuantitativa"], ["Superior", "4.5 – 5.0"], ["Alto", "4.0 – 4.49"], ["Básico", "3.0 – 3.99"], ["Bajo", "1.0 – 2.99"]], [3000, 3000]))
a(s3, para("Escala del Sistema Institucional de Evaluación de los Estudiantes (SIEE), Decreto 1290 de 2009.", size=9))
a(s3, render(ev_b, 15))
for t, n in (("Evaluación", "15.2 Evaluación formativa por habilidades"), ("Evaluación diagnóstica y seguimiento", "15.3 Evaluación diagnóstica y seguimiento"), ("Rúbrica orientativa general para 1.º–11.º", "15.4 Rúbrica orientativa general para 1.º–11.º")):
    bl = blk(t); rename(bl[0], n); a(s3, bl)
rec = v02("RECURSOS")
fixed = []
for b in rec:
    if b['t'] == "Textos guía": b = {'k': 'li', 't': "Textos guía"}
    if b['t'].startswith("Periódico mural"):
        fixed += [{'k': 'li', 't': "Periódico mural"}, {'k': 'li', 't': "Video beam"}]; continue
    fixed.append(b)
a(s3, H("16. RECURSOS"), render(fixed, 16))
inc = []
for t, n in (("Inclusión y flexibilidad", "17.1 Inclusión y flexibilidad"), ("Proyectos integradores por ciclos", "17.2 Proyectos integradores por ciclos"),
             ("Orientaciones para los grados de Prejardín y Jardín, cuando la institución los ofrezca", "17.3 Orientaciones para Prejardín y Jardín, cuando la institución los ofrezca")):
    bl = blk(t); rename(bl[0], n); inc += bl
a(s3, H("17. INCLUSIÓN, PROYECTOS INTEGRADORES Y PREESCOLAR"), inc)
REF = [
 "Competencias comunicativas. (s. f.). Programa Todos a Aprender (PTA).",
 "Diccionario general. (s. f.).",
 "Ingenio comunicativo (6.º, 7.º, 8.º, 9.º, 10.º y 11.º). (s. f.). Voluntad.",
 "Marcos generales de los programas curriculares. (1984). Ministerio de Educación Nacional.",
 "Metáfora (6.º grado). (s. f.). Norma.",
 "Ministerio de Educación Nacional. (1998). Lengua castellana: Lineamientos curriculares.",
 "Ministerio de Educación Nacional. (2006). Estándares básicos de competencias en lenguaje, matemáticas, ciencias y ciudadanas.",
 "Ministerio de Educación Nacional. (2016). Derechos básicos de aprendizaje: Lenguaje (Versión 2). Colombia Aprende.",
 "Serie especial cultura y literatura. (s. f.). Norma.",
 "Universidad de Sevilla. (s. f.). Bibliografía imprescindible. https://bib.us.es/humanidades/imprecindibles/bibliografia",
 "Vamos a aprender: Lenguaje (10.º y 11.º). (s. f.). SM.",
]
a(s3, H("18. REFERENCIAS BIBLIOGRÁFICAS"), [para(r) for r in REF])
vr = blk("VII. Referencias de consulta y verificación para aprobación")
chk = blk("Lista de verificación del comité de área")
vr = [e for e in vr if e not in chk]
a(s3, H("18.1 Referentes de consulta y verificación para aprobación", 2), vr[1:])
tz = blk("VI. Anexo de trazabilidad temática del documento fuente")
a(s3, rename(pbreak(tz[0]), "ANEXO A. TRAZABILIDAD TEMÁTICA DEL DOCUMENTO FUENTE"), tz[1:])
a(s3, H("ANEXO B. LISTA DE VERIFICACIÓN DEL COMITÉ DE ÁREA"), chk[1:])

# ---------- reemplazar el cuerpo ----------
for e in list(body): body.remove(e)
for e in s1 + s2 + s3: body.append(e)
body.append(final_sect)

for t in body.iter(qn('w:t')):
    if t.text:
        t.text = t.text.replace("Plan de Área 2026, pp.", "Plan de Área v02, pp.").replace("«Plan de Área de Castellano Puerto Rey 2026»", "«Plan de Área de Castellano Puerto Rey» versión 02")
# encabezados y pies
for part in [s.header for s in D.sections] + [s.footer for s in D.sections] + [s.first_page_header for s in D.sections]:
    for p in part._element.iter(qn('w:t')):
        if p.text == "Versión: PROPUESTA": p.text = "Versión: 03 – Reestructurada"
        p.text = p.text.replace("Vigencia propuesta: 2026", "Vigencia: desde su aprobación").replace("Código DANE: por verificar", "Código DANE: " + DANE)
        p.text = p.text.replace("Propuesta de reestructuración curricular 2026", "Plan de Área de Humanidades y Lengua Castellana – Versión reestructurada")
D.core_properties.title = "Plan de Área de Humanidades y Lengua Castellana – Versión reestructurada"
D.save(OUT)
print("ok", OUT, len(s1), len(s2), len(s3))
