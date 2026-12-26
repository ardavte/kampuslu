// G57 · yüz yüze sohbet sınaması. Depo kökünde: node araclar/g57_test.cjs [chromium|webkit]   (RESIM=klasör ile ekran görüntüsü bırakır)
const pw=require('playwright'),assert=require('node:assert/strict');
const tur=process.argv[2]||'chromium',RESIM=process.env.RESIM;
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];
  p.on('pageerror',e=>{console.error(e.message);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='127.0.0.1')return r.abort();const f={'/oyna/':'index.html','/oyna/surum.json':'surum.json'}[u.pathname];return f?r.fulfill({path:'oyna/'+f}):r.abort()});
  await p.goto('http://127.0.0.1:8321/oyna/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
  await p.evaluate(()=>startWorld({name:'Deniz',cins:'e',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},null));
  await p.waitForFunction(()=>PRL.on);
  await p.evaluate(()=>{prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();LF.hz='bolum';LF.sched=[];LF.event=null;LF.memleket='Gaziantep';STQ.length=0;
   setInterval(()=>{STQ.length=0;$$('dlg').style.display='none';$$('daysum').style.display='none';$$('mg').style.display='none'},40);
   // yanına ışınlan, isteğe göre saat ve durum
   window.yanina=(i,saat=14*60)=>{CLOCK=saat;RIDE=null;INTRO=null;P.inside=-1;const a=actors126[i];let q=freeNear(a.x+1.5,a.y+.6,0);if(!q||Math.hypot(q.x-a.x,q.y-a.y)>2.6)q=a;P.x=q.x;P.y=q.y;cam.x=P.x;cam.y=P.y};
   // sahneyi hızla oynatır; sec(l) her seçimde dizin döndürür
   window.oynat=async(sec,max=80)=>{const l=[];for(let n=0;n<max&&G57.acik();n++){const d=G57.durum();if(!d)break;if(d.yaz){G57.dokun();continue}
    if(!d.sec){l.push(d.metin);G57.dokun()}else{l.push(d.metin,d.sec);const k=sec(d.sec,d);if(k<0){G57.kapat()}else G57.sec(k)}
    if(!G57.acik()||n%6===5)await new Promise(r=>setTimeout(r,20))}
    for(let n=0;n<40&&G57.acik();n++)await new Promise(r=>setTimeout(r,25));return l}});
  await p.waitForTimeout(1800);

  // 1. düğme sahneyi açar, Ajanda açılmaz; iki kişi birbirine döner, kayıt sahne sonunda düşer
  const a=await p.evaluate(async()=>{const o={};for(let k=0;k<12&&!/Ece/.test(ACT?.t||'');k++){yanina(0);await new Promise(r=>setTimeout(r,450))}o.dugme=ACT?.t;o.dm=friend126(0).dm.length;ACT.f();o.acik=G57.acik();o.kitap=book126.style.display;const s=CLOCK;
   await new Promise(r=>setTimeout(r,2600));const q=actors126[0];o.saat=CLOCK===s;o.yon=[P.d8,q.d8].sort().join();o.ara=Math.hypot(P.x-q.x,P.y-q.y);o.hud=getComputedStyle($$('hud')).visibility;
   o.metin=G57.durum().metin;return o});
  assert.match(a.dugme,/Ece ile konuş/);assert(a.acik&&a.saat);assert.notEqual(a.kitap,'flex');assert.equal(a.yon,'2,6');assert(a.ara>1&&a.ara<2.6,'ara '+a.ara);assert.equal(a.hud,'hidden');assert.match(a.metin,/^Selam! Ben Ece/);
  if(RESIM)await p.screenshot({path:RESIM+'/g57_1.png'});
  const b=await p.evaluate(async()=>{const l=await oynat(s=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0),f=friend126(0);return{l,dm:f.dm.length,puan:f.points,b:f.hik57,talk:f.talk===LF.day,ch:f.chapter,zoom:zm,sohbet:actors126[0].sohbet,hud:getComputedStyle($$('hud')).visibility}});
  assert.equal(b.dm,a.dm,'yüz yüze söz mesaj kutusuna düştü');assert(b.talk&&b.ch===1&&b.puan>=10);assert.deepEqual([b.b.b,b.b.s.kemer,b.b.f[0]],[1,1,'Kışla’nın kemerleri']);assert.equal(b.zoom,1);assert.equal(b.sohbet,0);assert.equal(b.hud,'visible');
  console.log('Sahne, dönüş, kayıt');

  // 2. aynı gün ikinci konuşma kısa sürer, bölüm atlamaz; yarıda kapatılan bölüm kaydedilmez
  const c=await p.evaluate(async()=>{const o={},f=friend126(0);yanina(0);await new Promise(r=>setTimeout(r,300));G57.konus(0);o.tekrar=(await oynat(s=>s.indexOf('Görüşürüz'))).length;o.b=f.hik57.b;
   yanina(1);await new Promise(r=>setTimeout(r,200));G57.konus(1);for(let k=0;k<6;k++)G57.dokun();document.querySelector('#yy57 .kap').click();await new Promise(r=>setTimeout(r,500));o.kapali=!G57.acik();o.aras=[friend126(1).hik57.b,friend126(1).talk===LF.day];return o});
  assert(c.tekrar<=4);assert.equal(c.b,1);assert(c.kapali);assert.deepEqual(c.aras,[0,false]);console.log('Tekrar ve yarıda kapatma');

  // 3. 12 arkadaşın bütün bölümleri, üç farklı seçim yoluyla baştan sona
  const h=await p.evaluate(async()=>{const o={bolum:0,soz:0,kotu:[]};
   for(let yol=0;yol<3;yol++){for(const f of LF.friends){delete f.hik57;f.chapter=0;f.memory=false;f.points=0}
    for(let i=0;i<12;i++)for(let b=0;b<G57.hik[i].length;b++){
     LF.day++;LF.today=newToday();LF.today.practice=0;LF.kalpler36.people.forEach(r=>{r.away=0;r.issue=0;r.step=0});LF.kalpler36.pairs=[];LF.friends.forEach(f=>f.points=Math.min(f.points,18));LF.weather='gunes';
     yanina(i);const k0=friend126(i).hik57?.b||0;G57.konus(i);if(!G57.acik()){o.kotu.push(['açılmadı',i,b]);continue}
     const l=await oynat((s,d)=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):(yol+s[0].length*(yol===2?1:0))%s.length);
     o.bolum++;o.soz+=l.length;if(friend126(i).hik57.b!==k0+1)o.kotu.push(['ilerlemedi',i,b]);
     for(const t of l.flat())if(/Deniz|undefined|\{|\}|\[|\||>/.test(t)||!t)o.kotu.push([i,b,t]);if(l.length<6)o.kotu.push(['kısa',i,b,l.length])}
    for(let i=0;i<12;i++)if(!friend126(i).memory||!friend126(i).caption)o.kotu.push(['anı',i])}
   o.kedi=LF.kalpler36.people[2].cat;return o});
  assert.deepEqual(h.kotu,[]);assert.equal(h.bolum,192);assert.match(h.kedi,/Pusula|Zeytin/);console.log('Bölümler:',h.bolum,'oynanış ·',h.soz,'söz');

  // 4. hikâye bitince günlük sohbetler: 40 gün boyunca hiç tekrar yok, koşullu olan yalnız koşulunda çıkar
  const g=await p.evaluate(async()=>{const o={tekrar:[],yanlis:[]},gor=new Set();LF.soh57=[];
   for(let n=0;n<40;n++){LF.day++;LF.today=newToday();LF.today.practice=0;LF.weather=n%4?'gunes':'yagmur';const i=n%12;LF.kalpler36.people.forEach(r=>{r.away=0});yanina(i,[600,760,1100][n%3]);G57.konus(i);await oynat(s=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0);
    const k=LF.soh57.at(-1);if(gor.has(k))o.tekrar.push(k);gor.add(k);const q=G57.ortak.find(x=>x.ad===k);if(q?.c?.includes('~yagmur')&&LF.weather!=='yagmur')o.yanlis.push(k)}
   o.n=gor.size;return o});
  assert.deepEqual([g.tekrar,g.yanlis,g.n],[[],[],40]);console.log('Günlük sohbet: 40 gün, tekrar yok');

  // 5. buluşma planı ve ilişki adımları yüz yüze yürür
  const r=await p.evaluate(async()=>{const o={},i=6,f=friend126(i),R=LF.kalpler36.people[i],yeni=()=>{LF.day++;LF.today=newToday();LF.today.practice=0;LF.energy=100;LF.kalpler36.people.forEach(r=>{r.away=0;r.issue=0});yanina(i)};
   const bul=re=>s=>{const k=s.findIndex(x=>re.test(x));return k>=0?k:s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0};
   yeni();LF.friends.forEach(q=>q.points=0);f.met=0;G57.konus(i);await oynat(bul(/buluşalım mı/));o.plan=f.planDay===LF.day;
   LF.today.eat=1;yanina(i);const p0=f.points;G57.konus(i);const b=await oynat(bul(/vakit geçirelim/));o.bulus=[f.met===LF.day,f.points>p0,b.at(-1)];
   f.points=30;LF.kalpler36.pairs=[];LF.kalpler36.acik=[0,2,8,9];R.off=false;yeni();f.unread=false;const d0=f.dm.length;G57.konus(i);const l=await oynat(bul(/Sana bir şey söylemek|Senden hoşlanıyorum|Çok isterim/));o.itiraf=[R.step,f.dm.length-d0,f.unread,l.at(-1)];
   R.dates=2;R.special=true;yeni();G57.konus(i);await oynat(bul(/bir şey soracağım|Sevgili olalım/));o.sevgili=R.step;
   yeni();LF.kalpler36.people[i].issue=1;G57.konus(i);await oynat(bul(/Konuşmamız|Özür dile/));o.baris=[R.issue,R.flags.fight];
   // özel buluşma sahnesi: planla, yerine git, resimli sahnede cevapla
   yeni();LF.weather='yagmur';openBook(1,i);book126.querySelector('[data-do="g36:home:"]').click();book126.querySelector('[data-do="g36:dates:"]').click();o.dates0=R.dates;
   const db=[...book126.querySelectorAll('[data-do^="g36:choose:"]:not([disabled])')].find(x=>x.dataset.do==='g36:choose:4');db.click();
   if(!G57.acik()){const pl=LF.kalpler36.plan;o.plan2=pl;closeBook();const q=places126[2];const z=freeNear(q.x,q.y,1)||q;P.x=z.x;P.y=z.y;G57.randevu(i,4)}
   o.resim=!!document.querySelector('#yy57 .res img');await new Promise(r=>setTimeout(r,500));return o});
  if(RESIM)await p.screenshot({path:RESIM+'/g57_2.png'});
  assert(r.plan);assert(r.bulus[0]&&r.bulus[1]);assert.match(r.bulus[2],/paydosumu/);assert.equal(r.itiraf[0],2);assert.equal(r.itiraf[1],0);assert(!r.itiraf[2]);assert.equal(r.sevgili,3);assert.deepEqual(r.baris,[0,1]);assert(r.resim);
  const r2=await p.evaluate(async()=>{const i=6,R=LF.kalpler36.people[i],d=R.dates,l=await oynat(()=>1);return[R.dates-d,R.album[0].k,l.length,getComputedStyle(document.querySelector('#yy57 .res')).display]});
  assert.deepEqual(r2.slice(0,2),[1,4]);assert(r2[2]>=3);console.log('Buluşma, itiraf, barışma, buluşma sahnesi');

  // 6. aynı cinsiyetten oyuncuya kapalı karakter: kendisi söyler, önceden hiçbir yerde görünmez
  const s=await p.evaluate(async()=>{const i=1,f=friend126(i),R=LF.kalpler36.people[i];LF.kalpler36.people.forEach(r=>{r.step=0;r.issue=0;r.away=0});LF.day++;LF.today=newToday();f.points=30;R.off=false;LF.kalpler36.acik=[0,2,8,9];LF.kalpler36.pairs=[];yanina(i);G57.konus(i);
   const l=await oynat(s=>{const k=s.findIndex(x=>/Sana bir şey söylemek|Senden hoşlanıyorum/.test(x));return k>=0?k:s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0});return[R.step,R.off,l.flat().join(' ')]});
  assert.equal(s[0],0);assert(s[1]);assert.match(s[2],/arkadaşım olarak/);console.log('Kapalı cevap');

  // 7. eski kayıt: ilerlemesi olan oyuncu tanışma sözünü duymaz; Ajanda kartı açılır
  const e=await p.evaluate(async()=>{const f=friend126(4);delete f.hik57;f.chapter=3;f.talk=0;LF.day++;LF.today=newToday();LF.kalpler36.people.forEach(r=>r.away=0);yanina(4);G57.konus(4);G57.dokun();G57.dokun();const m=G57.durum().metin;await oynat(s=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0);yanina(4);openBook(1,4);const h=book126.textContent;closeBook();
   openBook(1);const l=book126.querySelectorAll('[data-do^="konus:"]').length;closeBook();return{m,h,l}});
  assert.match(e.m,/^Selam! Voleybol antrenmanından/);assert.match(e.h,/Hikâyeniz · 1\/5/);assert(!/undefined/.test(e.h));assert(e.l>=1);console.log('Eski kayıt ve Ajanda');

  // 7b. konuşan ağız: harflere göre şekil değiştirir, kapanıp durur; m b p dudağı kapatır
  const m=await p.evaluate(()=>{const M=agiz53(),k=[];M.basla('Merhaba, bugün bol bol yağmur var!',13);for(let n=0;n<150;n++)k.push(M.tik(1/30));const ac=x=>x?x-100&3:0;let sic=0;for(let n=1;n<k.length;n++)sic=Math.max(sic,Math.abs(ac(k[n])-ac(k[n-1])));
   const a=portre53(bak53(actors126[0].s),'mutlu',0),b=portre53(bak53(actors126[0].s),'mutlu',103+4);return{cesit:new Set(k).size,son:k.at(-1),acik:k.some(x=>ac(x)===3),kapali:k.some(x=>x&&(x-100>>4&3)===1),sic,fark:a!==b}});
  assert(m.cesit>=8&&m.acik&&m.kapali&&m.fark,JSON.stringify(m));assert.equal(m.son,0);console.log('Ağız: '+m.cesit+' ayrı şekil');

  // 8. klavye, küçük ekran ve taşma
  for(const [w,hh] of[[667,375],[568,320],[1280,720],[390,844]]){
   await p.setViewportSize({width:w,height:hh});await p.waitForTimeout(150);
   const t=await p.evaluate(async()=>{const i=0,f=friend126(i);LF.day++;LF.today=newToday();f.hik57={b:0,s:{},f:[],e:0};LF.kalpler36.people.forEach(r=>r.away=0);yanina(i);G57.konus(i);for(let k=0;k<20&&G57.durum().sec?.length!==3;k++)G57.durum().sec?G57.sec(0):G57.dokun();await new Promise(r=>setTimeout(r,700));
    const q=document.querySelector('#yy57 .pan').getBoundingClientRect(),b=[...document.querySelectorAll('#yy57 .sec button')].map(x=>x.getBoundingClientRect());return{sol:q.left,sag:innerWidth-q.right,ust:q.top,alt:innerHeight-q.bottom,n:b.length,ic:b.every(x=>x.right<=q.right&&x.bottom<=q.bottom&&x.height>=34),kay:document.querySelector('#yy57 .soz').scrollHeight-document.querySelector('#yy57 .soz').clientHeight}});
   if(RESIM)await p.screenshot({path:`${RESIM}/g57_${w}.png`});
   assert(t.sol>=0&&t.sag>=0&&t.alt>=0&&t.ust>90&&t.n===3&&t.ic&&t.kay<=1,w+': '+JSON.stringify(t));
   await p.keyboard.press('2');await p.waitForTimeout(80);assert.equal(await p.evaluate(()=>G57.durum().iz.yagmurlu),1,'klavye seçimi');
   await p.keyboard.press('Escape');await p.waitForTimeout(500);assert.equal(await p.evaluate(()=>G57.acik()),false)}
  console.log('Ekran boyları ve klavye');
  assert.deepEqual(hata,[]);console.log('G57 OK',tur);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
