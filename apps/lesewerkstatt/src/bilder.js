/* ==========================================================================
   Lesewerkstatt: Bilder im Kreidestil (eigene Zeichnungen, rough.js).
   Nutzt FIG und Z() aus frei/kreide.js. Raster 400 × 400, x,y = Fußpunkt.
   ========================================================================== */
const FIG_LW = {
  /* ---------- Winter ---------- */
  schneemann(z, x, y, k) {
    z.circ(x, y - 70 * k, 140 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 70 * k, 130 * k], [C.schnee2], { gap: 9, fw: 1.6 });
    z.circ(x, y - 180 * k, 104 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 180 * k, 96 * k], [C.schnee2], { gap: 9, fw: 1.6 });
    z.circ(x, y - 268 * k, 80 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 });
    z.line(x - 50 * k, y - 190 * k, x - 120 * k, y - 240 * k, { strokeWidth: 6, stroke: "#6b4a2a" }); z.line(x + 50 * k, y - 190 * k, x + 120 * k, y - 240 * k, { strokeWidth: 6, stroke: "#6b4a2a" });
    [-160, -195, -225].forEach(d => z.circ(x, y + d * k, 11 * k, { fill: C.ink, fillStyle: "solid" }));
    z.circ(x - 16 * k, y - 280 * k, 10 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 16 * k, y - 280 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
    z.poly([[x - 4 * k, y - 266 * k], [x + 50 * k, y - 258 * k], [x - 4 * k, y - 252 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2 });
    z.rect(x - 34 * k, y - 360 * k, 68 * k, 50 * k, { fill: C.ink, fillStyle: "solid" }); z.rect(x - 54 * k, y - 314 * k, 108 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
  },
  muetze(z, x, y, k) {
    const f = "#d8432f";
    z.path("M" + (x - 110 * k) + " " + (y - 40 * k) + " Q" + (x - 110 * k) + " " + (y - 230 * k) + " " + x + " " + (y - 230 * k) + " Q" + (x + 110 * k) + " " + (y - 230 * k) + " " + (x + 110 * k) + " " + (y - 40 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 130 * k, 190 * k, 170 * k], [f, "#a8352e"]);
    z.rect(x - 124 * k, y - 60 * k, 248 * k, 56 * k, { fill: C.schnee, fillStyle: "solid" });
    for (let i = -5; i <= 5; i++) z.line(x + i * 21 * k, y - 56 * k, x + i * 21 * k, y - 8 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
    z.circ(x, y - 250 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" }); z.mal("circle", [x, y - 250 * k, 60 * k], [C.schnee2], { gap: 6 });
  },
  schal(z, x, y, k) {
    const f = "#3d6fb8", g = "#ffd257";
    z.path("M" + (x - 150 * k) + " " + (y - 260 * k) + " Q" + x + " " + (y - 330 * k) + " " + (x + 150 * k) + " " + (y - 260 * k) + " L" + (x + 130 * k) + " " + (y - 210 * k)
      + " Q" + x + " " + (y - 270 * k) + " " + (x - 130 * k) + " " + (y - 210 * k) + " Z", { fill: f, fillStyle: "solid" });   /* um den Hals */
    z.poly([[x + 40 * k, y - 240 * k], [x + 100 * k, y - 250 * k], [x + 110 * k, y - 50 * k], [x + 50 * k, y - 40 * k]], { fill: f, fillStyle: "solid" });   /* hängendes Ende */
    [-200, -150, -100].forEach(d => z.line(x + 44 * k, y + (d + 2) * k, x + 106 * k, y + (d - 6) * k, { strokeWidth: 12, stroke: g }));
    for (let i = 0; i < 5; i++) z.line(x + (54 + i * 12) * k, y - 42 * k, x + (52 + i * 12) * k, y - 6 * k, { strokeWidth: 4, stroke: f });   /* Fransen */
  },
  handschuh(z, x, y, k) {   /* Fäustling */
    const f = "#3f8a58";
    z.path("M" + (x - 70 * k) + " " + (y - 70 * k) + " L" + (x - 80 * k) + " " + (y - 230 * k) + " Q" + (x - 70 * k) + " " + (y - 330 * k) + " " + (x + 10 * k) + " " + (y - 330 * k)
      + " Q" + (x + 80 * k) + " " + (y - 330 * k) + " " + (x + 80 * k) + " " + (y - 230 * k) + " L" + (x + 74 * k) + " " + (y - 70 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 200 * k, 140 * k, 220 * k], [f, "#2f6b45"]);
    z.path("M" + (x - 76 * k) + " " + (y - 190 * k) + " Q" + (x - 150 * k) + " " + (y - 210 * k) + " " + (x - 140 * k) + " " + (y - 260 * k) + " Q" + (x - 120 * k) + " " + (y - 290 * k) + " " + (x - 80 * k) + " " + (y - 250 * k), { fill: f, fillStyle: "solid" });   /* Daumen */
    z.rect(x - 84 * k, y - 80 * k, 166 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" });
    for (let i = -3; i <= 3; i++) z.line(x + i * 22 * k, y - 76 * k, x + i * 22 * k, y - 14 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
  },
  stiefel(z, x, y, k) {
    const f = "#6b4a2a";
    z.path("M" + (x - 90 * k) + " " + (y - 300 * k) + " L" + (x + 10 * k) + " " + (y - 300 * k) + " L" + (x + 20 * k) + " " + (y - 110 * k) + " Q" + (x + 140 * k) + " " + (y - 100 * k) + " " + (x + 150 * k) + " " + (y - 40 * k)
      + " L" + (x + 150 * k) + " " + (y - 10 * k) + " L" + (x - 100 * k) + " " + (y - 10 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("polygon", [[[x - 84 * k, y - 290 * k], [x + 4 * k, y - 290 * k], [x + 14 * k, y - 100 * k], [x + 140 * k, y - 40 * k], [x - 94 * k, y - 20 * k]]], [f, "#4b2b14"]);
    z.rect(x - 104 * k, y - 26 * k, 260 * k, 24 * k, { fill: C.ink, fillStyle: "solid" });   /* Sohle */
    z.ell(x - 40 * k, y - 300 * k, 130 * k, 44 * k, { fill: "#f0e6cf", fillStyle: "solid" }); z.mal("ellipse", [x - 40 * k, y - 300 * k, 120 * k, 36 * k], ["#d9cba8"], { gap: 5 });   /* Fell */
  },
  schlitten(z, x, y, k) {
    const h = "#a5682f";
    z.path("M" + (x - 160 * k) + " " + (y - 20 * k) + " L" + (x + 120 * k) + " " + (y - 20 * k) + " Q" + (x + 180 * k) + " " + (y - 20 * k) + " " + (x + 170 * k) + " " + (y - 80 * k), { strokeWidth: 9, stroke: C.ink });   /* Kufe */
    [-120, -40, 40, 110].forEach(d => z.line(x + d * k, y - 20 * k, x + d * k, y - 90 * k, { strokeWidth: 9, stroke: h }));
    z.rect(x - 150 * k, y - 120 * k, 290 * k, 34 * k, { fill: h, fillStyle: "solid" }); z.mal("rectangle", [x - 146 * k, y - 116 * k, 282 * k, 26 * k], [h, C.holz]);
    z.path("M" + (x + 140 * k) + " " + (y - 100 * k) + " q60 -20 40 -80", { strokeWidth: 4, stroke: C.rot });   /* Seil */
  },
  /* ---------- Weihnachten ---------- */
  kerze(z, x, y, k) {
    glanz(z.ctx, x, y - 300 * k, 120 * k, "255,214,120", .5);
    z.ell(x, y - 20 * k, 220 * k, 40 * k, { fill: C.gelb, fillStyle: "solid" });
    z.rect(x - 44 * k, y - 250 * k, 88 * k, 230 * k, { fill: "#fbf3d9", fillStyle: "solid" }); z.mal("rectangle", [x - 40 * k, y - 246 * k, 80 * k, 222 * k], ["#e9dcb8"], { gap: 7 });
    z.line(x, y - 250 * k, x, y - 270 * k, { strokeWidth: 3 });
    z.path("M" + x + " " + (y - 340 * k) + " Q" + (x + 30 * k) + " " + (y - 290 * k) + " " + x + " " + (y - 266 * k) + " Q" + (x - 30 * k) + " " + (y - 290 * k) + " " + x + " " + (y - 340 * k) + " Z", { fill: C.orange, fillStyle: "solid", stroke: "#c4621a", strokeWidth: 2 });
    z.ell(x, y - 290 * k, 14 * k, 30 * k, { fill: "#ffe48a", fillStyle: "solid", stroke: "none" });
  },
  geschenk(z, x, y, k) {
    const f = "#3d6fb8", b = "#d8432f";
    z.rect(x - 130 * k, y - 200 * k, 260 * k, 190 * k, { fill: f, fillStyle: "solid" }); z.mal("rectangle", [x - 126 * k, y - 196 * k, 252 * k, 182 * k], [f, C.blauD]);
    z.rect(x - 140 * k, y - 236 * k, 280 * k, 44 * k, { fill: f, fillStyle: "solid" });
    z.rect(x - 18 * k, y - 236 * k, 36 * k, 226 * k, { fill: b, fillStyle: "solid" });
    z.ell(x - 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" }); z.ell(x + 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x, y - 252 * k, 30 * k, { fill: b, fillStyle: "solid" });
  },
  keks(z, x, y, k) {
    const f = "#d9a35a";
    z.circ(x, y - 150 * k, 280 * k, { fill: f, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 150 * k, 266 * k], [f, "#b9813e"], { gap: 7 });
    [[-60, -60], [40, -90], [70, 10], [-20, 40], [-80, 40], [10, -20], [80, -50]].forEach(([a, b]) => z.ell(x + a * k, y - 150 * k + b * k, 26 * k, 20 * k, { fill: "#4b2b14", fillStyle: "solid", strokeWidth: 1.6 }));
  },
  weihnachtsmann(z, x, y, k) {
    const r = "#d8432f";
    z.line(x - 26 * k, y - 60 * k, x - 30 * k, y, { strokeWidth: 16, stroke: C.ink }); z.line(x + 26 * k, y - 60 * k, x + 30 * k, y, { strokeWidth: 16, stroke: C.ink });
    z.poly([[x - 90 * k, y - 50 * k], [x + 90 * k, y - 50 * k], [x + 70 * k, y - 210 * k], [x - 70 * k, y - 210 * k]], { fill: r, fillStyle: "solid" });
    z.mal("polygon", [[[x - 84 * k, y - 54 * k], [x + 84 * k, y - 54 * k], [x + 66 * k, y - 206 * k], [x - 66 * k, y - 206 * k]]], [r, "#a8352e"]);
    z.rect(x - 86 * k, y - 120 * k, 172 * k, 24 * k, { fill: C.ink, fillStyle: "solid" }); z.rect(x - 16 * k, y - 124 * k, 32 * k, 32 * k, { fill: C.gelb, fillStyle: "solid", strokeWidth: 2 });
    z.rect(x - 92 * k, y - 60 * k, 184 * k, 18 * k, { fill: C.schnee, fillStyle: "solid" });
    gesicht(z, x, y - 260 * k, 84 * k);
    z.path("M" + (x - 46 * k) + " " + (y - 250 * k) + " Q" + (x - 50 * k) + " " + (y - 160 * k) + " " + x + " " + (y - 150 * k) + " Q" + (x + 50 * k) + " " + (y - 160 * k) + " " + (x + 46 * k) + " " + (y - 250 * k)
      + " Q" + x + " " + (y - 226 * k) + " " + (x - 46 * k) + " " + (y - 250 * k) + " Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 2.4 });   /* Bart */
    z.path("M" + (x - 50 * k) + " " + (y - 290 * k) + " Q" + (x + 10 * k) + " " + (y - 380 * k) + " " + (x + 90 * k) + " " + (y - 330 * k) + " L" + (x + 50 * k) + " " + (y - 290 * k) + " Z", { fill: r, fillStyle: "solid" });   /* Mütze */
    z.rect(x - 56 * k, y - 302 * k, 112 * k, 20 * k, { fill: C.schnee, fillStyle: "solid" }); z.circ(x + 92 * k, y - 330 * k, 30 * k, { fill: C.schnee, fillStyle: "solid" });
  },
  esel(z, x, y, k) {   /* grau, lange Ohren */
    const f = "#9a9aa4", d = "#6f6f7a";
    [-58, -36, 34, 56].forEach(e => z.line(x + e * k, y - 56 * k, x + e * k + r(-4, 4), y, { strokeWidth: 11, stroke: d }));
    z.ell(x, y - 84 * k, 166 * k, 82 * k, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [x, y - 84 * k, 156 * k, 72 * k], [f, d]);
    z.path("M" + (x - 80 * k) + " " + (y - 96 * k) + " q-20 30 -10 60", { strokeWidth: 5, stroke: d });
    z.poly([[x + 50 * k, y - 104 * k], [x + 84 * k, y - 170 * k], [x + 110 * k, y - 156 * k], [x + 84 * k, y - 92 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x + 116 * k, y - 160 * k, 70 * k, 42 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 140 * k, y - 152 * k, 28 * k, 26 * k, { fill: "#cfcfd6", fillStyle: "solid" });
    z.ell(x + 84 * k, y - 210 * k, 18 * k, 80 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 104 * k, y - 206 * k, 18 * k, 80 * k, { fill: f, fillStyle: "solid" });
    z.circ(x + 112 * k, y - 168 * k, 7 * k, { fill: C.ink, fillStyle: "solid" });
  },
  maus(z, x, y, k) {   /* Seitenansicht: große runde Ohren, spitze Nase, Schnurrhaare, langer Schwanz */
    const f = "#9aa1ad", d = "#7b8290";
    z.path("M" + (x - 80 * k) + " " + (y - 40 * k) + " q-60 10 -80 -30 q-14 -30 10 -50", { strokeWidth: 6, stroke: "#e8a0a8" });   /* Schwanz */
    [-40, -10, 30, 56].forEach(e => z.line(x + e * k, y - 20 * k, x + e * k + 4, y, { strokeWidth: 6, stroke: "#e8a0a8" }));
    z.path("M" + (x - 90 * k) + " " + (y - 30 * k) + " Q" + (x - 80 * k) + " " + (y - 130 * k) + " " + (x + 20 * k) + " " + (y - 120 * k)
      + " Q" + (x + 110 * k) + " " + (y - 110 * k) + " " + (x + 140 * k) + " " + (y - 50 * k) + " Q" + (x + 60 * k) + " " + (y - 14 * k) + " " + (x - 90 * k) + " " + (y - 30 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x - 4 * k, y - 66 * k, 170 * k, 70 * k], [f, d]);
    z.circ(x + 46 * k, y - 132 * k, 74 * k, { fill: f, fillStyle: "solid" }); z.circ(x + 46 * k, y - 132 * k, 44 * k, { fill: "#f4b6c0", fillStyle: "solid", stroke: "none" });   /* Ohr */
    z.circ(x + 140 * k, y - 52 * k, 16 * k, { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });   /* Nase */
    z.circ(x + 92 * k, y - 82 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
    [[-10, -8], [0, 0], [10, 8]].forEach(([a, b]) => { z.line(x + 128 * k, y - 50 * k + a * k, x + 190 * k, y - 62 * k + b * 2 * k, { strokeWidth: 2 }); });
  },
  hund(z, x, y, k) {   /* hellbraun, Schlappohr, lange Schnauze, Zunge, Halsband, Schwanz hoch */
    const f = "#c98a4b", d = "#9a6230";
    z.path("M" + (x - 80 * k) + " " + (y - 80 * k) + " q-30 -40 -10 -90", { strokeWidth: 12, stroke: d });   /* Schwanz */
    [-60, -34, 30, 56].forEach(e => z.line(x + e * k, y - 50 * k, x + e * k, y, { strokeWidth: 14, stroke: d }));
    z.ell(x, y - 80 * k, 180 * k, 84 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 80 * k, 170 * k, 74 * k], [f, d]);
    z.ell(x + 96 * k, y - 140 * k, 92 * k, 84 * k, { fill: f, fillStyle: "solid" });   /* Kopf */
    z.ell(x + 150 * k, y - 124 * k, 74 * k, 44 * k, { fill: "#e0b483", fillStyle: "solid" });   /* Schnauze */
    z.circ(x + 184 * k, y - 132 * k, 20 * k, { fill: C.ink, fillStyle: "solid" });   /* Nase */
    z.path("M" + (x + 150 * k) + " " + (y - 104 * k) + " q8 30 22 0", { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2.4 });   /* Zunge */
    z.ell(x + 70 * k, y - 120 * k, 36 * k, 78 * k, { fill: "#6b3f1c", fillStyle: "solid" });   /* Schlappohr */
    z.circ(x + 108 * k, y - 156 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
    z.line(x + 56 * k, y - 96 * k, x + 104 * k, y - 92 * k, { strokeWidth: 9, stroke: "#d8432f" });   /* Halsband */
  },
  katze(z, x, y, k) {
    const f = "#e8913a", d = "#b9661f";
    z.path("M" + (x - 70 * k) + " " + (y - 40 * k) + " q-60 -10 -50 -90 q4 -24 18 -10", { strokeWidth: 12, stroke: d });   /* Schwanz */
    [-50, -26, 26, 50].forEach(e => z.line(x + e * k, y - 40 * k, x + e * k, y, { strokeWidth: 12, stroke: d }));
    z.ell(x, y - 62 * k, 160 * k, 80 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 62 * k, 150 * k, 70 * k], [f, d]);
    z.circ(x + 78 * k, y - 120 * k, 86 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 44 * k, y - 140 * k], [x + 50 * k, y - 196 * k], [x + 80 * k, y - 158 * k]], { fill: f, fillStyle: "solid" });
    z.poly([[x + 112 * k, y - 140 * k], [x + 108 * k, y - 196 * k], [x + 80 * k, y - 158 * k]], { fill: f, fillStyle: "solid" });
    z.circ(x + 62 * k, y - 126 * k, 12 * k, { fill: "#3d7a3a", fillStyle: "solid" }); z.circ(x + 96 * k, y - 126 * k, 12 * k, { fill: "#3d7a3a", fillStyle: "solid" });
    z.poly([[x + 72 * k, y - 110 * k], [x + 86 * k, y - 110 * k], [x + 79 * k, y - 101 * k]], { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });
    [[-1, -6], [-1, 4], [1, -6], [1, 4]].forEach(([s, dy]) => z.line(x + 79 * k + s * 12 * k, y - 104 * k + dy * k, x + 79 * k + s * 64 * k, y - 112 * k + dy * 2 * k, { strokeWidth: 2.2 }));
  },
  schwein(z, x, y, k) {
    const f = "#f4a9b8", d = "#e0849a";
    [-56, -30, 28, 54].forEach(e => z.line(x + e * k, y - 40 * k, x + e * k, y, { strokeWidth: 14, stroke: d }));
    z.path("M" + (x - 92 * k) + " " + (y - 80 * k) + " q-26 -6 -18 -26 q14 -10 16 10", { strokeWidth: 5, stroke: d });   /* Ringelschwanz */
    z.ell(x, y - 74 * k, 190 * k, 100 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 74 * k, 180 * k, 90 * k], [f, d]);
    z.circ(x + 96 * k, y - 100 * k, 84 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 70 * k, y - 134 * k], [x + 66 * k, y - 170 * k], [x + 92 * k, y - 140 * k]], { fill: d, fillStyle: "solid" });
    z.poly([[x + 104 * k, y - 140 * k], [x + 124 * k, y - 170 * k], [x + 122 * k, y - 132 * k]], { fill: d, fillStyle: "solid" });
    z.ell(x + 130 * k, y - 94 * k, 40 * k, 30 * k, { fill: "#f7c3cd", fillStyle: "solid" });
    z.circ(x + 124 * k, y - 94 * k, 6 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 138 * k, y - 94 * k, 6 * k, { fill: C.ink, fillStyle: "solid" });
    z.circ(x + 96 * k, y - 116 * k, 9 * k, { fill: C.ink, fillStyle: "solid" });
  },
  ente(z, x, y, k) {
    const f = "#f6f1e6", g = "#3f8a58";
    z.path("M" + (x - 150 * k) + " " + (y - 6 * k) + " q40 -18 80 0 q40 18 80 0 q40 -18 80 0 q40 18 80 0", { strokeWidth: 6, stroke: C.blau });   /* Wasser */
    z.ell(x - 10 * k, y - 58 * k, 180 * k, 90 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x - 10 * k, y - 58 * k, 170 * k, 80 * k], ["#ddd6c6"], { gap: 7 });
    z.ell(x - 20 * k, y - 66 * k, 90 * k, 44 * k, { fill: "#cfc5b0", fillStyle: "solid" });   /* Flügel */
    z.circ(x + 64 * k, y - 120 * k, 74 * k, { fill: g, fillStyle: "solid" });
    z.poly([[x + 94 * k, y - 126 * k], [x + 142 * k, y - 116 * k], [x + 94 * k, y - 104 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 72 * k, y - 130 * k, 9 * k, { fill: C.ink, fillStyle: "solid" });
    z.line(x + 40 * k, y - 86 * k, x + 84 * k, y - 86 * k, { strokeWidth: 5, stroke: "#fff" });
  },
  fisch(z, x, y, k) {
    const f = "#f39a2b", d = "#d8432f";
    z.poly([[x - 90 * k, y - 90 * k], [x - 150 * k, y - 140 * k], [x - 140 * k, y - 40 * k]], { fill: d, fillStyle: "solid" });
    z.ell(x, y - 90 * k, 200 * k, 110 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 90 * k, 190 * k, 100 * k], [f, "#e07f1c"]);
    z.poly([[x - 20 * k, y - 140 * k], [x + 10 * k, y - 176 * k], [x + 30 * k, y - 140 * k]], { fill: d, fillStyle: "solid" });
    z.path("M" + (x + 40 * k) + " " + (y - 130 * k) + " q-20 40 0 80", { strokeWidth: 3 });
    z.circ(x + 66 * k, y - 104 * k, 22 * k, { fill: "#fff", fillStyle: "solid" }); z.circ(x + 70 * k, y - 104 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
    [[150, -170], [176, -210], [140, -230]].forEach(([dx, dy], i) => z.circ(x + dx * k, y + dy * k, (14 - i * 3) * k, { stroke: C.blau, strokeWidth: 2.6 }));
  },
  huhn(z, x, y, k) {   /* Huhn (Dez. 2026 neu): braun, rundlich, großer roter Kamm, Kehllappen, Schwanzfedern nach oben, Ei daneben */
    const f = "#b8692e", d = "#8a4a1c", r = "#d8432f";
    /* Füße mit drei Zehen */
    [-24, 22].forEach(dx => { z.line(x + dx * k, y - 40 * k, x + dx * k, y - 4 * k, { strokeWidth: 6, stroke: C.orange });
      [-16, 0, 16].forEach(t => z.line(x + dx * k, y - 4 * k, x + (dx + t) * k, y + 4 * k, { strokeWidth: 5, stroke: C.orange })); });
    /* Schwanzfedern hinten oben */
    [[-150, -230], [-170, -195], [-175, -160]].forEach(e => z.path("M" + (x - 70 * k) + " " + (y - 120 * k) + " Q" + (x + (e[0] + 20) * k) + " " + (y + (e[1] - 10) * k) + " " + (x + e[0] * k) + " " + (y + e[1] * k) + " Q" + (x - 110 * k) + " " + (y - 150 * k) + " " + (x - 60 * k) + " " + (y - 95 * k) + " Z", { fill: d, fillStyle: "solid", strokeWidth: 2.4 }));
    /* Körper: rundlich, vorne höher */
    z.path("M" + (x - 95 * k) + " " + (y - 120 * k) + " Q" + (x - 100 * k) + " " + (y - 30 * k) + " " + (x - 10 * k) + " " + (y - 32 * k) + " Q" + (x + 90 * k) + " " + (y - 34 * k) + " " + (x + 85 * k) + " " + (y - 130 * k)
      + " L" + (x + 70 * k) + " " + (y - 190 * k) + " Q" + (x + 20 * k) + " " + (y - 150 * k) + " " + (x - 95 * k) + " " + (y - 120 * k) + " Z", { fill: f, fillStyle: "solid", strokeWidth: 2.8 });
    z.mal("ellipse", [x - 5 * k, y - 95 * k, 160 * k, 100 * k], [f, d]);
    /* Flügel */
    z.path("M" + (x - 50 * k) + " " + (y - 110 * k) + " Q" + (x + 10 * k) + " " + (y - 130 * k) + " " + (x + 40 * k) + " " + (y - 95 * k) + " Q" + (x - 10 * k) + " " + (y - 50 * k) + " " + (x - 50 * k) + " " + (y - 110 * k) + " Z", { fill: d, fillStyle: "solid", strokeWidth: 2.4 });
    /* Kopf */
    z.circ(x + 78 * k, y - 205 * k, 64 * k, { fill: f, fillStyle: "solid", strokeWidth: 2.8 });
    /* Kamm: drei rote Zacken */
    [[56, -240, 26], [78, -250, 30], [100, -242, 26]].forEach(c => z.circ(x + c[0] * k, y + c[1] * k, c[2] * k, { fill: r, fillStyle: "solid", strokeWidth: 2.2 }));
    z.circ(x + 78 * k, y - 205 * k, 64 * k, { fill: f, fillStyle: "solid", strokeWidth: 2.8 });
    /* Schnabel und Kehllappen */
    z.poly([[x + 106 * k, y - 212 * k], [x + 136 * k, y - 202 * k], [x + 106 * k, y - 194 * k]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.ell(x + 104 * k, y - 180 * k, 18 * k, 30 * k, { fill: r, fillStyle: "solid", strokeWidth: 2 });
    z.circ(x + 88 * k, y - 214 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
    /* Ei daneben */
    z.ell(x + 150 * k, y - 22 * k, 46 * k, 58 * k, { fill: "#fbf4e6", fillStyle: "solid", strokeWidth: 2.6 });
  },
  vogel(z, x, y, k) {
    const f = "#3d6fb8", b = "#e2546b";
    z.line(x - 150 * k, y - 20 * k, x + 150 * k, y - 34 * k, { strokeWidth: 12, stroke: "#6b4a2a" });   /* Ast */
    z.line(x - 10 * k, y - 56 * k, x - 14 * k, y - 26 * k, { strokeWidth: 4, stroke: C.orange }); z.line(x + 14 * k, y - 56 * k, x + 12 * k, y - 28 * k, { strokeWidth: 4, stroke: C.orange });
    z.poly([[x - 60 * k, y - 100 * k], [x - 130 * k, y - 120 * k], [x - 120 * k, y - 80 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x, y - 100 * k, 130 * k, 96 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 100 * k, 120 * k, 86 * k], [f, C.blauD]);
    z.ell(x + 10 * k, y - 86 * k, 70 * k, 50 * k, { fill: b, fillStyle: "solid" });   /* Brust */
    z.circ(x + 50 * k, y - 160 * k, 76 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 82 * k, y - 166 * k], [x + 116 * k, y - 158 * k], [x + 82 * k, y - 148 * k]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 62 * k, y - 170 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
  },
  hase(z, x, y, k) {
    const f = "#b9a58c", d = "#8f7a60";
    z.ell(x - 40 * k, y - 34 * k, 90 * k, 50 * k, { fill: f, fillStyle: "solid" });   /* Hinterbein */
    z.ell(x, y - 70 * k, 150 * k, 110 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 70 * k, 140 * k, 100 * k], [f, d]);
    z.circ(x - 78 * k, y - 76 * k, 36 * k, { fill: "#fbf7ee", fillStyle: "solid" });   /* Puschelschwanz */
    z.ell(x + 46 * k, y - 236 * k, 34 * k, 120 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 46 * k, y - 236 * k, 14 * k, 90 * k, { fill: "#f1b1a2", fillStyle: "solid", stroke: "none" });
    z.ell(x + 84 * k, y - 230 * k, 34 * k, 120 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 84 * k, y - 230 * k, 14 * k, 90 * k, { fill: "#f1b1a2", fillStyle: "solid", stroke: "none" });
    z.circ(x + 66 * k, y - 140 * k, 90 * k, { fill: f, fillStyle: "solid" });
    z.circ(x + 84 * k, y - 150 * k, 11 * k, { fill: C.ink, fillStyle: "solid" });
    z.circ(x + 108 * k, y - 128 * k, 12 * k, { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });
    z.ell(x + 30 * k, y - 8 * k, 50 * k, 18 * k, { fill: f, fillStyle: "solid" });
  }
};

function flocke(z, x, y, k, c) { const s = 26 * k; [[0, -s, 0, s], [-s * .87, -s / 2, s * .87, s / 2], [-s * .87, s / 2, s * .87, -s / 2]].forEach(l => z.line(x + l[0], y + l[1], x + l[2], y + l[3], { strokeWidth: 6, stroke: c || "#4f8fd0" })); }

/* Zeichnung je Wort (Schlüssel = id in woerter.csv; Raster 400 × 400) */
const BILDER = {
  schnee: z => { flocke(z, 110, 110, 1.6); flocke(z, 290, 90, 1.1); flocke(z, 250, 220, 1.9); flocke(z, 90, 250, 1.2); flocke(z, 190, 170, .9); z.path("M20 380 Q120 300 220 340 Q300 300 380 380 Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); },
  schneemann: z => FIG_LW.schneemann(z, 200, 392, 1.02),
  muetze: z => FIG_LW.muetze(z, 200, 340, 1.05),
  schal: z => FIG_LW.schal(z, 190, 360, 1.05),
  handschuh: z => FIG_LW.handschuh(z, 220, 375, 1.05),
  stiefel: z => FIG_LW.stiefel(z, 170, 370, 1.05),
  schlitten: z => FIG_LW.schlitten(z, 190, 300, 1.05),
  tanne: z => FIG.tanne(z, 200, 390, 1.65),
  stern: z => FIG.stern(z, 200, 200, 2.3, true),
  kerze: z => FIG_LW.kerze(z, 200, 380, 1),
  geschenk: z => FIG_LW.geschenk(z, 200, 360, 1.1),
  keks: z => FIG_LW.keks(z, 200, 350, 1.1),
  weihnachtsmann: z => FIG_LW.weihnachtsmann(z, 200, 395, 1),
  krippe: z => FIG.krippe(z, 200, 360, 1.6),
  stall: z => FIG.stall(z, 200, 372, .6, { offen: true }),
  baby: z => FIG.baby(z, 200, 220, 2.4),
  esel: z => FIG_LW.esel(z, 140, 350, 1.25),
  hirte: z => FIG.hirte(z, 175, 392, 1.65),
  hund: z => FIG_LW.hund(z, 150, 345, 1.05),
  katze: z => FIG_LW.katze(z, 150, 340, 1.15),
  maus: z => FIG_LW.maus(z, 175, 320, 1.1),
  kuh: z => FIG.kuh(z, 150, 350, 1.25),
  pferd: z => FIG.pferd(z, 150, 375, 1.2),
  schaf: z => FIG.schaf(z, 175, 330, 2.6),
  huhn: z => FIG_LW.huhn(z, 200, 372, 1.05),
  schwein: z => FIG_LW.schwein(z, 140, 330, 1.15),
  ente: z => FIG_LW.ente(z, 170, 330, 1.2),
  fisch: z => FIG_LW.fisch(z, 180, 310, 1.1),
  vogel: z => FIG_LW.vogel(z, 190, 340, 1.25),
  hase: z => FIG_LW.hase(z, 150, 365, 1.15)
};
const BILD = {};
function bildURL(key) {
  if (BILD[key]) return BILD[key];
  const c = document.createElement("canvas"); c.width = c.height = 300; const ctx = c.getContext("2d");
  ctx.setTransform(.75, 0, 0, .75, 0, 0); ctx.lineCap = "round"; ctx.lineJoin = "round";
  SEED = 300 + key.length * 13 + key.charCodeAt(0); BILDER[key](Z(ctx)); korn(ctx, .16);
  return (BILD[key] = c.toDataURL("image/png"));
}

/* ==========================================================================
   Pakete Familie, Körper, Kleidung (Nov. 2026)
   ========================================================================== */
const P = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + " Z";
const HAAR = { braun: "#6b4226", blond: "#e3b74a", schwarz: "#2b2420", grau: "#c9ccd3", rot: "#c2552c" };
/* Mensch als Kinderzeichnung. x,y = Fußpunkt, k = Maßstab.
   o: kind, top, unten (Hose), rock (Farbe), kleid (Farbe), haar (kurz|lang|zoepfe|dutt|glatze), haarF, bart, brille, stock, arme (unten|winken|zeigen|hochR) */
function mensch(z, x, y, k, o) {
  o = o || {};
  const h = o.kind ? .66 : 1, bl = 112 * h * k, ru = 104 * h * k, d = (o.kind ? 60 : 56) * k, sb = (o.kind ? 26 : 34) * k;
  const hy = y - bl, sy = hy - ru, cy = sy - d / 2 + 4 * k, hf = o.haarF || HAAR.braun;
  const top = o.top || C.blau, unten = o.unten || "#4b5a7a";
  /* Haare hinter dem Kopf */
  /* Beine */
  const bein = (dx, f) => z.line(x + dx * k, hy, x + dx * 1.15 * k, y - 6 * k, { strokeWidth: 15 * h * k, stroke: f });
  if (o.kleid || o.rock) { bein(-12, C.haut); bein(12, C.haut); } else { bein(-14, unten); bein(14, unten); }
  z.ell(x - 18 * k, y - 2 * k, 30 * h * k, 14 * h * k, { fill: C.ink, fillStyle: "solid" }); z.ell(x + 18 * k, y - 2 * k, 30 * h * k, 14 * h * k, { fill: C.ink, fillStyle: "solid" });
  /* Arme (hinter dem Körper) */
  const arm = (sx, ex, ey) => { z.line(sx, sy + 10 * k, ex, ey, { strokeWidth: 12 * h * k, stroke: top }); z.circ(ex, ey, 15 * h * k, { fill: C.haut, fillStyle: "solid", strokeWidth: 2 }); };
  const L = x - sb, R = x + sb, a = o.arme || "unten", H = {};
  H.l = [L - 16 * k, hy + 6 * k]; H.r = [R + 16 * k, hy + 6 * k];
  if (a === "winken") H.r = [R + 34 * k, sy - 46 * k];
  if (a === "zeigen") H.r = [R + 70 * k, sy - 6 * k];
  if (a === "hochR") H.r = [R + 22 * k, sy - 60 * k];
  arm(L + 4 * k, H.l[0], H.l[1]); arm(R - 4 * k, H.r[0], H.r[1]);
  /* Körper */
  if (o.kleid) {
    z.poly([[L, sy], [R, sy], [R + 26 * k, hy + 46 * h * k], [L - 26 * k, hy + 46 * h * k]], { fill: o.kleid, fillStyle: "solid" });
    z.mal("polygon", [[[L + 3, sy + 3], [R - 3, sy + 3], [R + 22 * k, hy + 42 * h * k], [L - 22 * k, hy + 42 * h * k]]], [o.kleid, "rgba(0,0,0,.18)"]);
  } else {
    if (o.rock) z.poly([[L + 2 * k, hy - 6 * k], [R - 2 * k, hy - 6 * k], [R + 22 * k, hy + 44 * h * k], [L - 22 * k, hy + 44 * h * k]], { fill: o.rock, fillStyle: "solid" });
    z.poly([[L, sy], [R, sy], [R + 4 * k, hy], [L - 4 * k, hy]], { fill: top, fillStyle: "solid" });
    z.mal("polygon", [[[L + 3, sy + 3], [R - 3, sy + 3], [R, hy - 3], [L, hy - 3]]], [top, "rgba(0,0,0,.15)"]);
  }
  /* Kopf */
  if (o.haar === "lang") z.path("M" + (x - d * .55) + " " + (cy - d * .1) + " Q" + (x - d * .7) + " " + (cy + d * .9) + " " + (x - d * .45) + " " + (cy + d * 1.05) + " L" + (x + d * .45) + " " + (cy + d * 1.05)
    + " Q" + (x + d * .7) + " " + (cy + d * .9) + " " + (x + d * .55) + " " + (cy - d * .1) + " Z", { fill: hf, fillStyle: "solid" });
  if (o.krawatte) z.poly([[x - 7 * k, sy + 4 * k], [x + 7 * k, sy + 4 * k], [x + 10 * k, sy + 60 * k], [x, sy + 74 * k], [x - 10 * k, sy + 60 * k]], { fill: o.krawatte, fillStyle: "solid", strokeWidth: 2 });
  if (o.tasche) { z.path("M" + (H.r[0] - 4 * k) + " " + (H.r[1] + 4 * k) + " q12 -22 24 0", { strokeWidth: 3 }); z.rect(H.r[0] - 14 * k, H.r[1] + 4 * k, 40 * k, 34 * k, { fill: o.tasche, fillStyle: "solid", strokeWidth: 2.4 }); }
  if (o.haar === "dutt") z.circ(x, cy - d * .62, d * .5, { fill: hf, fillStyle: "solid" });
  gesicht(z, x, cy, d);
  const kappe = () => z.path("M" + (x - d * .52) + " " + (cy - 2 * k) + " Q" + (x - d * .55) + " " + (cy - d * .78) + " " + x + " " + (cy - d * .7) + " Q" + (x + d * .55) + " " + (cy - d * .78) + " " + (x + d * .52) + " " + (cy - 2 * k)
    + " Q" + (x + d * .3) + " " + (cy - d * .42) + " " + x + " " + (cy - d * .36) + " Q" + (x - d * .3) + " " + (cy - d * .42) + " " + (x - d * .52) + " " + (cy - 2 * k) + " Z", { fill: hf, fillStyle: "solid", strokeWidth: 2.4 });
  if (o.haar === "glatze") { z.ell(x - d * .5, cy - d * .12, d * .22, d * .4, { fill: hf, fillStyle: "solid" }); z.ell(x + d * .5, cy - d * .12, d * .22, d * .4, { fill: hf, fillStyle: "solid" }); }
  else if (o.haar !== "keine") kappe();
  if (o.haar === "zoepfe") [-1, 1].forEach(s => { z.ell(x + s * d * .66, cy + d * .05, d * .3, d * .55, { fill: hf, fillStyle: "solid" }); z.circ(x + s * d * .58, cy - d * .2, d * .14, { fill: C.rot, fillStyle: "solid", strokeWidth: 1.6 }); });
  if (o.bart) z.path("M" + (x - d * .34) + " " + (cy + d * .12) + " Q" + x + " " + (cy + d * .75) + " " + (x + d * .34) + " " + (cy + d * .12) + " Q" + x + " " + (cy + d * .34) + " " + (x - d * .34) + " " + (cy + d * .12) + " Z", { fill: o.bart, fillStyle: "solid", strokeWidth: 2 });
  if (o.brille) { z.circ(x - d * .17, cy - 3 * k, d * .3, { strokeWidth: 2.4 }); z.circ(x + d * .17, cy - 3 * k, d * .3, { strokeWidth: 2.4 }); }
  if (o.stock) z.line(H.r[0] + 2 * k, H.r[1], H.r[0] + 10 * k, y, { strokeWidth: 6 * k, stroke: C.holz });
  return H;
}
const glow = (z, x, y, r) => glanz(z.ctx, x, y, r, "255,222,90", .85);

/* ---------- Körperteile ---------- */
const HAUT = C.haut, HAUT2 = "#e9a983";
function handOffen(z, x, y, k, o) {   /* x,y = Handgelenk unten Mitte; o.nur = "daumen" | "zeige" (Faust mit einem Finger) */
  o = o || {};
  const f = { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 };
  if (o.arm) z.rect(x - 34 * k, y, 68 * k, o.arm * k, f);
  if (o.nur) {
    z.ell(x, y - 70 * k, 130 * k, 120 * k, f); z.mal("ellipse", [x, y - 70 * k, 120 * k, 110 * k], [HAUT2], { gap: 7, fw: 1.6 });
    [-36, -12, 12, 36].forEach(dx => z.path("M" + (x + dx * k - 10 * k) + " " + (y - 118 * k) + " q10 14 20 0", { strokeWidth: 2.4 }));
    if (o.nur === "daumen") { z.ell(x - 52 * k, y - 160 * k, 46 * k, 110 * k, f); z.ell(x - 52 * k, y - 196 * k, 26 * k, 22 * k, { fill: "#f7dcc4", fillStyle: "solid", strokeWidth: 1.6 }); }
    else { z.ell(x + 30 * k, y - 190 * k, 38 * k, 150 * k, f); z.ell(x + 30 * k, y - 250 * k, 22 * k, 20 * k, { fill: "#f7dcc4", fillStyle: "solid", strokeWidth: 1.6 }); }
    return;
  }
  z.ell(x, y - 70 * k, 140 * k, 130 * k, f);
  [[-50, -150, -18], [-18, -175, -6], [14, -178, 5], [46, -160, 16]].forEach(p => {
    z.ell(x + p[0] * k, y + (p[1] + 40) * k, 30 * k, 110 * k, Object.assign({}, f));
  });
  z.path("M" + (x - 62 * k) + " " + (y - 50 * k) + " L" + (x - 120 * k) + " " + (y - 110 * k) + " Q" + (x - 136 * k) + " " + (y - 134 * k) + " " + (x - 112 * k) + " " + (y - 142 * k) + " L" + (x - 50 * k) + " " + (y - 96 * k) + " Z", f);   /* Daumen */
  z.mal("ellipse", [x, y - 70 * k, 128 * k, 118 * k], [HAUT2], { gap: 7, fw: 1.6 });
}
function fussSeite(z, x, y, k) {   /* x,y = Ferse unten */
  z.path("M" + x + " " + y + " L" + (x + 190 * k) + " " + y + " Q" + (x + 220 * k) + " " + (y - 4 * k) + " " + (x + 206 * k) + " " + (y - 36 * k) + " Q" + (x + 150 * k) + " " + (y - 60 * k) + " " + (x + 70 * k) + " " + (y - 80 * k)
    + " L" + (x + 64 * k) + " " + (y - 190 * k) + " L" + (x - 6 * k) + " " + (y - 190 * k) + " L" + (x - 6 * k) + " " + (y - 40 * k) + " Q" + (x - 12 * k) + " " + (y - 4 * k) + " " + x + " " + y + " Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 });
  z.mal("polygon", [[[x + 4, y - 6], [x + 180 * k, y - 8], [x + 60 * k, y - 76 * k], [x + 2, y - 180 * k]]], [HAUT2], { gap: 7, fw: 1.6 });
}

/* ---------- Kleidungsstücke (x,y = Mitte unten) ---------- */
function hoseForm(z, x, y, k, f, f2) {
  const pts = [[x - 90 * k, y - 300 * k], [x + 90 * k, y - 300 * k], [x + 100 * k, y], [x + 18 * k, y], [x, y - 190 * k], [x - 18 * k, y], [x - 100 * k, y]];
  z.poly(pts, { fill: f, fillStyle: "solid" }); z.mal("polygon", [pts], [f, f2]);
}
function oberteil(z, x, y, k, f, f2, lang) {   /* T-Form mit langen Ärmeln; lang = Länge des Rumpfs */
  const L = lang || 230, pts = [[x - 80 * k, y - L * k], [x - 150 * k, y - (L - 150) * k], [x - 116 * k, y - (L - 175) * k], [x - 80 * k, y - (L - 90) * k], [x - 80 * k, y], [x + 80 * k, y],
  [x + 80 * k, y - (L - 90) * k], [x + 116 * k, y - (L - 175) * k], [x + 150 * k, y - (L - 150) * k], [x + 80 * k, y - L * k]];
  z.poly(pts, { fill: f, fillStyle: "solid" }); z.mal("polygon", [pts], [f, f2]);
}

Object.assign(BILDER, {
  /* ---------- Familie & Menschen ---------- */
  mama: z => { mensch(z, 160, 390, 1.25, { haar: "lang", haarF: HAAR.braun, kleid: "#c0477a", arme: "unten" }); mensch(z, 290, 385, 1.2, { kind: true, haar: "kurz", haarF: HAAR.blond, top: C.gelb, unten: "#3d6fb8" }); },
  papa: z => { mensch(z, 160, 390, 1.25, { haar: "kurz", haarF: HAAR.schwarz, top: "#2f6b45", unten: "#4b5a7a", bart: HAAR.schwarz }); mensch(z, 290, 385, 1.2, { kind: true, haar: "kurz", haarF: HAAR.blond, top: C.gelb, unten: "#3d6fb8" }); },
  oma: z => mensch(z, 190, 392, 1.28, { haar: "dutt", haarF: HAAR.grau, top: "#8a6aa8", rock: "#5a4a7a", brille: true, stock: true }),
  opa: z => mensch(z, 190, 392, 1.3, { haar: "glatze", haarF: HAAR.grau, top: "#a5682f", unten: "#6f7686", brille: true, bart: HAAR.grau, stock: true }),
  familie: z => {
    mensch(z, 85, 390, 1.15, { haar: "kurz", haarF: HAAR.schwarz, top: "#2f6b45", bart: HAAR.schwarz });
    mensch(z, 305, 390, 1.15, { haar: "lang", haarF: HAAR.braun, kleid: "#c0477a" });
    mensch(z, 165, 390, .95, { kind: true, haar: "zoepfe", haarF: HAAR.rot, kleid: C.gelb });
    mensch(z, 230, 390, .95, { kind: true, haar: "kurz", haarF: HAAR.blond, top: C.blau });
  },
  kind: z => { mensch(z, 210, 390, 1.65, { kind: true, haar: "kurz", haarF: HAAR.blond, top: C.gelb, unten: "#3d6fb8", arme: "winken" }); z.circ(110, 340, 70, { fill: C.rot, fillStyle: "solid" }); z.path("M80 320 q30 20 60 0", { strokeWidth: 3, stroke: "#fff" }); },
  junge: z => mensch(z, 200, 390, 1.7, { kind: true, haar: "kurz", haarF: HAAR.braun, top: "#3d6fb8", unten: "#4b5a7a", arme: "winken" }),
  maedchen: z => mensch(z, 200, 390, 1.7, { kind: true, haar: "zoepfe", haarF: HAAR.blond, kleid: "#d8432f", arme: "winken" }),
  frau: z => mensch(z, 200, 392, 1.3, { haar: "lang", haarF: HAAR.blond, kleid: "#3f8a58", tasche: C.rot }),
  mann: z => mensch(z, 200, 392, 1.3, { haar: "kurz", haarF: HAAR.braun, top: "#f6f1e6", unten: "#4b5a7a", krawatte: C.rot }),
  bruder: z => { mensch(z, 140, 385, 1.8, { kind: true, haar: "kurz", haarF: HAAR.braun, top: "#3d6fb8", unten: "#4b5a7a" }); mensch(z, 280, 385, 1.4, { kind: true, haar: "kurz", haarF: HAAR.braun, top: "#3d6fb8", unten: "#4b5a7a" }); },
  schwester: z => { mensch(z, 140, 385, 1.8, { kind: true, haar: "zoepfe", haarF: HAAR.rot, kleid: "#c0477a" }); mensch(z, 280, 385, 1.4, { kind: true, haar: "zoepfe", haarF: HAAR.rot, kleid: "#c0477a" }); },
  freund: z => {
    mensch(z, 135, 390, 1.65, { kind: true, haar: "kurz", haarF: HAAR.schwarz, top: C.gelb, unten: "#4b5a7a" }); mensch(z, 265, 390, 1.65, { kind: true, haar: "kurz", haarF: HAAR.blond, top: "#3f8a58", unten: "#4b5a7a" });
    z.line(170, 240, 232, 240, { strokeWidth: 12, stroke: C.gelb });
    const hx = 200, hy = 70; z.path("M" + hx + " " + (hy + 40) + " C" + (hx - 60) + " " + hy + " " + (hx - 30) + " " + (hy - 30) + " " + hx + " " + (hy - 5) + " C" + (hx + 30) + " " + (hy - 30) + " " + (hx + 60) + " " + hy + " " + hx + " " + (hy + 40) + " Z", { fill: C.rot, fillStyle: "solid" });
  },
  lehrer: z => {
    z.rect(170, 60, 210, 150, { fill: "#2f4a3a", fillStyle: "solid", strokeWidth: 6, stroke: C.holz });
    z.path("M200 160 l15 -50 l15 50 M206 140 h18", { stroke: "#fff", strokeWidth: 4 }); z.path("M250 110 v50 q30 0 30 -14 q0 -12 -24 -12 q22 -2 22 -12 q0 -12 -28 -12", { stroke: "#fff", strokeWidth: 4 }); z.path("M350 118 q-30 -16 -36 14 q4 30 36 16", { stroke: "#fff", strokeWidth: 4 });
    mensch(z, 100, 392, 1.28, { haar: "kurz", haarF: HAAR.braun, top: "#8a5530", unten: "#4b5a7a", brille: true, arme: "zeigen" });
  },
  nachbar: z => {
    z.poly([[230, 330], [230, 200], [305, 140], [380, 200], [380, 330]], { fill: "#e8c27a", fillStyle: "solid" }); z.poly([[220, 205], [305, 130], [390, 205]], { fill: C.dach, fillStyle: "solid" });
    z.rect(290, 260, 34, 70, { fill: C.holz, fillStyle: "solid" }); z.rect(250, 220, 30, 28, { fill: "#bfe0f5", fillStyle: "solid" });
    mensch(z, 120, 392, 1.22, { haar: "kurz", haarF: HAAR.rot, top: "#3d6fb8", unten: "#4b5a7a", bart: HAAR.rot, arme: "winken" });
    for (let i = 0; i < 9; i++) z.rect(12 + i * 42, 300, 26, 92, { fill: "#f0e6cf", fillStyle: "solid", strokeWidth: 2.4 });
    z.line(8, 330, 392, 330, { strokeWidth: 8, stroke: "#d9cba8" });
  },
  /* ---------- Körper ---------- */
  arm: z => {   /* angewinkelter Arm, Muskel */
    z.path("M40 300 L190 300 Q250 300 260 250 L290 120 L340 128 L320 260 Q300 360 190 360 L40 360 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 });
    z.ell(170, 296, 130, 70, { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 }); z.mal("ellipse", [170, 300, 120, 60], [HAUT2], { gap: 7, fw: 1.6 });
    z.circ(312, 96, 76, { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 }); z.path("M290 82 q20 -10 40 0 M292 104 q20 -10 40 0", { strokeWidth: 2.4 });
    z.rect(20, 296, 40, 68, { fill: C.blau, fillStyle: "solid" });
  },
  auge: z => {
    z.path("M40 200 Q200 60 360 200 Q200 340 40 200 Z", { fill: "#fffdf6", fillStyle: "solid", strokeWidth: 4 });
    z.circ(200, 200, 130, { fill: "#4f8fd0", fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [200, 200, 120], ["#3d6fb8"], { gap: 6 });
    z.circ(200, 200, 56, { fill: C.ink, fillStyle: "solid" }); z.circ(220, 180, 20, { fill: "#fff", fillStyle: "solid", stroke: "none" });
    [[90, 140, 70, 90], [140, 112, 128, 76], [200, 100, 200, 60], [260, 112, 272, 76], [310, 140, 330, 90]].forEach(l => z.line(l[0], l[1], l[2], l[3], { strokeWidth: 5 }));
  },
  bauch: z => {
    z.path("M110 40 L290 40 Q350 200 300 380 L100 380 Q50 200 110 40 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 });
    glow(z, 200, 250, 150); z.ell(200, 250, 230, 210, { fill: HAUT, fillStyle: "solid", strokeWidth: 2.4 }); z.mal("ellipse", [200, 250, 220, 200], [HAUT2], { gap: 7, fw: 1.6 });
    z.path("M190 250 q10 14 20 0 q-10 -12 -20 0", { strokeWidth: 3 });
    z.rect(80, 20, 240, 60, { fill: C.rot, fillStyle: "solid" });
  },
  bein: z => {
    z.path("M150 30 L250 30 L240 200 L236 330 L310 350 Q330 380 300 388 L150 388 L160 330 L150 200 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 });
    z.mal("polygon", [[[156, 40], [244, 40], [232, 330], [168, 330]]], [HAUT2], { gap: 7, fw: 1.6 });
    z.rect(140, 20, 120, 70, { fill: C.blau, fillStyle: "solid" });
  },
  daumen: z => {   /* Daumen hoch */
    const f = { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 };
    z.rect(330, 200, 70, 120, { fill: C.blau, fillStyle: "solid" });
    glow(z, 150, 110, 100);
    z.ell(150, 120, 70, 170, f); z.ell(150, 62, 44, 36, { fill: "#f7dcc4", fillStyle: "solid", strokeWidth: 1.6 });
    z.path("M110 200 Q100 330 200 340 L340 330 L340 190 L180 180 Q130 180 110 200 Z", f);
    [215, 250, 285, 318].forEach((py, i) => z.ell(190 - i * 4, py - 6, 120, 40, f));
    z.mal("ellipse", [230, 260, 200, 140], [HAUT2], { gap: 7, fw: 1.6 });
  },
  finger: z => {   /* Zeigefinger zeigt nach oben */
    const f = { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 };
    z.rect(150, 340, 120, 60, { fill: C.blau, fillStyle: "solid" });
    glow(z, 170, 90, 100);
    z.ell(170, 130, 52, 200, f); z.ell(170, 48, 32, 30, { fill: "#f7dcc4", fillStyle: "solid", strokeWidth: 1.6 });
    z.path("M130 210 Q120 340 210 350 Q290 350 290 260 Q290 200 240 196 L150 200 Z", f);
    [[230, 220], [250, 255], [258, 292]].forEach(p => z.ell(p[0], p[1], 80, 36, f));
    z.ell(120, 260, 50, 100, f);   /* Daumen */
    z.mal("ellipse", [210, 280, 140, 120], [HAUT2], { gap: 7, fw: 1.6 });
  },
  fuss: z => { fussSeite(z, 90, 340, 1.25); z.rect(76, 80, 96, 40, { fill: C.blau, fillStyle: "solid" }); },
  hals: z => {
    z.path("M40 390 Q60 290 160 280 L240 280 Q340 290 360 390 Z", { fill: "#3f8a58", fillStyle: "solid" });
    glow(z, 200, 255, 80); z.rect(160, 200, 80, 96, { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 }); z.mal("rectangle", [164, 204, 72, 88], [HAUT2], { gap: 6, fw: 1.4 });
    gesicht(z, 200, 130, 170); z.path("M110 110 Q110 20 200 30 Q290 20 290 110 Q250 60 200 70 Q150 60 110 110 Z", { fill: HAAR.braun, fillStyle: "solid", strokeWidth: 2.4 });
  },
  hand: z => handOffen(z, 205, 380, 1.3, { arm: 30 }),
  kopf: z => {
    z.ell(200, 210, 270, 300, { fill: HAUT, fillStyle: "solid", strokeWidth: 3 }); z.mal("ellipse", [200, 210, 256, 286], [HAUT2], { gap: 8, fw: 1.6 });
    z.ell(62, 220, 40, 70, { fill: HAUT, fillStyle: "solid" }); z.ell(338, 220, 40, 70, { fill: HAUT, fillStyle: "solid" });
    z.path("M70 170 Q60 40 200 50 Q340 40 330 170 Q290 100 200 110 Q110 100 70 170 Z", { fill: HAAR.schwarz, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(150, 200, 22, { fill: C.ink, fillStyle: "solid" }); z.circ(250, 200, 22, { fill: C.ink, fillStyle: "solid" }); z.path("M195 220 q-8 40 10 44", { strokeWidth: 3 }); z.path("M150 300 q50 30 100 0", { strokeWidth: 4 });
  },
  mund: z => {
    z.path("M40 200 Q120 110 200 150 Q280 110 360 200 Q200 330 40 200 Z", { fill: "#d8432f", fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("ellipse", [200, 205, 280, 120], ["#a8352e"], { gap: 7 }); z.path("M50 200 Q200 230 350 200", { strokeWidth: 4 });
  },
  nase: z => {
    z.path("M200 40 Q180 200 110 290 Q100 340 160 340 Q190 360 220 340 Q280 350 290 300 Q250 220 230 40 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 3.2 });
    z.mal("polygon", [[[205, 60], [125, 300], [275, 300]]], [HAUT2], { gap: 7, fw: 1.6 });
    z.ell(165, 318, 40, 22, { fill: "#8a5530", fillStyle: "solid", stroke: "none" }); z.ell(245, 318, 40, 22, { fill: "#8a5530", fillStyle: "solid", stroke: "none" });
  },
  ohr: z => {
    z.path("M170 50 Q330 30 320 190 Q310 270 240 300 Q220 380 170 360 Q140 340 160 300 Q90 200 170 50 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 3.2 });
    z.mal("ellipse", [220, 190, 200, 260], [HAUT2], { gap: 7, fw: 1.6 });
    z.path("M190 100 Q280 90 270 190 Q260 240 220 250", { strokeWidth: 5, stroke: "#c8865f" }); z.path("M210 160 Q240 150 236 190", { strokeWidth: 5, stroke: "#c8865f" });
  },
  zunge: z => {
    gesicht(z, 200, 180, 300); z.ell(200, 252, 120, 50, { fill: C.ink, fillStyle: "solid" });
    z.path("M155 250 L245 250 L240 330 Q200 380 160 330 Z", { fill: "#f07a8a", fillStyle: "solid", strokeWidth: 3 }); z.line(200, 262, 200, 330, { strokeWidth: 3, stroke: "#c0477a" });
    z.path("M60 110 Q60 10 200 20 Q340 10 340 110 Q290 60 200 70 Q110 60 60 110 Z", { fill: HAAR.blond, fillStyle: "solid", strokeWidth: 2.4 });
  },
  herz: z => {
    z.path("M200 360 C40 250 30 150 90 100 C140 60 190 90 200 140 C210 90 260 60 310 100 C370 150 360 250 200 360 Z", { fill: C.rot, fillStyle: "solid", strokeWidth: 4 });
    z.mal("ellipse", [200, 200, 260, 240], [C.rot, "#a8352e"]); z.path("M110 150 q10 -30 40 -34", { stroke: "#fff", strokeWidth: 6 });
  },
  knie: z => {   /* angewinkeltes Bein von der Seite, Knie leuchtet */
    const f = { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 };
    z.path("M20 130 L250 120 Q300 130 300 180 L290 330 L360 350 Q380 380 350 388 L220 388 L230 200 L20 210 Z", f);
    z.mal("polygon", [[[30, 140], [280, 140], [270, 370], [240, 370], [240, 196], [30, 200]]], [HAUT2], { gap: 7, fw: 1.6 });
    z.rect(10, 110, 120, 110, { fill: C.blau, fillStyle: "solid" });
    glow(z, 272, 158, 90); z.circ(272, 162, 70, { fill: HAUT, fillStyle: "solid", strokeWidth: 2.6 }); z.path("M255 165 q17 -14 34 0", { strokeWidth: 3 });
  },
  zeh: z => {   /* Fuß von vorn, großer Zeh leuchtet */
    z.path("M90 380 Q60 250 90 170 L310 170 Q340 250 310 380 Z", { fill: HAUT, fillStyle: "solid", strokeWidth: 2.8 }); z.mal("polygon", [[[100, 370], [96, 180], [304, 180], [300, 370]]], [HAUT2], { gap: 7, fw: 1.6 });
    glow(z, 120, 130, 70);
    [[120, 130, 78, 96], [190, 118, 56, 76], [245, 122, 50, 66], [292, 132, 44, 58], [330, 148, 36, 48]].forEach(t => { z.ell(t[0], t[1], t[2], t[3], { fill: HAUT, fillStyle: "solid", strokeWidth: 2.6 }); z.ell(t[0], t[1] - t[3] * .2, t[2] * .5, t[3] * .3, { fill: "#f7dcc4", fillStyle: "solid", strokeWidth: 1.4 }); });
  },
  /* ---------- Kleidung ---------- */
  hose: z => { hoseForm(z, 200, 380, 1.05, "#8a5530", "#6b4226"); z.rect(105, 66, 190, 26, { fill: "#6b4226", fillStyle: "solid" }); },
  jeans: z => {
    hoseForm(z, 200, 380, 1.05, "#3d6fb8", "#24477e"); z.rect(105, 66, 190, 26, { fill: "#24477e", fillStyle: "solid" });
    z.path("M120 100 q30 40 60 0 M220 100 q30 40 60 0", { stroke: C.orange, strokeWidth: 3 }); z.path("M200 92 v90", { stroke: C.orange, strokeWidth: 3 });
    z.path("M110 330 h80 M210 330 h80", { stroke: C.orange, strokeWidth: 3 });
  },
  guertel: z => {
    z.path("M20 230 Q200 190 380 230 L380 270 Q200 230 20 270 Z", { fill: "#6b4226", fillStyle: "solid" }); z.mal("polygon", [[[24, 236], [376, 236], [376, 264], [24, 264]]], ["#6b4226", "#4b2b14"]);
    z.rect(160, 196, 80, 90, { strokeWidth: 9, stroke: C.gelb }); z.line(200, 210, 200, 270, { strokeWidth: 6, stroke: C.gelb });
    [80, 120, 280, 320].forEach(px => z.circ(px, 248, 10, { fill: C.ink, fillStyle: "solid" }));
  },
  jacke: z => {
    oberteil(z, 200, 340, 1.05, "#d8432f", "#a8352e", 240);
    z.line(200, 92, 200, 340, { strokeWidth: 6, stroke: "#ccd" }); for (let i = 0; i < 12; i++) z.line(192, 100 + i * 20, 208, 100 + i * 20, { strokeWidth: 3, stroke: C.ink });
    z.path("M150 88 Q200 130 250 88", { strokeWidth: 3 }); z.path("M140 300 h40 M220 300 h40", { strokeWidth: 3 });
  },
  mantel: z => {
    oberteil(z, 200, 392, .98, "#6b4226", "#4b2b14", 360);
    z.path("M150 50 L200 120 L250 50", { fill: "#8a5530", fillStyle: "solid" });
    [150, 210, 270, 330].forEach(py => z.circ(225, py, 18, { fill: C.gelb, fillStyle: "solid" }));
    z.line(200, 120, 210, 392, { strokeWidth: 3 });
  },
  hemd: z => {
    oberteil(z, 200, 350, 1.05, "#f6f1e6", "#d9e1ee", 250);
    z.poly([[160, 88], [200, 140], [180, 150], [150, 100]], { fill: "#fff", fillStyle: "solid" }); z.poly([[240, 88], [200, 140], [220, 150], [250, 100]], { fill: "#fff", fillStyle: "solid" });
    z.line(200, 140, 200, 350, { strokeWidth: 3 }); [180, 220, 260, 300].forEach(py => z.circ(212, py, 12, { fill: "#4f8fd0", fillStyle: "solid", strokeWidth: 1.6 }));
    for (let i = 0; i < 5; i++) z.line(130 + i * 36, 160, 130 + i * 36, 340, { strokeWidth: 3, stroke: "#9fb3d6" });
  },
  bluse: z => {
    oberteil(z, 200, 330, 1.0, "#f3b6c8", "#e48aa5", 220);
    [0, 1, 2, 3, 4].forEach(i => z.path("M" + (150 + i * 20) + " 120 q10 18 20 0", { strokeWidth: 3, stroke: "#c0477a" }));
    z.path("M150 118 Q200 160 250 118", { strokeWidth: 3 });
    [170, 210, 250, 290].forEach(py => z.circ(200, py, 10, { fill: "#fff", fillStyle: "solid", strokeWidth: 1.6 }));
    [[120, 220], [270, 260], [150, 290], [250, 190]].forEach(p => z.circ(p[0], p[1], 14, { fill: "#fff", fillStyle: "solid", stroke: "none" }));
  },
  kleid: z => {
    const pts = [[150, 40], [250, 40], [260, 150], [350, 380], [50, 380], [140, 150]];
    z.poly(pts, { fill: "#3f8a58", fillStyle: "solid" }); z.mal("polygon", [pts], ["#3f8a58", "#2f6b45"]);
    z.path("M150 40 Q200 90 250 40", { strokeWidth: 3 }); z.line(140, 150, 260, 150, { strokeWidth: 8, stroke: C.gelb });
    [[120, 300], [200, 250], [280, 320], [200, 340], [160, 210], [240, 200]].forEach(p => z.circ(p[0], p[1], 16, { fill: C.gelb, fillStyle: "solid", stroke: "none" }));
  },
  rock: z => {
    const pts = [[130, 110], [270, 110], [360, 330], [40, 330]];
    z.poly(pts, { fill: "#d8432f", fillStyle: "solid" }); z.mal("polygon", [pts], ["#d8432f", "#a8352e"]);
    z.rect(125, 90, 150, 30, { fill: "#a8352e", fillStyle: "solid" }); [100, 160, 240, 300].forEach(px => z.line(200 + (px - 200) * .35, 125, px, 325, { strokeWidth: 3, stroke: "#a8352e" }));
  },
  socke: z => {
    z.path("M150 40 L250 40 L250 250 Q260 330 200 350 L90 360 Q40 360 44 320 Q50 290 100 280 L150 260 Z", { fill: "#fffdf6", fillStyle: "solid" });
    [70, 120, 170, 220].forEach((py, i) => z.rect(150, py, 100, 26, { fill: i % 2 ? C.blau : C.rot, fillStyle: "solid", strokeWidth: 2 }));
    z.ell(80, 330, 70, 50, { fill: C.rot, fillStyle: "solid" }); z.ell(220, 320, 60, 54, { fill: C.blau, fillStyle: "solid" });
  },
  hut: z => {
    z.ell(200, 290, 360, 90, { fill: "#4b2b14", fillStyle: "solid" }); z.path("M110 290 L120 130 Q200 90 280 130 L290 290 Z", { fill: "#6b4226", fillStyle: "solid" });
    z.mal("polygon", [[[116, 286], [124, 136], [276, 136], [284, 286]]], ["#6b4226", "#4b2b14"]); z.rect(114, 240, 172, 34, { fill: C.rot, fillStyle: "solid" });
  },
  kappe: z => {
    z.path("M90 260 Q90 100 220 100 Q330 100 330 260 Z", { fill: "#3d6fb8", fillStyle: "solid" }); z.mal("ellipse", [210, 200, 220, 160], ["#3d6fb8", "#24477e"]);
    z.path("M90 260 L330 260 Q390 270 390 300 L110 300 Q80 290 90 260 Z", { fill: "#24477e", fillStyle: "solid" }); z.circ(220, 100, 24, { fill: C.gelb, fillStyle: "solid" });
  },
  brille: z => {
    z.circ(110, 210, 150, { fill: "rgba(190,225,250,.6)", fillStyle: "solid", strokeWidth: 10 }); z.circ(290, 210, 150, { fill: "rgba(190,225,250,.6)", fillStyle: "solid", strokeWidth: 10 });
    z.path("M175 200 Q200 175 225 200", { strokeWidth: 9 }); z.line(36, 190, 10, 150, { strokeWidth: 8 }); z.line(364, 190, 390, 150, { strokeWidth: 8 });
    z.path("M70 170 q20 -16 40 -10 M250 170 q20 -16 40 -10", { stroke: "#fff", strokeWidth: 5 });
  }
});
