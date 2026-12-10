#!/usr/bin/env python3
"""Bereitet Videos aus dem Wörterbuchpaket von gebaerdenlernen.de für die Lesewerkstatt vor (lokal, nie ins Repository).

  python3 apps/lesewerkstatt/videos_vorbereiten.py --quelle "<…>/Gebaerden/video" --ziel ~/lw-videos --liste apps/lesewerkstatt/woerter.csv
  python3 apps/lesewerkstatt/videos_vorbereiten.py --quelle "<…>/Gebaerden/video" --ziel ~/lw-videos hund katze   (einzelne Wörter)

Mit --liste: Spalten id, wort, video der Wortliste (Video = Dateiname im Paket, Fingeralphabet = das geschriebene Wort).
Im Zielordner entstehen:
  HUND.mp4     je Wort die Gebärde, auf die Bewegung zugeschnitten (Ruhe vorher/nachher weg), 360 × 270, ohne Ton
  MUND_HUND.mp4 je Wort der Mund-Ausschnitt (Mund-Lupe, 240 × 160): Gesicht per OpenCV gefunden, gleiche Zeit wie
               die Gebärde, etwas länger (das Mundbild läuft oft nach); vorläufig, bis eigene Mundbild-Aufnahmen vorliegen
  BU_A.mp4 …   einmalig die 32 Buchstaben des Fingeralphabets (a.mp4 …, sch.mp4, ch.mp4, ae/oe/ue, sz), auf die
               gehaltene Handform gekürzt und auf Hand und Gesicht zugeschnitten. Die App spielt ein Wort im
               Fingeralphabet als Folge dieser Clips ab (signVid('BU_H+BU_U+BU_N+BU_D')) – kein eigenes Video je Wort.
Dann bauen mit:  tools/build.py apps/lesewerkstatt --videos ~/lw-videos --video-size 360x270 …

Erkennung (an den Aufnahmen von gebaerdenlernen.de eingestellt, Nov. 2026):
  Wort: Bewegung von Bild zu Bild (Abstand 2 Bilder); Anfang/Ende = erstes/letztes Bild über 15 % des Höchstwerts.
  Buchstabe: Hand im Ausschnitt neben dem Kinn (x 100–340, y 80–260 bei 640 × 480); längster Abschnitt über 50 %.
Braucht ffmpeg und numpy. Lizenz der Videos: CC BY-NC-SA 3.0 DE (Henrike Maria Falke, gebaerdenlernen.de) – Quelle in der App nennen.
"""
import argparse, os, subprocess
import numpy as np

FPS = 25
HAND = (100, 80, 240, 180)   # x, y, b, h im Original 640 × 480
ENC = ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", "-an", "-r", str(FPS)]


def grau(pfad, vf, b, h):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", pfad, "-vf", vf + ",scale=%d:%d,format=gray" % (b, h), "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, np.uint8).reshape(-1, h, b).astype(np.float32)


def wort_abschnitt(pfad):
    a = grau(pfad, "null", 128, 96)
    d = np.r_[0, 0, (np.abs(a[2:] - a[:-2]) > 20).reshape(len(a) - 2, -1).mean(1)]
    d = np.convolve(d, np.ones(5) / 5, "same"); an = np.where(d > 0.15 * d.max())[0]
    return max(0, an[0] / FPS - 0.1), min(len(a) / FPS, an[-1] / FPS + 0.2)


def buchstabe_abschnitt(pfad):
    x, y, b, h = HAND
    a = grau(pfad, "crop=%d:%d:%d:%d" % (b, h, x, y), 60, 45)
    ref = np.median(a[:8], 0); da = (np.abs(a - ref) > 30).reshape(len(a), -1).mean(1)
    an = np.where(da > 0.5 * da.max())[0]
    teile = np.split(an, np.where(np.diff(an) > 2)[0] + 1); t = max(teile, key=len)
    return t[0] / FPS + 0.08, t[-1] / FPS - 0.04


def zeichen(wort):
    """Wort in Fingeralphabet-Zeichen zerlegen: sch, ch, ä/ö/ü, ß als eigene Handformen (Dateien ae, oe, ue, sz)."""
    w, out, i = wort.lower(), [], 0
    um = {"ä": "ae", "ö": "oe", "ü": "ue", "ß": "sz"}
    while i < len(w):
        if w.startswith("sch", i): out.append("sch"); i += 3
        elif w.startswith("ch", i): out.append("ch"); i += 2
        else: out.append(um.get(w[i], w[i])); i += 1
    return out


KASKADE = None   # Pfad zu haarcascade_frontalface_default.xml (OpenCV); --kaskade, sonst aus cv2.data


def mund_box(pfad):
    """Mundbereich: Gesicht in der Ruhehaltung am Anfang (Haar-Kaskade von OpenCV), Mund bei 78 % der Gesichtshöhe."""
    import cv2
    k = KASKADE or os.path.join(getattr(getattr(cv2, "data", None), "haarcascades", ""), "haarcascade_frontalface_default.xml")
    c = cv2.CascadeClassifier(k)
    if c.empty(): print("  Gesichts-Kaskade fehlt:", k); return None
    cap = cv2.VideoCapture(pfad); boxen = []
    for t in (0.3, 0.6, 0.9):
        cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, f = cap.read()
        if not ok: continue
        fs = c.detectMultiScale(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), 1.1, 5, minSize=(50, 50))
        if len(fs): boxen.append(max(fs, key=lambda b: b[2] * b[3]))
    cap.release()
    if not boxen: return None
    x, y, w, h = [int(sorted(b[i] for b in boxen)[len(boxen) // 2]) for i in range(4)]
    bw = int(w * .8) // 2 * 2; bh = int(bw * 2 / 3) // 2 * 2
    cx, cy = x + w // 2, y + int(h * .8)
    return max(0, cx - bw // 2), max(0, cy - bh // 2), bw, bh


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--quelle", required=True, help="Ordner video/ des Wörterbuchpakets")
    ap.add_argument("--ziel", required=True, help="Zielordner (lokal)")
    ap.add_argument("--liste", help="Wortliste (CSV mit Semikolon, Spalten id;wort;…;video)")
    ap.add_argument("--nur-neue", action="store_true", help="Wörter überspringen, deren Videos schon im Zielordner liegen")
    ap.add_argument("woerter", nargs="*", help="Dateinamen ohne .mp4, z. B. hund katze (ohne --liste)")
    ap.add_argument("--kaskade", help="haarcascade_frontalface_default.xml (für die Mund-Lupe)")
    a = ap.parse_args()
    global KASKADE
    KASKADE = a.kaskade
    if a.liste:
        import csv
        eintraege = [(r["id"], r["wort"], r["video"]) for r in csv.DictReader(open(a.liste, encoding="utf-8-sig"), delimiter=";") if r.get("id")]
    else:
        eintraege = [(w, w, w) for w in a.woerter]
    q, z = os.path.expanduser(a.quelle), os.path.expanduser(a.ziel); os.makedirs(z, exist_ok=True)
    for c in "a b c d e f g h i j k l m n o p q r s t u v w x y z ae oe ue sch ch sz".split():
        ziel = os.path.join(z, "BU_" + c.upper() + ".mp4")
        if os.path.exists(ziel): continue
        bs, be = buchstabe_abschnitt(os.path.join(q, c + ".mp4"))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "%.2f" % bs, "-to", "%.2f" % be, "-i", os.path.join(q, c + ".mp4"),
                        "-vf", "crop=%d:%d:%d:%d,scale=360:270" % (HAND[2], HAND[3], HAND[0], HAND[1]), *ENC, ziel], check=True)
        print("Buchstabe %-3s %.2f–%.2f s" % (c, bs, be))
    for ident, w, datei in eintraege:
        if a.nur_neue and os.path.exists(os.path.join(z, ident.upper() + ".mp4")):
            continue
        s, e = wort_abschnitt(os.path.join(q, datei + ".mp4"))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "%.2f" % s, "-to", "%.2f" % e, "-i", os.path.join(q, datei + ".mp4"), "-vf", "scale=360:270", *ENC,
                        os.path.join(z, ident.upper() + ".mp4")], check=True)
        print("%-12s Gebärde %.1f–%.1f s" % (w, s, e))
        mb = mund_box(os.path.join(q, datei + ".mp4"))
        if mb:
            mx, my, mw, mh = mb
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "%.2f" % max(0, s - .3), "-to", "%.2f" % (e + .5), "-i", os.path.join(q, datei + ".mp4"),
                            "-vf", "crop=%d:%d:%d:%d,scale=240:160:flags=lanczos" % (mw, mh, mx, my), *ENC, os.path.join(z, "MUND_" + ident.upper() + ".mp4")], check=True)
        else:
            print("  kein Gesicht gefunden – keine Mund-Lupe für", w)


if __name__ == "__main__":
    main()
