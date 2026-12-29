// G43 · npm install --no-save playwright && npx playwright install chromium webkit
// node araclar/g43_test.cjs [chromium|webkit]
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const engine=process.argv[2]||'chromium';
const file=path.resolve(__dirname,'../oyna/index.html');

// Nota yazım hatalarını ve tüm çeşitlemeleri ses kartından bağımsız denetle.
function parts(){
 const text=fs.readFileSync(file,'utf8');
 const source=text.slice(text.indexOf('const G43='),text.indexOf('// G43 sonu'));
 const {music,measure,pitch}=Function(source.replace('return {tick}', 'return {music,measure,pitch}')+';return G43')();
 assert.equal(Object.keys(music).length,10);
 let n=0;
 for(const [id,p] of Object.entries(music)){
  const size=p.bars[0][1].length;
  for(const [ch,line] of p.bars){
   assert.ok(ch&&[6,8].includes(size));assert.equal(line.length,size);
   for(const x of line)assert.ok(pitch[x]||'.-'.includes(x),id+' '+line)
  }
  const s={id,season:'kis',term:0,time:1};
  for(const term of [-1,0,1,5,7,8])for(let i=0;i<p.bars.length*4;i++){
   const {events,duration}=measure({...s,term,time:(i>>3)%4,stage:i%6,bond:i%5},i);
   assert.ok(duration>1&&events.length>0&&events.length<=20);
   for(const e of events)assert.ok(e.n>=29&&e.n<=100&&e.d>0&&e.v>0&&e.t>=0&&e.t<duration);
   n++
  }
  assert.notDeepEqual(measure(s,1),measure({...s,time:3},1));
  assert.notDeepEqual(measure(s,1),measure({...s,term:-1},1))
 }
 console.log(n,'ölçü kontrol edildi')
}
async function run(browser){
 const p=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,
  locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(/Akustik sesler|Kampüs sesleri durduruldu/.test(m.text()))errors.push(m.text())});
 p.setDefaultTimeout(65000);
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(()=>{
  window.NO_LOCK=true;window.count=0;window.banks=new Set();
  const start=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...args){
   if(this.buffer?.duration>90){banks.add(this.buffer);count++}
   return start.apply(this,args)
  }
 });
 // Çalgı kaydı ayrı dosyada (oyna/calgi.mp3): sayfa diskten değil http adresinden açılır.
 await p.route('http://127.0.0.1:8321/**',r=>{const y=new URL(r.request().url()).pathname.replace(/\/$/,'/index.html'),f=path.join(__dirname,'..',y);
  return /^\/oyna\/[\w./-]+$/.test(y)&&!y.includes('..')&&fs.existsSync(f)?r.fulfill({path:f}):r.abort()});
 await p.goto('http://127.0.0.1:8321/oyna/');await p.waitForSelector('#tnew');
 assert.equal(await p.evaluate(()=>!!AC),false);
 const hear=async what=>{
  try{await p.waitForFunction(w=>document.getElementById('score43').textContent.includes(w),what,{timeout:11000})}
  catch(e){console.error(what,await p.evaluate(()=>[$$('score43').textContent,AC?.state]),errors);throw e}
  console.log(await p.textContent('#score43'))
 };
 await p.click('#tnew');await hear('İlk Durak');
 await p.fill('#cname','Deniz');await p.click('#cok');await p.waitForSelector('#prlskip');await p.click('#prlskip');
 await p.waitForFunction(()=>!!INTRO&&!!RIDE);
 await p.evaluate(()=>{
  RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;
  LF.tutDone=true;LF.tut=-1;tutBanner();STQ.length=0;P.inside=-1;
  LF.sched=[];LF.weather='gunes';LF.event=null;LF.kar=0;LF.termStart=LF.day;LF.hzPlan=null;
  LF.examActive=LF.butPending=LF.termDone=false;QZ=null;CLOCK=550;applySeas('ilkbahar',false);
  $$('dlg').style.display='none';if($$('mg').style.display==='flex')mgClose();openSettings();
  const meter=AC.createAnalyser();meter.fftSize=4096;MG.connect(meter);
  window.rms=()=>{const a=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(a);
   return Math.sqrt(a.reduce((v,x)=>v+x*x,0)/a.length)};
  window.volume=n=>{const el=$$('rmus');el.value=n;el.dispatchEvent(new Event('input'))}
 });
 await hear('Erguvan Avlusu');await p.waitForFunction(()=>rms()>.0005);
 assert.deepEqual(await p.evaluate(()=>[banks.size,count>0,G42.info().failed]),[1,true,false]);
 await p.evaluate(()=>{applySeas('yaz',false);CLOCK=780});await hear('Çınar Gölgesi');await hear('Gündüz');
 await p.evaluate(()=>{applySeas('sonbahar',false);CLOCK=1080;LF.weather='yagmur'});await hear('Kışla Merdivenleri');await hear('Yağmur');
 await p.evaluate(()=>{applySeas('kis',false);CLOCK=1340;LF.weather='kar';LF.kar=0});await hear('Gölette İlk Kar');await hear('Gece');
 assert.deepEqual(await p.evaluate(()=>[TAKVIM,SEAS]),['kis','sonbahar']);
 await p.evaluate(()=>{CLOCK=780;LF.weather='gunes';LF.event={id:'senlik'}});await hear('Ortabahçe Valsi');
 await p.evaluate(()=>{LF.event=null;LF.kar=0;LF.termStart=1;LF.day=MID_DAY;LF.midScore=null});await hear('Vize');
 await p.evaluate(()=>{LF.day=TERM_LEN});await hear('Final');
 await p.evaluate(()=>{LF.day=4;LF.examActive=true});await hear('Sınav');
 await p.evaluate(()=>{LF.examActive=false;LF.friends[0].points=60;openBook(1,0)});await hear('Yakın arkadaş');
 await p.evaluate(()=>{LF.kalpler36.people[0].step=2});await hear('İki Kişilik Bank');
 await p.evaluate(()=>{LF.kalpler36.people[0].issue=1});await hear('Gönderilmemiş Mektup');
 await p.evaluate(()=>{closeBook();const b=$$('fin');b.classList.add('show8');b.dataset.score='kep'});await hear('Son Fotoğraf');
 await p.evaluate(()=>{$$('fin').classList.remove('show8');volume(0)});await hear('Müzik kapalı');
 await p.waitForTimeout(500);
 assert.deepEqual(await p.evaluate(()=>[rms(),G42.info().active]),[0,true]);
 await p.evaluate(()=>volume(38));await p.waitForFunction(()=>rms()>.0005);
 await p.evaluate(()=>bgPause());await p.waitForFunction(()=>AC.state==='suspended');
 await p.evaluate(()=>bgResume());await p.mouse.click(14,20);
 await p.waitForFunction(()=>AC.state==='running'&&rms()>.0005);
 assert.deepEqual(await p.evaluate(()=>[banks.size,AY.mus,G42.info().failed]),[1,.38,false]);
 await p.reload();await p.waitForSelector('#tnew');assert.equal(await p.evaluate(()=>AY.mus),.38);
 assert.deepEqual(errors,[]);console.log('G43 OK',engine)
}
(async()=>{
 parts();
 const browser=await pw[engine].launch({executablePath:process.env.PW_BIN||undefined});
 try{await run(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
