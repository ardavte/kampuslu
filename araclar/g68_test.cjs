// G68 · Şehir kampüsleri sınaması: Taşkışla, Maçka, Gümüşsuyu. Depo kökünde: node araclar/g68_test.cjs [chromium|webkit]
// Yürüme oyunun kendi döngüsüyle, çizimsiz ve hızlandırılmış yapılır; duraktan her yere ve her binanın içine dokunarak gidilir.
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),pw=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const tur=process.argv[2]||'chromium',KOK=path.resolve(__dirname,'..');
(async()=>{
 const st=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(KOK,u);if(!f.startsWith(KOK)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':{html:'text/html; charset=utf-8',json:'application/json',js:'text/javascript'}[u.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});await new Promise(c=>st.listen(0,c));
 const b=await pw[tur].launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{}),hata=[];
 try{
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'});p.setDefaultTimeout(60000);p.on('pageerror',e=>{console.error(e.message,(e.stack||'').split('\n')[1]);hata.push(e.message)});
  await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true;Element.prototype.requestFullscreen=undefined});await p.route(u=>!u.href.startsWith('http://localhost'),r=>r.abort());
  await p.goto('http://localhost:'+st.address().port+'/ayazaga/');const acildi=()=>p.waitForFunction(()=>document.getElementById('title').style.display==='flex');await acildi();
  await p.evaluate(()=>startWorld({name:'Deniz',cins:'e',look:{skin:1,hairs:0,hairc:2,top:0,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:1,clock:1,npc:1,traf:1,spawn:0},dir:0},null));await p.waitForFunction(()=>PRL.on);
  await p.evaluate(()=>{prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.lodgeAsk=1;LF.tutDone=true;LF.tut=-1;tutBanner();STQ.length=0;['dlg','mg','daysum'].forEach(i=>$$(i).style.display='none');
   const i=PROG.findIndex(q=>q[0]==='Mimarlık'&&q[3]==='%30');GAMECFG.prog=i;GAMECFG.hedef=GAMECFG.bolum=progBolum(PROG[i]);LF.hz=null;LF.day=5;LF.weather='gunes'});
  // 1 · bölümler: eski numaralar yerinde, yeni 14 programın binası var
  const pr=await p.evaluate(()=>({eski:[BOLUM.indexOf('Matematik Mühendisliği'),BOLUM.indexOf('Diğer'),PROG.findIndex(q=>q[0]==='Jeofizik Mühendisliği')],yeni:PROG.slice(33).map(q=>D.bld.findIndex(x=>bolInfo(progBolum(q)).re.test(x.nm||''))>=Y40.first)}));
  assert.deepEqual(pr.eski,[13,27,32]);assert.equal(pr.yeni.length,14);assert(pr.yeni.every(Boolean));console.log('Bölümler: 14 yeni program, eski numaralar aynı');
  // 2 · ders günü: metro, salona rota, derse giriş
  const d=await p.evaluate(async()=>{LF.sched=rollSched();const l=LF.sched[0];l.t=600;CLOCK=560;LF.energy=100;G33.git('t','metro',25);await new Promise(r=>setTimeout(r,700));mgClose();STQ.length=0;$$('dlg').style.display='none';goClass(0);return{yer:G33.nerde(),saat:CLOCK|0,oda:l.room,rota:WP&&Math.round(WP.L)}});assert.equal(d.yer,'t');assert(d.saat>=585&&d.saat<=590);assert.match(d.oda,/^Taşkışla · /);
  await p.evaluate(()=>{window.__d=draw;draw=()=>{};window.__raf=requestAnimationFrame;window.requestAnimationFrame=()=>0;window.__n=performance.now();window.adim=(n,sabit)=>{for(let i=0;i<n;i++){STQ.length=0;if(sabit)CLOCK=660;LF.energy=100;if(i%20===0)['dlg','mg','daysum'].forEach(k=>$$(k).style.display='none');__n+=50;last=__n-50;loop(__n)}};
   window.yuru=(x,y,b,sabit)=>{TP2.on=true;TP2.follow=false;TP2.act=null;TP2.bus=false;TP2.run=true;TP2.rep=0;TP2.wait=0;TP2.tb=b;TAP.on=true;TAP.mode='path';TP2.goal={x,y};TP2.mind=null;tp2Plan();for(let i=0;i<130&&TP2.on;i++)adim(20,sabit);return Math.hypot(P.x-x,P.y-y)}});
  const s=await p.evaluate(()=>{yuru(WP.x,WP.y,WP.bi);CLOCK=Math.max(CLOCK,597);adim(40);return{ic:P.inside===Y40.B.tas,yer:place(),girdi:LF.sched[0].att}});assert(s.ic&&s.girdi,JSON.stringify(s));console.log('Ders:',d.oda,'· rota',d.rota,'m · derse girildi');
  // 3 · her yere yürüme
  const L=await p.evaluate(()=>{const o=[];for(const [k,s] of Object.entries(G33.spots))if(!/_dur$/.test(k))o.push([s.ada,k,s.x,s.y,-1]);for(const [ad,b] of Object.entries(Y40.B)){const g=Kampus128.target(b);o.push([SEHIR.bld[b-Y40.first].ada,'iç:'+ad,g.x,g.y,b])}return o}),kotu=[];
  for(const q of L){const r=await p.evaluate(([n,k,x,y,b])=>{const d=G33.spots[n+'_dur'];G33.teleport(d.x,d.y);return yuru(x,y,b,true)},q);if(r>3)kotu.push(q[1]+' '+r.toFixed(1))}assert.deepEqual(kotu,[]);console.log('Yürüme:',L.length,'yer, hepsine ulaşılıyor');
  // 4 · odalar
  const o=await p.evaluate(()=>{const k=[];let n=0;for(const [ad,b] of Object.entries(Y40.B)){const I=interior(b),a=BA[b],w=a.x1-a.x0+1,h=a.y1-a.y0+1,g=Kampus128.target(b),S=new Set(),q=[Math.floor(g.x)+Math.floor(g.y)*GW];S.add(q[0]);for(let z=0;z<q.length;z++)for(const d of [1,-1,GW,-GW]){const j=q[z]+d;if(!S.has(j)&&BI[j]===b&&!IBLK[j]){S.add(j);q.push(j)}}
    const say={},ul={};for(let i=0;i<w*h;i++){const r=I.rmap?I.rmap[i]:-1,c=a.x0+i%w+(a.y0+((i/w)|0))*GW;if(r<0||IBLK[c]||BI[c]!==b)continue;say[r]=(say[r]||0)+1;if(S.has(c))ul[r]=(ul[r]||0)+1}for(const r in say){n++;if(say[r]>8&&(ul[r]||0)<say[r]*.5)k.push(ad+' '+I.names[r])}}return{k,n}});assert.deepEqual(o.k,[]);console.log('Odalar:',o.n,'oda, kapalı kalan yok');
  // 4b · avludaki havuz: ne oyuncu ne kampüs halkı içine girer
  const hv=await p.evaluate(()=>{const [HX,HY,HA,HB]=SEHIR.havuz,ic=(x,y,m)=>Math.hypot((x-HX)/(HA+m),(y-HY)/(HB+m))<1;let g=0,n=0;for(let a=0;a<16;a++){const w=a/16*6.283;P.x=HX+Math.cos(w)*(HA+2);P.y=HY+Math.sin(w)*(HB+2);P.inside=-1;for(let k=0;k<60;k++)walk128(-Math.cos(w)*.2,-Math.sin(w)*.2);if(ic(P.x,P.y,.2))g++}
   const s=G33.spots.t_avlu;G33.teleport(s.x,s.y);NPC.forEach(q=>npcTasi(q,false));for(let i=0;i<60;i++){adim(20,true);P.x=s.x;P.y=s.y;NPC.forEach(q=>{if(ic(q.x,q.y,.35))n++})}return{g,n,su:T[Math.floor(HX)+Math.floor(HY)*GW],gol:SU66.derin(HX*16,HY*16)}});assert.deepEqual(hv,{g:0,n:0,su:9,gol:0});console.log('Havuz: içine giren yok');
  // 5 · teleferik kuralı ve kayıt
  const t=await p.evaluate(()=>{const o={};LF.weather='gunes';let g=0;for(let d=1;d<=120;d++){LF.day=d;if(G33.ruzgar())g++}o.ruzgar=g;LF.day=5;while(G33.ruzgar())LF.day++;CLOCK=600;o.acik=G33.telAcik();CLOCK=1200;o.gece=G33.telAcik();LF.weather='kar';CLOCK=600;o.kar=G33.telAcik();LF.weather='gunes';G33.state().done.tas=true;G33.state().visits.tas=LF.day;const c=interior(Y40.B.tas).cls[1];P.x=c.x;P.y=c.y;P.inside=Y40.B.tas;saveGame();o.x=P.x;o.y=P.y;return o});assert(t.acik&&!t.gece&&!t.kar);assert(t.ruzgar>5&&t.ruzgar<40);
  await p.reload();await acildi();await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.offsetWidth&&/Devam/.test(b.textContent)).click());await p.waitForTimeout(2000);const k=await p.evaluate(()=>({x:P.x,y:P.y,ic:P.inside===Y40.B.tas,s:LF.sehir68}));assert(k.ic&&Math.hypot(k.x-t.x,k.y-t.y)<2&&k.s.done.tas,JSON.stringify(k));console.log('Teleferik: 120 günün',t.ruzgar,'gününde rüzgârdan kapalı · Kayıt: Taşkışla’nın içinde açılıyor');
  assert.deepEqual(hata,[]);console.log('G68 sınaması geçti ('+tur+')');
 }finally{await b.close();st.close()}
})().catch(e=>{console.error(e);process.exit(1)});
