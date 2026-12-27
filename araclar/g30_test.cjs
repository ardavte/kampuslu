// G30 · Teknopark sınaması. Depo kökünde: node araclar/g30_test.cjs [chromium|webkit]
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),fs=require('fs');
const tur=process.argv[2]||'chromium';
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,serviceWorkers:'block'}),hata=[];
  p.on('pageerror',e=>{console.error(e.message);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='127.0.0.1')return r.abort();const f={'/oyna/':'index.html','/oyna/surum.json':'surum.json'}[u.pathname];return f?r.fulfill({body:fs.readFileSync('oyna/'+f),contentType:f.endsWith('json')?'application/json':'text/html;charset=utf-8'}):r.fulfill({status:404,body:''})});
  const ac=async kayit=>{
   await p.goto('http://127.0.0.1:8321/oyna/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
   await p.evaluate(k=>startWorld(k?k.cfg:{name:'Oyuncu30',cins:'b',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},k),kayit||null);
   await p.waitForFunction(k=>GAMECFG&&LF.friends&&(k||PRL.on),!!kayit);await p.waitForTimeout(300);await p.evaluate(()=>{if(PRL.on)prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();LF.hz='bolum';LF.sched=[];LF.event=null;
    clearInterval(window.__t);window.__t=setInterval(()=>{STQ.length=0;LF.sched=[];['dlg','mg','daysum'].forEach(i=>$$(i).style.display='none')},40)});await p.waitForTimeout(400)};
  await ac();
  // 1. Planlar: sekiz blokta her etkileşim noktasına kapıdan yürünebiliyor, odalar kapalı kalmıyor
  const y=await p.evaluate(()=>{const o={is:[],yol:[],oda:[],ms:0};for(const k in G30.blk){const b=G30.blk[k],t=performance.now(),I=interior(b);o.ms=Math.max(o.ms,performance.now()-t);const a=BA[b],w=a.x1-a.x0+1,gor=new Set(),q=[];
    for(const e of Kampus128.exits[b]){const v=Kampus128.pos(e.i),j=Math.floor(v.x)-a.x0+(Math.floor(v.y)-a.y0)*w;gor.add(j);q.push(j)}
    while(q.length){const j=q.pop();for(const d of [1,-1,w,-w]){const n=j+d,x=n%w;if(gor.has(n)||Math.abs(x-j%w)>1||n<0||!I.K[n]||I.K[n]===2||I.K[n]===4)continue;gor.add(n);q.push(n)}}
    for(const c of I.acts){if(c.k==='tp')o.is.push(k+':'+c.is);let ok=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(gor.has(Math.floor(c.x+dx)-a.x0+(Math.floor(c.y+dy)-a.y0)*w))ok=true;if(!ok&&c.k!=='wc')o.yol.push(k+':'+(c.is||c.k))}
    const say={};I.rmap.forEach((r,j)=>{if(r>=0){say[r]??=[0,0];say[r][0]++;if(gor.has(j))say[r][1]++}});for(const r in say)if(say[r][0]>=12&&!say[r][1])o.oda.push(k+':'+I.names[r])}
   return o});
  assert.deepEqual(y.yol,[]);assert.deepEqual(y.oda,[]);for(const k of ['A1:meltem','A1:salon','B1:tarik','B1:kaan','D2:rifat','D2:tezgah'])assert(y.is.includes(k),k);console.log('Planlar: 8 blok, bütün odalara girilebiliyor · en uzun kurulum',Math.round(y.ms),'ms');
  // 2. Baştan sona: altı fikir, dört son
  const git=(b,k)=>p.evaluate(([b,k])=>{const q=interior(G30.blk[b]).acts.find(a=>a.is===k);P.inside=G30.blk[b];P.x=q.x;P.y=q.y;LF.energy=100;return q},[b,k]);
  const konus=async(...sec)=>{const L=[];for(let n=0;n<90;n++){const d=await p.evaluate(()=>G57.durum());if(!d)break;if(d.yaz){await p.evaluate(()=>G57.dokun());continue}if(d.sec){const i=Math.max(0,d.sec.findIndex(t=>sec.some(s=>t.includes(s))));await p.evaluate(i=>G57.sec(i),i);continue}L.push(d.metin);await p.evaluate(()=>G57.dokun())}await p.waitForTimeout(330);return L};
  const coz=async()=>{for(let i=0;i<60;i++){if(!await p.evaluate(()=>{const o=G30.oy();if(o)o.coz?.();return !!o}))return;await p.waitForTimeout(i?90:40);await p.evaluate(()=>{const b=[...document.querySelectorAll('#tp30 .bt.ana')].pop();if(b&&/Devam|Bitir|Sıradaki|Tamam|görmeye/.test(b.textContent))b.click()})}assert.fail('mini oyun bitmedi')};
  const SON=['Yatırımı alalım','Kendi paramızla','devredelim','ücretsiz'];
  for(let f=0;f<6;f++){
   await p.evaluate(()=>{LF.g30=null;LF.day=4;CLOCK=660;G30.yenile()});await git('A1','meltem');await p.evaluate(()=>G30.isle('meltem'));await konus('Var, başlamak');await p.waitForTimeout(350);
   assert.equal(await p.evaluate(()=>G30.S().a),2);assert(await p.locator('#tpad').isVisible());
   for(const k of ['fikir:'+f,'sim:'+f,'renk:'+f])await p.evaluate(k=>document.querySelector('[data-do="g30:'+k+'"]').click(),k);
   await p.evaluate(()=>{document.querySelector('#tpad').value='<b>Ad"'+'x'.repeat(30)});await p.evaluate(()=>document.querySelector('[data-do="g30:gonder"]').click());
   const ad=await p.evaluate(()=>G30.S().ad);assert.match(ad,/^bAd/);assert(ad.length<=16);
   const an=await p.evaluate(f=>{closeBook();const s=G30.S(),o=[];s.h=f%3;P.inside=-1;for(let i=0;i<8;i++){const n={x:P.x,y:P.y,s:PEOPLE[i]};G30.sor(n);o.push(document.querySelector('#tpan30 p').textContent)}return{o,n:s.an.reduce((a,b)=>a+b,0),ayni:G30.S().an}},f);
   assert.equal(an.n,8);assert(an.o.every(t=>t.length>12));await p.evaluate(()=>{openBook(5);document.querySelector('[data-do="g30:odak:'+G30.S().h+'"]').click()});assert.equal(await p.evaluate(()=>G30.S().a),4);
   for(const [n,i] of [f,(f+6)%12].entries()){await p.evaluate(i=>{closeBook();CLOCK=700;const a=actors126[i];friend126(i).points=30;friend126(i).talk=LF.day;P.inside=-1;const q=freeNear(a.x,a.y,0);P.x=q.x;P.y=q.y;a.x=q.x+1.2;a.y=q.y;a.path=[];G57.konus(i)},i);const L=await konus('Girişimime',['eşit ortağız','Onu sonra'][n],'Görüşürüz');assert(L.length>=4,'davet '+i+' '+L)}
   assert.deepEqual(await p.evaluate(()=>[G30.S().a,G30.S().ekip.length,G30.S().ekip[1].pay]),[5,2,2]);
   for(let k=0;k<3;k++){await p.evaluate(()=>{CLOCK=660});await git('D2','rifat');await p.evaluate(()=>G30.isle('rifat'));await konus('Hazırım');await p.waitForTimeout(350);await coz();await p.waitForTimeout(120);await konus()}
   assert.deepEqual(await p.evaluate(()=>[G30.S().a,G30.S().pro.length]),[6,3]);
   await p.evaluate(()=>{CLOCK=660});await git('B1','tarik');await p.evaluate(()=>G30.isle('tarik'));await konus('Provaya');await p.waitForTimeout(350);await coz();await konus();
   await git('A1','salon');await p.evaluate(()=>G30.isle('salon'));await p.waitForTimeout(60);await coz();
   const j=await p.evaluate(()=>[G30.S().a,G30.S().enPuan,G30.S().kasa]);assert.equal(j[0],7);assert(j[1]>=90,'jüri '+j[1]);
   assert.match(await p.evaluate(()=>{const b=G30.blk.B1;delete INT[b];return interior(b).names.join('|')}),/bAd/);
   // ofiste iş, sonra günler geçer
   for(const [n,id] of ['urun','hata','duyuru','konus','gelir'].entries()){await p.evaluate(()=>{CLOCK=660;G30.S().yaptim=0});await git('B1','masa');await p.evaluate(id=>G30.calis(id),id);await p.waitForTimeout(60);await coz();await p.waitForTimeout(280);assert.equal(await p.evaluate(()=>G30.S().yaptim),1,id)}
   const g=await p.evaluate(()=>{closeBook();let g=0;const s=G30.S();while(g<40&&!(s.kul>=250&&s.urun>=55)){s.ekip.forEach((u,i)=>u.is=i?'duyuru':s.hata>18?'hata':'urun');newDay();if(s.olay)G30.olaySec(0);g++}return g});assert(g>=2&&g<=16,'gün '+g);
   await p.evaluate(()=>{CLOCK=700;G30.S().olay=null});await git('A1','salon');assert(await p.evaluate(()=>G30.kadro(G30.blk.A1).some(n=>n.tp==='nihal')));await p.evaluate(()=>G30.isle('salon'));const L=await konus('Yarısından',SON[f%4]);assert(L.length>3);await p.waitForTimeout(450);
   assert.equal(await p.evaluate(()=>G30.S().son),f%4);assert(await p.locator('#tp30 .bt.ana').isVisible());await p.evaluate(()=>{G30.kapat();openBook(5);document.querySelector('[data-do="g30:yeni"]').click();closeBook();G30.kartCiz()});
   console.log('Fikir '+(f+1)+': jüri '+j[1]+' puan · '+g+' günde yatırım günü · '+SON[f%4])
  }
  // 3. Olayların her seçimi bir sonuç cümlesi verir
  const o=await p.evaluate(()=>{const s=G30.S();Object.assign(s,{a:7,son:-1,kasa:2000,kul:300,urun:70,yalan:1,veri:1,ekip:[{i:1,pay:2,m:40,is:''},{i:6,pay:0,m:60,is:''}]});let n=0;const kotu=[];for(const k in G30.OLAY)G30.OLAY[k].s.forEach((_,j)=>{s.kasa=2000;s.olay={k,u:1};openBook(5);const m=document.querySelector('#kbook').textContent;if(/undefined|\{|NaN/.test(m))kotu.push(k+' '+m.match(/.{20}(undefined|\{|NaN).{20}/));const t=G30.olaySec(j);n++;if(!t||t.length<15||s.olay)kotu.push(k+j)});closeBook();return{n,kotu,sayi:[s.kul,s.urun,s.uyum,s.hata].every(Number.isFinite)}});
  assert.deepEqual(o.kotu,[]);assert(o.sayi);console.log('Olaylar:',o.n,'seçim');
  // 4. Zayıf sunum kalır, ertesi gün yeniden denenir; ekip ofisteyken kampüste görünmez
  const z=await p.evaluate(async()=>{const s=G30.S();Object.assign(s,{a:6,odak:0,an:[1,5,1],pro:[50,50,50],den:0,hz:[]});delete s.sunG;CLOCK=700;LF.energy=100;G30.isle('salon');for(let i=0;i<60&&s.a===6&&!s.den;i++){const b=[...document.querySelectorAll('#tp30 .bt')];const t=b.find(q=>/Bu ülkede|Yapay zekâ|Videosu|tek başıma|Ne verirseniz|kadar\.|rakibimiz yok|bırakacağını|Milyonlar|daha iyi biliyorum/.test(q.textContent))||b[0];t.click();await new Promise(r=>setTimeout(r,20))}const m=document.querySelector('#tp30').textContent;G30.kapat();const g=[s.a,s.den];G30.isle('salon');return[...g,!!G30.oy(),/olmadı/.test(m)]});assert.deepEqual(z,[6,1,false,true]);
  assert.deepEqual(await p.evaluate(()=>{const s=G30.S();s.a=7;LF.day=8;CLOCK=900;LF.weather='gunes';friend126(1).planDay=0;P.inside=-1;const a=actors126[1];P.x=a.x+1;P.y=a.y;const v=[G30.ofiste(1),closeEnough(1),G30.kadro(G30.blk.B1).some(n=>n.uye===1)];interior(G30.blk.B1);v[2]=G30.kadro(G30.blk.B1).some(n=>n.uye===1);CLOCK=700;return[...v,G30.ofiste(1)]}),[true,false,true,false]);console.log('Zayıf sunum ve ofis saatleri');
  // 5. Kayıt: girişim ve eski kayıt
  const k=await p.evaluate(()=>{saveGame();return JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/kayit|save|slot/i.test(k)&&/g30/.test(localStorage.getItem(k)))||'')||'null')});
  if(k){const s=k.life?k:k.save||k;await ac(s);assert.equal(await p.evaluate(()=>G30.S().ekip.length),2);delete s.life.g30;await ac(s);assert.equal(await p.evaluate(()=>LF.g30==null),true);await p.evaluate(()=>{openBook(5);closeBook();newDay()});assert.equal(await p.evaluate(()=>LF.g30.a),1);console.log('Kayıt ve eski kayıt')}else assert.fail('kayıt bulunamadı');
  // 6. Ayazağa'ya sızmaz
  if(fs.existsSync('ayazaga/index.html')&&process.env.AYZ!=='0'){const h=fs.readFileSync('ayazaga/index.html','utf8');for(const t of ['G30 BAŞLANGIÇ','Meltem Hanım','Rıfat Usta'])assert(!h.includes(t),'Ayazağa: '+t);console.log('Ayazağa ayrı')}
  assert.deepEqual(hata,[]);console.log('G30 OK',tur)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
