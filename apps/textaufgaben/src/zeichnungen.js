/* ==========================================================================
   Textaufgaben-Trainer: Zeichnungen im Kreide-Stil (eigene Zeichnungen, rough.js)
   - Dinge: Raster 400 × 400, Fußpunkt (200, 390), als Bild zwischengespeichert (dingURL)
   - Hintergründe: 640 × 440 je Szene (grundURL)
   - Szenen: SVG mit Hintergrund + Dingen in Reihen (Fünfer-Gruppen), antippbar für die Zählhilfe
   Nutzt Z(), korn(), sternPunkte(), glanz(), FIG aus frei/kreide.js und FIG_LW aus der Lesewerkstatt.
   ========================================================================== */
const TX_FARBE = { teig: "#e3a64a", teigD: "#b9792e", rot: "#d8432f", rotD: "#a8352e", gruen: "#3f8a58", gruenD: "#2f6b45", blau: "#3d6fb8", blauD: "#24477e", gold: "#ffd257", grauBlau: "#9aa5bb", holz: "#a5682f", holzD: "#6b4a2a" };

/* ---------- eigene Dinge ---------- */
const DING_TX = {
  stern(z) {
    z.poly(sternPunkte(200, 230, 170, 78, 5), { fill: "#f2c14e", fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("polygon", [sternPunkte(200, 230, 154, 70, 5)], ["#e8a93a", "#f5cf63"]);
    [[170, 205], [230, 215], [200, 260], [185, 240]].forEach(([x, y]) => z.circ(x, y, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }));
  },
  herz(z) {
    const d = "M200 370 C60 270 40 120 140 100 C175 92 195 115 200 140 C205 115 225 92 260 100 C360 120 340 270 200 370 Z";
    z.path(d, { fill: TX_FARBE.rot, fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("path", [d], [TX_FARBE.rot, TX_FARBE.rotD]);
    z.path("M120 170 q20 -30 50 -20", { stroke: "#fff7dc", strokeWidth: 7 });
  },
  keks(z) { FIG_LW.keks(z, 200, 380, 1.15); },
  kruemel(z) {   /* aufgegessen: nur noch Krümel */
    [[120, 350, 70, 44], [210, 365, 56, 38], [290, 345, 64, 42], [170, 310, 40, 28], [250, 300, 36, 26], [100, 300, 30, 22], [320, 300, 28, 20], [200, 255, 26, 20]]
      .forEach(([x, y, w, h]) => z.ell(x, y, w, h, { fill: "#e8a93a", fillStyle: "solid", strokeWidth: 3 }));
  },
  kerze(z) { FIG_LW.kerze(z, 200, 390, 1); },
  kerzeAus(z) {   /* ausgeblasen: kein Licht, Rauchfaden */
    z.ell(200, 370, 220, 40, { fill: C.gelb, fillStyle: "solid" });
    z.rect(156, 140, 88, 230, { fill: "#fbf3d9", fillStyle: "solid" }); z.mal("rectangle", [160, 144, 80, 222], ["#e9dcb8"], { gap: 7 });
    z.line(200, 140, 200, 118, { strokeWidth: 3 });
    z.path("M200 112 q-26 -26 0 -50 q26 -24 0 -50", { stroke: "#8f98a8", strokeWidth: 6 });
  },
  vogel(z) {   /* wie in der Lesewerkstatt, ohne Ast */
    const f = TX_FARBE.blau, b = "#e2546b", x = 190, y = 380, k = 1.45;
    z.line(x - 10 * k, y - 56 * k, x - 14 * k, y - 26 * k, { strokeWidth: 5, stroke: C.orange }); z.line(x + 14 * k, y - 56 * k, x + 12 * k, y - 28 * k, { strokeWidth: 5, stroke: C.orange });
    z.poly([[x - 60 * k, y - 100 * k], [x - 130 * k, y - 120 * k], [x - 120 * k, y - 80 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x, y - 100 * k, 130 * k, 96 * k, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [x, y - 100 * k, 120 * k, 86 * k], [f, C.blauD]);
    z.ell(x + 10 * k, y - 86 * k, 70 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x + 50 * k, y - 160 * k, 76 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 82 * k, y - 166 * k], [x + 116 * k, y - 158 * k], [x + 82 * k, y - 148 * k]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 62 * k, y - 170 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
  },
  vogelFlug(z) {   /* fliegt: Flügel oben, keine Beine */
    const f = TX_FARBE.blau, b = "#e2546b";
    z.poly([[170, 250], [90, 110], [150, 120], [215, 235]], { fill: C.blauD, fillStyle: "solid" });
    z.poly([[210, 250], [300, 120], [320, 170], [245, 255]], { fill: C.blauD, fillStyle: "solid" });
    z.poly([[110, 280], [40, 250], [55, 300]], { fill: f, fillStyle: "solid" });
    z.ell(190, 280, 190, 120, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [190, 280, 176, 108], [f, C.blauD]);
    z.ell(205, 300, 100, 60, { fill: b, fillStyle: "solid" });
    z.circ(285, 240, 96, { fill: f, fillStyle: "solid" });
    z.poly([[328, 232], [372, 244], [328, 256]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(300, 228, 13, { fill: C.ink, fillStyle: "solid" });
  },
  schneemann(z) { FIG_LW.schneemann(z, 200, 392, 1.02); },
  pfuetze(z) {   /* geschmolzen: Pfütze mit Möhre, Hut und Kohle */
    z.ell(200, 350, 340, 90, { fill: "#cfe3f5", fillStyle: "solid", strokeWidth: 3 }); z.mal("ellipse", [200, 350, 320, 76], ["#a9c9ea"], { gap: 8 });
    z.poly([[140, 344], [210, 330], [142, 362]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2.4 });
    z.rect(232, 300, 70, 42, { fill: C.ink, fillStyle: "solid" }); z.rect(214, 336, 106, 12, { fill: C.ink, fillStyle: "solid" });
    [[110, 360], [180, 372], [270, 370]].forEach(([x, y]) => z.circ(x, y, 18, { fill: C.ink, fillStyle: "solid" }));
  },
  schneeball(z) {
    z.circ(200, 270, 230, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("circle", [200, 270, 214], [C.schnee2], { gap: 9, fw: 1.8 });
    z.path("M130 230 q30 -40 70 -36", { stroke: "#ffffff", strokeWidth: 9 });
  },
  platsch(z) {   /* zerplatzt */
    const p = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? 70 : 150; p.push([200 + q * Math.cos(a), 280 + q * .7 * Math.sin(a)]); }
    z.poly(p, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("polygon", [p], [C.schnee2], { gap: 9, fw: 1.6 });
    [[60, 190, 22], [340, 200, 18], [90, 370, 16], [330, 360, 20], [200, 130, 16]].forEach(([x, y, d]) => z.circ(x, y, d, { fill: C.schnee, fillStyle: "solid", strokeWidth: 2 }));
  },
  geschenk(z) { FIG_LW.geschenk(z, 200, 388, 1.2); },
  geschenkGruen(z) {
    const f = TX_FARBE.gruen, b = C.gelb, x = 200, y = 388, k = 1.2;
    z.rect(x - 130 * k, y - 200 * k, 260 * k, 190 * k, { fill: f, fillStyle: "solid" }); z.mal("rectangle", [x - 126 * k, y - 196 * k, 252 * k, 182 * k], [f, TX_FARBE.gruenD]);
    z.rect(x - 140 * k, y - 236 * k, 280 * k, 44 * k, { fill: f, fillStyle: "solid" });
    z.rect(x - 18 * k, y - 236 * k, 36 * k, 226 * k, { fill: b, fillStyle: "solid" });
    z.ell(x - 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" }); z.ell(x + 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x, y - 252 * k, 30 * k, { fill: b, fillStyle: "solid" });
  },
  papier(z) {   /* ausgepackt: offene Schachtel, Papier und Schleife daneben */
    z.poly([[100, 380], [300, 380], [300, 250], [100, 250]], { fill: "#d9b98a", fillStyle: "solid" });
    z.poly([[100, 250], [60, 190], [150, 215]], { fill: "#e7cfa6", fillStyle: "solid" }); z.poly([[300, 250], [345, 192], [258, 214]], { fill: "#e7cfa6", fillStyle: "solid" });
    z.path("M40 385 q20 -60 70 -30 q30 -40 60 10 q-40 30 -130 20 Z", { fill: TX_FARBE.blau, fillStyle: "solid", strokeWidth: 2.4 });
    z.path("M260 388 q30 -50 80 -20 q20 30 -10 22 Z", { fill: TX_FARBE.blau, fillStyle: "solid", strokeWidth: 2.4 });
    z.path("M300 300 q50 -10 60 30 q-30 10 -60 -30", { stroke: TX_FARBE.rot, strokeWidth: 8 });
  },
  kugelRot(z) { tx_kugel(z, TX_FARBE.rot, TX_FARBE.rotD); },
  kugelBlau(z) { tx_kugel(z, TX_FARBE.blau, TX_FARBE.blauD); },
  muetzeRot(z) { tx_muetze(z, TX_FARBE.rot, TX_FARBE.rotD); },
  muetzeGruen(z) { tx_muetze(z, TX_FARBE.gruen, TX_FARBE.gruenD); },
  handschuh(z) { FIG_LW.handschuh(z, 200, 380, 1.05); },
  lebkuchen(z) { tx_lebkuchen(z, false); },
  lebkuchenBiss(z) { tx_lebkuchen(z, true); },
  tanne(z) { FIG.tanne(z, 200, 392, 1.65); },
  dose(z) {
    z.ell(200, 360, 280, 60, { fill: TX_FARBE.rotD, fillStyle: "solid" });
    z.rect(60, 170, 280, 190, { fill: TX_FARBE.rot, fillStyle: "solid" }); z.mal("rectangle", [64, 174, 272, 182], [TX_FARBE.rot, TX_FARBE.rotD]);
    z.rect(60, 240, 280, 40, { fill: C.gelb, fillStyle: "solid" });
    z.ell(200, 170, 290, 64, { fill: "#e8b84a", fillStyle: "solid", strokeWidth: 3 });
    z.poly(sternPunkte(200, 262, 30, 13, 5), { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 2 });
  },
  schlitten(z) { FIG_LW.schlitten(z, 205, 320, 1.05); }
};
function tx_kugel(z, f, d) {
  z.path("M200 70 q-30 -40 0 -50 q30 10 0 50", { strokeWidth: 3 });
  z.rect(172, 76, 56, 40, { fill: "#e8b84a", fillStyle: "solid" });
  z.circ(200, 250, 270, { fill: f, fillStyle: "solid", strokeWidth: 3.4 }); z.mal("circle", [200, 250, 256], [f, d]);
  z.path("M120 200 q30 -60 90 -66", { stroke: "#ffffff", strokeWidth: 12 });
}
function tx_muetze(z, f, d) {   /* wie die Mütze der Lesewerkstatt, mit wählbarer Farbe */
  const x = 200, y = 360, k = 1.05;
  z.path("M" + (x - 110 * k) + " " + (y - 40 * k) + " Q" + (x - 110 * k) + " " + (y - 230 * k) + " " + x + " " + (y - 230 * k) + " Q" + (x + 110 * k) + " " + (y - 230 * k) + " " + (x + 110 * k) + " " + (y - 40 * k) + " Z", { fill: f, fillStyle: "solid" });
  z.mal("ellipse", [x, y - 130 * k, 190 * k, 170 * k], [f, d]);
  z.rect(x - 124 * k, y - 60 * k, 248 * k, 56 * k, { fill: C.schnee, fillStyle: "solid" });
  for (let i = -5; i <= 5; i++) z.line(x + i * 21 * k, y - 56 * k, x + i * 21 * k, y - 8 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
  z.circ(x, y - 250 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" }); z.mal("circle", [x, y - 250 * k, 60 * k], [C.schnee2], { gap: 6 });
}
function tx_lebkuchen(z, biss) {
  const f = "#b5733a", d = "#8a5530";
  z.ell(140, 360, 70, 80, { fill: f, fillStyle: "solid" }); z.ell(260, 360, 70, 80, { fill: f, fillStyle: "solid" });
  z.ell(200, 260, 150, 170, { fill: f, fillStyle: "solid", strokeWidth: 3.2 }); z.mal("ellipse", [200, 260, 136, 156], [f, d]);
  z.ell(100, 230, 110, 56, { fill: f, fillStyle: "solid" }); z.ell(300, 230, 110, 56, { fill: f, fillStyle: "solid" });
  if (!biss) {
    z.circ(200, 120, 120, { fill: f, fillStyle: "solid", strokeWidth: 3.2 }); z.mal("circle", [200, 120, 108], [f, d]);
    z.circ(180, 112, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }); z.circ(220, 112, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 });
    z.path("M176 140 q24 18 48 0", { stroke: "#fff7dc", strokeWidth: 6 });
  } else {
    z.path("M150 175 q10 -30 25 -10 q12 -26 25 -4 q12 -24 26 2 q14 -18 24 12", { strokeWidth: 3.4 });   /* Bissstelle */
  }
  [230, 268, 306].forEach(y => z.circ(200, y, 16, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }));
  z.path("M66 230 q8 -12 16 0 q8 12 16 0", { stroke: "#fff7dc", strokeWidth: 5 }); z.path("M302 230 q8 -12 16 0 q8 12 16 0", { stroke: "#fff7dc", strokeWidth: 5 });
}
const DING_DRAW = Object.assign({}, DING_TX, { schneemannKlein: DING_TX.schneemann });

const DING_CACHE = {};
function dingURL(key) {
  if (DING_CACHE[key]) return DING_CACHE[key];
  const c = document.createElement("canvas"); c.width = c.height = 300; const ctx = c.getContext("2d");
  ctx.setTransform(.75, 0, 0, .75, 0, 0); ctx.lineCap = "round"; ctx.lineJoin = "round";
  SEED = 500 + key.length * 17 + key.charCodeAt(0) * 3; DING_DRAW[key](Z(ctx)); korn(ctx, .14);
  return (DING_CACHE[key] = c.toDataURL("image/png"));
}

/* ---------- Hintergründe (640 × 440) ---------- */
const GRUND = {
  blech(z) { z.rect(40, 70, 560, 340, { fill: TX_FARBE.grauBlau, fillStyle: "solid", strokeWidth: 4 }); z.mal("rectangle", [48, 78, 544, 324], ["#b7c0d2", "#c9d0de"], { gap: 9, fw: 1.6 }); },
  teller(z) { z.ell(320, 300, 620, 260, { fill: "#ffffff", fillStyle: "solid", strokeWidth: 4 }); z.ell(320, 300, 500, 190, { stroke: "#c9d6ec", strokeWidth: 3 }); },
  tisch(z) {
    z.rect(30, 228, 580, 16, { fill: TX_FARBE.holz, fillStyle: "solid" });   /* Regal */
    z.rect(0, 380, 640, 30, { fill: TX_FARBE.holz, fillStyle: "solid", strokeWidth: 3.4 }); z.mal("rectangle", [4, 384, 632, 22], [TX_FARBE.holz, TX_FARBE.holzD]);
    z.line(60, 410, 60, 440, { strokeWidth: 12, stroke: TX_FARBE.holzD }); z.line(580, 410, 580, 440, { strokeWidth: 12, stroke: TX_FARBE.holzD });
  },
  hof(z) {
    z.path("M0 300 Q160 260 320 290 Q480 320 640 280 L640 440 L0 440 Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 });
    z.mal("rectangle", [0, 310, 640, 130], [C.schnee2], { gap: 12, fw: 1.4 });
    flocke(z, 60, 60, .7, "#9fb3d6"); flocke(z, 580, 50, .6, "#9fb3d6"); flocke(z, 330, 34, .5, "#9fb3d6");
  },
  futterhaus(z) {
    [205, 335].forEach(y => { z.line(0, y + 4, 640, y - 6, { strokeWidth: 12, stroke: TX_FARBE.holzD }); z.line(0, y - 4, 640, y - 14, { strokeWidth: 5, stroke: C.schnee }); });
    z.line(600, 440, 600, 360, { strokeWidth: 10, stroke: TX_FARBE.holzD });
  },
  mauer(z) {
    z.rect(0, 260, 640, 180, { fill: "#b45f2e", fillStyle: "solid", strokeWidth: 3.4 }); z.mal("rectangle", [4, 264, 632, 172], ["#b45f2e", "#94481f"], { gap: 7 });
    for (let row = 0; row < 4; row++) { const y = 305 + row * 45; z.line(0, y, 640, y, { strokeWidth: 3, stroke: "#f1d7c2" }); for (let x = (row % 2 ? 40 : 0); x < 640; x += 80) z.line(x, y - 45, x, y, { strokeWidth: 3, stroke: "#f1d7c2" }); }
    z.rect(0, 250, 640, 16, { fill: C.schnee, fillStyle: "solid", strokeWidth: 2.4 });
  },
  boden(z) {
    z.rect(0, 410, 640, 30, { fill: "#d9b98a", fillStyle: "solid", strokeWidth: 3 });
    z.rect(30, 282, 580, 14, { fill: TX_FARBE.holz, fillStyle: "solid" });
  },
  zweige(z) {
    [40, 180, 320].forEach(y => {
      z.line(0, y, 640, y + 8, { strokeWidth: 9, stroke: TX_FARBE.holzD });
      for (let x = 10; x < 640; x += 26) { z.line(x, y + 2, x + 22, y - 22, { strokeWidth: 5, stroke: C.tanne }); z.line(x + 8, y + 4, x + 30, y + 22, { strokeWidth: 5, stroke: C.tanne2 }); }
    });
  },
  haken(z) {
    [40, 230].forEach(y => { z.rect(20, y - 16, 600, 26, { fill: TX_FARBE.holz, fillStyle: "solid" }); z.mal("rectangle", [24, y - 12, 592, 18], [TX_FARBE.holz, TX_FARBE.holzD]); });
  },
  heizung(z) {
    z.rect(40, 200, 560, 160, { fill: "#eef3fb", fillStyle: "solid", strokeWidth: 4 });
    for (let x = 80; x < 600; x += 40) z.line(x, 212, x, 348, { strokeWidth: 5, stroke: "#c9d6ec" });
    z.line(90, 360, 90, 410, { strokeWidth: 8, stroke: "#9aa5bb" }); z.line(550, 360, 550, 410, { strokeWidth: 8, stroke: "#9aa5bb" });
    z.rect(0, 410, 640, 30, { fill: "#d9b98a", fillStyle: "solid", strokeWidth: 3 });
  }
};
const GRUND_CACHE = {};
function grundURL(key) {
  if (GRUND_CACHE[key]) return GRUND_CACHE[key];
  const c = document.createElement("canvas"); c.width = 640; c.height = 440; const ctx = c.getContext("2d");
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  SEED = 900 + key.length * 29 + key.charCodeAt(0); GRUND[key](Z(ctx)); korn(ctx, .12);
  return (GRUND_CACHE[key] = c.toDataURL("image/png"));
}

/* ---------- Szenen ----------
   reihen: Linien (y) für die Dinge; haengen: true = Dinge hängen unter der Linie, sonst stehen sie darauf.
   s: größte Dinggröße, x0..x1: Breite; max: höchste Anzahl in einem Bild. */
const SZENE = {
  plaetzchen:   { grund: "blech", reihen: [180, 290, 400], s: 100, x0: 60, x1: 580, max: 18, ding: "stern", ding2: "herz", weg: "kruemel" },
  lebkuchen:    { grund: "teller", reihen: [270, 380], s: 105, x0: 60, x1: 580, max: 10, ding: "lebkuchen", weg: "lebkuchenBiss", xmas: true },
  kerzen:       { grund: "tisch", reihen: [228, 382], s: 120, x0: 30, x1: 610, max: 12, ding: "kerze", weg: "kerzeAus" },
  schneemaenner:{ grund: "hof", reihen: [250, 430], s: 160, x0: 20, x1: 620, max: 8, ding: "schneemann", ding2: "schneemannKlein", weg: "pfuetze" },
  voegel:       { grund: "futterhaus", reihen: [203, 333], s: 110, x0: 20, x1: 580, max: 12, ding: "vogel", weg: "vogelFlug", wegFliegt: true },
  schneebaelle: { grund: "mauer", reihen: [252, 168], s: 84, x0: 20, x1: 620, max: 14, ding: "schneeball", weg: "platsch" },
  geschenke:    { grund: "boden", reihen: [282, 410], s: 110, x0: 30, x1: 610, max: 10, ding: "geschenk", ding2: "geschenkGruen", weg: "papier", xmas: true },
  kugeln:       { grund: "zweige", reihen: [44, 184, 324], s: 96, x0: 20, x1: 620, max: 15, ding: "kugelRot", ding2: "kugelBlau", haengen: true, xmas: true },
  muetzen:      { grund: "haken", reihen: [44, 234], s: 120, x0: 30, x1: 610, max: 10, ding: "muetzeRot", ding2: "muetzeGruen", haengen: true },
  handschuhe:   { grund: "heizung", reihen: [200], s: 100, x0: 50, x1: 590, max: 8, ding: "handschuh", weg: "handschuh", wegBoden: true }
};

/* Plätze für n Dinge in Reihen, Fünfer-Gruppen mit Lücke; gleiche Plätze in beiden Bildern einer Bildfolge */
function plaetze(sz, n) {
  const W = sz.x1 - sz.x0, passt = Math.max(1, Math.floor(W / (sz.s * 1.09)));
  return plaetzePer(sz, n, Math.min(n, 10, Math.max(Math.ceil(n / sz.reihen.length), passt)));
}
function plaetzePer(sz, n, per) {
  const W = sz.x1 - sz.x0, s = Math.min(sz.s, W / (per * 1.02 + Math.floor((per - 1) / 5) * .35));
  const out = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / per), col = i % per, gap = Math.floor(col / 5) * s * .35;
    out.push({ x: sz.x0 + col * s * 1.02 + gap, y: sz.reihen[Math.min(row, sz.reihen.length - 1)] - (sz.haengen ? 0 : s), s });
  }
  return out;
}

/* Bild einer Szene als SVG-Gruppe (ohne <svg>): dinge = [{key, weg, neu}], tap = Zählhilfe-Punkte, geist = Umriss leerer Plätze */
function szeneG(name, dinge, o) {
  o = o || {}; const sz = SZENE[name], n = dinge.length, P = o.P || plaetze(sz, o.plaetze || n);
  let h = '<image href="' + grundURL(sz.grund) + '" x="0" y="0" width="640" height="440"/>';
  dinge.forEach((d, i) => {
    let p = P[i]; if (!p) return;
    if (d.fliegt) p = { x: 420 + (i % 3) * 70, y: 20 + (i % 2) * 50 + Math.floor(i / 3) * 10, s: 80 };
    if (d.boden) p = { x: 130 + (i % 6) * 80, y: 345, s: 68 };
    if (d.leer) { if (o.geist) h += '<rect x="' + (p.x + 4) + '" y="' + (p.y + 4) + '" width="' + (p.s - 8) + '" height="' + (p.s - 8) + '" rx="14" fill="none" stroke="#c9245a" stroke-width="5" stroke-dasharray="10 8"/>'; return; }
    const img = '<image href="' + dingURL(d.key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"' + (d.klein ? ' transform="translate(' + (p.x + p.s / 2) + ' ' + (p.y + p.s) + ') scale(.68) translate(' + (-p.x - p.s / 2) + ' ' + (-p.y - p.s) + ')"' : '') + '/>';
    const mark = o.neuMarke && d.neu ? '<rect x="' + (p.x + 2) + '" y="' + (p.y + 2) + '" width="' + (p.s - 4) + '" height="' + (p.s - 4) + '" rx="14" fill="none" stroke="#157a44" stroke-width="6"/>' : "";
    if (o.tap) h += '<g class="tp" data-k="' + (d.k || "a") + '" data-i="' + i + '">' + mark + img + '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '" fill="transparent"/><circle class="mk" cx="' + (p.x + p.s - 12) + '" cy="' + (p.y + 14) + '" r="13" fill="#fff" fill-opacity=".85" stroke="#c9245a" stroke-width="4"/></g>';
    else h += mark + img;
  });
  return h;
}
/* Pfeil (Symbol dazu/weg) im 100er-Raster */
function pfeilSym(art, farbe) {
  const c = farbe || "#1b1b24";
  return art === "dazu"
    ? '<rect x="44" y="30" width="48" height="52" rx="8" fill="#fffdf6" stroke="' + c + '" stroke-width="6"/><path d="M6 56h44m-14-14l14 14-14 14" fill="none" stroke="#157a44" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<rect x="8" y="30" width="48" height="52" rx="8" fill="#fffdf6" stroke="' + c + '" stroke-width="6"/><path d="M50 56h44m-14-14l14 14-14 14" fill="none" stroke="#c9245a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
}
function symSVG(art, cls) { return '<svg class="' + (cls || "sym") + '" viewBox="0 0 100 100">' + pfeilSym(art) + '</svg>'; }

/* Bildfolge: zwei Bilder nebeneinander, dazwischen ein Pfeil (Zeitfolge) */
function bildfolgeSVG(f, o) {
  o = o || {}; const a = f.a, b = f.b, dazu = f.art === "dazu", sz = SZENE[f.szene], end = dazu ? a + b : a - b, n = Math.max(a, end);
  const eins = [], zwei = [];
  for (let i = 0; i < n; i++) {
    eins.push(i < a ? { key: sz.ding, k: "a" } : { leer: true });
    zwei.push(i < end ? { key: sz.ding, k: i < a ? "a" : "b", neu: i >= a } : { leer: true });
  }
  const G1 = szeneG(f.szene, eins, { tap: o.tap, plaetze: n, geist: o.geist && dazu }), G2 = szeneG(f.szene, zwei, { tap: o.tap, plaetze: n, geist: o.geist && !dazu, neuMarke: o.geist && dazu });
  return '<svg class="vis folge" viewBox="0 0 1400 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)" data-p="1">' + G1 + '</g>'
    + '<path d="M672 230h50m-20-22l22 22-22 22" fill="none" stroke="#1b1b24" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="744" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(750 10)" data-p="2">' + G2 + '</g></svg>';
}

/* Ein Bild mit Veränderung (B3) oder zwei Sorten (B4) */
function einBildSVG(f, o) {
  o = o || {}; const sz = SZENE[f.szene], d = [];
  if (f.art === "sorten") {
    for (let i = 0; i < f.a; i++) d.push({ key: sz.ding, k: "a" });
    const P0 = plaetze(sz, f.a + f.b), per = P0.filter(p => p.y === P0[0].y).length, rest = f.a % per;   /* zweite Sorte in neuer Reihe, wenn Platz */
    if (rest && Math.ceil(f.a / per) + Math.ceil(f.b / per) <= sz.reihen.length) for (let i = rest; i < per; i++) d.push({ leer: true });
    for (let i = 0; i < f.b; i++) d.push(sz.ding2 === "schneemannKlein" ? { key: "schneemann", klein: true, k: "b" } : { key: sz.ding2, k: "b" });
    return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + szeneG(f.szene, d, { tap: o.tap, P: plaetzePer(sz, d.length, per) }) + '</g></svg>';
  }
  if (f.art === "weg") {
    for (let i = 0; i < f.a; i++) {
      const w = i >= f.a - f.b;
      if (w && sz.wegFliegt) d.push({ key: sz.weg, fliegt: true, k: "b" });
      else if (w && sz.wegBoden) d.push({ key: sz.weg, boden: true, k: "b" });
      else d.push({ key: w ? sz.weg : sz.ding, k: w ? "b" : "a" });
    }
    let pf = "";
    if (sz.wegFliegt) pf = '<path d="M520 150 q60 -60 110 -90" fill="none" stroke="#c9245a" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 16"/>';
    return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + szeneG(f.szene, d, { tap: o.tap }) + pf + '</g></svg>';
  }
  /* dazu in einem Bild: neue Dinge rechts in einem gestrichelten Feld, Pfeil zur Gruppe */
  for (let i = 0; i < f.a; i++) d.push({ key: sz.ding, k: "a" });
  const sz2 = Object.assign({}, sz, { x1: sz.x1 - 170 }), P = plaetze(sz2, f.a);
  let h = '<image href="' + grundURL(sz.grund) + '" x="0" y="0" width="640" height="440"/>';
  d.forEach((x, i) => { const p = P[i]; h += tapDing(x, p, o.tap); });
  const s2 = Math.min(78, 300 / f.b), bx = 500, by = 70;
  h += '<rect x="' + (bx - 12) + '" y="' + (by - 14) + '" width="' + 140 + '" height="' + (f.b * (s2 + 4) + 24) + '" rx="16" fill="#fffdf6" fill-opacity=".8" stroke="#157a44" stroke-width="5" stroke-dasharray="12 9"/>';
  for (let i = 0; i < f.b; i++) h += tapDing({ key: sz.ding === "schneemann" ? "schneemann" : (sz.ding === "vogel" ? "vogelFlug" : sz.ding), k: "b" }, { x: bx + 18, y: by + i * (s2 + 4), s: s2 }, o.tap);
  h += '<path d="M482 ' + (by + 50) + 'h-62m22 -22l-22 22 22 22" fill="none" stroke="#157a44" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + h + '</g></svg>';
}
function tapDing(d, p, tap) {
  const img = '<image href="' + dingURL(d.key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"/>';
  if (!tap) return img;
  return '<g class="tp" data-k="' + (d.k || "a") + '">' + img + '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '" fill="transparent"/><circle class="mk" cx="' + (p.x + p.s - 10) + '" cy="' + (p.y + 12) + '" r="12" fill="#fff" fill-opacity=".85" stroke="#c9245a" stroke-width="4"/></g>';
}
/* einzelnes Ding als Bild (Wortkarten, Startseite) */
function dingIMG(key, cls) { return '<img class="' + (cls || "tb") + '" src="' + dingURL(key) + '" alt="">'; }
/* Ding in Anzahl n auf leerem Grund (Satz → Bild) */
function mengeSVG(key, n) {
  const sz = { reihen: [210, 430], s: 180, x0: 20, x1: 620, haengen: false }, P = plaetze(sz, n);
  let h = ""; P.forEach(p => { h += '<image href="' + dingURL(key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"/>'; });
  return '<svg class="vis menge" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + h + '</g></svg>';
}
