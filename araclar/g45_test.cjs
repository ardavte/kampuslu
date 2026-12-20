// G45 · npm install --no-save playwright && npx playwright install chromium webkit
// node araclar/g45_test.cjs [chromium|webkit]
// Öğrenciler istasyondan bisiklet/scooter alıp bırakır; bisiklet sayısı korunur; sürücü kendi görünüşünü taşır; oyuncu sürüşte mağaza kıyafetini giyer.
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.argv[2] || 'chromium';
const url = pathToFileURL(path.resolve(__dirname, '../oyna/index.html')).href;

(async()=>{
 const browser = await pw[engine].launch();
 const errors = [];
 const p = await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true,locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'});
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(90000);
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(()=>{window.NO_LOCK=true});
 await p.goto(url);
 await p.waitForSelector('#tnew');
 await p.click('#tnew');await p.fill('#cname','Deniz');
 await p.click('#cok');await p.waitForSelector('#prlskip');await p.click('#prlskip');
 await p.waitForFunction(()=>!!INTRO&&!!RIDE);
 const kur = await p.evaluate(()=>{
  RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;LF.lodge={type:'home'};
  LF.tutDone=true;LF.tut=-1;tutBanner();P.inside=-1;LF.y40park=1;LF.sched=[];LF.weather='gunes';
  while(weekday()>=5)LF.day++;CLOCK=8*60+40;
  window.dismiss=()=>{STQ.length=0;$$('dlg').style.display='none';if($$('mg').style.display==='flex')mgClose();if($$('kbook').style.display==='flex')closeBook()};dismiss();
  bikeSim();const i=BST.findIndex(s=>/Kütüphane/.test(s.nm)),o=G45.onu(i);P.x=o.x+3;P.y=o.y+3;cam.x=P.x;cam.y=P.y;LF.bst[i]=Math.max(LF.bst[i],4);
  window.toplam=()=>LF.bst.reduce((a,b)=>a+b,0)+LF.btr.length;
  window.gorulen=new Set();setInterval(()=>{for(const n of G45.aktif())gorulen.add(n.g45.ev)},100);
  return {i,toplam:toplam(),kalkis:G45.kalkis(),varis:G45.varis()}
 });
 assert.ok(kur.kalkis||kur.varis,'en az bir yolculuk başlamalı');
 const t0=kur.toplam;
 for(let k=0;k<15;k++){await p.waitForTimeout(2000);await p.evaluate(()=>dismiss());assert.equal(await p.evaluate(()=>toplam()),t0,'bisiklet sayısı korunmalı')}
 const r = await p.evaluate(()=>({ev:[...gorulen],aktif:G45.aktif().length}));
 console.log(engine,'evreler',r.ev.join(','),'aktif',r.aktif);
 assert.ok(r.ev.includes('sur'),'sürüş görülmeli');
 assert.ok(r.ev.includes('al')||r.ev.includes('bir'),'istasyonda alma ya da bırakma görülmeli');
 // sürücü sayfası öğrencinin görünüşüyle kurulur
 assert.ok(await p.evaluate(()=>!!G45.surucu(0,false)&&!!G45.surucu(7,true)),'sürücü sayfası');
 // yolculukta iptal (NPC başka yere taşınırsa) bisiklet kaybolmaz
 await p.evaluate(()=>{for(const n of G45.aktif())npcTasi(n,true)});
 assert.equal(await p.evaluate(()=>toplam()),t0,'iptalde bisiklet kaybolmamalı');
 // oyuncu: mağazadan alınan üst sürüşte de görünür
 const renk = await p.evaluate(()=>{const it=SHOP.find(q=>q[0]=='kolej_b');LF.outfit=LF.outfit||{};LF.outfit[it[3]]=it[0];heroRebuild();
  const d=riderSheet('').getContext('2d').getImageData(0,0,24,32).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200&&d[i]>d[i+1]*2.5&&d[i]>80)n++;return n});
 assert.ok(renk>10,'bordo kolej ceketi sürücüde görünmeli');
 assert.deepEqual(errors,[]);
 console.log('G45 OK',engine);
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
