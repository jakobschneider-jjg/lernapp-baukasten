#!/usr/bin/env python3
"""Baut aus core/ + apps/<name>/ EINE eigenständige HTML-Datei (offline, für LearningView/iPad).

Aufruf:
  python3 tools/build.py apps/beispiel-formen --code 0000
  python3 tools/build.py apps/<name> --code 1234 --signs ~/Gebaerden --out ~/Apps/<name>.html

  --code   Lehrkraft-Code (nur Ziffern, 4–8 Stellen). Wird NUR in die gebaute Datei geschrieben,
           nie ins Repository. Ohne --code: Zufallscode, der in der Konsole angezeigt wird.
  --signs  Lokaler Ordner mit Gebärdenbildern (WORT.jpg/.jpeg/.png). Eingebettet werden nur
           Wörter, die im Inhalt als sign('WORT') oder als Feld sign: "WORT" vorkommen. Lizenzierte Bilder (z. B. Kestner)
           gehören NIE ins Repository; dist/ ist deshalb in .gitignore.
  --out    Zieldatei (Standard: dist/<app-id>.html)
  --images Lokaler Ordner mit lizenzierten App-Bildern (NAME.png); eingebettet für imgSrc('NAME'). Nie ins Repository.
  --videos Lokaler Ordner mit Gebärdenvideos (NAME.mp4/.mov); eingebettet für signVid('NAME'), verkleinert auf
           640 × 360 ohne Ton (ffmpeg). Nie ins Repository (Personen im Bild, Lizenzen).
  --video-size  Größe der eingebetteten Videos (Standard 640x360; 360x270 für 4:3-Aufnahmen wie gebaerdenlernen.de)
  --no-signs  Gebärdenfelder ganz weglassen (Fassung zum Weitergeben ohne lizenzierte Gebärdenbilder)

  --extern-ok  externe Quellen nur melden statt abbrechen (nur für öffentliche Seiten, nie für LearningView)

Prüfungen: alle Platzhalter ersetzt, Syntaxprüfung mit node --check, fehlende Gebärden werden gemeldet,
Sicherheitsprüfung (nichts von fremden Servern laden, nichts wegsenden, keine Zugangsschlüssel; REGELN.md).
"""
import argparse, base64, io, json, os, re, secrets, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CORE_JS = ["ui.js", "lv.js", "video.js", "game.js", "teacher.js", "board.js", "classview.js"]  # Reihenfolge wichtig
BOOT_JS = "boot.js"


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def sign_data(path, max_w=360, max_h=270, q=72):
    """Bild verkleinern und als JPEG-Daten-URI zurückgeben (Pillow, falls vorhanden)."""
    try:
        from PIL import Image
        im = Image.open(path).convert("RGB")
        im.thumbnail((max_w, max_h))
        b = io.BytesIO(); im.save(b, "JPEG", quality=q, optimize=True)
        return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
    except ImportError:
        ext = os.path.splitext(path)[1].lower().lstrip(".")
        mime = "image/png" if ext == "png" else "image/jpeg"
        return "data:%s;base64,%s" % (mime, base64.b64encode(open(path, "rb").read()).decode())


def image_data(path, max_side=320):
    """App-Bild als PNG (Transparenz bleibt) verkleinern und als Daten-URI zurückgeben."""
    try:
        from PIL import Image
        im = Image.open(path)
        if path.lower().endswith((".jpg", ".jpeg")):   # Fotos ohne Transparenz: als JPEG (deutlich kleiner)
            im = im.convert("RGB"); im.thumbnail((max_side, max_side))
            b = io.BytesIO(); im.save(b, "JPEG", quality=80, optimize=True)
            return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
        im = im.convert("RGBA")
        im.thumbnail((max_side, max_side))
        b = io.BytesIO(); im.save(b, "PNG", optimize=True)
        return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()
    except ImportError:
        return "data:image/png;base64," + base64.b64encode(open(path, "rb").read()).decode()

def find_sign(folder, word):
    for name in sorted(os.listdir(folder)):
        stem, ext = os.path.splitext(name)
        if stem.upper() == word.upper() and ext.lower() in (".jpg", ".jpeg", ".png"):
            return os.path.join(folder, name)
    return None


def find_video(folder, word):
    for name in os.listdir(folder):
        stem, ext = os.path.splitext(name)
        if stem.upper() == word.upper() and ext.lower() in (".mp4", ".mov", ".m4v"):
            return os.path.join(folder, name)
    return None


def video_data(path, size="640x360"):
    """Video auf size (Standard 640×360) ohne Ton verkleinern (H.264, CRF 26) und als data:-URL zurückgeben."""
    vw, vh = size.split("x")
    with tempfile.TemporaryDirectory() as t:
        o = os.path.join(t, "v.mp4")
        try:
            vf = "scale=%s:%s:force_original_aspect_ratio=decrease,pad=%s:%s:(ow-iw)/2:(oh-ih)/2,fps=30" % (vw, vh, vw, vh)
            try:   # kleinere Videos (z. B. Mund-Ausschnitte 240 × 160) nicht hochrechnen und nicht auf das Zielformat auffüllen
                iw, ih = [int(x) for x in subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", path],
                                                          capture_output=True, text=True).stdout.strip().split("x")[:2]]
                if iw <= int(vw) and ih <= int(vh) and (iw, ih) != (int(vw), int(vh)): vf = "fps=30"
            except (ValueError, FileNotFoundError):
                pass
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-an", "-vf", vf,
                            "-c:v", "libx264", "-profile:v", "main", "-level", "3.1", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "26",
                            "-movflags", "+faststart", o], check=True)
        except FileNotFoundError:
            sys.exit("Fehler: ffmpeg wird für --videos gebraucht.")
        return "data:video/mp4;base64," + base64.b64encode(open(o, "rb").read()).decode()


_Q = r"""\\?["']?"""  # Anführungszeichen, auch maskiert in JS-Zeichenketten
EXTERN = [  # (Muster, Beschreibung): lädt etwas von fremden Servern nach oder sendet Daten weg
    (r"<(?:script|iframe|img|audio|video|source|track|embed|object|link)\b[^>]*?\b(?:src|href|data|srcset|poster)\s*=\s*" + _Q + r"(?:https?:)?//",
     "Element lädt eine fremde Adresse"),
    (r"url\(\s*" + _Q + r"(?:https?:)?//", "CSS url() mit fremder Adresse"),
    (r"@import\b", "CSS @import"),
    (r"\.(?:src|href)\s*=\s*" + _Q + r"(?:https?:)?//", "Quelle per Skript auf fremde Adresse gesetzt"),
    (r"\bfetch\s*\(", "fetch()"),
    (r"\bnew\s+(?:XMLHttpRequest|WebSocket|EventSource|Worker|SharedWorker)\b", "Netzwerk-/Worker-Verbindung"),
    (r"\b(?:sendBeacon|importScripts)\s*\(", "sendBeacon/importScripts"),
]
# postMessage an '*' ist nur für einen eigenen eingebetteten Rahmen (srcdoc) vertretbar: dann prüft der Empfänger e.source.
STERN_PM = r"postMessage\([^;]{0,200}?,\s*" + _Q + r"\*" + _Q + r"\s*\)"
GEHEIM = [  # typische Zugangsschlüssel: haben in einer HTML-Datei nichts zu suchen (jeder kann sie lesen)
    (r"\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}", "API-Schlüssel (sk-…)"),
    (r"\bAIza[0-9A-Za-z_-]{35}\b", "Google-API-Schlüssel"),
    (r"\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}", "GitHub-Token"),
    (r"xi-api-key|service_role|SUPABASE_[A-Z_]*KEY", "Dienst-Schlüssel (ElevenLabs/Supabase)"),
    (r"\beyJhbGciOi[A-Za-z0-9_-]{10,}", "Token (JWT)"),
    (r"-----BEGIN [A-Z ]*PRIVATE KEY-----", "privater Schlüssel"),
]


def sicherheitspruefung(html, content, extern_ok=False):
    """Regeln „Sicherheit und Datenschutz“ (REGELN.md): nichts nachladen, nichts wegsenden, keine Schlüssel.
    Bricht bei Fehlern ab; --extern-ok macht aus Nachlade-Fehlern Warnungen (nur für öffentliche Seiten, nie für LearningView)."""
    t = re.sub(r"data:[a-z0-9/+.-]+;base64,[A-Za-z0-9+/=]+", "data:", html)  # eingebettete Daten überspringen
    fehler, warn = [], []
    for pat, was in EXTERN:
        for m in re.finditer(pat, t, flags=re.I):
            (warn if extern_ok else fehler).append("%s: …%s…" % (was, t[max(0, m.start() - 40):m.end() + 40].replace("\n", " ")))
    if re.search(STERN_PM, t):
        warn.append("postMessage an '*': nur für einen eigenen eingebetteten Rahmen (srcdoc) mit Prüfung von e.source beim "
                    "Empfänger, nur Lerndaten senden. An LearningView immer mit https://learningview.org.")
    for pat, was in GEHEIM:
        if re.search(pat, t):
            fehler.append(was + " in der Datei gefunden")
    c = re.sub(r"/\*.*?\*/", "", content, flags=re.S)
    if re.search(r"\b(?:localStorage|sessionStorage)\b", c):
        warn.append("content.js nutzt localStorage/sessionStorage selbst: Schlüssel mit \"lernapp-\" + APP.id beginnen, "
                    "nur Lerndaten speichern (geteilte iPads, gemeinsame Domain).")
    if re.search(r"\b(?:getClassStudents|getSelectedStudent)\b|\.(?:name|surname)\b[^;\n]{0,60}innerHTML", c):
        warn.append("content.js verarbeitet Namen aus LearningView: nur per textContent ausgeben, nie speichern.")
    hosts = sorted(set(h.lower() for h in re.findall(r"https?://([A-Za-z0-9.-]+\.[A-Za-z]{2,})", t))
                   - {"www.w3.org", "learningview.org"})
    for w in warn:
        print("Warnung (Sicherheit):", w)
    if hosts:
        print("Hinweis: Adressen in der Datei (erlaubt nur als Link oder Quellenangabe):", ", ".join(hosts))
    if fehler:
        sys.exit("Sicherheitsprüfung nicht bestanden (REGELN.md, „Sicherheit und Datenschutz“):\n  - "
                 + "\n  - ".join(fehler[:12]) + ("\n  … und %d weitere" % (len(fehler) - 12) if len(fehler) > 12 else ""))
    print("Sicherheitsprüfung: bestanden" + (" (externe Quellen erlaubt: --extern-ok)" if extern_ok and warn else ""))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("app", help="Ordner der App, z. B. apps/beispiel-formen")
    ap.add_argument("--code", help="Lehrkraft-Code (Ziffern)")
    ap.add_argument("--signs", help="lokaler Ordner mit Gebärdenbildern")
    ap.add_argument("--out", help="Zieldatei")
    ap.add_argument("--images", help="lokaler Ordner mit lizenzierten App-Bildern (NAME.png), eingebettet für imgSrc('NAME')")
    ap.add_argument("--videos", help="lokaler Ordner mit Gebärdenvideos (NAME.mp4/.mov), eingebettet für signVid('NAME') – verkleinert auf 640×360, ohne Ton")
    ap.add_argument("--video-size", default="640x360", help="Größe der eingebetteten Videos, z. B. 360x270 für 4:3-Aufnahmen (Standard 640x360)")
    ap.add_argument("--no-signs", action="store_true", help="Gebärdenfelder ganz weglassen (z. B. Fassung zum Weitergeben)")
    ap.add_argument("--extern-ok", action="store_true", help="externe Quellen (z. B. YouTube) nur warnen statt abbrechen – nur für öffentliche Seiten, nie für LearningView")
    a = ap.parse_args()

    app_dir = os.path.abspath(a.app)
    content = read(os.path.join(app_dir, "content.js"))
    m = re.search(r'id:\s*"([a-z0-9-]+)"', content)
    if not m:
        sys.exit("Fehler: In content.js fehlt APP.id (nur a–z, 0–9, -).")
    app_id = m.group(1)
    t = re.search(r'title:\s*"([^"]+)"', content)
    title = t.group(1) if t else app_id

    code = a.code
    if code is None:
        code = "".join(secrets.choice("0123456789") for _ in range(4))
        print("Hinweis: kein --code angegeben. Zufälliger Lehrkraft-Code:", code)
    if not re.fullmatch(r"\d{2,4}x\d{2,4}", a.video_size):
        sys.exit("Fehler: --video-size muss die Form BREITExHÖHE haben, z. B. 360x270.")
    if not re.fullmatch(r"\d{4,8}", code):
        sys.exit("Fehler: --code muss aus 4–8 Ziffern bestehen.")

    css = read(os.path.join(ROOT, "core", "base.css"))
    extra_css = os.path.join(app_dir, "app.css")
    if os.path.exists(extra_css):
        css += "\n/* ---- app.css ---- */\n" + read(extra_css)

    js_parts = ["/* ---- core/%s ---- */\n%s" % (n, read(os.path.join(ROOT, "core", n))) for n in CORE_JS]
    js_parts.append("/* ---- %s/content.js ---- */\n%s" % (os.path.basename(app_dir), content))
    js_parts.append("/* ---- core/%s ---- */\n%s" % (BOOT_JS, read(os.path.join(ROOT, "core", BOOT_JS))))
    js = "\n".join(js_parts)
    if js.count("__TEACH_CODE__") != 1:
        sys.exit("Fehler: Platzhalter __TEACH_CODE__ muss genau einmal vorkommen (core/teacher.js).")
    js = js.replace("__TEACH_CODE__", code)

    # Gebärden-Wörter: sign('WORT') direkt oder als Feld sign: "WORT" (für sign(F[x].sign)); Kommentare zählen nicht
    scan = re.sub(r"/\*.*?\*/", "", content, flags=re.S)
    words = sorted(set(re.findall(r"sign\(\s*[\"']([A-Z0-9_ÄÖÜ]+)[\"']", scan)) | set(re.findall(r"\bsign:\s*[\"']([A-Z0-9_ÄÖÜ]+)[\"']", scan)))
    signs, missing = {}, []
    if a.signs:
        folder = os.path.expanduser(a.signs)
        for w in words:
            p = find_sign(folder, w)
            if p: signs[w] = sign_data(p)
            else: missing.append(w)
    else:
        missing = words
    if a.no_signs:
        signs, missing = {}, []
    # App-Bilder (z. B. lizenzierte Illustrationen): imgSrc('NAME') im Inhalt; PNG mit Transparenz, max. 320 px
    inames = sorted(set(re.findall(r"imgSrc\(\s*[\"']([A-Z0-9_ÄÖÜ]+)[\"']", scan)))
    images, imissing = {}, []
    if a.images:
        folder = os.path.expanduser(a.images)
        for w in inames:
            p = find_sign(folder, w)
            if p: images[w] = image_data(p)
            else: imissing.append(w)
    # Gebärdenvideos: signVid('NAME') im Inhalt; nur mit --videos aus lokalem Ordner (nie im Repository)
    # auch als Feld vid: "NAME" / vidXyz: "NAME" (für signVid(T.vid) mit Namen aus einer Tabelle)
    vnames = sorted(set(re.findall(r"signVid\(\s*[\"']([A-Z0-9_ÄÖÜ]+)[\"']", scan)) | set(re.findall(r"\bvid\w*:\s*[\"']([A-Z0-9_ÄÖÜ]+)[\"']", scan)))
    videos, vmissing = {}, []
    if a.videos:
        folder = os.path.expanduser(a.videos)
        for w in vnames:
            p = find_video(folder, w)
            if p: videos[w] = video_data(p, a.video_size)
            else: vmissing.append(w)
    signs_js = "const VIDEOS=" + json.dumps(videos) + ";" + "const SIGNS=" + json.dumps(signs, ensure_ascii=False) + ";const SIGNS_OFF=" + ("true" if a.no_signs else "false") + ";const IMAGES=" + json.dumps(images, ensure_ascii=False) + ";"

    html = read(os.path.join(ROOT, "core", "shell.html"))
    for k, v in (("{{TITLE}}", title), ("{{CSS}}", css), ("{{SIGNS}}", signs_js), ("{{JS}}", js)):
        html = html.replace(k, v)
    if re.search(r"\{\{[A-Z]+\}\}", html):
        sys.exit("Fehler: nicht ersetzter Platzhalter in shell.html.")

    # Syntaxprüfung (fängt z. B. '//'-Kommentare in einzeiligem Code ab)
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(signs_js + "\n" + js); tmp = f.name
    try:
        r = subprocess.run(["node", "--check", tmp], capture_output=True, text=True)
        if r.returncode != 0:
            sys.exit("Syntaxfehler im JavaScript:\n" + r.stderr)
    except FileNotFoundError:
        print("Warnung: node nicht gefunden – Syntaxprüfung übersprungen.")
    finally:
        os.unlink(tmp)

    sicherheitspruefung(html, content, a.extern_ok)

    out = a.out or os.path.join(ROOT, "dist", app_id + ".html")
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print("Gebaut:", out, "(%d KB)" % (len(html.encode()) // 1024))
    print("Gebärden eingebettet: %d · Platzhalter: %d%s" % (len(signs), len(missing), (" (" + ", ".join(missing) + ")") if missing else "") + (" · Gebärdenfelder aus" if a.no_signs else ""))
    if a.videos or vnames:
        print("Gebärdenvideos eingebettet: %d%s" % (len(videos), (" · fehlen: " + ", ".join(vmissing)) if vmissing else "") + ("" if a.videos else " (ohne --videos: Ersatz wird gezeigt)"))
    if a.images or inames:
        print("App-Bilder eingebettet: %d%s" % (len(images), (" · fehlen: " + ", ".join(imissing)) if imissing else "") + ("" if a.images else " (ohne --images: eigene Zeichnungen)"))


if __name__ == "__main__":
    main()
