// G73 · ilk gün düzeltmeleri. Depo kökünde, 8321'de sunucu açıkken: node araclar/g73_test.cjs   (RESIM=klasör ile ekran görüntüsü)
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict');
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1';
(async()=>{
 const b=await pw.chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),hata=[];
 try{
  const ac=async()=>{const p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true,deviceScaleFactor:2,userAgent:UA,serviceWorkers:'block'})).newPage();
   p.on('pageerror',e=>hata.push(e.message));
   await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;try{localStorage.setItem('kampuslu_dikey','1')}catch(e){}});
   await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='127.0.0.1')return r.abort();return r.continue()});
   await p.goto('http://127.0.0.1:8321/oyna/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth,null,{timeout:60000});
   await p.evaluate(()=>{window.LOG=[];g17Acik=()=>true;g17Gonder=y=>LOG.push(y);localStorage.removeItem('kampuslu_sayac')});return p};
  let p=await ac();
  // 1. bölüm boş gelir; seçmeden "Oluştur" oyunu başlatmaz ve uyarır
  await p.evaluate(()=>$$('tnew').click());await p.waitForTimeout(300);
  if(await p.evaluate(()=>$$('create').style.display!=='flex'))await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&/Yuva 1|1\. kayıt|Boş/i.test(b.innerText))?.click());
  await p.waitForFunction(()=>$$('create').style.display==='flex',null,{timeout:5000});await p.evaluate(()=>{$$('cname').value='Deniz'});
  const a=await p.evaluate(()=>{const s=$$('cbolum');const o={deger:s.value,yazi:s.selectedOptions[0].textContent,sayi:s.options.length,not:$$('g3not').textContent};$$('cok').click();o.uyari=$$('g3not').textContent;o.acik=$$('create').style.display;o.log=LOG.slice();return o});
  assert.equal(a.deger,'');assert.equal(a.yazi,'Bölümünü seç');assert.equal(a.sayi,await p.evaluate(()=>PROG.length)+1);assert.equal(a.not,'');assert.equal(a.uyari,'Önce bölümünü seç');assert.equal(a.acik,'flex');assert.deepEqual(a.log,[]);
  if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/g73_1.png'});
  // 2. her program için sayaç adı, oyunun atadığı bölümle aynı
  const ad=await p.evaluate(()=>{const s=$$('cbolum');return PROG.map((q,i)=>{s.value=String(i);return[g73Ad({bolum:+s.value}),q[0]]})});
  for(const[x,y]of ad)assert.equal(x,y);
  // 3. seçince not gelir, uyarı kalkar ve oyun o bölümle başlar
  const i=await p.evaluate(()=>PROG.findIndex(q=>q[0]==='Bilgisayar Mühendisliği'));
  await p.selectOption('#cbolum',String(i));
  const c=await p.evaluate(()=>({n:$$('g3not').textContent,u:$$('g3not').classList.contains('g73')}));assert.match(c.n,/taban sıra/);assert.equal(c.u,false);
  if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/g73_2.png'});
  await p.evaluate(()=>$$('cok').click());await p.waitForFunction(()=>PRL.on,null,{timeout:30000});
  const d=await p.evaluate(()=>({log:LOG.slice(),prog:PROG[GAMECFG.prog]?.[0]}));
  assert.equal(d.prog,'Bilgisayar Mühendisliği');assert(d.log.includes('oyun/yeni'));assert.deepEqual(d.log.filter(x=>/^(program|bolum)\//.test(x)),['program/Bilgisayar Mühendisliği']);
  // 4. kayıtlı oyun eskisi gibi açılır, bölüm sayılmaz
  p=await ac();
  await p.evaluate(()=>{startWorld({name:'Deniz',cins:'e',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},null)});await p.waitForFunction(()=>PRL.on,null,{timeout:30000});
  const f=await p.evaluate(()=>PROG[GAMECFG.prog]?.[0]);
  assert.equal(f,'Matematik Mühendisliği'); // liste boşken doğrudan kurulan dünya
  // 5. iPhone rehberi yeni Safari düğmesini de anlatır ve ekrana sığar
  p=await ac();
  const g=await p.evaluate(()=>{g16Rehber();const m=$$('mg');return{t:m.innerText,a2:!$$('g16a2').hidden,sw:m.scrollWidth<=innerWidth}});
  assert.match(g.t,/≡/);assert.match(g.t,/Ana Ekrana Ekle/);assert(g.a2&&g.sw);
  await p.waitForTimeout(400);if(process.env.RESIM)await p.screenshot({path:process.env.RESIM+'/g73_3.png'});
  assert.deepEqual(hata,[]);console.log('G73 geçti ·',ad.length,'program');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
