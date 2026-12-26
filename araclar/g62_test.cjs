// G62 · Ayazağa 1.3 sınaması: anıtlar, Gölet ve Keşif Defteri, CRN yarışı, Roket Atölyesi, etkinlikler, konuşmalar.
// Depo kökünde: node araclar/g62_test.cjs [chromium|webkit]
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('fs');
const tur=process.argv[2]||'chromium';
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];p.setDefaultTimeout(60000);
  p.on('pageerror',e=>{console.error(e.message,(e.stack||'').split('\n')[1]);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url()),f={'/ayazaga/':'index.html','/ayazaga/surum.json':'surum.json'}[u.pathname];return u.hostname==='127.0.0.1'&&f?r.fulfill({path:'ayazaga/'+f,contentType:f.endsWith('html')?'text/html; charset=utf-8':'application/json'}):r.abort()});
  const ac=async kayit=>{await p.goto('http://127.0.0.1:8321/ayazaga/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
   await p.evaluate(k=>startWorld(k?k.cfg:{name:'Oyuncu62',cins:'b',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},k),kayit||null);
   await p.waitForFunction(k=>k?LF.friends&&LF.anit&&!TITLE_ON&&document.getElementById('load').style.display!=='flex':PRL.on,!!kayit);
   await p.evaluate(()=>{if(PRL.on)prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();LF.hz='bolum';LF.sched=[];LF.event=null;STQ.length=0;setInterval(()=>{STQ.length=0;$$('dlg').style.display='none';$$('daysum').style.display='none'},40);
    window.git=(x,y)=>{const q=freeNear(x,y,0)||{x,y};P.inside=-1;P.x=q.x;P.y=q.y;cam.x=P.x;cam.y=P.y}});await p.waitForTimeout(900)};
  await ac();

  // 1. anıtlar: hepsine metrodan yürünür, hepsi incelenir
  const a=await p.evaluate(()=>{const m=metroCikis(),o={kotu:[],ad:[]};LF.weather='gunes';CLOCK=13*60;for(const q of ANIT){const h=freeNear(q.x,q.y+1,0),r=h&&pfPath(m.x,m.y,h.x,h.y,[]),s=r&&r.at(-1);if(!s||Math.hypot(s[0]-h.x,s[1]-h.y)>2)o.kotu.push('yol '+q.id);if(Math.hypot(h.x-q.x,h.y-q.y)>q.r)o.kotu.push('uzak '+q.id);
     P.inside=-1;P.x=h.x;P.y=h.y;DG.L.length=0;const e=computeAct();o.ad.push(q.id+':'+(e&&e.t));if(!e)o.kotu.push('eylem '+q.id);if(q.f){const [b,t]=q.f();if(!b||!t||t.length>330)o.kotu.push('söz '+q.id)}if(e&&/^(İncele|Oku|Dürbün|Fidan|Roket)/.test(e.t))e.f();if(RKT)RKT13.kapat();mgClose()}
    o.bas=['hafiza','simge'].map(k=>!!LF.ach[k]);const c=[...'0123456789'];return o});
  assert.deepEqual(a.kotu,[]);assert.deepEqual(a.bas,[true,true],a.ad.join(' '));console.log('Anıtlar:',a.ad.length,'yer, hepsi yürünerek ulaşılıyor');

  // 2. doğa: her tür kendi mevsiminde ve yerinde çıkar; koşan kaçırır, yürüyen gözlemler
  const d=await p.evaluate(()=>{const o={kotu:[],cikan:new Set()};for(const k of DOGA){if(!PK['dg_'+k.id]||!PK['dg_'+k.id+'_s'])o.kotu.push('çizim '+k.id);if(k.bilgi.length>125)o.kotu.push('uzun '+k.id)}
    const Y=[[1317,887],[1398,1030],[1382,909],[1290,830],[790,690],[690,365],[640,700],[940,700],[600,480],[1270,1080]];
    for(const ay of [0,3,4,6,7,9,10,11]){LF.cal0=new Date(2026,ay,15).getTime();LF.day=1;LF.weather='gunes';for(const s of [9,13,18.5,22])for(const [x,y] of Y)for(let k=0;k<8;k++){CLOCK=s*60;P.x=x;P.y=y;P.inside=-1;cam.x=x;cam.y=y;DG.L.length=0;dgDogur(true);for(const q of DG.L){const t=DOGA[q.s];o.cikan.add(t.id);if(!dgUygun(t))o.kotu.push('zaman '+t.id)}if(DG.L.length>24)o.kotu.push('kalabalık '+DG.L.length)}}
    o.yok=DOGA.filter(k=>!o.cikan.has(k.id)).map(k=>k.id);o.n=DOGA.length;o.cikan=o.cikan.size;return o});
  assert.deepEqual(d.kotu,[]);assert.deepEqual(d.yok,[],'hiç çıkmayan tür');assert.equal(d.n,36);
  const g=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));LF.cal0=new Date(2026,4,15).getTime();LF.day=1;CLOCK=11*60;LF.weather='gunes';LF.doga={};git(790,690);await w(300);const o={};
    const kus=()=>{DG.L.length=0;const s=DOGA.findIndex(k=>k.id=='leskargasi');DG.L.push({s,x:P.x+3.5,y:P.y,d:1,st:'dur',t:9,ph:0});DG.t=5};kus();await w(120);o.eylem=computeAct()?.t;computeAct().f();o.defter=LF.doga.leskargasi;o.kart=$$('mg').style.display;mgClose();
    kus();DG.L[0].x=P.x+4.4;DG.vx=8;const _p=P.x;dgTik();TIME+=.05;DG.px=P.x-.4;dgTik();o.kosu=DG.L[0]?.st;
    git(1317,887);await w(300);LF.yem13=1;DG.L.length=0;DG.t=5;DG.L.push({s:0,x:P.x+4,y:P.y-3.5,d:1,st:'dur',t:9,ph:0,goz:1});const e=computeAct();o.yem=e?.t;return o});assert.match(g.yem,/^Yem at/);
  assert.match(g.eylem,/^Gözlemle/);assert.equal(g.defter,1);assert.equal(g.kart,'flex');assert.equal(g.kosu,'uc');console.log('Doğa:',d.cikan,'türün hepsi kendi yerinde çıktı ·',JSON.stringify(g));

  // 3. CRN: her kayıt günü çakışmasız çözülebilir; erken basan bekler; çakışan ve dolan ders alınamaz
  const c=await p.evaluate(async()=>{const o={coz:0,rahat:0,kotu:[]};for(let n=0;n<400;n++){const D=CRN13.kur();if(new Set(D.flatMap(d=>d.S.map(s=>s.crn))).size!=15)o.kotu.push('aynı CRN');const ara=(i,K,s)=>i==5?true:D[i].S.some(q=>!K.has(q.slot)&&(!s||q.slot>=5)&&(K.add(q.slot),ara(i+1,K,s)||(K.delete(q.slot),false)));if(ara(0,new Set()))o.coz++;if(ara(0,new Set(),1))o.rahat++}
    CRN13.ac();$$('crnb').click();const C=CRN;CRN13.istek();o.erken=C.bek>performance.now()+2500;C.t0=performance.now()-300;C.bek=0;const D=C.D,K=new Set();D.forEach(d=>{const j=d.S.findIndex(s=>!K.has(s.slot)&&s.slot<5);d.sec=j>=0?j:d.S.findIndex(s=>!K.has(s.slot));K.add(d.S[d.sec].slot)});D[4].S[D[4].sec].slot=D[0].S[D[0].sec].slot;D[3].S[D[3].sec].tau=.01;CRN13.istek();await new Promise(r=>setTimeout(r,1300));o.al=D.map(d=>d.al>=0?1:0).join('');o.hata=[D[3].hata,D[4].hata];$$('crnk').click();o.son=C.ev;o.kayit=LF.crn13;$$('crnk').click();o.kapali=!CRN&&!PAUSED();return o});
  assert.deepEqual(c.kotu,[]);assert.equal(c.coz,400);assert(c.rahat>40);assert(c.erken);assert.equal(c.al,'11100');assert.deepEqual(c.hata,['dolu','cak']);assert.equal(c.son,'son');assert.equal(c.kayit.en,3);assert(c.kapali);console.log('CRN: 400 kayıt gününün hepsi çözülebilir, 08:30 dersi olmadan',c.rahat);

  // 4. roket: sağlam iniş, erken paraşüt, dengesiz tasarım
  const uc=(t,k)=>p.evaluate(([t,k])=>new Promise(r=>{LF.money=900;RKT13.ac();Object.assign(LF.roket13,t);RKT13.kapat();RKT13.ac();$$('rkf').click();RKT.t=-.05;const z=setInterval(()=>{if(RKT.ev=='son'){clearInterval(z);const o={max:RKT.max,par:RKT.par,yirt:RKT.yirt,p:LF.roket13.en};RKT13.kapat();r(o)}else if(RKT.ev=='ucus'&&RKT.t>1.5&&(k=='iyi'?RKT.v<4:k=='erken'&&RKT.v<60))RKT.ac()},10)}),[t,k]);
  const r1=await uc({burun:2,govde:1,kanat:1,motor:2,balast:20},'iyi'),r2=await uc({burun:2,govde:1,kanat:1,motor:2,balast:20},'erken'),r3=await uc({burun:1,govde:0,kanat:0,motor:2,balast:0},'yok');
  assert(r1.par&&r1.max>180&&r1.max<320,JSON.stringify(r1));assert(r2.yirt&&!r2.par);assert(!r3.par&&r3.max<r1.max*.8,JSON.stringify(r3));console.log('Roket:',Math.round(r1.max),'m sağlam ·',Math.round(r2.max),'m yırtık ·',Math.round(r3.max),'m dengesiz');

  // 5. etkinlikler: takvime dağılır, yerine yürünür, katılım bir kez sayılır
  const e=await p.evaluate(()=>{const o={kotu:[],say:{}},m=metroCikis();for(const [y,a,g] of [[2027,0,1],[2027,1,10],[2027,8,20],[2027,4,1]]){LF.cal0=new Date(y,a,g).getTime();LF.termDone=true;for(let n=1;n<=40;n++){LF.day=n;LF.weather='bulut';const q=rollEvent();if(q&&ETK13.is[q.id]){o.say[q.id]=(o.say[q.id]||0)+1;if(n<=3)o.kotu.push('erken '+q.id)}}}
    for(const id in ETK13.is){LF.day=20;LF.event={id,nm:'x',txt:'y'};LF.today=newToday();ETK13.kur();CLOCK=13*60;const y=ETK13.yer,h=freeNear(y.gx||y.x,y.gy||y.y,0),r=pfPath(m.x,m.y,h.x,h.y,[]),s=r&&r.at(-1);if(!s||Math.hypot(s[0]-h.x,s[1]-h.y)>2)o.kotu.push('yol '+id);P.inside=-1;P.x=h.x;P.y=h.y;DG.L.length=0;const k=computeAct();if(!k||k.f!==ETK13.is[id])o.kotu.push('eylem '+id+' '+(k&&k.t));if(!today126().includes('etk13:git'))o.kotu.push('ajanda '+id);const n=ETK13.nes.length+ETK13.kisi.length;LF.event=null;ETK13.kur();if(ETK13.nes.length||OBJ.some(q=>/^etk_/.test(q.n||'')&&!ETK13.nes.includes(q)))o.kotu.push('kalıntı '+id);if(!n)o.kotu.push('boş '+id)}
    LF.event={id:'bioblitz'};LF.today=newToday();ETK13.kur();ETK13.is.bioblitz();LF.today.doga=6;const p0=LF.money;ETK13.is.bioblitz();o.bio=[LF.today.etk13,LF.money-p0];LF.event=null;ETK13.kur();return o});
  assert.deepEqual(e.kotu,[]);assert.equal(Object.keys(e.say).length,5,JSON.stringify(e.say));assert.deepEqual(e.bio,[1,80]);console.log('Etkinlikler:',JSON.stringify(e.say));

  // 6. konuşmalar: her yerde yan yana iki kişi, sözler balona sığar
  const k=await p.evaluate(()=>{const o={kotu:[],n:0};for(const y in ETK13.kon.SOZ)for(const s of ETK13.kon.SOZ[y]){o.n++;if(s.length<2||s.length>6)o.kotu.push(s[0]);for(const t of s)if(t.length>46||/["<>]/.test(t))o.kotu.push(t)}o.yer=Object.keys(ETK13.kon.YER).length;if(Object.keys(ETK13.kon.SOZ).join()!==Object.keys(ETK13.kon.YER).join())o.kotu.push('yer listesi');return o});
  assert.deepEqual(k.kotu,[]);console.log('Konuşmalar:',k.n,'söyleşi,',k.yer,'yerde');

  // 7. kayıt: yeni alanlar saklanır; bu alanları hiç bilmeyen 1.2 kaydı da açılır
  await p.evaluate(()=>{LF.fidan13=[[1,LF.day]];LF.crn13={n:4,en:5,sure:900,puan:50};git(790,690);LF.day=9;saveGame()});const kayit=await p.evaluate(()=>lsGet());await ac(kayit);
  assert.deepEqual(await p.evaluate(()=>[LF.crn13.en,LF.fidan13.length,Object.keys(LF.anit).length>10,LF.doga.leskargasi>0]),[5,1,true,true]);
  for(const q of ['doga','anit','fidan13','yem13','crn13','roket13','etk13','tan13','roketGun'])delete kayit.life[q];await ac(kayit);
  assert.deepEqual(await p.evaluate(()=>{computeAct();checkQuests();phoneApp('kesif');return[Object.keys(LF.doga).length,Object.keys(LF.anit).length,LF.fidan13.length,LF.day,document.querySelectorAll('#phbody .dgc').length]}),[0,0,0,9,36]);console.log('Kayıt: 1.3 alanları saklanıyor, 1.2 kaydı açılıyor');
  assert.deepEqual(hata,[]);console.log('G62 sınaması geçti ('+tur+')');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
