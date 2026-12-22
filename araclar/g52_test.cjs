// Depo kökünde Node + Playwright ile: node araclar/g52_test.cjs
// Uzak sunucuya bağlanmadan dağıtılacak HTML'i açar.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1.5,serviceWorkers:'block'});
 const errors=[];p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 await p.addInitScript(()=>{window.NO_LOCK=true;Element.prototype.requestFullscreen=undefined});
 await p.route("**/*",r=>{const u=new URL(r.request().url());if(u.hostname!=="127.0.0.1")return r.abort();const file={"/oyna/":"index.html","/oyna/surum.json":"surum.json"}[u.pathname];return file?r.fulfill({path:"oyna/"+file}):r.fulfill({status:404,body:""})});
 await p.goto('http://127.0.0.1:8321/oyna/');
 await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
 await p.evaluate(()=>{document.querySelector('.g15b')?.click();document.querySelector('#tnew').click();document.querySelector('#cok').click()});
 await p.waitForFunction(()=>PRL.on);
 console.log('Prolog');
 await p.evaluate(()=>{document.querySelector('[data-m]').click();document.querySelector('#prlskip').click()});
 await p.waitForFunction(()=>INTRO&&RIDE);
 console.log('41AT');
 await p.evaluate(()=>{const {b,k}=INTRO;b.s=b.r.ST[k].s;b.last=k;b.wait=5;introTick();updRide(1);introTick()});
 await p.waitForFunction(()=>LF.introDone&&!RIDE);
 console.log('Kampüs');
 await p.evaluate(()=>{LF.tutDone=1;LF.tut=-1;tutBanner();STQ.length=0;mgClose();drawMini()});
 // İlk gün pencereleri harita tıklamalarını yakalamasın.
 await p.evaluate(()=>{dlgCB=null;$$('dlg').style.display='none';STQ.length=0;phoneOpen()});
 const app=p.locator('.app[data-a="harita"]');
 assert.equal(await app.textContent(),'YTÜ Rehberi');
 await app.locator('img').evaluate(i=>i.decode());
 assert(await app.locator('img').evaluate(i=>i.src.startsWith('data:image/webp;base64,')&&i.naturalWidth===120));
 await app.tap();
 assert(await p.evaluate(()=>mapOn&&$$('mini').style.display==='none'));
 assert.match(await p.innerText('#mhint'),/YTÜ Rehberi.*Davutpaşa/s);
 await p.locator('#mclose').tap();
 assert(await p.evaluate(()=>!mapOn&&getComputedStyle($$('mini'),'::after').backgroundImage.includes('data:image/webp')));
 await p.locator('#mini').tap();
 // Oyuncunun durduğu noktaya değil, yanına dokun: 0 m'lik hedef anında 'vardın' olup silinir.
 await p.locator('#mc').tap({position:{x:255,y:470}});
 assert(await p.evaluate(()=>!!WP&&WP.R.length>0));
 await p.locator('#mclr').tap();
 assert(await p.evaluate(()=>!WP&&$$('toast').textContent.includes('İşaret kaldırıldı')));
 await p.evaluate(()=>{const q=places126[1];wpSet(q.x,q.y,'Ortabahçe');drawMap()});
 for(const [width,height] of [[320,640],[844,390],[1280,720]]){
  await p.setViewportSize({width,height});
  const ok=await p.evaluate(()=>{
   drawMap();const [h,c,d,l]=['mhint','mclose','mclr','mleg'].map(k=>$$(k).getBoundingClientRect());
   return h.right<c.left&&h.bottom<d.top&&d.bottom<=l.top&&l.bottom<=innerHeight&&
    $$('mhint').textContent.includes('Ortabahçe · '+Math.round(WP.L)+' m')&&
    $$('mleg').textContent.includes('OpenStreetMap')&&(!WP.tip||$$('mhint').textContent.includes(WP.tip.long))
  });
  assert(ok,'Harita yerleşimi '+width+'×'+height)
 }
 console.log('Telefon, mini harita, dokunma, iptal ve 3 ekran boyutu geçti');
 await p.evaluate(()=>toggleMap());
 const durum=await p.evaluate(()=>{
  const bildirim=()=>$$('toast').classList.contains('g52')?$$('toast').innerText:'';
  const q=places126[1];wpSet(q.x,q.y,'Ortabahçe');
  const basla=bildirim(),r=wpGoal();P.x=r.x;P.y=r.y;wpChk=TIME-1;wpTick();
  const varis=!WP&&bildirim();
  toast('Bütçe');const temiz=!bildirim()&&$$('toast').textContent==='Bütçe';
  wpSet(q.x,q.y,'Sessiz',true);const sessiz=!bildirim();wpClear(false);
  const b=VEH.find(v=>v.r===RING),st=RING.ST[0];
  Object.assign(b,{last:0,wait:5,s:st.s});RIDE={b,ph:'ride',t:0};
  WP={x:st.x,y:st.y,bi:-1,nm:'Durak'};wpRoute();wpChk=TIME-1;wpTick();
  const durak=bildirim();RIDE=null;wpClear(false);
  const y=G33.spots.dur;G33.teleport(y.x,y.y);G33.go('kit');
  const yildiz=bildirim();toggleMap();const yer=$$('mhint').textContent;
  G33.togglePark();drawMap();const park=$$('mhint').textContent;
  return {basla,varis,temiz,sessiz,durak,yildiz,yer,park}
 });
 assert.match(durum.basla,/YTÜ Rehberi.*Ortabahçe/s);
 assert.match(durum.varis,/Hedefe vardın.*Ortabahçe/s);
 assert(durum.temiz&&durum.sessiz);
 assert.match(durum.durak,/en yakın durak/);
 assert.match(durum.yildiz,/YTÜ Rehberi.*Kütüphane/s);
 assert.match(durum.yer,/Yıldız Kampüsü/);assert.match(durum.park,/Yıldız Parkı.*\/12/);
 assert.deepEqual(errors,[]);
 console.log('G52 geçti · varış, sessiz rota, ring, Yıldız, park ve diğer bildirimler')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
