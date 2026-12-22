// G50 · npm install --no-save playwright && npx playwright install chromium webkit
// node araclar/g50_test.cjs [chromium|webkit]
const assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const engine=process.argv[2]||'chromium';
const url=pathToFileURL(path.resolve(__dirname,'../oyna/index.html')).href;

async function run(browser){
 const ctx=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,
  locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'});
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(/Kampüs sesleri durduruldu|Akustik sesler/.test(m.text()))errors.push(m.text())});
 p.setDefaultTimeout(60000);
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(()=>{
  window.NO_LOCK=true;window.outputs=[];
  // Yalnızca bu testte: çıkışa bağlanan düğümleri topla, sesi oradan ölç
  const connect=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(out,...a){
   if(this instanceof GainNode&&out===this.context.destination)outputs.push(this);
   return connect.call(this,out,...a)
  };
  // ms boyunca ortalama: [toplam dB, 2 kHz üstü dB]
  window.olc=async(kim,ms=900)=>{
   const g=kim==='muzik'?MG:outputs.filter(x=>x.context===AC&&x!==MG&&x!==SG).at(-1);
   const an=g.context.createAnalyser();an.fftSize=4096;an.smoothingTimeConstant=0;g.connect(an);
   const T=new Float32Array(an.fftSize),F=new Float32Array(an.frequencyBinCount),hz=g.context.sampleRate/an.fftSize;
   let e=0,u=0,n=0;const t0=performance.now();
   while(performance.now()-t0<ms){
    await new Promise(r=>setTimeout(r,50));
    an.getFloatTimeDomainData(T);an.getFloatFrequencyData(F);
    e+=T.reduce((s,x)=>s+x*x,0)/T.length;
    for(let i=Math.ceil(2000/hz);i<F.length;i++)u+=10**(F[i]/10);n++
   }
   g.disconnect(an);const db=x=>x>1e-14?10*Math.log10(x):-140;return [db(e/n),db(u/n)]
  };
  window.kapat=()=>{STQ.length=0;$$('dlg').style.display='none';if($$('mg').style.display==='flex')mgClose();if($$('kbook').style.display==='flex')closeBook()}
 });
 const oyuna=async()=>{
  await p.waitForFunction(()=>!!INTRO&&!!RIDE);
  await p.evaluate(()=>{
   RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;LF.lodge={type:'home'};
   LF.tutDone=true;LF.tut=-1;tutBanner();P.inside=-1;CLOCK=600;LF.sched=[];LF.hz='kur';LF.event=null;
   LF.weather='yagmur';for(const b of VEH){b.on=false;b.t=900}
   const q=freeNear(P.x,P.y,0);if(q){P.x=q.x;P.y=q.y}kapat()
  })
 };
 await p.goto(url);await p.waitForSelector('#tnew');
 await p.click('#tnew');await p.fill('#cname','Deniz');await p.click('#cok');
 await p.waitForSelector('#prlskip');await p.click('#prlskip');await oyuna();
 await p.waitForFunction(()=>AC?.state==='running'&&G42.info().active);
 await p.waitForFunction(()=>/Şimdi çalıyor/.test($$('score43').textContent));
 await p.evaluate(()=>kapat());await p.waitForTimeout(900);
 const ayar=()=>p.evaluate(()=>JSON.stringify([AY.mus,AY.sfx,AY.voi,AY.amb,AY.traf,AY.step,LF.music,LF.sfx,LF.voice]));
 const once=await ayar(),acik=await p.evaluate(()=>olc('kampus')),muzik=await p.evaluate(()=>olc('muzik'));
 assert.ok(acik[0]>-60&&muzik[0]>-70,'ilk hâlde müzik ve kampüs duyulmalı '+[acik,muzik]);
 assert.equal(await p.evaluate(()=>!!bak53(HERO).phones),false);

 // Telefondan gerçek dokunuşla tak
 const ekran=()=>p.evaluate(()=>{const B=$$('phbody'),q=s=>B.querySelector(s);
  return {baslik:q('.k50 b').textContent,dugme:q('.k50 button').textContent,sigar:B.scrollHeight<=B.clientHeight+1&&B.scrollWidth<=B.clientWidth+1}});
 const ac=async()=>{await p.evaluate(()=>{kapat();$$('phone').style.display='none'});await p.click('#phb');await p.click('.app[data-a="kulaklik"]')};
 await ac();
 assert.deepEqual(await ekran(),{baslik:'Kulaklık çantanda',dugme:'Kulaklığı tak',sigar:true});
 const yuz=()=>p.evaluate(()=>document.querySelector('.k50 canvas').toDataURL());
 const ciplak=await yuz();
 await p.click('.k50 button');
 assert.deepEqual(await ekran(),{baslik:'Kulaklık kafanda',dugme:'Kulaklığı çıkar',sigar:true});
 assert.notEqual(await yuz(),ciplak,'portrede kulaklık görünmeli');
 assert.deepEqual(await p.evaluate(()=>[LF.kulaklik,bak53(HERO).phones,G50.takili()]),[1,'#f2efe6',true]);
 if(engine==='chromium'){
  const cdp=await ctx.newCDPSession(p);
  for(const [width,height] of [[667,375],[568,320],[390,844],[844,390]]){
   await cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});await p.waitForTimeout(150);
   assert.ok((await ekran()).sigar,'ekrana sığmalı '+width)
  }
 }
 await p.click('#phclose');
 await p.waitForFunction(()=>/Kulaklık takılı/.test($$('score43').textContent));
 await p.evaluate(()=>kapat());await p.waitForTimeout(1300);
 const boguk=await p.evaluate(()=>olc('kampus')),sus=await p.evaluate(()=>olc('muzik'));
 console.log('kampüs dB',acik.map(Math.round),'→',boguk.map(Math.round),'müzik',Math.round(muzik[0]),'→',Math.round(sus[0]));
 assert.ok(sus[0]<-110,'oyun müziği susmalı');
 assert.ok(boguk[0]>-75&&boguk[1]<acik[1]-15,'kampüs duyulmalı ama tizleri gitmeli');
 assert.equal(await ayar(),once,'ses ayarları değişmemeli');

 // Yoldan geçenin sesi boğuk, konuşulan kişinin sesi net
 const ses=()=>p.evaluate(()=>Math.round(G50.info().find(y=>!y.kampus).hz));
 assert.ok(await ses()<1200);
 await p.evaluate(()=>{$$('dlg').style.display='flex'});await p.waitForTimeout(1500);
 assert.ok(await ses()>18000);
 await p.evaluate(()=>{$$('dlg').style.display='none'});await p.waitForTimeout(1500);
 assert.ok(await ses()<1200);

 // Bisiklette ve odadaki arkadaşta da görünür; eski sürümdeki arkadaş bozulmaz
 const res=await p.evaluate(()=>{
  const bin=()=>{const b=surucu53(HERO._8);return [...b.b,...b.s].map(c=>c.toDataURL()).join()};
  const var1=bin();delete LF.kulaklik;heroRebuild();const yok=bin();LF.kulaklik=1;heroRebuild();
  const eski=ODA;ODA={uye:new Map(),benId:'ben',conns:new Map()};
  const st={x:P.x+2,y:P.y,d:0,m:0,in:-1,fl:g14Kat(),r:0};
  g14UyeEkle('a',{ad:'Ali',look:{skin:1,hairs:2,hairc:1,top:3,pants:0,shoe:0,acc:0,bag:1}});
  const n=ODA.uye.get('a').npc,tel=()=>bak53(n.s).phones||null,g=[tel()];
  g14Durumla('a',{...st,kl:1});g.push(tel());const s=n.s;g14Durumla('a',{...st,kl:1});g.push(n.s===s);
  g14Durumla('a',{...st,kl:0});g.push(tel());g14Durumla('a',st);g.push(tel());
  const ben=g14Durum().kl;g14UyeSil('a','sessiz');ODA=eski;return {bisiklet:var1!==yok,g,ben}
 });
 assert.deepEqual(res,{bisiklet:true,g:[null,'#f2efe6',true,null,null],ben:1});

 // Kayıtta kalır; başlık ekranında geçerli değildir
 await p.evaluate(()=>{saveGame();showTitle()});
 assert.equal(await p.evaluate(()=>G50.takili()),false);
 await p.reload();await p.waitForSelector('#tnew');
 const kayit=await p.evaluate(()=>{for(const k of Object.keys(localStorage)){try{const s=JSON.parse(localStorage.getItem(k));if(s?.cfg&&s.life)return s}catch(e){}}});
 assert.equal(kayit.life.kulaklik,1);
 await p.evaluate(s=>startWorld(s.cfg,s),kayit);
 await p.waitForFunction(()=>!TITLE_ON&&!!LF.today);
 assert.deepEqual(await p.evaluate(()=>[LF.kulaklik,bak53(HERO).phones]),[1,'#f2efe6']);

 // Çıkarınca her şey eski hâline döner
 await p.mouse.click(420,190);
 await p.evaluate(()=>{LF.weather='yagmur';P.inside=-1;for(const b of VEH){b.on=false;b.t=900}kapat()});
 await ac();await p.click('.k50 button');await p.click('#phclose');
 assert.deepEqual(await p.evaluate(()=>['kulaklik' in LF,!!bak53(HERO).phones]),[false,false]);
 await p.waitForFunction(()=>/Şimdi çalıyor/.test($$('score43').textContent));
 await p.evaluate(()=>kapat());await p.waitForTimeout(1500);
 const geri=await p.evaluate(()=>olc('kampus'));console.log('çıkarınca',geri.map(Math.round));
 assert.ok(geri[1]>boguk[1]+15);assert.equal(await ayar(),once);

 // Görünümünde zaten kulaklık olan: rengi ve görüntüsü değişmez, yalnız ses açılıp kapanır
 const sari=await p.evaluate(()=>{
  LF.outfit.kulak='g4music';heroRebuild();const a=[bak53(HERO).phones];
  phoneOpen();phoneApp('kulaklik');const b=()=>document.querySelector('.k50 button');
  a.push(b().textContent);b().click();a.push(b().textContent,bak53(HERO).phones,G50.takili());b().click();a.push(bak53(HERO).phones);
  delete LF.outfit.kulak;heroRebuild();$$('phone').style.display='none';return a
 });
 assert.deepEqual(sari,[true,'Kulaklığı aç','Kulaklığı kapat',true,true,true]);

 // Yeni oyunda kulaklık takılı başlamaz
 await p.evaluate(()=>{LF.kulaklik=1;lifeStart(null)});
 assert.equal(await p.evaluate(()=>!!LF.kulaklik),false);

 // Konuşma sesi ayarı ekrana dokununca tam sese dönmez
 await p.evaluate(()=>{kapat();AY.voi=.3;ayApply()});await p.mouse.click(420,200);await p.waitForTimeout(250);
 assert.ok(Math.abs(await p.evaluate(()=>YTUSES.ana.gain.value)-.255)<.01,'konuşma sesi ayarı korunmalı');
 assert.deepEqual(errors,[]);
 console.log('G50 OK',engine)
}
(async()=>{
 const browser=await pw[engine].launch({executablePath:process.env.PW_BIN||undefined});
 try{await run(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
