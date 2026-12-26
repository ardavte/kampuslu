// G42 · npm install --no-save playwright && npx playwright install chromium webkit
// node araclar/g42_test.cjs [chromium|webkit]
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.argv[2] || 'chromium';
const url = pathToFileURL(path.resolve(__dirname, '../oyna/index.html')).href;

async function run(browser) {
 const errors = [];
 const p = await browser.newPage({
  viewport:{width:844,height:390},hasTouch:true,isMobile:true,
  locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'
 });
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.text().includes('Kampüs sesleri durduruldu'))errors.push(m.text())});
 p.setDefaultTimeout(90000);
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(()=>{
  window.NO_LOCK=true;
  // Sadece bu test tarayıcısında, çıkışa bağlı düğümlerden örnek al.
  const connect=AudioNode.prototype.connect;
  window.outputs=[];
  AudioNode.prototype.connect=function(out,...args){
   if(this instanceof GainNode&&out===this.context.destination)outputs.push(this);
   return connect.call(this,out,...args)
  }
 });
 await p.goto(url);
 await p.waitForSelector('#tnew');
 assert.equal(await p.evaluate(()=>!!AC),false,'dokunmadan başlamamalı');
 await p.click('#tnew');await p.fill('#cname','Deniz');
 await p.click('#cok');await p.waitForSelector('#prlskip');await p.click('#prlskip');
 await p.waitForFunction(()=>!!INTRO&&!!RIDE);
 await p.waitForFunction(()=>AC?.state==='running'&&G42.info().scene==='kabin',null,{timeout:15000});
 console.log(engine,'41AT',await p.evaluate(()=>[GVER,AC.state,G42.info()]));
 await p.evaluate(()=>{
  RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;LF.lodge={type:'home'};
  LF.tutDone=true;LF.tut=-1;tutBanner();P.inside=-1;CLOCK=600;LF.y40park=1;LF.sched=[];
  LF.weather='gunes';LF.islak=0;LF.kar=0;STQ.length=0;
  window.dismiss=()=>{
   STQ.length=0;$$('dlg').style.display='none';
   if($$('mg').style.display==='flex')mgClose();
   if($$('kbook').style.display==='flex')closeBook()
  };
  dismiss();
  const q=G33.spots.dur;G33.teleport(q.x,q.y);
  LF.music=LF.sfx=LF.voice=false;ayApply();
  window.meter=()=>{
   const g=outputs.filter(x=>x.context===AC&&x!==MG&&x!==SG).at(-1);
   window.an=AC.createAnalyser();an.fftSize=2048;g.connect(an);
  };
  window.level=()=>{
   const a=new Float32Array(an.fftSize);an.getFloatTimeDomainData(a);
   return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length)
  };
  window.set42=(k,v)=>{const r=$$('r'+k);r.value=v;r.dispatchEvent(new Event('input'))}
 });
 await p.waitForTimeout(1000);
 await p.evaluate(()=>{dismiss();G42.tick();meter()});
 await p.waitForTimeout(450);
 const read=()=>p.evaluate(()=>[G42.info(),level()]);
 const [day,signal]=await read();
 console.log('Yıldız',day,'RMS',signal);
 assert.ok(day.active&&!day.failed&&day.scene==='kampüs'&&signal>.00001);
 assert.equal(day.vehicles.length,0);
 await p.evaluate(()=>{LF.weather='yagmur';CLOCK=1280;G33.togglePark();const q=G33.spots.gol;G33.teleport(q.x,q.y);G42.tick()});
 const [pond]=await read();
 assert.ok(pond.layers.includes('yağmur')&&pond.layers.includes('su')&&pond.scene==='gölet');
 console.log('Koru',pond);
 const rooms=await p.evaluate(()=>{
  LF.weather='gunes';const a=[];
  for(const k of ['kit','yem']){
   const b=Y40.B[k],q=Kampus128.target(b);P.x=q.x;P.y=q.y;P.inside=b;G42.tick();a.push(G42.info().scene)
  }
  P.inside=-1;return a
 });
 assert.deepEqual(rooms,['kütüphane','yemekhane']);
 await p.evaluate(()=>{
  dismiss();openSettings()
 });
 for(const [width,height] of [[667,375],[390,844],[844,390]]){
  // Chromium'da boyut, sayfanın kendi ekran ayarıyla değiştirilir; bazı başsız ortamlarda pencere yeniden boyutlanamıyor.
  if(engine==='chromium'){p.__cdp=p.__cdp||await p.context().newCDPSession(p);await p.__cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true})}
  else await p.setViewportSize({width,height});
  await p.waitForTimeout(160);
  const fits=await p.evaluate(()=>{
   const d=$$('setp').querySelector('.paper'),controls=d.querySelectorAll('.ses42 input');
   return controls.length===6&&d.scrollWidth<=d.clientWidth+1&&[...controls].every(el=>el.clientWidth>=100)
  });
  assert.ok(fits,'ses ayarları ekrana sığmalı '+width)
 }
 await p.evaluate(()=>{set42('amb',0);set42('step',0);set42('traf',55);G42.tick()});
 await p.waitForTimeout(650);
 const [muted,hush]=await read();console.log('Ortam kapalı',muted,hush);
 assert.ok(muted.active&&!muted.layers.length&&hush<.00001);
 await p.evaluate(()=>{
  // Aynı gerçek ringi sabit tutarak işitme mesafesini iki taraftan ölç.
  $$('setx').click();dismiss();CLOCK=650;
  for(const b of VEH){b.on=false;b.t=900}
  const b=VEH[0];b.on=true;b.wait=80;
  window.byBus=dx=>{const q=b.r.pos(b.s);P.x=cam.x=q[0]+dx;P.y=cam.y=q[1];P.inside=-1;G42.tick()};
  byBus(3)
 });
 await p.waitForTimeout(500);
 const [near,loud]=await read();
 await p.evaluate(()=>byBus(-34));await p.waitForTimeout(500);
 const [far,soft]=await read();
 console.log('Ring',near.vehicles,loud,far.vehicles,soft);
 assert.ok(near.vehicles[0].pan<0&&far.vehicles[0].pan>0&&near.vehicles[0].level>far.vehicles[0].level&&loud>soft);
 await p.evaluate(()=>byBus(-62));await p.waitForTimeout(600);
 const [out,off]=await read();assert.ok(!out.vehicles.length&&off<.00001);
 console.log('Uzakta',off);
 const steps=await p.evaluate(()=>{
  set42('step',65);LF.weather='gunes';LF.islak=false;LF.kar=0;CLOCK=650;
  const q=G33.spots.dur;G33.teleport(q.x,q.y);G42.tick();
  return G42.info().lastStep
 });
 await p.waitForTimeout(200);
 // Gerçek tuşlarla yürü: doğrudan konum değiştirmek oyuncuyu duvara itip geri çekilmesine yol açabiliyor.
 await p.evaluate(()=>dismiss());
 for(const k of ['ArrowRight','ArrowDown','ArrowLeft','ArrowUp']){await p.keyboard.down(k);await p.waitForTimeout(450);await p.keyboard.up(k);await p.evaluate(()=>dismiss())}
 const step=await p.evaluate(()=>G42.info());
 console.log('Adım',step.surface,steps,step.lastStep);assert.ok(step.lastStep>steps);
 // Bisiklet ve scooterda adım sesi çıkmaz, teker sesi hızla gelir ve durunca susar.
 for(const arac of ['bisiklet','scooter']){
  await p.evaluate(a=>{LF.bike=true;LF.arac=a},arac);
  await p.keyboard.down('ArrowRight');await p.waitForTimeout(400);await p.keyboard.up('ArrowRight');await p.keyboard.down('ArrowLeft');await p.waitForTimeout(450);
  const t=await p.evaluate(()=>G42.info());await p.keyboard.up('ArrowLeft');await p.waitForTimeout(700);
  const d=await p.evaluate(()=>G42.info());
  console.log('Sürüş',arac,t.surface,t.teker,'durunca',d.teker);
  assert.ok(t.teker&&t.teker.scooter===(arac==='scooter')&&t.lastStep===step.lastStep&&!d.teker)
 }
 await p.evaluate(()=>{LF.bike=false;LF.arac=null});
 await p.waitForTimeout(180);
 assert.equal(await p.evaluate(()=>{P.x+=76;G42.tick();return G42.info().lastStep}),step.lastStep);
 await p.evaluate(()=>{set42('step',0);set42('traf',0)});
 await p.waitForTimeout(540);
 assert.equal(await p.evaluate(()=>G42.info().active),false);
 await p.evaluate(()=>{
  set42('amb',54);set42('traf',39);set42('step',18);G42.tick();
  bgPause()
 });
 assert.equal(await p.evaluate(()=>G42.info().active),false);
 await p.evaluate(()=>{bgResume();$$('pause').style.display='none';dismiss()});
 await p.mouse.click(412,165);
 await p.waitForFunction(()=>G42.info().active,null,{timeout:8000});
 const result=await p.evaluate(()=>{
  for(let i=0;i<80;i++){
   const a=G33.spots[i%2?'dur':'gol'];G33.teleport(a.x,a.y);LF.weather=i%2?'kar':'yagmur';G42.tick()
  }
  return [G42.info(),JSON.parse(localStorage.getItem('kampuslu_ayar'))]
 });
 console.log('80 geçiş',result);
 assert.ok(result[0].active&&!result[0].failed&&result[0].layers.length<=5&&result[0].vehicles.length<=2);
 assert.deepEqual([result[1].amb,result[1].traf,result[1].step],[.54,.39,.18]);
 await p.reload();await p.waitForSelector('#tnew');
 assert.deepEqual(await p.evaluate(()=>[AY.amb,AY.traf,AY.step]),[.54,.39,.18]);
 assert.deepEqual(errors,[]);
 console.log('G42 OK',engine)
}
(async()=>{
 const browser=await pw[engine].launch({executablePath:process.env.PW_BIN||undefined});
 try{await run(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
