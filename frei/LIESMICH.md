# Freie Apps (ohne Baukasten-Kern)

Apps, die eine eigene Struktur brauchen (z. B. Escape Room mit Räumen und Schlössern statt Stufen und Missionen).

* `kreide.js` – gemeinsame Zeichnungen im Kreide-Stil (Kinderzeichnung mit Wachsmalkreide): Farben `C`, Zeichenhilfe `Z(ctx)`,
  Papierkorn, Szenen, Gegenstände. Gezeichnet mit `rough.js` (MIT, © Preet Shihn, siehe `rough-LICENSE.txt`).
* `personen.js` – Personen im Stil **„Bilderbuch-Kreide“** (Standard seit 04.12.2026, von Jakob aus drei Vorschlägen gewählt).
  Ersetzt die einfachen Personen und Gesichter aus `kreide.js` mit gleichen Aufrufen. Immer direkt nach `kreide.js` einbinden.
* `tiere.js` – Tiere (Pferd, Kuh, Huhn, Schaf, Hund, Maus) im selben Stil; direkt nach `personen.js` einbinden.

Reihenfolge beim Zusammensetzen: `rough.js` → `kreide.js` → `personen.js` → `tiere.js` → Inhalt der App.

### Stil „Bilderbuch-Kreide“ (für alle neuen Zeichnungen von Personen und Tieren)

* Wachsmalkreide wie bisher: Schraffur (`hachure`), leicht wackelige Kontur in `C.ink`, Papierkorn, gleiche Farben `C`.
* **Personen:** Raster von 100 Einheiten (Fuß bis Scheitel), realistische Proportionen; Arme mit Ärmeln und Händen in Posen
  (`unten`, `vor`, `aus`, `hoch`, `becher`, `wiege`, `stab`); Kleidung mit Formen (Rock oder Hose, Schuhe, Tuch, Mütze);
  Gesicht mit Ohren, Nase, Wangen, Brauen und Augen mit Glanzpunkt (`zu` = geschlossen). Aufrufe: `FIG.frau`, `frauMit`, `mann`,
  `mannMitLaterne`, `mutter`, `kind`, `hirte`, `baby`, `frauLiegt`.
* **Tiere:** Körperformen statt Ellipsen, Beine mit Gelenken und Hufen, Mähne, Ohren, Schatten-Schraffur, Augen mit Glanzpunkt.
  Aufrufe: `FIG.pferd`, `kuh`, `huhn`, `schaf`, `hund`, `maus` (x, y = Mitte unten, Blick nach rechts).
* Neue Figuren im gleichen Raster und mit denselben Hilfen (`rahmen`, `gesichtB`, `arm` bzw. `T`) bauen, nicht mehr im alten
  einfachen Stil. Nur eigene Zeichnungen, keine bekannten Figuren.
* Bestehende Apps (z. B. `apps/textaufgaben`, eigene Zeichnungen in `src/zeichnungen.js`) müssen nicht nachgezogen werden;
  bei einer größeren Überarbeitung auf diesen Stil umstellen.

* `licht-fuer-den-stall/` – Escape Room „Ein Licht für den Stall“ (6 Stationen + Finale, 4 Lesestufen, Guckkasten mit
  Parallaxe, Laternenlicht, LearningView-Schnittstelle).
  Bauen: `python3 frei/licht-fuer-den-stall/bauen.py --code <Code>`; Tests: `tests/test_klick.py <Stufe> "" <html>`,
  Eingebettete Fassung für den Adventskalender `apps/weihnachten-im-stall`: `bauen.py --eingebettet` (ohne Lehrkraft-Bereich und LearningView; der Kalender lädt sie als `srcdoc`-Rahmen, gibt Stufe, Stand und offene Stationen per `postMessage` mit und speichert selbst). Tür 4: Stationen 1+2 · Tür 9: 3 · Tür 14: 4+5 · Tür 16: 6+Finale.
  `tests/test_learningview.py <html>`.

mit KI erstellt (Claude) · geprüft: J. Schneider
