// G70 · Ayazağa navigasyonu İTÜ Tayfa adıyla: uygulama, harita, rota, durak ve varış bildirimleri, Ahmet, eski kayıt.
// Depo kökünde: node araclar/g70_test.cjs [chromium|webkit]   (RESIM=klasör ekran görüntüsü bırakır)
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),tur=process.argv[2]||'chromium',RESIM=process.env.RESIM;
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const oyun=async(yol,v)=>{
   const p=await browser.newPage({viewport:v||{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];p.setDefaultTimeout(90000);
   p.on('pageerror',e=>{console.error(e.message,(e.stack||'').split('\n')[1]);hata.push(e.message)});
   await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
   await p.route('**/*',r=>{const u=new URL(r.request().url()),f={['/'+yol+'/']:'index.html',['/'+yol+'/surum.json']:'surum.json'}[u.pathname];return u.hostname==='127.0.0.1'&&f?r.fulfill({path:yol+'/'+f}):r.abort()});
   const ac=async kayit=>{await p.goto('http://127.0.0.1:8321/'+yol+'/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
    await p.evaluate(k=>startWorld(k?k.cfg:{name:'Deniz',cins:'b',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:1,clock:1,npc:1,traf:1,spawn:0},dir:0},k),kayit||null);
    await p.waitForFunction(k=>k?LF.friends&&!TITLE_ON&&document.getElementById('load').style.display!=='flex':PRL.on,!!kayit);
    await p.evaluate(()=>{if(PRL.on)prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge=LF.lodge||{type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();CLOCK=12*60;STQ.length=0;for(const i of ['dlg','mg','daysum'])$$(i).style.display='none'});
    await p.waitForTimeout(500);await p.evaluate(()=>{STQ.length=0;for(const i of ['dlg','mg','daysum'])$$(i).style.display='none'})};
   return {p,hata,ac}};
  const sina=async(p,ad,kampus)=>{
   const r=await p.evaluate(async()=>{phoneOpen();const a=document.querySelector('.app[data-a="harita"]'),i=a.querySelector('img');await i.decode();const t=a.textContent,w=i.naturalWidth;a.click();
    const o={uygulama:t,w,harita:$$('mhint').innerText,acik:mapOn};toggleMap();o.rozet=/data:image/.test(getComputedStyle($$('mini'),'::after').backgroundImage);
    const bil=()=>$$('toast').classList.contains('g52')?$$('toast').innerText:'';window.bil70=bil;return o});
   assert.equal(r.uygulama,ad);assert(r.w>=64&&r.acik&&r.rozet);assert(r.harita.includes(ad)&&r.harita.includes(kampus),r.harita)};
  // 1) Ayazağa, yeni oyun
  const {p,hata,ac}=await oyun('ayazaga');await ac();await sina(p,'İTÜ Tayfa','Ayazağa');
  const h=await p.evaluate(()=>document.documentElement.innerHTML);assert(!/Kampüs Rehberi|İTÜ Rehberi/.test(h));
  console.log('Uygulama adı, logo, harita kutusu ve mini harita rozeti geçti');
  const d=await p.evaluate(()=>{const o={},g=XOBJ.find(o=>o.k==='talk'&&o.t.id==='ahmet');
   P.x=g.x+1.4;P.y=g.y+.4;P.inside=-1;const i=D.bld.findIndex(x=>/^Uçak ve Uzay/.test(x.nm)),q=bDoor(i);wpSet(q.x,q.y,'Uçak ve Uzay Fak.');
   o.rota=bil70();o.tip=WP.tip&&WP.tip.long;o.yol=WP.R.length;
   const r=WP.tip.r,k=r.ST.findIndex(s=>s.nm===WP.tip.b),b=VEH.find(v=>v.r===r);Object.assign(b,{on:true,last:k,wait:5,s:r.ST[k].s});RIDE={b,ph:'ride',t:0};wpChk=TIME-1;wpTick();o.durak=bil70();RIDE=null;
   const v=wpGoal();P.x=v.x;P.y=v.y;wpChk=TIME-1;wpTick();o.varis=bil70();o.bitti=!WP;return o});
  assert.match(d.rota,/İTÜ Tayfa.*Uçak ve Uzay.*Ringi/s);assert(d.tip&&d.yol>3);assert.match(d.durak,/İTÜ Tayfa.*en yakın durak.*İN/s);assert.match(d.varis,/İTÜ Tayfa.*Hedefe vardın/s);assert(d.bitti);
  console.log('Rota, ring önerisi, durak ve varış bildirimleri geçti ·',d.tip);
  // 2) Ahmet: yürünebilir yerde duruyor, düğmesi doğru, bütün sözleri pencereye sığıyor
  await p.evaluate(()=>{const g=XOBJ.find(o=>o.k==='talk'&&o.t.id==='ahmet');P.x=g.x+1;P.y=g.y+.6;P.inside=-1;K.a=K.d=K.w=K.s=0;NPC.length=0});await p.waitForTimeout(1600);
  const a=await p.evaluate(async()=>{const g=XOBJ.find(o=>o.k==='talk'&&o.t.id==='ahmet'),e=lfPick,O=[];P.x=g.x+1;P.y=g.y+.6;const c=computeAct(),t=LF.today.talk;
   for(const s of g.t.L){lfPick=()=>s;computeAct().f();await new Promise(r=>setTimeout(r,90));if(typeof dlgFull==='function')dlgFull();const q=$$('dlg').getBoundingClientRect();O.push([$$('dlg').style.display!=='none'&&$$('dlg').innerText.includes("İTÜ Tayfa'dan Ahmet"),q.top>=0&&q.bottom<=innerHeight+1])}
   lfPick=e;return {dugme:c&&c.t,O,konustu:LF.talked.ahmet===1&&LF.today.talk===t+5,ses:LF.today.talk,yaya:XOBJ.filter(o=>o.k==='talk'&&o!==g&&Math.hypot(o.x-g.x,o.y-g.y)<2.5).length}});
  assert.match(a.dugme,/Tayfa'dan Ahmet$/);assert(a.konustu&&!a.yaya&&a.O.every(x=>x[0]&&x[1]),JSON.stringify(a));console.log('Ahmet ile konuşma geçti ·',a.dugme);
  if(RESIM){await p.waitForTimeout(2500);await p.screenshot({path:RESIM+'/ahmet.png'})}
  // 3) kayıt: eski bir kayıt (Ahmet'le konuşulmamış) aynen açılıyor
  const kayit=await p.evaluate(()=>{$$('dlg').style.display='none';saveGame();const k=JSON.parse(localStorage.getItem(SAVEKEY)),n=JSON.stringify(k).length;(function sil(o){for(const a in o)if(a==='talked')delete o[a].ahmet;else if(o[a]&&typeof o[a]==='object')sil(o[a])})(k);if(n===JSON.stringify(k).length)throw Error('kayıt beklenen biçimde değil');return k});
  await ac(kayit);await sina(p,'İTÜ Tayfa','Ayazağa');console.log('Eski kayıt geçti');
  assert.deepEqual(hata,[]);await p.close();
  // 4) Davutpaşa değişmedi
  const o=await oyun('oyna');await o.ac();await sina(o.p,'YTÜ Rehberi','Davutpaşa');assert(!await o.p.evaluate(()=>document.documentElement.innerHTML.includes('İTÜ Tayfa')));assert.deepEqual(o.hata,[]);
  console.log('Davutpaşa YTÜ Rehberi ile duruyor\nG70 geçti')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
