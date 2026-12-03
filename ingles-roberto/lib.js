const d = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType,
  HeadingLevel, BorderStyle, LevelFormat, PageOrientation, Header, Footer, PageNumber, PageBreak, VerticalAlign } = d;

const fs = require('fs'), path = require('path');
const FONT = "Arial";
const AZUL = "1F4E79", CLARO = "E2EFDA", ORO = "F4E3B5", GRIS = "F2F2F2", VERDE = "92D050", VERDE_OSC = "375623";
const PAGE_W = 12240, PAGE_H = 15840, MARG = 1080;
let CW = PAGE_H - 2 * MARG; // ancho útil (horizontal por defecto = 13680)
let LANDSCAPE = true;
function setOrientation(o) { LANDSCAPE = o !== 'portrait'; CW = (LANDSCAPE ? PAGE_H : PAGE_W) - 2 * MARG; }

// Datos institucionales y del docente: config.json (fuera de Git). Ver config.example.json
const CFG_FILE = fs.existsSync(path.join(__dirname, 'config.json')) ? 'config.json' : 'config.example.json';
const CFG = JSON.parse(fs.readFileSync(path.join(__dirname, CFG_FILE), 'utf8'));
const INST = CFG.institucion.nombre.toUpperCase();
const DOC = CFG.docente.nombre.toUpperCase();
const LOGO = path.join(__dirname, 'assets', 'logo_ie_puerto_rey.png');

function runs(text, opts = {}) {
  // soporta **negrita** en línea
  const parts = String(text).split(/(\*\*[^*]+\*\*)/);
  return parts.filter(Boolean).map(t => t.startsWith('**')
    ? new TextRun({ text: t.slice(2, -2), bold: true, font: FONT, size: opts.size, color: opts.color })
    : new TextRun({ text: t, bold: opts.bold, italics: opts.italics, font: FONT, size: opts.size, color: opts.color }));
}
const P = (t, o = {}) => new Paragraph({ children: runs(t, o), alignment: o.align || AlignmentType.JUSTIFIED, spacing: { after: o.after ?? 120, line: 276 } });
const C = (t, o = {}) => P(t, { ...o, align: AlignmentType.CENTER });
let PEND=false; const brk=()=>{const b=PEND;PEND=false;return b;};
const H1 = t => new Paragraph({ pageBreakBefore: brk(), heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, font: FONT })] });
const H2 = t => new Paragraph({ pageBreakBefore: brk(), heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, font: FONT })] });
const H3 = t => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t, font: FONT })] });
const B = (t, lvl = 0) => new Paragraph({ numbering: { reference: "bul", level: lvl }, children: runs(t), alignment: AlignmentType.JUSTIFIED, spacing: { after: 60 } });
const N = (t, ref = "num") => new Paragraph({ numbering: { reference: ref, level: 0 }, children: runs(t), spacing: { after: 60 } });
const BR = () => { PEND = true; return []; };
const SP = () => new Paragraph({ children: [], spacing: { after: 60 } });

const border = { style: BorderStyle.SINGLE, size: 4, color: "8EA9C1" };
const borders = { top: border, bottom: border, left: border, right: border };

function cell(content, w, o = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map(t =>
    (t instanceof Paragraph || t instanceof Table) ? t : new Paragraph({ children: runs(t, { bold: o.bold, size: o.size || 18, color: o.color }), alignment: o.align || AlignmentType.LEFT, spacing: { after: 40 } }));
  return new TableCell({
    children: paras, width: { size: w, type: WidthType.DXA }, borders,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 }, columnSpan: o.span, verticalAlign: o.v || VerticalAlign.TOP,
  });
}
// tabla: header = array de textos; rows = array de arrays; widths en proporción
function table(header, rows, prop, o = {}) {
  const total = o.width || CW;
  const HF = o.headFill || AZUL;
  const sum = prop.reduce((a, b) => a + b, 0);
  const w = prop.map(p => Math.floor(total * p / sum));
  w[w.length - 1] += total - w.reduce((a, b) => a + b, 0);
  const trs = [];
  if (header) trs.push(new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, w[i], { bold: true, fill: HF, color: o.headColor || "FFFFFF", align: AlignmentType.CENTER })) }));
  rows.forEach(r => {
    if (r.span) { trs.push(new TableRow({ children: [cell(r.text, total, { bold: true, fill: ORO, span: w.length })] })); return; }
    trs.push(new TableRow({ children: r.map((c, i) => cell(c, w[i], { bold: o.firstBold && i === 0, fill: o.firstBold && i === 0 ? CLARO : undefined })) }));
  });
  return [new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: w, rows: trs }), SP()];
}

// Encabezado institucional oficial: logo + banda verde (como el planeador oficial)
function membrete(total) {
  const lw = Math.round(total * 0.24), rw = total - lw;
  const nb = { style: BorderStyle.SINGLE, size: 8, color: "000000" };
  const bb = { top: nb, bottom: nb, left: nb, right: nb };
  const logo = fs.existsSync(LOGO)
    ? new d.ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 66, height: 70 } })
    : new TextRun({ text: "[LOGO]", font: FONT, size: 16 });
  const I = CFG.institucion;
  const t = (text, o = {}) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text, font: o.font || "Times New Roman", size: o.size || 14, bold: o.bold, italics: o.italics, color: o.color })] });
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: [lw, rw], rows: [new TableRow({ children: [
    new TableCell({ width: { size: lw, type: WidthType.DXA }, borders: bb, verticalAlign: VerticalAlign.CENTER, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [logo] })] }),
    new TableCell({ width: { size: rw, type: WidthType.DXA }, borders: bb, verticalAlign: VerticalAlign.CENTER, shading: { fill: VERDE, type: ShadingType.CLEAR, color: "auto" }, children: [
      t(I.nombre, { font: "Georgia", size: 30, italics: true, bold: true }),
      t(`“${I.lema}”`), t(`NIT. ${I.nit}  DANE ${I.dane}  ${I.resolucion}`), t(I.direccion)] }),
  ] })] });
}

const STYLE_OPTS = {
  styles: {
      default: { document: { run: { font: FONT, size: 22 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: AZUL }, paragraph: { spacing: { before: 300, after: 160 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: AZUL }, paragraph: { spacing: { before: 220, after: 120 }, keepNext: true, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 23, bold: true, color: "2E75B6" }, paragraph: { spacing: { before: 160, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ]
    },
    numbering: { config: [
      { reference: "bul", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } },
        { level: 1, format: LevelFormat.BULLET, text: "◦", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1080, hanging: 270 } } } }] },
      { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
    ]},
};

function makeDoc(title, children) {
  return new d.Document({
    creator: DOC, title,
    ...STYLE_OPTS,
    sections: [{
      properties: { page: { size: LANDSCAPE ? { width: PAGE_W, height: PAGE_H, orientation: PageOrientation.LANDSCAPE } : { width: PAGE_W, height: PAGE_H }, margin: { top: 1900, bottom: MARG, left: MARG, right: MARG, header: 500 } } },
      headers: { default: new Header({ children: [membrete(CW), new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 40, after: 0 }, children: [new TextRun({ text: `${title}`, font: FONT, size: 14, color: "595959" })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `Docente: ${DOC} · Página `, font: FONT, size: 16, color: "595959" }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: "595959" })] })] }) },
      children,
    }],
  });
}

function portada(titulo, subtitulo, anio = '2026') {
  return [
    ...(fs.existsSync(LOGO) ? [new Paragraph({ alignment: AlignmentType.CENTER, children: [new d.ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 120, height: 128 } })] })] : []),
    C(INST, { bold: true, size: 32, color: VERDE_OSC }),
    C(`“${CFG.institucion.lema}” – Carácter etnoeducativo`, { italics: true, size: 20 }),
    C("Vereda Puerto Rey – Anillo Vial, Corregimiento de La Boquilla – Cartagena de Indias, Bolívar", { size: 20 }),
    SP(),
    C(titulo, { bold: true, size: 48, color: AZUL }),
    C(subtitulo, { bold: true, size: 30 }),
    C("Enfoque comunicativo con perspectiva etnoeducativa afrocaribe", { italics: true, size: 24 }),
    SP(), SP(),
    C("RESPONSABLE", { bold: true, size: 22 }),
    C(DOC, { bold: true, size: 28 }),
    C(CFG.docente.titulo, { size: 22 }),
    SP(),
    C("Niveles: Preescolar (Transición), Básica Primaria, Básica Secundaria y Media", { size: 22 }),
    ...(anio ? [C(`Año lectivo ${anio}`, { bold: true, size: 26 })] : []),
    BR(),
  ];
}


// Documento con varias secciones (vertical/horizontal) y encabezado/pie personalizados
// secs: [{ landscape: bool, children: [...] }]; header(total) y footer() devuelven arrays de elementos
function makeDocMulti(title, secs, header, footer) {
  return new d.Document({
    creator: DOC, title,
    ...STYLE_OPTS,
    sections: secs.map(s => {
      const cw = (s.landscape ? PAGE_H : PAGE_W) - 2 * MARG;
      return {
        properties: { page: { size: s.landscape ? { width: PAGE_W, height: PAGE_H, orientation: PageOrientation.LANDSCAPE } : { width: PAGE_W, height: PAGE_H }, margin: { top: 2000, bottom: MARG, left: MARG, right: MARG, header: 450 } } },
        headers: { default: new Header({ children: header(cw) }) },
        footers: { default: new Footer({ children: footer() }) },
        children: s.children,
      };
    }),
  });
}

async function save(doc, file) {
  const buf = await d.Packer.toBuffer(doc);
  require('fs').writeFileSync(file, buf);
  console.log("ok", file);
}

module.exports = { makeDocMulti, PageNumber, Header, Footer, P, C, H1, H2, H3, B, N, BR, SP, table, cell, makeDoc, portada, save, runs, setOrientation, get CW() { return CW; }, AZUL, VERDE, VERDE_OSC, CLARO, GRIS, INST, DOC, CFG, d };
