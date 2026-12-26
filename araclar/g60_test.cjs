// G60 · Ring trafiği kilitleniyor mu? Depo kökünde: node araclar/g60_test.cjs [/oyna/ | /ayazaga/] [dakika=60] [deneme=3]
// Oyunun kendi döngüsünü (loop) çizim yapmadan hızlı çalıştırır; 60 oyun dakikası yaklaşık 1 dakika sürer.
// Kalabalık ve trafik ayarı: KISI=0|1|2 TRAFIK=0|1|2 (karakter oluşturma ekranındaki Sakin/Normal/Kalabalık ve Az/Normal/Yoğun)
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),assert=require('node:assert/strict'),path=require('node:path');
const yol=process.argv[2]||'/oyna/',dakika=+process.argv[3]||60,deneme=+process.argv[4]||3,SINIR=20;
(async()=>{
 const browser=await pw.chromium.launch(),kotu=[];
 try{
  for(let t=1;t<=deneme;t++){
   const p=await browser.newPage({viewport:{width:844,height:390},serviceWorkers:'block'}),hata=[];
   p.on('pageerror',e=>hata.push(e.message));
   await p.addInitScript(()=>{window.NO_LOCK=window.VOICE_OFF=window.NO_INTRO=true});
   await p.route('**/*',r=>{const u=new URL(r.request().url()),f={[yol]:'index.html',[yol+'surum.json']:'surum.json'}[u.pathname];
    return f&&u.hostname==='127.0.0.1'?r.fulfill({path:path.join(__dirname,'..',yol,f)}):r.abort()});
   await p.goto('http://127.0.0.1:8321'+yol);await p.waitForFunction('document.getElementById("title").style.display=="flex"',null,{timeout:90000});
   await p.evaluate(([a,b])=>{CS.name='Deniz';CS.bolum=1;CS.w.npc=a;CS.w.traf=b;startWorld(CS,null)},[+(process.env.KISI||1),+(process.env.TRAFIK||1)]);
   await p.waitForFunction('!TITLE_ON',null,{timeout:90000});await p.waitForTimeout(1000);
   const r=await p.evaluate(([dakika,tohum])=>{
    window.requestAnimationFrame=()=>0;draw=()=>{};let sd=tohum*7919+17;Math.random=()=>{sd=sd*16807%2147483647;return sd/2147483647};
    const dt=.05,N=dakika*60/dt,D1=VEH.map(()=>0),en={sn:0};let saat=540,t=0,adim=0;
    // oyuncu 45 saniyede bir başka bir durağa ya da bina kapısına geçer; şeride konmaz, çünkü araç yolda duran oyuncuyu bilerek bekler
    const seritte=(x,y)=>[RING,...IETT,GNG].some(r=>{for(let u=0;u<r.LEN;u++){const q=r.pos(u);if(Math.hypot(q[0]-x,q[1]-y)<3)return true}return false});
    const duraklar=[RING,...IETT,GNG].flatMap(r=>r.ST).filter(s=>s.x>0&&s.x<GW),sec=n=>Math.floor(Math.random()*n);
    const git=()=>{for(let k=0;k<20;k++){const s=duraklar[sec(duraklar.length)],q=bDoor(sec(D.bld.length)),
     f=Math.random()<.5?freeNear(s.x+Math.random()*4-2,s.y+Math.random()*3,0):q&&freeNear(q.x,q.y+1.5,0);
     if(f&&!seritte(f.x,f.y)){P.x=cam.x=f.x;P.y=cam.y=f.y;P.inside=-1;return}}};
    git();
    for(let i=0;i<N;i++){
     saat=saat>1080?540:saat+dt*.15;CLOCK=saat;LF.energy=80;STQ.length=0;mapOn=false;RIDE=null;
     if(PAUSED())['pause','phone','dlg','quiz','daysum','mg','fin'].forEach(k=>{$$(k).style.display='none'});
     const T0=TIME;loop(last+dt*1000);if(TIME===T0)continue;adim++;
     if((t+=dt)>45){t=0;git()}
     VEH.forEach((b,k)=>{D1[k]=b.on&&b.v<.05&&!(b.wait>0)?D1[k]+dt:0;
      if(D1[k]>en.sn){const q=b.r.pos(b.s);Object.assign(en,{sn:D1[k],arac:k+' '+b.kind,yer:Math.round(q[0])+','+Math.round(q[1]),dakika:Math.round(i*dt/60)})}})
    }
    return {...en,oran:adim/N}
   },[dakika,t]);
   console.log(`${t}. deneme: en uzun bekleme ${r.sn.toFixed(1)} sn (araç ${r.arac}, ${r.yer}, ${r.dakika}. dakika)`);
   assert.deepEqual(hata,[]);assert(r.oran>.9,'döngü duraklatılmış kaldı');if(r.sn>SINIR)kotu.push(t);
   await p.close()
  }
 }finally{await browser.close()}
 assert.deepEqual(kotu,[],SINIR+' saniyeden uzun bekleyen araç var (deneme '+kotu+')');
 console.log('G60: ring trafiği akıyor')
})().catch(e=>{console.error(e);process.exit(1)});
