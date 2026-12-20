"""Kampüslü G7 · Yalıtılmış Chromium oturumunda altı oyun sahnesini tekrarla.

Depo kökünde python3 araclar/g7_uzun_test.py
Hızlı kontrol için --tur 1 --ms 1000. Tam koşu en az altı dakika sürer.
Gerekenler: pip install playwright ve python3 -m playwright install chromium
Tarih yalnızca tarayıcı bağlamında lansman sonrasına alınır.
Her sahne için bir JSON satırı ve her tur sonunda bellek sayaçları yazılır.
"""

import argparse
import json
import time
from datetime import datetime
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument("--tur", type=int, default=12)
cli.add_argument("--ms", type=int, default=5000)
cli.add_argument("--masaustu", action="store_true")
cli.add_argument("--chromium", default=None)
args = cli.parse_args()
if args.tur < 1 or args.ms < 250:
    cli.error("En az bir tur ve sahne başına 250 ms gerekiyor.")


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
host = "http://127.0.0.1:" + str(server.server_port)


def page(b, kind="pc", date="2027-01-02T09:00:00Z"):
    mobile = kind != "pc"
    c = b.new_context(
        viewport={"width": 844, "height": 390}
        if mobile
        else {"width": 1366, "height": 768},
        locale="tr-TR",
        timezone_id="Europe/Istanbul",
        is_mobile=mobile,
        has_touch=mobile,
        device_scale_factor=1,
        service_workers="block",
    )
    c.route(
        "**/*",
        lambda route: (
            route.continue_()
            if route.request.url.startswith((host + "/", "file:", "data:", "blob:"))
            else route.abort()
        ),
    )
    p = c.new_page()
    p.on("pageerror", lambda e: print("JSERR", e.message[:120]))
    p.on(
        "console",
        lambda m: (
            print("ERR", m.text[:120])
            if m.type == "error" and "Failed to load" not in m.text
            else None
        ),
    )
    p.set_default_timeout(35000)
    p.clock.set_fixed_time(datetime.fromisoformat(date))
    return p


def start(p, which="Kültür Varlık"):
    t = time.monotonic()
    p.goto(host + "/oyna/", wait_until="domcontentloaded", timeout=110000)
    p.click("#tnew", timeout=110000)
    p.fill("#cname", "Deniz")
    print(
        "ready",
        round(time.monotonic() - t, 2),
        p.evaluate("()=>[GVER,GW,GH,WATER.length,OBJ.length]"),
    )
    if which:
        code = p.evaluate("v=>PROG.findIndex(p=>p[0].startsWith(v))", which)
        assert code != -1
        p.select_option("#cbolum", value=str(code))
    p.click("#cok")
    p.wait_for_selector("#prlskip")
    p.click("#prlskip")
    p.wait_for_function("()=>!!INTRO&&!!RIDE", timeout=65000)
    p.evaluate(
        """()=>{RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;LF.lodge={type:'home'};LF.tutDone=true;LF.tut=-1;tutBanner();STQ.length=0;P.inside=-1;CLOCK=425;$$('dlg').style.display='none';refreshQuick()}"""
    )
    p.wait_for_timeout(600)
    p.evaluate(
        """()=>{STQ.length=0;$$('dlg').style.display='none';if($$('mg').style.display==='flex')mgClose();if($$('kbook').style.display==='flex')closeBook()}"""
    )


def measure(pp, mode, rounds, ms):
    b = pp.chromium.launch(
        executable_path=args.chromium, args=["--disable-dev-shm-usage"]
    )
    p = page(b, mode)
    cdp = p.context.new_cdp_session(p)
    errors = []
    p.on("pageerror", lambda e: errors.append(e.message[:150]))
    start(p)
    print(
        "setup",
        p.evaluate(
            """()=>{window.orig=[places126[0].x,places126[0].y]; LF.sched=[];LF.event=null;window.lags=[];new PerformanceObserver(a=>lags.push(...a.getEntries().map(e=>Math.round(e.duration)))).observe({entryTypes:['longtask']});return [P.x,P.y,G33.home(),NPC.length,PAUSED(),LF.weather,SEAS]}"""
        ),
    )
    t = time.monotonic()
    sizes = []
    for n in range(rounds):
        for k in range(6):
            r = p.evaluate(
                """async ([k,n,ms])=>{
    // 0 ve 5 Davutpaşa, 1 ve 2 Yıldız, 3 fakülte içi, 4 koru.
    const pre=performance.now();if(mapOn)toggleMap();if($$('mg').style.display==='flex')mgClose();$$('dlg').style.display='none';STQ.length=0;
    tapStop();wpClear(false);let q;
    const a=G33.spots;
    CLOCK=[490,790,1230,630,1160,1300][k];LF.weather=['gunes','gunes','yagmur','bulut','kar','yagmur'][k];
    if(k===0||k===5){G33.teleport(...orig);q=bDoor(YDB)}
    if(k===1||k===2){const o=a[k===1?'dur':'bah'];G33.teleport(o.x,o.y);q=bDoor(Y40.B.mim)}
    if(k===3){const b=Y40.B[['mak','mim','gem'][n%3]],d=Kampus128.target(b);P.inside=b;P.x=cam.x=d.x;P.y=cam.y=d.y}
    if(k===4){const o=a.gol;G33.teleport(o.x,o.y);q=a.cay}
    zoomTo([1,1,.5,1.4,.65,.5][k]);let tx=performance.now();if(q)wpSet(q.x,q.y,'Rota');let route=performance.now()-tx;
    let t=performance.now();toggleMap();let map=performance.now()-t;toggleMap();saveGame();
    let setup=performance.now()-pre;
    if(k!==3)K['d']=1;
    await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
    const begin=performance.now(),wall=TIME,ij=[P.x,P.y],f=[];let last=begin;lags.length=0;
    await new Promise(resolve=>{function step(){const ts=performance.now();f.push(ts-last);last=ts;if(ts-begin<ms)requestAnimationFrame(step);else resolve()}requestAnimationFrame(step)});
    K.d=0;
    f.sort((a,b)=>a-b);const R=Math.round;
    return {k,n,frames:f.length,duration:R(last-begin),fps:R(f.length*1e4/(last-begin))/10,p95:R(f[Math.floor(f.length*.95)]),max:R(f.at(-1)),slow:f.filter(v=>v>50).length,long:lags.length,route:R(route),map:R(map),setup:R(setup),cached:CACHE.size,paused:PAUSED(),time:R((TIME-wall)*1000),moved:R(Math.hypot(ij[0]-P.x,ij[1]-P.y)),pos:[R(P.x),R(P.y),P.inside],npc:NPC.length,dom:document.getElementsByTagName('*').length}
   }""",
                [k, n, ms],
            )
            if k == 5:
                cdp.send("HeapProfiler.collectGarbage")
                m = cdp.send("Runtime.getHeapUsage")
                r["heap"] = {k: round(v / 1048576, 2) for k, v in m.items()}
                r["nodes"] = cdp.send("Memory.getDOMCounters")
                sizes.append(r["npc"])
            print(json.dumps(r), flush=True)
            if r["cached"] > 60:
                errors.append("Zemin önbelleği sınırı aşıldı.")
            if not r["time"] and not r["paused"]:
                errors.append("Oyun saati durdu.")
    if sizes and max(sizes) - min(sizes) > 3:
        errors.append("Yaya sayısı büyüdü: " + str(sizes))
    print("elapsed", round(time.monotonic() - t, 2), "errors", len(errors), errors[:3])
    b.close()
    if errors:
        raise RuntimeError(errors[:5])


if __name__ == "__main__":
    try:
        with sync_playwright() as pp:
            measure(pp, "pc" if args.masaustu else "mobile", args.tur, args.ms)
    finally:
        server.shutdown()
        server.server_close()
