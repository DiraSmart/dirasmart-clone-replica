const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const FA = require("react-icons/fa");
const { applyTheme } = require("/home/claude/.claude/skills/synced/e2583faa-3c51-41b3-a2da-ac6db3b8f458_7f098a27-aed1-46c0-bd99-539399b98921/pptx/scripts/apply_theme.js");

const THEME = {
  name: "DiraSmart Hoteles Premium", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: "0E0F12", lt1: "F4F0E8", dk2: "1A1B20", lt2: "E6E0D4", accent1: "C9A961", accent2: "9A9A9A", accent3: "14A3C7", accent4: "6B6B6B", accent5: "2A2B31", accent6: "D9CDB2", hlink: "C9A961", folHlink: "C9A961" },
};
const H = THEME.colors;
const IMG = (n) => __dirname + "/img/" + n;
const W = 13.333, HGT = 7.5;
async function icon(name, color, px = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(FA[name], { color: "#" + color, size: px }));
  return "image/png;base64," + (await sharp(Buffer.from(svg)).resize(px, px).png().toBuffer()).toString("base64");
}
(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.author = "DiraSmart"; pres.company = "DiraSmart"; pres.title = "Hoteles · KNX y NETx"; pres.lang = "es-PA";
  const C = pres.SchemeColor;
  pres.defineSlideMaster({ title: "FULL", background: { color: H.dk1 } });
  pres.defineSlideMaster({
    title: "PREM", background: { color: H.dk1 },
    objects: [
      { image: { x: 0.6, y: 7.0, w: 1.3, h: 0.22, path: IMG("logo_w.png") } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.5, w: 12.1, h: 0.9, fontSize: 30, color: C.background1, margin: 0, valign: "middle" } } },
    ],
    slideNumber: { x: 12.2, y: 6.97, w: 0.6, h: 0.3, fontSize: 9, color: H.accent2, align: "right" },
  });
  const T = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, ...o });
  const photo = (s, n, x, y, w, h, alt) => s.addImage({ path: IMG(n), x, y, w, h, sizing: { type: "cover", w, h }, objectName: alt || n });
  const rule = (s, x, y, w, color) => s.addShape(pres.ShapeType.line, { x, y, w, h: 0, line: { color: color || C.accent1, width: 0.75 }, objectName: "regla" });
  const eyebrow = (s, text, x, y, w, o = {}) => T(s, text.toUpperCase(), { x, y, w, h: 0.28, fontSize: 9.5, color: C.accent1, charSpacing: 4, ...o });
  const grad = (s, n, x, y, w, h) => s.addImage({ path: IMG(n), x, y, w, h, objectName: "degradado" });
  const overlay = (s, x, y, w, h, t) => s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: H.dk1, transparency: t }, line: { color: H.dk1, transparency: 100 }, objectName: "velo" });

  // 1 PORTADA
  pres.addSection({ title: "Presentación" });
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "hdl_xelent_bedroom.jpg", 0, 0, W, HGT, "Habitación de hotel con panel KNX en latón");
    grad(s, "grad_lr.png", 0, 0, 10.5, HGT);
    s.addImage({ path: IMG("logo_w.png"), x: 0.8, y: 0.7, w: 2.3, h: 0.4, objectName: "DiraSmart" });
    eyebrow(s, "Hoteles · KNX Partner · Panamá", 0.8, 2.55, 6);
    T(s, "La habitación que se anticipa al huésped.", { x: 0.8, y: 2.9, w: 6.3, h: 2.4, fontSize: 46, color: C.background1, fontFace: "Cambria", valign: "top", lineSpacingMultiple: 1.05 });
    T(s, "Control de habitación KNX y BMS NETx para hoteles que no quieren depender de un solo fabricante.", { x: 0.8, y: 5.4, w: 5.6, h: 0.8, fontSize: 14, color: C.accent6, valign: "top" });
    s.addImage({ path: IMG("knx.png"), x: 0.8, y: 6.4, w: 0.95, h: 0.59, objectName: "KNX Partner" });
    s.addNotes("Portada. Foto: catálogo HDL (panel Xelent en latón).");
  }
  // 2 TRES PRINCIPIOS
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "bas_sentido_wide.jpg", 5.8, 0, W - 5.8, HGT, "Pulsador Basalte Sentido en latón");
    grad(s, "grad_lr.png", 5.8, 0, 3.4, HGT);
    eyebrow(s, "Por qué KNX y no un sistema propietario", 0.8, 0.8, 6.4);
    const P = [["Abierto", "Más de 500 fabricantes en el mismo bus. El hotel elige quién le da servicio, no al revés."], ["Descentralizado", "Cada dispositivo tiene su propia inteligencia. No hay controlador central que pueda apagar el hotel."], ["Local", "Funciona sin nube y sin internet. Sin licencias por habitación, sin cuentas de terceros."]];
    P.forEach((p, i) => {
      const y = 1.45 + i * 1.75;
      T(s, p[0], { x: 0.8, y, w: 6.2, h: 0.75, fontSize: 36, color: C.background1, fontFace: "Cambria" });
      T(s, p[1], { x: 0.8, y: y + 0.78, w: 6.0, h: 0.7, fontSize: 13, color: C.accent6, valign: "top" });
      rule(s, 0.8, y + 1.55, 6.0, C.accent5);
    });
    T(s, "A diferencia de Control4, Crestron, Savant o Lutron.", { x: 0.8, y: 6.75, w: 6.2, h: 0.3, fontSize: 10.5, italic: true, color: C.accent2 });
    s.addNotes("Un minuto por principio. Cerrar con la frase de los propietarios sin extenderse.");
  }
  // 3 HABITACIÓN TIPO
  {
    const s = pres.addSlide({ masterName: "PREM", sectionTitle: "Presentación" });
    s.addText([{ text: "La habitación tipo. ", options: { fontFace: "Cambria" } }, { text: "Qué instalamos y dónde.", options: { fontFace: "Cambria", color: C.accent2 } }], { placeholder: "title" });
    const PX = 3.2, PY = 1.55, PW = 6.95, PH = 3.75;
    photo(s, "hdl_render_full.jpg", PX, PY, PW, PH, "Habitación de hotel");
    const pt = (fx, fy) => [PX + fx * PW, PY + fy * PH];
    const dot = (p) => s.addShape(pres.ShapeType.ellipse, { x: p[0] - 0.08, y: p[1] - 0.08, w: 0.16, h: 0.16, fill: { color: C.accent1 }, line: { color: C.text1, width: 1 }, objectName: "punto" });
    const link = (a, b) => s.addShape(pres.ShapeType.line, { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), w: Math.abs(b[0] - a[0]), h: Math.abs(b[1] - a[1]), flipH: (a[0] > b[0]) !== (a[1] > b[1]), line: { color: C.accent1, width: 1, dashType: "sysDot" }, objectName: "línea" });
    const callout = async (x, y, w, h, img, title, desc, target, side) => {
      s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: C.text2 }, line: { color: C.accent5, width: 0.5 }, objectName: "tarjeta " + title });
      if (img.startsWith("Fa")) s.addImage({ data: await icon(img, H.accent1), x: x + 0.15, y: y + (h - 0.45) / 2, w: 0.45, h: 0.45, objectName: "icono " + title });
      else s.addImage({ path: IMG(img), x: x + 0.1, y: y + 0.1, w: 0.6, h: h - 0.2, sizing: { type: "contain", w: 0.6, h: h - 0.2 }, objectName: title });
      T(s, title, { x: x + 0.8, y: y + 0.1, w: w - 0.9, h: 0.3, fontSize: 10.5, bold: true, color: C.background1 });
      T(s, desc, { x: x + 0.8, y: y + 0.42, w: w - 0.9, h: h - 0.47, fontSize: 8.5, color: C.accent2, valign: "top" });
      const from = side === "L" ? [x + w, y + h / 2] : side === "R" ? [x, y + h / 2] : [x + w / 2, y];
      const to = pt(...target); link(from, to); dot(to);
    };
    const L = [["p_bas_auro.png", "Sensor de presencia", "Basalte Auro, casi invisible en el techo. Apaga clima y luz si la habitación queda vacía.", [0.5, 0.04]], ["p_z_allinbox.png", "Actuador KNX", "Zennio ALLinBOX en el clóset: luces, fancoil, cortinas y enchufes.", [0.31, 0.29]], ["p_z_doorpanel.png", "Doorpanel", "Número, timbre, 'No molestar' y 'Limpiar' en cristal.", [0.40, 0.40]]];
    for (let i = 0; i < 3; i++) await callout(0.6, 1.55 + i * 1.3, 2.45, 1.15, ...L[i], "L");
    const R = [["p_bas_ellie.png", "Cabecera Ellie", "Basalte, OLED 5,5\" en latón: clima, escenas, cortinas, música y servicio.", [0.651, 0.493]], ["p_bas_deseo.png", "Termostato Deseo", "Basalte, OLED 1,7\" en aluminio, níquel o latón; clima y escenas al tacto.", [0.476, 0.168]], ["FaLock", "Cerradura", "Salto, Vingcard o Dormakaba integrada: al abrir, escena de bienvenida.", [0.426, 0.545]]];
    for (let i = 0; i < 3; i++) await callout(10.3, 1.55 + i * 1.3, 2.45, 1.15, ...R[i], "R");
    const B = [["p_bas_fibonacci.png", "Pulsadores Fibonacci", "Basalte, latón cepillado, en entrada y baño. 'Todo apagado' y luz nocturna.", [0.381, 0.465]], ["FaWindowMaximize", "Cortinas", "Motorizadas: abren al check-in de día y cierran en modo dormir.", [0.965, 0.30]], ["FaLightbulb", "Iluminación DALI", "Lectura, relax y dormir con regulación cálida.", [0.715, 0.46]]];
    for (let i = 0; i < 3; i++) await callout(3.2 + i * 2.35, 5.5, 2.25, 1.15, ...B[i], "B");
    T(s, "Misma arquitectura en toda la categoría de habitación: estándar con HDL Xelent o GVS, suites con Basalte, Gira o Jung.", { x: 0.6, y: 5.5, w: 2.45, h: 1.15, fontSize: 9, italic: true, color: C.accent2, valign: "top" });
    s.addNotes("Recorrer la habitación en el sentido del huésped: puerta, entrada, cama, baño. Mencionar que la arquitectura es idéntica en estándar y suite; cambia el acabado.");
  }
  // 4 ACABADOS
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    const cols = [["hdl_xelent_bedroom.jpg", "Latón HDL", "Xelent · termostato y escenas"], ["z_bath_nologo.jpg", "Cristal Zennio", "Flat · personalizable con el logo del hotel"], ["bas_sentido_tall.jpg", "Latón Basalte", "Sentido · hecho a mano en Bélgica"]];
    cols.forEach((c, i) => { const x = i * (W / 3); photo(s, c[0], x, 0, W / 3, HGT, c[2]); });
    grad(s, "grad_bt.png", 0, 4.4, W, 3.1);
    grad(s, "grad_tb.png", 0, 0, W, 1.9);
    cols.forEach((c, i) => {
      const x = i * (W / 3);
      T(s, c[1], { x: x + 0.45, y: 6.15, w: W / 3 - 0.9, h: 0.5, fontSize: 24, color: C.background1, fontFace: "Cambria" });
      T(s, c[2].toUpperCase(), { x: x + 0.45, y: 6.65, w: W / 3 - 0.9, h: 0.3, fontSize: 9.5, color: C.accent1, charSpacing: 3 });
    });
    T(s, "El acabado se elige por categoría de habitación. La tecnología es la misma.", { x: 0.6, y: 0.4, w: 12, h: 0.6, fontSize: 20, color: C.background1, fontFace: "Cambria" });
    s.addNotes("Fotos de HDL y Zennio. Para suites de lujo también Jung LS 990, Gira Esprit y Basalte Sentido.");
  }
  // 5 LA CABECERA
  {
    const s = pres.addSlide({ masterName: "PREM", sectionTitle: "Presentación" });
    s.addText([{ text: "Un solo punto de control junto a la cama.", options: { fontFace: "Cambria" } }], { placeholder: "title" });
    const prods = [["p_bas_ellie.png", "Basalte Ellie", "Panel OLED 5,5\" en latón, níquel o aluminio. Hecho a mano en Bélgica.", "Presidencial"], ["p_gira_g1.png", "Gira G1", "Pantalla multitáctil de 7\" en cristal, con intercomunicador y audio.", "Suites"], ["p_jung_f40.png", "Jung LS 990 · F40", "Controlador de habitación con termostato; acero, latón o aluminio.", "Suites"], ["p_z_flat_xl_b.png", "Zennio Flat XL", "Cristal personalizable con el logo del hotel, 10 controles, RGB.", "Superior"], ["p_hdl_xelent.png", "HDL Xelent", "Termostato y escenas en latón, bronce o negro; sensor de proximidad.", "Estándar y superior"]];
    prods.forEach((p, i) => {
      const x = 0.6 + i * 2.45;
      s.addImage({ path: IMG(p[0]), x: x + 0.15, y: 1.55, w: 2.05, h: 3.2, sizing: { type: "contain", w: 2.05, h: 3.2 }, objectName: p[1] });
      rule(s, x, 4.95, 2.3, C.accent5);
      eyebrow(s, p[3], x, 5.05, 2.3, { fontSize: 8 });
      T(s, p[1], { x, y: 5.33, w: 2.3, h: 0.4, fontSize: 16, color: C.background1, fontFace: "Cambria" });
      T(s, p[2], { x, y: 5.75, w: 2.25, h: 0.9, fontSize: 10, color: C.accent2, valign: "top" });
    });
    T(s, "Para habitaciones estándar de gran volumen también instalamos GVS V40 / V50 y HDL Granite, todos KNX certificados.", { x: 0.6, y: 6.65, w: 11.5, h: 0.3, fontSize: 9.5, italic: true, color: C.accent4 });
    s.addNotes("Gama alta de cada marca. Todos KNX certificados y programados con ETS; precio y acabado escalan con la categoría, la red y el BMS son los mismos. Fotos: Basalte, Gira, Jung (Architonic), Zennio, HDL.");
  }
  // 6 EXPERIENCIA
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "hdl_bed.jpg", 0, 0, W, HGT, "Habitación con escena de luz");
    grad(s, "grad_bt.png", 0, 3.6, W, 3.9);
    grad(s, "grad_tb.png", 0, 0, W, 2.0);
    T(s, "Una pulsación para cada momento.", { x: 0.8, y: 0.45, w: 12, h: 0.7, fontSize: 30, color: C.background1, fontFace: "Cambria" });
    const modes = ["Bienvenida", "Relax", "Dormir", "Noche"];
    modes.forEach((m, i) => {
      const x = 0.8 + i * 3.0;
      T(s, m, { x, y: 4.75, w: 2.8, h: 0.6, fontSize: 28, color: C.accent1, fontFace: "Cambria" });
      rule(s, x, 5.4, 2.6, C.accent1);
    });
    const d = ["La reserva enciende el clima y la luz de recibimiento antes de que el huésped abra la puerta.", "Luz cálida y cortinas a media altura con un toque desde la cama.", "Todo apagado, cortinas cerradas, 'No molestar' activo en el pasillo.", "Luz de camino al baño sin deslumbrar; vuelve a oscuras sola."];
    d.forEach((t, i) => T(s, t, { x: 0.8 + i * 3.0, y: 5.55, w: 2.65, h: 1.3, fontSize: 11, color: C.accent6, valign: "top" }));
    s.addNotes("Escenas de ejemplo; se definen con el hotel. Al salir, el sensor apaga todo a los 3 minutos.");
  }
  // 7 NETx
  {
    const s = pres.addSlide({ masterName: "PREM", sectionTitle: "Presentación" });
    s.addText([{ text: "Un solo cerebro para todo el hotel. ", options: { fontFace: "Cambria" } }, { text: "NETx Automation.", options: { fontFace: "Cambria", color: C.accent2 } }], { placeholder: "title" });
    photo(s, "netx_room.jpg", 0.6, 1.6, 7.2, 4.05, "Habitación en NETx BMS");
    const shots = [["netx_roomlist.jpg", "Recepción"], ["netx_floor.jpg", "Housekeeping"], ["netx_metering.jpg", "Energía"]];
    shots.forEach((sh, i) => { const x = 0.6 + i * 2.45; photo(s, sh[0], x, 5.8, 2.3, 0.95, sh[1]); eyebrow(s, sh[1], x, 6.78, 2.3, { fontSize: 8 }); });
    s.addImage({ path: IMG("netx_logo_w.png"), x: 8.3, y: 1.55, w: 1.5, h: 0.74, objectName: "NETx" });
    const F = [["PMS", "Opera, Mews, Protel, Infor: la reserva prepara la habitación y el check-out la pone en ahorro."], ["Housekeeping", "'No molestar' y 'Limpiar' en tiempo real, por piso y por habitación."], ["Energía", "Consumo por habitación y por sistema; chillers, manejadoras y medidores en el mismo panel."], ["Redundante y local", "Servidor principal y de respaldo dentro del hotel. Sin nube obligatoria."]];
    F.forEach((f, i) => {
      const y = 2.5 + i * 1.08;
      T(s, f[0], { x: 8.3, y, w: 4.4, h: 0.32, fontSize: 14, color: C.accent1, fontFace: "Cambria" });
      T(s, f[1], { x: 8.3, y: y + 0.33, w: 4.4, h: 0.7, fontSize: 10.5, color: C.accent6, valign: "top" });
    });
    s.addNotes("NETx BMS Platform: KNX, BACnet, Modbus, DALI, OPC UA, MQTT. Referencias de 100 a 700 habitaciones. Capturas de NETx.");
  }
  // 8 MÓVIL
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "netx_phone.jpg", 0, 0, 6.6, HGT, "Huésped con el móvil en la habitación");
    grad(s, "grad_rl.png", 4.0, 0, 2.6, HGT);
    T(s, "Sin app. Un QR por estancia.", { x: 7.2, y: 1.6, w: 5.6, h: 1.6, fontSize: 36, color: C.background1, fontFace: "Cambria", valign: "top" });
    const L = ["El huésped escanea el QR de su tarjeta de bienvenida y controla luz, clima, cortinas y servicio desde el navegador.", "Con la marca del hotel, en español e inglés.", "El acceso nace en el check-in y muere en el check-out."];
    L.forEach((t, i) => { T(s, t, { x: 7.2, y: 3.5 + i * 0.95, w: 5.4, h: 0.85, fontSize: 13, color: C.accent6, valign: "top" }); rule(s, 7.2, 4.3 + i * 0.95, 5.2, C.accent5); });
    T(s, "NETx mySmartSuite · opcional, el panel de cabecera sigue siendo el control principal", { x: 7.2, y: 6.65, w: 5.5, h: 0.3, fontSize: 9.5, italic: true, color: C.accent2 });
    s.addNotes("BYOD de NETx. Nada que descargar; útil para huéspedes internacionales.");
  }
  // 9 REFERENCIAS
  {
    const s = pres.addSlide({ masterName: "PREM", sectionTitle: "Presentación" });
    s.addText([{ text: "Donde ya funciona.", options: { fontFace: "Cambria" } }], { placeholder: "title" });
    const refs = [["zr_stregis_capcana.jpg", "St. Regis Cap Cana", "Rep. Dominicana · Zennio KNX"], ["zr_hyatt_capcana.jpg", "Hyatt Cap Cana", "Rep. Dominicana · Zennio KNX"], ["zr_six_senses.jpg", "Six Senses Ibiza", "España · Zennio KNX"], ["ref_katara.jpg", "Katara Towers", "Qatar · 542 hab. · NETx"], ["ref_hilton.jpg", "Hilton Riyadh Olaya", "Arabia Saudita · KNX + NETx"], ["hdl_wmacau.jpg", "W Macau", "Marriott · 557 hab. · HDL + Opera"]];
    refs.forEach((r, i) => {
      const x = 0.6 + (i % 3) * 4.1, y = 1.55 + Math.floor(i / 3) * 2.65;
      photo(s, r[0], x, y, 3.95, 1.95, r[1]);
      T(s, r[1], { x, y: y + 2.0, w: 3.95, h: 0.3, fontSize: 13, color: C.background1, fontFace: "Cambria" });
      T(s, r[2], { x, y: y + 2.3, w: 3.95, h: 0.26, fontSize: 9.5, color: C.accent2 });
    });
    s.addNotes("Referencias publicadas por Zennio, NETx y HDL. Cap Cana demuestra KNX en clima caribeño con cadenas internacionales.");
  }
  // 10 AHORRO
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "cover.jpg", 0, 0, W, HGT, "Habitación de hotel");
    overlay(s, 0, 0, W, HGT, 22);
    T(s, "hasta 60 %", { x: 0.8, y: 1.6, w: 11, h: 1.8, fontSize: 96, color: C.accent1, fontFace: "Cambria" });
    T(s, "menos energía por habitación.", { x: 0.8, y: 3.45, w: 11, h: 0.8, fontSize: 30, color: C.background1, fontFace: "Cambria" });
    const st = [["3 min", "tras detectar la salida, la habitación pasa a ahorro"], ["0 apps", "que instalar para el huésped"], ["1 servidor", "de respaldo dentro del hotel"]];
    st.forEach((v, i) => {
      const x = 0.8 + i * 3.6;
      T(s, v[0], { x, y: 4.9, w: 3.3, h: 0.6, fontSize: 28, color: C.background1, fontFace: "Cambria" });
      T(s, v[1], { x, y: 5.5, w: 3.2, h: 0.6, fontSize: 11.5, color: C.accent6, valign: "top" });
    });
    T(s, "Reducción publicada por Zennio frente a una habitación convencional, con clima en standby por ocupación y estado de reserva.", { x: 0.8, y: 6.7, w: 11, h: 0.3, fontSize: 9.5, italic: true, color: C.accent2 });
    s.addNotes("El ahorro real depende del clima y del uso; en Panamá el aire acondicionado es la mayor partida y el mayor ahorro.");
  }
  // 11 PILOTO + CONTACTO
  {
    const s = pres.addSlide({ masterName: "FULL", sectionTitle: "Presentación" });
    photo(s, "z_cover_bed.jpg", 6.8, 0, W - 6.8, HGT, "Cabecera con panel KNX");
    grad(s, "grad_lr.png", 6.8, 0, 3.0, HGT);
    s.addImage({ path: IMG("logo_w.png"), x: 0.8, y: 0.7, w: 2.3, h: 0.4, objectName: "DiraSmart" });
    T(s, "Empecemos por una habitación piloto.", { x: 0.8, y: 1.7, w: 6.2, h: 1.7, fontSize: 38, color: C.background1, fontFace: "Cambria", valign: "top" });
    const steps = [["01", "Visita y habitación tipo"], ["02", "Piloto funcionando en 4 a 6 semanas"], ["03", "Instalación por fases, sin cerrar el hotel"]];
    steps.forEach((st, i) => {
      const y = 3.6 + i * 0.55;
      T(s, st[0], { x: 0.8, y, w: 0.6, h: 0.45, fontSize: 12, color: C.accent1, fontFace: "Cambria" });
      T(s, st[1], { x: 1.4, y, w: 5.5, h: 0.45, fontSize: 14, color: C.background1 });
    });
    rule(s, 0.8, 5.35, 6.0, C.accent5);
    const ct = [["FaWhatsapp", "+507 6595-6439"], ["FaEnvelope", "comercial@dirasmart.com"], ["FaGlobe", "dirasmart.com/comercial"]];
    for (let i = 0; i < 3; i++) {
      const y = 5.55 + i * 0.48;
      s.addImage({ data: await icon(ct[i][0], H.accent1), x: 0.8, y: y + 0.05, w: 0.28, h: 0.28, objectName: "icono " + ct[i][1] });
      T(s, ct[i][1], { x: 1.25, y, w: 5.5, h: 0.4, fontSize: 14, color: C.background1, valign: "middle" });
    }
    s.addImage({ path: IMG("knx.png"), x: 5.6, y: 6.5, w: 0.8, h: 0.5, objectName: "KNX Partner" });
    s.addNotes("Cierre: proponer fecha de visita. WhatsApp como canal principal.");
  }
  await pres.writeFile({ fileName: __dirname + "/DiraSmart-Hoteles-Premium.pptx" });
  await applyTheme(__dirname + "/DiraSmart-Hoteles-Premium.pptx", THEME);
  console.log("written");
})().catch((e) => { console.error(e); process.exit(1); });
