// G14 · İki gerçek oyuncu, bir oda: node araclar/g14_test.cjs [chromium|webkit]
// Eşleşme sunucusu bu bilgisayarda çalışır (npm install --no-save peer playwright); dışarı bağlantı açılmaz.
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{PeerServer}=require(process.env.PEER_MODULE||'peer');
const engine=process.argv[2]||'chromium',url=process.env.OYUN_URL||pathToFileURL(path.resolve(__dirname,'../oyna/index.html')).href,PORT=9114;
const bekle=ms=>new Promise(r=>setTimeout(r,ms));

async function oyuncu(ctx,ad,cins,errors){
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(ad+': '+e.message));p.setDefaultTimeout(60000);
 await p.route('https://**/*',r=>r.abort());
 await p.addInitScript(()=>{window.NO_LOCK=true;window.VOICE_OFF=true});
 await p.goto(url);await p.waitForFunction(()=>document.getElementById('title').style.display==='flex');
 // tanışma sunucusu olarak bu bilgisayardaki kullanılır
 await p.evaluate(port=>{g14Peer=id=>{const o={config:{iceServers:[]},host:'127.0.0.1',port,path:'/',secure:false,debug:0};return id?new Peer(id,o):new Peer(o)}},PORT);
 await p.evaluate(([ad,c])=>{localStorage.clear();startWorld({name:ad,cins:c,look:{skin:1,hairs:0,hairc:2,top:c==='k'?4:1,pants:0,shoe:0,acc:0,bag:1,goz:3,giy:5},w:{seas:1,clock:1,npc:0,traf:0,spawn:0},dir:0},null)},[ad,cins]);
 await p.waitForFunction(()=>PRL.on);
 await p.evaluate(()=>{prlEnd();RIDE=null;INTRO=null;LF.introDone=1;LF.lodge={type:'home'};LF.tutDone=true;LF.tut=-1;tutBanner();
  setInterval(()=>{STQ.length=0;LF.event=null;CLOCK=12*60;['dlg','mg','quiz','daysum','fin','pause'].forEach(i=>{const e=$$(i);if(e)e.style.display='none'})},60)});
 return p}
const git=(p,x,y,bi)=>p.evaluate(([x,y,bi])=>{RIDE=null;WP=null;P.inside=bi;P.x=x;P.y=y;cam.x=x;cam.y=y},[x,y,bi]);
// karşı tarafın ekranında arkadaşın gerçekten çizildiği: arkadaş varken ve yokken aynı karenin farkı
async function cizili(p){return p.evaluate(async()=>{
 const m=[...ODA.uye.values()].find(m=>m.id!==ODA.benId),n=m.npc,cv=$$('c')||document.querySelector('canvas'),g=cv.getContext('2d');
 const s=Z*TS,X=Math.round((n.x-cam.x)*s+VW/2),Y=Math.round((n.y-cam.y)*s+VH/2),W=Math.round(s*2),H=Math.round(s*3);
 const al=()=>g.getImageData(Math.max(0,X-W/2),Math.max(0,Y-H),W,H+4).data,kare=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(al()))));
 const fark=(a,b)=>{let k=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)k++;return k};
 const a0=await kare(),a=await kare(),yaz=drawPerson;drawPerson=function(s){if(s!==n.s)return yaz.apply(this,arguments)};
 const b=await kare();drawPerson=yaz;return Math.max(0,fark(a,b)-fark(a0,a))})}

(async()=>{
 const sunucu=PeerServer({port:PORT,host:'127.0.0.1',path:'/'}),browser=await pw[engine].launch(),errors=[];
 try{
  const ctx=await browser.newContext({viewport:{width:844,height:390},isMobile:engine!=='firefox',hasTouch:true,locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'});
  const a=await oyuncu(ctx,'Ayşe','k',errors),b=await oyuncu(await browser.newContext({viewport:{width:844,height:390},hasTouch:true,locale:'tr-TR',timezoneId:'Europe/Istanbul',serviceWorkers:'block'}),'Burak','e',errors);
  await a.evaluate(()=>g14Kur());await a.waitForFunction(()=>ODA&&ODA.hazir);const kod=await a.evaluate(()=>ODA.kod);
  await b.evaluate(k=>g14Katil(k),kod);await b.waitForFunction(()=>ODA&&ODA.hazir&&ODA.uye.size===2);await a.waitForFunction(()=>ODA.uye.size===2);
  console.log('Oda kuruldu, iki oyuncu bağlandı: '+kod);
  const ark=p=>p.evaluate(()=>{const m=[...ODA.uye.values()].find(m=>m.id!==ODA.benId);return{ad:m.ad,gor:m.npc.gor,x:m.npc.x,y:m.npc.y,say:m.npc.say,in:m.st&&m.st.in}});
  // dışarıda yan yana
  const dis=await a.evaluate(()=>{const q=places126[1];return[q.x,q.y]});
  await git(a,dis[0],dis[1],-1);await git(b,dis[0]+2,dis[1]+.6,-1);await bekle(1500);
  let d=await ark(a);assert(d.gor&&d.ad==='Burak'&&Math.hypot(d.x-dis[0]-2,d.y-dis[1]-.6)<.3,'dışarıda görünmüyor '+JSON.stringify(d));
  console.log('Dışarıda: arkadaş yanında, çizilen nokta '+await cizili(a));assert(await cizili(a)>60,'dışarıda çizilmiyor');
  // Burak yemekhaneye girer: Ayşe dışarıdayken görünmemeli
  const ic=[await a.evaluate(()=>YEMB),579.2,565]; // yuvarlak masaların arası
  await git(b,ic[1]+1.8,ic[2],ic[0]);await a.waitForFunction(()=>![...ODA.uye.values()].find(m=>m.id!==ODA.benId).npc.gor);
  // Ayşe de girer: aynı binada, iç mekânda görünür
  await git(a,ic[1],ic[2],ic[0]);assert(await a.evaluate(()=>P.inside===YEMB)&&await b.evaluate(()=>P.inside===YEMB),'yemekhaneye girilemedi');await a.waitForFunction(()=>[...ODA.uye.values()].find(m=>m.id!==ODA.benId).npc.gor,null,{timeout:6000});await bekle(700);
  const n1=await cizili(a),n2=await cizili(b);console.log('Yemekhanede: Ayşe Burak’ı '+n1+', Burak Ayşe’yi '+n2+' noktada çiziyor');assert(n1>60&&n2>60,'aynı binada çizilmiyor');
  // içeride yürüme karşıya yansır
  const once=await ark(a);await b.evaluate(()=>new Promise(r=>{let i=0;const t=setInterval(()=>{P.x+=.12;P.f=(i>>2)%4;P.d=1;if(++i>16){clearInterval(t);P.f=0;r()}},50)}));await bekle(900);
  const sonra=await ark(a);assert(sonra.x-once.x>1.5,'içerideki yürüyüş yansımıyor '+once.x+' → '+sonra.x);console.log('İçeride yürüyüş yansıyor: '+(sonra.x-once.x).toFixed(1)+' kare');
  // hazır mesajların hepsi karşıda dolu görünür
  for(let e=0;e<8;e++){await b.evaluate(e=>g14Emogonder(e),e);const s=await a.waitForFunction(e=>{const m=[...ODA.uye.values()].find(m=>m.id!==ODA.benId),t=noEmo(m.npc.say||'').trim(),k=noEmo(G14_EMO[e]).trim();return k.length>1&&t===k&&t},e,{timeout:5000});if(e>5)console.log('Mesaj '+e+': "'+await s.jsonValue()+'"')}
  assert(await a.evaluate(()=>[...document.querySelectorAll('#g14akis .g14m')].every(e=>noEmo(e.textContent.split(':')[1]).trim().length>1)),'sohbet satırı boş');
  // Burak çıkar: Ayşe içeride onu görmez, dışarıdaki yeri içeriye çizilmez
  await git(b,dis[0],dis[1],-1);await a.waitForFunction(()=>![...ODA.uye.values()].find(m=>m.id!==ODA.benId).npc.gor);
  await b.evaluate(()=>g14Cik());await a.waitForFunction(()=>ODA.uye.size===1);console.log('Binadan ve odadan çıkış doğru');
  assert.deepEqual(errors,[]);console.log('G14 OK '+engine)
 }finally{await browser.close();sunucu.close?.();process.exitCode??=0;setTimeout(()=>process.exit(),300)}
})().catch(e=>{console.error(e);process.exit(1)});
