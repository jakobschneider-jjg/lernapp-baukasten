/* ==========================================================================
   Lesewerkstatt – Wort-Werkstatt (Strang „Wörter“), bilingual-bimodal
   Verkettung Gebärde ↔ Bild ↔ Schriftwort ↔ Fingeralphabet.
   Inhalt: Wortliste woerter.csv (WORTE, beim Zusammensetzen eingefügt), Zeichnungen src/bilder.js.
   Wortpakete = Stufen nebeneinander (APP.parallel); Lernstand je Wort mit Wiederholung; gestufter Fehlerablauf.
   Videos: Wörterbuchpaket von gebaerdenlernen.de, nur über build.py --videos (nie im Repository).
   ========================================================================== */
const W = {}; WORTE.forEach(x => { W[x.id] = x; });
const PAKETE = []; WORTE.forEach(x => { if (!PAKETE.includes(x.paket)) PAKETE.push(x.paket); });
const paketId = p => p.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]/g, "");
const woerterVon = lid => WORTE.filter(x => paketId(x.paket) === lid).map(x => x.id);
const paketVon = id => paketId(W[id].paket);
const wortVon = id => W[id].w;
const hatVideo = n => vidHas(n) && vidOn();
const PRO_MISSION = 8;

/* ---------- Lernstand je Wort: 0 neu · 1 geübt · 2 sicher (3× richtig ohne Hilfe) · 3 gefestigt (≥ 7 Tage später wieder richtig) ---------- */
const HEUTE = () => Math.floor(Date.now() / 864e5);
function wsVon(st, id) { const m = (st && st.ws) || {}; return m[id] || { s: 0, c: 0, d: 0 }; }
function ws(id) { if (!S.ws || typeof S.ws !== "object") S.ws = {}; return (S.ws[id] = S.ws[id] || { s: 0, c: 0, d: 0 }); }
const faellig = w => w.s === 2 && HEUTE() - w.d >= 7;
function wortErgebnis(t, res) {
  if (!t.wid) return;
  const w = ws(t.wid);
  w.n = (w.n || 0) + 1; if (res === "h") w.h = (w.h || 0) + 1; if (res === "d") w.l = (w.l || 0) + 1;   /* für die Wortübersicht der Lehrkraft */
  if (res === "s") {
    w.c++; if (w.s < 1) w.s = 1;
    if (w.s === 1 && w.c >= 3) { w.s = 2; w.d = HEUTE(); }
    else if (faellig(w)) { w.s = 3; w.d = HEUTE(); }
  } else if (res === "h" || res === "d") { w.c = 0; w.s = Math.max(1, w.s - 1); }
  else if (w.s < 1) w.s = 1;
}
/* Auswahl: zuerst neue und geübte Wörter, dann fällige sichere, dann der Rest (jeweils gemischt) */
function auswahl(ids, n) {
  const rang = id => { const w = ws(id); return (w.s <= 1 ? 0 : faellig(w) ? 2 : 4) + (lesbar(id) ? 0 : anfangBekannt(id) ? .5 : 1); };   /* lesbare Wörter bevorzugt, dann Wörter mit bekanntem Anfangsbuchstaben */
  return shuffle(ids).sort((a, b) => rang(a) - rang(b)).slice(0, n);
}
/* Pakete mit Bild-Code: nur freigeschaltete Pakete kommen in Wiederholen, Buchstaben und „Meine Wörter“ */
const PAKET_OFFEN = id => unlocked(paketId(W[id].paket));
const offeneWorte = () => WORTE.map(x => x.id).filter(PAKET_OFFEN);
function wiederholListe(n) {
  const alle = offeneWorte(), geuebt = alle.filter(id => ws(id).s >= 1);
  const rang = id => { const w = ws(id); return faellig(w) ? 0 : w.s === 1 ? 1 : 2; };
  let l = shuffle(geuebt).sort((a, b) => rang(a) - rang(b)).slice(0, n);
  if (l.length < n) l = l.concat(shuffle(alle.filter(id => !l.includes(id))).slice(0, n - l.length));
  return l;
}

/* ---------- Symbole für die Aufgabenart (keine Schrift nötig) ---------- */
const SYM = {
  hand: '<svg viewBox="0 0 48 48"><path d="M14 44c-4-5-8-12-8-17 0-3 4-4 6-1l4 6V9c0-3 5-3 5 0v13V6c0-3 5-3 5 0v16V8c0-3 5-3 5 0v15-10c0-3 5-3 5 0v18c0 7-3 11-6 13z" fill="#f2c39b" stroke="#1b1b24" stroke-width="2.6" stroke-linejoin="round"/></svg>',
  bild: '<svg viewBox="0 0 48 48"><rect x="4" y="8" width="40" height="32" rx="5" fill="#fffdf6" stroke="#1b1b24" stroke-width="2.6"/><circle cx="34" cy="17" r="4" fill="#ffd257" stroke="#1b1b24" stroke-width="2"/><path d="M8 36l11-13 8 9 5-5 9 9z" fill="#3f8a58" stroke="#1b1b24" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  wort: '<svg viewBox="0 0 48 48"><rect x="2" y="10" width="44" height="28" rx="6" fill="#fffdf6" stroke="#1b1b24" stroke-width="2.6"/><text x="24" y="31" text-anchor="middle" font-size="17" font-family="Andika,sans-serif" fill="#1b1b24">Abc</text></svg>',
  pfeil: '<svg viewBox="0 0 30 48" style="width:26px"><path d="M4 24h20M16 15l9 9-9 9" fill="none" stroke="#1b1b24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fa: '<svg viewBox="0 0 48 48"><path d="M16 44c-4-4-6-9-6-14l2-14c1-3 5-2 5 1v9V7c0-3 5-3 5 0v17l3-15c1-3 5-2 4 1l-3 16 6-10c2-3 6-1 4 2l-7 14c-2 9-6 12-13 12z" fill="#f2c39b" stroke="#1b1b24" stroke-width="2.4" stroke-linejoin="round"/></svg>',
  kreis: '<svg viewBox="0 0 48 48"><path d="M38 24a14 14 0 1 1-5-10.7" fill="none" stroke="#1b1b24" stroke-width="4" stroke-linecap="round"/><path d="M36 6v9h-9" fill="none" stroke="#1b1b24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const innen = svg => svg.replace(/<\/?svg[^>]*>/g, "");
const symZeile = (...teile) => '<span class="pico">' + teile.map(t => SYM[t]).join("") + '</span>';
const bildImg = id => '<img class="tb" src="' + bildURL(id) + '" alt="">';
const bildKarte = id => '<div class="bildkarte">' + bildImg(id) + '</div>';
const lang = id => wortVon(id).length > 9 ? " lang" : "";
const wortGross = id => '<span class="wortgross' + lang(id) + '">' + wortVon(id) + '</span>';
const ikon = (a, b) => '<g transform="translate(10,40) scale(1.9)">' + innen(SYM[a]) + '</g><g transform="translate(100,40) scale(1.9)">' + innen(SYM[b]) + '</g>';

/* ---------- Ablenker: Wörter desselben Pakets ohne Wörter derselben Verwechslungsgruppe; bei Wort-Antworten ähnlich geschriebene (Hund/Huhn/Hase) ---------- */
function aehnlich(a, b) {
  a = a.toLowerCase(); b = b.toLowerCase(); let s = 0;
  if (a[0] === b[0]) s += 3; if (a.slice(0, 2) === b.slice(0, 2)) s += 2;
  s += 2 - Math.min(2, Math.abs(a.length - b.length));
  const m = new Set(a); new Set(b).forEach(c => { if (m.has(c)) s += 1; });
  return s + Math.random() * 1.5;
}
function ablenker(id, nachSchrift) {
  const gr = W[id].gr;   /* Verwechslungsgruppe (Mama/Frau, Hemd/Bluse, Finger/Daumen …): nie gemeinsam als Antworten */
  const rest = woerterVon(paketVon(id)).filter(x => x !== id && !(gr && W[x].gr === gr));
  if (!nachSchrift) return shuffle(rest).slice(0, 3);
  /* Ablenker wachsen mit dem Buchstabenstand: Am Anfang unterscheiden sich die Wörter im (bekannten) Anfangsbuchstaben,
     der Anfangsbuchstabe reicht also zum Lösen. Ab der Hälfte der Löwenzahn-Folge (stand ≥ ABLENKER_SCHWER) werden sie
     schriftähnlich (Hund/Huhn/Hand) – dann muss das Kind das ganze Wort anschauen. */
  const a0 = anfang(wortVon(id));
  if (stand() < ABLENKER_SCHWER) {
    const anders = rest.filter(x => anfang(wortVon(x)) !== a0), bekannt = anders.filter(anfangBekannt);
    const topf = shuffle(bekannt).concat(shuffle(anders.filter(x => !anfangBekannt(x)))).concat(shuffle(rest.filter(x => !anders.includes(x))));
    return topf.slice(0, 3);
  }
  return rest.map(x => [x, aehnlich(wortVon(id), wortVon(x))]).sort((p, q) => q[1] - p[1]).slice(0, 3).map(p => p[0]);
}

const ABLENKER_SCHWER = 20;   /* Index in LZ (Au): etwa die Hälfte der Löwenzahn-Buchstaben */
const anfang = w => faTeile(w)[0];   /* erste Handform des Fingeralphabets (sch, ch, ae … als eine) */
const anfangBekannt = id => faEingefuehrt(anfang(wortVon(id)));
/* Mund-Lupe: Mund-Ausschnitt aus dem Gebärdenvideo (vorläufig, bis eigene Mundbild-Aufnahmen vorliegen) */
const mundLupe = id => hatVideo(W[id].vidMund) ? '<span class="mundlupe">' + signVid(W[id].vidMund, "") + '</span>' : "";

/* ---------- Hilfen (nach dem 2. Fehler Pflicht) ---------- */
function hilfeLangsam(ctx, id) {   /* Gebärde → Bild: Gebärde langsam und noch einmal */
  const v = W[id].vid;
  if (!hatVideo(v)) { ctx.waitHint(ICON.eye, "", 4000); return; }
  const vorher = VF.slow; VF.slow = true;
  ctx.setShow('<div class="zeile">' + signVid(v, "") + mundLupe(id) + '</div>');
  ctx.waitHint(SYM.hand, "Schau die Gebärde langsam an – und auf den Mund.", 6000);
  setTimeout(() => { VF.slow = vorher; if (VF.el) VF.el.playbackRate = vorher ? .5 : 1; }, 6000);
}
function hilfeFinger(ctx, id, oben) {   /* Wort-Aufgaben: das Wort im Fingeralphabet (Brücke Handform → Buchstabe) */
  const v = faVid(wortVon(id)), n = faTeile(wortVon(id)).length;
  if (!hatVideo(v)) { ctx.setShow('<div class="zeile">' + oben + '<span class="anlaut">' + wortVon(id)[0] + '</span></div>'); ctx.waitHint(ICON.eye, "So fängt das Wort an.", 4000); return; }
  ctx.setShow('<div class="zeile">' + oben + signVid(v, "") + mundLupe(id) + '</div>');
  ctx.waitHint(SYM.fa, "Schau das Fingeralphabet an.", Math.max(4000, n * 1100 + 800));
}

/* ---------- Aufgaben ---------- */
function aufgabe(id, art) {
  const loes = { show: '<div class="zeile">' + bildKarte(id) + wortGross(id) + '</div>', text: "" };
  if (art === "zeigen") return {   /* Gebärde → Bild */
    wid: id, prompt: symZeile("hand", "pfeil", "bild"), show: signVid(W[id].vid, wortGross(id)), layout: "grid",
    answers: shuffle([id].concat(ablenker(id, false))).map(x => ({ v: x, html: bildImg(x) })), answer: id,
    hint: ctx => hilfeLangsam(ctx, id), sol: loes
  };
  if (art === "finden") return {   /* Bild + Gebärde → Wort */
    wid: id, prompt: symZeile("bild", "hand", "pfeil", "wort"), show: '<div class="zeile">' + bildKarte(id) + signVid(W[id].vid, "") + '</div>', layout: "names",
    answers: (o => { const kl = o.some(x => lang(x)) ? " lang" : ""; return o.map(x => ({ v: x, html: '<span class="wort' + kl + '">' + wortVon(x) + '</span>' })); })(shuffle([id].concat(ablenker(id, true)))), answer: id,   /* alle Antworten gleich groß: die Schriftgröße verrät nichts */
    hint: ctx => hilfeFinger(ctx, id, bildKarte(id)), sol: loes
  };
  return {   /* Wort → Bild (lesen ohne Gebärde) */
    wid: id, prompt: symZeile("wort", "pfeil", "bild"), show: wortGross(id), layout: "grid",
    answers: shuffle([id].concat(ablenker(id, false))).map(x => ({ v: x, html: bildImg(x) })), answer: id,
    hint: ctx => hilfeFinger(ctx, id, wortGross(id)), sol: loes
  };
}
/* Lernkarten (Rückmeldung Erprobung Kl. 2, 12/2026): Einstieg in jedes Paket, ein Durchgang durch alle Wörter.
   Vorderseite Bild + Gebärde, antippen dreht die Karte: Schriftwort + Fingeralphabet. Ohne Bewertung (t.ansehen),
   ohne Sterne; die Übungen des Pakets öffnen sich, wenn die Karten einmal durchgesehen sind. */
const kartenGesehen = l => !!(((S.prog || {})[l] || {}).karten || {}).done;
function lernkarte(id) {
  return {
    ansehen: true, prompt: symZeile("bild", "hand", "pfeil", "wort"), show: '<div class="zeile">' + bildKarte(id) + signVid(W[id].vid, "") + '</div>', layout: "karte",
    custom: {
      render: ctx => {
        const b = document.createElement("button"); b.className = "ans lkarte"; b.innerHTML = '<span class="lkdreh">' + SYM.wort + '</span>';
        b.onclick = () => {
          if (ctx.busy()) return;
          ctx.answers.innerHTML = '<div class="lkrueck">' + wortGross(id) + signVid(faVid(wortVon(id)), "") + '</div>';
          ctx.good(ctx.answers.firstChild);
        };
        ctx.answers.appendChild(b);
      }
    }
  };
}
function tasksFor(level, mid) {
  if (level === "buchstaben") {
    if (mid === "erkennen") return erkennenAufgaben(PRO_MISSION);
    if (mid === "anfang") return anfangWoerter(PRO_MISSION).map(anfangAufgabe);
    return mid === "legen" ? legeWoerter(LEGE_N).map(legeAufgabe) : haendeAufgaben();
  }
  if (level === "wdh") return wiederholListe(PRO_MISSION).map(id => aufgabe(id, ["zeigen", "finden", "lesen"][Math.floor(Math.random() * 3)]));
  const ids = woerterVon(level);
  if (mid === "karten") return shuffle(ids.slice()).map(lernkarte);   /* alle Wörter des Pakets */
  return auswahl(ids, Math.min(PRO_MISSION, ids.length)).map(id => aufgabe(id, mid));
}


/* ---------- Löwenzahn-Reihenfolge (Fibel der Klassen), Buchstabenstand, Fingeralphabet ---------- */
const LZ = ["m", "a", "i", "o", "p", "t", "l", "h", "f", "u", "r", "n", "s", "e", "d", "k", "w", "ei", "ch", "g", "au", "b", "ie", "ng", "sch", "v", "z", "eu", "j", "ß", "dh", "tz", "ck", "ä", "ü", "ö", "sp/st", "pf", "qu", "c", "y", "x"];
const LZ_NAME = g => g === "dh" ? "Dehnungs-h" : g === "sp/st" ? "Sp/St" : g === "ß" ? "ß" : g.charAt(0).toUpperCase() + g.slice(1);
const VOK = "aeiouäöü";
function lzTeile(wort) {   /* Wort in Löwenzahn-Einheiten zerlegen (sch, ch, ei, au, ie, eu, ng, tz, ck, pf, qu, Sp/St am Anfang, Dehnungs-h) */
  const w = wort.toLowerCase(), out = []; let i = 0;
  while (i < w.length) {
    if (i === 0 && (w.startsWith("sp") || w.startsWith("st"))) { out.push("sp/st"); i += 2; continue; }
    const g = ["sch", "ch", "ei", "au", "äu", "eu", "ie", "ng", "tz", "ck", "pf", "qu"].find(x => w.startsWith(x, i));
    if (g) { if (g === "äu") out.push("ä", "eu"); else out.push(g); i += g.length; continue; }
    const c = w[i];
    if (c === "h" && i > 0 && VOK.includes(w[i - 1]) && (i + 1 === w.length || !VOK.includes(w[i + 1]))) out.push("dh");
    else if (/[a-zäöüß]/.test(c)) out.push(c);
    i++;
  }
  return out;
}
const LZ_GILT = { dh: "h" };   /* Klassenentscheidung: Dehnungs-h gilt schon mit dem H als eingeführt (Kuh, Huhn) */
const lesbarAb = wort => Math.max(...lzTeile(wort).map(g => { const k = LZ.indexOf(LZ_GILT[g] || g); return k < 0 ? 99 : k; }));
const stand = () => (typeof S.bstand === "number" && S.bstand >= 0 && S.bstand < LZ.length) ? S.bstand : LZ.length - 1;
const lesbar = id => lesbarAb(wortVon(id)) <= stand();
/* Fingeralphabet-Zeichen eines Wortes (DGS: SCH und CH sind eigene Handformen) */
function faTeile(wort) {
  const w = wort.toLowerCase(), out = [], um = { "ä": "ae", "ö": "oe", "ü": "ue", "ß": "sz" }; let i = 0;
  while (i < w.length) {
    if (w.startsWith("sch", i)) { out.push("sch"); i += 3; } else if (w.startsWith("ch", i)) { out.push("ch"); i += 2; }
    else { if (/[a-zäöüß]/.test(w[i])) out.push(um[w[i]] || w[i]); i++; }
  }
  return out;
}
const FA_LZ = t => ({ ae: "ä", oe: "ö", ue: "ü", sz: "ß" })[t] || t;   /* Fingeralphabet-Zeichen → Löwenzahn-Einheit */
const faEingefuehrt = t => { const k = LZ.indexOf(FA_LZ(t)); return k >= 0 && k <= stand(); };
const FA_NAME = t => ({ ae: "Ä ä", oe: "Ö ö", ue: "Ü ü", sz: "ß", sch: "Sch sch", ch: "Ch ch" })[t] || (t.toUpperCase() + " " + t);
/* Platzhalter: Standbilder aus den Buchstabenvideos von gebaerdenlernen.de (--images); später eigene Fotos */
const FA_BILD = {
  a: imgSrc("FA_A"), b: imgSrc("FA_B"), c: imgSrc("FA_C"), d: imgSrc("FA_D"), e: imgSrc("FA_E"), f: imgSrc("FA_F"), g: imgSrc("FA_G"), h: imgSrc("FA_H"),
  i: imgSrc("FA_I"), j: imgSrc("FA_J"), k: imgSrc("FA_K"), l: imgSrc("FA_L"), m: imgSrc("FA_M"), n: imgSrc("FA_N"), o: imgSrc("FA_O"), p: imgSrc("FA_P"),
  q: imgSrc("FA_Q"), r: imgSrc("FA_R"), s: imgSrc("FA_S"), t: imgSrc("FA_T"), u: imgSrc("FA_U"), v: imgSrc("FA_V"), w: imgSrc("FA_W"), x: imgSrc("FA_X"),
  y: imgSrc("FA_Y"), z: imgSrc("FA_Z"), ae: imgSrc("FA_AE"), oe: imgSrc("FA_OE"), ue: imgSrc("FA_UE"), sz: imgSrc("FA_SZ"), sch: imgSrc("FA_SCH"), ch: imgSrc("FA_CH")
};
const faKachel = t => FA_BILD[t] ? '<img class="fab" src="' + FA_BILD[t] + '" alt=""><span class="fabl">' + FA_NAME(t) + '</span>' : '<span class="fabx">' + FA_NAME(t) + '</span>';
const FA_ALLE = Object.keys(FA_BILD);
/* Fingeralphabet als Video: Buchstabenclips von gebaerdenlernen.de (--videos), ein Wort = Folge der Clips */
const BU_VID = {
  a: { vid: "BU_A" }, b: { vid: "BU_B" }, c: { vid: "BU_C" }, d: { vid: "BU_D" }, e: { vid: "BU_E" }, f: { vid: "BU_F" }, g: { vid: "BU_G" }, h: { vid: "BU_H" },
  i: { vid: "BU_I" }, j: { vid: "BU_J" }, k: { vid: "BU_K" }, l: { vid: "BU_L" }, m: { vid: "BU_M" }, n: { vid: "BU_N" }, o: { vid: "BU_O" }, p: { vid: "BU_P" },
  q: { vid: "BU_Q" }, r: { vid: "BU_R" }, s: { vid: "BU_S" }, t: { vid: "BU_T" }, u: { vid: "BU_U" }, v: { vid: "BU_V" }, w: { vid: "BU_W" }, x: { vid: "BU_X" },
  y: { vid: "BU_Y" }, z: { vid: "BU_Z" }, ae: { vid: "BU_AE" }, oe: { vid: "BU_OE" }, ue: { vid: "BU_UE" }, sz: { vid: "BU_SZ" }, sch: { vid: "BU_SCH" }, ch: { vid: "BU_CH" }
};
function faVid(wort) { return faTeile(wort).map(t => (BU_VID[t] || {}).vid || "?").join("+"); }

/* Wörter für die Lege-Aufgaben: NUR Wörter, deren Buchstaben alle eingeführt sind (Buchstabenstand).
   Aus allen Paketen, Wörter aus freigeschalteten Paketen zuerst (der Buchstabenstand ist hier das Kriterium, nicht das Thema). */
function legeWoerter(n) {
  const alle = WORTE.map(x => x.id).filter(lesbar), offen = alle.filter(PAKET_OFFEN), zu = alle.filter(id => !PAKET_OFFEN(id));
  const a = auswahl(offen, Math.min(n, offen.length));
  return a.concat(auswahl(zu, Math.min(n - a.length, zu.length)));
}
/* Silben aus eingeführten Buchstaben (Mit den Händen schreiben), wenn es noch zu wenige lesbare Wörter gibt: Ma, Mi, Mo … */
function silben(n) {
  const bis = LZ.slice(0, stand() + 1), vok = ["a", "e", "i", "o", "u"].filter(v => bis.includes(v)), kon = bis.filter(g => g.length === 1 && !VOK.includes(g) && g !== "ß");
  const s = []; kon.forEach(k => vok.forEach(v => s.push(k.toUpperCase() + v)));
  return shuffle(s).slice(0, n);
}
const LEGE_N = 6;
function haendeAufgaben() {
  const w = legeWoerter(LEGE_N);
  return w.map(id => haendeAufgabe(id)).concat(silben(LEGE_N - w.length).map(sb => haendeAufgabe(null, sb)));
}
function legeAufgabe(id) {   /* Bild + Gebärde → Wort aus Buchstaben legen */
  const zeichen = [...wortVon(id)];
  const bekannt = LZ.slice(0, stand() + 1).filter(g => g.length === 1 && g !== "ß");
  const extra = shuffle(bekannt.filter(b => !zeichen.map(z => z.toLowerCase()).includes(b))).slice(0, 3);
  const pal = shuffle([...new Set(zeichen)].concat(extra));
  return {
    wid: id, prompt: symZeile("bild", "hand", "pfeil", "wort"), show: '<div class="zeile">' + bildKarte(id) + signVid(W[id].vid, "") + '</div>', layout: "legen",
    build: {
      n: zeichen.length, answer: zeichen, palette: pal.map(b => ({ v: b, html: '<span class="kb">' + b + '</span>' })),
      view: (arr, o) => '<div class="slots">' + arr.map((v, i) => '<span class="lslot' + (o.sel === i ? " sel" : "") + '" data-slot="' + i + '">' + (v || "") + '</span>').join("") + '</div>'
    },
    hint: ctx => hilfeFinger(ctx, id, bildKarte(id)), sol: { show: '<div class="zeile">' + bildKarte(id) + wortGross(id) + '</div>', text: "" }
  };
}
function haendeAufgabe(id, silbe) {   /* geschriebenes Wort (oder Silbe) → mit Fingeralphabet-Bildern legen */
  const text = id ? wortVon(id) : silbe, z = faTeile(text), gross = id ? wortGross(id) : '<span class="wortgross">' + text + '</span>';
  const extra = shuffle(FA_ALLE.filter(t => faEingefuehrt(t) && !z.includes(t))).slice(0, 3);
  const pal = shuffle([...new Set(z)].concat(extra));
  const t = {
    wid: id || undefined, prompt: symZeile("wort", "pfeil", "fa"), show: gross, layout: "haende",
    build: {
      n: z.length, answer: z, palette: pal.map(x => ({ v: x, html: faKachel(x) })),
      view: (arr, o) => '<div class="slots fa">' + arr.map((v, i) => '<span class="lslot' + (o.sel === i ? " sel" : "") + '" data-slot="' + i + '">' + (v ? faKachel(v) : "") + '</span>').join("") + '</div>'
    },
    sol: { show: id ? '<div class="zeile">' + wortGross(id) + bildKarte(id) + '</div>' : gross, text: "" }
  };
  t.hint = ctx => {   /* Hilfe: Buchstaben unter den Handformen zeigen (bleiben bis zum Ende der Aufgabe) */
    t.layout = "haende mitbuchstaben"; ctx.answers.classList.add("mitbuchstaben");
    ctx.waitHint(SYM.fa, "Unter den Händen stehen jetzt die Buchstaben.", 4000);
  };
  return t;
}
/* Anfangshandform: Bild + Gebärde → mit welcher Handform (welchem Buchstaben) fängt das Wort an?
   Nur Wörter, deren Anfangsbuchstabe eingeführt ist (alle Pakete, freigeschaltete zuerst); Antworten nur eingeführte Buchstaben.
   Antworten sind nur Handformen. Hilfe: das Schriftwort (erster Buchstabe → Handform übersetzen) und die Mund-Lupe;
   das gefingerte Wort wäre schon die Lösung und kommt erst mit der Lösung. */
function anfangWoerter(n) {
  const alle = WORTE.map(x => x.id).filter(anfangBekannt), offen = alle.filter(PAKET_OFFEN), zu = alle.filter(id => !PAKET_OFFEN(id));
  const a = auswahl(offen, Math.min(n, offen.length));
  return a.concat(auswahl(zu, Math.min(n - a.length, zu.length)));
}
const anfangKachel = t => FA_BILD[t] ? '<img class="fab" src="' + FA_BILD[t] + '" alt="">' : '<span class="anfb">' + FA_NAME(t) + '</span>';   /* nur die Handform */
function anfangAufgabe(id) {
  const t0 = anfang(wortVon(id)), bekannt = FA_ALLE.filter(faEingefuehrt).filter(t => t !== t0);
  const andere = shuffle(bekannt).slice(0, 3);
  return {
    prompt: symZeile("bild", "hand", "pfeil", "fa"), show: '<div class="zeile">' + bildKarte(id) + signVid(W[id].vid, "") + '</div>', layout: "anfang grid",
    answers: shuffle([t0].concat(andere)).map(x => ({ v: x, html: anfangKachel(x) })), answer: t0,
    hint: ctx => { ctx.setShow('<div class="zeile">' + wortGross(id) + mundLupe(id) + '</div>'); ctx.waitHint(SYM.wort, "So wird das Wort geschrieben.", 4500); },
    sol: { show: '<div class="zeile">' + wortGross(id) + (FA_BILD[t0] ? '<img class="fagross" src="' + FA_BILD[t0] + '" alt="">' : "") + signVid(faVid(wortVon(id)), "") + '</div>', text: "" }
  };
}
function erkennenAufgaben(n) {   /* Handform → Buchstabe; neu eingeführte Buchstaben kommen öfter */
  const bekannt = FA_ALLE.filter(faEingefuehrt);
  const gewicht = t => 1 + Math.max(0, LZ.indexOf(FA_LZ(t)) - stand() + 5);
  const topf = []; bekannt.forEach(t => { for (let i = 0; i < gewicht(t); i++) topf.push(t); });
  const ziele = []; shuffle(topf).forEach(t => { if (ziele.length < n && !ziele.includes(t)) ziele.push(t); });
  return ziele.map(t => {
    const andere = shuffle(bekannt.filter(x => x !== t)).slice(0, 3);
    const bsp = WORTE.find(x => PAKET_OFFEN(x.id) && faTeile(x.w)[0] === t) || WORTE.find(x => faTeile(x.w)[0] === t);
    return {
      prompt: symZeile("fa", "pfeil", "wort"), show: FA_BILD[t] ? '<img class="fagross" src="' + FA_BILD[t] + '" alt="">' : '<span class="fabx gross">?</span>', layout: "names",
      answers: shuffle([t].concat(andere)).map(x => ({ v: x, html: '<span class="wort">' + FA_NAME(x) + '</span>' })), answer: t,
      hint: ctx => {
        if (bsp) { ctx.setShow('<div class="zeile">' + (FA_BILD[t] ? '<img class="fagross" src="' + FA_BILD[t] + '" alt="">' : "") + bildKarte(bsp.id) + '</div>'); ctx.waitHint(SYM.bild, "Dieses Wort fängt so an.", 4000); return; }
        /* kein Wort mit diesem Anfang in der App: zwei falsche Antworten verschwinden (weniger Auswahl, Lösung bleibt offen) */
        shuffle([...ctx.answers.querySelectorAll(".ans")].filter(b => b.dataset.v !== t)).slice(0, 2).forEach(b => { b.style.visibility = "hidden"; });
        ctx.waitHint(ICON.eye, "Jetzt sind es nur noch zwei.", 3000);
      },
      sol: { show: (FA_BILD[t] ? '<img class="fagross" src="' + FA_BILD[t] + '" alt="">' : "") + '<span class="wortgross">' + FA_NAME(t) + '</span>', text: "" }
    };
  });
}

/* ---------- Extras: Wörter-Lexikon und „Meine Wörter“ ---------- */
function paketReiter(akt) {
  return '<div class="reiter">' + PAKETE.map(p => '<button data-p="' + paketId(p) + '" class="' + (paketId(p) === akt ? "on" : "") + '">' + p + '</button>').join("") + '</div>';
}
function lexikon(el) {
  let pk = paketId(PAKETE[0]), wahl = null, fa = false;
  const zeichne = () => {
    let d = "";
    if (wahl) {
      const v = fa ? faVid(wortVon(wahl)) : W[wahl].vid;
      d = '<div class="lexdetail">' + bildKarte(wahl) + wortGross(wahl)
        + (hatVideo(v) ? signVid(v, "") + '<button class="knopf" id="lexFa">' + (fa ? SYM.hand + " Gebärde" : SYM.fa + " Fingeralphabet") + '</button>' : "") + '</div>';
    }
    el.innerHTML = paketReiter(pk) + d + '<div class="lex">' + woerterVon(pk).map(id => '<button data-k="' + id + '" class="' + (id === wahl ? "on" : "") + '">' + bildImg(id) + wortVon(id) + '</button>').join("") + '</div>';
    el.querySelectorAll(".reiter button").forEach(b => b.onclick = () => { pk = b.dataset.p; wahl = null; fa = false; zeichne(); });
    el.querySelectorAll(".lex button").forEach(b => b.onclick = () => { wahl = b.dataset.k; fa = false; zeichne(); window.scrollTo(0, 0); });
    const f = el.querySelector("#lexFa"); if (f) f.onclick = () => { fa = !fa; zeichne(); };
    vidMountAll(el);
  };
  zeichne();
}
function punkte(s) { let h = ""; for (let i = 1; i <= 3; i++) h += '<i class="' + (i <= s ? "an s" + s : "") + '"></i>'; return '<span class="wsp">' + h + '</span>'; }
function meineWoerter(el) {
  el.innerHTML = PAKETE.filter(p => unlocked(paketId(p))).map(p => '<h3 class="mwkopf">' + p + '</h3><div class="mw">' + woerterVon(paketId(p)).map(id => {
    const s = ws(id).s; return '<div class="mwk' + (s ? "" : " neu") + '" data-w="' + id + '" data-s="' + s + '">' + bildImg(id) + '<b>' + wortVon(id) + '</b>' + punkte(s) + '</div>';
  }).join("") + '</div>').join("") + '<p class="mwleg">' + punkte(1) + ' geübt ' + punkte(2) + ' sicher ' + punkte(3) + ' gefestigt</p>';
}
function zaehle(st) { const n = [0, 0, 0, 0]; WORTE.forEach(x => { const s = wsVon(st, x.id).s; n[s >= 0 && s <= 3 ? s : 0]++; }); return n; }


/* ---------- Freischaltung der Pakete per Bild-Code (Tafel) ----------
   Alle Pakete haben einen Code; die Lehrkraft kann jedes Paket öffnen und schließen. Winter, Weihnachten und Tiere sind zu Beginn offen (PAKETE_START). Neue Pakete: Code hier ergänzen. */
const PAKETE_START = ["winter", "weihnachten", "tiere"];
function paketeStart(st) { if (!st.lwPakete) { PAKETE_START.forEach(id => { st.locksOpen[id] = true; }); st.lwPakete = 1; } }   /* einmalig je Gerät/Kind; danach entscheidet die Lehrkraft */
const CODE_BILDER = ["stern", "herz", "fisch", "hut", "kerze", "auge"];
const PAKET_CODE = { winter: ["kerze", "auge", "hut"], weihnachten: ["stern", "fisch", "auge"], tiere: ["fisch", "stern", "herz"], familie: ["herz", "hut", "auge"], koerper: ["auge", "fisch", "kerze"], kleidung: ["hut", "kerze", "stern"] };
const PAKET_LOCKS = Object.fromEntries(Object.entries(PAKET_CODE).map(([id, code]) => [id, {
  label: "Paket " + PAKETE.find(p => paketId(p) === id), switchLabel: "Paket " + PAKETE.find(p => paketId(p) === id) + " öffnen", missions: [], code,
  keys: CODE_BILDER.map(k => ({ id: k, html: '<img class="codebild" src="' + bildURL(k) + '" alt="">' }))
}]));

/* ---------- Wortübersicht für die Lehrkraft (Klassenübersicht in LearningView) ---------- */
const WS_NAME = ["neu", "geübt", "sicher", "gefestigt"];
function wortUebersicht(box, rows) {
  const kinder = rows.map(r => { let st = null; try { st = r.data ? JSON.parse(r.data) : null; } catch (e) { } return { name: String(r.name || "").trim() || "?", st: st && typeof st === "object" ? st : null }; })
    .filter(k => k.st).sort((a, b) => a.name.localeCompare(b.name, "de"));
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const wrap = mk("div", "wue"); box.appendChild(wrap);
  /* Problemwörter: meiste Hilfen + Lösungen in der Klasse */
  const summe = id => kinder.reduce((a, k) => { const w = wsVon(k.st, id); return { n: a.n + (w.n || 0), h: a.h + (w.h || 0), l: a.l + (w.l || 0) }; }, { n: 0, h: 0, l: 0 });
  const prob = WORTE.map(x => Object.assign({ id: x.id }, summe(x.id))).filter(x => x.h + x.l > 0).sort((a, b) => (b.h + 2 * b.l) - (a.h + 2 * a.l)).slice(0, 8);
  wrap.appendChild(mk("h3", null, "Problemwörter (Hilfe oder Lösung gebraucht, alle Kinder zusammen)"));
  if (!prob.length) wrap.appendChild(mk("p", "wuehint", kinder.length ? "Noch keine: bisher wurde kein Wort mit Hilfe oder Lösung bearbeitet." : "Noch keine Daten."));
  else { const ul = mk("div", "wueprob"); prob.forEach(x => ul.appendChild(mk("span", "wuechip", wortVon(x.id) + ": " + x.h + "× Hilfe, " + x.l + "× Lösung (" + x.n + " Aufgaben)"))); wrap.appendChild(ul); }
  /* Tabelle Wörter × Kinder */
  const det = mk("details", "wuedet"); det.appendChild(mk("summary", null, "Wortübersicht: jedes Wort für jedes Kind (antippen zum Öffnen)")); wrap.appendChild(det);
  const leg = mk("p", "wueleg"); WS_NAME.forEach((n, i) => { const d = mk("span", "wd s" + i); leg.appendChild(d); leg.appendChild(document.createTextNode(" " + n + "  ")); });
  leg.appendChild(document.createTextNode("· Zahl unten = wie oft Hilfe (H) oder Lösung (L)")); det.appendChild(leg);
  const sc = mk("div", "wuescroll"), tb = mk("table", "wuetab"); sc.appendChild(tb); det.appendChild(sc);
  const kopf = mk("tr"); kopf.appendChild(mk("th", null, "Wort")); kinder.forEach(k => kopf.appendChild(mk("th", "wuek", k.name))); kopf.appendChild(mk("th", null, "Klasse")); tb.appendChild(kopf);
  PAKETE.forEach(p => {
    const pr = mk("tr", "wuepak"); const pc = mk("td", null, p); pc.colSpan = kinder.length + 2; pr.appendChild(pc); tb.appendChild(pr);
    woerterVon(paketId(p)).forEach(id => {
      const tr = mk("tr"); tr.appendChild(mk("td", "wuew", wortVon(id)));
      kinder.forEach(k => {
        const w = wsVon(k.st, id), td = mk("td", "wuec"); td.title = WS_NAME[w.s || 0];
        td.appendChild(mk("span", "wd s" + (w.s || 0)));
        if (w.h || w.l) td.appendChild(mk("small", null, (w.h ? "H" + w.h : "") + (w.l ? " L" + w.l : "")));
        tr.appendChild(td);
      });
      const x = summe(id), sum = mk("td", "wuec"); sum.textContent = x.n ? (x.h + x.l) + "/" + x.n : "–"; sum.title = "Hilfe + Lösung / Aufgaben"; tr.appendChild(sum);
      tb.appendChild(tr);
    });
  });
}

const APP = {
  id: "lesewerkstatt",
  title: "Lesewerkstatt",
  subtitle: "Gebärde · Bild · Wort",
  credit: "mit KI erstellt · geprüft: J. Schneider · Prototyp, Nov. 2026 · Zeichnungen: eigene (rough.js, MIT) · Schrift: Andika (SIL OFL)",
  videoCredit: "Gebärden- und Fingeralphabet-Videos: Henrike Maria Bartsch, gebaerdenlernen.de, CC BY-NC-SA 3.0 DE (geschnitten, verkleinert, ohne Ton)",
  crownLabel: "Lese-Profi",
  parallel: true,
  errorFlow: "stufen",
  sterne3: true,   /* Erprobung Dez. 2026: Sterne wie in der Einmaleins-Expedition (Kinder kennen es) */
  errorWait: 5000, waitText: "Schau noch einmal genau.",
  hero: () => '<div class="herorow">' + ["schneemann", "stern", "katze"].map(bildImg).join("") + '</div>',
  levels: PAKETE.map(p => ({ id: paketId(p), marks: "", label: p, lock: PAKET_CODE[paketId(p)] ? paketId(p) : undefined, icons: () => '<span class="lvbild">' + bildImg(woerterVon(paketId(p))[0]) + '</span>', missions: ["karten", "zeigen", "finden", "lesen"] }))
    .concat([{ id: "buchstaben", marks: "", label: "Buchstaben", icons: () => '<span class="lvbild">' + (FA_BILD.a ? '<img class="tb" src="' + FA_BILD.a + '" alt="">' : SYM.fa) + '</span>', missions: ["erkennen", "anfang", "haende", "legen"] }])
    .concat([{ id: "wdh", marks: "", label: "Wiederholen", icons: () => '<span class="lvbild">' + SYM.kreis + '</span>', missions: ["mix"] }]),
  missions: {
    karten: { name: "Lernkarten", icon: () => ikon("bild", "wort") },
    zeigen: { name: "Gebärde → Bild", icon: () => ikon("hand", "bild") },
    finden: { name: "Bild → Wort", icon: () => ikon("bild", "wort") },
    lesen: { name: "Wort → Bild", icon: () => ikon("wort", "bild") },
    erkennen: { name: "Handform → Buchstabe", icon: () => ikon("fa", "wort") },
    legen: { name: "Wort legen", icon: () => ikon("hand", "wort") },
    anfang: { name: "Anfangshandform", icon: () => ikon("bild", "fa") },
    haende: { name: "Mit den Händen schreiben", icon: () => ikon("wort", "fa") },
    mix: { name: "Gemischt", icon: () => '<g transform="translate(40,40) scale(2.5)">' + innen(SYM.kreis) + '</g>' }
  },
  teacher: {
    html: () => '<div class="bstand"><p><b>Buchstabenstand der Klasse (Löwenzahn)</b> – bis einschließlich:</p><div class="bstknoepfe">'
      + LZ.map((g, i) => '<button data-i="' + i + '">' + LZ_NAME(g) + '</button>').join("") + '</div><p class="bstinfo" id="bstInfo"></p></div>',
    wire: root => root.querySelectorAll(".bstknoepfe button").forEach(b => b.addEventListener("click", () => { S.bstand = +b.dataset.i; save(); renderSwitches(); toast("Buchstabenstand: bis " + LZ_NAME(LZ[S.bstand])); })),
    render: root => {
      root.querySelectorAll(".bstknoepfe button").forEach(b => b.classList.toggle("on", +b.dataset.i <= stand()));
      const n = WORTE.filter(x => lesbar(x.id)).length; root.querySelector("#bstInfo").textContent = n + " von " + WORTE.length + " Wörtern sind damit vollständig lesbar (Wort legen und Mit den Händen schreiben nutzen nur diese).";
    }
  },
  keepOnReset: ["bstand"],
  onState: paketeStart,
  sternfrei: ["karten"],
  missionOff: (l, m) => (PAKETE.some(p => paketId(p) === l) && m !== "karten" && !kartenGesehen(l)) || l === "buchstaben" && ((m === "erkennen" && FA_ALLE.filter(faEingefuehrt).length < 2) || (m === "anfang" && (FA_ALLE.filter(faEingefuehrt).length < 2 || !anfangWoerter(1).length)) || (m === "legen" && !legeWoerter(1).length) || (m === "haende" && !haendeAufgaben().length)),
  missionOffText: (l, m) => l === "buchstaben" ? "Mit den eingeführten Buchstaben geht das noch nicht." : "Schau zuerst die Lernkarten an.",
  locks: PAKET_LOCKS,
  classExtra: wortUebersicht,
  buildTasks: tasksFor,
  onTaskResult: wortErgebnis,
  score: st => { const n = zaehle(st); return (n[1] + 2 * n[2] + 3 * n[3]) / (3 * WORTE.length); },
  reached: st => { const n = zaehle(st); return "sicher " + (n[2] + n[3]) + " · davon gefestigt " + n[3] + " · geübt " + n[1] + " (von " + WORTE.length + " Wörtern)"; },
  extras: [
    { id: "meine", label: "Meine Wörter", icon: () => '<image href="' + bildURL("stern") + '" x="10" y="10" width="180" height="180"/>', render: meineWoerter },
    { id: "lexikon", label: "Wörter-Lexikon", icon: () => '<image href="' + bildURL("hase") + '" x="10" y="10" width="180" height="180"/>', render: lexikon }
  ],
  board: Object.fromEntries(PAKETE.map(p => [paketId(p), { label: p + ": Wort lesen", cards: () => shuffle(woerterVon(paketId(p))).map(id => ({ html: '<span class="wortgross tafelwort' + lang(id) + '">' + wortVon(id) + '</span>', reveal: bildKarte(id) })) }])),
  info: '<p><b>Lesewerkstatt</b> (Wort-Werkstatt, Strang „Wörter“). Jedes Wort ist verkettet: Gebärde, Bild, Schriftwort und Fingeralphabet. '
    + 'Wortpakete: ' + PAKETE.map(p => p + " (" + woerterVon(paketId(p)).length + ")").join(", ") + '. Nur Einzahl, nur gut zeichenbare Nomen. '
    + 'Drei Aufgabenarten je Paket: Gebärde → Bild (DGS-Wortschatz), Bild + Gebärde → Wort (Ablenker sind ähnlich geschriebene Wörter), Wort → Bild (Lesen ohne Gebärde). '
    + '„Wiederholen“ mischt geübte und fällige Wörter aus allen Paketen.</p>'
    + '<p><b>Lernstand je Wort:</b> neu → geübt → sicher (dreimal hintereinander richtig ohne Hilfe) → gefestigt (frühestens 7 Tage später wieder richtig). '
    + 'Hilfe oder Lösung setzt ein Wort eine Stufe zurück. Die App wählt zuerst neue und geübte Wörter, dann fällige. Übersicht für das Kind: „Meine Wörter“; '
    + 'in der Klassenübersicht von LearningView steht je Kind, wie viele Wörter sicher sind.</p>'
    + '<p><b>Hilfen:</b> Gebärde → Bild: die Gebärde langsam. Wort-Aufgaben: das Wort im Fingeralphabet. Ohne Videos: der Anfangsbuchstabe.</p>'
    + '<p><b>Buchstaben:</b> Handform → Buchstabe, Wort legen (Bild + Gebärde → Buchstaben) und Mit den Händen schreiben (Wort → Fingeralphabet-Bilder). Grundlage ist die Buchstabenfolge von Löwenzahn (das Dehnungs-h gilt schon mit dem H als bekannt); '
    + 'oben den Stand der Klasse einstellen. Wort legen und Mit den Händen schreiben nutzen nur Wörter, deren Buchstaben alle eingeführt sind (aus allen Paketen, freigeschaltete zuerst); gibt es zu wenige, ergänzt Mit den Händen schreiben Silben aus den eingeführten Buchstaben (Ma, Mi, Mo …). Ohne passendes Wort ist die Mission grau. In den anderen Aufgaben werden lesbare Wörter nur bevorzugt. '
    + 'Fingeralphabet-Bilder: eigene Aufnahmen (J. Schneider); Sch, Ch und ß vorläufig Standbilder aus den Videos von gebaerdenlernen.de. Bewegungsbuchstaben (J, Z, Ä, Ö, Ü) sind als Standbild nur eingeschränkt eindeutig – die Bewegung zeigt das Fingeralphabet-Video.</p>'
    + '<p><b>Hinweis Videos:</b> „Handschuh“ und „Geschenk“ sind im Wörterbuch nur in der Mehrzahl aufgenommen (Mundbild „Handschuhe“, „Geschenke“).</p>'
};
