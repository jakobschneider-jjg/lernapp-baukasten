/* Tiere im Stil „Bilderbuch-Kreide“ (passend zu personen.js, 04.12.2026): Körperformen statt Ellipsen,
   Beine mit Gelenken und Hufen, Mähne, Ohren, Augen mit Glanzpunkt. Gleiche Aufrufe wie in kreide.js
   (x, y = Mitte unten, Blick nach rechts; s = Größe; zu = Augen zu). */
(function () {
  const INK = C.ink;
  function T(z, x, y, k) {
    const sw = Math.max(1.5, k * 1.35), gap = Math.max(2.6, k * 2.2);
    const X = v => x + v * k, Y = v => y + v * k;
    /* Pfad aus Befehlen in Tier-Einheiten: ["M", x, y], ["C", x1, y1, x2, y2, x, y], ["L", x, y], ["Q", …], ["Z"] */
    const pf = cmds => cmds.map(c => c[0] + (c.length > 1 ? " " + c.slice(1).map((v, i) => i % 2 ? Y(v) : X(v)).join(" ") : "")).join(" ");
    const F = (fill, e) => Object.assign({ fill, fillStyle: "hachure", hachureGap: gap, strokeWidth: sw, stroke: INK, roughness: 1.05 }, e || {});
    const S = (fill, e) => Object.assign({ fill, fillStyle: "solid", strokeWidth: sw, stroke: INK, roughness: 1 }, e || {});
    const schatten = (pts, farbe) => z.mal("polygon", [pts.map(p => [X(p[0]), Y(p[1])])], [farbe], { gap: Math.max(4, k * 4), fw: Math.max(1.2, k * 1.1) });
    const auge = (ax, ay, d, zu) => {
      if (zu) { z.path("M" + X(ax - d * .6) + " " + Y(ay) + " q" + d * .6 * k + " " + d * .45 * k + " " + d * 1.2 * k + " 0", { strokeWidth: sw * 1.1, stroke: INK }); return; }
      z.circ(X(ax), Y(ay), d * k, { fill: "#2a1d14", fillStyle: "solid", strokeWidth: sw * .7, stroke: INK });
      z.circ(X(ax + d * .2), Y(ay - d * .2), Math.max(2, d * .35 * k), { fill: "#fff", fillStyle: "solid", stroke: "none" });
    };
    /* Bein: oben breit, Gelenk, unten schmal, Huf */
    const bein = (bx, oben, w, farbe, huf, knick) => {
      const kn = knick || 0;
      z.path(pf([["M", bx - w, oben], ["L", bx + w, oben], ["L", bx + w * .55 + kn, oben * .45], ["L", bx + w * .5, -8], ["L", bx - w * .5, -8], ["L", bx - w * .6 + kn, oben * .45], ["Z"]]), F(farbe));
      if (huf) z.path(pf([["M", bx - w * .62, -9], ["L", bx + w * .62, -9], ["L", bx + w * .75, 0], ["L", bx - w * .75, 0], ["Z"]]), S(huf));
    };
    return { sw, X, Y, pf, F, S, schatten, auge, bein };
  }
  Object.assign(FIG, {
    pferd(z, x, y, s, zu) {
      const k = s || 1, t = T(z, x, y, k), P = C.pferd, D = "#6f3d1b", M = C.maehne;
      /* Schweif */
      z.path(t.pf([["M", -84, -104], ["C", -108, -96, -112, -60, -102, -34], ["C", -96, -48, -94, -70, -80, -92], ["Z"]]), t.F(M));
      /* hintere Beine (weiter weg, etwas dunkler) */
      t.bein(-40, -66, 9, D, "#3a2616", 4); t.bein(70, -66, 8, D, "#3a2616");
      /* Rumpf */
      z.path(t.pf([["M", -88, -100], ["C", -92, -132, -60, -140, -20, -134], ["C", 20, -130, 52, -138, 74, -126], ["C", 94, -114, 96, -80, 80, -62], ["C", 40, -50, -40, -50, -76, -60], ["C", -92, -68, -90, -86, -88, -100], ["Z"]]), t.F(P));
      t.schatten([[-80, -66], [76, -66], [86, -84], [40, -74], [-40, -72], [-86, -86]], D);
      /* vordere Beine */
      t.bein(-62, -70, 10, P, "#3a2616", 5); t.bein(52, -70, 9, P, "#3a2616");
      /* Hals */
      z.path(t.pf([["M", 46, -122], ["C", 58, -160, 78, -198, 98, -212], ["L", 126, -198], ["C", 112, -170, 98, -132, 88, -98], ["Z"]]), t.F(P));
      t.schatten([[92, -110], [104, -150], [118, -186], [108, -190], [94, -150], [84, -112]], D);
      /* Kopf mit Ohren, Maul */
      z.path(t.pf([["M", 104, -214], ["L", 108, -242], ["L", 118, -216], ["Z"]]), t.S(P));
      z.path(t.pf([["M", 114, -214], ["L", 124, -238], ["L", 128, -210], ["Z"]]), t.S(P));
      z.path(t.pf([["M", 94, -208], ["C", 106, -228, 134, -222, 146, -202], ["C", 156, -186, 170, -172, 168, -158], ["C", 164, -144, 146, -144, 134, -152], ["C", 118, -166, 102, -180, 94, -198], ["Z"]]), t.F(P));
      z.path(t.pf([["M", 150, -170], ["C", 160, -168, 168, -162, 167, -156], ["C", 164, -146, 148, -146, 140, -152], ["Z"]]), t.S("#7a4424"));
      t.auge(128, -196, 5.5, zu); z.circ(t.X(158), t.Y(-160), 4 * k, { fill: "#2a1d14", fillStyle: "solid", stroke: "none" });
      /* Mähne */
      z.path(t.pf([["M", 98, -216], ["C", 84, -200, 66, -170, 50, -124], ["L", 60, -118], ["C", 72, -150, 86, -182, 106, -206], ["Z"]]), t.F(M));
      [[-206, 92], [-186, 80], [-166, 70], [-146, 60]].forEach(([yy, xx]) => z.path("M" + t.X(xx + 4) + " " + t.Y(yy) + " q" + (-10 * k) + " " + (6 * k) + " " + (-14 * k) + " " + (18 * k), { strokeWidth: t.sw * 1.3, stroke: "#d9b46a" }));
    },
    kuh(z, x, y, s, zu) {
      const k = s || 1, t = T(z, x, y, k), K = C.kuh, D = "#7d3d18", W = C.kuhF;
      /* Schwanz mit Quaste */
      z.path("M" + t.X(-86) + " " + t.Y(-118) + " C" + t.X(-100) + " " + t.Y(-100) + " " + t.X(-102) + " " + t.Y(-70) + " " + t.X(-98) + " " + t.Y(-46), { strokeWidth: t.sw * 2, stroke: INK });
      z.ell(t.X(-98), t.Y(-40), 12 * k, 18 * k, t.S("#4a2a16"));
      t.bein(-40, -64, 10, D, "#2e2018", 3); t.bein(52, -64, 10, D, "#2e2018");
      /* Rumpf, kastenförmig */
      z.path(t.pf([["M", -90, -112], ["C", -90, -134, -60, -136, -10, -132], ["C", 40, -132, 70, -136, 82, -122], ["C", 92, -106, 90, -76, 80, -62], ["C", 40, -54, -40, -54, -80, -60], ["C", -94, -70, -92, -92, -90, -112], ["Z"]]), t.F(K));
      /* Flecken */
      z.path(t.pf([["M", -60, -128], ["C", -30, -134, -12, -118, -24, -100], ["C", -40, -86, -70, -92, -74, -108], ["C", -76, -118, -70, -126, -60, -128], ["Z"]]), t.S(W, { strokeWidth: t.sw * .7 }));
      z.path(t.pf([["M", 18, -96], ["C", 36, -104, 56, -92, 50, -76], ["C", 40, -66, 16, -70, 12, -82], ["Z"]]), t.S(W, { strokeWidth: t.sw * .7 }));
      t.schatten([[-84, -66], [78, -66], [86, -84], [-88, -84]], D);
      /* Euter */
      z.path(t.pf([["M", -18, -60], ["C", -18, -42, 10, -40, 12, -58], ["Z"]]), t.S("#f1b1a2"));
      [-10, 0, 8].forEach(v => z.line(t.X(v), t.Y(-46), t.X(v), t.Y(-38), { strokeWidth: t.sw * 1.4, stroke: "#d9877a" }));
      t.bein(-64, -66, 11, K, "#2e2018", 3); t.bein(66, -66, 10, K, "#2e2018");
      /* Kopf (dem Betrachter zugewandt), Hörner, Ohren */
      z.path("M" + t.X(92) + " " + t.Y(-148) + " C" + t.X(80) + " " + t.Y(-160) + " " + t.X(76) + " " + t.Y(-172) + " " + t.X(84) + " " + t.Y(-178), { strokeWidth: t.sw * 2.4, stroke: "#d8c79c" });
      z.path("M" + t.X(130) + " " + t.Y(-148) + " C" + t.X(142) + " " + t.Y(-160) + " " + t.X(146) + " " + t.Y(-172) + " " + t.X(138) + " " + t.Y(-178), { strokeWidth: t.sw * 2.4, stroke: "#d8c79c" });
      z.ell(t.X(72), t.Y(-136), 30 * k, 14 * k, t.F(K)); z.ell(t.X(150), t.Y(-136), 30 * k, 14 * k, t.F(K));
      z.path(t.pf([["M", 84, -146], ["C", 96, -158, 126, -158, 138, -146], ["C", 146, -124, 142, -100, 134, -84], ["L", 88, -84], ["C", 80, -100, 76, -124, 84, -146], ["Z"]]), t.F(K));
      z.path(t.pf([["M", 100, -152], ["C", 108, -156, 116, -156, 122, -152], ["L", 118, -110], ["L", 104, -110], ["Z"]]), t.S(W, { strokeWidth: t.sw * .7 }));   /* Blesse */
      z.ell(t.X(111), t.Y(-82), 58 * k, 34 * k, t.S("#f1b1a2"));
      [-1, 1].forEach(sx => { z.ell(t.X(111 + sx * 12), t.Y(-82), 8 * k, 11 * k, { fill: "#b5655a", fillStyle: "solid", stroke: "none" }); t.auge(111 + sx * 18, -126, 5.5, zu); });
    },
    huhn(z, x, y, s, zu) {
      const k = s || 1, t = T(z, x, y, k), H = C.huhn, D = "#8f9ab0";
      [-8, 8].forEach(v => { z.line(t.X(v), t.Y(-24), t.X(v + 2), t.Y(-2), { strokeWidth: t.sw * 1.6, stroke: C.orange }); z.path("M" + t.X(v - 8) + " " + t.Y(0) + " L" + t.X(v + 2) + " " + t.Y(-3) + " L" + t.X(v + 12) + " " + t.Y(0), { strokeWidth: t.sw * 1.2, stroke: C.orange }); });
      /* Schwanzfedern */
      [[-82, -92], [-90, -76], [-84, -60]].forEach(([fx, fy]) => z.path(t.pf([["M", -38, -54], ["Q", fx + 10, fy - 10, fx, fy], ["Q", fx + 16, fy + 6, -36, -40], ["Z"]]), t.F("#7c879c")));
      /* Körper */
      z.path(t.pf([["M", -44, -52], ["C", -46, -80, -10, -84, 20, -70], ["C", 40, -60, 44, -36, 30, -24], ["C", 10, -12, -30, -14, -42, -30], ["C", -48, -38, -46, -46, -44, -52], ["Z"]]), t.F(H));
      t.schatten([[-38, -32], [26, -28], [32, -40], [-40, -42]], D);
      /* Flügel */
      z.path(t.pf([["M", -24, -58], ["C", 0, -64, 18, -54, 14, -40], ["C", 0, -36, -20, -40, -24, -58], ["Z"]]), t.F("#aeb7c9"));
      [-48, -44].forEach(fy => z.path("M" + t.X(-14) + " " + t.Y(fy) + " q" + 10 * k + " " + 4 * k + " " + 20 * k + " 0", { strokeWidth: t.sw * .8, stroke: "#7c879c" }));
      /* Hals, Kopf, Kamm, Kehllappen, Schnabel */
      z.path(t.pf([["M", 14, -70], ["C", 20, -92, 30, -104, 44, -104], ["C", 58, -104, 62, -88, 54, -76], ["C", 44, -62, 30, -58, 22, -60], ["Z"]]), t.F(H));
      z.path(t.pf([["M", 34, -102], ["Q", 34, -118, 42, -108], ["Q", 46, -122, 52, -108], ["Q", 58, -118, 58, -100], ["Z"]]), t.S(C.rot));
      z.path(t.pf([["M", 54, -86], ["Q", 62, -76, 54, -70], ["Q", 48, -76, 54, -86], ["Z"]]), t.S(C.rot));
      z.path(t.pf([["M", 56, -94], ["L", 72, -88], ["L", 56, -82], ["Z"]]), t.S(C.orange));
      t.auge(46, -92, 3.6, zu);
    },
    schaf(z, x, y, s, zu, spiegel) {
      const k = s || 1, m = spiegel ? -1 : 1, t = T(z, x, y, k), DU = C.schafS;
      [-26, -10, 12, 28].forEach(d => { z.line(t.X(d), t.Y(-28), t.X(d), t.Y(-4), { strokeWidth: Math.max(3, 6 * k), stroke: DU }); z.ell(t.X(d), t.Y(-3), 9 * k, 6 * k, { fill: DU, fillStyle: "solid", stroke: "none" }); });
      /* Wollkörper aus Locken */
      const locken = [[-34, -46, 34], [-20, -62, 36], [0, -66, 36], [20, -62, 36], [34, -46, 32], [-20, -34, 34], [0, -32, 36], [20, -34, 34], [0, -48, 40]];
      locken.forEach(c => z.circ(t.X(c[0]), t.Y(c[1]), c[2] * k, t.S(C.schaf)));
      locken.forEach(c => z.path("M" + t.X(c[0] - c[2] * .2) + " " + t.Y(c[1]) + " q" + c[2] * .2 * k + " " + (-c[2] * .2 * k) + " " + c[2] * .4 * k + " 0", { strokeWidth: t.sw * .8, stroke: "#d6cdb8" }));
      /* Kopf: länglich, dunkel, Ohren seitlich */
      const hx = m * 48;
      z.ell(t.X(hx - m * 12), t.Y(-62), 22 * k, 10 * k, t.S(DU));
      z.path(t.pf([["M", hx - m * 12, -66], ["C", hx - m * 4, -74, hx + m * 14, -66, hx + m * 18, -48], ["C", hx + m * 20, -38, hx + m * 10, -32, hx, -34], ["C", hx - m * 12, -40, hx - m * 16, -56, hx - m * 12, -66], ["Z"]]), t.S(DU));
      z.circ(t.X(hx - m * 4), t.Y(-70), 22 * k, t.S(C.schaf));   /* Wolllocke auf der Stirn */
      if (zu) z.path("M" + t.X(hx + m * 2) + " " + t.Y(-52) + " q" + m * 4 * k + " " + 4 * k + " " + m * 9 * k + " 0", { stroke: "#fff", strokeWidth: t.sw * 1.1 });
      else { z.circ(t.X(hx + m * 6), t.Y(-52), 6 * k, { fill: "#fff", fillStyle: "solid", stroke: "none" }); z.circ(t.X(hx + m * 7), t.Y(-52), 3.4 * k, { fill: INK, fillStyle: "solid", stroke: "none" }); }
      z.circ(t.X(hx + m * 14), t.Y(-40), 3 * k, { fill: "#6b6b74", fillStyle: "solid", stroke: "none" });
    },
    hund(z, x, y, k) {
      const t = T(z, x, y, k), B = "#2b2b33", W = "#f4efe6";
      z.path("M" + t.X(-50) + " " + t.Y(-52) + " C" + t.X(-74) + " " + t.Y(-60) + " " + t.X(-80) + " " + t.Y(-84) + " " + t.X(-70) + " " + t.Y(-96), { strokeWidth: t.sw * 3.2, stroke: B });   /* Rute */
      t.bein(-30, -34, 7, B, null); t.bein(30, -34, 7, B, null);
      z.path(t.pf([["M", -54, -50], ["C", -56, -70, -20, -72, 20, -68], ["C", 44, -66, 54, -56, 50, -40], ["C", 30, -30, -30, -30, -48, -36], ["Z"]]), t.F(B));
      z.path(t.pf([["M", 30, -66], ["C", 48, -60, 52, -44, 42, -34], ["C", 30, -36, 26, -50, 30, -66], ["Z"]]), t.S(W));   /* weiße Brust */
      t.bein(-42, -36, 7, B, null); t.bein(40, -36, 7, W, null);
      [-42, -30, 30, 40].forEach(v => z.ell(t.X(v), t.Y(-4), 14 * k, 8 * k, t.S(v === 40 ? W : B)));
      /* Kopf mit Schnauze, Ohren */
      z.path(t.pf([["M", 34, -74], ["C", 36, -100, 70, -108, 80, -90], ["C", 96, -86, 108, -78, 104, -70], ["C", 100, -62, 80, -62, 70, -64], ["C", 54, -58, 36, -62, 34, -74], ["Z"]]), t.F(B));
      z.path(t.pf([["M", 78, -86], ["C", 92, -84, 106, -78, 104, -70], ["C", 98, -62, 80, -62, 72, -66], ["Z"]]), t.S(W));
      z.path(t.pf([["M", 40, -92], ["L", 46, -118], ["L", 60, -98], ["Z"]]), t.S(B));
      z.path(t.pf([["M", 58, -100], ["L", 68, -120], ["L", 74, -96], ["Z"]]), t.S(B));
      z.ell(t.X(104), t.Y(-76), 9 * k, 7 * k, { fill: INK, fillStyle: "solid", stroke: "none" });
      z.circ(t.X(70), t.Y(-86), 7 * k, { fill: W, fillStyle: "solid", stroke: "none" }); t.auge(71, -86, 3.6, false);
    },
    maus(z, x, y, s) {
      const k = s || 1, t = T(z, x, y, k), G = C.grau;
      z.path("M" + t.X(-20) + " " + t.Y(-10) + " C" + t.X(-34) + " " + t.Y(-4) + " " + t.X(-44) + " " + t.Y(-18) + " " + t.X(-52) + " " + t.Y(-10), { strokeWidth: Math.max(1.6, k * 1.6), stroke: "#d79a8c" });
      z.path(t.pf([["M", -22, -8], ["C", -24, -26, 6, -30, 22, -20], ["C", 32, -16, 36, -8, 30, -4], ["C", 10, 0, -14, 0, -22, -8], ["Z"]]), t.F(G));
      z.circ(t.X(14), t.Y(-24), 14 * k, t.S("#8c93a3")); z.circ(t.X(14), t.Y(-24), 7 * k, { fill: "#e9b0a6", fillStyle: "solid", stroke: "none" });
      z.circ(t.X(33), t.Y(-6), 3.2 * k, { fill: "#d77a6c", fillStyle: "solid", stroke: "none" }); t.auge(22, -14, 2.6, false);
    }
  });
})();
