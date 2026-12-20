#!/usr/bin/env python3
"""G40 kontrolü: Yıldız ve koru Davutpaşa motorunda.

Kullanım (depo kökünde):  python3 araclar/g40_test.py
Gerekenler: pip install playwright && python3 -m playwright install chromium
Tarayıcıda oyunu açar, bir Makine öğrencisiyle şu akışı dener ve her adımda kontrol yapar:
ring yolculuğu, fakülteye rota ve içeri giriş, yoklama, park geçişi, 12 sır ve taç,
Davutpaşa'ya dönüş, v1.62–1.63 kaydının bir kez dünya konumuna çevrilmesi, konsol hataları.
"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright

U = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'oyna', 'index.html'))
HATA = []

def ok(v, msg):
    print(('  ✓ ' if v else '  ✗ ') + msg)
    if not v:
        HATA.append(msg)

KAPAT = """()=>{for(let k=0;k<8;k++){for(const id of ['dlg','quiz','daysum','phone','mg','pause','fin']){const e=$$(id);
 if(e&&e.style.display=='flex'){if(id==='mg'){const bs=[...document.querySelectorAll('#mgbody button')];
 const h=bs.find(b=>/Hayır|Kapat|Tamam/.test(b.textContent));h?h.click():mgClose()}
 else if(id==='dlg'){const b=e.querySelector('button');b?b.click():e.style.display='none'}else e.style.display='none'}}}
 if(typeof book126!=='undefined')book126.style.display='none';STQ.length=0}"""

async def bas(pg, metin):
    await pg.evaluate("t=>[...document.querySelectorAll('#mgbody button')].find(b=>b.textContent.includes(t))?.click()", metin)

async def yolculuk(pg):
    await pg.wait_for_timeout(200)
    await bas(pg, 'Şimdi git')
    await pg.wait_for_timeout(200)
    await bas(pg, 'Yine de')
    await pg.wait_for_timeout(3300)
    await pg.evaluate(KAPAT)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 844, 'height': 390})
        pg.on('pageerror', lambda e: HATA.append('sayfa: ' + str(e)[:300]))
        pg.on('console', lambda m: HATA.append('konsol: ' + m.text[:200]) if m.type == 'error' else None)
        await pg.add_init_script('window.VOICE_OFF=true;window.NO_LOCK=true')
        await pg.goto(U)
        await pg.wait_for_function("document.getElementById('title').style.display=='flex'", timeout=90000)
        await pg.evaluate("""()=>{localStorage.clear();const s=$$('cbolum');s.value=String(PROG.findIndex(x=>x[0]==='Makine Mühendisliği'));
          s.dispatchEvent(new Event('change'));startWorld({name:'T',cins:'e',look:{},w:{seas:1,clock:1,npc:1,traf:1,spawn:0},dir:0},null)}""")
        await pg.wait_for_function('PRL.on', timeout=30000)
        await pg.evaluate("prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.tutDone=true;LF.tut=-1;STQ.length=0")
        await pg.evaluate(KAPAT)

        print('Dünya')
        r = await pg.evaluate("({GW,GH,H0:Y40.H0,B:Y40.B,ilk:Y40.first,kapi:Object.fromEntries(Object.entries(Y40.B).map(([k,b])=>[k,(DOORS[b]||[]).length]))})")
        ok(r['GW'] == 1806 and r['H0'] == 1334 and r['GH'] > r['H0'], 'Davutpaşa genişliği ve satırları korunuyor, Yıldız altta')
        ok(r['ilk'] == 140, 'Davutpaşa bina numaraları değişmedi (Yıldız 140’tan başlıyor)')
        ok(all(r['kapi'][k] >= 1 for k in ['mak', 'mim', 'gem', 'lab', 'yem', 'kit', 'odi', 'kul']), 'fakülte ve mekânların kapısı var')
        ok(r['kapi']['cad'] == 0 and r['kapi']['mal'] == 0, 'kapalı köşklere girilmiyor')

        print('Rehber açıkken hazırlık öğrencisi (v1.65 düzeltmesi)')
        await pg.evaluate("LF.tutDone=false;guide126(2);WP=null;CLOCK=700;G33.travel()")
        await yolculuk(pg)
        await pg.wait_for_timeout(1200)
        ok(await pg.evaluate("G33.here()&&$$('mg').style.display!=='flex'"), 'Yıldız’a varınca ring menüsü kendiliğinden açılmıyor')
        await pg.evaluate("const q=G33.spots.mak;P.x=q.x;P.y=q.y;cam.x=P.x;cam.y=P.y;WP=null")
        await pg.wait_for_timeout(1200)
        ok(await pg.evaluate("WP&&WP.nm") == 'Dönüş ringi', 'mor rota Yıldız’daki ring durağına çiziliyor')
        await pg.evaluate("const s=G33.spots.dur;P.x=s.x;P.y=s.y;cam.x=P.x;cam.y=P.y;G33.travel()")
        await pg.click('#mgx')
        await pg.wait_for_timeout(1200)
        ok(await pg.evaluate("$$('mg').style.display!=='flex'"), 'ring menüsü ✕ ile kapanıyor ve yeniden açılmıyor')
        await pg.evaluate("G33.travel()")
        await yolculuk(pg)
        await pg.wait_for_timeout(1200)
        ok(await pg.evaluate("!G33.here()&&$$('mg').style.display!=='flex'&&!!WP"), 'Davutpaşa’ya dönünce dersin rotası geri geliyor')
        await pg.evaluate("LF.tutDone=true;LF.tut=-1;WP=null")

        print('Makine öğrencisi')
        await pg.evaluate("hzMuaf(8,'İYS')")
        await pg.evaluate(KAPAT)
        ok(await pg.evaluate("G33.home()") == 'mak', 'bölüm Yıldız’da: Makine')
        await pg.evaluate("G33.travel()")
        await yolculuk(pg)
        ok(await pg.evaluate("G33.here()&&!G33.inPark()"), 'ringle Yıldız Kampüsü’ne varıldı')
        ok(await pg.evaluate("computeAct()?.t||''") == '🚌 Dönüş ringi', 'durakta dönüş ringi düğmesi')
        await pg.evaluate("G33.go('mak')")
        ok(await pg.evaluate("!!WP&&WP.R&&WP.R.length>1"), 'Makine Fakültesi’ne rota çiziliyor')
        await pg.evaluate("const d=bDoor(Y40.B.mak);P.x=d.x;P.y=d.y;cam.x=P.x;cam.y=P.y;P.inside=-1")
        await pg.evaluate("async()=>{for(let k=0;k<60&&P.inside<0;k++){K.w=1;await new Promise(r=>setTimeout(r,50))}K.w=0}")
        ok(await pg.evaluate("G33.enrolled()"), 'yürüyerek fakülteye girildi')
        await pg.evaluate("newDay(false)")
        await pg.evaluate(KAPAT)
        r = await pg.evaluate("({here:G33.here(),b:LF.sched.map(s=>s.b)})")
        ok(r['here'] and all(x == r['b'][0] for x in r['b']) and r['b'], 'ertesi sabah Yıldız’da, dersler Makine binasında')
        r = await pg.evaluate("(()=>{const d=bDoor(Y40.B.mak);P.x=d.x;P.y=d.y-1.2;P.inside=BI[Math.floor(P.x)+Math.floor(P.y)*GW];const s=LF.sched[0];CLOCK=s.t-5;lessons33();return s.att})()")
        ok(r, 'yoklama alındı')
        await pg.evaluate(KAPAT)

        print('Koru')
        await pg.evaluate("P.inside=-1;G33.teleport(G33.spots.kor.x,G33.spots.kor.y);CLOCK=900;G33.togglePark()")
        await pg.evaluate(KAPAT)
        ok(await pg.evaluate("G33.inPark()"), 'parka geçildi')
        r = await pg.evaluate("(()=>{const s=G33.secrets[0];P.x=s[0];P.y=s[1]+1;const a=computeAct();a&&a.f();return a&&a.t})()")
        ok(r == '✨ Parıltıyı incele', 'parıltı eylemi')
        await pg.evaluate(KAPAT)
        r = await pg.evaluate("(()=>{G33.secrets.forEach((s,i)=>{P.x=s[0];P.y=s[1];G33.discover(i)});return [Object.keys(G33.state().gems).length,!!G33.state().crown]})()")
        ok(r == [12, True], '12 sır ve taç')
        await pg.evaluate(KAPAT)

        print('Dönüş ve kayıt')
        await pg.evaluate("const s=G33.spots.kap;P.x=s.x;P.y=s.y;G33.togglePark();G33.teleport(G33.spots.dur.x,G33.spots.dur.y);CLOCK=800;G33.travel()")
        await yolculuk(pg)
        ok(await pg.evaluate("!G33.here()&&P.y<Y40.H0"), 'Davutpaşa’ya dönüldü')
        sv = await pg.evaluate("""(()=>{saveGame();const s=JSON.parse(localStorage.getItem('kampuslu_kayit_v1'));
          s.life.yildiz33={on:true,park:false,visits:{mak:3},room:'mak',x:444,y:72};s.pos=[950,668];s.inside=-1;return s})()""")
        await pg.evaluate("s=>{showTitle();startWorld(s.cfg,s)}", sv)
        await pg.wait_for_function("$('load').style.display!='flex'&&!TITLE_ON", timeout=30000)
        await pg.wait_for_timeout(2500)
        await pg.evaluate(KAPAT)
        r = await pg.evaluate("({here:G33.here(),d:Math.hypot(P.x-G33.spots.mak.x,P.y-G33.spots.mak.y),g40:LF.yildiz33.g40,v:LF.yildiz33.visits.mak})")
        ok(r['here'] and r['d'] < 8 and r['g40'] == 1 and r['v'] == 3, 'v1.63 kaydı Makine önüne bir kez taşındı, ziyaretler korundu')

        await b.close()
    print('\nHATALAR', len(HATA), HATA[:8])
    sys.exit(1 if HATA else 0)

asyncio.run(main())
