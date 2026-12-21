// node araclar/g51_test.cjs chromium [oyun adresi]
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const engine = process.argv[2] || 'chromium';
const url = process.argv[3] || pathToFileURL(path.resolve(__dirname,'../oyna/index.html')).href;
(async()=>{
 const browser=await pw[engine].launch();
 try {
  const p=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,locale:'tr-TR',serviceWorkers:'block'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{window.NO_LOCK=true});
  await p.route('https://**/*',r=>new URL(r.request().url()).origin===new URL(url).origin?r.continue():r.abort());
  await p.goto(url);
  await p.click('#tnew');await p.fill('#cname','Deniz');await p.click('#cok');await p.click('#prlskip');
  await p.waitForFunction(()=>INTRO&&RIDE&&ARIM&&HERO._8&&Object.keys(BUS16).length===3);
  const result=await p.evaluate(()=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const eq=(a,b)=>Math.abs(a-b)<1e-7;
   RIDE=INTRO=null;LF.arrival=false;LF.prologDone=true;LF.introDone=1;LF.tutDone=true;LF.tut=-1;
   LF.lodge={type:'home'};LF.sched=[];P.inside=-1;STQ.length=0;
   LF.weather='gunes';CLOCK=610;tutBanner();if($$('mg').style.display==='flex')mgClose();
   $$('dlg').style.display='none';bikeSim();
   const {x,y}=G45.onu(BST.findIndex(s=>/Kütüphane/.test(s.nm)));
   P.x=cam.x=x+3;P.y=cam.y=y+3;draw();
   // Deneme hattı: bir çevrim, durakta bekleyiş ve tekrar hareket.
   const r={pos:()=>[-100,-100,Math.PI/2],closed:true,LEN:200,ST:[]};
   const b={r,kind:'ring',s:199.9,v:10,wait:0,last:-1,on:true};
   updBus(b,.04);
   check(b.s<1&&eq(b.aci51,(b.s+.1)*TS/(7*VS)),'hat başına geçiş');
   const stop=b.aci51;b.wait=.1;updBus(b,.05);updBus(b,.05);check(stop===b.aci51,'durak');
   updBus(b,.05);check(b.aci51>stop,'kalkış');
   // Hareket yönü değiştiğinde sağ ve sol yandaki parlak jant izi zıt yönlerde ilerler.
   const old=ctx,c=cv(350,300);ctx=c.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=false;
   function shot(fn,w,h){
    ctx.clearRect(0,0,w,h);fn();return ctx.getImageData(0,0,w,h).data
   }
   const diff=(a,b)=>a.some((n,i)=>b[i]!==n);
   let bus=0,bike=0;
   try{
    for(const B of Object.values(BUS16))for(let d=0;d<32;d++)for(const u of [.75,1.4,2.35]){
     const render=a=>shot(()=>Teker51.otobus({aci51:a},B,d,B.ax*u,B.ay*u,u,0),Math.round(B.w*u),Math.round(B.h*u));
     const first=render(0);
     check(!diff(first,render(0)),'ring sabitken değişti');
     const moved=[1,2,3].some(a=>diff(first,render(a)));
     if(d%16===8)check(!moved,'kaporta önünde jant');
     else if(u>1)check(moved,'hareketsiz jant '+d+' '+u);
     bus++
    }
    for(const d of [0,16]){
     const B=BUS16.ring_normal_mavi;
     const img=shot(()=>Teker51.otobus({aci51:.785},B,d,59,71,1,0),118,104);
     const x=d?31:33,at=(dx,dy)=>img[((73+dy)*118+x+dx)*4];
     check(d?at(-2,2)>at(1,2):at(1,2)>at(-2,2),'yan görünüş yönü '+d)
    }
    for(let d=0;d<8;d++)for(const col of ['mavi','yesil','siyah','kirmizi'])for(let f=0;f<4;f++){
     const render=a=>shot(()=>G45ciz(HERO._8,false,col,d,f,24,60,2,a),48,64);
     const first=render(0);check(!diff(first,render(0)),'duran bisiklet');
     check([.5,1,2,3].some(a=>diff(first,render(a))),'sabit jant '+[d,f,col]);bike++
    }
    const scooter=a=>shot(()=>G45ciz(HERO._8,true,'siyah',2,0,24,60,2,a),48,64);
    check(!diff(scooter(0),scooter(2)),'scooter değişti');
    // Gerçek hareket ve çarpışmadan sonraki mesafe. Aynı yolu farklı adım sayılarıyla al.
    LF.bike=true;LF.arac='bike';LF.bikeCol='mavi';P.d8=2;
    let ok=false;
    for(let i=-5;i<=5&&!ok;i++)for(let j=-5;j<=5&&!ok;j++){
     P.x=x+i;P.y=y+j;ok=free(P.x,P.y)&&free(P.x+.2,P.y)&&free(P.x+.4,P.y)
    }
    check(ok,'sürüş alanı');const start=P.x;
    const hero=()=>shot(()=>heroDraw(0,1,24,60,2),48,64);BKP.aci51=BKP.f=0;
    const idle=hero();walk128(.4,0);const a=BKP.aci51,after=hero();
    check(eq(a,(P.x-start)*TS/5.5)&&a>0&&diff(idle,after),'oyuncu bisikleti');
    check(!diff(after,hero()),'beklerken hareket');P.x=start;BKP.aci51=BKP.f=0;
    for(let i=0;i<8;i++)walk128(.05,0);
    check(eq(a,BKP.aci51)&&!diff(after,hero()),'kare hızına bağlı dönüş');
    const G={ev:'sur',R:[[x+20,y]],k:0,s0:HERO,t:0,sc:false,col:'mavi',fr:0,blk:3};
    const n={x:x+10,y,d8:2,g45:G,s:null};n.s={_g45:n};
    const npc=()=>shot(()=>drawPerson(n.s,0,1,24,60,2),48,64);
    const prev=npc();updNPC(n,.05);check(eq(G.aci51,.21*TS/5.5)&&diff(prev,npc()),'NPC sürüşü');
    G.blk=0;P.x=n.x+.7;P.y=n.y;const frame=npc();updNPC(n,.05);
    check(G.blk>0&&!diff(frame,npc()),'engelde NPC tekeri');
   }finally{ctx=old}
   // Yolculukta otobüs ekranda sabit kalsa da yol kaymaya devam eder.
   const raf=window.requestAnimationFrame,scene=cv(320,150);document.body.append(scene);
   let frame;window.requestAnimationFrame=fn=>{frame=fn;return 1};$$('mg').style.display='flex';
   try{
    for(const kind of ['Ring','Aktarma']){
     ringSahne(scene,false,kind,()=>{});const t=performance.now();
     const capture=dt=>{frame(t+dt);return scene.getContext('2d').getImageData(131,scene.height-17,6,6).data};
     const first=capture(1800);check(diff(first,capture(1840)),kind+' yolculuk')
    }
   }finally{scene.remove();window.requestAnimationFrame=raf;$$('mg').style.display='none'}
   return {bus,bike,v:SURUM.v}
  });
  assert.deepEqual(errors,[]);console.log('G51 OK',engine,result)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
