#!/usr/bin/env python3
"""Setzt content.js für den Textaufgaben-Trainer zusammen (nicht von Hand ändern):
frei/rough.js + frei/kreide.js + src/fig_lw.js + src/zeichnungen.js + src/app.js → content.js
Danach bauen: python3 tools/build.py apps/textaufgaben --code <Code> --videos <Ordner>"""
import os
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H))
teile = [os.path.join(R, "frei", "rough.js"), os.path.join(R, "frei", "kreide.js")] + [os.path.join(H, "src", n) for n in ("fig_lw.js", "zeichnungen.js", "app.js")]
kopf = "/* AUTOMATISCH ERZEUGT aus frei/rough.js, frei/kreide.js, src/fig_lw.js, src/zeichnungen.js, src/app.js – nicht von Hand ändern (zusammensetzen.py) */\n"
with open(os.path.join(H, "content.js"), "w", encoding="utf-8") as f:
    f.write(kopf + "\n".join(open(p, encoding="utf-8").read() for p in teile))
print("content.js geschrieben")
