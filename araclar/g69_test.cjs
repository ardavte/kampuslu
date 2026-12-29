// G69 · "Yarın" kartı sınaması: kartın söylediği şey ertesi sabah gerçekten oluyor mu?
// Depo kökünde: node araclar/g69_test.cjs [chromium|webkit]   (OYUN=ayazaga öteki oyunu dener, RESIM=klasör ekran görüntüsü bırakır)
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict');
const tur=process.argv[2]||'chromium',OYUN=process.env.OYUN||'oyna',RESIM=process.env.RESIM;
(async()=>{
 const browser=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'}),hata=[];p.setDefaultTimeout(90000);
  p.on('pageerror',e=>{console.error(e.message,(e.stack||'').split('\n')[1]);hata.push(e.message)});p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|Failed to load/.test(m.text())){console.error(m.text());hata.push(m.text())}});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});
  await p.route('**/*',r=>{const u=new URL(r.request().url()),f={['/'+OYUN+'/']:'index.html',['/'+OYUN+'/surum.json']:'surum.json'}[u.pathname];return u.hostname==='127.0.0.1'&&f?r.fulfill({path:OYUN+'/'+f}):r.abort()});
  const ac=async(kayit,cfg)=>{await p.goto('http://127.0.0.1:8321/'+OYUN+'/');await p.waitForFunction(()=>document.getElementById('tnew').offsetWidth);
   await p.evaluate(([k,c])=>startWorld(k?k.cfg:Object.assign({name:'Deniz',cins:'b',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:4,clock:1,npc:1,traf:1,spawn:0},dir:0},c||{}),k),[kayit||null,cfg||null]);
   await p.waitForFunction(k=>k?LF.friends&&!TITLE_ON&&document.getElementById('load').style.display!=='flex':PRL.on,!!kayit);
   await p.evaluate(()=>{if(PRL.on)prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge=LF.lodge||{type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();G3SORDU=true;
    window.BEKCI=setInterval(()=>{STQ.length=0;for(const i of ['dlg','mg','quiz','fin'])$$(i).style.display='none'},40);CLOCK=12*60;
    // Her satırın karşılığı ertesi sabah aranır. Hata varsa açıklamasını döndürür.
    window.denetle=(L,n0)=>{const k=[],d=LF.termStart!=null?termDay():0,bol=!!GAMECFG.bolum,ol=(c,s)=>{if(!c)k.push(LF.day+'. gün · '+s.t+' | '+s.s+' · dönem günü '+d+' hz '+LF.hz)};
     for(const s of L){const t=s.t,x=s.s;
      if(/^Vize ·|^Ara sınav ·/.test(t))ol(d===MID_DAY&&LF.midScore==null&&!LF.termDone,s);
      else if(/^Final ·/.test(t))ol(bol&&d===TERM_LEN&&!LF.termDone,s);
      else if(/^Bütünleme ·/.test(t))ol(d===TERM_LEN+1&&!LF.termDone&&!LF.examPass,s);
      else if(/^(Ocak|Haziran) .+ · 10\.00/.test(t))ol(LF.hz==='kur'&&d===TERM_LEN&&!LF.termDone,s);
      else if(/^Eylül .+ · 10\.00/.test(t))ol(LF.hz==='beklemeli'&&LF.sched.some(q=>q.exam==='iys'&&q.t===600),s);
      else if(/^SBS( telafisi)? · 13\.30/.test(t))ol(LF.hz==='sinav'&&LF.sched.some(q=>q.exam==='sbs'&&q.t===810),s);
      else if(/ · SBS 13\.30/.test(t))ol(LF.sched.length===2&&LF.sched.every(q=>q.exam),s);
      else if(/sonuçları$|sonucu$/.test(t))ol(n0.hz!==LF.hz||n0.donem!==LF.hzDonem||(LF.hzSonuc.iys||{}).ilan||(LF.hzSonuc.sbs||{}).ilan,s);
      else if(t==='Yeni bir plan')ol(n0.hz!==LF.hz||n0.donem!==LF.hzDonem||n0.kur!==LF.kur||LF.termStart===LF.day,s);
      else if(/ başlıyor$/.test(t))ol(LF.termStart===LF.day,s);
      else if(/gün kaldı$/.test(t)){const m=+t.match(/(\d+) gün kaldı$/)[1],kalan=/^Eylül/.test(t)?LF.hzPlan.gun-LF.day:(/^(Vize|Ara)/.test(t)?MID_DAY:TERM_LEN)-d;ol(kalan===m-1&&kalan>0,s)}
      else if(s.g==='hava')ol(LF.weather==='kar',s);
      else if(s.g==='olay')ol(LF.event&&(s.ic==='kulup'?LF.event.id==='kulup':s.ic==='fisek'?LF.event.id==='senlik'||LF.weather==='kar':s.t==='Hafta sonu'?weekday()>=5&&!LF.sched.some(q=>!q.exam):s.ic==='odak'?LF.event.id==='final':noEmo(LF.event.nm).trim()===t),s);
      else if(/^Doğum günü\./.test(x))ol(LF.kalpler36.people[s.i].birthday===LF.day,s);
      else if(/Sabah sana yazacak/.test(x))ol(LF.friends[s.i].dm.slice(-3).some(m=>m.txt==='YANIT69'),s);
      else if(/^Kampüse dönüyor/.test(x))ol(!G36.away(s.i),s);
      else if(s.g==='hikaye'){const f=LF.friends[s.i],b=f.hik57?.b||0,h=G57.hik[s.i][b];ol(f.talk!==LF.day&&h&&(!b&&!f.chapter||t===peers126[s.i].name+' · '+h.ad),s)}
      else if(s.g==='ders')ol(LF.sched[0]?.t===540||LF.event?.id==='kartatili',s);
      else if(s.g==='is'&&/tanışma günü/.test(x))ol(LF.g30?.a===1,s)}
     // sınav günü haber verilmeden gelmesin
     const sinav=!LF.termDone&&LF.termStart!=null&&LF.hz!=='sinav'&&LF.hz!=='beklemeli'&&(d===MID_DAY&&LF.midScore==null||d===TERM_LEN)||LF.sched.some(q=>q.exam);
     if(sinav&&!(L[0]?.g==='sinav'&&L[0].w>=98))k.push(LF.day+'. gün sınavı kartta yoktu');return k};
    window.durum69=()=>({hz:LF.hz,donem:LF.hzDonem,kur:LF.kur});
    // bir günü oyna: derse gir, biriyle konuş, sonra günü bitir
    window.gun69=(sec)=>{const o={k:[],L:null};for(const s of LF.sched)if(!s.exam&&Math.random()<.85)s.att=true;const i=Math.floor(Math.random()*12),f=LF.friends[i];
     if(!G36.away(i)&&f.talk!==LF.day){const h=f.hik57??={b:0,s:{},f:[],e:0};talkPeer(i,'x',12);if(G57.hik[i][h.b])h.b++}
     if(sec)sec();for(const s of STQ)if(/sınav|sonuç/i.test(s[1])&&s[2])void 0;STQ.length=0;daySummary();const L=G69.hepsi(),S=G69.satirlar(),n0=durum69();o.L=S;o.G=L.map(s=>s.g);o.n=document.querySelectorAll('#g69 .g69s').length;
     if(S.length<1||S.length>3||o.n!==S.length)o.k.push('satır sayısı '+S.length);if(new Set(S.map(s=>s.g)).size!==S.length)o.k.push('aynı türden iki satır');
     for(const s of L)if(s.t.length>34||s.s.length>66||/undefined|NaN|null|\s\s|\.\./.test(s.t+s.s))o.k.push('metin: '+s.t+' | '+s.s);
     const m=JSON.stringify([LF.day,LF.weather,LF.event,LF.sched.length]);G69.hepsi();if(m!==JSON.stringify([LF.day,LF.weather,LF.event,LF.sched.length]))o.k.push('kart oyunu değiştirdi');
     $$('dsnext').click();STQ.length=0;o.k.push(...denetle(L,n0));return o}});await p.waitForTimeout(500)};

  // 1. hazırlık: ilk gün sınavları, sonuçlar, güz ve bahar dönemi, eylül hakkı; geçen ve kalan yollar
  const say={};const isle=(ad,r)=>{assert.deepEqual(r.k,[],ad);for(const s of r.L)say[s.replace(/\d+/g,'#').replace(/^.* · (?=[^·]+\|)/,'… · ')]=(say[s.replace(/\d+/g,'#').replace(/^.* · (?=[^·]+\|)/,'… · ')]||0)+1};
  for(const [ad,iys,sbs,gec] of [['hazırlığı geçer',3,5,1],['muaf',9,0,1],['hep kalır',0,2,0],['SBS’yi kaçırır',null,null,1]]){
   await ac(null,null);
   isle(ad,await p.evaluate(async([iys,sbs,gec])=>{const k=[],L=[];const g=await gecir();return g;
    async function gecir(){
     LF.hz='sinav';LF.hzIYS=iys!=null;LF.hzPlan={gun:LF.day,iys:iys!=null?600:null,sbs:810};LF.hzSonuc={};LF.sched=rollSched();
     for(let n=0;n<46&&LF.hz!=='bolum';n++){
      const r=gun69(()=>{const p=LF.hzPlan,S=LF.hzSonuc;
       if(LF.hz==='sinav'&&p.gun===LF.day){if(iys!=null&&!p.iysBitti&&p.iys!=null){p.iysBitti=true;S.iys={r:iys,gun:LF.day}}if(sbs!=null&&!p.sbsBitti){p.sbsBitti=true;S.sbs={r:sbs,gun:LF.day}}for(const s of LF.sched)if(p[s.exam+'Bitti'])s.att=true}
       if(LF.hz==='beklemeli'&&p.gun===LF.day&&!p.iysBitti){p.iysBitti=true;S.iys={r:n%2?9:1,gun:LF.day};for(const s of LF.sched)s.att=true}
       if(LF.hz==='kur'&&termDay()===MID_DAY&&n%2)LF.midScore=5;
       if(LF.hz==='kur'&&termDay()===TERM_LEN&&LF.hzDonem===(gec?'bahar':'yok')){LF.termDone=LF.examDone=LF.hzIysDone=true;S.donem={r:9,need:6,gun:LF.day,att:9,tot:10}}});
      k.push(...r.k);L.push(...r.L.map(s=>s.t+'|'+s.s));await new Promise(r=>setTimeout(r,15))}
     return{k,L,hz:LF.hz,gun:LF.day}}},[iys,sbs,gec]))}
  console.log('Hazırlık: dört yol, her sabah kartın söylediği çıktı');

  // 2. lisans: sekiz dönem, vize/final/bütünleme, kalma ve mezuniyet; ilişkiler, doğum günleri, girişim, mevsimler
  const tur69=new Set();
  for(let tekrar=0;tekrar<3;tekrar++){
   await ac(null,null);
   const r=await p.evaluate(async()=>{const k=[],L=[],G=new Set(),es={};LF.hz='bolum';GAMECFG.bolum=GAMECFG.hedef||1;termBegin(false);LF.sched=rollSched();
    for(let n=0;n<130;n++){
     const r=gun69(()=>{const d=termDay(),s=LF.lisans8,P=LF.kalpler36?.people;
      if(d===MID_DAY&&Math.random()<.7)LF.midScore=6;
      const gec=()=>{LF.examScore=15;LF.termDone=LF.examPass=LF.examDone=true;LF.butPending=false;s.passed.push({score:15,day:LF.day});if(s.passed.length===8)LF.sched=[]};
      if(s&&s.passed.length<8&&d===TERM_LEN&&!LF.termDone){const z=Math.random();if(z<.7)gec();else if(z<.85){LF.examDone=true;LF.butPending=true}}
      else if(s&&s.passed.length<8&&d===TERM_LEN+1&&!LF.termDone&&Math.random()<.6)gec();
      if(s&&s.read<8&&s.read<s.passed.length&&Math.random()<.3)s.read++;
      if(P&&n>12&&n%9===0){const i=n%12;if(P[i].step<2)Object.assign(P[i],{step:3,since:LF.day-2,off:false});P[i].met=LF.day;P[i].reply='YANIT69'}
      if(LF.g30&&n===20)Object.assign(LF.g30,{a:3,ad:'Deneme',an:[1,2,0]});if(LF.g30&&n===26)LF.g30.a=5;if(LF.g30&&n===30)LF.g30.a=6;if(LF.g30&&n===40)Object.assign(LF.g30,{a:7,kul:20,urun:50,uyum:50,kasa:500})});
     k.push(...r.k);L.push(...r.L.map(s=>s.t+'|'+s.s));r.G.forEach(g=>G.add(g));await new Promise(r=>setTimeout(r,12))}
    return{k,L,G:[...G],donem:LF.lisans8.passed.length,gun:LF.day}});
   isle('lisans',r);for(const g of r.G)tur69.add(g);console.log('Lisans',tekrar+1+':',r.gun,'gün,',r.donem,'dönem ·',r.G.join(', '))}
  assert.deepEqual(['sinav','hikaye','iliski','is','kare','olay','hava','ders'].filter(g=>!tur69.has(g)&&(OYUN==='oyna'||g!=='is')),[]);

  // 3. merak cümleleri: her biri gerçek bir bölüme ait, ekrana iki satırda sığar
  const m=await p.evaluate(()=>{const A=new Set(G57.hik.flatMap(h=>h.slice(1).map(b=>b.ad)));return{fazla:Object.keys(G69.MERAK).filter(a=>!A.has(a)),eksik:[...A].filter(a=>!G69.MERAK[a]),n:A.size,uzun:Object.values(G69.MERAK).filter(t=>t.length>66)}});
  assert.deepEqual(m.uzun,[]);if(OYUN==='oyna')assert.deepEqual([m.fazla,m.eksik],[[],[]]);console.log('Merak cümleleri:',m.n-m.eksik.length+'/'+m.n);

  // 4. ekran: özet, kart ve düğme kaydırmadan görünür
  await p.evaluate(()=>{clearInterval(BEKCI);STQ.length=0;daySummary()});await p.waitForTimeout(800);
  for(const [w,h] of [[844,390],[667,375],[640,360],[1180,820]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(150);
   const o=await p.evaluate(()=>{const q=document.querySelector('#daysum .paper'),d=$$('dsnext').getBoundingClientRect(),k=document.getElementById('g69').getBoundingClientRect();return{tas:q.scrollHeight-q.clientHeight,yan:q.scrollWidth-q.clientWidth,alt:innerHeight-d.bottom,ust:k.top}});
   assert(o.tas<=0&&o.yan<=0&&o.alt>0&&o.ust>0,w+'x'+h+' '+JSON.stringify(o))}
  await p.setViewportSize({width:844,height:390});if(RESIM)await p.screenshot({path:RESIM+'/g69.png'});console.log('Dört ekran boyunda kaydırmadan sığıyor');

  // 5. kayıt: kart kayda alan eklemez, kayıt yeniden açılınca çalışır
  const s=await p.evaluate(()=>{$$('dsnext').click();saveGame();return lsGet()});assert(!JSON.stringify(Object.keys(s.life)).includes('69'));await ac(s);
  assert.deepEqual((await p.evaluate(()=>gun69())).k,[]);
  assert.deepEqual(hata,[]);if(process.env.SAY)console.log(Object.entries(say).sort((a,b)=>b[1]-a[1]).map(x=>x[1]+' '+x[0]).join('\n'));console.log('G69 tamam')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
