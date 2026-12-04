/* Personen im Stil „Bilderbuch-Kreide“ (Stil B, gewählt 04.12.2026): realistischere Proportionen,
   Arme und Hände, Kleidung mit Formen, Gesicht mit Ohren, Nase, Augen mit Glanzpunkt.
   Ersetzt die einfachen Personen aus kreide.js mit gleichen Aufrufen (x, y = Fußpunkt, k = Größe). */
(function () {
  const HAUT = "#f1c7a4", HAUT_S = "#e3a983", INK = C.ink;
  /* Figur-Raster: 100 Einheiten = Fuß bis Scheitel. m = Blickrichtung (1 normal, -1 gespiegelt) */
  function rahmen(z, x, y, u, m) {
    const X = dx => x + m * dx * u, Y = dy => y - dy * u;
    const sw = Math.max(1.5, u * .62), gap = Math.max(2.4, u * .9);
    const F = (fill, extra) => Object.assign({ fill, fillStyle: "hachure", hachureGap: gap, strokeWidth: sw, stroke: INK, roughness: 1.05 }, extra || {});
    const S = (fill, extra) => Object.assign({ fill, fillStyle: "solid", strokeWidth: sw, stroke: INK, roughness: 1 }, extra || {});
    const pfad = pts => "M" + pts.map(p => X(p[0]) + " " + Y(p[1])).join(" L") + " Z";
    const schatten = (pts, farbe) => z.mal("polygon", [pts.map(p => [X(p[0]), Y(p[1])])], [farbe], { gap: Math.max(4, u * 2), fw: Math.max(1.2, u * .5) });
    return { X, Y, u, m, sw, gap, F, S, pfad, schatten };
  }
  /* Gesicht in Pixeln: cx, cy = Mitte, w, h = Breite, Höhe */
  function gesichtB(z, R, cx, cy, w, h, o) {
    o = o || {};
    const sw = R.sw;
    z.ell(cx - w * .52, cy + h * .04, w * .18, h * .24, R.S(HAUT)); z.ell(cx + w * .52, cy + h * .04, w * .18, h * .24, R.S(HAUT));   /* Ohren */
    z.ell(cx, cy, w, h, R.S(HAUT));
    z.mal("ellipse", [cx + w * .2, cy + h * .1, w * .55, h * .75], [HAUT_S], { gap: Math.max(4, w * .07), fw: Math.max(1, w * .02) });
    const ex = w * .2, ey = cy - h * .02;
    [-1, 1].forEach(s => {
      if (o.zu) z.path("M" + (cx + s * ex - w * .09) + " " + ey + " q" + w * .09 + " " + h * .06 + " " + w * .18 + " 0", { strokeWidth: sw * 1.1, stroke: "#4a3424" });
      else {
        z.ell(cx + s * ex, ey, w * .17, h * .17, { fill: "#fff", fillStyle: "solid", strokeWidth: sw * .7, stroke: "#8a5a3a" });
        z.circ(cx + s * ex + w * .01, ey + h * .02, w * .11, { fill: "#4a3424", fillStyle: "solid", strokeWidth: 1, stroke: "#2a1d14" });
        z.circ(cx + s * ex + w * .04, ey - h * .01, Math.max(2, w * .04), { fill: "#fff", fillStyle: "solid", stroke: "none" });
      }
      z.path("M" + (cx + s * w * .3) + " " + (cy - h * .17) + " Q" + (cx + s * ex) + " " + (cy - h * .24) + " " + (cx + s * w * .1) + " " + (cy - h * .17), { strokeWidth: sw * 1.1, stroke: o.brauen || "#6b3f22" });
      z.circ(cx + s * w * .3, cy + h * .2, w * .2, { fill: "#f2a196", fillStyle: "solid", stroke: "none" });
    });
    z.path("M" + (cx - w * .01) + " " + (cy + h * .06) + " q" + w * .06 + " " + h * .12 + " " + (-w * .04) + " " + h * .15, { strokeWidth: sw * .9, stroke: "#b0704f" });
    if (!o.bart) z.path("M" + (cx - w * .14) + " " + (cy + h * .32) + " q" + w * .14 + " " + h * .09 + " " + w * .28 + " 0", { strokeWidth: sw * 1.1, stroke: "#9a3b32" });
  }
  /* Arm als Ärmel (Strich mit Kontur) bis zur Hand. pts in Einheiten: Schulter, Ellbogen, Hand */
  function arm(z, R, pts, farbe, dick, hand) {
    const p = pts.map(q => [R.X(q[0]), R.Y(q[1])]), d = "M" + p.map(q => q.join(" ")).join(" L");
    z.path(d, { strokeWidth: dick * R.u + R.sw * 2.2, stroke: INK, roughness: .7 });
    z.path(d, { strokeWidth: dick * R.u, stroke: farbe, roughness: .7 });
    const h = p[p.length - 1];
    z.ell(h[0], h[1], 4.2 * R.u, 4.8 * R.u, R.S(hand || HAUT));
  }
  const ARME = {   /* Ellbogen, Hand – s = Seite (-1 links, 1 rechts, Blick zum Betrachter) */
    unten: s => [[s * 13, 63], [s * 14, 48]],
    vor: s => [[s * 15, 64], [s * 24, 68]],
    aus: s => [[s * 22, 74], [s * 34, 76]],
    hoch: s => [[s * 21, 88], [s * 30, 101]],
    becher: s => [[s * 15, 64], [s * 5, 72]],
    wiege: s => [[s * 15, 63], [-s * 3, 63]],
    stab: s => [[s * 15, 66], [s * 19, 72]]
  };
  /* Kopfbedeckungen und Haare (hinten = vor dem Gesicht zeichnen, vorn = danach) */
  function kopf(z, R, o, hx, hy, hw, hh) {
    const X = R.X, u = R.u;
    const hinten = () => {
      if (o.kopf === "tuch") {   /* Kopftuch fällt über die Schultern */
        z.path(R.pfad([[-11, 92], [11, 92], [13, 80], [9, 76], [-9, 76], [-13, 80]]), R.F(o.tuch || "#e6e1d2"));
        z.ell(hx, hy - hh * .04, hw * 1.42, hh * 1.32, R.S(o.tuch || "#e6e1d2"));
        z.mal("ellipse", [hx, hy, hw * 1.3, hh * 1.2], [o.tuchS || "#cfc8b2"], { gap: Math.max(4, u * 1.8), fw: Math.max(1, u * .5) });
      } else if (o.haar) {
        z.ell(hx, hy - hh * .08, hw * 1.16, hh * 1.1, R.F(o.haar));
        if (o.knoten) z.circ(hx, hy - hh * .62, hw * .62, R.F(o.haar));
        if (o.lang) z.path(R.pfad([[-8, 94], [8, 94], [9, 80], [-9, 80]]), R.F(o.haar));
      }
    };
    const vorn = () => {
      if (o.kopf === "tuch") z.path("M" + (hx - hw * .55) + " " + (hy - hh * .1) + " Q" + hx + " " + (hy - hh * .78) + " " + (hx + hw * .55) + " " + (hy - hh * .1) + " Q" + hx + " " + (hy - hh * .5) + " " + (hx - hw * .55) + " " + (hy - hh * .1) + " Z", R.S(o.tuch || "#e6e1d2"));
      else if (o.haar && !o.kopf) z.path("M" + (hx - hw * .5) + " " + (hy - hh * .12) + " Q" + (hx - hw * .2) + " " + (hy - hh * .62) + " " + (hx + hw * .5) + " " + (hy - hh * .2) + " Q" + (hx + hw * .1) + " " + (hy - hh * .34) + " " + (hx - hw * .5) + " " + (hy - hh * .12) + " Z", R.S(o.haar));
      if (o.kopf === "muetze") {
        const fb = o.muetze || "#c62828";
        z.path("M" + (hx - hw * .56) + " " + (hy - hh * .22) + " C" + (hx - hw * .6) + " " + (hy - hh * .95) + " " + (hx + hw * .6) + " " + (hy - hh * .95) + " " + (hx + hw * .56) + " " + (hy - hh * .22) + " Z", R.F(fb));
        z.rect(hx - hw * .6, hy - hh * .36, hw * 1.2, hh * .2, R.S(o.band || "#f4efe6"));
        z.circ(hx + hw * .05, hy - hh * .92, hw * .34, R.S(o.bommel || "#f4efe6"));
      }
      if (o.kopf === "hut") {
        const fb = o.hut || "#4a3b2c";
        z.ell(hx, hy - hh * .3, hw * 1.9, hh * .3, R.S(fb));
        z.path("M" + (hx - hw * .52) + " " + (hy - hh * .32) + " C" + (hx - hw * .55) + " " + (hy - hh * 1.05) + " " + (hx + hw * .55) + " " + (hy - hh * 1.05) + " " + (hx + hw * .52) + " " + (hy - hh * .32) + " Z", R.F(fb));
        z.line(hx - hw * .52, hy - hh * .42, hx + hw * .52, hy - hh * .42, { strokeWidth: R.sw * 2.2, stroke: "#8a6a45" });
      }
      if (o.bart) z.path("M" + (hx - hw * .42) + " " + (hy + hh * .12) + " Q" + (hx - hw * .4) + " " + (hy + hh * .62) + " " + hx + " " + (hy + hh * .66) + " Q" + (hx + hw * .4) + " " + (hy + hh * .62) + " " + (hx + hw * .42) + " " + (hy + hh * .12) + " Q" + hx + " " + (hy + hh * .34) + " " + (hx - hw * .42) + " " + (hy + hh * .12) + " Z", R.F(o.bart));
      if (o.bart) z.path("M" + (hx - hw * .12) + " " + (hy + hh * .36) + " q" + hw * .12 + " " + hh * .06 + " " + hw * .24 + " 0", { strokeWidth: R.sw, stroke: "#5a2a22" });
    };
    return { hinten, vorn };
  }
  /* Ganze stehende Person */
  function person(z, x, y, u, o) {
    o = o || {}; const m = o.m || 1, R = rahmen(z, x, y, u, m), X = R.X, Y = R.Y;
    const ki = !!o.kind, hy = ki ? 89 : 91.5, hw = (ki ? 19 : 14.5) * u, hh = (ki ? 21 : 16.5) * u;
    const sch = ki ? 13 : 11, jacke = o.jacke, aL = o.arme ? o.arme[0] : "unten", aR = o.arme ? o.arme[1] : "unten";
    const k = kopf(z, R, o, X(0), Y(hy), hw, hh);
    k.hinten();
    /* Beine / Schuhe */
    if (o.rock) {
      [-1, 1].forEach(s => z.ell(X(s * 5), Y(1.5), 9 * u, 5 * u, R.S(o.schuh || "#4a3424")));
    } else {
      [-1, 1].forEach(s => {
        z.path(R.pfad([[s * 1.5, 50], [s * 9.5, 50], [s * 8.5, 9], [s * 2.5, 9]]), R.F(o.hose || "#3d4a66"));
        z.path(R.pfad([[s * 2, 11], [s * 9, 11], [s * 9.5, 4], [s * 12, 2.5], [s * 12, 0], [s * 1.5, 0]]), R.S(o.schuh || "#5b3a24"));
      });
    }
    /* hinterer Arm (der zum Betrachter weiter weg liegt, hier immer rechts) */
    const armPts = (pose, s) => [[s * (sch - 1.5), 80]].concat(ARME[pose](s));
    if (aR !== "wiege") arm(z, R, armPts(aR, 1), o.aermel || jacke, ki ? 7 : 6, o.handschuh);
    /* Rumpf: Kleid bis zum Boden oder Jacke bis zur Hüfte */
    const saum = o.rock ? 3 : (o.lang ? 30 : 44), sb = o.rock ? 17 : (o.lang ? 14 : 12.5);
    z.path("M" + X(-sch) + " " + Y(81) + " C" + X(-sch - 2) + " " + Y(66) + " " + X(-sb + 1) + " " + Y(saum + 18) + " " + X(-sb) + " " + Y(saum) + " L" + X(sb) + " " + Y(saum) + " C" + X(sb - 1) + " " + Y(saum + 18) + " " + X(sch + 2) + " " + Y(66) + " " + X(sch) + " " + Y(81) + " Q" + X(0) + " " + Y(84) + " " + X(-sch) + " " + Y(81) + " Z", R.F(jacke));
    R.schatten([[4, 80], [sch, 80], [sch + 1, 62], [sb - 1, saum + 2], [5, saum + 2]], o.jackeS || "rgba(0,0,0,.25)");
    if (o.knoepfe) [70, 62, 54].forEach(by => z.circ(X(1.5), Y(by), 2.4 * u, R.S("#f2c84b")));
    if (o.guertel) z.line(X(-sch + .5), Y(56), X(sch - .5), Y(56), { strokeWidth: R.sw * 2.4, stroke: o.guertel });
    if (o.schuerze) z.path(R.pfad([[-8, 60], [8, 60], [10, 14], [-10, 14]]), R.F(o.schuerze));
    /* Schal oder Kragen */
    if (o.schal) { z.path(R.pfad([[-9, 85], [9, 85], [9, 80], [-9, 80]]), R.S(o.schal)); z.path(R.pfad([[3, 82], [7, 82], [8, 66], [4, 66]]), R.S(o.schal)); }
    /* vorderer Arm */
    if (aL !== "wiege") arm(z, R, armPts(aL, -1), o.aermel || jacke, ki ? 7 : 6, o.handschuh);
    else {   /* Kind im Arm: beide Arme halten */
      FIG.baby(z, X(2), Y(65), u * .3);
      arm(z, R, armPts("wiege", -1), o.aermel || jacke, 6); arm(z, R, [[sch - 1.5, 80], [16, 66], [8, 60]], o.aermel || jacke, 6);
    }
    /* Kopf */
    gesichtB(z, R, X(0), Y(hy), hw, hh, { zu: o.zu, bart: !!o.bart, brauen: o.brauen });
    k.vorn();
    return R;
  }
  /* einzelne Gesichter (z. B. Hirten im Fenster, Bildsymbole) ebenfalls im neuen Stil */
  gesicht = function (z, x, y, d, o) { const R = { sw: Math.max(1.5, d * .045), S: (f, e) => Object.assign({ fill: f, fillStyle: "solid", strokeWidth: Math.max(1.5, d * .045), stroke: INK }, e || {}) }; gesichtB(z, R, x, y, d * .92, d * 1.04, o); };
  /* Hand-Zeichnungen der Szenen, gleiche Aufrufe wie bisher */
  Object.assign(FIG, {
    frau(z, x, y, s, o) {
      o = o || {};
      return person(z, x, y, (s || 1) * 1.95, Object.assign({ rock: true, jacke: "#6b5a92", jackeS: "#4a3c68", kopf: "tuch", tuch: "#e6e1d2", schuh: "#4a3424", schuerze: null, arme: ["unten", "unten"] }, o));
    },
    frauMit(z, x, y, k, o) {
      o = o || {}; const m = o.links ? -1 : 1;
      const arme = o.baby ? ["wiege", "wiege"] : o.becher ? ["unten", "becher"] : o.arm ? ["unten", "aus"] : ["unten", "unten"];
      const R = FIG.frau(z, x, y, k, { m, arme });
      if (o.becher) { const hx = R.X(5), hy = R.Y(76); z.path("M" + (hx - 5 * R.u) + " " + (hy - 7 * R.u) + " L" + (hx + 5 * R.u) + " " + (hy - 7 * R.u) + " L" + (hx + 4 * R.u) + " " + (hy + 3 * R.u) + " L" + (hx - 4 * R.u) + " " + (hy + 3 * R.u) + " Z", R.S("#fbf7ee")); z.ell(hx, hy - 7 * R.u, 10 * R.u, 2.4 * R.u, R.S("#fffef8")); }
    },
    mann(z, x, y, s, o) {
      o = o || {};
      return person(z, x, y, (s || 1) * 1.9, Object.assign({ jacke: C.blau, jackeS: C.blauD, lang: true, guertel: "#5b3a24", hose: "#6b4a2a", schuh: "#3a2a1e", kopf: "muetze", muetze: C.blauD, band: C.blauD, bommel: C.rot, bart: "#7a4a22", haar: "#7a4a22", arme: ["unten", "unten"] }, o));
    },
    mannMitLaterne(z, x, y, k) { const R = FIG.mann(z, x, y, k, { arme: ["unten", "vor"] }); FIG.laterne(z, R.X(24), R.Y(70), k * .78); },
    mutter(z, x, y, k) {
      return person(z, x, y, k * 1.95, { rock: true, jacke: "#c9463d", jackeS: "#a8352e", haar: "#7a4a22", knoten: true, schuh: "#3a2a1e", arme: ["unten", "unten"] });
    },
    kind(z, x, y, k) {
      return person(z, x, y, k * 1.7, { kind: true, jacke: "#3f8fd4", jackeS: "#2a5f96", knoepfe: true, hose: "#3d4a66", schuh: "#5b3a24", kopf: "muetze", haar: "#8a4f23", schal: "#f2c84b", handschuh: "#c62828", arme: ["unten", "unten"] });
    },
    hirte(z, x, y, k, o) {
      o = o || {}; const c = o.c || "#8b6a45", m = o.flip ? -1 : 1, u = k * 1.95;
      /* Stab hinter der Figur */
      z.line(x + m * 19 * u, y, x + m * 19 * u, y - 112 * u, { strokeWidth: Math.max(4, u * 2.4), stroke: "#6b4a2a" });
      z.path("M" + (x + m * 19 * u) + " " + (y - 112 * u) + " q" + (m * 7 * u) + " " + (-12 * u) + " " + (-m * 3 * u) + " " + (-15 * u), { strokeWidth: Math.max(4, u * 2.4), stroke: "#6b4a2a" });
      return person(z, x, y, u, { m: o.zeigt ? -m : m, jacke: c, jackeS: "rgba(40,30,20,.35)", lang: true, guertel: "#3a2a1e", hose: "#4a3b2c", schuh: "#2e241a", kopf: "hut", hut: "#4a3b2c", bart: o.bart === false ? null : "#5a4632", arme: o.zeigt ? ["hoch", "unten"] : ["unten", "stab"] });
    },
    baby(z, x, y, k) {   /* x,y = Mitte; gewickelt, Kopf links */
      const u = k * 1.0, sw = Math.max(1.4, k * 1.3);
      z.path("M" + (x - 30 * u) + " " + (y - 26 * u) + " C" + (x + 30 * u) + " " + (y - 40 * u) + " " + (x + 78 * u) + " " + (y - 22 * u) + " " + (x + 76 * u) + " " + y + " C" + (x + 74 * u) + " " + (y + 26 * u) + " " + (x + 20 * u) + " " + (y + 34 * u) + " " + (x - 30 * u) + " " + (y + 26 * u) + " Z", { fill: "#fbf7ee", fillStyle: "solid", strokeWidth: sw, stroke: INK });
      z.mal("ellipse", [x + 30 * u, y + 4 * u, 80 * u, 40 * u], ["#e4dccb"], { gap: Math.max(4, u * 6) });
      [[0, -14, 26, 30], [26, -6, 50, 34]].forEach(([a, b, c, d]) => z.path("M" + (x + a * u) + " " + (y + b * u) + " q" + (c * .5 * u) + " " + (d * .4 * u) + " " + (c * u) + " " + (d * .3 * u), { strokeWidth: sw * .8, stroke: "#c8bfa8" }));
      const R = { sw, S: (f, e) => Object.assign({ fill: f, fillStyle: "solid", strokeWidth: sw, stroke: INK }, e || {}) };
      z.ell(x - 34 * u, y - 2 * u, 58 * u, 52 * u, { fill: "#fbf7ee", fillStyle: "solid", strokeWidth: sw, stroke: INK });   /* Mützchen */
      gesichtB(z, R, x - 34 * u, y + 2 * u, 40 * u, 40 * u, { zu: true });
      z.path("M" + (x - 54 * u) + " " + (y - 10 * u) + " Q" + (x - 34 * u) + " " + (y - 30 * u) + " " + (x - 14 * u) + " " + (y - 10 * u), { strokeWidth: sw * 1.4, stroke: "#e4dccb" });
    },
    frauLiegt(z, x, y, k) {   /* schlafend im Stroh, unter einer Decke, Kopf rechts */
      const u = k * 1.9, R = rahmen(z, x, y, u, 1), sw = R.sw;
      z.ell(x + 49 * u, y - 18 * u, 32 * u, 30 * u, R.S("#e6e1d2"));   /* Kopftuch */
      z.mal("ellipse", [x + 49 * u, y - 18 * u, 28 * u, 26 * u], ["#cfc8b2"], { gap: Math.max(4, u * 1.8) });
      z.path("M" + (x - 58 * u) + " " + (y - 4 * u) + " C" + (x - 58 * u) + " " + (y - 30 * u) + " " + (x - 20 * u) + " " + (y - 34 * u) + " " + (x + 10 * u) + " " + (y - 30 * u) + " C" + (x + 30 * u) + " " + (y - 28 * u) + " " + (x + 38 * u) + " " + (y - 20 * u) + " " + (x + 40 * u) + " " + (y - 4 * u) + " Z", R.F("#6b5a92"));
      z.mal("polygon", [[[x - 50 * u, y - 6 * u], [x + 30 * u, y - 6 * u], [x + 10 * u, y - 24 * u], [x - 30 * u, y - 26 * u]]], ["#4a3c68"], { gap: Math.max(4, u * 2) });
      [[-36, -30], [-6, -32], [20, -28]].forEach(([a, b]) => z.path("M" + (x + a * u) + " " + (y + b * u) + " q" + (4 * u) + " " + (12 * u) + " " + (2 * u) + " " + (24 * u), { strokeWidth: sw, stroke: "#4a3c68" }));
      gesichtB(z, R, x + 51 * u, y - 16 * u, 22 * u, 24 * u, { zu: true });
      z.path("M" + (x + 36 * u) + " " + (y - 24 * u) + " Q" + (x + 50 * u) + " " + (y - 38 * u) + " " + (x + 66 * u) + " " + (y - 24 * u), { strokeWidth: sw * 2.2, stroke: "#e6e1d2" });
      z.ell(x + 28 * u, y - 14 * u, 9 * u, 8 * u, R.S(HAUT));   /* Hand auf der Decke */
    }
  });
})();
