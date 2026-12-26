// G61 · Ayazağa'nın kendi arkadaşları sınaması. Depo kökünde: node araclar/g61_test.cjs [chromium|webkit]   (RESIM=klasör ile ekran görüntüsü bırakır)
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('fs');
const tur=process.argv[2]||'chromium',RESIM=process.env.RESIM;
const ESKI=['Ece','Aras','Duru','Can','Nehir','İdil','Nazlı','Yasemin','Eren','Kerem','Mert','Baran','Leyla','Hasan Abi','Ramazan Amca','Ayten','Kemal Abi','Zeynep Hoca','Selin Hanım','Burak','Pamuk','Mırnav','Kömür'];
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];
  p.on('pageerror',e=>{console.error(e.message);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='127.0.0.1')return r.abort();const f={'/ayazaga/':'index.html','/ayazaga/surum.json':'surum.json'}[u.pathname]||/^\/ayazaga\/(ses\/[0-9a-f]{8}\.mp3)$/.exec(u.pathname)?.[1];return f&&fs.existsSync('ayazaga/'+f)?r.fulfill({path:'ayazaga/'+f}):r.abort()});
  const ac=async kayit=>{
   await p.goto('http://127.0.0.1:8321/ayazaga/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
   await p.evaluate(k=>startWorld(k?k.cfg:{name:'Oyuncu61',cins:'b',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},k),kayit||null);
   await p.waitForFunction(k=>k?LF.friends&&!TITLE_ON&&document.getElementById('load').style.display!=='flex':PRL.on,!!kayit);
   await p.evaluate(()=>{if(PRL.on)prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();LF.hz='bolum';LF.sched=[];LF.event=null;LF.memleket='Gaziantep';STQ.length=0;
    setInterval(()=>{STQ.length=0;$$('dlg').style.display='none';$$('daysum').style.display='none';$$('mg').style.display='none'},40);
    window.yanina=(i,saat=14*60)=>{CLOCK=saat;RIDE=null;INTRO=null;P.inside=-1;const a=actors126[i];let q=freeNear(a.x+1.5,a.y+.6,0);if(!q||Math.hypot(q.x-a.x,q.y-a.y)>2.6)q=a;P.x=q.x;P.y=q.y;cam.x=P.x;cam.y=P.y};
    window.git=k=>{const q=places126[k],z=freeNear(q.x,q.y,1)||q;P.inside=-1;P.x=z.x;P.y=z.y;cam.x=P.x;cam.y=P.y};
    window.yeniGun=()=>{LF.day++;LF.today=newToday();LF.today.practice=0;LF.energy=100;LF.weather='gunes';LF.kalpler36.people.forEach(r=>{r.away=0;r.issue=0});LF.kalpler36.pairs=[]};
    window.oynat=async(sec,max=90)=>{const l=[];for(let n=0;n<max&&G57.acik();n++){const d=G57.durum();if(!d)break;if(d.yaz){G57.dokun();continue}
      if(!d.sec){l.push(d.metin);G57.dokun()}else{l.push(d.metin,d.sec);const k=sec(d.sec,d);if(k<0)G57.kapat();else G57.sec(k)}
      if(!G57.acik()||n%6===5)await new Promise(r=>setTimeout(r,20))}
     for(let n=0;n<40&&G57.acik();n++)await new Promise(r=>setTimeout(r,25));return l}});
   await p.waitForTimeout(1200)};
  const eskiVar=t=>ESKI.filter(a=>new RegExp('(?<![A-Za-zÇĞİÖŞÜçğıöşü])'+a+'(?![A-Za-zÇĞİÖŞÜçğıöşü])').test(t));
  await ac();

  // 1. kişiler: 12 ayrı ad ve yüz, Davutpaşa'dakilerin hiçbiri yok; her sözün ses kaydı dosyada var
  const a=await p.evaluate(()=>{const iz=(i,t)=>{let h=2166136261;for(const c of i+'|'+t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')},s=[];
   for(let i=0;i<12;i++){for(const b of G57.hik[i])for(const k of b.k)for(const q of k.sec?k.sec.flatMap(x=>x.r):[k])s.push([i,q.t,iz(i,q.t)]);for(const t of ['acilis','tekrar','veda'])for(const q of G57.kisa[t+i])s.push([i,q.t,iz(i,q.t)])}
   return{ad:peers126.map(k=>k.name),yuz:new Set(peers126.map((k,i)=>face126(i))).size,s,gorevli:TALK.map(t=>t.nm+' '+t.L.join(' ')).join(' '),kedi:CATS.map(c=>c[0]).join(' '),dm:friend126(0).dm.map(m=>m.txt).join(' '),bolum:G57.hik.map(h=>h.length).join()}});
  assert.equal(new Set(a.ad).size,12);assert.equal(a.yuz,12);assert.deepEqual(eskiVar(a.ad.join(' ')+' '+a.gorevli+' '+a.kedi+' '+a.dm),[]);assert.match(a.dm,/^Ben Yağmur/);assert.equal(a.bolum,'4,4,4,4,4,4,4,4,4,4,4,4');
  const eksik=a.s.filter(([,,z])=>!fs.existsSync(`ayazaga/ses/${z}.mp3`)||fs.statSync(`ayazaga/ses/${z}.mp3`).size<3000);assert.deepEqual(eksik,[],'kaydı olmayan söz');
  assert.equal(fs.readdirSync('ayazaga/ses').length,new Set(a.s.map(x=>x[2])).size,'kullanılmayan ses dosyası var');
  console.log('Kişiler:',a.ad.join(', '),'·',a.s.length,'sözün hepsi kayıtlı');

  // 2. buluşma yerlerinin hepsine metro çıkışından yürünür
  const y=await p.evaluate(()=>{const m=metroCikis(),o=[];for(let k=0;k<17;k++){const q=places126[k],r=k?pfPath(m.x,m.y,q.x,q.y,[]):[[q.x,q.y]],s=r&&r.at(-1);if(!s||Math.hypot(s[0]-q.x,s[1]-q.y)>2)o.push(q.name)}return{o,ad:places126.slice(0,17).map(q=>q.name).join(', ')}});
  assert.deepEqual(y.o,[],'yürünemeyen yer');console.log('Yerler:',y.ad);

  // 3. bütün bölümler, iki farklı seçim yoluyla; açılış ve veda sözü kişinin kendisine ait
  const h=await p.evaluate(async()=>{const o={bolum:0,soz:0,kotu:[],hepsi:[]};
   for(let yol=0;yol<2;yol++){for(const f of LF.friends){delete f.hik57;f.chapter=0;f.memory=false;f.points=0}
    for(let i=0;i<12;i++)for(let b=0;b<4;b++){yeniGun();LF.kalpler36.people.forEach(r=>r.step=0);LF.friends.forEach(f=>f.points=Math.min(f.points,18));
     yanina(i);const k0=friend126(i).hik57?.b||0;G57.konus(i);if(!G57.acik()){o.kotu.push(['açılmadı',i,b]);continue}
     const l=await oynat(s=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):yol%s.length);o.bolum++;o.soz+=l.length;o.hepsi.push(...l.flat());
     if(friend126(i).hik57.b!==k0+1)o.kotu.push(['ilerlemedi',i,b]);if(l.length<8)o.kotu.push(['kısa',i,b,l.length]);
     if(!G57.kisa['veda'+i].some(q=>q.t===l.at(-1)))o.kotu.push(['veda',i,b,l.at(-1)]);if(!l.includes(G57.kisa['acilis'+i][0].t))o.kotu.push(['açılış',i,b]);
     for(const t of l.flat())if(/Oyuncu61|undefined|\{|\}|\[|\||>/.test(t)||!t)o.kotu.push([i,b,t])}
    for(let i=0;i<12;i++)if(!friend126(i).memory||!friend126(i).caption)o.kotu.push(['anı',i])}
   o.kovan=LF.kalpler36.people[2].cat;
   // hikâyeden sonra ortak günlük sohbetler; aynı gün ikinci gelişte kendi sözü
   const g=new Set();for(let n=0;n<24;n++){yeniGun();yanina(n%12,[600,760,1100][n%3]);G57.konus(n%12);const l=await oynat(s=>s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0);o.hepsi.push(...l.flat());g.add(LF.soh57.at(-1))}o.gun=g.size;
   yanina(11);G57.konus(11);o.tekrar=G57.kisa.tekrar11.some(q=>q.t===G57.durum().metin);await oynat(s=>s.indexOf('Görüşürüz'));return o});
  assert.deepEqual(h.kotu,[]);assert.equal(h.bolum,96);assert.equal(h.gun,24);assert.equal(h.kovan,'Meşe');assert(h.tekrar);assert.deepEqual(eskiVar(h.hepsi.join(' ')),[]);console.log('Bölümler:',h.bolum,'oynanış ·',h.soz,'söz · 24 günlük sohbet');

  // 4. on iki kişinin hepsiyle itiraf, özel buluşma, ertesi sabahın mesajı, jest ve doğum günü; resimler ayrı ayrı
  const r=await p.evaluate(async()=>{const o={kotu:[],yazi:[],resim:new Set()},bul=re=>s=>{const k=s.findIndex(x=>re.test(x));return k>=0?k:s.includes('Görüşürüz')?s.indexOf('Görüşürüz'):0},K=LF.kalpler36;
   for(let i=0;i<12;i++){const f=friend126(i),R=K.people[i];K.people.forEach(q=>Object.assign(q,{step:0,off:false,ex:false,met:0}));LF.friends.forEach(q=>q.points=0);K.acik=[...Array(12).keys()];K.plan=null;
    f.points=30;yeniGun();yanina(i);G57.konus(i);o.yazi.push(...(await oynat(bul(/Sana bir şey söylemek|Senden hoşlanıyorum|Çok isterim/))).flat());if(R.step!==2)o.kotu.push(['itiraf',i,R.step]);
    yeniGun();const saat=i===6?18*60:14*60;yanina(i,saat);openBook(1,i);book126.querySelector('[data-do="g36:home:"]').click();o.yazi.push(book126.textContent);
    book126.querySelector('[data-do="g36:dates:"]').click();o.yazi.push(book126.textContent);const d=R.dates;book126.querySelector('[data-do="g36:choose:7"]').click();
    if(!G57.acik()){closeBook();const v=[2,9,13,8,15,2,6,1,7,3,0,1][i];if(!K.plan||!G57){o.kotu.push(['plan',i]);continue}git(v);CLOCK=saat;G57.randevu(i,7)}
    if(!G57.acik()){o.kotu.push(['özel buluşma açılmadı',i]);continue}
    o.resim.add(document.querySelector('#yy57 .res img').src);o.yazi.push(document.querySelector('#yy57 .res img').alt,...(await oynat(()=>i%2)).flat());if(R.dates!==d+1||!R.special)o.kotu.push(['buluşma',i,R.dates-d]);
    const n0=f.dm.length;LF.day++;LF.today=newToday();beginCampusDay();o.yazi.push(...f.dm.slice(n0).map(m=>m.txt));if(!f.dm.slice(n0).some(m=>AZ_KISI[i].sabah.includes(m.txt)))o.kotu.push(['sabah mesajı',i]);
    const t=AZ_KISI[i].jest[3]({m:900,photo:['SDKM'],practice:3,classes:1,eat:1,rides:1,cats:1},()=>0);if(typeof t==='undefined')o.kotu.push(['jest',i]);
    openBook(1,i);book126.querySelector('[data-do="g36:home:"]').click();o.yazi.push(book126.textContent);closeBook()}
   openBook(1);o.yazi.push(book126.textContent);document.querySelector('[data-do^="g36:news"]').click();o.yazi.push(book126.textContent);closeBook();return{...o,resim:o.resim.size}});
  assert.deepEqual(r.kotu,[]);assert.equal(r.resim,12);assert(!/undefined|NaN|\[object/.test(r.yazi.join(' ')),'metinde undefined');assert.deepEqual(eskiVar(r.yazi.join(' ')),[]);console.log('İlişkiler: 12 kişi, 12 ayrı buluşma resmi');

  // 5. Eksik Kare: bütün sayfalar, sahneler ve dönem projeleri yeni kişilerle
  const e=await p.evaluate(async()=>{const o=[];GAMECFG.bolum=GAMECFG.bolum||1;const s=(LF.lisans8??={passed:[],read:0,end:null,repeats:0});
   for(let n=0;n<=8;n++){s.read=n;s.passed=Array.from({length:Math.min(8,n)},(_,k)=>({score:15,day:k+1}));delete s.strips;delete s.stamps;if(n===4)s.solved=false;else s.solved=true;s.end=n===8?1:null;openBook(4);o.push(book126.textContent);closeBook()}
   for(const n of [1,3,4,8]){openBook(4);book126.querySelector('[data-do="g8play:'+n+'"]').click();for(let k=0;k<4&&document.getElementById('fin').classList.contains('show8');k++){o.push(document.getElementById('scene8').textContent);document.getElementById('next8').click();await new Promise(r=>setTimeout(r,60))}closeBook()}
   return o.join(' ')});
  assert.match(e,/Hülya Soylu/);assert.match(e,/Ozan/);assert(!/undefined|NaN/.test(e));assert.deepEqual(eskiVar(e),[]);console.log('Eksik Kare: 8 sayfa, 4 sahne');
  if(RESIM){await p.evaluate(()=>{yanina(8);G57.konus(8)});await p.waitForTimeout(1500);await p.screenshot({path:RESIM+'/g61_1.png'})}

  // 6. eski kayıt (1.1): eski kişilerle yakınlık yeni kişilere geçmez, diğer her şey durur
  const k=await p.evaluate(()=>{saveGame();const s=JSON.parse(JSON.stringify(lsGet?.()||JSON.parse(Object.entries(localStorage).find(([k,v])=>/^kampusluaz_/.test(k)&&/"life"/.test(v))[1])));return s});
  assert.equal(k.hv,3);k.hv=2;k.life.friends=Array.from({length:12},()=>({points:70,chapter:5,dm:[{me:false,txt:'Ben Ece.'}],unread:true,hik57:{b:5,s:{},f:[],e:0}}));k.life.welcomed=true;k.life.money=777;
  await ac(k);
  const g=await p.evaluate(()=>({p:LF.friends.map(f=>f.points).join(),dm:LF.friends.flatMap(f=>f.dm.map(m=>m.txt)).join(' '),para:LF.money,b:LF.friends.map(f=>f.hik57?.b||0).join(),gun:LF.day}));
  assert.equal(g.p,'0,0,0,0,0,0,0,0,0,0,0,0');assert.equal(g.b,'0,0,0,0,0,0,0,0,0,0,0,0');assert.match(g.dm,/^Ben Yağmur/);assert(!/Ece/.test(g.dm));assert.equal(g.para,777);console.log('Eski kayıt: arkadaşlıklar baştan,',g.gun+'. gün ve para duruyor');
  assert.deepEqual(hata,[]);console.log('G61 OK',tur);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
