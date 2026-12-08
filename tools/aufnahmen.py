#!/usr/bin/env python3
"""Vorlese-Aufnahmen einbetten (REGELN.md, Regel 16).

Aufruf: python3 tools/aufnahmen.py <ordner mit mp3> <saetze.json> <ausgabe.js> [--name AUFNAHME] [--muster REGEX]

saetze.json ordnet jedem Schlüssel die Zahl der Sätze zu, z. B. {"5_3": 5}. Der Schlüssel entsteht aus dem Dateinamen
über --muster (Vorgabe: tuer(\\d+)_stufe(\\d) → "5_3"). Ausgabe: const AUFNAHME = { "5_3": { t: [[start, ende], …], d: "<mp3 base64>" } }.
Satzgrenzen = die n−1 längsten Sprechpausen (ffmpeg silencedetect, -38 dB, ≥ 0,3 s). Fehlen Pausen, ist t = null
(die App spielt dann ohne Satzmarkierung). Aufnahmen und Ausgabe nie ins Repository legen.
Mit --nennung "Vorlesestimme: elevenlabs.io" wird die Pflicht-Namensnennung an APP.credit angehängt.
"""
import argparse, base64, glob, json, os, re, subprocess, sys, tempfile

def zeiten(f, n):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
    log = subprocess.run(["ffmpeg", "-nostdin", "-i", f, "-af", "silencedetect=noise=-38dB:d=0.3", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
    en = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
    pausen = [(a, b) for a, b in zip(st, en) if a > 0.05 and b < dur - 0.05]
    if n < 1 or len(pausen) < n - 1:
        return None
    grenzen = sorted(sorted(pausen, key=lambda p: p[1] - p[0], reverse=True)[:n - 1])
    t, start = [], 0.0
    for a, b in grenzen:
        t.append([round(start, 2), round(a, 2)]); start = max(0.0, b - 0.12)
    t.append([round(start, 2), round(dur, 2)])
    return t

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ordner"); ap.add_argument("saetze"); ap.add_argument("ausgabe")
    ap.add_argument("--name", default="AUFNAHME"); ap.add_argument("--nennung", default=""); ap.add_argument("--muster", default=r"tuer(\d+)_stufe(\d)")
    a = ap.parse_args()
    anz = json.load(open(a.saetze, encoding="utf-8"))
    teile, fehlt = ["const %s = {" % a.name], 0
    for f in sorted(glob.glob(os.path.join(a.ordner, "*.mp3"))):
        m = re.search(a.muster, os.path.basename(f))
        if not m:
            print("übersprungen (Name passt nicht):", f); continue
        key = "_".join(str(int(g)) if g.isdigit() else g for g in m.groups())
        t = zeiten(f, anz.get(key, 1))
        if t is None:
            fehlt += 1
        tmp = tempfile.mktemp(suffix=".mp3")
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f, "-ac", "1", "-b:a", "64k", "-map_metadata", "-1", tmp], check=True)
        teile.append('  "%s": { t: %s, d: "%s" },' % (key, json.dumps(t), base64.b64encode(open(tmp, "rb").read()).decode()))
        os.remove(tmp)
        print(key, "Sätze", anz.get(key), "Zeiten", t)
    teile.append("};")
    if a.nennung:
        teile.append("APP.credit += %s;" % json.dumps(" · " + a.nennung, ensure_ascii=False))
    teile.append("")
    open(a.ausgabe, "w", encoding="utf-8").write("\n".join(teile))
    print("geschrieben:", a.ausgabe, "· ohne Satzzeiten:", fehlt)
    return 0

if __name__ == "__main__":
    sys.exit(main())
