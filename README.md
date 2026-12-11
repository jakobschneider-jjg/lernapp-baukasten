# Lernapp-Baukasten

Baukasten für kleine Übungs-Apps im Unterricht (iPad, digitale Tafel, LearningView).
Entstanden an einer Förderschule mit dem Förderschwerpunkt Hören und Kommunikation; geeignet für alle Klassen, in denen
Aufgaben **visuell, gebärdenunterstützt und ohne viel Text** funktionieren sollen.

Jede App wird zu **einer einzigen HTML-Datei** gebaut: läuft offline, ohne Server, ohne Anmeldung, und kann in LearningView als
Aufgabe angehängt werden. Dann speichert LearningView den Lernstand jedes Kindes und zeigt der Lehrkraft eine Klassenübersicht.

> mit KI erstellt (Claude) · geprüft: J. Schneider · Lizenz: MIT (nur der Code, siehe unten)

## Was jede App mitbringt

| Baustein | Was er tut |
|---|---|
| Stufen | ★ Start → ● Stufe 1 → ●● Stufe 2 … Die nächste Stufe öffnet sich mit 70 % der Sterne der vorigen. Einmal offen bleibt offen. Optional zusätzlich mit Bild-Code (`levels[i].lock`): Die Stufe öffnet sich erst, wenn die Klasse den Code von der Tafel eingegeben hat. |
| Aufgabenarten | Auswahl (Antwortkarten), Bau-Aufgabe (`build`: Kästchen füllen oder Zellen antippen) und eigene Aufgabe (`custom`: App baut die Antwortfläche selbst, z. B. Mitspielen im Takt). Alle nutzen dieselben Hilfen, Sterne und Wiederholungen. |
| Extra-Bereiche | Freie Flächen ohne Sterne (`extras`), z. B. „Frei bauen“, „Trommeln“, „Das kann ich“-Karte. Knöpfe auf der Startseite. |
| Missionen | Aufgabenreihen mit Fortschrittspunkten, Abzeichen am Ende, Krone bei allen Abzeichen. |
| Hilfen statt Raten | Nach dem 1. Fehler sind die Antworten gesperrt, bis die Hilfe genutzt wurde (Zählhilfe: alles antippen · Wartehilfe: kurz hinschauen). Nach dem 2. Fehler zeigt die App die Lösung, die Aufgabe kommt am Ende ohne Stern noch einmal. |
| Freischalt-Codes | Missionen bleiben gesperrt, bis die Klasse einen Bild-Code eingibt (z. B. erst nach dem Falten in der Stunde). |
| Schiene | Stark reduzierte eigene Spur für ein Kind (z. B. Förderschwerpunkt Geistige Entwicklung), nur auf dessen Gerät eingeschaltet. |
| Gebärdenvideos | `signVid('NAME', ersatz)` zeigt die Frage als kurzes Gebärdenvideo (stumm, Schleife). Antippen öffnet es groß als verschiebbares Fenster mit Pause, Langsam und drei Größen. Schalter im Lehrkraft-Bereich; ohne Video erscheint der Ersatz (z. B. das Gebärdenbild). |
| Tafel | „Klasse gegen Lehrkraft“ mit Kartenstapeln für die digitale Tafel. |
| Lehrkraft-Bereich | „Info“ → Code → Schalter (alle Stufen, Sperren, Schiene, Fortschritt löschen) und die Bild-Codes zum Zeigen an der Tafel. |
| LearningView | Lernstand speichern und laden, Prozentwert auf der Kachel, Klassenübersicht, Einzelansicht, Vorschau. |

## Ordner

```
core/        gemeinsamer Code (nicht pro App ändern)
  base.css     Gestaltung
  ui.js        Hilfsfunktionen, Symbole, sign('WORT'), Konfetti
  lv.js        Zustand + LearningView-Schnittstelle
  game.js      Stufen, Missionen, Aufgaben, Hilfen, Codes
  teacher.js   Lehrkraft-Bereich (Code wird beim Bauen eingesetzt)
  board.js     Tafel-Modus
  classview.js Klassenübersicht / Einzelansicht
  boot.js      Start
  shell.html   HTML-Gerüst
apps/
  beispiel-formen/content.js   Beispiel-App „Formen-Profi“ = Vorlage
  rhythmus/content.js, app.css Rhythmus-Trainer (Tiernotation → Trommelraster, Mitspielen, „Das kann ich“-Karte)
  lesewerkstatt/               Leselern-App „Lesewerkstatt“ (Gebärde ↔ Bild ↔ Wort ↔ Fingeralphabet, Kreidestil, gestufter Fehlerablauf,
                               Lernstand je Wort). Wörter in woerter.csv (Einzahl, Pakete = Stufen), Zeichnungen in src/bilder.js,
                               dann zusammensetzen.py → content.js; Videos: videos_vorbereiten.py --liste woerter.csv --nur-neue
  textaufgaben/                 Textaufgaben-Trainer (Grundkurs Sachrechnen, Kreide-Stil, Vorlesen, Fehlertypen);
                               content.js wird mit textaufgaben/zusammensetzen.py aus src/ erzeugt
  weihnachten-im-stall/          Adventskalender (16 Türen, 4 Lesestufen, eingebetteter Escape Room)
frei/                          Apps ohne Kern und gemeinsame Kreide-Zeichnungen (kreide.js; Personen und Tiere im
                               Stil „Bilderbuch-Kreide“: personen.js, tiere.js – Standard für neue Zeichnungen)
tools/build.py                 baut dist/<app>.html
tools/aufnahmen.py             bettet Vorlese-Aufnahmen (KI-Stimme oder selbst eingesprochen) mit Satzzeiten ein
tests/                         Klicktests (Playwright), LearningView-Nachbau
run_all.sh                     baut die Beispiel-App und führt alle Tests aus
REGELN.md                      Gestaltungs- und Technikregeln
```

## Neue App in 5 Schritten

```bash
cp -r apps/beispiel-formen apps/meine-app        # 1. Vorlage kopieren
# 2. apps/meine-app/content.js anpassen (id, title, Stufen, Missionen, Aufgaben)
python3 tools/build.py apps/meine-app --code 1234 --signs ~/Gebaerden   # 3. bauen
python3 tests/test_learningview.py dist/meine-app.html                  # 4. prüfen (oder eigene Tests)
# 5. dist/meine-app.html in LearningView als Anhang einer Aufgabe hochladen (Abgabeform „keine“)
```

* `--code` – Lehrkraft-Code (4–8 Ziffern). Steht **nur** in der gebauten Datei, nie im Repository.
* `--signs` – **lokaler** Ordner mit Gebärdenbildern `WORT.jpg/.png`. Eingebettet werden nur Wörter, die im Inhalt als
  `sign('WORT')` oder als Feld `sign: "WORT"` vorkommen. Ohne Ordner erscheinen gestrichelte Platzhalter.
* `--images` – **lokaler** Ordner mit lizenzierten App-Bildern `NAME.png` (z. B. Illustrationen mit Erlaubnis des Verlags).
  Eingebettet werden nur Namen, die im Inhalt als `imgSrc('NAME')` vorkommen (PNG mit Transparenz, max. 320 px).
  Fehlt ein Bild, zeigt die App ihre eigene Zeichnung.
* `--videos` – **lokaler** Ordner mit Gebärdenvideos `NAME.mp4/.mov`. Eingebettet werden nur Namen, die im Inhalt als
  `signVid('NAME', …)` vorkommen; build.py verkleinert sie mit ffmpeg auf 640 × 360 ohne Ton (ca. 30–60 KB pro Sekunde).
  Fehlt ein Video, erscheint der Ersatz.
* `--video-size` – Größe der eingebetteten Videos (Standard `640x360`; `360x270` für 4:3-Aufnahmen wie gebaerdenlernen.de).
  Videonamen werden auch aus Feldern `vid: "NAME"` / `vidFa: "NAME"` gelesen (für `signVid(T.vid)` mit Namen aus einer Tabelle).
  Folgen: `signVid('A+B+C')` spielt die eingebetteten Videos A, B, C nacheinander in Schleife (`vidHas(name)` prüft, ob alle da sind) –
  z. B. ein Wort im Fingeralphabet aus 32 Buchstabenclips statt eines eigenen Videos je Wort (Lesewerkstatt: rund 0,05 statt 0,22 MB pro Wort).
* `--no-signs` – Gebärdenfelder ganz weglassen (keine Platzhalter). Für eine **Fassung zum Weitergeben**, die keine
  lizenzierten Bilder enthalten darf.
* `--extern-ok` – externe Quellen (z. B. YouTube) nur melden statt abbrechen. Nur für öffentliche Seiten, nie für LearningView.
* Ergebnis: `dist/<id>.html` (Ordner `dist/` wird nicht eingecheckt).
* **Sicherheitsprüfung** bei jedem Bau: bricht ab, wenn die Datei etwas von fremden Servern lädt (CDN, Google Fonts,
  externe Bilder), Daten wegsendet (`fetch`, `WebSocket`, `sendBeacon` …) oder einen Zugangsschlüssel enthält; warnt bei
  eigenem Browser-Speicher und `postMessage` an `"*"`. Regeln: REGELN.md, „Sicherheit und Datenschutz“.

**Zwei Fassungen einer App** (Beispiel Rhythmus-Trainer):

```bash
# eigene Klassen: lizenzierte Tierbilder + Gebärden
python3 tools/build.py apps/rhythmus --code 1234 --signs ~/Gebaerden --images ~/Tierbilder --out Rhythmus-Trainer_Klasse.html
# zum Weitergeben an Kolleg*innen: eigene Zeichnungen, keine Gebärdenbilder
python3 tools/build.py apps/rhythmus --code 1234 --no-signs --out Rhythmus-Trainer.html
```

Die Quellenzeile (`credit`) kann davon abhängen, was eingebettet ist: `imgSrc('NAME')` liefert `""`, wenn ein Bild fehlt,
`hasSigns()` sagt, ob Gebärdenbilder eingebettet sind.

Voraussetzungen: Python 3, Node.js (Syntaxprüfung), für Tests `pip install playwright && playwright install chromium`.
Optional Pillow (verkleinert Gebärdenbilder auf 360 × 270 px).

## Vertrag: `APP` in `content.js`

```js
const APP = {
  id: "formen-profi",              // a–z, 0–9, -  (Speicherschlüssel, Dateiname)
  title: "Formen-Profi", subtitle: "…", credit: "mit KI erstellt · geprüft: …", crownLabel: "…",
  hero: () => "<svg…>",            // Bild oben auf der Startseite
  unlockShare: 0.7,                // Anteil Sterne für die nächste Stufe
  levels: [ { id, marks: "★", label: "Start", icons: () => "<svg…>", missions: ["namen", …] },
            { id: "s1", …, lock: "k1" }, … ],   // lock (optional): Stufe braucht zusätzlich den Code locks.k1
  track:  { id: "ge", label, switchLabel, missions: [...], startHTML: () => "…" },   // optional
  missions: { namen: { name: "Namen", icon: () => "<svg-Inhalt im 200er-Raster>" }, … },
  buildTasks(levelId, missionId) { return [Aufgabe, …]; },   // bei jedem Start neu (gemischt)
  locks: { muster: { label, switchLabel, missions: ["muster"], code: ["dreieck","kreis","quadrat"],
                     keys: [{ id: "kreis", html: "<svg…>" }, …] } },                 // optional
  board: { namen: { label: "Namen", cards: () => [{ html, reveal }] } },               // optional
  helpLink: t => "https://…/#" + …,  // optional: ?-Knopf öffnet Erklärseite in neuem Tab
  extras: [ { id, label, icon: () => "<svg-Inhalt>", render(el), track: true|false } ],   // optional: freie Bereiche
  onMissionDone({ level, mid, perfect }) { … },   // optional: nach jeder Mission; perfect = alles im 1. Versuch
  info: "<p>…</p>"                   // Erklärung im Lehrkraft-Bereich
};
```

Haken für Apps mit eigenem Aufbau (alle optional, Beispiel: `apps/weihnachten-im-stall`):

* `parallel: true` – Stufen sind Niveaus nebeneinander (keine Sterne-Sperre zwischen den Stufen). Eine Bild-Code-Sperre `levels[i].lock` gilt trotzdem (z. B. Wortpakete erst nach Einführung im Unterricht freischalten, Lesewerkstatt 12/2026).
* `sterne3: true` – je Mission bis zu 3 Sterne nach Anteil ohne Hilfe gelöst (beste Runde): ab 90 % → 3, ab 70 % → 2, sonst 1 (wie Einmaleins-Expedition); Stufensummen, Klassenübersicht und Fertig-Seite zählen diese Sterne.
* `missionOff(level, mid)` – liefert `true`, wenn eine Mission gerade keine Aufgaben hat (z. B. noch kein lesbares Wort): Kachel grau mit Schloss, Tippen zeigt `missionOffText`. Gibt `buildTasks` eine leere Liste zurück, startet die Mission nicht.
* `onState(S)` – wird nach jedem Laden und Zurücksetzen des Lernstands aufgerufen (auch Vorschau und neues Gerät), z. B. um Pakete einmalig zu öffnen.
* `sternfrei: ["mid", …]` – Missionen ohne Sterne (z. B. Lernkarten); erledigt zeigt die Kachel einen Haken. Aufgaben mit `ansehen: true` werden ohne Bewertung, Stern und Statistik abgeschlossen (`ctx.good`). `missionOffText` darf eine Funktion `(level, mid)` sein.
* `renderStart(el)` – eigene Startseite (z. B. Kalender) statt der Stufen-Knöpfe.
* `route(id)` / `onScreen(id)` – Bildschirmwechsel umleiten (z. B. `"map"` auf einen eigenen Bildschirm) und eigene Bildschirme zeichnen.
* `score(S)` – eigener Kachel-Wert (0–1); `reached(S)` – eigener Text in der Spalte „Stand“ der Klassenübersicht.
* `teacher: { html(), wire(root), render(root) }` – eigene Schalter im Lehrkraft-Bereich; `unlockAllLabel`, `keepOnReset: ["level"]`.
* `errorFlow: "stufen"` – **gestufter Fehlerablauf (Erprobung, Nov. 2026)**: 1. Fehler → Zeitbalken (Wartezeit `errorWait`,
  Standard 5 s, im Lehrkraft-Bereich 3/5/8 s), dann neuer Versuch; 2. Fehler → Hilfe ist Pflicht; 3. Fehler → Lösung, kommt am Ende
  nochmal. Stern nur im 1./2. Versuch ohne Hilfe, nichts wird ausgegraut. Bei zwei Antworten und in der Schiene gilt der Standard.
  `waitText` = Text beim Zeitbalken. Ohne `errorFlow` bleibt alles wie bisher.
* `onTaskResult(task, res, tries)` – nach jeder Aufgabe (`res`: "s" Stern, "h" mit Hilfe, "d" Lösung, "r" Wiederholung), z. B. für den Lernstand je Wort.
* `classExtra(box, rows)` – eigener Bereich über der Tabelle der Klassenübersicht (z. B. Klassenhimmel). `rows` kommt von LearningView: Namen nur per `textContent` einsetzen, nichts davon speichern.

### Aufgabe

```js
{
  prompt: sign("ECKE") + " ?",      // kurze Frage, möglichst Gebärde/Bild statt Text
  show: "<svg class='vis'…>",       // was betrachtet wird ("" = nichts)
  layout: "names" | "nums" | "grid" | "wide" | "two",
  answers: [ { v: "4", html: "<span class='num'>4</span>" }, … ],
  answer: "4",                      // v der richtigen Antwort
  hint: …,                          // siehe unten
  sol: { show: "…", text: "…" },    // nach dem 2. Fehler
  goodText: ""                      // optional nach „Richtig!“
}
```

Hilfen (`hint`):

* **Zählhilfe** `{ tap: { show, target, sign, text, kinds } }` – `show` enthält antippbare Elemente
  `<g class="tp" data-k="e">…<circle class="mk" …/></g>`. Antworten bleiben gesperrt, bis `target` Elemente markiert sind.
  `kinds` (optional) zählt getrennt nach `data-k`.
* **Wartehilfe** `{ wait: { icon, text, ms, show, answers } }` – zeigt ggf. anderes Bild/andere Antwortbilder; Antworten
  `ms` Millisekunden gesperrt.
* **eigene Funktion** `hint: ctx => { … }` mit `ctx.setShow`, `ctx.drawAnswers`, `ctx.waitHint`, `ctx.tapHint`.

Bei nur zwei Antworten wird eine falsche nicht ausgegraut (sonst wäre der 2. Versuch geschenkt).

**Fehlertypen (optional):** `APP.errTypes = { R: "Rechenart", Z: "Zahl", … }` und je falscher Antwort ein Typ:
Auswahl `{ v, html, e: "R" }`, Bau-Aufgabe `build.errType(arr)`, eigene Aufgabe `ctx.bad(node, "Z")`. Die App zählt sie je Stufe
in `S.errs` (ohne Wiederholungen am Ende); die Klassenübersicht zeigt die Spalte „häufigster Fehler“, die Einzelansicht die
Summe. `onMissionDone` bekommt zusätzlich `errs` (Zählung dieser Mission), z. B. für eine Übungsempfehlung.

**Gebärdenvideo zur Frage:** `prompt: signVid("FRAGE_ECKEN", sign("ECKE")) + " ?"` – mit eingebettetem Video und
eingeschaltetem Schalter das Video, sonst der Ersatz (zweites Argument). Funktioniert auch in `show`. Eigene Bildschirme
rufen nach dem Zeichnen `vidMountAll(bereich)` auf. Quellenangabe in `APP.videoCredit` (erscheint im Fuß, nur wenn Videos
eingebettet sind). Das Video zeigt die Frage, nicht die Lösung – es ist deshalb immer verfügbar, auch während der Antwortsperre.

Weitere Aufgabenarten (statt `answers`/`answer`):

* **Bau-Aufgabe** `build: { n, answer: [...], view(arr, {sel, solution}) -> HTML mit [data-slot], palette: [{v, html}] | cycle: ["", "x", …] }`
  – `palette`: Kästchen mit Bausteinen füllen (antippen leert ein Kästchen); `cycle`: jedes Antippen schaltet weiter.
  Prüfen über den Haken-Knopf; nach dem 2. Fehler zeigt die App die Lösung im selben Feld.
* **Eigene Aufgabe** `custom: { render(ctx), solution(ctx) }` – `render` baut die Antwortfläche und meldet `ctx.good(node)`
  oder `ctx.bad(node)`; `ctx.busy()` ist wahr, solange eine Hilfe läuft oder die Aufgabe erledigt ist.
  Hilfe (`hint` als Funktion) und Wiederholung am Ende funktionieren wie bei Auswahl-Aufgaben.

## LearningView einrichten

1. Aufgabe anlegen, gebaute HTML-Datei als **Anhang** hochladen, **Abgabeform „keine“**.
2. Aufgabe einmal in der **Vorschau** öffnen → Freigabe für Klassendaten bestätigen.
   Jede neue HTML-Version braucht eine neue Freigabe.
3. Kinder öffnen die Aufgabe; der Lernstand wird automatisch gespeichert (höchstens alle 2,4 s, max. 1 MiB).
4. Lehrkraft: Klassenansicht der Aufgabe → Klassenübersicht (Sterne je Stufe, Abzeichen, Hilfe/Lösung, zuletzt aktiv).

Schnittstelle: <https://learningview.org/embed-api.php>. Die App nimmt nur Nachrichten von `https://learningview.org`
aus dem Elternfenster an und schreibt Namen aus LearningView nur als Text (nie als HTML) in die Tabelle.

## Datenschutz und Lizenzen

* Gespeichert werden nur Sterne, Abzeichen, Schalter, Zähler und ein Zeitstempel – **keine Namen, keine freien Texte,
  keine Fotos**. Namen sieht nur die Lehrkraft in der Klassenübersicht, sie kommen von LearningView.
* **App-Bilder** über `--images` (z. B. Worksheet-Crafter-Illustrationen mit Erlaubnis) gelten wie Gebärdenbilder: nur lokal,
  nie ins Repository, die gebaute Datei nur dort einsetzen, wo die Erlaubnis gilt.
* **Gebärdenbilder** sind meist lizenziert (z. B. © Verlag Karin Kestner: nur für den eigenen Unterricht).
  Sie gehören **nicht** in dieses Repository und nicht in öffentlich geteilte Builds. Deshalb `--signs` mit lokalem Ordner
  und `dist/` in `.gitignore`.
* **Gebärdenvideos** über `--videos` nur lokal: Sie zeigen Personen (Einverständnis für den Einsatz klären) oder stehen
  unter einer Lizenz. Eigene Aufnahmen: nur in den eigenen Klassen bzw. mit Einverständnis der gezeigten Person weitergeben.
  **gebaerdenlernen.de** (einzelne gebärdete Wörter) steht laut Jakob unter **CC BY-NC-SA** (Version und gewünschte
  Namensnennung auf der Seite prüfen): Quelle in `APP.videoCredit` nennen, nicht kommerziell, eine veränderte (verkleinerte,
  geschnittene) Fassung unter derselben Lizenz weitergeben. Auch diese Videos nicht ins Repository – die gebaute Datei ist der Ort.
* Lehrkraft-Codes nie einchecken. Keine Zugangsschlüssel (API, Datenbank) in Apps – alles in der HTML-Datei ist lesbar.
* Die Apps laden nichts nach und senden nichts außer an LearningView (geprüft von `build.py`). Keine echten Schülerdaten
  in Prompts beim Bauen. Details: REGELN.md, „Sicherheit und Datenschutz“.
* Code: MIT-Lizenz (siehe `LICENSE`).

## Tests

```bash
./run_all.sh
```

* `tests/test_lokal.py` – spielt alle Missionen wie ein Kind (Fehler, Hilfe, Lösung, Wiederholung), Freischalt-Code,
  Lehrkraft-Code, Schiene, Löschen, Tafel.
* `tests/test_rhythmus.py <html> <code> [bildordner]` – Klicktest der Rhythmus-App: alle Missionen (auch Mitspielen mit
  getakteten Taps), Codes, Extras, Karte und Sticker, Tafel, Starter-Schiene; Bildschirmfotos in den Bildordner.
* `tests/test_video.py <html> <code>` – Gebärdenvideo: läuft stumm in der Frage, großes Fenster (verschieben, Größe, Pause,
  Langsam), bleibt bei der nächsten Aufgabe, schließt beim Verlassen, Schalter aus → Ersatz, Löschen behält den Schalter.
  run_all.sh erzeugt dafür ein Testbild-Video mit ffmpeg.
* `tests/test_lesewerkstatt.py <html> <code> [bildordner]` – Lesewerkstatt: gestufter Fehlerablauf (Wartezeit, Pflicht-Hilfe,
  Lösung, Sterne), Wartezeit-Schalter, alle Missionen, Lexikon, Tafel, Videos an/aus.
* `tests/test_learningview.py <html>` – für jede App nutzbar (auch ohne Schiene) (wählt selbst Auswahl-Missionen der ersten Stufe):
  nachgebautes LearningView (Herkunft `https://learningview.org`, sandbox-iframe):
  Schüler-Modus, Neuladen, Speicherfehler, Einzelansicht, Klassenübersicht (inkl. HTML in Namen, kaputte Daten,
  abgelehnte Freigabe), Vorschau, keine Antwort, fremde Nachrichten.

Auf dem iPad zusätzlich von Hand prüfen: alle Knöpfe antippen, Lehrkraft-Schalter, Hilfe-Link zweimal öffnen.
