const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const FA = require("react-icons/fa");
const { applyTheme } = require("/home/claude/.claude/skills/synced/e2583faa-3c51-41b3-a2da-ac6db3b8f458_7f098a27-aed1-46c0-bd99-539399b98921/pptx/scripts/apply_theme.js");

const THEME = {
  name: "DiraSmart Hoteles",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "0B1220", lt1: "FFFFFF", dk2: "16213A", lt2: "EEF2F6",
    accent1: "14A3C7", accent2: "C9A961", accent3: "8FA3B8", accent4: "2FB38A",
    accent5: "D9E1EA", accent6: "233150", hlink: "14A3C7", folHlink: "C9A961",
  },
};
const H = THEME.colors;
const IMG = (n) => __dirname + "/img/" + n;
const W = 13.333, HGT = 7.5;

async function icon(name, color, px = 256) {
  const el = React.createElement(FA[name], { color: "#" + color, size: px });
  const svg = ReactDOMServer.renderToStaticMarkup(el);
  const buf = await sharp(Buffer.from(svg)).resize(px, px).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = "DiraSmart";
  pres.company = "DiraSmart";
  pres.title = "Hoteles inteligentes con KNX y NETx Automation";
  pres.lang = "es-PA";
  const C = pres.SchemeColor;

  // ---------- layouts ----------
  const footerDark = [
    { image: { x: 0.55, y: 7.02, w: 1.45, h: 0.25, path: IMG("logo_w.png") } },
    { text: { text: "dirasmart.com  ·  Soluciones para hoteles", options: { x: 2.15, y: 6.98, w: 6, h: 0.32, fontSize: 9, color: C.accent3, margin: 0 } } },
  ];
  pres.defineSlideMaster({ title: "COVER", background: { color: H.dk1 } });
  pres.defineSlideMaster({
    title: "DARK", background: { color: H.dk1 },
    objects: [
      ...footerDark,
      { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.38, w: 12.2, h: 0.75, fontSize: 28, bold: true, color: C.background1, margin: 0, valign: "middle" } } },
      { placeholder: { options: { name: "sub", type: "body", x: 0.55, y: 1.1, w: 12.2, h: 0.42, fontSize: 14, color: C.accent3, margin: 0, valign: "top" } } },
    ],
    slideNumber: { x: 12.3, y: 6.98, w: 0.6, h: 0.32, fontSize: 9, color: H.accent3, align: "right" },
  });
  pres.defineSlideMaster({
    title: "LIGHT", background: { color: H.lt2 },
    objects: [
      { image: { x: 0.55, y: 7.02, w: 1.45, h: 0.25, path: IMG("logo_g.png") } },
      { text: { text: "dirasmart.com  ·  Soluciones para hoteles", options: { x: 2.15, y: 6.98, w: 6, h: 0.32, fontSize: 9, color: C.accent3, margin: 0 } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.38, w: 12.2, h: 0.75, fontSize: 28, bold: true, color: C.text1, margin: 0, valign: "middle" } } },
      { placeholder: { options: { name: "sub", type: "body", x: 0.55, y: 1.1, w: 12.2, h: 0.42, fontSize: 14, color: C.accent6, margin: 0, valign: "top" } } },
    ],
    slideNumber: { x: 12.3, y: 6.98, w: 0.6, h: 0.32, fontSize: 9, color: H.accent3, align: "right" },
  });

  // ---------- helpers ----------
  const T = (slide, text, o) => slide.addText(text, { isTextBox: true, margin: 0, ...o });
  const card = (slide, x, y, w, h, opts = {}) => slide.addShape(pres.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.08, fill: { color: opts.fill || C.text2 },
    line: { color: opts.line || C.accent6, width: opts.lw ?? 0.75 }, objectName: opts.name || "card",
  });
  const chip = (slide, text, x, y, w, color) => {
    slide.addShape(pres.ShapeType.roundRect, { x, y, w, h: 0.34, rectRadius: 0.17, fill: { color: color || C.accent1 }, line: { color: color || C.accent1 }, objectName: "chip " + text });
    T(slide, text, { x, y, w, h: 0.34, fontSize: 10, bold: true, color: C.text1, align: "center", valign: "middle" });
  };
  const numChip = (slide, n, x, y, color) => {
    slide.addShape(pres.ShapeType.ellipse, { x, y, w: 0.38, h: 0.38, fill: { color: color || C.accent1 }, line: { color: color || C.accent1 }, objectName: "num " + n });
    T(slide, String(n), { x, y, w: 0.38, h: 0.38, fontSize: 12, bold: true, color: C.text1, align: "center", valign: "middle" });
  };
  const iconCircle = async (slide, name, x, y, d, bg, fg) => {
    slide.addShape(pres.ShapeType.ellipse, { x, y, w: d, h: d, fill: { color: bg || C.accent6 }, line: { color: bg || C.accent6 }, objectName: "icon bg " + name });
    slide.addImage({ data: await icon(name, fg || H.accent1), x: x + d * 0.27, y: y + d * 0.27, w: d * 0.46, h: d * 0.46, objectName: "icon " + name });
  };
  const bullets = (items, opts = {}) => items.map((t, i) => ({
    text: t, options: { bullet: { indent: 14 }, breakLine: i < items.length - 1, paraSpaceAfter: opts.gap ?? 6, ...(opts.o || {}) },
  }));
  const photo = (slide, name, x, y, w, h, extra = {}) => slide.addImage({ path: IMG(name), x, y, w, h, sizing: { type: "cover", w, h }, objectName: extra.alt || name, ...extra });
  const caption = (slide, text, x, y, w, color) => T(slide, text, { x, y, w, h: 0.26, fontSize: 9, italic: true, color: color || C.accent3 });

  // =====================================================================
  pres.addSection({ title: "Portada" });
  {
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: "Portada" });
    photo(s, "cover.jpg", 0, 0, W, HGT, { alt: "Habitación de hotel moderna" });
    s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 6.6, h: HGT, fill: { color: H.dk1, transparency: 12 }, line: { color: H.dk1, transparency: 100 }, objectName: "panel oscuro" });
    s.addShape(pres.ShapeType.rect, { x: 6.6, y: 0, w: 1.2, h: HGT, fill: { color: H.dk1, transparency: 55 }, line: { color: H.dk1, transparency: 100 }, objectName: "degradado" });
    s.addImage({ path: IMG("logo_w.png"), x: 0.7, y: 0.6, w: 2.6, h: 0.45, objectName: "Logo DiraSmart" });
    T(s, "PRESENTACIÓN PARA HOTELES · PANAMÁ 2026", { x: 0.7, y: 2.0, w: 5.6, h: 0.3, fontSize: 11, color: C.accent2, charSpacing: 3 });
    T(s, "Hoteles inteligentes con KNX y NETx Automation", { x: 0.7, y: 2.35, w: 5.7, h: 2.25, fontSize: 32, bold: true, color: C.background1, fontFace: "Cambria", valign: "top" });
    T(s, "Habitaciones con sistema abierto, pantallas de cabecera premium y un BMS que integra PMS, clima, iluminación y housekeeping. Todo con procesamiento local, sin depender de la nube.", { x: 0.7, y: 4.7, w: 5.5, h: 1.0, fontSize: 13, color: C.accent5, valign: "top" });
    s.addImage({ path: IMG("knx.png"), x: 0.7, y: 5.85, w: 1.2, h: 0.75, objectName: "KNX Partner" });
    T(s, "KNX Partner certificado", { x: 2.05, y: 5.9, w: 3, h: 0.3, fontSize: 11, bold: true, color: C.background1 });
    T(s, "Integrador en Panamá · residencial, hoteles y comercial", { x: 2.05, y: 6.2, w: 4.2, h: 0.3, fontSize: 10, color: C.accent3 });
    s.addNotes("Portada. Mensaje central: sistema abierto KNX + BMS NETx. Foto cortesía de HDL (catálogo Smart Hotel Solutions).");
  }

  // =====================================================================
  pres.addSection({ title: "Quiénes somos" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Quiénes somos" });
    s.addText("DiraSmart en una página", { placeholder: "title" });
    s.addText("Integradores de automatización en Panamá, certificados KNX, especializados en hogares, hoteles y edificios", { placeholder: "sub" });
    photo(s, "panama.jpg", 0.55, 1.75, 5.2, 4.9, { alt: "Ciudad de Panamá" });
    const stats = [["KNX", "Partner certificado", "desde abril de 2026"], ["5.0 ★", "en Google", "15 reseñas de clientes"], ["100 %", "procesamiento local", "sin nube ni internet"]];
    stats.forEach((st, i) => {
      const x = 6.1 + i * 2.3;
      card(s, x, 1.75, 2.15, 1.55, { name: "stat " + st[0] });
      T(s, st[0], { x: x + 0.15, y: 1.85, w: 1.9, h: 0.6, fontSize: 26, bold: true, color: C.accent1, fontFace: "Cambria" });
      T(s, st[1], { x: x + 0.15, y: 2.48, w: 1.9, h: 0.3, fontSize: 11, bold: true, color: C.background1 });
      T(s, st[2], { x: x + 0.15, y: 2.78, w: 1.9, h: 0.3, fontSize: 9.5, color: C.accent3 });
    });
    T(s, [
      { text: "Diseñamos, programamos y mantenemos ", options: {} },
      { text: "sistemas KNX y BMS", options: { bold: true, color: C.background1 } },
      { text: " para proyectos residenciales y comerciales en Panamá. Para hoteles trabajamos con control de habitación (GRMS), áreas comunes, clima central e integración con el PMS, siempre sobre ", options: {} },
      { text: "estándares abiertos", options: { bold: true, color: C.background1 } },
      { text: " para que el hotel nunca dependa de un solo proveedor.", options: {} },
    ], { x: 6.1, y: 3.5, w: 6.7, h: 1.25, fontSize: 12.5, color: C.accent5, valign: "top" });
    T(s, "TECNOLOGÍAS Y MARCAS CON LAS QUE TRABAJAMOS", { x: 6.1, y: 4.9, w: 6.7, h: 0.3, fontSize: 9.5, bold: true, color: C.accent2, charSpacing: 2 });
    const brands = ["KNX", "NETx Automation", "GVS", "HDL", "Zennio", "Jung", "Gira", "Basalte", "BACnet", "DALI", "Modbus", "Home Assistant"];
    brands.forEach((b, i) => chip(s, b, 6.1 + (i % 4) * 1.7, 5.3 + Math.floor(i / 4) * 0.45, 1.6, i < 2 ? C.accent1 : C.accent6));
    s.addNotes("Quiénes somos. Resaltar: certificación KNX Partner, reseñas 5.0 en Google, procesamiento local. Marcas: KNX y NETx son el núcleo; GVS y HDL para pantallas de hotel; Zennio, Jung, Gira y Basalte para acabados premium.");
  }

  // =====================================================================
  pres.addSection({ title: "Sistemas abiertos" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Sistemas abiertos" });
    s.addText("Sistema abierto vs. sistema propietario", { placeholder: "title" });
    s.addText("La decisión que define los próximos 20 años de operación del hotel", { placeholder: "sub" });
    // left: proprietary
    card(s, 0.55, 1.75, 5.95, 4.95, { line: C.accent6 });
    await iconCircle(s, "FaLock", 0.85, 2.0, 0.6, C.accent6, H.accent3);
    T(s, "Sistema propietario", { x: 1.6, y: 2.0, w: 4.7, h: 0.35, fontSize: 16, bold: true, color: C.background1 });
    T(s, "Control4 · Crestron · Savant · Lutron", { x: 1.6, y: 2.33, w: 4.7, h: 0.3, fontSize: 10.5, color: C.accent3 });
    s.addText(bullets([
      "Un solo fabricante y, normalmente, un solo dealer autorizado en el país",
      "Controlador o procesador central: si falla, falla el sistema completo",
      "Licencias, suscripciones y, en muchos casos, dependencia de la nube",
      "Ampliaciones y repuestos a precio cautivo durante toda la vida del hotel",
      "Si el fabricante descontinúa la línea, el hotel debe reemplazar todo",
    ]), { x: 0.9, y: 2.85, w: 5.4, h: 3.6, fontSize: 12, color: C.accent5, valign: "top", isTextBox: true, margin: 0 });
    // right: KNX
    card(s, 6.85, 1.75, 5.95, 4.95, { line: C.accent1, lw: 1.5 });
    await iconCircle(s, "FaUnlockAlt", 7.15, 2.0, 0.6, C.accent1, H.lt1);
    T(s, "Sistema abierto KNX", { x: 7.9, y: 2.0, w: 4.7, h: 0.35, fontSize: 16, bold: true, color: C.accent1 });
    T(s, "Estándar internacional ISO/IEC 14543-3 · EN 50090", { x: 7.9, y: 2.33, w: 4.7, h: 0.3, fontSize: 10.5, color: C.accent3 });
    s.addText(bullets([
      "Más de 500 fabricantes y 8.000 productos certificados que conviven en el mismo bus",
      "Descentralizado: cada dispositivo tiene su propia inteligencia, no hay punto único de fallo",
      "Procesamiento 100 % local; funciona aunque se caiga internet o el servidor",
      "Más de 30 años en el mercado: un panel de 1995 sigue siendo compatible hoy",
      "Cualquier integrador KNX certificado puede dar soporte; el hotel elige con quién trabajar",
      "Se puede mezclar GVS, HDL, Zennio, Jung o Gira según la categoría de habitación",
    ]), { x: 7.2, y: 2.85, w: 5.4, h: 3.7, fontSize: 12, color: C.background1, valign: "top", isTextBox: true, margin: 0 });
    s.addNotes("Argumento clave: con KNX el hotel es dueño de su instalación. Los propietarios atan al hotel a un dealer. Mencionar que Lutron y Crestron son excelentes productos, pero cerrados.");
  }

  // ----- KNX descentralizado (diagrama)
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Sistemas abiertos" });
    s.addText("KNX: descentralizado por diseño", { placeholder: "title" });
    s.addText("Un solo cable de bus recorre la habitación; cada dispositivo decide por sí mismo y el BMS solo supervisa", { placeholder: "sub" });
    // bus line
    s.addShape(pres.ShapeType.line, { x: 0.9, y: 3.55, w: 11.5, h: 0, line: { color: C.accent2, width: 3 }, objectName: "bus KNX" });
    T(s, "BUS KNX (par trenzado, 29 V)", { x: 0.9, y: 3.62, w: 4, h: 0.28, fontSize: 9, bold: true, color: C.accent2, charSpacing: 1 });
    const devs = [["FaTabletAlt", "Pantalla de cabecera", "clima, escenas, cortinas"], ["FaToggleOn", "Pulsadores", "entrada y baño"], ["FaWalking", "Sensor de presencia", "ocupación y luz"], ["FaThermometerHalf", "Termostato / fancoil", "control de clima"], ["FaBell", "Doorpanel", "número, DND, MUR"], ["FaPlug", "Actuadores", "luces, enchufes, cortinas"]];
    devs.forEach(async (d, i) => {
      const x = 0.9 + i * 1.95;
      s.addShape(pres.ShapeType.line, { x: x + 0.75, y: 2.95, w: 0, h: 0.6, line: { color: C.accent2, width: 1.5 }, objectName: "tap " + i });
      card(s, x, 1.85, 1.5, 1.1, { fill: C.text2, line: C.accent6 });
      s.addImage({ data: await icon(d[0], H.accent1), x: x + 0.55, y: 1.95, w: 0.4, h: 0.4, objectName: "icon " + d[1] });
      T(s, d[1], { x: x + 0.05, y: 2.37, w: 1.4, h: 0.28, fontSize: 9.5, bold: true, color: C.background1, align: "center" });
      T(s, d[2], { x: x + 0.05, y: 2.63, w: 1.4, h: 0.26, fontSize: 8.5, color: C.accent3, align: "center" });
    });
    // below: three principles
    const pr = [["FaProjectDiagram", "Sin controlador central", "La lógica vive en los dispositivos. Si un panel falla, el resto de la habitación y del hotel sigue funcionando."], ["FaServer", "El BMS supervisa, no manda", "NETx lee estados, dispara escenas de check-in / check-out y genera alarmas, pero la habitación no depende del servidor."], ["FaWifi", "Local, sin internet", "Sin cuentas en la nube ni licencias por habitación. La red del hotel puede caerse y el huésped no lo nota."]];
    for (let i = 0; i < 3; i++) {
      const x = 0.9 + i * 3.95;
      await iconCircle(s, pr[i][0], x, 4.25, 0.55, C.accent6, H.accent1);
      T(s, pr[i][1], { x: x + 0.7, y: 4.27, w: 3.1, h: 0.3, fontSize: 13, bold: true, color: C.background1 });
      T(s, pr[i][2], { x: x + 0.7, y: 4.6, w: 3.1, h: 1.4, fontSize: 11, color: C.accent5, valign: "top" });
    }
    s.addNotes("Explicar la diferencia con un procesador central (Crestron/Control4): en KNX la escena 'bienvenida' se ejecuta aunque el servidor esté apagado. NETx se usa para supervisión, PMS y energía.");
  }

  // =====================================================================
  pres.addSection({ title: "Habitación tipo" });
  // ----- Habitación tipo: diagrama propio con productos
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Habitación tipo" });
    s.addText("Habitación tipo: qué instalamos y dónde", { placeholder: "title" });
    s.addText("Habitación estándar en KNX con pantallas GVS y HDL; en las suites solo cambia el acabado, no la arquitectura", { placeholder: "sub" });
    const PX = 3.15, PY = 1.7, PW = 7.05, PH = 3.8;
    photo(s, "hdl_render_full.jpg", PX, PY, PW, PH, { alt: "Habitación de hotel (render HDL)" });
    const pt = (fx, fy) => [PX + fx * PW, PY + fy * PH];
    const dot = (p) => s.addShape(pres.ShapeType.ellipse, { x: p[0] - 0.09, y: p[1] - 0.09, w: 0.18, h: 0.18, fill: { color: C.accent1 }, line: { color: C.background1, width: 1.5 }, objectName: "punto" });
    const link = (from, to) => {
      const x = Math.min(from[0], to[0]), y = Math.min(from[1], to[1]);
      const w = Math.abs(to[0] - from[0]), h = Math.abs(to[1] - from[1]);
      const flipH = from[0] > to[0], flipV = from[1] > to[1];
      s.addShape(pres.ShapeType.line, { x, y, w, h, flipH: flipH !== flipV ? true : false, line: { color: C.accent1, width: 1.25, dashType: "sysDash" }, objectName: "línea" });
    };
    const callout = async (x, y, w, h, img, title, desc, target, side) => {
      card(s, x, y, w, h, { fill: C.text2, line: C.accent6 });
      if (img.startsWith("Fa")) s.addImage({ data: await icon(img, H.accent1), x: x + 0.12, y: y + (h - 0.5) / 2, w: 0.5, h: 0.5, objectName: "icono " + title });
      else s.addImage({ path: IMG(img), x: x + 0.08, y: y + 0.1, w: 0.62, h: h - 0.2, sizing: { type: "contain", w: 0.62, h: h - 0.2 }, objectName: title });
      T(s, title, { x: x + 0.78, y: y + 0.08, w: w - 0.86, h: 0.36, fontSize: 9.5, bold: true, color: C.background1, valign: "top" });
      T(s, desc, { x: x + 0.78, y: y + 0.44, w: w - 0.86, h: h - 0.5, fontSize: 8, color: C.accent3, valign: "top" });
      const from = side === "L" ? [x + w, y + h / 2] : side === "R" ? [x, y + h / 2] : [x + w / 2, y];
      const to = pt(...target);
      link(from, to); dot(to);
    };
    const L = [
      ["z_eyezen.jpg", "Sensor de presencia", "En el techo: detecta al huésped y apaga clima y luces si la habitación queda vacía.", [0.5, 0.04]],
      ["z_allinbox.jpg", "Actuador KNX (clóset)", "Un módulo gobierna luces, fancoil, cortinas y enchufes de la habitación.", [0.31, 0.29]],
      ["hdl_doorbell.jpg", "Doorpanel HDL", "Número, timbre y 'No molestar' / 'Limpiar' visibles desde el pasillo.", [0.40, 0.40]],
      ["hdl_tile_card.jpg", "Tarjetero HDL Tile", "Activa la habitación con la tarjeta; 'todo apagado' al salir.", [0.37, 0.50]],
    ];
    for (let i = 0; i < L.length; i++) await callout(0.55, 1.7 + i * 1.3, 2.45, 1.2, ...L[i], "L");
    const R = [
      ["gvs_v40.png", "Termostato GVS V40 · 4\"", "Controla el fancoil con los límites que fija el hotel; se alimenta del bus.", [0.476, 0.168]],
      ["FaWindowMaximize", "Motor de cortina", "Abre al check-in de día; cierra en modo dormir.", [0.965, 0.30]],
      ["gvs_v50.png", "Cabecera GVS V50 · 5\"", "Escenas, luz, clima, cortinas, DND/MUR y timbre; se activa al acercarse.", [0.651, 0.493]],
      ["FaLock", "Cerradura integrada", "Salto, Vingcard, Dormakaba u Onity: al abrir, escena de bienvenida.", [0.426, 0.545]],
    ];
    for (let i = 0; i < R.length; i++) await callout(10.35, 1.7 + i * 1.3, 2.45, 1.2, ...R[i], "R");
    const B = [
      ["gvs_slim.png", "Pulsadores GVS Slim", "Baño y entrada: cristal táctil de 2/4/6 botones; luz de cortesía nocturna.", [0.381, 0.465]],
      ["FaLightbulb", "Iluminación DALI / KNX", "Lectura, relax y dormir con una pulsación; luz cálida regulable.", [0.715, 0.46]],
      ["hdl_tile_thermo.jpg", "Enchufes y USB HDL Tile", "Mismo acabado en toda la habitación: latón, bronce, negro o marfil.", [0.60, 0.60]],
    ];
    for (let i = 0; i < B.length; i++) await callout(3.15 + i * 2.4, 5.7, 2.3, 1.05, ...B[i], "B");
    s.addNotes("Diagrama propio de habitación tipo. Productos: sensor y actuador Zennio, doorpanel y tarjetero HDL, pantallas GVS. En suites se sustituyen las pantallas por Zennio Flat, Jung o Basalte sin cambiar la arquitectura.");
  }

  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Habitación tipo" });
    s.addText("Habitación tipo premium: versión Zennio", { placeholder: "title" });
    s.addText("La misma habitación con pulsadores de cristal Zennio Flat y Tecla, CX40 y EyeZen (render de Zennio)", { placeholder: "sub" });
    s.addImage({ path: IMG("z_room.jpg"), x: 0.55, y: 1.7, w: 7.6, h: 5.2, sizing: { type: "contain", w: 7.6, h: 5.2 }, objectName: "Diagrama habitación Zennio" });
    const items = [["Pantalla de cabecera", "Clima, escenas, cortinas, DND/MUR y timbre desde la cama"], ["Pulsadores de entrada y baño", "Escena 'todo apagado', luz de cortesía nocturna"], ["Sensor de presencia", "Detecta huésped, ventana abierta y ajusta clima"], ["Doorpanel exterior", "Número de habitación, timbre, 'No molestar' y 'Limpiar'"], ["Controlador de estancia", "Fancoil, luces, enchufes y cortinas en un solo módulo"], ["Cerradura o tarjetero", "Integración con Salto, Vingcard, Dormakaba u Onity"], ["Un solo cable bus", "Menos cableado, menos puntos de fallo, fácil ampliación"]];
    items.forEach((it, i) => {
      const y = 1.72 + i * 0.72;
      numChip(s, i + 1, 8.45, y + 0.02);
      T(s, it[0], { x: 8.95, y, w: 3.9, h: 0.3, fontSize: 12, bold: true, color: C.background1 });
      T(s, it[1], { x: 8.95, y: y + 0.29, w: 3.9, h: 0.4, fontSize: 10, color: C.accent3, valign: "top" });
    });
    s.addNotes("Habitación tipo. Cada número corresponde a un elemento del render. El mismo esquema se puede resolver con GVS, HDL o Zennio; cambia el acabado del panel, no la arquitectura.");
  }

  // ----- Modos por ocupación (light slide con tabla)
  {
    const s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Habitación tipo" });
    s.addText("La habitación se adapta al estado del PMS", { placeholder: "title" });
    s.addText("El BMS cruza la ocupación real (sensor) con la reserva (PMS) y aplica el modo correcto sin que nadie toque nada", { placeholder: "sub" });
    const hdr = { fill: { color: H.dk1 }, color: H.lt1, bold: true, fontSize: 11, align: "center", valign: "middle" };
    const c1 = { fill: { color: H.accent5 }, color: H.dk1, bold: true, fontSize: 11, valign: "middle" };
    const c = { fill: { color: H.lt1 }, color: H.dk1, fontSize: 10.5, valign: "middle", align: "center" };
    const rows = [
      [{ text: "", options: { ...hdr } }, { text: "Vendida y ocupada", options: { ...hdr, fill: { color: H.accent1 } } }, { text: "Vendida y desocupada", options: { ...hdr } }, { text: "No vendida", options: { ...hdr } }],
      [{ text: "Iluminación", options: { ...c1 } }, { text: "Escena de bienvenida; el huésped controla desde la cabecera", options: { ...c } }, { text: "Apagada; luz de cortesía al entrar", options: { ...c } }, { text: "Apagada; escena de limpieza para el staff", options: { ...c } }],
      [{ text: "Clima", options: { ...c1 } }, { text: "Confort dentro de los límites definidos por el hotel (p. ej. 20–25 °C)", options: { ...c } }, { text: "Standby con consigna de ahorro; se memoriza la temperatura del huésped", options: { ...c } }, { text: "Modo económico con deshumectación automática para el trópico", options: { ...c } }],
      [{ text: "Enchufes y TV", options: { ...c1 } }, { text: "Alimentados", options: { ...c } }, { text: "Enchufes no esenciales apagados; minibar sigue encendido", options: { ...c } }, { text: "Apagados", options: { ...c } }],
      [{ text: "Housekeeping", options: { ...c1 } }, { text: "Respeta 'No molestar'; MUR avisa a limpieza en tiempo real", options: { ...c } }, { text: "Habitación lista para limpiar; alarma si la puerta queda abierta", options: { ...c } }, { text: "Mantenimiento preventivo: ventana abierta, fancoil sin flujo, fuga", options: { ...c } }],
    ];
    s.addTable(rows, { x: 0.55, y: 1.75, w: 12.2, colW: [1.7, 3.5, 3.5, 3.5], rowH: [0.42, 0.62, 0.72, 0.52, 0.72], border: { type: "solid", color: H.accent5, pt: 1 }, margin: 0.08, fontFace: "Calibri" });
    // stat callouts
    const st = [["hasta 60 %", "menos consumo energético por habitación frente a una habitación convencional (dato publicado por Zennio)"], ["3 min", "tras detectar la salida del huésped la habitación pasa a modo ahorro (configurable)"], ["0 apps", "el huésped no tiene que descargar nada: panel de cabecera y QR opcional"]];
    st.forEach((v, i) => {
      const x = 0.55 + i * 4.1;
      T(s, v[0], { x, y: 5.15, w: 3.9, h: 0.6, fontSize: 30, bold: true, color: C.accent1, fontFace: "Cambria" });
      T(s, v[1], { x, y: 5.78, w: 3.9, h: 0.9, fontSize: 10.5, color: C.accent6, valign: "top" });
    });
    s.addNotes("La tabla de ocupación es el corazón del ahorro: la mayor parte del gasto de clima en Panamá ocurre en habitaciones vacías. El dato de hasta 60 % proviene de Zennio; en nuestra experiencia el ahorro de HVAC típico está entre 20 y 35 %.");
  }

  // ----- Experiencia del huésped
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Habitación tipo" });
    s.addText("La experiencia del huésped", { placeholder: "title" });
    s.addText("Una pulsación para cada momento de la estancia; sin manuales, sin apps obligatorias", { placeholder: "sub" });
    photo(s, "hdl_bed.jpg", 0.55, 1.7, 6.4, 4.1, { alt: "Habitación de hotel con escena de luz" });
    const modes = [["hdl_mode1.jpg", "Bienvenida"], ["hdl_mode2.jpg", "Relax"], ["hdl_mode3.jpg", "Dormir"], ["hdl_mode4.jpg", "Noche"]];
    modes.forEach((m, i) => {
      const x = 0.55 + i * 1.63;
      photo(s, m[0], x, 5.9, 1.53, 0.86, { alt: "Escena " + m[1] });
      T(s, m[1], { x, y: 6.76, w: 1.53, h: 0.22, fontSize: 9, bold: true, color: C.accent2 });
    });
    const exp = [["FaKey", "Check-in", "Al asignar la habitación en el PMS, el clima se pre-acondiciona y la luz de bienvenida recibe al huésped."], ["FaBed", "En la cama", "Desde el panel de cabecera: temperatura, cortinas, escenas, 'No molestar' y 'Limpiar'. Luz de camino nocturna automática."], ["FaQrcode", "Desde el móvil", "QR en la tarjeta de bienvenida o la TV: control de la habitación en el navegador, con la marca del hotel, sin descargar nada."], ["FaDoorOpen", "Al salir", "Un botón apaga todo. Si olvida hacerlo, el sensor lo hace por él y el hotel ahorra energía."]];
    for (let i = 0; i < exp.length; i++) {
      const y = 1.7 + i * 1.3;
      await iconCircle(s, exp[i][0], 7.3, y, 0.5, C.accent6, H.accent1);
      T(s, exp[i][1], { x: 7.95, y: y - 0.02, w: 4.9, h: 0.3, fontSize: 13, bold: true, color: C.background1 });
      T(s, exp[i][2], { x: 7.95, y: y + 0.3, w: 4.9, h: 0.9, fontSize: 11, color: C.accent5, valign: "top" });
    }
    s.addNotes("Foto y escenas de HDL. Insistir en que el huésped no necesita app; el control por QR es opcional y lo ofrece NETx (BYOD).");
  }

  // =====================================================================
  pres.addSection({ title: "Pantallas y paneles" });
  // ----- GVS
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Pantallas y paneles" });
    s.addText("Pantallas GVS (K-BUS KNX)", { placeholder: "title" });
    s.addText("Pantallas táctiles KNX certificadas con la mejor relación costo-beneficio para proyectos de muchas habitaciones", { placeholder: "sub" });
    const prods = [["gvs_v10.png", "V10 · 10,1\"", "Pantalla central 1280×800, marco de aluminio, 10 páginas de control: luces, cortinas, clima, audio, calidad del aire. Ideal para suites y recepción."], ["gvs_v50.png", "V50 · 5\"", "Panel de cabecera con sensor de proximidad: se enciende al acercar la mano. Clima, escenas y cortinas en un solo punto."], ["gvs_v40.png", "V40 lite · 4\"", "Pantalla IPS 480×480 en caja de 86 mm, alimentada solo desde el bus KNX. Reemplaza termostato + pulsadores de la habitación estándar."], ["gvs_slim.png", "Slim · 2/4/6 botones", "Pulsador táctil de cristal para entrada y baño: escena 'todo apagado', 'No molestar', luz de cortesía."]];
    prods.forEach((p, i) => {
      const x = 0.55 + i * 3.08;
      card(s, x, 1.75, 2.93, 4.95);
      s.addImage({ path: IMG(p[0]), x: x + 0.45, y: 1.9, w: 2.05, h: 2.05, sizing: { type: "contain", w: 2.05, h: 2.05 }, objectName: "GVS " + p[1] });
      T(s, p[1], { x: x + 0.2, y: 4.05, w: 2.55, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
      T(s, p[2], { x: x + 0.2, y: 4.42, w: 2.55, h: 2.1, fontSize: 10.5, color: C.accent5, valign: "top" });
    });
    caption(s, "GVS (Guangzhou Video-Star Electronics) es miembro de la KNX Association; sus productos K-BUS están certificados KNX y se programan con ETS como cualquier otra marca del bus. Imágenes: gvssmart.com.", 0.55, 6.72, 11.5);
    s.addNotes("GVS es la opción para habitaciones estándar: pantalla + termostato en una pieza por una fracción del precio de Jung o Basalte, manteniendo certificación KNX.");
  }
  // ----- HDL
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Pantallas y paneles" });
    s.addText("Paneles HDL para hotel", { placeholder: "title" });
    s.addText("Fabricante desde 1985, con centro de pruebas certificado por la KNX Association; más de 500.000 proyectos", { placeholder: "sub" });
    photo(s, "hdl_tile_bedroom.jpg", 0.55, 1.7, 3.55, 5.05, { alt: "Habitación con panel Tile de HDL" });
    const items = [
      ["hdl_granite.jpg", "Granite Display KNX · 4,3\"", "Pantalla de cabecera con sensor de proximidad, temperatura y humedad integrados. Clima, cortinas, escenas, música y aire fresco."],
      ["hdl_tile_panel.jpg", "Serie Tile", "Termostato, pulsadores, tarjetero y enchufes a juego. Acabados latón, bronce, negro, marfil y gris. Sensor de proximidad hasta 80 cm."],
      ["hdl_xelent_panel.jpg", "Serie Xelent", "Diseñada para hoteles: control de temperatura ±1 °C, sensor ToF de 10 a 100 cm, retroiluminación suave nocturna, cajas EU y US."],
      ["hdl_doorbell.jpg", "Doorpanel con número", "Timbre exterior con número de habitación, indicadores de 'No molestar', 'Limpiar' y lavandería; opcional lector de tarjeta."],
    ];
    items.forEach((it, i) => {
      const y = 1.7 + i * 1.27;
      card(s, 4.3, y, 8.5, 1.17);
      s.addImage({ path: IMG(it[0]), x: 4.42, y: y + 0.1, w: 0.95, h: 0.97, sizing: { type: "contain", w: 0.95, h: 0.97 }, objectName: it[1] });
      T(s, it[1], { x: 5.55, y: y + 0.12, w: 7.1, h: 0.32, fontSize: 13, bold: true, color: C.accent1 });
      T(s, it[2], { x: 5.55, y: y + 0.45, w: 7.1, h: 0.68, fontSize: 10.5, color: C.accent5, valign: "top" });
    });
    caption(s, "HDL figura entre las interfaces de NETx y, según su catálogo 2026, se integra con NETx, Opera, Salto y Vingcard. Imágenes: HDL Automation.", 0.55, 6.78, 12.2);
    s.addNotes("HDL ofrece versiones KNX (Granite, Tile) y su bus propio Buspro. Para hoteles recomendamos la línea KNX para mantener el sistema abierto. Referencias: InterContinental London The O2 (453 habitaciones, KNX) y W Macau (557 habitaciones, integrado con Opera).");
  }
  // ----- Acabados premium
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Pantallas y paneles" });
    s.addText("Acabados premium para suites", { placeholder: "title" });
    s.addText("Zennio, Jung, Gira y Basalte sobre la misma red KNX: el acabado del panel cambia según la categoría de habitación", { placeholder: "sub" });
    photo(s, "z_bath.jpg", 0.55, 1.7, 3.9, 5.05, { alt: "Baño de hotel con pulsador Zennio" });
    T(s, "Zennio Flat", { x: 4.7, y: 1.7, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    T(s, "Cristal templado con iconos personalizables y retroiluminación RGB; se puede imprimir el logo del hotel.", { x: 4.7, y: 2.02, w: 8.1, h: 0.45, fontSize: 10.5, color: C.accent5 });
    s.addImage({ path: IMG("z_flat.jpg"), x: 4.7, y: 2.5, w: 8.1, h: 1.55, sizing: { type: "contain", w: 8.1, h: 1.55 }, objectName: "Familia Zennio Flat" });
    T(s, "Zennio Tecla", { x: 4.7, y: 4.15, w: 4, h: 0.32, fontSize: 14, bold: true, color: C.accent1 });
    T(s, "Pulsadores de 1 a 10 botones, compatibles con marcos de 55×55 y 70×70 de Jung, Gira o Berker.", { x: 4.7, y: 4.47, w: 8.1, h: 0.45, fontSize: 10.5, color: C.accent5 });
    s.addImage({ path: IMG("z_tecla.jpg"), x: 4.7, y: 4.95, w: 8.1, h: 1.55, sizing: { type: "contain", w: 8.1, h: 1.55 }, objectName: "Familia Zennio Tecla" });
    caption(s, "Para proyectos de lujo también instalamos Jung LS 990, Gira E2 / Esprit y Basalte Sentido (cristal, latón, bronce). Imágenes: Zennio.", 4.7, 6.6, 8.1);
    s.addNotes("Estrategia por categorías: estándar con GVS o HDL, superior con Zennio, suites con Jung/Gira/Basalte. Todo en el mismo bus KNX y en el mismo BMS.");
  }


  // ----- Marcas principales del ecosistema KNX
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Pantallas y paneles" });
    s.addText("Marcas principales del ecosistema KNX", { placeholder: "title" });
    s.addText("Más de 500 fabricantes certificados en 190 países; estas son las que usamos o recomendamos para hoteles", { placeholder: "sub" });
    const cats = [
      ["FaIndustry", "Grandes fabricantes eléctricos", ["ABB · Busch-Jaeger", "Siemens", "Schneider Electric · Merten", "Hager · Berker", "Legrand · Bticino", "Vimar"]],
      ["FaGem", "Pulsadores y pantallas de diseño", ["Gira", "Jung", "Basalte", "Ekinex", "Zennio", "Black Nova", "Tense"]],
      ["FaHotel", "Pantallas de hotel costo-eficientes", ["GVS (K-BUS)", "HDL", "Interra", "Eelectron", "Zennio Flat / Tecla"]],
      ["FaMicrochip", "Actuadores, lógica y pasarelas", ["MDT", "Theben", "Zennio", "Weinzierl", "ise", "Enertex", "Intesis (HMS) para Daikin, Mitsubishi, LG"]],
      ["FaThermometerHalf", "Sensores y clima", ["Steinel", "B.E.G.", "Elsner", "Theben", "Zennio", "Siemens"]],
      ["FaLaptopCode", "Persianas, DALI y software", ["Somfy", "Warema", "Lunatone (DALI)", "ETS (KNX Association)", "NETx Automation", "Gira HomeServer", "Home Assistant"]],
    ];
    for (let i = 0; i < 6; i++) {
      const x = 0.55 + (i % 3) * 4.1, y = 1.72 + Math.floor(i / 3) * 2.55;
      card(s, x, y, 3.95, 2.4);
      await iconCircle(s, cats[i][0], x + 0.2, y + 0.2, 0.5, C.accent6, H.accent1);
      T(s, cats[i][1], { x: x + 0.85, y: y + 0.2, w: 3.0, h: 0.5, fontSize: 12.5, bold: true, color: C.background1, valign: "middle" });
      let cx = x + 0.2, cy = y + 0.9;
      for (const b of cats[i][2]) {
        const w = Math.min(3.55, 0.22 + b.length * 0.085);
        if (cx + w > x + 3.8) { cx = x + 0.2; cy += 0.42; }
        chip(s, b, cx, cy, w, i === 2 ? C.accent1 : C.accent6);
        cx += w + 0.1;
      }
    }
    s.addNotes("Todas estas marcas se programan con el mismo software ETS y conviven en el mismo bus. En hoteles combinamos GVS/HDL en habitaciones estándar, Zennio/Jung/Gira/Basalte en suites, MDT/Zennio/ABB en cuadros, Intesis para integrar el aire acondicionado VRF.");
  }

  // =====================================================================
  pres.addSection({ title: "BMS NETx" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "BMS NETx" });
    s.addText("NETx: el BMS abierto del hotel", { placeholder: "title" });
    s.addText("Plataforma de gestión de habitaciones (GRMS) y del edificio (BMS) instalada en el servidor del hotel", { placeholder: "sub" });
    s.addImage({ path: IMG("netx_logo_w.png"), x: 11.2, y: 0.35, w: 1.6, h: 0.78, objectName: "Logo NETx" });
    photo(s, "netx_room.jpg", 0.55, 1.7, 6.9, 3.88, { alt: "Vista de habitación en NETx BMS" });
    caption(s, "Estado de una habitación en NETx: luces, cortinas, temperatura y alarmas sobre el plano real.", 0.55, 5.62, 6.9);
    const feats = [["FaThLarge", "Panel de control de todas las habitaciones", "Ocupación, consigna, DND/MUR, ventanas y alarmas en una sola pantalla para recepción e ingeniería."], ["FaNetworkWired", "Habla todos los protocolos", "KNX, BACnet, Modbus, DALI, OPC UA, MQTT y SNMP: chillers, manejadoras, medidores y UPS en el mismo sistema."], ["FaServer", "Redundante y local", "Servidor principal + servidor de respaldo dentro del hotel. Sin nube obligatoria para operar."], ["FaChartLine", "Energía y mantenimiento", "Consumo por habitación y por sistema, horas de funcionamiento de fancoils y avisos de mantenimiento preventivo."]];
    for (let i = 0; i < feats.length; i++) {
      const y = 1.7 + i * 1.25;
      await iconCircle(s, feats[i][0], 7.75, y, 0.5, C.accent6, H.accent1);
      T(s, feats[i][1], { x: 8.4, y: y - 0.02, w: 4.45, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
      T(s, feats[i][2], { x: 8.4, y: y + 0.3, w: 4.45, h: 0.9, fontSize: 10.5, color: C.accent5, valign: "top" });
    }
    const chips = ["KNX", "BACnet", "Modbus", "DALI", "OPC UA", "MQTT", "SNMP"];
    chips.forEach((c, i) => chip(s, c, 0.55 + i * 1.0, 6.05, 0.92, i === 0 ? C.accent1 : C.accent6));
    T(s, "NETx es una empresa austriaca especializada en software BMS para hoteles, con proyectos de 100 a más de 700 habitaciones.", { x: 0.55, y: 6.5, w: 6.9, h: 0.4, fontSize: 9.5, italic: true, color: C.accent3 });
    s.addNotes("NETx BMS Platform / mySmartSuite. Captura de pantalla de netxautomation.com. Destacar la redundancia (servidor principal + backup) y que corre en el hotel, sin nube.");
  }

  // ----- Supervisión por departamento (capturas NETx)
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "BMS NETx" });
    s.addText("Lo que ve cada departamento del hotel", { placeholder: "title" });
    s.addText("Pantallas reales de NETx: recepción, housekeeping, ingeniería y gerencia trabajan sobre el mismo sistema", { placeholder: "sub" });
    const shots = [
      ["netx_roomlist.jpg", "Recepción", "Lista de habitaciones con estado de reserva, check-in y check-out sincronizados con el PMS."],
      ["netx_floor.jpg", "Housekeeping", "Planta completa con ocupación, 'No molestar', 'Limpiar' y presencia de personal por habitación."],
      ["netx_plant.jpg", "Ingeniería", "Supervisión de chillers, manejadoras, bombas y tableros con alarmas técnicas en tiempo real."],
      ["netx_metering.jpg", "Gerencia", "Consumo de energía y agua por habitación, por piso y por sistema; reportes automáticos en PDF o Excel."],
    ];
    for (let i = 0; i < 4; i++) {
      const x = 0.55 + (i % 2) * 6.2, y = 1.7 + Math.floor(i / 2) * 2.6;
      card(s, x, y, 6.05, 2.45);
      photo(s, shots[i][0], x + 0.12, y + 0.12, 3.6, 2.2, { alt: "Captura NETx " + shots[i][1] });
      T(s, shots[i][1], { x: x + 3.9, y: y + 0.18, w: 2.05, h: 0.35, fontSize: 14, bold: true, color: C.accent1 });
      T(s, shots[i][2], { x: x + 3.9, y: y + 0.58, w: 2.05, h: 1.85, fontSize: 10, color: C.accent5, valign: "top" });
    }
    caption(s, "Capturas de la documentación de NETx Automation (Hospitality y BMS Platform). Cada usuario ve solo las pantallas de su rol.", 0.55, 6.72, 12.2);
    s.addNotes("Capturas de las presentaciones oficiales de NETx. La visualización se diseña a medida con los planos del hotel; cada departamento tiene su vista y permisos.");
  }

  // ----- PMS
  {
    const s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "BMS NETx" });
    s.addText("PMS integrado: del check-in al check-out", { placeholder: "title" });
    s.addText("La reserva manda: la habitación se prepara sola y vuelve a modo ahorro sin intervención del personal", { placeholder: "sub" });
    const steps = [["FaCalendarCheck", "Reserva asignada", "El PMS avisa a NETx qué habitación se vendió y a qué hora llega el huésped."], ["FaSnowflake", "Pre-acondicionado", "Minutos antes, el clima baja a la consigna de confort y se abre la cortina si es de día."], ["FaDoorOpen", "Check-in y estancia", "Escena de bienvenida al entrar. El huésped controla desde la cabecera o su móvil."], ["FaSignOutAlt", "Check-out", "Todo se apaga, el clima pasa a ahorro y housekeeping recibe la habitación en la lista de limpieza."]];
    for (let i = 0; i < 4; i++) {
      const x = 0.55 + i * 3.08;
      s.addShape(pres.ShapeType.roundRect, { x, y: 1.75, w: 2.93, h: 2.0, rectRadius: 0.08, fill: { color: C.background1 }, line: { color: C.accent5, width: 0.75 }, objectName: "step " + (i + 1) });
      await iconCircle(s, steps[i][0], x + 0.2, 1.95, 0.55, C.accent1, H.lt1);
      T(s, String(i + 1) + ". " + steps[i][1], { x: x + 0.9, y: 2.0, w: 1.95, h: 0.45, fontSize: 12.5, bold: true, color: C.text1, valign: "middle" });
      T(s, steps[i][2], { x: x + 0.2, y: 2.6, w: 2.55, h: 1.1, fontSize: 10.5, color: C.accent6, valign: "top" });
      if (i < 3) s.addImage({ data: await icon("FaChevronRight", H.accent2), x: x + 2.88, y: 2.6, w: 0.25, h: 0.25, objectName: "flecha " + i });
    }
    s.addImage({ path: IMG("netx_status.png"), x: 0.55, y: 4.0, w: 5.6, h: 2.7, sizing: { type: "contain", w: 5.6, h: 2.7 }, objectName: "Estado de habitación en NETx con QR" });
    T(s, "PMS COMPATIBLES CON NETx", { x: 6.5, y: 4.05, w: 6.3, h: 0.3, fontSize: 9.5, bold: true, color: C.accent2, charSpacing: 2 });
    const pms = ["Oracle Opera / OHIP", "Fidelio", "Protel", "Mews", "Shiji", "Infor HMS", "RMS Cloud", "CharPMS", "VHP"];
    pms.forEach((p, i) => chip(s, p, 6.5 + (i % 3) * 2.1, 4.4 + Math.floor(i / 3) * 0.45, 2.0, C.accent6));
    T(s, "Y CERRADURAS / ACCESOS", { x: 6.5, y: 5.8, w: 6.3, h: 0.3, fontSize: 9.5, bold: true, color: C.accent2, charSpacing: 2 });
    ["Salto", "Vingcard (Assa Abloy)", "Dormakaba", "Onity"].forEach((p, i) => chip(s, p, 6.5 + i * 1.57, 6.15, 1.5, C.accent1));
    s.addNotes("Lista de PMS tomada de la documentación de NETx. Si el hotel usa otro PMS, NETx dispone de API y OPC/BACnet para integrarlo. Cerraduras: integración vía la propia cerradura o el tarjetero KNX.");
  }
  // ----- BYOD
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "BMS NETx" });
    s.addText("Control desde el móvil del huésped, sin instalar nada", { placeholder: "title" });
    s.addText("BYOD: el huésped escanea un QR y controla su habitación desde el navegador, con la imagen del hotel", { placeholder: "sub" });
    photo(s, "netx_phone.jpg", 0.55, 1.7, 4.3, 4.3, { alt: "Huésped controlando la habitación desde el móvil" });
    s.addImage({ path: IMG("netx_screens.png"), x: 5.05, y: 1.7, w: 7.75, h: 3.15, sizing: { type: "contain", w: 7.75, h: 3.15 }, objectName: "Pantallas de la app web de NETx" });
    const b = [["FaQrcode", "QR único por estancia", "Se genera en el check-in y caduca en el check-out; impreso en la tarjeta de bienvenida o mostrado en la TV."], ["FaPalette", "Con la marca del hotel", "Colores, logo y textos del hotel. Idiomas español e inglés."], ["FaConciergeBell", "Servicios integrados", "No molestar, limpiar habitación, lavandería, room service y check-out exprés desde la misma pantalla."]];
    for (let i = 0; i < 3; i++) {
      const x = 5.05 + i * 2.62;
      await iconCircle(s, b[i][0], x, 5.05, 0.5, C.accent6, H.accent1);
      T(s, b[i][1], { x, y: 5.62, w: 2.45, h: 0.3, fontSize: 12, bold: true, color: C.background1 });
      T(s, b[i][2], { x, y: 5.92, w: 2.45, h: 0.95, fontSize: 10, color: C.accent5, valign: "top" });
    }
    caption(s, "El panel de cabecera sigue siendo el control principal; el móvil es un complemento. Imágenes: NETx Automation.", 0.55, 6.1, 4.3);
    s.addNotes("BYOD de NETx mySmartSuite. Ventaja frente a apps nativas: cero fricción, nada en las tiendas de apps, sin cuentas.");
  }
  // ----- Arquitectura
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "BMS NETx" });
    s.addText("Arquitectura del hotel conectado", { placeholder: "title" });
    s.addText("Tres capas: habitaciones en KNX, áreas comunes y planta en sus protocolos nativos, y NETx como supervisor único", { placeholder: "sub" });
    // top layer
    const top = [["FaDesktop", "Recepción · PMS", "Opera, Mews, Protel…"], ["FaServer", "NETx BMS Server", "principal + respaldo, en el hotel"], ["FaTools", "Ingeniería y housekeeping", "dashboards, alarmas, reportes"]];
    for (let i = 0; i < 3; i++) {
      const x = 0.9 + i * 4.0;
      const main = i === 1;
      s.addShape(pres.ShapeType.roundRect, { x, y: 1.7, w: 3.55, h: 1.0, rectRadius: 0.08, fill: { color: main ? C.accent1 : C.text2 }, line: { color: main ? C.accent1 : C.accent6, width: 1 }, objectName: "capa " + top[i][1] });
      s.addImage({ data: await icon(top[i][0], H.lt1), x: x + 0.2, y: 1.95, w: 0.5, h: 0.5, objectName: "icono " + top[i][1] });
      T(s, top[i][1], { x: x + 0.85, y: 1.82, w: 2.6, h: 0.4, fontSize: 13, bold: true, color: C.background1 });
      T(s, top[i][2], { x: x + 0.85, y: 2.2, w: 2.6, h: 0.35, fontSize: 10, color: main ? C.background1 : C.accent3 });
    }
    s.addShape(pres.ShapeType.line, { x: 4.45, y: 2.2, w: 0.45, h: 0, line: { color: C.accent2, width: 2, endArrowType: "triangle", beginArrowType: "triangle" }, objectName: "link pms" });
    s.addShape(pres.ShapeType.line, { x: 8.45, y: 2.2, w: 0.45, h: 0, line: { color: C.accent2, width: 2, endArrowType: "triangle", beginArrowType: "triangle" }, objectName: "link ing" });
    // network bar
    s.addShape(pres.ShapeType.roundRect, { x: 0.9, y: 3.15, w: 11.55, h: 0.5, rectRadius: 0.25, fill: { color: C.accent6 }, line: { color: C.accent6 }, objectName: "red IP" });
    T(s, "RED IP DEL HOTEL  ·  VLAN de automatización  ·  KNX IP / BACnet IP / Modbus TCP", { x: 0.9, y: 3.15, w: 11.55, h: 0.5, fontSize: 10.5, bold: true, color: C.background1, align: "center", valign: "middle", charSpacing: 1 });
    s.addShape(pres.ShapeType.line, { x: 6.675, y: 2.7, w: 0, h: 0.45, line: { color: C.accent2, width: 2 }, objectName: "link server red" });
    // bottom layer
    const bot = [["FaBed", "Habitaciones (KNX)", ["Pantallas GVS / HDL / Zennio", "Sensores de presencia y ventana", "Actuadores de luz, cortina y fancoil", "Doorpanel y tarjetero"], "KNX"], ["FaLightbulb", "Áreas comunes", ["Lobby, restaurante, salones, pasillos", "Iluminación DALI con escenas por hora", "Sensores de luz natural y presencia", "Persianas y audio"], "DALI · KNX"], ["FaFan", "Planta y energía", ["Chillers, manejadoras y bombas", "Medidores eléctricos y de agua", "Generador, UPS y tableros", "Alarmas técnicas 24/7"], "BACnet · Modbus"]];
    for (let i = 0; i < 3; i++) {
      const x = 0.9 + i * 4.0;
      s.addShape(pres.ShapeType.line, { x: x + 1.775, y: 3.65, w: 0, h: 0.3, line: { color: C.accent2, width: 2 }, objectName: "link capa " + i });
      card(s, x, 3.95, 3.55, 2.85);
      s.addImage({ data: await icon(bot[i][0], H.accent1), x: x + 0.2, y: 4.1, w: 0.42, h: 0.42, objectName: "icono " + bot[i][1] });
      T(s, bot[i][1], { x: x + 0.75, y: 4.1, w: 2.7, h: 0.42, fontSize: 13, bold: true, color: C.background1, valign: "middle" });
      s.addText(bullets(bot[i][2], { gap: 3 }), { x: x + 0.2, y: 4.65, w: 3.2, h: 1.6, fontSize: 10.5, color: C.accent5, valign: "top", isTextBox: true, margin: 0 });
      chip(s, bot[i][3], x + 0.2, 6.3, 1.6, C.accent6);
    }
    s.addNotes("Arquitectura de referencia. La habitación funciona sola (KNX); NETx consolida todo y conecta con el PMS. En un hotel existente se puede empezar por un piso piloto sin tocar el resto.");
  }

  // =====================================================================
  pres.addSection({ title: "Referencias" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Referencias" });
    s.addText("Hoteles operando con NETx BMS", { placeholder: "title" });
    s.addText("Proyectos publicados por NETx Automation: habitaciones KNX + BMS + integración PMS", { placeholder: "sub" });
    const refs = [["ref_akra.jpg", "Akra Didim", "Turquía · 279 habitaciones + 88 villas · KNX, DALI, Modbus y Opera PMS"], ["ref_katara.jpg", "Katara Towers", "Lusail, Qatar · 542 habitaciones · Raffles y Fairmont"], ["ref_hilton.jpg", "Hilton Riyadh Olaya", "Arabia Saudita · habitaciones KNX supervisadas por NETx"], ["ref_jayden.jpg", "Jayden Hotel", "288 habitaciones · control de habitación y energía"], ["ref_ela.jpg", "Ela Excellence Resort", "Belek, Turquía · 653 habitaciones · resort todo incluido"], ["ref_ilunion.jpg", "Ilunion Málaga", "España · BMS completo: clima, iluminación y energía"]];
    refs.forEach((r, i) => {
      const x = 0.55 + (i % 3) * 4.1, y = 1.7 + Math.floor(i / 3) * 2.6;
      photo(s, r[0], x, y, 3.95, 1.75, { alt: r[1] });
      T(s, r[1], { x, y: y + 1.78, w: 3.95, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
      T(s, r[2], { x, y: y + 2.06, w: 3.95, h: 0.45, fontSize: 9.5, color: C.accent3, valign: "top" });
    });
    s.addNotes("Referencias y fotos publicadas en netxautomation.com/use-cases/hotels. Otras: Amada Colossos Rhodes (700 hab., pre-enfriado al check-in), Legoland Dubai, Dukes The Palm, Rosewood Phnom Penh, Grand Park City Hall Singapur, Mercure Timisoara.");
  }
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Referencias" });
    s.addText("Hoteles con habitaciones KNX de Zennio", { placeholder: "title" });
    s.addText("Más de 100.000 habitaciones instaladas en el mundo; dos de ellas en el Caribe, a dos horas de Panamá", { placeholder: "sub" });
    photo(s, "z_sirpaul.jpg", 0.55, 1.7, 4.1, 5.05, { alt: "Sir Paul Boutique Hotel, Limassol" });
    T(s, "Sir Paul Boutique Hotel", { x: 0.7, y: 6.05, w: 3.8, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
    T(s, "Limassol, Chipre", { x: 0.7, y: 6.33, w: 3.8, h: 0.3, fontSize: 10, color: C.accent5 });
    s.addShape(pres.ShapeType.rect, { x: 0.55, y: 5.95, w: 4.1, h: 0.8, fill: { color: H.dk1, transparency: 45 }, line: { color: H.dk1, transparency: 100 }, objectName: "sombra caption" });
    T(s, "Sir Paul Boutique Hotel", { x: 0.7, y: 6.05, w: 3.8, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
    T(s, "Limassol, Chipre", { x: 0.7, y: 6.33, w: 3.8, h: 0.3, fontSize: 10, color: C.accent5 });
    const refs = [["zr_hyatt_capcana.jpg", "Hyatt Cap Cana", "Punta Cana, Rep. Dominicana"], ["zr_stregis_capcana.jpg", "St. Regis Cap Cana", "Punta Cana, Rep. Dominicana"], ["zr_nobu.jpg", "Nobu Hotel Los Cabos", "Cabo San Lucas, México"], ["zr_six_senses.jpg", "Six Senses Ibiza", "Ibiza, España"], ["zr_almanac.jpg", "Hotel Almanac", "Barcelona, España"], ["zr_blanke_top.jpg", "De Blanke Top", "Cadzand, Países Bajos"], ["zr_amerikalinjen.jpg", "Amerikalinjen", "Oslo, Noruega"], ["zr_minos.jpg", "Minos Beach Art", "Creta, Grecia"]];
    refs.forEach((r, i) => {
      const x = 4.9 + (i % 4) * 2.0, y = 1.7 + Math.floor(i / 4) * 2.55;
      photo(s, r[0], x, y, 1.9, 1.85, { alt: r[1] });
      if (i < 2) chip(s, "CARIBE", x + 0.1, y + 0.1, 0.8, C.accent2);
      T(s, r[1], { x, y: y + 1.88, w: 1.9, h: 0.28, fontSize: 11, bold: true, color: C.background1 });
      T(s, r[2], { x, y: y + 2.14, w: 1.9, h: 0.28, fontSize: 9, color: C.accent3 });
    });
    s.addNotes("Fotos y referencias del folleto 'Soluciones para Hoteles' de Zennio. Hyatt y St. Regis Cap Cana demuestran que KNX funciona en clima caribeño y con cadenas internacionales.");
  }
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Referencias" });
    s.addText("Hoteles con paneles HDL", { placeholder: "title" });
    s.addText("Cadenas internacionales que ya operan habitaciones con HDL, varias de ellas sobre KNX", { placeholder: "sub" });
    photo(s, "hdl_ic.jpg", 0.55, 1.7, 6.0, 3.2, { alt: "InterContinental London The O2" });
    T(s, "InterContinental London · The O2", { x: 0.55, y: 4.95, w: 6, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
    T(s, "Reino Unido · 453 habitaciones · sistema de control KNX con paneles HDL; modo bienvenida al entrar y apagado automático al salir", { x: 0.55, y: 5.23, w: 6, h: 0.5, fontSize: 9.5, color: C.accent3, valign: "top" });
    photo(s, "hdl_wmacau.jpg", 6.8, 1.7, 6.0, 3.2, { alt: "W Macau Studio City" });
    T(s, "W Macau · Studio City (Marriott)", { x: 6.8, y: 4.95, w: 6, h: 0.3, fontSize: 12.5, bold: true, color: C.background1 });
    T(s, "Macao · 557 habitaciones · paneles Tile, integración con Opera PMS y apagado por ausencia a los 3 minutos", { x: 6.8, y: 5.23, w: 6, h: 0.5, fontSize: 9.5, color: C.accent3, valign: "top" });
    s.addImage({ path: IMG("hdl_logos.jpg"), x: 0.55, y: 5.85, w: 12.25, h: 1.0, sizing: { type: "contain", w: 12.25, h: 1.0 }, objectName: "Cadenas hoteleras con HDL" });
    s.addNotes("Otras referencias HDL: DoubleTree by Hilton Karaka (122 hab., KNX), Mövenpick Istanbul Marmara Sea (230 hab.), City of Dreams Morpheus Macao (770 hab.), Hyatt Place Taghazout Bay. Fuente: catálogo HDL Smart Hotel Solutions 2026.");
  }

  // =====================================================================
  pres.addSection({ title: "Cierre" });
  {
    const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Cierre" });
    s.addText("Cómo lo hacemos", { placeholder: "title" });
    s.addText("De la habitación piloto a la operación completa, sin cerrar el hotel", { placeholder: "sub" });
    const steps = [["FaSearch", "Levantamiento", "Visita técnica, categorías de habitación, estado del cableado y del clima actual."], ["FaDraftingCompass", "Diseño", "Esquema por tipo de habitación, selección de paneles y protocolos, coordinación con MEP y arquitectura."], ["FaBed", "Habitación piloto", "Una habitación real funcionando en 4 a 6 semanas para que gerencia y operaciones la aprueben."], ["FaLayerGroup", "Instalación por fases", "Piso por piso, con habitaciones fuera de venta por pocos días cada una."], ["FaPlug", "Integración y puesta en marcha", "NETx, PMS, cerraduras, clima central; pruebas con recepción y housekeeping."], ["FaHeadset", "Capacitación y soporte", "Manuales, formación del personal y mantenimiento con respuesta local en Panamá."]];
    for (let i = 0; i < 6; i++) {
      const x = 0.55 + (i % 3) * 4.1, y = 1.75 + Math.floor(i / 3) * 2.5;
      card(s, x, y, 3.95, 2.3);
      numChip(s, i + 1, x + 0.2, y + 0.2, C.accent2);
      s.addImage({ data: await icon(steps[i][0], H.accent1), x: x + 3.25, y: y + 0.2, w: 0.45, h: 0.45, objectName: "icono paso " + (i + 1) });
      T(s, steps[i][1], { x: x + 0.7, y: y + 0.2, w: 2.5, h: 0.4, fontSize: 14, bold: true, color: C.background1, valign: "middle" });
      T(s, steps[i][2], { x: x + 0.2, y: y + 0.8, w: 3.55, h: 1.35, fontSize: 11, color: C.accent5, valign: "top" });
    }
    s.addNotes("La habitación piloto es la propuesta concreta: bajo riesgo, permite comparar acabados (GVS, HDL, Zennio) y medir el ahorro antes de decidir el resto del hotel.");
  }
  {
    const s = pres.addSlide({ masterName: "COVER", sectionTitle: "Cierre" });
    photo(s, "z_cover_bed.jpg", 6.2, 0, W - 6.2, HGT, { alt: "Cabecera de hotel con panel KNX" });
    s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 6.2, h: HGT, fill: { color: H.dk1 }, line: { color: H.dk1 }, objectName: "panel" });
    s.addShape(pres.ShapeType.rect, { x: 6.2, y: 0, w: 1.0, h: HGT, fill: { color: H.dk1, transparency: 50 }, line: { color: H.dk1, transparency: 100 }, objectName: "degradado" });
    s.addImage({ path: IMG("logo_w.png"), x: 0.7, y: 0.6, w: 2.6, h: 0.45, objectName: "Logo DiraSmart" });
    T(s, "Empecemos por una habitación piloto", { x: 0.7, y: 1.8, w: 5.2, h: 1.6, fontSize: 32, bold: true, color: C.background1, fontFace: "Cambria", valign: "top" });
    T(s, "Le proponemos visitar el hotel, definir la habitación tipo y entregar una propuesta con dos niveles de acabado y el ahorro energético estimado.", { x: 0.7, y: 3.4, w: 5.1, h: 1.0, fontSize: 13, color: C.accent5, valign: "top" });
    const ct = [["FaWhatsapp", "+507 6595-6439", "WhatsApp y llamadas"], ["FaEnvelope", "comercial@dirasmart.com", "Propuestas y licitaciones"], ["FaGlobe", "dirasmart.com/comercial", "Soluciones para hoteles y comercios"]];
    for (let i = 0; i < 3; i++) {
      const y = 4.6 + i * 0.72;
      await iconCircle(s, ct[i][0], 0.7, y, 0.5, C.accent1, H.lt1);
      T(s, ct[i][1], { x: 1.35, y: y - 0.02, w: 4.5, h: 0.3, fontSize: 14, bold: true, color: C.background1 });
      T(s, ct[i][2], { x: 1.35, y: y + 0.27, w: 4.5, h: 0.25, fontSize: 9.5, color: C.accent3 });
    }
    s.addImage({ path: IMG("knx.png"), x: 0.7, y: 6.7, w: 0.95, h: 0.59, objectName: "KNX Partner" });
    s.addImage({ path: IMG("netx_logo_w.png"), x: 1.85, y: 6.68, w: 1.25, h: 0.61, objectName: "NETx" });
    T(s, "Panamá · atención en español e inglés", { x: 3.3, y: 6.85, w: 2.8, h: 0.3, fontSize: 9.5, color: C.accent3 });
    s.addNotes("Cierre con llamada a la acción concreta: habitación piloto. Dejar WhatsApp como canal principal.");
  }

  await pres.writeFile({ fileName: __dirname + "/DiraSmart-Hoteles-KNX-NETx.pptx" });
  await applyTheme(__dirname + "/DiraSmart-Hoteles-KNX-NETx.pptx", THEME);
  console.log("written");
})().catch((e) => { console.error(e); process.exit(1); });
