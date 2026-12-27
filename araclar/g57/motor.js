// ===== G57 BAŞLANGIÇ: Arkadaşlarla yüz yüze sohbet · sahibi: Claude =====
// Kaynak: araclar/g57/ (motor.js ve senaryo/*.txt). Değişiklikten sonra: python3 araclar/g57/yaz.py. Bu bloğu elle değiştirmeyin.
// Kayıt: LF.friends[i].hik57={b:sıradaki bölüm, s:{seçim izi:1}, f:[bölümde söylenen ilk söz], e:eski kayıt}, LF.soh57=[görülen günlük sohbetler]
const G57=(()=>{
 const METIN=`/*SENARYO*/`;
 // --- senaryo okuma (yazım kuralları: araclar/g57/OKU.md)
 const IFADE={m:'mutlu',u:'uzgun',s:'saskin',k:'kizgin',d:'dusunceli'};
 function satir(t){
  const a={};let m=t.match(/^\[([^\]]+)\]\s*/);
  if(m){a.c=m[1].split('+');t=t.slice(m[0].length)}
  if(t[0]==='*'){a.n=1;t=t.slice(1).trim()}
  else if(m=t.match(/^([muskd])\|\s*/)){a.e=IFADE[m[1]];t=t.slice(m[0].length)}
  a.t=t;return a
 }
 const hik=[],gun=[],ortak=[],kisa={};
 {
  let kim=null,yer=null,son=null;
  for(const l of METIN.split('\n')){
   if(!l.trim())continue;
   if(l[0]==='@'){kim=l.slice(1).split(' ')[0];if(kim==='*')yer=ortak;else if(kim==='kisa')yer=null;else{yer=hik[+kim]=[];gun[+kim]=[]}continue}
   if(l.startsWith('## ')){yer=gun[+kim];continue}
   if(l.startsWith('# ')){
    if(kim==='kisa'){yer=kisa[l.slice(2).trim()]=[];continue}
    const b=satir(l.slice(2));yer.push(son={ad:b.t,c:b.c,k:[]});continue
   }
   if(kim==='kisa'){yer.push(satir(l));continue}
   const m=l.match(/^- (.+?) >(\w+)(\+?) :: (.+)$/);
   if(m){
    let g=son.k[son.k.length-1];if(!g?.sec)son.k.push(g={sec:[]});
    g.sec.push({t:m[1],f:m[2],p:!!m[3],r:m[4].split(' || ').map(satir)})
   }else son.k.push(satir(l))
  }
 }
 // sonraki bölümlerde hatırlanan seçimler; Ajanda kartında bunlar gösterilir
 const onemli=hik.map(l=>new Set(l.flatMap(b=>b.k.flatMap(k=>(k.c||[]).map(c=>c.replace('!',''))))));
 // --- kayıt
 function kayit(i){const f=friend126(i);return f.hik57??={b:0,s:{},f:[],e:f.chapter>0?1:0}}
 const DURUM={
  eski:i=>kayit(i).e,gorev:i=>!!peers126[i].done(),
  yagmur:()=>LF.weather==='yagmur',kar:()=>LF.weather==='kar',
  sabah:()=>CLOCK<660,ogle:()=>CLOCK>=690&&CLOCK<840,aksam:()=>CLOCK>=1050,
  haftasonu:()=>weekday()>=5,senlik:()=>LF.event?.id==='senlik',
  hz:()=>!GAMECFG.bolum,bolum:()=>!!GAMECFG.bolum&&sinif()<4,
  sinif1:()=>sinif()===0,sinif2:()=>sinif()===1,sinif3:()=>sinif()===2,sinif4:()=>sinif()===3,mezun:()=>sinif()===4,
  sinav:()=>!LF.termDone&&LF.termStart!=null&&[MID_DAY-1,MID_DAY,TERM_LEN-2,TERM_LEN-1,TERM_LEN].includes(termDay()),bitti:()=>!!LF.termDone,
  ac:()=>LF.hunger<30,yorgun:()=>LF.energy<25,stres:()=>LF.stress>=70,parasiz:()=>LF.money<60,
  bisiklet:()=>!!LF.bike,kulaklik:()=>!!LF.kulaklik,foto:()=>LF.today.photo.length>0,kedi:()=>LF.today.cats>0,ring:()=>LF.today.rides>0,
  gurbet:()=>!!LF.memleket&&LF.memleket!=='İstanbul',
  kis:()=>mevsim()==='kis',ilkbahar:()=>mevsim()==='ilkbahar',yaz:()=>mevsim()==='yaz',sonbahar:()=>mevsim()==='sonbahar',
  yakin:i=>friend126(i).points>=45,sirdas:i=>friend126(i).points>=80,sevgili:i=>G36.adim(i)>=2
 };
 const sinif=()=>GAMECFG.bolum?(LF.lisans8?.passed?.length||0)>>1:-1,mevsim=()=>seasOf(calDate());
 function tutar(c,i,iz){
  return !c||c.every(x=>{const ters=x[0]==='!';if(ters)x=x.slice(1);const v=x[0]==='~'?!!DURUM[x.slice(1)](i):!!(iz&&iz[x]);return v!==ters})
 }
 const doldur=t=>t.replaceAll('{ad}',GAMECFG.name).replaceAll('{memleket}',LF.memleket||'Memleketin');
 // Günlük sohbet: önce hiç görülmemiş olan, hepsi görüldüyse en uzun zamandır görülmeyen açılır.
 function gunluk(i){
  const g=LF.soh57??=[],id=(b,o)=>(o?'':i+'·')+b.ad;
  const hep=[...gun[i].map(b=>[b,id(b)]),...ortak.map(b=>[b,id(b,1)])].filter(([b])=>tutar(b.c,i));
  const yeni=hep.filter(([,k])=>!g.includes(k));
  let h;
  if(yeni.length){
   const own=yeni.filter(([b])=>gun[i].includes(b)),an=yeni.filter(([b])=>b.c),r=Math.random();
   const l=an.length&&r<.5?an:own.length&&r<.8?own:yeni;h=l[Math.floor(Math.random()*l.length)]
  }else h=hep.sort((a,b)=>g.indexOf(a[1])-g.indexOf(b[1]))[0];
  const n=g.indexOf(h[1]);if(n>=0)g.splice(n,1);g.push(h[1]);return h[0]
 }
 const sonKisa=[];
 function kisaSoz(tur,i){
  let l=kisa[tur].filter(x=>tutar(x.c,i)&&!sonKisa.includes(x));if(!l.length)l=kisa[tur];
  const s=l[Math.floor(Math.random()*l.length)];sonKisa.push(s);if(sonKisa.length>16)sonKisa.shift();return s
 }
 // --- ekran
 const kutu=document.createElement('div');kutu.id='yy57';kutu.setAttribute('role','dialog');
 kutu.innerHTML='<div class="res"></div><div class="ust"><b></b><span></span></div><button class="kap" aria-label="Kapat">×</button>'+
  '<div class="pan"><div class="por"><canvas width="64" height="64" aria-hidden="true"></canvas><b></b></div><div class="soz"><p aria-live="polite"></p><div class="sec"></div></div></div>';
 document.body.append(kutu);
 const $=q=>kutu.querySelector(q),yazi=$('p'),secim=$('.sec'),por=$('canvas'),pan=$('.pan'),res=$('.res');
 const css=document.createElement('style');
 css.textContent=`
 #yy57{position:fixed;inset:0;z-index:33;display:none;font-family:KSoz,KDig,Pixelify Sans,monospace;color:var(--ink);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
 #yy57.on{display:block}
 body.yy57 #hud,body.yy57 #joy,body.yy57 #mini,body.yy57 #kquick,body.yy57 #g14hud,body.yy57 #acts,body.yy57 .g52b{visibility:hidden!important}body.yy57 #toast{z-index:40;top:12px}
 #yy57 .pan{position:absolute;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translate(-50%,120%);transition:transform .22s ease-out;box-sizing:border-box;width:min(calc(100vw - 24px - env(safe-area-inset-left) - env(safe-area-inset-right)),760px);display:flex;gap:14px;background:var(--paper);border:5px solid var(--woodd);box-shadow:inset 0 0 0 3px var(--paper2),0 0 0 2px #e0a458,0 8px 0 2px rgba(0,0,0,.28);padding:12px 14px}
 #yy57.ac .pan{transform:translate(-50%,0)}
 #yy57 .por{flex:none;width:132px;text-align:center}
 #yy57 .por canvas{display:block;box-sizing:border-box;width:132px;height:132px;image-rendering:pixelated;background:linear-gradient(#8fcdf2,#d8effa 62%,#fbe6b4);border:2px solid var(--woodd);outline:2px solid #e0a458}
 #yy57 .por b{display:inline-block;position:relative;margin-top:-11px;background:var(--wood);color:#fff4d6;border:3px solid var(--woodd);padding:1px 12px;font-size:16px;text-shadow:0 2px 0 var(--woodd)}
 #yy57 .soz{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-height:148px}
 #yy57 p{margin:2px 0 0;font-weight:700;font-size:18px;line-height:1.4;min-height:2.8em}
 #yy57 p.anl{color:#8a5a34}
 #yy57 p.bitti::after{content:"";display:inline-block;width:10px;height:10px;margin-left:8px;clip-path:polygon(0 20%,100% 20%,50% 90%);background:#b0442f;animation:yy57i .8s steps(2) infinite}
 @keyframes yy57i{50%{transform:translateY(3px)}}
 #yy57 .sec{display:flex;flex-wrap:wrap;gap:7px}
 #yy57 .sec button{flex:1 1 46%;font:inherit;font-weight:700;font-size:16px;line-height:1.2;text-align:left;color:#43261a;background:#ffd87d;border:2px solid #643f26;box-shadow:inset 0 2px #ffefb8,inset 0 -3px #d4933e,0 2px #59301e;padding:7px 11px;min-height:40px;cursor:pointer;touch-action:manipulation;animation:yy57s .16s backwards}
 #yy57 .sec button:nth-child(2){animation-delay:.05s}#yy57 .sec button:nth-child(3){animation-delay:.1s}#yy57 .sec button:nth-child(4){animation-delay:.15s}
 #yy57 .sec button.kal{background:#ffc2ad;box-shadow:inset 0 2px #ffe4d8,inset 0 -3px #d4705c,0 2px #59301e}
 #yy57 .sec button.git{background:#ead6ad;box-shadow:inset 0 2px #fff3d6,inset 0 -3px #c0a06c,0 2px #59301e}
 #yy57 .sec button:active{transform:translateY(2px)}
 @keyframes yy57s{from{opacity:0;transform:translateY(8px)}}
 #yy57 .ust{position:absolute;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));background:#2b1a12d9;color:#fff1cf;border:2px solid #e0a458;padding:4px 10px;font-size:14px;line-height:1.35;max-width:60vw}
 #yy57 .ust b{color:#ffd35c;font-size:16px}#yy57 .ust span{display:block}#yy57 .ust:empty,#yy57 .ust.yok{display:none}
 #yy57 .kap{position:absolute;right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top));width:42px;height:42px;font:700 24px KSoz,KDig,Pixelify Sans,monospace;line-height:1;color:#fff4d6;background:var(--wood);border:3px solid var(--woodd);box-shadow:0 3px 0 rgba(0,0,0,.3);cursor:pointer}
 #yy57 .res{display:none;position:absolute;inset:0;background:#1a1420;text-align:center}
 #yy57.rsm .res{display:block}
 #yy57 .res img{image-rendering:pixelated;border:4px solid #663848!important;box-shadow:0 0 0 2px #e0a458;margin:0!important}
 @media(max-height:360px),(max-width:560px){
  #yy57 .pan{padding:9px 10px;gap:10px}#yy57 .por,#yy57 .por canvas{width:104px}#yy57 .por canvas{height:104px}#yy57 .por b{font-size:14px;padding:0 8px}
  #yy57 .soz{min-height:118px;gap:6px}#yy57 p{font-size:16px;line-height:1.32}#yy57 .sec button{font-size:14px;min-height:36px;padding:5px 9px}
 }
 @media(max-width:560px){#yy57 .sec button{flex-basis:100%}#yy57 .soz{min-height:210px}}
 `;
 document.head.append(css);
 // Piksel yazı tipinde B, C, Ç, G, Z harfleri birbirine çok benziyor. Bu ekranda o harfler rakamların yazı tipinden gelir.
 for(const t of document.styleSheets)try{for(const r of t.cssRules)if(r.type===5&&/KDig/.test(r.style.getPropertyValue('font-family'))){
  const f=document.createElement('style');f.textContent=r.cssText.replace(/font-family:\s*[^;]+;/,'font-family:KSoz;').replace(/unicode-range:\s*[^;]+;/,'unicode-range:U+30-39,U+42,U+43,U+47,U+5A,U+C7;');document.head.append(f);document.fonts?.load('16px KSoz','BÇ').catch(()=>{});break
 }}catch(e){}
 // Her arkadaşın sesi iki öğrenci sesinden türer, perdesi farklıdır.
 const PERDE=[1.06,.98,1.13,1.05,.97,.92,1,1.09,1.1,.93,.84,1];
 PERDE.forEach((k,i)=>{const b=YTUSES_PROFILLER[VSTU[peers126[i].style?.hs==='Kıvırcık'||/^(Aras|Can|Eren|Kerem|Mert|Baran)$/.test(peers126[i].name)?1:0]];YTUSES_PROFILLER['yy'+i]={...b,f0:b.f0*k,hiz:b.hiz*1.75}});
 // --- kafa üstü işaretleri (8 piksellik küçük çizimler)
 const ISARET={
  kalp:['#e8425a','.##.##.','#######','#######','.#####.','..###..','...#...'],
  mutlu:['#2f8f6b','...##..','...#.#.','...#...','.###...','.###...','.......'],
  saskin:['#e0562f','...##..','...##..','...##..','.......','...##..','.......'],
  dusunceli:['#5b6aa8','.......','.......','.......','##.##.#','##.##.#','.......'],
  uzgun:['#4d86c6','...#...','..###..','.#####.','.#####.','..###..','.......'],
  kizgin:['#d23b3b','#..#..#','.#.#.#.','..#.#..','.#.#.#.','#..#..#','.......']
 };
 function isaretCiz(ad,X,Y,u,t){
  const [renk,...s]=ISARET[ad],b=Math.min(1,t/.12),z=u*(t<.12?.5+.5*b:1),y0=Y-(t<.2?3*u*Math.sin(t/.2*Math.PI):0),x=Math.round(X-6*z),y=Math.round(y0-12*z);
  const k=(a,c,w,h,f)=>{ctx.fillStyle=f;ctx.fillRect(Math.round(x+a*z),Math.round(y+c*z),Math.ceil(w*z),Math.ceil(h*z))};
  k(1,0,11,1,'#3b2418');k(0,1,13,9,'#3b2418');k(1,10,11,1,'#3b2418');k(5,11,3,1,'#3b2418');k(1,1,11,9,'#fffaf0');k(6,10,1,1,'#fffaf0');
  s.forEach((r,j)=>[...r].forEach((c,n)=>{if(c==='#')k(3+n,2+j+(ad==='saskin'||ad==='kalp'?.5:0),1,1,renk)}))
 }
 // oyuncunun söylediği söz, kendi başının üstünde
 function balonCiz(t,X,Y,yon){
  const f=Math.round(14*DPR);ctx.save();ctx.font='bold '+f+'px KSoz,KDig,Pixelify Sans,monospace';ctx.textAlign='center';ctx.textBaseline='alphabetic';
  const max=VW*.36,l=[''];
  for(const k of t.split(' ')){const a=l[l.length-1],b=a?a+' '+k:k;if(ctx.measureText(b).width>max&&a)l.push(k);else l[l.length-1]=b}
  const w=Math.max(...l.map(a=>ctx.measureText(a).width))+18*DPR,sat=Math.round(f*1.25),h=l.length*sat+10*DPR,p=2*DPR;
  const uc=Math.round(X);X=Math.round(Math.max(w/2+6*DPR,Math.min(VW-w/2-6*DPR,X+yon*Math.max(0,w/2-20*DPR))));Y=Math.round(Y); // balon oyuncunun tarafına açılır
  const r=(a,b,c,d,k)=>{ctx.fillStyle=k;ctx.fillRect(Math.round(a),Math.round(b),Math.round(c),Math.round(d))};
  r(X-w/2,Y-h-p,w,h+2*p,'#3b2418');r(X-w/2-p,Y-h,w+2*p,h,'#3b2418');r(X-w/2,Y-h,w,h,'#fffaf0');
  r(uc-4*DPR,Y+p,8*DPR,2*DPR,'#3b2418');r(uc-2*DPR,Y+p+2*DPR,4*DPR,2*DPR,'#3b2418');r(uc-2*DPR,Y,4*DPR,p+2*DPR,'#fffaf0');
  ctx.fillStyle='#3b2418';l.forEach((a,j)=>ctx.fillText(a,X,Y-h+5*DPR+sat*(j+.78)));ctx.restore()
 }
 // --- sahne
 let Y=null;
 const eskiPause=PAUSED;PAUSED=function(){return !!Y||eskiPause()};
 const eskiModal=anyModal;anyModal=function(){return !!Y||eskiModal()};
 function ac(i,o={}){
  if(Y)bitir();
  tapStop();JS.on=false;for(const k in K)K[k]=false;P.run=false;P.f=0;
  const kisi=o.kisi,a=kisi?kisi.a:actors126[i],yan=o.resim?null:kisi?{px:P.x,py:P.y,x:a.x,y:a.y,yon:1}:yer(a); // kisi: arkadaş olmayan biri (G30)
  Y={i,a,bak:bak53(a.s),s:kisi?{}:{...kayit(i).s},k:[],z0:zm,yan,t:0,son:null,isaret:null,balon:null,arti:0,fav:null,ifade:'normal',yaz:null,ses:null,secler:null,m:agiz53(),konus:0,kirp:2.4,kapan:0};
  a.sohbet=yan?1:0;a.f=0;
  const isim=kisi?kisi.ad:peers126[i].name;$('.por b').textContent=isim;kutu.setAttribute('aria-label',isim+' ile sohbet');
  baslik(o.ust,o.alt);res.innerHTML=o.resim||'';kutu.classList.toggle('rsm',!!o.resim);
  yazi.textContent='';secim.innerHTML='';por.son53=null;
  kutu.classList.add('on');document.body.classList.add('yy57');refreshQuick();
  void kutu.offsetWidth;kutu.classList.add('ac');
  Y.once=performance.now();requestAnimationFrame(dongu)
 }
 function baslik(ust,alt){$('.ust').classList.toggle('yok',!ust);$('.ust b').textContent=ust||'';$('.ust span').textContent=alt||''}
 // İkisi yan yana, önleri açık bir yere geçer ve birbirine döner. Bulundukları yer uygunsa kimse fazla yürümez.
 function ortulu(x,y){
  const l=x*TS-6,r=x*TS+6,u=y*TS-28,d=y*TS-6;
  for(let gy=(y-1)>>5;gy<=(y+7)>>5;gy++)for(let gx=(x-9)>>5;gx<=(x+9)>>5;gx++)for(const o of OB[gx+','+gy]||[]){
   if(o.y<=y||o.y-y>8||Math.abs(o.x-x)>9||o.k==='talk')continue;
   if(o.tn){if(Math.abs(o.x-x)<2.4&&o.y-y<6)return true;continue}
   const q=PK[sprName(o)];if(!q||!q.w)continue;const k=o.sc||1;
   if(o.x*TS+q.w*k/2>l&&o.x*TS-q.w*k/2<r&&o.y*TS-q.h*k<d&&o.y*TS>u)return true
  }
  return false
 }
 const acikYol=(x0,y0,x,y)=>{const n=Math.ceil(Math.hypot(x-x0,y-y0)/.4);for(let j=1;j<=n;j++)if(!free(x0+(x-x0)*j/n,y0+(y-y0)*j/n))return false;return true};
 const tur=(x,y)=>T[Math.floor(x)+Math.floor(y)*GW];
 function yer(a){
  const kisi=[...actors126.filter(q=>q!==a&&!G36.away(q.peer)),...NPC].filter(q=>Math.hypot(q.x-P.x,q.y-P.y)<9),ara=1.7;let en=null;
  for(let r=0;r<=5.6;r+=.8)for(let k=0;k<(r?12:1);k++){
   const x=P.x+Math.cos(k*Math.PI/6)*r,y=P.y+Math.sin(k*Math.PI/6)*r;
   if(r&&!acikYol(P.x,P.y,x,y))continue;
   for(const yon of [1,-1]){
    const ax=x+yon*ara;if(!acikYol(x,y,ax,y)||BI[Math.floor(ax)+Math.floor(y)*GW]>=0)continue;
    let c=r+Math.hypot(ax-a.x,y-a.y)*.3+(acikYol(a.x,a.y,ax,y)?0:2);
    if(en&&c>=en.c)continue;
    for(const q of [x,ax]){if(ortulu(q,y))c+=7;for(let j=0;j<5;j++)if(tur(q,y+j)===10){c+=j<1?5:3;break}}
    for(const q of kisi)if(Math.abs(q.y-y)<2.6&&Math.min(Math.abs(q.x-x),Math.abs(q.x-ax),Math.abs(q.x-(x+ax)/2))<1.3)c+=2.5;
    if(!en||c<en.c)en={c,px:x,py:y,x:ax,y,yon}
   }
  }
  return en||{px:P.x,py:P.y,x:a.x,y:a.y,yon:1}
 }
 const yuru=(q,x,y,dt)=>{
  const dx=x-q.x,dy=y-q.y,d=Math.hypot(dx,dy);if(d<.04)return false;
  const k=Math.min(1,dt*5/d);q.x+=dx*k;q.y+=dy*k;q.d8=yon8(dx,dy);q.d=D84[q.d8];q.f=Math.floor(TIME*9)%4;return true
 };
 // Yoldan geçenler sohbet edenlerin önüne dikilmez. Yaklaşan yaya geri döner, orada duran yürüyüp uzaklaşır.
 // Bisikletli ile park yerine yürüyen (n.g45) yolunu bırakmaz, kayma (n.k57) ile ikilinin çevresinden dolanır.
 function yolVer(n,dt){
  const q=Y.yan;if(!q||n.oda)return;
  const ux=(q.px+q.x)/2-n.x,uy=q.py-n.y;
  if(Math.abs(ux)<4.5&&Math.abs(uy)<6)n.sayT=0;else if(!n.k57)return;
  if(n.g45){
   const k=n.k57||[0,0],w=d=>{const t=Math.max(0,Math.min(1,(4.6-d)/2.2));return t*t*(3-2*t)},h=[0,0];
   if(Math.hypot(ux,uy)<4)n.g45.blk=3;
   if(Math.abs(n.dy)>=Math.abs(n.dx)){const s=n.g45.yon57??=ux>0?-1:1;if(-ux*s<2.7)h[0]=s*(2.7+ux*s)*w(Math.abs(uy+.6))}
   else if(uy>-2.7&&uy<1.6)h[1]=(uy-1.6)*w(Math.abs(ux));
   n.k57=k.map((a,j)=>Math.abs(h[j]-a)<.01?h[j]:a+(h[j]-a)*Math.min(1,dt*8));
   n.x+=n.k57[0];n.y+=n.k57[1];return
  }
  if(Math.abs(ux)>2.1||uy<-2.7||uy>1.4)return;
  const dx=n.tx-n.x,dy=n.ty-n.y;if(!(n.idle>0||n.wait>0)&&Math.hypot(dx,dy)>.05&&dx*ux+dy*uy<=0)return;
  const u=Math.hypot(ux,uy)||1;n.idle=n.wait=0;n.curbPath=null;n.tx=n.x;n.ty=n.y;n.dx=-ux/u;n.dy=-uy/u;nextCell(n)
 }
 const bak8=(q,o)=>{const dx=o.x-q.x,dy=o.y-q.y;q.f=0;q.d8=Math.abs(dy)<.3?(dx>0?2:6):yon8(dx,dy);q.d=D84[q.d8]};
 function yerles(dt){
  const {a,yan:q}=Y;if(!q)return;
  const y1=yuru(P,q.px,q.py,dt),y2=yuru(a,q.x,q.y,dt);
  if(!y1)bak8(P,a);if(!y2)bak8(a,P)
 }
 function kamera(dt){
  const ust=pan.offsetTop||innerHeight*.5,boy=Math.max(70,Math.min(180,ust*.54)),dik=Y.yan?Math.max(0,P.y-Y.a.y):0,z=Y.kapan?Y.z0:Math.max(Y.z0*(dik>1?.8:1),Math.min(3,boy*DPR/(32*ZB),dik>1?(ust-30)*DPR/((34+16*dik)*ZB):3)); // tezgâh arkasındaki kişi de kadraja girer
  const h=Math.min(1,dt*(Y.kapan?12:7));zoomTo57(zm+(z-zm)*h);
  const s=TS*Z,mx=Y.yan?(P.x+Y.a.x)/2:P.x,ayak=ust-14,cy=Y.kapan?P.y:P.y+(VH/2-ayak*DPR)/s,cx=Y.kapan?P.x:mx;
  cam.x+=(cx-cam.x)*h;cam.y+=(cy-cam.y)*h
 }
 const zoomTo57=z=>{zm=z;Z=ZB*zm};
 function dongu(now){
  const y=Y;if(!y)return;
  const dt=Math.min(.05,Math.max(0,(now-y.once)/1000));y.once=now;y.t+=dt;TIME+=dt;
  if(!res.innerHTML){
   for(const n of NPC){if(n.k57){n.x-=n.k57[0];n.y-=n.k57[1]}updNPC(n,dt);yolVer(n,dt)}VEH.forEach(b=>updBus(b,dt));
   yerles(dt);kamera(dt);draw();weatherDraw(dt);overlayDraw(dt);
   const s=TS*Z,bas=q=>[q.x*s-Math.round(cam.x*s-VW/2),q.y*s-Math.round(cam.y*s-VH/2)-31*Z];
   if(y.isaret&&!y.kapan){y.isaret.t+=dt;if(y.isaret.t>1.5)y.isaret=null;else{const [X,Yy]=bas(y.a);isaretCiz(y.isaret.ad,X,Yy-Z,Z,y.isaret.t)}}
   if(y.balon&&!y.kapan){const [X,Yy]=bas(P);balonCiz(y.balon,X,Yy-4*DPR,P.x>=y.a.x?1:-1)}
  }else resimYeri();
  yaziTik(dt);
  y.kirp-=dt;if(y.kirp<-.13)y.kirp=1.8+Math.random()*2.6;
  // ağız: ses varsa ses bitene, yoksa yazı bitene kadar konuşur
  if(y.konus&&!y.ses&&!y.yaz&&!y.bekle){y.konus=0;y.m.sus()}
  porYaz53(por,y.bak,y.ifade,y.m.tik(dt,y.bekle?0:y.ses?.seviye?.()),y.kirp<0&&y.ifade!=='saskin');
  if(y.kapan&&now-y.kapan>240)return bitir();
  requestAnimationFrame(dongu)
 }
 // Gece sohbetinde ışık ikisini de aydınlatır.
 const gece=nightOverlay;
 nightOverlay=function(l,s){
  if(Y?.yan){const k=TS*s;l=[...l,{x:(P.x+Y.a.x)/2*k-Math.round(cam.x*k-VW/2),y:(P.y+Y.a.y)/2*k-Math.round(cam.y*k-VH/2)-14*s,r:4.6,a:.95}]}
  return gece(l,s)
 };
 function resimYeri(){
  const im=res.querySelector('img');if(!im)return;
  const ust=(pan.offsetTop||innerHeight*.5)-14,w=Math.min(innerWidth-24,ust*288/98,864);
  im.style.width=Math.round(w)+'px';im.style.display='inline-block';res.style.paddingTop=Math.max(6,(ust-w*98/288)/2)+'px'
 }
 // --- gerçek sesler: oyna/ses/<iz>.mp3. İz, kişi numarası ile sözden hesaplanır. Kaydı olmayan söz mırıldanarak söylenir.
 const SESLER=new Set('/*SESLER*/'.split(' ')),kayitlar=new Map();
 const sesIzi=(i,t)=>{let h=2166136261;for(const c of i+'|'+t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')};
 // Kaydı indirir ve 20 ms'lik ses yüksekliği dizisini çıkarır; ağız buna göre açılır.
 function sesYukle(i,t){
  const iz=sesIzi(i,t);if(!SESLER.has(iz))return null;
  let k=kayitlar.get(iz);if(k)return k;
  if(kayitlar.size>60)kayitlar.delete(kayitlar.keys().next().value);
  kayitlar.set(iz,k={});YTUSES.baslat();
  fetch('../oyna/ses/'+iz+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((o,x)=>YTUSES.ctx.decodeAudioData(b,o,x))).then(b=>{
   const d=b.getChannelData(0),n=Math.round(b.sampleRate*.02),z=new Float32Array(Math.ceil(d.length/n));let en=.01;
   for(let j=0;j<z.length;j++){let a=0;for(let q=j*n;q<Math.min(d.length,(j+1)*n);q+=3)a+=d[q]*d[q];z[j]=Math.sqrt(a*3/n);en=Math.max(en,z[j])}
   k.z=z.map(v=>v/en);k.dolu=k.z.filter(v=>v>.08).length*.02;k.b=b
  }).catch(()=>{k.yok=1;kayitlar.delete(iz)});
  return k
 }
 // Bölüm açılınca sırayla söylenecek sözlerin kayıtları önden iner.
 function sesHazirla(i,l){if(voiceOn())for(const s of l){if(s.sec)s.sec.forEach(o=>o.r&&sesHazirla(i,o.r));else if(!s.n&&tutar(s.c,i,Y.s))sesYukle(i,doldur(s.t))}}
 function sesCal(k){
  const c=YTUSES.ctx,q=c.createBufferSource(),g=c.createGain(),t0=c.currentTime+.04;q.buffer=k.b;g.gain.value=.95;q.connect(g);g.connect(YTUSES.ana);q.start(t0);
  const y=Y,bas=performance.now()+40,sure=k.b.duration,zm=setTimeout(()=>{if(Y===y)y.ses=null},sure*1000+60);
  return{sure,seviye:()=>{const t=(performance.now()-bas)/1000;return t<0?0:k.z[Math.floor(t/.02)]||0},iptal(){clearTimeout(zm);g.gain.setTargetAtTime(0,c.currentTime,.02);try{q.stop(c.currentTime+.12)}catch(e){}}}
 }
 // --- yazı ve ses
 function goster(s){
  sesKes();const y=Y;
  y.yaz={t:doldur(s.t),n:0};if(s.n){y.konus=0;y.m.sus()}else{y.konus=1;y.m.basla(y.yaz.t,13)}
  y.ifade=s.n?y.ifade:s.e||'normal';
  yazi.className=s.n?'anl':'';yazi.textContent='';secim.innerHTML='';y.secler=null;
  if(!s.n&&s.e)y.isaret={ad:s.e,t:0};
  if(s.n||!voiceOn())return;
  const k=sesYukle(y.i,y.yaz.t);if(k){y.kayitli=1;y.bekle={k,t:0,s:y.yaz.t};return sesDene()}
  if(y.kayitli)return; // gerçek sesle başlayan sohbette kaydı olmayan kapanış sözü mırıldanmaz, sessiz geçer
  try{y.ses=YTUSES.konus('yy'+y.i,y.yaz.t.slice(0,170),{duygu:{mutlu:'mutlu',saskin:'saskin',kizgin:'kizgin',uzgun:'uzgun'}[s.e]||'normal',ses:.85,onBitti:()=>{if(Y===y)y.ses=null}})}catch(e){}
 }
 // Kayıt henüz inmediyse yazı 1,2 saniyeye kadar onu bekler; yine gelmezse söz sessiz geçer.
 function sesDene(){
  const y=Y,b=y.bekle;if(!b)return;
  if(b.k.b){y.bekle=null;y.ses=sesCal(b.k);y.konus=1;y.m.basla(b.s,b.s.length/(b.k.dolu||1));if(y.yaz)y.yaz.hiz=Math.max(20,b.s.length/b.k.b.duration*1.12)} // yazı dokunuşla tamamlanmış olabilir
  else if(b.k.yok||b.t>1.2)y.bekle=null
 }
 function yaziTik(dt){
  if(Y.bekle){Y.bekle.t+=dt;sesDene();if(Y.bekle)return}
  const w=Y.yaz;if(!w)return;
  w.n=Math.min(w.t.length,w.n+dt*(w.hiz||46));
  const t=w.t.slice(0,Math.floor(w.n));if(yazi.textContent!==t)yazi.textContent=t;
  if(w.n>=w.t.length)yazildi()
 }
 function yazildi(){
  yazi.textContent=Y.yaz.t;Y.yaz=null;
  while(Y.k.length&&!tutar(Y.k[0].c,Y.i,Y.s))Y.k.shift();
  if(Y.k[0]?.sec)secenekler(Y.k.shift().sec);else yazi.classList.add('bitti')
 }
 function sesKes(){Y.bekle=null;if(Y.ses){try{Y.ses.iptal()}catch(e){}Y.ses=null}}
 function secenekler(l){
  Y.secler=l;secim.innerHTML='';yazi.classList.remove('bitti');
  l.forEach((o,n)=>{const b=document.createElement('button');b.type='button';b.textContent=doldur(o.t);if(o.sinif)b.className=o.sinif;b.onclick=e=>{e.stopPropagation();sec(n)};secim.append(b)})
 }
 function sec(n){
  const y=Y,o=y?.secler?.[n];if(!o||y.kapan)return;
  y.secler=null;secim.innerHTML='';sfx('tap');
  if(!o.sessiz)y.balon=doldur(o.t);
  if(o.f)y.s[o.f]=1;
  if(!o.is){y.sonSec=o.t;if(!y.onem){if(onemli[y.i]?.has(o.f)){y.fav=o.t;y.onem=1}else if(o.p||!y.fav)y.fav=o.t}}
  if(o.is)return o.is();
  if(o.r)y.k.unshift(...o.r.map((r,j)=>j||!o.p?r:{...r,kalp:1}));
  if(o.p)y.arti++;
  ilerle()
 }
 function ilerle(){
  const y=Y;
  while(y.k.length){
   const s=y.k.shift();if(!tutar(s.c,y.i,y.s))continue;
   if(s.sec)return secenekler(s.sec);
   goster(s);if(s.kalp)y.isaret={ad:'kalp',t:0};return
  }
  const f=y.son;y.son=null;if(f)f();else kapat()
 }
 function dokun(){
  if(!Y||Y.kapan)return;
  if(Y.yaz){Y.yaz.n=Y.yaz.t.length;yazildi();return}
  if(!Y.secler){Y.balon=null;ilerle()}
 }
 function kapat(){if(!Y||Y.kapan)return;sesKes();Y.balon=null;Y.kapan=performance.now();kutu.classList.remove('ac')}
 function bitir(){
  if(!Y)return;sesKes();
  if(res.innerHTML===''){zoomTo57(Y.z0)}
  for(const n of NPC)n.k57=null;Y.a.sohbet=0;Y.a.d8=null;Y.a.at=1;Y.a.path=[];Y.a.dest=-1;Y=null;
  kutu.classList.remove('on','ac','rsm');res.innerHTML='';document.body.classList.remove('yy57');refreshQuick();hudUpd();saveGame()
 }
 kutu.addEventListener('click',e=>{if(e.target.closest('.kap'))kapat();else dokun()});
 for(const t of ['touchstart','touchmove','touchend','pointerdown','mousedown'])kutu.addEventListener(t,e=>e.stopPropagation(),{passive:true});
 // Klavye: ortak tuş dinleyicisi (oyun durunca tuşları kesen) önce buraya sorar.
 function tus(e){
  if(!Y)return false;const k=e.key.toLowerCase();e.stopImmediatePropagation();
  if(k==='tab'||(k==='enter'||k===' ')&&e.target.closest?.('#yy57 button'))return true;
  e.preventDefault();if(e.repeat)return true;
  if(k==='escape')kapat();else if(Y.secler){const n=+k-1;if(Y.secler[n])sec(n)}else if([' ','enter','e','arrowright'].includes(k))dokun();
  return true
 }
 // --- yakalama: yüz yüzeyken arkadaşın mesaj olarak yazılacak sözleri burada söylenir
 let AG=null;
 function yakala(i,me,t){if(!AG||AG.i!==i)return false;if(!me)AG.l.push(t);return true}
 function yakalaYap(i,f){
  const once=friend126(i).unread;AG={i,l:[]};let s;try{s=f()}finally{const l=AG.l;AG=null;friend126(i).unread=once;s={sonuc:s,l}}
  return s
 }
 const duygula=t=>({t,e:/!/.test(t)?'mutlu':/\?\s*$/.test(t)?'dusunceli':undefined});
 // --- sohbet akışı
 function konus(i){
  if(Y||!closeEnough(i))return;
  const f=friend126(i),h=kayit(i),b=hik[i][h.b],n=peers126[i].name;
  if(f.talk===LF.day){ac(i);return menu(i,kisaSoz('tekrar',i))}
  if(b){
   ac(i,{ust:b.ad,alt:n+' · '+(h.b+1)+'. bölüm / '+hik[i].length});Y.k=b.k.slice();
   Y.son=()=>{
    const y=Y;h.s=y.s;h.b++;h.f.push(y.fav||'');
    if(i===2&&h.b===hik[i].length)G36.kedi(2,h.s.zeytin?'Zeytin':'Pusula');
    if(h.b===hik[i].length&&!f.memory){f.memory=true;f.caption=y.sonSec;LF.xp+=50}
    say(i,h.b===hik[i].length?'Hikâyeniz tamamlandı':'');menu(i)
   }
  }else{const g=gunluk(i);ac(i);Y.k=g.k.slice();Y.son=()=>{say(i,'');menu(i)}}
  sesHazirla(i,Y.k);ilerle()
 }
 function say(i,ek){
  const puan=10+2*Math.min(3,Y.arti);talkPeer(i,Y.fav||'Sohbet',puan);
  toast(peers126[i].name+' · Yakınlık +'+puan+(ek?' · '+ek:''))
 }
 const ACILIS=['Başka bir şey var mıydı?','Senin söyleyeceğin bir şey var mı?','Bugün başka ne yapıyorsun?','Eee, sende ne var ne yok?'];
 // Sohbetten sonra: buluşma, ilişki ve veda. Yalnızca o an yapılabilecekler görünür.
 function menu(i,ilk){
  const f=friend126(i),p=peers126[i],l=[];Y.fav='';Y.s={...kayit(i).s};
  for(const o of G36.konular(i))l.push({t:o.t,sinif:'kal',is:()=>konu(i,o)});
  l.unshift(...(globalThis.tpKonu?.(i)||[])); // Teknopark girişimi (G30)
  if(f.planDay===LF.day&&f.met!==LF.day)l.push(p.done()?{t:'Hadi, birlikte vakit geçirelim',is:()=>bulus(i)}:{t:'Bugün ne yapacaktık?',r:[{t:p.task+'. Sonra bana uğra, birlikte vakit geçirelim.'}]});
  else if(f.met!==LF.day&&CLOCK<1260)l.push({t:'Bugün buluşalım mı?',r:[{e:'mutlu',t:'Olur! Sen önce şunu yap: '+p.task+'. Ben '+places126[p.place].name+' tarafında olacağım.'}],once:()=>{f.planDay=LF.day}});
  const veda=()=>{Y.k=[kisaSoz('veda',i)];Y.son=null;ilerle()};
  if(!l.length)return ilk?soyle([ilk]):veda();
  const sec=l.slice(0,3).map(o=>o.is?o:{t:o.t,is:()=>{o.once?.();Y.k=o.r.slice();Y.son=null;ilerle()}});
  sec.push({t:'Görüşürüz',sinif:'git',is:veda});
  soyle([ilk||{t:ACILIS[Math.floor(Math.random()*ACILIS.length)]},{sec}])
 }
 function soyle(l,son){Y.k=l;Y.son=son||null;ilerle()}
 // Arkadaş olmayan biriyle aynı ekranda konuşma: kisi={id,ad,a:{x,y,s}}, l=[{t,e,n}|{sec}]
 function sahne(kisi,l,son,o={}){if(Y)return false;ac(kisi.id,{...o,kisi});soyle(l.slice(),son);return true}
 function konu(i,o){
  const yap=(op,k)=>yakalaYap(i,()=>G36.yap(i,op,k)).l.map(duygula),vaz={t:'Sonra konuşalım',sinif:'git',r:[{t:'Tamam. Ne zaman istersen.'}]};
  if(o.op==='randevu')return randevu(i,o.k);
   if(o.op==='issue')return soyle([{e:'uzgun',t:o.soz},{sec:[...o.cevap.map((t,k)=>({t,is:()=>{const l=yap('issue',k);soyle(l.length?l:[{t:'Tamam. Yarın yine burada konuşalım.'}])}})),vaz]}]);
  const evet=()=>soyle(yap('yes',0)),kal={t:'Arkadaş kalalım',is:()=>soyle(yap('friend',0))};
  if(o.op==='davet')return soyle([{e:'dusunceli',t:'Okudun demek. Yüzüne karşı da söyleyeyim.'},duygula(o.soz),{sec:[...(o.evet?[{t:'Ben de senden hoşlanıyorum',sinif:'kal',is:evet}]:[]),kal,vaz]}]);
  soyle([{n:1,t:peers126[i].name+' merakla sana bakıyor.'},{sec:[{t:o.cevap,sinif:'kal',is:()=>{
   const l=yap(o.op,0);if(o.op!=='tell'||G36.adim(i)!==1)return soyle(l);
   soyle([...l,{sec:[{t:'Çok isterim',sinif:'kal',is:evet},vaz]}])
  }},vaz]}])
 }
 // Buluşma planı yerine geldiyse birlikte geçirilen yarım saat
 function bulus(i){
  const f=friend126(i),p=peers126[i];
  if(!closeEnough(i)||f.planDay!==LF.day||f.met===LF.day||!p.done())return;
  if(!Y)ac(i);
  if(!spend126(30,5))return soyle([{n:1,t:flash126}]);
  f.met=LF.day;bond(i,15);toast(p.name+' · Yakınlık +15');
  soyle([{n:1,t:'Yarım saat birlikte vakit geçiriyorsunuz.'},{e:'mutlu',t:p.thanks}])
 }
 // Özel buluşma sahnesi (G36): resim üstte, konuşma altta
 function randevu(i,k){
  const q=G36.sahne(i,k);if(!q)return;
  if(book126.style.display==='flex')closeBook();
  const [soz,a,b]=q.soz;ac(i,{resim:q.resim,ust:q.ad,alt:peers126[i].name+' ile'});
  const cevap=n=>{let ok;const l=yakalaYap(i,()=>{ok=G36.cevap(i,k,n)}).l.map(duygula);if(ok)toast('Yeni anı · '+q.ad);soyle(ok?l:[{n:1,t:flash126}])};
  soyle([duygula(soz),{sec:[{t:a,is:()=>cevap(0)},{t:b,is:()=>cevap(1)}]}])
 }
 // Ajandadaki hikâye kartı
 function kart(i,yakin){
  const h=kayit(i),n=hik[i].length,f=friend126(i);
  const l=hik[i].slice(0,h.b).map((b,j)=>'<small>✓ '+b.ad+(h.f[j]?' · “'+esc126(doldur(h.f[j]))+'”':'')+'</small>').join('');
  const s=h.b>=n?'<small>Hikâye tamamlandı. Her gün yeni bir sohbet var.</small>':'<small>'+(h.b+1)+'. bölüm '+(f.talk===LF.day?'yarın devam ediyor.':'seni bekliyor.')+'</small>';
  return tile126('Hikâyeniz · '+h.b+'/'+n,l+s+(yakin?btn126('Yüz yüze konuş','konus:'+i,'go'):'<p>Konuşmak için yanına git.</p>'))
 }
 return {tus,sahne,soyle,konus,bulus,randevu,kart,yakala,dokun,sec,kapat,acik:()=>!!Y,durum:()=>Y&&!Y.kapan&&{i:Y.i,yaz:!!Y.yaz,ses:!!(Y.ses||Y.bekle),metin:Y.yaz?Y.yaz.t:yazi.textContent,sec:Y.secler?.map(o=>o.t)||null,ifade:Y.ifade,iz:{...Y.s}},hik,gun,ortak,kisa,DURUM}
})();
// ===== G57 sonu =====
