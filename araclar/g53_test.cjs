// G53 · karakter çizimi ve portre sınaması. Depo kökünde: node araclar/g53_test.cjs   (CHROMIUM=... ile tarayıcı yolu verilebilir)
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];
  p.on('pageerror',e=>{console.error(e.message);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='127.0.0.1')return r.abort();const f={'/oyna/':'index.html','/oyna/surum.json':'surum.json'}[u.pathname];return f?r.fulfill({path:'oyna/'+f}):r.abort()});
  await p.goto('http://127.0.0.1:8321/oyna/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);

  // 1. karakter oluşturma: her seçenek portreyi ve çizimi değiştirir
  const y=await p.evaluate(()=>{document.querySelector('.g15b')?.click();document.querySelector('#tnew').click();
   const iz=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]){n++;h=(h*31+d[i]*7+d[i+1]*3+d[i+2]+i)|0}return[h,n]},kisi=()=>{refreshCreate();return portre53(bak53(PREV),'normal',0,false)},o={};
   o.kutu=$$('cpor').getBoundingClientRect().width;o.dolu=iz(kisi())[1];
   for(const k of['skin','goz','hairs','hairc','giy','top','acc','bag']){const S=new Set(),C=new Set(),n=LOOK[k].length,e=CS.look[k],a=CS.look.acc;for(let i=0;i<n;i++){CS.look[k]=i;S.add(iz(kisi())[0]);C.add(iz(PREV.art127)[0])}CS.look[k]=e;o[k]=[n,S.size,C.size]}
   $$('ccins').value='k';$$('ccins').onchange();const kz=iz(kisi())[0];$$('ccins').value='e';$$('ccins').onchange();o.cins=kz!==iz(kisi())[0];return o});
  assert.equal(Math.round(y.kutu),136);assert(y.dolu>1200);assert(y.cins,'cinsiyet yüzü değiştirmiyor');
  for(const k of['skin','goz','hairs','hairc','giy','top','acc','bag'])assert.equal(y[k][1],y[k][0],k+' portrede ayırt edilmiyor: '+y[k]);
  for(const k of['skin','hairs','hairc','giy','top'])assert.equal(y[k][2],y[k][0],k+' çizimde ayırt edilmiyor: '+y[k]);
  console.log('Karakter oluşturma: 8 seçenek ve cinsiyet');

  await p.evaluate(()=>document.querySelector('#cok').click());await p.waitForFunction(()=>PRL.on);
  // 2. prolog: anne, baba, kanka, görevli
  const pr=await p.evaluate(()=>{LF.memleket='Gaziantep';PRS=prlSteps();const L={};PRS.forEach((s,i)=>{if(!s.who)return;PRCH=null;TRC=null;PRL.i=i-1;prlNext();L[s.who]=$$('prlpor').style.display});return L});
  for(const k of['Annen','Baban','Rehber öğretmenin','Lise kankan','Otogar görevlisi'])assert.equal(pr[k],'block',k);
  for(const k of['e-Devlet','Tercih dönemi'])assert.equal(pr[k],'none',k);
  await p.evaluate(()=>{prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.tutDone=true;LF.tut=-1;STQ.length=0});console.log('Prolog portreleri');

  // 3. konuşan herkesin portresi var, olmaması gerekenin yok
  const d=await p.evaluate(()=>{const o={},kapat=()=>{for(let i=0;i<3&&$$('dlg').style.display=='flex';i++)$$('dlgok').click()};kapat();
   for(const n of[...TALK.map(t=>t.nm),'Zeynep Hoca','Kütüphaneci Selin Hanım','Gözetmen','Öğrenci İşleri',...CLUBS.map(c=>c[0]+' Kulübü'),...peers126.map(q=>q.name),'Sen','Leyla','Piknik','Takım Atölyesi','Geri Dönüşüm Kiosku']){STQ.length=0;dialog(n,'Merhaba! Bir iki üç.',null);o[n]=[$$('dlg').classList.contains('hasp'),!!POR.bak,$$('dlgpor').getBoundingClientRect().width];kapat()}
   interview({s:PEOPLE[3],x:P.x,y:P.y});o.roportaj=POR.bak===bak53(PEOPLE[3]);kapat();return o});
  for(const[n,v]of Object.entries(d)){if(n==='roportaj')assert(v,'röportaj portresi');else{const var_=!/Piknik|Atölye|Kiosk/.test(n);assert.equal(v[0],var_,n);if(var_)assert.equal(Math.round(v[2]),136,n+' '+v[2])}}
  console.log('Konuşanlar:',Object.keys(d).length-1);

  // 4. ifadeler ayrı, ağız ve göz hareketi var, kareler bellekten gelir
  const f=await p.evaluate(()=>{const o={},t0=performance.now();for(const k in(kisi53('burak'),kisi53.L)){const S=new Set();for(const i of['normal','mutlu','uzgun','saskin','kizgin','dusunceli'])for(const a of[0,1,2])S.add(portre53(kisi53(k),i,a).toDataURL());S.add(portre53(kisi53(k),'normal',0,true).toDataURL());o[k]=S.size}
   o._ms=(performance.now()-t0)/Object.keys(o).length;o._bellek=portre53(kisi53('prof_1'),'mutlu',1)===portre53(kisi53('prof_1'),'mutlu',1);return o});
  for(const k in f)if(k[0]!=='_')assert(f[k]>=17,k+' ifadeleri: '+f[k]);assert(f._bellek);console.log('İfadeler:',Object.keys(f).length-2,'kişi · kişi başı',f._ms.toFixed(0),'ms');

  // 5. başörtülüde kol ve bacak kapalı (her üst ve etek seçeneğinde), portrede kadın yüzü
  const b=await p.evaluate(()=>{const K=student127.K,kotu=[];for(const giy of['sweat','kapson','tisort','gomlek','kazak','mont','hirka','kolej'])for(const skirt of[true,false]){const o={hijab:true,skin:'#f1c9a5',hair:'#c0392b',top:'#3a6fb3',pants:'#2b3245',shoe:'#2b2b2b',giy,skirt},ten=new Set(K.ten('#f1c9a5').map(c=>c.join())),im=K.ciz(o);
    // ön ve yan karelerde gövdenin 23. satırından aşağısında (el hizasının altı) ten rengi olmaz
    for(const[d]of[[0],[2],[4]])for(let y=25;y<31;y++)for(let x=0;x<16;x++){const i=((d*32+y)*80+x)*4;if(im[i+3]===255&&ten.has([im[i],im[i+1],im[i+2]].join()))kotu.push([giy,skirt,d,x,y])}
    if(K.tamamla(o).giy==='tisort'||!K.tamamla(o).kadin)kotu.push(giy)}return kotu});
  assert.deepEqual(b,[]);console.log('Başörtülü kıyafet kuralı');

  // 6. mağaza, eski kayıt ve arkadaş linki
  const m=await p.evaluate(()=>{const o={};LF.outfit={bas:'bere'};heroRebuild();o.bere=[!!bak53(HERO).bere,!!bak53(HERO).cap];LF.outfit={bas:'sapka',ust:'kolej_l'};heroRebuild();o.sapka=[!!bak53(HERO).bere,!!bak53(HERO).cap,bak53(HERO).giy];LF.outfit={};
   delete GAMECFG.look.goz;delete GAMECFG.look.giy;heroRebuild();o.eski=[bak53(HERO).giy,bak53(HERO).goz];GAMECFG.look.goz=3;GAMECFG.look.giy=6;GAMECFG.cins='k';const l=g19Coz(g19Link(0).split('#d=')[1]);o.link=[l.l.goz,l.l.giy,l.l.c];return o});
  assert.deepEqual(m,{bere:[true,false],sapka:[false,true,'kolej'],eski:['sweat','#6b4423'],link:[3,6,'k']});console.log('Mağaza, eski kayıt, davet linki');

  // 7. kartlar portreli, eski atlas yok
  const c=await p.evaluate(()=>{phoneApp('kart');const k=$$('cardcv'),r=[k.width,k.height];const h=g5Kart(),b=certCard();return{r,h:h.width,b:b.width,atlas:typeof PORIM!=='undefined'&&!!PORIM,face:face126(0).length>400,ayni:face126(0)===face126(0)}});
  assert.deepEqual(c.r,[1020,642]);assert(!c.atlas&&c.face&&c.ayni);console.log('Kartlar ve arkadaş listesi');
  assert.deepEqual(hata,[]);console.log('G53 OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
