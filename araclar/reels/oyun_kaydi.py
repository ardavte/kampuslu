import asyncio, base64, os, json, subprocess, sys
from playwright.async_api import async_playwright
SES = '/home/claude/selinay/ses/'
D = [float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', SES + 's%d.mp3' % i])) + 0.75 for i in range(1, 9)]
FR = '/home/claude/selinay/fr/'
SADECE = sys.argv[1:]  # istenirse sadece belirli sahneler

HELP = r"""
window.bul=function(x,y,r){r=r||8;x=Math.floor(x);y=Math.floor(y);for(let d=0;d<=r;d++)for(let dy=-d;dy<=d;dy++)for(let dx=-d;dx<=d;dx++){
  if(Math.max(Math.abs(dx),Math.abs(dy))!==d)continue;const X=x+dx,Y=y+dy,i=X+Y*GW,t=T[i];
  if(BI[i]>=0||BLK[i])continue;if([8,11,1,2,3,5].includes(t))return{x:X+.5,y:Y+.5}}return{x:x+.5,y:y+.5}};
window.git=function(x,y){const s=Z*TS,sx=(x*s-cam.x*s+VW/2)/DPR,sy=(y*s-cam.y*s+VH/2)/DPR;tapGo(sx,sy,false)};
window.binRing=function(k){const r=RING,b=VEH.find(v=>v.r===r);b.on=true;b.s=Math.max(0,r.ST[k].s-115);b.last=k-1;b.wait=0;b.v=11;b.jolt=0;b.hb=false;RIDE={b:b,ph:'ride',t:0};P.inside=-1;WP=null;LF.weather='gunes'};
window.koy=function(x,y,z,dy){RIDE=null;WP=null;LF.weather='gunes';P.inside=-1;const q=bul(x,y,10);P.x=q.x;P.y=q.y;cam.x=P.x;cam.y=P.y-(dy||1.5);if(z)zoomTo(z);return q};
"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 540, "height": 400}, device_scale_factor=2)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: print('SAYFA HATASI:', str(e)[:400], (e.stack or '').split(chr(10))[1:3], flush=True))
        await pg.add_init_script("window.VOICE_OFF=true;window.NO_LOCK=true;window.G5_TARIH='2027-01-01T09:00:00Z';window.G21_TEST_SN=1500")
        await pg.clock.install()
        await pg.goto("file:///home/claude/kampuslu/oyna/index.html")
        await pg.clock.resume()
        await pg.wait_for_function("document.getElementById('title').style.display=='flex'", timeout=60000)
        await pg.evaluate("localStorage.clear();startWorld({name:'Selinay',cins:'k',look:{skin:0,hairs:1,hairc:3,top:7,pants:1,shoe:0,acc:0,bag:1},w:{seas:2,clock:1,npc:1,traf:1,spawn:0},dir:0},null)")
        await pg.wait_for_function("PRL.on", timeout=20000)
        await pg.evaluate(HELP)
        await pg.evaluate("prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.tutDone=true;LF.tut=-1;tutBanner();LF.hz='bolum';applySeas('yaz',true);LF.weather='gunes';LF.kar=0;CACHE.clear();"
                          "setInterval(()=>{if(window.__ui)return;STQ.length=0;['dlg','mg','quiz','kbook','daysum','phone','fin','pause'].forEach(id=>{const e=$$(id);if(e)e.style.display='none'})},50)")
        await pg.wait_for_timeout(3000)
        await pg.clock.pause_at(await pg.evaluate("Date.now()+300"))
        await pg.clock.run_for(600)
        info = await pg.evaluate("JSON.stringify({st:window.__st||null,kedi:(typeof KCAN!='undefined'&&KCAN&&KCAN.length)?KCAN.slice(0,4).map(k=>[Math.round(k.x),Math.round(k.y)]):null,agac:OBJ.filter(o=>o.n==='g5_agac').map(o=>[Math.round(o.x),Math.round(o.y)]),ydn:YDN&&[Math.round(YDN.x),Math.round(YDN.y)]})")
        print(info, flush=True)

        async def grab(nm, sec, each=None, fw=False):
            if SADECE and nm not in SADECE:
                return
            os.makedirs(FR + nm, exist_ok=True); n = int(sec * 30) + 1
            for i in range(n):
                if each: await each(i)
                await pg.clock.run_for(33)
                u = await pg.evaluate("document.getElementById('c').toDataURL('image/jpeg',.92)")
                open(f'{FR}{nm}/{i:04d}.jpg', 'wb').write(base64.b64decode(u.split(',')[1]))
                if fw:
                    v = await pg.evaluate("(()=>{const c=$$('g5fw');return c?c.toDataURL('image/png'):''})()")
                    if v: open(f'{FR}{nm}/fw{i:04d}.png', 'wb').write(base64.b64decode(v.split(',')[1]))
            import numpy as np
            from PIL import Image as _I
            f0=np.asarray(_I.open(f'{FR}{nm}/0000.jpg').convert('L'),dtype=np.int16);f1=np.asarray(_I.open(f'{FR}{nm}/{n-1:04d}.jpg').convert('L'),dtype=np.int16)
            fark=float(np.abs(f0-f1).mean())
            print(nm, n, 'fark=%.1f' % fark, 'DONMUŞ!' if fark < 0.5 else '', flush=True)

        async def ev(js, ms=400):
            await pg.evaluate(js)
            if not await pg.evaluate("isFinite(P.x)&&isFinite(P.y)&&isFinite(cam.x)&&isFinite(cam.y)"):
                print('UYARI: geçersiz konum, düzeltiliyor', js[:60], flush=True)
                await pg.evaluate("RIDE=null;koy(725,583,1.0)")
            await pg.clock.run_for(ms)

        # 1) açılış: kampüsün üstünden geniş ring turu (iç görünüm kapalı)
        await ev("koy(1257,640,.55,1);window.__rv=rideView;rideView=function(){};CLOCK=10*60;(()=>{binRing(2);zoomTo(.55)})()", 800)
        await grab('s1', D[0])
        await ev("rideView=window.__rv;RIDE=null")
        await ev("(()=>{CLOCK=10.5*60;const d=bDoor(134);const q=koy(d.x-5,d.y+3,1.8,1);git(q.x+9,q.y)})()", 300)
        await grab('s2', D[1])
        async def ui(nm, sec, js, each=None):
            if SADECE and nm not in SADECE: return
            os.makedirs(FR+nm,exist_ok=True);await pg.evaluate("window.__ui=1;"+js);await pg.clock.run_for(400);n=int(sec*30)+1
            for i in range(n):
                if each: await each(i)
                await pg.clock.run_for(33);open(f'{FR}{nm}/{i:04d}.jpg','wb').write(await pg.screenshot(type='jpeg',quality=90))
            await pg.evaluate("window.__ui=0;['phone','mg','kbook','dlg','g21'].forEach(i=>{const e=$$(i);if(e)e.style.display='none'});try{book126.style.display='none'}catch(e){}")
            print(nm,n,flush=True)
        await ui('s3',3.2,"LF.money=1840;openBook(3)")
        await ui('s3b',3.0,"LF.money=1840;openBook(3);setTimeout(()=>{const h=[...book126.querySelectorAll('h3')].find(e=>/Cüzdan/.test(e.textContent));if(h){let p=h.parentElement;while(p&&!(p.scrollHeight>p.clientHeight+20))p=p.parentElement;if(p)p.scrollTop+=h.getBoundingClientRect().top-p.getBoundingClientRect().top-8}},60)")
        await ev("(()=>{const d=bDoor(39);interior(39);P.inside=-1;P.x=d.x;P.y=d.y-1.5;cam.x=P.x;cam.y=P.y-4;zoomTo(1.2);git(d.x-6,d.y-10)})()", 600); await grab('s4a', 3.0)
        await ev("(()=>{RIDE=null;CLOCK=12.5*60;const d=bDoor(ESKB);const q=koy(d.x,d.y+4,1.3,1);git(d.x,d.y+1)})()", 300); await grab('s4b', 3.0)
        await ev("(()=>{const d=bDoor(41);P.inside=-1;P.x=d.x;P.y=d.y+2;cam.x=P.x;cam.y=P.y+1;zoomTo(1.2);git(d.x+5,d.y+5)})()", 600); await grab('s5a', 3.0)
        await ev("(()=>{RIDE=null;CLOCK=15*60;const q=koy(590,600,1.4,1);git(q.x,q.y+5)})()", 300); await grab('s5b', 3.0)
        await ui('s6a',2.6,"g21Basla(0)")
        await ui('s6b',2.6,"try{const o=g34D();o.puan=640;o.tahmin=4;g34Yaz(o);g21Bitir(false,'erken');$$('dlg').style.display='none'}catch(e){};phoneOpen();phoneApp('lig')")
        async def tahmin(i):
            if i==40: await pg.evaluate("""(()=>{const h=g18Hedef(g18No()),A=g18Adaylar().kutu,c=$$('g18h'),R=c.getBoundingClientRect();const x=h.x+90,y=h.y-60;c.dispatchEvent(new PointerEvent('pointerdown',{clientX:R.left+(x-A.x0)/(A.x1-A.x0)*R.width,clientY:R.top+(y-A.y0)/(A.y1-A.y0)*R.height,bubbles:true}));$$('g18t').click()})()""")
            if i==95: await pg.evaluate("""(()=>{const h=g18Hedef(g18No()),A=g18Adaylar().kutu,c=$$('g18h'),R=c.getBoundingClientRect();const x=h.x+5,y=h.y+3;c.dispatchEvent(new PointerEvent('pointerdown',{clientX:R.left+(x-A.x0)/(A.x1-A.x0)*R.width,clientY:R.top+(y-A.y0)/(A.y1-A.y0)*R.height,bubbles:true}));$$('g18t').click()})()""")
        await ui('s7',D[6],"$$('phone').style.display='none';localStorage.removeItem('kampuslu_tahmin');g18No=()=>1;g18Ac()",tahmin)
        # 8) yılbaşı gecesi: ağaçlar ve havai fişek
        await ev("(()=>{CLOCK=23.4*60;const o=OBJ.filter(o=>o.n==='g5_agac').sort((a,b)=>Math.hypot(a.x-1257,a.y-630)-Math.hypot(b.x-1257,b.y-630))[0];LF.lodge=null;const q=koy(o.x+1.5,o.y+.8,1.6,1.8);git(q.x+3,q.y)})()", 900)
        print('gizli yer:', await pg.evaluate("window.__sir"), flush=True)
        await grab('s8', D[7], fw=True)
        await b.close()

asyncio.run(main())
