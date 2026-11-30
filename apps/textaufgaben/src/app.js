/* ==========================================================================
   Textaufgaben-Trainer · Version 1: Grundkurs, Bausteine A–C (EP2, Winter/Weihnachten)
   A Handlung verstehen · B Rechnung legen · C Wörter und Sätze
   Konzept: „Konzept: Textaufgaben-Trainer (Sachrechnen EP1 bis Kl. 4)“ (Claude Docs).
   Fehlertypen: R = Rechenart/Handlung, Z = Zahl/verzählt, W = Wort verwechselt.
   ========================================================================== */

/* ---------- kleine Helfer ---------- */
const TX = { ready: false };
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const NAMEN = ["Mia", "Tom", "Lea", "Ali"];
const MINUS = "−";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---------- Vorlesen (Sprachausgabe des Geräts) ---------- */
const SAY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="#1b1b24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="#ffd257"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const ttsOk = () => !S.ttsOff && typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
function sayBtn(text, klein) { return '<span class="say' + (klein ? " klein" : "") + '" role="button" aria-label="Vorlesen" data-say="' + esc(text) + '">' + SAY_ICON + '</span>'; }
function say(text) {
  if (!ttsOk()) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/−/g, " minus ").replace(/\+/g, " plus "));
    u.lang = "de-DE"; u.rate = .85;
    const v = (speechSynthesis.getVoices() || []).find(x => /^de/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { }
}
/* Lautsprecher-Knopf: liest vor und löst NICHT die Antwort aus, in der er steckt */
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-say]"); if (!b) return;
  e.stopPropagation(); e.preventDefault(); say(b.dataset.say);
}, true);

/* ---------- Gebärdenvideos (Videobibliothek, nur wenn eingeschaltet) ----------
   Jeder Aufruf steht wörtlich da, damit build.py die Videos findet. */
const VID = {
  plaetzchen: () => signVid('PLAETZCHEN', ''), kerze: () => signVid('KERZE', ''), vogel: () => signVid('VOGEL', ''),
  schneemann: () => signVid('SCHNEEMANN', ''), geschenk: () => signVid('GESCHENKE', ''), kugel: () => signVid('KUGEL', ''),
  muetze: () => signVid('MUETZE', ''), schlitten: () => signVid('SCHLITTEN', ''), stern: () => signVid('STERN', ''),
  herz: () => signVid('HERZ', ''), handschuh: () => signVid('HANDSCHUHE', ''), tanne: () => signVid('TANNE', ''), dose: () => signVid('DOSE', ''),
  bekommen: () => signVid('BEKOMMEN_DU', ''), kaufen: () => signVid('KAUFEN', ''), backen: () => signVid('BACKEN', ''),
  bauen: () => signVid('BAUEN', ''), bringen: () => signVid('BRINGEN_DU_MIR', ''), kommen: () => signVid('KOMMEN', ''),
  haengen: () => signVid('HAENGEN', ''), essen: () => signVid('ESSEN', ''), verlieren: () => signVid('VERLIEREN', ''),
  wegfliegen: () => signVid('FLIEGEN_VOGEL', ''), wegnehmen: () => signVid('NEHMEN', ''),
  dazu: () => signVid('DAZU', ''), mehr: () => signVid('MEHR', ''), weniger: () => signVid('WENIG_STUECKZAHL', '')
};
const vid = k => (VID[k] ? VID[k]() : "");

/* ---------- Szenen-Texte ([Tunwort] wird bei der Markier-Hilfe hervorgehoben) ---------- */
const TEXT = {
  plaetzchen:    { S: "Auf dem Blech sind {a} Plätzchen.", D: "{N} [legt] {b} dazu.", W: "{N} [isst] {b}." },
  lebkuchen:     { S: "Auf dem Teller liegen {a} Lebkuchen.", D: "{N} [legt] {b} dazu.", W: "{N} [isst] {b}." },
  kerzen:        { S: "{a} Kerzen brennen.", D: "{N} [zündet] {b} [an].", W: "{N} [bläst] {b} [aus]." },
  schneemaenner: { S: "Im Hof stehen {a} Schneemänner.", D: "{N} [baut] {b} dazu.", W: "{b} Schneemänner [schmelzen]." },
  voegel:        { S: "{a} Vögel sitzen da.", D: "{b} Vögel [kommen].", W: "{b} Vögel [fliegen weg]." },
  schneebaelle:  { S: "Auf der Mauer liegen {a} Schneebälle.", D: "{N} [legt] {b} dazu.", W: "{b} Schneebälle [fallen runter]." },
  geschenke:     { S: "Unter dem Baum liegen {a} Geschenke.", D: "{N} [bringt] {b} dazu.", W: null },
  kugeln:        { S: "Am Zweig hängen {a} Kugeln.", D: "{N} [hängt] {b} dazu.", W: null },
  muetzen:       { S: "Am Haken hängen {a} Mützen.", D: "{N} [hängt] {b} dazu.", W: "Die Kinder [nehmen] {b} Mützen." },
  handschuhe:    { S: "Auf der Heizung liegen {a} Handschuhe.", D: "{N} [legt] {b} dazu.", W: "{b} Handschuhe [fallen runter]." }
};
const fill = (t, o) => t.replace(/\{a\}/g, o.a).replace(/\{b\}/g, o.b).replace(/\{N\}/g, o.N);
const plain = t => t.replace(/[[\]]/g, "");
/* Satz als HTML; mark = Zahlen und Tunwort hervorheben (Markier-Hilfe) */
function satzHTML(t, mark, art) {
  let h = esc(t);
  if (mark) h = h.replace(/\[([^\]]+)\]/g, '<span class="verb ' + (art || "") + '">$1</span>').replace(/(\d+)/g, '<span class="zahl">$1</span>');
  else h = h.replace(/[[\]]/g, "");
  return h;
}
function textKarte(saetze, o) {
  o = o || {};
  return '<div class="karte' + (o.mark ? " mark" : "") + '">' + saetze.map(s => '<div class="satz">' + sayBtn(plain(s), true) + '<span class="stxt">' + satzHTML(s, o.mark, o.art) + '</span>'
    + (o.mark && /\[/.test(s) && o.art ? symSVG(o.art) : "") + '</div>').join("") + '</div>';
}

/* ---------- Szenen auswählen ---------- */
const szenen = filter => Object.keys(SZENE).filter(k => !(S.xmasOff && SZENE[k].xmas)).filter(filter || (() => true));
/* Bildfolge oder Bild: a, b passend zur Szene. o.art: "dazu"/"weg"/"sorten"; o.max: Obergrenze; o.text: nur Szenen mit Text */
function fall(o) {
  o = o || {};
  const art = o.art || pick(["dazu", "weg"]);
  const pool = szenen(k => (art === "weg" ? !!SZENE[k].weg && (!o.text || !!TEXT[k].W) : art === "sorten" ? !!SZENE[k].ding2 : true));
  const sz = pick(pool), cap = Math.min(SZENE[sz].max, o.max || 12), bmin = o.bmin || 1;
  let a, b;
  if (art === "weg") { a = rint(Math.max(3, bmin + 1), Math.min(cap, o.amax || 8)); b = rint(bmin, Math.min(a - 1, o.bmax || 4)); }
  else { b = rint(bmin, Math.min(o.bmax || 4, cap - 2)); a = rint(o.amin || 2, Math.max(2, Math.min(o.amax || 7, cap - b))); }
  if (o.ungleich && a === b) return fall(o);
  return { szene: sz, art, a, b, N: pick(NAMEN), ende: art === "weg" ? a - b : a + b };
}

/* ---------- Aufgaben-Bausteine ---------- */
const promptHTML = (text, sym, extra) => (sym || "") + '<span class="ptext">' + text + '</span>' + sayBtn(text) + (extra || "");
const zahlKarte = (x, y, op) => '<span class="gleich">' + x + " " + op + " " + y + '</span>';

/* Rechnung legen: eigene Aufgabe mit Feldern  a op b = c  und Bausteinen. Tauschaufgabe bei Plus zählt. */
function legenTask(spec) {
  /* spec: { a, b, op, c, fixOp } */
  const nums = new Set([spec.a, spec.b, spec.c]);
  [spec.c + 1, spec.c - 1, spec.op === "+" ? Math.abs(spec.a - spec.b) : spec.a + spec.b, spec.b + 1].forEach(n => { if (nums.size < 6 && n > 0) nums.add(n); });
  const pal = [...nums].sort((x, y) => x - y);
  let arr = ["", spec.fixOp ? spec.op : "", "", ""], sel = null;
  function istRichtig(v) {
    const x = +v[0], o = v[1], y = +v[2], z = +v[3];
    return o === spec.op && z === spec.c && ((x === spec.a && y === spec.b) || (o === "+" && x === spec.b && y === spec.a));
  }
  function fehler(v) { return v[1] !== spec.op ? "R" : "Z"; }
  function draw(ctx, loesung) {
    const voll = arr[0] !== "" && arr[1] !== "" && arr[2] !== "" && arr[3] !== "";
    const slot = i => (i === 1 && spec.fixOp) ? '<span class="lfix">' + spec.op + '</span>'
      : '<button class="lslot' + (arr[i] !== "" ? " voll" : "") + (sel === i ? " sel" : "") + '" data-s="' + i + '">' + arr[i] + '</button>';
    ctx.answers.innerHTML = '<div class="leg"><div class="lrow' + (loesung ? " right solution" : "") + '" id="lrow">' + slot(0) + slot(1) + slot(2) + '<span class="lfix">=</span>' + slot(3) + '</div>'
      + (loesung ? "" : '<div class="lpal">' + pal.map(n => '<button class="ans lp" data-n="' + n + '">' + n + '</button>').join("")
        + (spec.fixOp ? "" : '<button class="ans lp op" data-o="+">+</button><button class="ans lp op" data-o="' + MINUS + '">' + MINUS + '</button>') + '</div>'
        + '<div class="legfuss"><button class="bcheck' + (voll ? "" : " off") + '" id="lcheck" aria-label="Fertig">' + ICON.ok + '</button></div>') + '</div>';
    if (loesung) return;
    ctx.answers.querySelectorAll(".lslot").forEach(b => b.onclick = () => { if (ctx.busy()) return; const i = +b.dataset.s; arr[i] = ""; sel = i; draw(ctx); });
    ctx.answers.querySelectorAll(".lp").forEach(b => b.onclick = () => {
      if (ctx.busy()) return;
      if (b.dataset.o) { if (!spec.fixOp) arr[1] = b.dataset.o; }
      else { const freie = [0, 2, 3].filter(i => arr[i] === ""); const i = (sel !== null && sel !== 1 && arr[sel] === "") ? sel : freie[0]; if (i === undefined) return; arr[i] = b.dataset.n; }
      sel = null; draw(ctx);
    });
    $("lcheck").onclick = () => {
      if (ctx.busy() || !voll) return;
      if (istRichtig(arr)) { draw(ctx); ctx.good($("lrow")); }
      else { const e = fehler(arr); ctx.bad($("lrow"), e); if (!ctx.busy()) { arr = ["", spec.fixOp ? spec.op : "", "", ""]; draw(ctx); } }
    };
  }
  return {
    spec,
    render(ctx) { arr = ["", spec.fixOp ? spec.op : "", "", ""]; sel = null; draw(ctx); },
    solution(ctx) { arr = [spec.a, spec.op, spec.b, spec.c].map(String); draw(ctx, true); }
  };
}
const solText = f => '<span class="gleich">' + f.a + " " + (f.op || "+") + " " + f.b + " = " + f.c + '</span>';

/* ---------- A: Handlung verstehen ---------- */
function tA1(art) {
  const f = fall({ art, amax: 6, bmax: 4, max: 10 });
  const ans = ["dazu", "weg"].map(v => ({ v, e: "R", html: symSVG(v) + '<span>' + v + '</span>' + vid(v === "dazu" ? "dazu" : "") }));
  return { prompt: promptHTML("Dazu oder weg?"), show: bildfolgeSVG(f), layout: "duo", answers: ans, answer: f.art,
    hint: { wait: { icon: ICON.eye, ms: 2800, text: "Schau genau: Bild 1 → Bild 2.", show: bildfolgeSVG(f, { geist: true }) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: symSVG(f.art, "sym mini") + f.art } };
}
function reihenSVG(a, e) {   /* zwei Punktreihen zum Vergleichen (1:1) */
  const dot = (i, y, c) => '<circle cx="' + (40 + i * 46) + '" cy="' + y + '" r="17" fill="' + c + '" stroke="#1b1b24" stroke-width="3"/>';
  let h = ""; for (let i = 0; i < a; i++) h += dot(i, 50, "#9fb3d6"); for (let i = 0; i < e; i++) h += dot(i, 120, "#ffd257");
  return '<svg class="vis" viewBox="0 0 ' + (60 + Math.max(a, e) * 46) + ' 170"><text x="4" y="58" font-size="22">1</text><text x="4" y="128" font-size="22">2</text>' + h + '</svg>';
}
function mehrSym(m) { return '<svg class="sym" viewBox="0 0 100 100">' + (m ? '<rect x="14" y="58" width="20" height="30" rx="4" fill="#9fb3d6" stroke="#1b1b24" stroke-width="4"/><rect x="62" y="14" width="20" height="74" rx="4" fill="#ffd257" stroke="#1b1b24" stroke-width="4"/>'
  : '<rect x="14" y="14" width="20" height="74" rx="4" fill="#9fb3d6" stroke="#1b1b24" stroke-width="4"/><rect x="62" y="58" width="20" height="30" rx="4" fill="#ffd257" stroke="#1b1b24" stroke-width="4"/>') + '</svg>'; }
function tA2(art) {
  const f = fall({ art, amax: 6, bmax: 4, max: 10 }), v = f.art === "dazu" ? "mehr" : "weniger";
  return { prompt: promptHTML("Jetzt mehr oder weniger?"), show: bildfolgeSVG(f), layout: "duo",
    answers: [{ v: "mehr", e: "R", html: mehrSym(true) + '<span>mehr</span>' + vid("mehr") }, { v: "weniger", e: "R", html: mehrSym(false) + '<span>weniger</span>' + vid("weniger") }], answer: v,
    hint: { wait: { icon: ICON.eye, ms: 3000, text: "Vergleiche die Reihen.", show: bildfolgeSVG(f) + reihenSVG(f.a, f.ende) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: v } };
}
/* A3: Teile im Bild antippen (Anfang / dazugekommen / weg) */
function tA3() {
  const f = fall({ amax: 6, bmax: 4, max: 10 });
  const typ = pick(["anfang", f.art === "dazu" ? "neu" : "weg"]);
  const text = typ === "anfang" ? "Tippe an: Was war am Anfang da?" : typ === "neu" ? "Tippe an: Was ist dazugekommen?" : "Tippe an: Was ist weg?";
  const soll = new Set();   /* "p|i" */
  if (typ === "anfang") for (let i = 0; i < f.a; i++) soll.add("1|" + i);
  if (typ === "neu") for (let i = f.a; i < f.ende; i++) soll.add("2|" + i);
  if (typ === "weg") for (let i = f.ende; i < f.a; i++) soll.add("1|" + i);
  const keyOf = g => g.closest("[data-p]").dataset.p + "|" + g.dataset.i;
  function wire(ctx) {
    ctx.show.querySelectorAll(".tp").forEach(g => g.onclick = ev => { ev.stopPropagation(); if (ctx.busy()) return; g.classList.toggle("on"); });
  }
  function custom() {
    return {
      soll: [...soll],
      render(ctx) {
        ctx.answers.innerHTML = '<div class="tapfuss"><button class="bcheck" id="tcheck" aria-label="Fertig">' + ICON.ok + '</button></div>';
        wire(ctx);
        $("tcheck").onclick = () => {
          if (ctx.busy()) return;
          const an = new Set([...ctx.show.querySelectorAll(".tp.on")].map(keyOf));
          const ok = an.size === soll.size && [...soll].every(k => an.has(k));
          if (ok) ctx.good($("tcheck")); else { ctx.bad($("tcheck"), "Z"); if (!M.locked) ctx.show.querySelectorAll(".tp.on").forEach(g => g.classList.remove("on")); }
        };
      },
      solution(ctx) { ctx.setShow(bildfolgeSVG(f, { tap: true, geist: true })); ctx.show.querySelectorAll(".tp").forEach(g => { if (soll.has(keyOf(g))) g.classList.add("on"); }); }
    };
  }
  const t = { prompt: promptHTML(text, '<span class="psym">' + ICON.tap + '</span>'), show: bildfolgeSVG(f, { tap: true }), layout: "wide", sol: { text: "" } };
  t.custom = custom();
  t.hint = ctx => { ctx.setShow(bildfolgeSVG(f, { tap: true, geist: true })); ctx.waitHint(ICON.eye, typ === "anfang" ? "Nur Bild 1." : typ === "neu" ? "Die grünen Rahmen sind neu." : "Die roten Rahmen in Bild 2 sind leer.", 2500); wire({ show: $("show"), busy: () => M.locked || $("answers").classList.contains("locked") }); };
  return t;
}

/* ---------- B: Rechnung legen ---------- */
function zaehlHilfe(svg, n, kinds) { return { tap: { show: svg, target: n, text: "Tippe jedes Ding an.", kinds } }; }
function tB1(fixOp) {
  const f = fall({ amax: 7, bmax: 4, max: 12 }), op = f.art === "dazu" ? "+" : MINUS;
  const t = { prompt: promptHTML(fixOp ? "Lege die Zahlen." : "Lege die Rechnung.", symSVG(f.art, "psym")), show: bildfolgeSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op, c: f.ende, fixOp }), sol: { text: solText({ a: f.a, b: f.b, op, c: f.ende }) } };
  if (!fixOp) t.prompt = promptHTML("Lege die Rechnung.");
  t.hint = fixOp ? zaehlHilfe(bildfolgeSVG(f, { tap: true }), f.a + f.ende)
    : { wait: { icon: symSVG(f.art, "sym"), ms: 2800, text: "Dazu oder weg?", show: bildfolgeSVG(f, { geist: true }) } };
  return t;
}
function tB3() {
  const f = fall({ amax: 9, bmax: 5, max: 14, ungleich: true }), op = f.art === "dazu" ? "+" : MINUS;
  const kinds = { a: "", b: '<svg class="sym mini" viewBox="0 0 100 100">' + pfeilSym(f.art) + '</svg>' };
  return { prompt: promptHTML("Lege die Rechnung."), show: einBildSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op, c: f.ende }), hint: zaehlHilfe(einBildSVG(f, { tap: true }), f.a + (f.art === "dazu" ? f.b : 0), kinds),
    sol: { show: einBildSVG(f), text: solText({ a: f.a, b: f.b, op, c: f.ende }) } };
}
function tB4() {
  const f = fall({ art: "sorten", amax: 8, bmax: 6, max: 14 }), c = f.a + f.b;
  return { prompt: promptHTML("Lege die Rechnung."), show: einBildSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op: "+", c }), hint: zaehlHilfe(einBildSVG(f, { tap: true }), c, { a: "1:", b: "2:" }),
    sol: { show: einBildSVG(f), text: solText({ a: f.a, b: f.b, op: "+", c }) } };
}
function tB5() {
  const art = pick(["dazu", "weg", "sorten"]);
  const f = fall({ art, amax: 9, bmax: 4, max: 14, ungleich: true });
  if (art === "dazu" && f.a <= f.b) return tB5();
  const op = art === "weg" ? MINUS : "+", other = op === "+" ? MINUS : "+";
  const zx = pick([f.a + 1, Math.max(1, f.a - 1)]);
  const ans = shuffle([{ v: "ok", html: zahlKarte(f.a, f.b, op) }, { v: "r", e: "R", html: zahlKarte(f.a, f.b, other) }, { v: "z", e: "Z", html: zahlKarte(zx, f.b, op) }]);
  return { prompt: promptHTML("Welche Rechnung passt?"), show: einBildSVG(f), layout: "wide", answers: ans, answer: "ok",
    hint: zaehlHilfe(einBildSVG(f, { tap: true }), f.a + (art === "weg" ? 0 : f.b), { a: "1:", b: "2:" }),
    sol: { text: zahlKarte(f.a, f.b, op) } };
}

/* ---------- C: Wörter und Sätze ---------- */
const WOERTER = [
  { w: "Plätzchen", s: "Plätz-chen", bild: "keks", v: "plaetzchen", g: 1 }, { w: "Kerze", s: "Ker-ze", bild: "kerze", v: "kerze" },
  { w: "Vogel", s: "Vo-gel", bild: "vogel", v: "vogel" }, { w: "Schneemann", s: "Schnee-mann", bild: "schneemann", v: "schneemann" },
  { w: "Schneeball", s: "Schnee-ball", bild: "schneeball" }, { w: "Geschenk", s: "Ge-schenk", bild: "geschenk", v: "geschenk", xmas: 1 },
  { w: "Kugel", s: "Ku-gel", bild: "kugelRot", v: "kugel", xmas: 1 }, { w: "Mütze", s: "Müt-ze", bild: "muetzeRot", v: "muetze" },
  { w: "Schlitten", s: "Schlit-ten", bild: "schlitten", v: "schlitten" }, { w: "Stern", s: "Stern", bild: "stern", v: "stern", g: 1 },
  { w: "Herz", s: "Herz", bild: "herz", v: "herz", g: 1 }, { w: "Lebkuchen", s: "Leb-ku-chen", bild: "lebkuchen", g: 1, xmas: 1 },
  { w: "Handschuh", s: "Hand-schuh", bild: "handschuh", v: "handschuh" }, { w: "Tanne", s: "Tan-ne", bild: "tanne", v: "tanne" },
  { w: "Dose", s: "Do-se", bild: "dose", v: "dose" }
];
const woerter = () => WOERTER.filter(x => !(S.xmasOff && x.xmas));
const silben = x => '<span class="wortbig silben">' + x.s.split("-").map(t => '<span>' + t + '</span>').join("") + '</span>';
function tC1(x) {
  const pool = woerter().filter(y => y !== x && !(x.g && y.g));
  const opts = shuffle([x].concat(shuffle(pool).slice(0, 2)));
  return { prompt: promptHTML("Welches Bild passt?"), show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span> ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>', layout: "grid",
    answers: opts.map(y => ({ v: y.w, e: y === x ? "" : "W", html: dingIMG(y.bild) })), answer: x.w,
    hint: { wait: { icon: ICON.eye, ms: 2500, text: "Lies Silbe für Silbe.", show: '<div class="karte" style="text-align:center">' + silben(x) + ' ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>' } },
    sol: { text: dingIMG(x.bild, "lvimg") + " " + x.w } };
}
const VERBEN = [
  { w: "bekommen", art: "dazu", sz: "muetzen", v: "bekommen" }, { w: "kaufen", art: "dazu", sz: "muetzen", v: "kaufen" },
  { w: "backen", art: "dazu", sz: "plaetzchen", v: "backen" }, { w: "bauen", art: "dazu", sz: "schneemaenner", v: "bauen" },
  { w: "bringen", art: "dazu", sz: "handschuhe", v: "bringen" }, { w: "kommen", art: "dazu", sz: "voegel", v: "kommen" },
  { w: "legen", art: "dazu", sz: "plaetzchen" }, { w: "hängen", art: "dazu", sz: "muetzen", v: "haengen" },
  { w: "essen", art: "weg", sz: "plaetzchen", v: "essen" }, { w: "verlieren", art: "weg", sz: "handschuhe", v: "verlieren" },
  { w: "schmelzen", art: "weg", sz: "schneemaenner" }, { w: "wegfliegen", art: "weg", sz: "voegel", v: "wegfliegen" },
  { w: "ausblasen", art: "weg", sz: "kerzen" }, { w: "zerplatzen", art: "weg", sz: "schneebaelle" },
  { w: "wegnehmen", art: "weg", sz: "muetzen", v: "wegnehmen" }, { w: "herunterfallen", art: "weg", sz: "schneebaelle" }
];
function tC2(x) {
  const f = { szene: x.sz, art: x.art, a: 4, b: 2 };
  return { prompt: promptHTML("Dazu oder weg?"), show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span> ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>', layout: "duo",
    answers: ["dazu", "weg"].map(v => ({ v, e: "R", html: symSVG(v) + '<span>' + v + '</span>' })), answer: x.art,
    hint: { wait: { icon: ICON.eye, ms: 3000, text: "So sieht „" + x.w + "“ aus.", show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span></div>' + bildfolgeSVG(f) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: x.w + " = " + symSVG(x.art, "sym mini") + x.art } };
}
const C3_DINGE = [
  { key: "kerze", pl: "Kerzen" }, { key: "stern", pl: "Sterne", verb: "backt" }, { key: "herz", pl: "Herzen", verb: "backt" },
  { key: "schneemann", pl: "Schneemänner", verb: "baut" }, { key: "schneeball", pl: "Schneebälle", verb: "macht" },
  { key: "vogel", pl: "Vögel", frame: "{a} Vögel sitzen da." }, { key: "geschenk", pl: "Geschenke", xmas: 1 },
  { key: "kugelRot", pl: "Kugeln", xmas: 1 }, { key: "muetzeRot", pl: "Mützen" }, { key: "handschuh", pl: "Handschuhe" }, { key: "lebkuchen", pl: "Lebkuchen", xmas: 1 }
];
function tC3() {
  const pool = C3_DINGE.filter(x => !(S.xmasOff && x.xmas)), x = pick(pool), a = rint(2, 8), N = pick(NAMEN);
  const satz = x.frame ? fill(x.frame, { a, N }) : N + " " + (x.verb || "hat") + " " + a + " " + x.pl + ".";
  const w = pick(pool.filter(y => y !== x)), za = a === 8 ? 7 : pick([a + 1, Math.max(1, a - 1)]);
  const opts = shuffle([{ v: "ok", html: mengeSVG(x.key, a) }, { v: "z", e: "Z", html: mengeSVG(x.key, za) }, { v: "w", e: "W", html: mengeSVG(w.key, a) }]);
  return { prompt: promptHTML("Welches Bild passt?"), show: textKarte([satz]), layout: "wide", answers: opts, answer: "ok",
    hint: { wait: { icon: ICON.eye, ms: 2800, text: "Zahl und Ding:", show: '<div class="karte mark"><div class="satz"><span class="zahl">' + a + '</span> ' + dingIMG(x.key, "lvimg") + ' ' + x.pl + '</div></div>' } },
    sol: { text: a + " " + x.pl } };
}
function tC4() {
  const f = fall({ text: true, amin: 2, amax: 8, bmin: 2, bmax: 5, max: 10, ungleich: true }), T = TEXT[f.szene];
  const zweit = f.art === "dazu" ? T.D : T.W, gegen = f.art === "dazu" ? (T.W || "{N} [nimmt] {b} weg.") : T.D;
  const ok = [fill(T.S, f), fill(zweit, f)], rr = [fill(T.S, f), fill(gegen, f)], zz = [fill(T.S, { a: f.b, b: f.a, N: f.N }), fill(zweit, { a: f.b, b: f.a, N: f.N })];
  const opts = shuffle([{ v: "ok", t: ok }, { v: "r", e: "R", t: rr }, { v: "z", e: "Z", t: zz }]);
  return { prompt: promptHTML("Welcher Text passt?"), show: bildfolgeSVG(f), layout: "wide",
    answers: opts.map(o => ({ v: o.v, e: o.e, html: '<div>' + o.t.map(s => '<div class="satz">' + sayBtn(plain(s), true) + '<span class="stxt">' + satzHTML(s) + '</span></div>').join("") + '</div>' })), answer: "ok",
    hint: { wait: { icon: symSVG(f.art, "sym"), ms: 3000, text: "Wie viele am Anfang? Dazu oder weg?", show: bildfolgeSVG(f, { geist: true }) } },
    sol: { text: ok.map(plain).join(" ") } };
}
/* C5: Text → Rechnung legen (Bild nur in der Hilfe). Feste Vorlagen (R1) und Szenen-Texte */
const R1 = [
  { s: ["Tom hat 6 Kugeln.", "Tom [bekommt] 2 Kugeln."], a: 6, op: "+", b: 2, xmas: 1 },
  { s: ["Mia hat 9 Plätzchen.", "Mia [isst] 3 Plätzchen."], a: 9, op: MINUS, b: 3 },
  { s: ["4 Vögel sitzen am Haus.", "5 Vögel [kommen]."], a: 4, op: "+", b: 5 },
  { s: ["Ali baut 7 Schneebälle.", "2 Schneebälle [zerplatzen]."], a: 7, op: MINUS, b: 2 },
  { s: ["3 Kinder sitzen auf dem Schlitten.", "2 Kinder [steigen auf]."], a: 3, op: "+", b: 2 },
  { s: ["4 Kerzen brennen.", "1 Kerze [geht aus]."], a: 4, op: MINUS, b: 1 },
  { s: ["In der Dose sind 20 Plätzchen.", "Mia [legt] 10 dazu."], a: 20, op: "+", b: 10 },
  { s: ["Der Kalender hat 24 Türchen.", "10 Türchen sind [offen]."], a: 24, op: MINUS, b: 10, xmas: 1 },
  { s: ["Tom hat 50 Cent.", "Tom [kauft] einen Keks für 20 Cent."], a: 50, op: MINUS, b: 20 },
  { s: ["Lea hat 30 Perlen.", "Lea [bekommt] 20 Perlen."], a: 30, op: "+", b: 20 }
];
function tC5(fest) {
  let s, a, b, op, f = null;
  if (fest) { s = fest.s; a = fest.a; b = fest.b; op = fest.op; }
  else { f = fall({ text: true, amin: 2, amax: 9, bmin: 2, bmax: 5, max: 12, ungleich: true }); const T = TEXT[f.szene]; s = [fill(T.S, f), fill(f.art === "dazu" ? T.D : T.W, f)]; a = f.a; b = f.b; op = f.art === "dazu" ? "+" : MINUS; }
  const c = op === "+" ? a + b : a - b, art = op === "+" ? "dazu" : "weg";
  return { prompt: promptHTML("Lies. Lege die Rechnung."), show: textKarte(s), layout: "wide",
    custom: legenTask({ a, b, op, c }),
    hint: { wait: { icon: ICON.eye, ms: 3200, text: "Zahlen und Tunwort", show: textKarte(s, { mark: true, art }) + (f ? bildfolgeSVG(f) : "") } },
    sol: { show: textKarte(s, { mark: true, art }), text: solText({ a, b, op, c }) } };
}

/* ---------- Stufen und Missionen ---------- */
const ico = k => '<image href="' + dingURL(k) + '" x="10" y="10" width="180" height="180"/>';
const icoSym = a => '<g transform="translate(10 10) scale(1.8)">' + pfeilSym(a) + '</g>';
const lvIcons = keys => keys.map(k => '<img class="lvimg" src="' + dingURL(k) + '" alt="">').join("");
const N_TASKS = { a1: 8, a2: 6, a3: 6, b1: 6, b2: 8, c1: 8, c2: 8, b3: 6, b4: 6, c3: 6, c4: 6, b5: 6, c5: 8 };

const APP = {
  id: "textaufgaben-trainer",
  title: "Textaufgaben-Trainer",
  subtitle: "Rechengeschichten im Winter",
  credit: "mit KI erstellt · geprüft: J. Schneider · Zeichnungen: eigene (rough.js, MIT) · Schrift: Andika (SIL OFL)",
  videoCredit: "Gebärdenvideos: Begleit-DVD zu „Grundlagen für die Alltagskommunikation in Deutscher Gebärdensprache“ (H. M. Falke)",
  crownLabel: "Rechengeschichten-Profi",
  hero: () => '<div class="herorow">' + ["stern", "schneemann", "kerze"].map(k => '<img src="' + dingURL(k) + '" alt="">').join("") + '</div>',
  unlockShare: 0.7,
  errTypes: { R: "Rechenart/Handlung", Z: "Zahl/verzählt", W: "Wort verwechselt" },
  levels: [
    { id: "a", marks: "★", label: "Was passiert?", icons: () => lvIcons(["vogel", "vogelFlug"]), missions: ["a1", "a2", "a3"] },
    { id: "b", marks: "1", label: "Zahlen legen", icons: () => lvIcons(["stern"]), missions: ["b1", "b2"] },
    { id: "c", marks: "2", label: "Wörter", icons: () => lvIcons(["muetzeRot"]), missions: ["c1", "c2"] },
    { id: "d", marks: "3", label: "Ein Bild", icons: () => lvIcons(["kerzeAus"]), missions: ["b3", "b4"] },
    { id: "e", marks: "4", label: "Sätze", icons: () => lvIcons(["schneemann"]), missions: ["c3", "c4"] },
    { id: "f", marks: "5", label: "Text und Rechnung", icons: () => lvIcons(["lebkuchen"]), missions: ["b5", "c5"] }
  ],
  missions: {
    a1: { name: "Dazu oder weg?", icon: () => icoSym("dazu") },
    a2: { name: "Mehr oder weniger?", icon: () => '<g transform="translate(10 10) scale(1.8)">' + mehrSym(true).replace(/^<svg[^>]*>|<\/svg>$/g, "") + '</g>' },
    a3: { name: "Was war da?", icon: () => ico("vogel") },
    b1: { name: "Zahlen legen", icon: () => ico("stern") },
    b2: { name: "Plus oder Minus?", icon: () => ico("herz") },
    c1: { name: "Dingwörter", icon: () => ico("muetzeRot") },
    c2: { name: "Tunwörter", icon: () => icoSym("weg") },
    b3: { name: "Ein Bild", icon: () => ico("kerzeAus") },
    b4: { name: "Zwei Sorten", icon: () => ico("kugelBlau") },
    c3: { name: "Ein Satz", icon: () => ico("schneeball") },
    c4: { name: "Zwei Sätze", icon: () => ico("schneemann") },
    b5: { name: "Was passt?", icon: () => ico("geschenk") },
    c5: { name: "Text rechnen", icon: () => ico("lebkuchen") }
  },
  buildTasks(level, mid) {
    const n = N_TASKS[mid] || 6;
    if (!TX.ready) return Array(n).fill(null).map(() => ({}));   /* beim Start nur die Anzahl (Zeichnen erst bei Bedarf) */
    const make = {
      a1: tA1, a2: tA2, a3: tA3, b1: () => tB1(true), b2: () => tB1(false), b3: tB3, b4: tB4, b5: tB5, c3: tC3, c4: tC4
    };
    if (mid === "c1") return shuffle(woerter()).slice(0, n).map(tC1);
    if (mid === "c2") { const d = shuffle(VERBEN.filter(x => x.art === "dazu")).slice(0, n / 2), w = shuffle(VERBEN.filter(x => x.art === "weg")).slice(0, n / 2); return shuffle(d.concat(w)).map(tC2); }
    if (mid === "c5") { const fest = shuffle(R1.filter(x => !(S.xmasOff && x.xmas))).slice(0, 4); const out = fest.map(x => tC5(x)); while (out.length < n) out.push(tC5(null)); return shuffle(out); }
    if (mid === "a1" || mid === "a2") {   /* gleich viele „dazu“ und „weg“, damit Raten nichts bringt */
      const out = []; for (let i = 0; i < n; i++) out.push(make[mid](i % 2 ? "dazu" : "weg")); return shuffle(out);
    }
    return Array(n).fill(null).map(() => make[mid]());
  },
  board: {
    folge: { label: "Dazu oder weg?", cards: () => Array(8).fill(null).map(() => { const f = fall({ amax: 6, bmax: 4, max: 10 }); return { html: bildfolgeSVG(f), reveal: symSVG(f.art) + " " + f.art }; }) },
    verben: { label: "Tunwörter", cards: () => shuffle(VERBEN).map(x => ({ html: '<span class="wortbig">' + x.w + '</span>', reveal: symSVG(x.art) + " " + x.art })) },
    text: { label: "Text und Rechnung", cards: () => shuffle(R1).map(x => ({ html: textKarte(x.s), reveal: solText({ a: x.a, b: x.b, op: x.op, c: x.op === "+" ? x.a + x.b : x.a - x.b }) })) }
  },
  keepOnReset: ["tx", "ttsOff", "xmasOff"],
  teacher: {
    html: () => switchHTML("swTts", "Vorlesen (Lautsprecher-Knöpfe)") + switchHTML("swXmas", "Weihnachtsbilder (Geschenke, Kugeln, Lebkuchen)"),
    wire(root) {
      $("swTts").addEventListener("click", () => { S.ttsOff = !S.ttsOff; save(); renderSwitches(); txBody(); toast(S.ttsOff ? "Vorlesen aus." : "Vorlesen an."); });
      $("swXmas").addEventListener("click", () => { S.xmasOff = !S.xmasOff; save(); renderSwitches(); toast(S.xmasOff ? "Weihnachtsbilder aus." : "Weihnachtsbilder an."); });
    },
    render() { $("swTts").classList.toggle("on", !S.ttsOff); $("swXmas").classList.toggle("on", !S.xmasOff); }
  },
  onScreen(id) { TX.ready = true; txBody(); },
  onMissionDone({ level, mid, errs }) {
    /* Fehlertyp führt zurück: Empfehlung als Karte, nichts wird gesperrt */
    const tipps = [["R", "c2", "c"], ["Z", "a3", "a"], ["W", "c1", "c"]];
    const t = tipps.find(([e, m]) => (errs[e] || 0) >= 2 && m !== mid);
    if (!t || !unlocked(t[2])) return;
    const box = $("doneUnlock"), m = APP.missions[t[1]];
    box.insertAdjacentHTML("beforeend", '<div class="tippkarte"><svg viewBox="0 0 200 200">' + m.icon() + '</svg><span>Tipp: Übe noch einmal<br><b>' + m.name + '</b></span><button class="next" id="tippGo">' + ICON.next + '</button></div>');
    $("tippGo").onclick = () => { S.level = t[2]; save(); go("map"); };
  },
  info: '<p><b>Grundkurs, Bausteine A–C</b> (Version 1, Erprobung EP2): A Handlung verstehen (ohne Zahlen) → B Rechnung legen (Bildfolge, ein Bild, zwei Sorten) → C Wörter und Sätze (Dingwörter, Tunwörter dazu/weg, ein Satz, zwei Sätze, Text → Rechnung). Jeder Schritt bringt genau eine neue Schwierigkeit. Baustein D (Frage) folgt in Version 1b.</p>'
    + '<p><b>Hilfen:</b> Zählhilfe (alles antippen), Vergleich der Bilder (grüne Rahmen = neu, rote = leer), Silben, Markier-Hilfe (Zahlen und Tunwort). Nach dem 1. Fehler erst Hilfe, nach dem 2. die Lösung.</p>'
    + '<p><b>Fehlertypen</b> in der Klassenübersicht: Rechenart/Handlung (dazu und weg verwechselt), Zahl/verzählt, Wort verwechselt. Nach zwei gleichen Fehlern in einer Mission schlägt die App eine passende frühere Mission vor.</p>'
    + '<p><b>Vorlesen</b> nutzt die Sprachausgabe des iPads (ohne Internet). <b>Gebärdenvideos</b> sind zu Beginn aus (LS-Klasse) und lassen sich unten einschalten.</p>'
};

/* Startzustand: Gebärdenvideos aus (LS-Klasse), Vorlesen an */
const _txApply = applyState;
applyState = function (o) { _txApply(o); if (!S.tx) { S.tx = 1; S.vidOff = true; } };
applyState(null);
function txBody() { document.body.classList.toggle("notts", !ttsOk()); }
