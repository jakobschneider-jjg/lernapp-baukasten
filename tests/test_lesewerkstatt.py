"""Klicktest der Lesewerkstatt mit gestuftem Fehlerablauf (APP.errorFlow = "stufen") und Lernstand je Wort.
Aufruf: python3 tests/test_lesewerkstatt.py <html> <code> [bildordner]
Prüft: Wartezeit nach dem 1. Fehler, Pflicht-Hilfe nach dem 2., Lösung nach dem 3., Sterne, nichts ausgegraut,
Wiederholung am Ende, Wartezeit im Lehrkraft-Bereich, Wortpakete, Wortstatus (geübt/sicher/gefestigt), Wiederholen,
„Meine Wörter“, Lexikon, Tafel, Klassenübersichts-Text, Videos an/aus,
Buchstabenstand (Löwenzahn) und die Buchstaben-Stufe (Handform → Buchstabe, Wort legen, Mit den Händen schreiben).
"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(__file__))
from helpers import Check, screen, enter_pin, wait_unlocked

HTML, CODE = os.path.abspath(sys.argv[1]), sys.argv[2]
SHOTS = sys.argv[3] if len(sys.argv) > 3 else None

async def shot(pg, name):
    if SHOTS:
        os.makedirs(SHOTS, exist_ok=True); await pg.screenshot(path=os.path.join(SHOTS, name + ".png"))

async def wrong(fr, avoid=None):
    a = await fr.evaluate("String(M.tasks[M.i].answer)")
    for bt in await fr.query_selector_all("#answers .ans"):
        v = await bt.get_attribute("data-v")
        if v != a and v != avoid:
            await bt.click(); return v

async def right(fr):
    a = await fr.evaluate("String(M.tasks[M.i].answer)")
    await fr.click('#answers .ans[data-v="%s"]' % a)

async def locked(fr):
    return await fr.evaluate("$('answers').classList.contains('locked')")

async def main():
    c = Check()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1180, "height": 820}, has_touch=True)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto("file://" + HTML); fr = pg.main_frame
        await pg.wait_for_timeout(500)
        c("Startseite", await screen(fr) == "start")
        await shot(pg, "01_start")

        # Lehrkraft: Wartezeit 5 s -> 8 s -> 3 s, Infotext zum Stufen-Ablauf
        await enter_pin(fr, CODE)
        c("Schalter Wartezeit da", await fr.evaluate("!!$('swWait')"))
        c("Standard 5 s", "5 s" in await fr.inner_text("#swWaitL"))
        await fr.click("#swWait"); await fr.click("#swWait")
        c("Wartezeit auf 3 s gestellt", await fr.evaluate("waitMs()") == 3000, await fr.evaluate("waitMs()"))
        c("Infotext beschreibt Erprobung", "Erprobung" in await fr.evaluate("$('infoBody').textContent") and "3. Fehler" in await fr.evaluate("$('infoBody').textContent"))
        c("Gebärdenvideos-Schalter da", await fr.evaluate("!!$('swVid')"))
        await shot(pg, "02_lehrkraft")
        await fr.click("#closeInfo")

        # Mission „Wort → Bild“: alle drei Fehlerstufen
        c("Pakete als Stufen", await fr.evaluate("APP.levels.map(l=>l.id).join()") == "winter,weihnachten,tiere,familie,koerper,kleidung,buchstaben,wdh", await fr.evaluate("APP.levels.map(l=>l.id).join()"))
        c("alle Pakete offen", await fr.evaluate("!document.querySelector('#levels .levelbtn.locked')"))
        # Lernkarten: Pflicht-Einstieg in jedes Paket
        await fr.click("[data-l=winter]")
        c("Paket: Lernkarten zuerst", await fr.evaluate("levelDef('winter').missions.join()") == "karten,zeigen,finden,lesen")
        c("Übungen grau, bis die Lernkarten gesehen sind", await fr.evaluate("['zeigen','finden','lesen'].every(m => document.querySelector('[data-m=' + m + ']').classList.contains('off'))"))
        await fr.click('[data-m="lesen"]')
        c("graue Übung startet nicht", await screen(fr) == "map")
        await shot(pg, "02a_karten_gesperrt")
        await fr.click('[data-m="karten"]')
        n = await fr.evaluate("M.tasks.length")
        c("Lernkarten: alle 8 Wörter von Winter", n == 8 and await fr.evaluate("M.tasks.every(t => t.ansehen)"))
        c("Vorderseite: Bild und Gebärde, Wort verdeckt", await fr.evaluate("!!document.querySelector('#show .pvid') && !document.querySelector('#answers .wortgross')"))
        await pg.wait_for_timeout(400); await shot(pg, "02b_karte_vorne")
        await fr.click("#answers .lkarte")
        c("Rückseite: Schriftwort und Fingeralphabet", await fr.evaluate("!!document.querySelector('#answers .wortgross') && !!document.querySelector('#answers .pvid[data-vid^=BU_]')"))
        await pg.wait_for_timeout(400); await shot(pg, "02c_karte_hinten")
        await fr.click("#nextBtn")
        for i in range(n - 1):
            await fr.click("#answers .lkarte"); await fr.click("#nextBtn")
        c("Lernkarten fertig", await screen(fr) == "done")
        c("Lernkarten ohne Sterne und ohne Statistik", await fr.evaluate("M.stars === 0 && (S.stats.winter || {n:0}).n === 0 && getComputedStyle($('done3')).display === 'none'"))
        await fr.click("#doneNext")
        c("Übungen jetzt offen", await fr.evaluate("!document.querySelector('[data-m=lesen]').classList.contains('off')"))
        c("Kachel Lernkarten mit Haken, Stufe zählt 9 Sterne", await fr.evaluate("!!document.querySelector('[data-m=karten] .sfrei') && levelTotalAll('winter') === 9"))
        await fr.click('[data-m="lesen"]')
        c("Aufgabe offen", await screen(fr) == "task")
        c("Wort groß gezeigt", await fr.evaluate("!!document.querySelector('#show .wortgross')"))
        n0 = await fr.evaluate("M.tasks.length")
        w1 = await wrong(fr)
        c("1. Fehler: gesperrt mit Zeitbalken", await locked(fr) and await fr.evaluate("!!document.querySelector('#fb .wait')"))
        c("1. Fehler: nichts ausgegraut", await fr.evaluate("!document.querySelector('#answers .ans.wrong')"))
        await shot(pg, "03_wartezeit")
        await fr.click('#answers .ans[data-v="%s"]' % (await fr.evaluate("String(M.tasks[M.i].answer)")), force=True)
        c("während der Wartezeit zählt kein Tipp", await fr.evaluate("M.res[M.i] === undefined"))
        await wait_unlocked(fr, 6000)
        c("nach 3 s wieder frei", not await locked(fr))
        await wrong(fr)
        c("2. Fehler: Pflicht-Hilfe (Fingeralphabet-Video)", await locked(fr) and await fr.evaluate("!!document.querySelector('#show .pvid[data-vid^=BU_]')"))
        await shot(pg, "04_hilfe_fingeralphabet")
        await wait_unlocked(fr, 12000)
        await wrong(fr)
        c("3. Fehler: Lösung markiert", await fr.evaluate("!!document.querySelector('#answers .ans.solution')"))
        c("3. Fehler: kommt nochmal", await fr.evaluate("M.tasks.length") == n0 + 1 and await fr.evaluate("M.res[M.i]") == "d")
        await shot(pg, "05_loesung")
        await fr.click("#nextBtn")

        # 2. Aufgabe: 1 Fehler, dann richtig -> Stern
        await wrong(fr); await wait_unlocked(fr, 6000); await right(fr)
        c("richtig im 2. Versuch -> Stern", await fr.evaluate("M.res[M.i]") == "s")
        await fr.click("#nextBtn")
        # 3. Aufgabe: 2 Fehler, Hilfe, dann richtig -> kein Stern
        await wrong(fr); await wait_unlocked(fr, 6000); await wrong(fr); await wait_unlocked(fr, 12000); await right(fr)
        c("richtig nach der Hilfe -> kein Stern", await fr.evaluate("M.res[M.i]") == "h" and await fr.evaluate("M.stars") == 1)
        c("Punkt für 'mit Hilfe' sichtbar", await fr.evaluate("!!document.querySelector('#pdots .dot.h')"))
        await fr.click("#nextBtn")
        while await screen(fr) == "task":
            await wait_unlocked(fr, 12000); await right(fr); await fr.click("#nextBtn")
        c("Mission fertig", await screen(fr) == "done")
        c("Sterne 6 von 8", await fr.evaluate("S.prog.winter.lesen.stars") == 6, await fr.evaluate("S.prog.winter.lesen"))
        c("alle 8 Winterwörter geübt", await fr.evaluate("WORTE.filter(x=>x.paket==='Winter').every(x=>S.ws[x.id]&&S.ws[x.id].s===1)"), await fr.evaluate("S.ws"))
        st = await fr.evaluate("S.stats.winter")
        c("Statistik: 2 Hilfen, 1 Lösung", st["hint"] == 2 and st["sol"] == 1, st)
        c("Drei-Sterne-Regel: 6/8 = 75 % → 2 Sterne", await fr.evaluate("document.querySelectorAll('#done3 .s3 b.on').length") == 2)
        c("Drei-Sterne-Regel: Grenzen", await fr.evaluate("[sterne3(8,8), sterne3(7,8), sterne3(6,8), sterne3(5,8), sterne3(6,6), sterne3(5,6)].join()") == "3,2,2,1,3,2")
        await shot(pg, "06_fertig")
        await fr.click("#doneNext")
        c("Missionskachel zeigt 2 von 3 Sternen", await fr.evaluate("document.querySelectorAll('[data-m=lesen] .s3 b.on').length") == 2)
        c("Stufensumme zählt Missionssterne", await fr.evaluate("totalStars('winter')") == 2 and await fr.evaluate("levelTotalAll('winter')") == 9)

        # übrige Missionen ohne Fehler; dann Stufe 1 frei
        for mid in ["zeigen", "finden"]:
            await fr.click('[data-m="%s"]' % mid)
            first = True
            while await screen(fr) == "task":
                if first:
                    await pg.wait_for_timeout(1500); await shot(pg, "07_" + mid)
                    if mid == "zeigen": c("Gebärdenvideo in der Frage", await fr.evaluate("!!document.querySelector('#show .pvid[data-vid] video')"))
                    if mid == "finden":
                        ws = await fr.evaluate("[...document.querySelectorAll('#answers .ans')].map(b=>b.innerText.trim())")
                        c("Wort-Antworten (4)", len(ws) == 4, ws)
                    first = False
                await right(fr); await fr.click("#nextBtn")
            await fr.click("#doneNext")
        n2 = await fr.evaluate("Object.values(S.ws).filter(w=>w.s===2).length")
        c("6 Wörter sicher (3× ohne Hilfe), 2 noch geübt", n2 == 6, await fr.evaluate("S.ws"))
        c("Klassenübersicht-Text", (await fr.evaluate("APP.reached(S)")).startswith("sicher 6"), await fr.evaluate("APP.reached(S)"))
        # Wiederholen: nur geübte Wörter; nach 8 Tagen wird ein sicheres Wort fällig und gefestigt
        sicher = await fr.evaluate("Object.keys(S.ws).find(k=>S.ws[k].s===2)")
        await fr.evaluate("S.ws[%r].d -= 8" % sicher)   # Zeitreise: 8 Tage zurück
        await fr.click("#map [data-go=start]"); await fr.click("[data-l=wdh]"); await fr.click('[data-m="mix"]')
        wids = await fr.evaluate("M.tasks.map(t=>t.wid)")
        winter = await fr.evaluate("WORTE.filter(x=>x.paket==='Winter').map(x=>x.id)")
        c("Wiederholen: 8 Aufgaben aus geübten Wörtern", len(wids) == 8 and all(w in winter for w in wids), wids)
        c("Wiederholen: fälliges Wort zuerst", wids[0] == sicher, (wids, sicher))
        while await screen(fr) == "task":
            await right(fr); await fr.click("#nextBtn")
        c("fälliges Wort jetzt gefestigt", await fr.evaluate("S.ws[%r].s" % sicher) == 3, await fr.evaluate("S.ws[%r]" % sicher))
        await fr.click("#doneNext")
        # Meine Wörter
        await fr.click("#map [data-go=start]")
        await fr.click('.extrabtn[data-x="meine"]')
        c("Meine Wörter: nur offene Pakete (30 Karten)", await fr.evaluate("document.querySelectorAll('.mwk').length") == 30)
        c("Meine Wörter: Weihnachten und Tiere noch neu", await fr.evaluate("[...document.querySelectorAll('.mwk')].filter(e=>e.dataset.s==='0').length") == 22)
        await shot(pg, "07b_meine_woerter")
        await fr.evaluate("go('start')")

        # Lexikon (Extra)
        await fr.click('.extrabtn[data-x="lexikon"]')
        c("Lexikon: 6 Paket-Reiter", await fr.evaluate("document.querySelectorAll('.reiter button').length") == 6)
        await fr.click('.reiter button[data-p="weihnachten"]')
        c("Lexikon: 10 Weihnachtswörter", await fr.evaluate("document.querySelectorAll('.lex button').length") == 10)
        await fr.click('.lex button[data-k="geschenk"]')
        c("Lexikon: Gebärdenvideo", await fr.evaluate("!!document.querySelector('.lexdetail .pvid[data-vid=GESCHENK]')"))
        await fr.click("#lexFa")
        c("Lexikon: Fingeralphabet", await fr.evaluate("!!document.querySelector('.lexdetail .pvid[data-vid=\"BU_G+BU_E+BU_SCH+BU_E+BU_N+BU_K\"]')"))
        await pg.wait_for_timeout(800); await shot(pg, "08_lexikon")

        # Verwechslungsgruppen: nie gemeinsam als Antworten (Mama/Frau, Hemd/Bluse …)
        ok = await fr.evaluate("""(() => { for (let n = 0; n < 40; n++) for (const id of WORTE.map(x => x.id)) { const a = ablenker(id, n % 2 === 1); if (W[id].gr && a.some(x => W[x].gr === W[id].gr)) return id; } return true; })()""")
        c("Verwechslungsgruppen werden nie gemischt", ok is True, ok)
        c("Ablenker reichen in jedem Paket (3)", await fr.evaluate("WORTE.every(x => ablenker(x.id, false).length === 3)"))
        # Fingeralphabet als Folge der Buchstabenclips
        c("Folge: alle Buchstabenclips eingebettet", await fr.evaluate("WORTE.every(x => vidHas(faVid(x.w)))"))
        c("keine Fingeralphabet-Videos je Wort mehr", await fr.evaluate("!Object.keys(VIDEOS).some(k => k.startsWith('FA_'))"))
        c("Folge spielt den nächsten Buchstaben", await fr.evaluate("""new Promise(res => { const v = vidMake('BU_H+BU_U'); const s0 = v.src; v.addEventListener('ended', () => setTimeout(() => res(v.src !== s0), 50), { once: true }); v.play().catch(() => res('kein play')); setTimeout(() => res('timeout'), 8000); })""") is True)

        # Tafel
        await fr.evaluate("go('start')")
        await fr.click("#toBoard")
        c("Tafel offen", await screen(fr) == "board")
        await shot(pg, "09_tafel")


        # Buchstabenstand (Löwenzahn) im Lehrkraft-Bereich: bis W
        await fr.evaluate("go('start')")
        await enter_pin(fr, CODE)
        c("Buchstabenstand: 42 Knöpfe", await fr.evaluate("document.querySelectorAll('.bstknoepfe button').length") == 42)
        await fr.click('.bstknoepfe button[data-i="16"]')
        c("Stand W gespeichert", await fr.evaluate("S.bstand") == 16 and await fr.evaluate("LZ[S.bstand]") == "w")
        info = await fr.evaluate("$('bstInfo').textContent")
        c("Info: 28 von 75 lesbar (Kuh, Huhn mit H)", info.startswith("28 von 75"), info)
        c("Knöpfe M bis W markiert", await fr.evaluate("document.querySelectorAll('.bstknoepfe button.on').length") == 17)
        await shot(pg, "10_buchstabenstand")
        await fr.click("#closeInfo")
        lesbar = await fr.evaluate("WORTE.filter(x=>lesbar(x.id)).map(x=>x.id)")

        # Handform -> Buchstabe: nur eingeführte Buchstaben
        c("Buchstaben: erkennen, Anfangshandform, Hände, Wort legen", await fr.evaluate("levelDef('buchstaben').missions.join()") == "erkennen,anfang,haende,legen")
        await fr.click("[data-l=buchstaben]"); await fr.click('[data-m="erkennen"]')
        c("Handform als Bild", await fr.evaluate("!!document.querySelector('#show img.fagross')"))
        alle = await fr.evaluate("M.tasks.flatMap(t=>t.answers.map(a=>a.v))")
        c("nur eingeführte Buchstaben", await fr.evaluate("M.tasks.every(t=>t.answers.every(a=>faEingefuehrt(a.v)))"), sorted(set(alle)))
        await pg.wait_for_timeout(300); await shot(pg, "11_erkennen")
        await wrong(fr); await wait_unlocked(fr, 6000); await wrong(fr)
        c("Hilfe: Beispielwort oder nur noch zwei Antworten", await fr.evaluate("!!document.querySelector('#show .zeile') || [...document.querySelectorAll('#answers .ans')].filter(b=>b.style.visibility!=='hidden').length===2"))
        await shot(pg, "12_erkennen_hilfe")
        await wait_unlocked(fr, 8000); await right(fr); await fr.click("#nextBtn")
        while await screen(fr) == "task":
            await right(fr); await fr.click("#nextBtn")
        await fr.click("#doneNext")

        async def legen(fr, falsch=False):
            ziel = await fr.evaluate("M.tasks[M.i].build.answer")
            if falsch: ziel = list(reversed(ziel)) if ziel != list(reversed(ziel)) else ziel[1:] + ziel[:1]
            for z in ziel:
                await fr.click('#answers .bp[data-v="%s"]' % z)
            await fr.click("#bCheck")

        # Wort legen: nur lesbare Wörter
        await fr.click('[data-m="legen"]')
        wids = await fr.evaluate("M.tasks.map(t=>t.wid)")
        c("Wort legen: nur lesbare Wörter", wids and all(w in lesbar for w in wids), wids)
        c("Wort legen: Bild und Gebärdenvideo", await fr.evaluate("!!document.querySelector('#show .pvid[data-vid]')"))
        pal = await fr.evaluate("M.tasks[M.i].build.palette.map(p=>p.v.toLowerCase())")
        c("Wort legen: Kacheln nur aus eingeführten Buchstaben", await fr.evaluate("M.tasks.every(t=>t.build.palette.every(p=>{const k=LZ.indexOf(p.v.toLowerCase());return k>=0&&k<=16}))"), pal)
        await pg.wait_for_timeout(800); await shot(pg, "13_legen")
        await legen(fr, True)
        c("Wort legen 1. Fehler: Wartezeit", await locked(fr))
        await wait_unlocked(fr, 6000)
        n = await fr.evaluate("M.tasks[M.i].build.n")
        for i in reversed(range(n)):
            await fr.click('#answers [data-slot="%d"]' % i)
        await legen(fr, True)
        c("Wort legen 2. Fehler: Fingeralphabet-Video als Hilfe", await fr.evaluate("!!document.querySelector('#show .pvid[data-vid^=BU_]')"))
        await pg.wait_for_timeout(800); await shot(pg, "14_legen_hilfe")
        await wait_unlocked(fr, 12000)
        for i in reversed(range(n)):
            await fr.click('#answers [data-slot="%d"]' % i)
        await legen(fr)
        c("Wort legen: richtig nach Hilfe -> 'h'", await fr.evaluate("M.res[M.i]") == "h")
        await fr.click("#nextBtn")
        while await screen(fr) == "task":
            await legen(fr); await fr.click("#nextBtn")
        c("Wort legen fertig", await screen(fr) == "done")
        await fr.click("#doneNext")

        # Mit den Händen schreiben: Fingeralphabet-Kacheln, Hilfe = Buchstaben darunter
        await fr.click('[data-m="haende"]')
        c("Hände: Wort groß gezeigt", await fr.evaluate("!!document.querySelector('#show .wortgross')"))
        c("Hände: Kacheln mit Handform-Bildern", await fr.evaluate("document.querySelectorAll('#answers .bp img.fab').length") >= 4)
        c("Hände: Buchstaben zuerst verborgen", await fr.evaluate("getComputedStyle(document.querySelector('#answers .bp .fabl')).display") == "none")
        await legen(fr)
        await pg.wait_for_timeout(300); await shot(pg, "15_haende")
        await fr.click("#nextBtn")
        await legen(fr, True); await wait_unlocked(fr, 6000)
        n = await fr.evaluate("M.tasks[M.i].build.n")
        for i in reversed(range(n)):
            await fr.click('#answers [data-slot="%d"]' % i)
        await legen(fr, True)
        c("Hände 2. Fehler: Buchstaben unter den Handformen", await fr.evaluate("getComputedStyle(document.querySelector('#answers .bp .fabl')).display") == "block")
        await shot(pg, "16_haende_hilfe")
        await wait_unlocked(fr, 8000)
        for i in reversed(range(n)):
            await fr.click('#answers [data-slot="%d"]' % i)
        c("Buchstaben bleiben nach dem Neuzeichnen", await fr.evaluate("getComputedStyle(document.querySelector('#answers .bp .fabl')).display") == "block")
        await legen(fr)
        c("Hände: richtig nach Hilfe -> 'h'", await fr.evaluate("M.res[M.i]") == "h")
        await fr.click("#nextBtn")
        while await screen(fr) == "task":
            await legen(fr); await fr.click("#nextBtn")
        c("Hände fertig", await screen(fr) == "done")
        c("Lege-Aufgaben zählen im Wortstatus", await fr.evaluate("%s.every(w=>!!S.ws[w])" % json.dumps(wids)))
        await fr.click("#doneNext")
        # Stand bleibt beim Zurücksetzen erhalten
        await fr.evaluate("go('start')")
        await enter_pin(fr, CODE); await fr.click("#resetAll"); await fr.click("#resetYes")
        c("Buchstabenstand bleibt nach Zurücksetzen", await fr.evaluate("S.bstand") == 16)
        await fr.click("#closeInfo")


        # Freischaltung der Pakete per Bild-Code
        await fr.evaluate("go('start')")
        c("Winter, Weihnachten, Tiere offen", await fr.evaluate("unlocked('winter') && unlocked('weihnachten') && unlocked('tiere')"))
        c("Familie, Körper, Kleidung gesperrt", await fr.evaluate("['familie','koerper','kleidung'].every(l => !unlocked(l))"))
        c("gesperrtes Paket zeigt Schloss und Schlüssel", await fr.evaluate("document.querySelector('[data-l=familie]').classList.contains('codewait')"))
        c("Wiederholen nur mit offenen Wörtern", await fr.evaluate("wiederholListe(30).every(PAKET_OFFEN)"))
        c("Buchstaben-Lege-Wörter nur aus offenen Paketen", await fr.evaluate("legeWoerter(10).every(PAKET_OFFEN)"))
        await fr.click("[data-l=familie]")
        c("Code-Seite für Familie", await screen(fr) == "code" and await fr.evaluate("$('codeTitle').textContent") == "Paket Familie")
        await pg.wait_for_timeout(300); await shot(pg, "20_code")
        for k in ["herz", "herz", "herz"]:
            await fr.click('#codeKeys [data-k="%s"]' % k)
        await pg.wait_for_timeout(1100)
        c("falscher Code öffnet nicht", not await fr.evaluate("unlocked('familie')"))
        for k in ["herz", "hut", "auge"]:
            await fr.click('#codeKeys [data-k="%s"]' % k)
        await pg.wait_for_timeout(900)
        c("richtiger Code öffnet Familie", await fr.evaluate("unlocked('familie')"))
        await fr.evaluate("go('start')")
        await enter_pin(fr, CODE)
        c("Lehrkraft: 6 Tafel-Codes", await fr.evaluate("document.querySelectorAll('#lockCodes .lcrow').length") == 6)
        await shot(pg, "21_codes_lehrkraft")
        await fr.click("#swLock_koerper")
        c("Schalter öffnet Körper", await fr.evaluate("unlocked('koerper')"))
        await fr.click("#closeInfo")
        # Wortübersicht (Klassenübersicht) mit dem eigenen Lernstand als Testkind
        n = await fr.evaluate("""(() => { const d = document.createElement('div'); document.body.appendChild(d); d.id = 'wueTest';
            wortErgebnis({ wid: 'keks' }, 'h'); wortErgebnis({ wid: 'keks' }, 'd'); wortErgebnis({ wid: 'stern' }, 'h');
            wortUebersicht(d, [{ name: 'Testkind', data: JSON.stringify(S) }, { name: 'Leer', data: '' }]);
            return { rows: d.querySelectorAll('.wuetab tr').length, kinder: d.querySelectorAll('.wuetab th.wuek').length, prob: d.querySelectorAll('.wuechip').length,
                     hilfe: [...d.querySelectorAll('.wuetab small')].length }; })()""")
        c("Wortstatus zählt Hilfe und Lösung", await fr.evaluate("ws('keks').h === 1 && ws('keks').l === 1 && ws('keks').n === 2"))
        c("Wortübersicht: 75 Wörter + 6 Paketzeilen + Kopf", n["rows"] == 82, n)
        c("Wortübersicht: nur Kinder mit Lernstand", n["kinder"] == 1, n)
        c("Problemwörter werden gezeigt", n["prob"] >= 1, n)
        c("Hilfe/Lösung je Wort sichtbar", n["hilfe"] >= 1, n)
        await fr.evaluate("document.querySelector('#wueTest details').open = true; document.getElementById('wueTest').scrollIntoView()")
        await shot(pg, "22_wortuebersicht")
        await fr.evaluate("document.getElementById('wueTest').remove()")


        # Buchstabenstand streng: wenige Buchstaben (M, A, I, O) → nur lesbare Wörter und Silben
        await fr.evaluate("go('start')"); await enter_pin(fr, CODE)
        await fr.click('.bstknoepfe button[data-i="3"]')
        c("Stand O: 2 von 75 lesbar", (await fr.evaluate("$('bstInfo').textContent")).startswith("2 von 75"))
        await fr.click("#closeInfo")
        c("Wort legen nur Mama und Oma", sorted(await fr.evaluate("tasksFor('buchstaben','legen').map(t=>t.wid)")) == ["mama", "oma"])
        hz = await fr.evaluate("tasksFor('buchstaben','haende').map(t=>t.wid || t.build.answer.join(''))")
        c("Hände: 2 Wörter + Silben Ma, Mi, Mo", sorted(hz) == sorted(["mama", "oma", "ma", "mi", "mo"]), hz)
        c("alle gelegten Zeichen eingeführt", await fr.evaluate("tasksFor('buchstaben','legen').every(t => t.build.answer.every(z => { const k = LZ.indexOf(z.toLowerCase()); return k >= 0 && k <= stand(); })) && tasksFor('buchstaben','haende').every(t => t.build.answer.every(faEingefuehrt))"))
        an = await fr.evaluate("tasksFor('buchstaben','anfang').map(t => [t.answer, t.answers.map(x => x.v)])")
        c("Anfangshandform: 8 Aufgaben, nur bekannte Anfänge", len(an) == 8 and all(x[0] in ["m", "a", "i", "o"] for x in an), an)
        c("Anfangshandform: nur eingeführte Handformen als Antworten", all(set(x[1]) <= {"m", "a", "i", "o"} and len(x[1]) == 4 for x in an))
        c("Ablenker früh: anderer Anfangsbuchstabe", await fr.evaluate("WORTE.every(x => ablenker(x.id, true).every(y => anfang(wortVon(y)) !== anfang(x.w)) || woerterVon(paketVon(x.id)).filter(y => y !== x.id && anfang(wortVon(y)) !== anfang(x.w)).length < 3)"))
        c("Ablenker früh: bekannte Anfangsbuchstaben bevorzugt", await fr.evaluate("ablenker('mama', true).filter(anfangBekannt).length") >= 2)
        await fr.evaluate("S.bstand = 38")
        c("Ablenker spät: schriftähnlich (Hund → H…)", await fr.evaluate("[...Array(10)].some(() => ablenker('hund', true).some(y => anfang(wortVon(y)) === 'h'))"))
        await fr.evaluate("S.bstand = 3")
        await fr.click("[data-l=buchstaben]")
        await fr.click('[data-m="anfang"]')
        c("Anfangshandform: Bild, Gebärde, Handform-Kacheln", await fr.evaluate("!!document.querySelector('#show .pvid') && document.querySelectorAll('#answers img.fab').length === 4"))
        await pg.wait_for_timeout(500); await shot(pg, "24_anfang")
        await wrong(fr); await wait_unlocked(fr, 6000); await wrong(fr)
        c("Anfangshandform-Hilfe: Schriftwort und Mund-Lupe, kein Fingeralphabet-Video", await fr.evaluate("!!document.querySelector('#show .wortgross') && !!document.querySelector('#show .mundlupe .pvid') && !document.querySelector('#show .pvid[data-vid^=BU_]')"))
        await pg.wait_for_timeout(500); await shot(pg, "25_anfang_hilfe")
        await fr.evaluate("go('map')")
        c("Missionen offen (nicht grau)", await fr.evaluate("!document.querySelector('[data-m=legen]').classList.contains('off')"))
        await fr.evaluate("go('start')"); await enter_pin(fr, CODE)
        await fr.click('.bstknoepfe button[data-i="0"]'); await fr.click("#closeInfo")
        await fr.click("[data-l=buchstaben]")
        c("nur M: alle vier Buchstaben-Missionen grau", await fr.evaluate("['erkennen','anfang','legen','haende'].every(m => document.querySelector('[data-m=' + m + ']').classList.contains('off'))"))
        await fr.click("[data-m=legen]")
        c("graue Mission startet nicht", await screen(fr) == "map")
        await shot(pg, "23_nur_m")
        await fr.evaluate("go('start')"); await enter_pin(fr, CODE)
        await fr.click('.bstknoepfe button[data-i="16"]'); await fr.click("#closeInfo")


        # Pakete öffnen und schließen; Startpakete nach Zurücksetzen wieder offen
        await fr.evaluate("go('start')"); await enter_pin(fr, CODE)
        await fr.click("#swLock_winter")
        c("Lehrkraft schließt Winter", not await fr.evaluate("unlocked('winter')"))
        await fr.click("#swLock_winter")
        c("und öffnet es wieder", await fr.evaluate("unlocked('winter')"))
        await fr.click("#closeInfo")
        c("Mund-Lupe für alle Wörter eingebettet", await fr.evaluate("WORTE.every(x => vidHas(x.vidMund))"))

        # Schalter Videos aus -> Ersatz (Wort statt Video bei Gebärde → Bild)
        await fr.evaluate("go('start')")
        await enter_pin(fr, CODE); await fr.click("#swVid"); await fr.click("#closeInfo")
        await fr.evaluate("S.prog.weihnachten = S.prog.weihnachten || {}; S.prog.weihnachten.karten = {stars:0,total:10,done:true}; save()")
        await fr.click("[data-l=weihnachten]"); await fr.click('[data-m="zeigen"]')
        c("ohne Videos: Wort als Ersatz", await fr.evaluate("!!document.querySelector('#show .wortgross') && !document.querySelector('#show .pvid')"))
        await fr.click("#taskBack")

        c("keine JS-Fehler", not errs, errs)
        await b.close()
    c.done()

asyncio.run(main())
