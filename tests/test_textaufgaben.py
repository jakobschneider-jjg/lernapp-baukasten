#!/usr/bin/env python3
"""Klicktest Textaufgaben-Trainer: spielt alle Missionen wie ein Kind (Fehler → Hilfe → Fehler → Lösung,
Rest richtig), prüft Sterne, Freischalten, Fehlertypen, Empfehlungskarte, Lehrkraft-Schalter, Tafel.
Aufruf: python3 tests/test_textaufgaben.py <html> <code> [bildordner]"""
import sys, os, asyncio
from playwright.async_api import async_playwright

HTML, CODE = sys.argv[1], sys.argv[2]
SHOTS = sys.argv[3] if len(sys.argv) > 3 else None
ok_n = fail_n = 0
def check(cond, name):
    global ok_n, fail_n
    if cond: ok_n += 1; print("  ok  ", name)
    else: fail_n += 1; print("  FEHLER", name)

LEVELS = [("a", ["a1", "a2", "a3"]), ("b", ["b1", "b2"]), ("c", ["c1", "c2"]), ("d", ["b3", "b4"]), ("e", ["c3", "c4"]), ("f", ["b5", "c5"])]

async def task_info(pg):
    return await pg.evaluate("""() => { const t = M.tasks[M.i]; return {
      kind: t.custom ? (t.custom.spec ? 'legen' : 'tap') : 'wahl', answer: t.answer === undefined ? null : String(t.answer),
      spec: t.custom && t.custom.spec ? t.custom.spec : null, soll: t.custom && t.custom.soll ? t.custom.soll : null,
      hint: t.hint ? (typeof t.hint === 'function' ? 'fn' : (t.hint.tap ? 'tap' : 'wait')) : null, again: !!t.again }; }""")

async def unlock_wait(pg):
    """nach einem Fehler: Hilfe benutzen, bis die Antworten wieder frei sind"""
    for _ in range(60):
        locked = await pg.evaluate("$('answers').classList.contains('locked')")
        if not locked: return True
        tps = await pg.query_selector_all("#show .tp:not(.on)")
        if tps and await pg.evaluate("$('fb').innerHTML.includes('counter')"):
            for t in tps: await t.click()
            continue
        await pg.wait_for_timeout(250)
    return False

async def legen(pg, a, op, b, c):
    for v in (a,):
        await pg.click(f"#answers .lp[data-n='{v}']")
    if not await pg.evaluate("!!M.tasks[M.i].custom.spec.fixOp"):
        await pg.click(f"#answers .lp[data-o='{op}']")
    await pg.click(f"#answers .lp[data-n='{b}']")
    await pg.click(f"#answers .lp[data-n='{c}']")
    await pg.click("#lcheck")

async def answer_right(pg, info):
    if info["kind"] == "wahl":
        await pg.click(f"#answers .ans[data-v='{info['answer']}']")
    elif info["kind"] == "legen":
        s = info["spec"]; await legen(pg, s["a"], s["op"], s["b"], s["c"])
    else:
        for k in info["soll"]:
            p, i = k.split("|")
            await pg.click(f"#show g[data-p='{p}'] .tp[data-i='{i}']")
        await pg.click("#tcheck")

async def answer_wrong(pg, info):
    if info["kind"] == "wahl":
        await pg.click(f"#answers .ans:not([data-v='{info['answer']}']):not(.wrong)")
    elif info["kind"] == "legen":
        s = info["spec"]; fix = await pg.evaluate("!!M.tasks[M.i].custom.spec.fixOp")
        if fix:   # falsche Zahl
            other = await pg.evaluate("[...document.querySelectorAll('#answers .lp[data-n]')].map(b=>+b.dataset.n)")
            wrongc = [n for n in other if n != s["c"]][0]
            await legen(pg, s["a"], s["op"], s["b"], wrongc)
        else:     # falsche Rechenart
            op = "+" if s["op"] != "+" else "−"
            await legen(pg, s["a"], op, s["b"], s["c"])
    else:
        await pg.click("#tcheck")

async def play_mission(pg, lvl, mid, errors_first=True):
    await pg.evaluate(f"S.level='{lvl}'; go('map')")
    await pg.click(f"#missions .mission[data-m='{mid}']")
    await pg.wait_for_timeout(200)
    first = True
    for _ in range(40):
        if await pg.evaluate("document.querySelector('.screen.on').id") == "done": break
        info = await task_info(pg)
        if first and errors_first:
            await answer_wrong(pg, info); await pg.wait_for_timeout(150)
            if not await unlock_wait(pg): check(False, mid + ": Hilfe gibt Antworten nicht frei"); return
            info = await task_info(pg)
            await answer_wrong(pg, info); await pg.wait_for_timeout(200)
            sol = await pg.evaluate("$('fb').classList.contains('sol')")
            check(sol, mid + ": Lösung nach 2. Fehler")
            if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, mid + "_loesung.png"))
            first = False
        else:
            await answer_right(pg, info); await pg.wait_for_timeout(120)
            good = await pg.evaluate("$('fb').classList.contains('good')")
            if not good: check(False, mid + ": richtige Antwort nicht erkannt " + str(info)); return
        await pg.click("#nextBtn"); await pg.wait_for_timeout(120)
    check(await pg.evaluate("document.querySelector('.screen.on').id") == "done", mid + ": Mission beendet")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1180, "height": 820})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto("file://" + os.path.abspath(HTML)); await pg.wait_for_timeout(600)
        check(await pg.evaluate("S.vidOff === true"), "Gebärdenvideos zu Beginn aus")
        check(await pg.evaluate("!document.querySelector('#levels button[data-l=b]').disabled") is False, "Stufe 1 anfangs gesperrt")
        for lvl, mids in LEVELS:
            unlocked = await pg.evaluate(f"unlocked('{lvl}')")
            check(unlocked, f"Stufe {lvl} offen, wenn erreicht")
            for i, mid in enumerate(mids):
                await play_mission(pg, lvl, mid, errors_first=True)
                if SHOTS and i == 0: await pg.screenshot(path=os.path.join(SHOTS, mid + "_fertig.png"))
        errs_state = await pg.evaluate("JSON.stringify(S.errs)")
        check(len(errs_state) > 10 and ('"R"' in errs_state or '"Z"' in errs_state), "Fehlertypen gespeichert: " + errs_state[:120])
        check(await pg.evaluate("Object.keys(S.prog).length") == 6, "Fortschritt in allen 6 Stufen")
        # Empfehlungskarte: Mission mit zwei R-Fehlern
        await pg.evaluate("S.level='a'; go('map')"); await pg.click("#missions .mission[data-m='a1']")
        info = await task_info(pg); await answer_wrong(pg, info); await unlock_wait(pg); info = await task_info(pg); await answer_wrong(pg, info)
        await pg.click("#nextBtn")
        for _ in range(30):
            if await pg.evaluate("document.querySelector('.screen.on').id") == "done": break
            info = await task_info(pg); await answer_right(pg, info); await pg.click("#nextBtn")
        check(await pg.query_selector("#tippGo") is not None, "Empfehlungskarte nach 2 R-Fehlern")
        if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "tippkarte.png"))
        # Lehrkraft-Bereich
        await pg.evaluate("go('start')"); await pg.click("#infoBtn")
        for d in CODE: await pg.click(f"#pinPad button[data-k='{d}']")
        await pg.wait_for_timeout(300)
        check(await pg.is_visible("#swTts"), "Lehrkraft: Schalter Vorlesen sichtbar")
        await pg.click("#swTts"); check(await pg.evaluate("S.ttsOff === true && document.body.classList.contains('notts')"), "Vorlesen aus → Knöpfe weg")
        await pg.click("#swTts"); await pg.click("#swXmas"); check(await pg.evaluate("S.xmasOff === true"), "Weihnachtsbilder aus")
        xm = await pg.evaluate("(() => { const out = []; for (let i = 0; i < 40; i++) out.push(fall({art: 'sorten'}).szene); return out.filter(s => SZENE[s].xmas).length; })()")
        check(xm == 0, "ohne Weihnachtsbilder keine Geschenke/Kugeln/Lebkuchen")
        if await pg.query_selector("#swVid"):
            await pg.click("#swVid"); check(await pg.evaluate("S.vidOff === false"), "Gebärdenvideos einschaltbar")
        await pg.click("#resetAll"); await pg.click("#resetYes")
        check(await pg.evaluate("S.xmasOff === true && S.tx === 1 && Object.keys(S.prog).length === 0"), "Löschen behält Schalter")
        await pg.click("#closeInfo")
        # Tafel
        await pg.evaluate("go('start')"); await pg.click("#toBoard"); await pg.wait_for_timeout(300)
        check(await pg.evaluate("$('bshow').innerHTML.length > 100"), "Tafel zeigt Karte")
        if SHOTS: await pg.screenshot(path=os.path.join(SHOTS, "tafel.png"))
        check(not errs, "keine JS-Fehler " + str(errs[:3]))
        await b.close()
    print(f"\n{ok_n} Prüfungen bestanden, {fail_n} fehlgeschlagen")
    sys.exit(1 if fail_n else 0)

asyncio.run(main())
