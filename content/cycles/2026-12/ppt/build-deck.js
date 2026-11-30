// Genera el PPT de contenido del mes a partir de deck-data.json.
// Uso: node build-deck.js [deck-data.json] [salida.pptx]
const fs = require('fs'), path = require('path');
const pptxgen = require(process.env.PPTXGEN_PATH || 'pptxgenjs');
const DATA = JSON.parse(fs.readFileSync(process.argv[2] || path.join(__dirname, 'deck-data.json'), 'utf8'));
const OUT = process.argv[3] || path.join(__dirname, 'Iguana-Contenido-Diciembre-2026.pptx');
const LOGO = path.join(__dirname, 'assets', 'logo_green.png');
const C = {off: 'F8F8F6', dark: '383838', lime: 'A7FF6B', green: '39713E', tint: 'E8F5DC', line: 'D6D6D0', mid: '6B6B66', white: 'FFFFFF'};
const F = 'Montserrat';
const W = 13.333, H = 7.5;
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIAS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fechaLarga = p => { const d = pd(p.fecha); return `${DIAS[d.getDay()]} ${d.getDate()}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} · ${p.hora}`; };
const fechaCorta = p => { const d = pd(p.fecha); return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]} · ${p.hora}`; };
const etapaDe = id => DATA.etapas.find(e => e.id === id);
const ETAPA_COLOR = {'awareness-problema': 'FFE9B8', 'awareness-humano': 'FFD9C7', consideracion: C.tint, conversion: C.lime};
const mk = () => ({}); // objetos de opciones nuevos en cada llamada

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = `Iguana · Plan de contenido · ${DATA.marca.mes}`;
pres.author = 'Iguana'; pres.company = 'Iguana';

function base(title, sub) {
  const s = pres.addSlide();
  s.background = {color: C.off};
  s.addShape(pres.ShapeType.rect, {x: 0, y: 0, w: 0.18, h: H, fill: {color: C.green}, line: {color: C.green, width: 0}});
  if (title) s.addText(title, {x: 0.55, y: 0.35, w: 9.6, h: 0.6, fontFace: F, fontSize: 24, bold: true, color: C.dark, margin: 0, isTextBox: true});
  if (sub) s.addText(sub, {x: 0.55, y: 0.92, w: 9.6, h: 0.35, fontFace: F, fontSize: 12, color: C.mid, margin: 0, isTextBox: true});
  s.addImage({path: LOGO, x: W - 1.95, y: 0.32, w: 1.4, h: 1.4 * 360 / 1290});
  s.addText(DATA.marca.handle, {x: W - 2.2, y: H - 0.45, w: 1.65, h: 0.3, fontFace: F, fontSize: 9, color: C.mid, align: 'right', margin: 0, isTextBox: true});
  return s;
}
function chip(s, x, y, w, h, text, on) {
  s.addShape(pres.ShapeType.roundRect, {x, y, w, h, rectRadius: h / 2, fill: {color: on ? C.green : C.off}, line: {color: on ? C.green : C.line, width: 1}});
  s.addText(text, {x, y, w, h, fontFace: F, fontSize: 10, bold: on, color: on ? C.white : C.mid, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
}

// ---------- 1. Portada ----------
{
  const s = pres.addSlide(); s.background = {color: C.green};
  s.addShape(pres.ShapeType.roundRect, {x: 0.8, y: 0.9, w: 7.6, h: 5.7, rectRadius: 0.25, fill: {color: C.off}, line: {color: C.off, width: 0}});
  s.addImage({path: LOGO, x: 1.4, y: 1.5, w: 3.0, h: 3.0 * 360 / 1290});
  s.addText('Plan de contenido', {x: 1.4, y: 3.0, w: 6.6, h: 0.9, fontFace: F, fontSize: 38, bold: true, color: C.dark, margin: 0, isTextBox: true});
  s.addShape(pres.ShapeType.rect, {x: 1.4, y: 3.95, w: 2.2, h: 0.1, fill: {color: C.lime}, line: {color: C.lime, width: 0}});
  s.addText(`${DATA.marca.mes} · ${DATA.marca.campana}`, {x: 1.4, y: 4.25, w: 6.6, h: 0.5, fontFace: F, fontSize: 16, color: C.green, bold: true, margin: 0, isTextBox: true});
  s.addText('Posts y reels de Instagram y Facebook', {x: 1.4, y: 4.8, w: 6.6, h: 0.4, fontFace: F, fontSize: 13, color: C.mid, margin: 0, isTextBox: true});
  s.addShape(pres.ShapeType.ellipse, {x: 9.3, y: 1.3, w: 3.4, h: 3.4, fill: {color: C.lime}, line: {color: C.lime, width: 0}});
  s.addText(String(DATA.piezas.length), {x: 9.3, y: 1.7, w: 3.4, h: 1.7, fontFace: F, fontSize: 96, bold: true, color: C.green, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
  s.addText('piezas', {x: 9.3, y: 3.3, w: 3.4, h: 0.6, fontFace: F, fontSize: 20, bold: true, color: C.green, align: 'center', margin: 0, isTextBox: true});
  const r = DATA.piezas.filter(p => p.formato === 'Reel').length;
  s.addText(`${r} reels · ${DATA.piezas.length - r} posts`, {x: 8.6, y: 5.2, w: 4.8, h: 0.5, fontFace: F, fontSize: 16, color: C.white, align: 'center', margin: 0, isTextBox: true});
  s.addText(DATA.marca.handle, {x: 8.6, y: 5.8, w: 4.8, h: 0.4, fontFace: F, fontSize: 12, color: C.lime, align: 'center', margin: 0, isTextBox: true});
}

// ---------- 2. Calendario de contenido (tabla) ----------
{
  const s = base('Calendario de contenido', `${DATA.marca.mes} · qué se publica y cuándo`);
  const hd = (t) => ({text: t, options: {bold: true, color: C.white, fill: {color: C.green}, fontFace: F, fontSize: 11, valign: 'middle'}});
  const rows = [[hd('#'), hd('Nombre del contenido'), hd('Se publica'), hd('Formato'), hd('Etapa')]];
  DATA.piezas.forEach(p => {
    const e = etapaDe(p.etapa);
    const cell = (t, o = {}) => ({text: t, options: {fontFace: F, fontSize: 11, color: C.dark, valign: 'middle', ...o}});
    rows.push([cell(String(p.n), {bold: true, align: 'center'}), cell(p.nombre, {bold: true}), cell(fechaCorta(p)), cell(p.tipo), cell(e.nombre, {fill: {color: ETAPA_COLOR[p.etapa]}, bold: true, fontSize: 10})]);
  });
  s.addTable(rows, {x: 0.55, y: 1.55, w: W - 1.1, colW: [0.5, 4.6, 2.35, 2.5, 2.28], rowH: [0.45, ...DATA.piezas.map(() => 0.82)], border: {type: 'solid', pt: 0.75, color: C.line}, fill: {color: C.white}});
  s.addText(`Horarios en hora Ecuador, a validar con las métricas. Mismo contenido en Instagram y Facebook. Navidad (24-25/dic): sin pieza nueva.`, {x: 0.55, y: 6.55, w: 10.5, h: 0.4, fontFace: F, fontSize: 10, color: C.mid, margin: 0, isTextBox: true});
}

// ---------- 3. Estrategia ----------
{
  const s = base(`Estrategia · ${DATA.marca.campana}`, 'Objetivo, audiencia y los cuatro frentes del mes');
  s.addText('Objetivo', {x: 0.55, y: 1.5, w: 5.6, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: C.green, margin: 0, isTextBox: true});
  s.addText(DATA.objetivo, {x: 0.55, y: 1.82, w: 5.6, h: 1.2, fontFace: F, fontSize: 12.5, color: C.dark, margin: 0, valign: 'top', isTextBox: true});
  s.addText('Audiencia', {x: 0.55, y: 3.15, w: 5.6, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: C.green, margin: 0, isTextBox: true});
  s.addText(DATA.audiencia.map((t, i) => ({text: t, options: {breakLine: i < DATA.audiencia.length - 1, paraSpaceAfter: 6}})), {x: 0.55, y: 3.48, w: 5.6, h: 3.3, fontFace: F, fontSize: 12, color: C.dark, margin: 0, valign: 'top', isTextBox: true});
  const cw = 3.0, gx = 6.5, pad = 0.2;
  DATA.cajas.forEach((c, i) => {
    const x = gx + (i % 2) * (cw + pad), y = 1.5 + Math.floor(i / 2) * 2.7;
    s.addShape(pres.ShapeType.roundRect, {x, y, w: cw, h: 2.5, rectRadius: 0.12, fill: {color: i % 3 === 0 ? C.green : (i === 1 ? C.dark : C.green)}, line: {color: C.off, width: 0}});
    s.addText(c.titulo, {x: x + 0.2, y: y + 0.15, w: cw - 0.4, h: 0.4, fontFace: F, fontSize: 14, bold: true, color: C.lime, margin: 0, isTextBox: true});
    s.addText(c.items.map((t, k) => ({text: t, options: {bullet: true, breakLine: k < c.items.length - 1, paraSpaceAfter: 4}})), {x: x + 0.2, y: y + 0.62, w: cw - 0.4, h: 1.75, fontFace: F, fontSize: 12, color: C.white, margin: 0, valign: 'top', isTextBox: true});
  });
}

// ---------- 4. Embudo dividido ----------
{
  const s = base('El embudo del mes, dividido', 'Cada etapa tiene su propio objetivo, mensaje y métrica');
  const n = DATA.etapas.length, gw = 0.18, cw = (W - 1.1 - gw * (n - 1)) / n;
  DATA.etapas.forEach((e, i) => {
    const x = 0.55 + i * (cw + gw), piezas = DATA.piezas.filter(p => p.etapa === e.id);
    s.addShape(pres.ShapeType.roundRect, {x, y: 1.5, w: cw, h: 0.75, rectRadius: 0.1, fill: {color: ETAPA_COLOR[e.id]}, line: {color: ETAPA_COLOR[e.id], width: 0}});
    s.addText(e.nombre, {x: x + 0.1, y: 1.5, w: cw - 0.2, h: 0.75, fontFace: F, fontSize: 12, bold: true, color: C.dark, valign: 'middle', margin: 0, isTextBox: true});
    const rows = [['Objetivo', e.objetivo], ['Mensaje', e.mensaje], ['Métrica', e.metrica], ['Piezas', piezas.map(p => `${p.n}. ${p.corto}`).join('\n')]];
    rows.forEach((r, k) => {
      const y = 2.45 + k * 1.06;
      s.addText(r[0].toUpperCase().toLowerCase(), {x, y, w: cw, h: 0.25, fontFace: F, fontSize: 9, bold: true, color: C.green, margin: 0, isTextBox: true});
      s.addText(r[1], {x, y: y + 0.26, w: cw, h: 0.75, fontFace: F, fontSize: 10.5, color: C.dark, valign: 'top', margin: 0, isTextBox: true});
    });
  });
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 6.55, w: W - 1.1, h: 0.55, rectRadius: 0.12, fill: {color: C.green}, line: {color: C.green, width: 0}});
  s.addText([{text: 'Cómo explicamos Iguana este mes:  ', options: {bold: true, color: C.lime}}, {text: DATA.pasos.map((t, i) => `${i + 1}. ${t}`).join('   →   '), options: {color: C.white}}], {x: 0.8, y: 6.55, w: W - 1.6, h: 0.55, fontFace: F, fontSize: 12, valign: 'middle', margin: 0, isTextBox: true});
}

// ---------- 5. Calendario visual ----------
{
  const s = base(`${DATA.marca.mes}`, 'Calendario de publicaciones');
  const first = pd(DATA.piezas[0].fecha), y = first.getFullYear(), m = first.getMonth();
  const dim = new Date(y, m + 1, 0).getDate(), off = (new Date(y, m, 1).getDay() + 6) % 7;
  const cols = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const cw = (W - 1.1) / 7, rows = Math.ceil((off + dim) / 7), top = 1.6, hh = 0.4, rh = Math.min(1.0, (H - top - hh - 0.7) / rows);
  cols.forEach((c, i) => {
    s.addShape(pres.ShapeType.rect, {x: 0.55 + i * cw, y: top, w: cw, h: hh, fill: {color: C.green}, line: {color: C.off, width: 1}});
    s.addText(c, {x: 0.55 + i * cw, y: top, w: cw, h: hh, fontFace: F, fontSize: 10, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
  });
  for (let r = 0; r < rows; r++) for (let c = 0; c < 7; c++) {
    const d = r * 7 + c - off + 1, x = 0.55 + c * cw, yy = top + hh + r * rh;
    const inMonth = d >= 1 && d <= dim, key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const p = inMonth && DATA.piezas.find(q => q.fecha === key), f = inMonth && DATA.feriados.find(q => q.fecha === key);
    s.addShape(pres.ShapeType.rect, {x, y: yy, w: cw, h: rh, fill: {color: p ? C.lime : (f ? C.tint : (inMonth ? C.white : 'EFEFEA'))}, line: {color: C.line, width: 0.75}});
    if (!inMonth) continue;
    s.addText(String(d), {x: x + 0.06, y: yy + 0.03, w: 0.4, h: 0.25, fontFace: F, fontSize: 9, bold: true, color: C.dark, margin: 0, isTextBox: true});
    if (p) s.addText(`${p.n}. ${p.calendario}\n${p.corto}`, {x: x + 0.06, y: yy + 0.28, w: cw - 0.12, h: rh - 0.32, fontFace: F, fontSize: 8, bold: false, color: C.dark, valign: 'top', margin: 0, isTextBox: true});
    else if (f) s.addText(f.texto, {x: x + 0.06, y: yy + 0.28, w: cw - 0.12, h: rh - 0.32, fontFace: F, fontSize: 8, color: C.green, bold: true, valign: 'top', margin: 0, isTextBox: true});
  }
}

// ---------- 6+. Una lámina por pieza (simulación del contenido) ----------
function pantalla(s, scr, x, y, w, h) {
  const bg = {off: C.off, tint: C.tint, green: C.green, chat: 'EFE7DD'}[scr.bg] || C.off;
  s.addShape(pres.ShapeType.roundRect, {x: x - 0.06, y: y - 0.06, w: w + 0.12, h: h + 0.12, rectRadius: 0.22, fill: {color: C.dark}, line: {color: C.dark, width: 0}});
  s.addShape(pres.ShapeType.roundRect, {x, y, w, h, rectRadius: 0.16, fill: {color: bg}, line: {color: bg, width: 0}});
  const k = w / 2.2; // escala
  let cy = y + 0.2 * k;
  if (scr.cabecera) {
    s.addShape(pres.ShapeType.rect, {x: x + 0.08, y: y + 0.12, w: w - 0.16, h: 0.38 * k, fill: {color: C.green}, line: {color: C.green, width: 0}});
    s.addText(scr.cabecera, {x: x + 0.08, y: y + 0.12, w: w - 0.16, h: 0.38 * k, fontFace: F, fontSize: 8 * k, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
    cy = y + 0.65 * k;
  }
  if (scr.persona) {
    const pw = w * 0.5, px = x + (w - pw) / 2, py = y + h * 0.3;
    s.addShape(pres.ShapeType.ellipse, {x: px + pw * 0.25, y: py, w: pw * 0.5, h: pw * 0.5, fill: {color: C.green}, line: {color: C.green, width: 0}});
    s.addShape(pres.ShapeType.roundRect, {x: px, y: py + pw * 0.55, w: pw, h: pw * 0.7, rectRadius: 0.2, fill: {color: C.green}, line: {color: C.green, width: 0}});
    s.addText(scr.persona, {x: x, y: py + pw * 1.28, w: w, h: 0.25, fontFace: F, fontSize: 8 * k, color: C.green, bold: true, align: 'center', margin: 0, isTextBox: true});
  }
  const light = scr.bg === 'green';
  if (scr.cuaderno) {
    const bw = w * 0.52, bx = x + (w - bw) / 2, by = y + h * 0.1;
    s.addShape(pres.ShapeType.roundRect, {x: bx, y: by, w: bw, h: bw * 1.15, rectRadius: 0.06, fill: {color: C.white}, line: {color: C.dark, width: 1.5}});
    for (let i = 0; i < 4; i++) s.addShape(pres.ShapeType.line, {x: bx + bw * 0.15, y: by + bw * (0.3 + i * 0.2), w: bw * 0.7, h: 0, line: {color: C.line, width: 1}});
    s.addText('🔥', {x: bx, y: by - bw * 0.35, w: bw, h: bw * 0.5, fontSize: 30 * k, align: 'center', margin: 0, isTextBox: true});
    cy = y + h * 0.62;
  }
  if (scr.lineas) {
    const top = scr.persona ? y + 0.5 * k : (scr.chat ? y + h * 0.68 : (scr.cuaderno ? y + h * 0.5 : y + h * 0.3));
    const items = scr.lineas.map((l, i) => ({text: l.t, options: {fontSize: (l.s || 14) * k * 0.82, bold: !!l.b, color: l.c === 'green' ? C.green : l.c === 'lime' ? C.lime : l.c === 'white' ? C.white : (light ? C.white : C.dark), breakLine: i < scr.lineas.length - 1, highlight: l.hl ? C.lime : undefined, paraSpaceAfter: 3}}));
    s.addText(items, {x: x + 0.15, y: top, w: w - 0.3, h: scr.persona ? h * 0.22 : (scr.chat ? h * 0.12 : (scr.cuaderno ? h * 0.26 : h * 0.4)), fontFace: F, align: 'center', valign: scr.persona ? 'top' : 'middle', margin: 0, isTextBox: true});
  }
  if (scr.chat) {
    let by = cy + (scr.cabecera ? 0.05 : 0.1);
    scr.chat.forEach(m => {
      const bh = 0.34 * k + Math.ceil(m.t.length / 22) * 0.17 * k, bw = w * 0.8;
      if (m.lado === 'nota') {
        s.addText(m.t, {x: x + 0.1, y: by, w: w - 0.2, h: 0.3 * k, fontFace: F, fontSize: 7.5 * k, italic: true, color: C.mid, align: 'center', margin: 0, isTextBox: true}); by += 0.4 * k; return;
      }
      const out = m.lado === 'out';
      s.addShape(pres.ShapeType.roundRect, {x: out ? x + w - bw - 0.1 : x + 0.1, y: by, w: bw, h: bh, rectRadius: 0.1, fill: {color: out ? 'DCF8C6' : C.white}, line: {color: out ? 'DCF8C6' : C.white, width: 0}});
      s.addText(m.t, {x: (out ? x + w - bw - 0.1 : x + 0.1) + 0.08, y: by, w: bw - 0.16, h: bh, fontFace: F, fontSize: 8.5 * k, color: C.dark, valign: 'middle', margin: 0, isTextBox: true});
      by += bh + 0.1 * k;
    });
  }
  if (scr.sub) {
    s.addShape(pres.ShapeType.roundRect, {x: x + 0.12, y: y + h * 0.78, w: w - 0.24, h: h * 0.16, rectRadius: 0.08, fill: {color: C.dark, transparency: 15}, line: {color: C.dark, width: 0}});
    s.addText(scr.sub.map((t, i) => ({text: t, options: {breakLine: i < scr.sub.length - 1}})), {x: x + 0.12, y: y + h * 0.78, w: w - 0.24, h: h * 0.16, fontFace: F, fontSize: 8 * k, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
  }
  if (scr.pill) {
    const pw = w * 0.8, ph = 0.34 * k;
    s.addShape(pres.ShapeType.roundRect, {x: x + (w - pw) / 2, y: y + h * 0.8, w: pw, h: ph, rectRadius: ph / 2, fill: {color: C.dark}, line: {color: C.dark, width: 0}});
    s.addText(scr.pill, {x: x + (w - pw) / 2, y: y + h * 0.8, w: pw, h: ph, fontFace: F, fontSize: 8.5 * k, bold: true, color: C.lime, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
  }
  s.addText(DATA.marca.handle, {x, y: y + h - 0.3 * k, w, h: 0.22 * k, fontFace: F, fontSize: 6.5 * k, color: light ? C.lime : C.mid, align: 'center', margin: 0, isTextBox: true});
  s.addText(scr.tag, {x, y: y + h + 0.12, w, h: 0.25, fontFace: F, fontSize: 9, bold: true, color: C.green, align: 'center', margin: 0, isTextBox: true});
}

DATA.piezas.forEach(p => {
  const s = pres.addSlide(); s.background = {color: C.off};
  s.addShape(pres.ShapeType.rect, {x: 0, y: 0, w: 0.18, h: H, fill: {color: C.green}, line: {color: C.green, width: 0}});
  // chips de formato y canal
  s.addText('FORMATO', {x: 0.55, y: 0.35, w: 1.1, h: 0.36, fontFace: F, fontSize: 10, bold: true, color: C.dark, margin: 0, valign: 'middle', isTextBox: true});
  ['Reel', 'Carrusel', 'Estático', 'Story'].forEach((f, i) => chip(s, 1.55 + i * 1.05, 0.35, 0.95, 0.36, f, f === p.formato));
  s.addText('CANAL', {x: 6.3, y: 0.35, w: 0.8, h: 0.36, fontFace: F, fontSize: 10, bold: true, color: C.dark, margin: 0, valign: 'middle', isTextBox: true});
  ['FB', 'IG', 'YT', 'WP', 'TikTok'].forEach((c, i) => chip(s, 7.0 + i * 0.72, 0.35, i === 4 ? 0.85 : 0.65, 0.36, c, p.canales.includes(c)));
  s.addImage({path: LOGO, x: W - 1.95, y: 0.34, w: 1.4, h: 1.4 * 360 / 1290});
  // izquierda
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 1.0, w: 5.0, h: 0.5, rectRadius: 0.1, fill: {color: C.lime}, line: {color: C.lime, width: 0}});
  s.addText(`FECHA: ${fechaLarga(p)}`, {x: 0.7, y: 1.0, w: 4.8, h: 0.5, fontFace: F, fontSize: 12, bold: true, color: C.dark, valign: 'middle', margin: 0, isTextBox: true});
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 1.65, w: 5.0, h: 1.0, rectRadius: 0.1, fill: {color: C.white}, line: {color: C.line, width: 1}});
  s.addText([{text: `Pieza ${p.n} de ${DATA.piezas.length} · ${p.tipo}`, options: {fontSize: 9, color: C.mid, breakLine: true}}, {text: p.nombre, options: {fontSize: 13, bold: true, color: C.dark}}], {x: 0.7, y: 1.65, w: 4.7, h: 1.0, fontFace: F, valign: 'middle', margin: 0, isTextBox: true});
  const e = etapaDe(p.etapa);
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 2.8, w: 5.0, h: 0.36, rectRadius: 0.18, fill: {color: ETAPA_COLOR[p.etapa]}, line: {color: ETAPA_COLOR[p.etapa], width: 0}});
  s.addText(`Etapa: ${e.nombre}`, {x: 0.55, y: 2.8, w: 5.0, h: 0.36, fontFace: F, fontSize: 10, bold: true, color: C.dark, align: 'center', valign: 'middle', margin: 0, isTextBox: true});
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 3.3, w: 5.0, h: 3.0, rectRadius: 0.1, fill: {color: C.white}, line: {color: C.line, width: 1}});
  s.addText([
    {text: 'CAPTION', options: {bold: true, color: C.green, fontSize: 9, breakLine: true}},
    {text: p.caption, options: {fontSize: 12, color: C.dark, breakLine: true, paraSpaceAfter: 8}},
    {text: p.hashtags, options: {fontSize: 11, color: C.green, bold: true, breakLine: true, paraSpaceAfter: 8}},
    {text: 'CTA: ', options: {bold: true, fontSize: 11, color: C.dark}}, {text: p.cta, options: {fontSize: 11, color: C.dark, breakLine: true}},
    {text: 'PAUTA: ', options: {bold: true, fontSize: 11, color: C.dark}}, {text: p.pauta, options: {fontSize: 11, color: C.dark}}
  ], {x: 0.7, y: 3.38, w: 4.7, h: 2.85, fontFace: F, valign: 'top', margin: 0, isTextBox: true});
  // derecha: simulación
  const n = p.pantallas.length, big = !!p.pantallas[0].grande;
  const cw = big ? 2.7 : 2.2, ch = big ? 4.8 : 3.91, gap = 0.3, total = n * cw + (n - 1) * gap, x0 = 5.9 + (W - 0.55 - 5.9 - total) / 2;
  p.pantallas.forEach((scr, i) => pantalla(s, scr, x0 + i * (cw + gap), big ? 1.15 : 1.5, cw, ch));
  if (!big) s.addText('Simulación del contenido', {x: 5.9, y: 6.0, w: W - 6.45, h: 0.3, fontFace: F, fontSize: 10, color: C.mid, italic: true, align: 'center', margin: 0, isTextBox: true});
  // pie
  s.addShape(pres.ShapeType.roundRect, {x: 0.55, y: 6.55, w: 5.0, h: 0.5, rectRadius: 0.1, fill: {color: C.white}, line: {color: C.line, width: 1}});
  s.addText([{text: 'LINK: ', options: {bold: true, color: C.dark}}, {text: DATA.marca.whatsapp, options: {color: C.green, hyperlink: {url: DATA.marca.whatsapp}}}], {x: 0.7, y: 6.55, w: 4.8, h: 0.5, fontFace: F, fontSize: 10, valign: 'middle', margin: 0, isTextBox: true});
  s.addText(`Producción: ${p.produccion}`, {x: 5.9, y: 6.55, w: W - 6.45 - 1.9, h: 0.5, fontFace: F, fontSize: 9, color: C.mid, valign: 'middle', margin: 0, isTextBox: true});
  s.addText(DATA.marca.handle, {x: W - 2.2, y: H - 0.45, w: 1.65, h: 0.3, fontFace: F, fontSize: 9, color: C.mid, align: 'right', margin: 0, isTextBox: true});
});

// ---------- Cierre: producción, pauta y pendientes ----------
{
  const s = base('Producción, pauta y pendientes', 'Lo que hay que tener listo antes de publicar');
  const hd = t => ({text: t, options: {bold: true, color: C.white, fill: {color: C.green}, fontFace: F, fontSize: 10.5, valign: 'middle'}});
  const cell = (t, o = {}) => ({text: t, options: {fontFace: F, fontSize: 10, color: C.dark, valign: 'middle', ...o}});
  const rows = [[hd('#'), hd('Contenido'), hd('Producción'), hd('Pauta'), hd('Métrica a revisar a las 48 h')]];
  DATA.piezas.forEach(p => rows.push([cell(String(p.n), {bold: true, align: 'center'}), cell(p.corto, {bold: true}), cell(p.produccion), cell(p.pauta), cell(etapaDe(p.etapa).metrica)]));
  s.addTable(rows, {x: 0.55, y: 1.5, w: W - 1.1, colW: [0.5, 2.3, 4.3, 3.0, 2.13], rowH: [0.4, ...DATA.piezas.map(() => 0.62)], border: {type: 'solid', pt: 0.75, color: C.line}, fill: {color: C.white}});
  s.addText('Pendientes', {x: 0.55, y: 5.2, w: 5, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: C.green, margin: 0, isTextBox: true});
  s.addText(DATA.pendientes.map((t, i) => ({text: t, options: {bullet: true, breakLine: i < DATA.pendientes.length - 1, paraSpaceAfter: 3}})), {x: 0.55, y: 5.55, w: W - 1.1, h: 1.5, fontFace: F, fontSize: 10.5, color: C.dark, margin: 0, valign: 'top', isTextBox: true});
}

pres.writeFile({fileName: OUT}).then(f => console.log('listo:', f));
