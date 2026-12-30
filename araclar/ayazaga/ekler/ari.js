// ===== G72 · Pusula Arı: İTÜ Tayfa'nın yol gösteren robot arısı (çizimi ve sesleri bu oyuna aittir) =====
// Kapalıyken cep pusulasıdır. Hedef seçilince açılır, rotanın birkaç metre önünde uçar, durursan bekler, varınca kapanır.
function ariSes(ad,sr){
 let toh=7;const gur=()=>((toh=Math.imul(1664525,toh)+1013904223|0)/2147483648),T=2*Math.PI;
 const sure={ac:1.32,kapan:.92,ucus:.8,gel:.42,ring:.62,var:.95}[ad],N=Math.round(sure*sr),o=new Float32Array(N);
 const ekle=(t0,d,f)=>{const a=Math.max(0,Math.round(t0*sr)),b=Math.min(N,Math.round((t0+d)*sr));for(let i=a;i<b;i++)o[i]+=f((i-a)/sr,(i-a)/(b-a))};
 // metal: uyumsuz titreşim kipleri + kısa gürültü
 const metal=(t0,tiz,g,uz)=>{const K=[[1,1],[2.71,.62],[4.43,.48],[6.87,.3],[9.2,.16]];let y=0;ekle(t0,uz*5,t=>{let s=0;for(let k=0;k<5;k++)s+=K[k][1]*Math.sin(T*tiz*K[k][0]*t+k)*Math.exp(-t/(uz*(1.1-k*.19)));y+=.55*(gur()-y);return g*(s*.42+y*1.1*Math.exp(-t/.007))})};
 const tik=(t0,tiz,g)=>metal(t0,tiz,g,.011);
 // servo: basamaklı perde kayması, dişli tırtığı, halka modülasyonu, dar bant
 const servo=(t0,d,f0,f1,g,dis)=>{let fz=0,m=0,bp=0,lp=0;ekle(t0,d,(t,u)=>{const b=Math.floor(u*d*46)/(d*46),e=b*b*(3-2*b),f=f0*Math.pow(f1/f0,e);fz+=f/sr;m+=dis/sr;const s=2*(fz%1)-1,k=Math.sin(T*fz*2.01+2.4*Math.sin(T*fz*.5)),r=(m%1)<.62?1:.22;let x=(s*.5+k*.6)*r*(.72+.28*Math.sin(T*fz*.253));
   const q=2*Math.sin(Math.PI*Math.min(.24,f*3.1/sr));lp+=q*bp;const hp=x-lp-.55*bp;bp+=q*hp;return g*(bp*.75+x*.22)*Math.min(1,u*14,(1-u)*9)})};
 // kanat: testere + kanat çırpma dalgası
 const kanat=(t0,d,f0,f1,g,z)=>{let p=0,l=0;ekle(t0,d,(t,u)=>{const f=f0+(f1-f0)*u*u*(3-2*u);p+=f/sr;const s=(2*(p%1)-1)*.55+Math.sin(T*p*2)*.4+Math.sin(T*p*3+1)*.22,a=.68+.32*Math.sin(T*p*.125);l+=.32*(s*a-l);return g*l*z(u)})};
 // robot hecesi: iki ağız rezonansı + halka modülasyonu
 const hece=(t0,d,p0,p1,a0,a1,b0,b1,g)=>{let p=0,A=[0,0],B=[0,0];const rz=(S,x,f,bw)=>{const r=Math.exp(-Math.PI*bw/sr),c=2*r*Math.cos(T*f/sr),y=x*(1-r)+c*S[0]-r*r*S[1];S[1]=S[0];S[0]=y;return y};
   ekle(t0,d,(t,u)=>{const e=u*u*(3-2*u);p+=(p0*Math.pow(p1/p0,e))*(1+.012*Math.sin(T*31*t))/sr;const q=p%1,x=(q<.16?1:-.19)*1.4,v=rz(A,x,a0+(a1-a0)*e,110)*1.5+rz(B,x,b0+(b1-b0)*e,170)*1.3+Math.sin(T*p*2)*.10;return g*v*(.66+.34*Math.tanh(3.2*Math.sin(T*74*t)))*Math.min(1,u*10,(1-u)*6)})};
 const cinla=(t0,f,g,uz)=>ekle(t0,uz*5,t=>g*(Math.sin(T*f*t)+.4*Math.sin(T*f*2.76*t)*Math.exp(-t/.05)+.22*Math.sin(T*f*5.4*t)*Math.exp(-t/.02))*Math.exp(-t/uz)*(1-Math.exp(-t/.002)));
 if(ad=='ac'){tik(0,2300,.5);tik(.055,1750,.6);servo(.075,.25,150,470,.50,58);metal(.335,372,.62,.055);servo(.375,.105,520,330,.42,84);servo(.485,.13,300,760,.44,71);tik(.60,2600,.45);metal(.635,498,.60,.05);
  for(let i=0;i<5;i++)tik(.70+i*.033,1500+i*260,.30);servo(.70,.19,680,1180,.20,96);metal(.885,655,.46,.04);kanat(.84,.48,60,212,.34,u=>Math.min(1,u*5)*Math.min(1,(1-u)*3.2));hece(.985,.10,300,520,380,700,1500,2300,.12);hece(1.105,.15,460,690,520,820,1900,2650,.14)}
 else if(ad=='kapan'){kanat(0,.34,212,70,.32,u=>Math.min(1,u*9)*(1-u));hece(.02,.12,560,360,760,420,2400,1500,.15);servo(.20,.19,720,300,.40,78);metal(.375,560,.5,.045);servo(.41,.21,430,140,.46,60);for(let i=0;i<4;i++)tik(.45+i*.045,2300-i*240,.26);metal(.625,350,.7,.06);tik(.715,1900,.45)}
 else if(ad=='ucus'){kanat(0,sure,640/3,640/3,.30,u=>1);let p=0;for(let i=0;i<N;i++){p+=(1230+60*Math.sin(T*i/N*2))/sr;o[i]=o[i]*(.9+.1*Math.cos(T*i/N*3))+.012*Math.sin(T*p)}const K=Math.round(sr*.05);for(let i=0;i<K;i++){const w=i/K;o[i]=o[i]*w+o[N-K+i]*(1-w)}return o.slice(0,N-K)}
 else if(ad=='gel'){hece(0,.13,380,560,480,760,1700,2400,.42);hece(.17,.19,520,820,560,900,2000,2900,.44)}
 else if(ad=='ring'){for(let i=0;i<3;i++){hece(i*.17,.11,760,700,840,700,2500,2300,.42);cinla(i*.17,1568,.10,.05)}}
 else if(ad=='var'){servo(0,.10,300,900,.22,90);hece(.08,.11,420,560,500,700,1700,2200,.40);hece(.21,.11,560,700,560,820,1900,2600,.42);hece(.34,.28,700,1050,620,980,2100,3000,.42);[1047,1319,1568].forEach((f,i)=>cinla(.40+i*.075,f,.15,.13))}
  // küçük oda yankısı: metal sesi kuru kalmasın
 if(ad!='ucus'){const a=Math.round(sr*.0231),b=Math.round(sr*.0373);for(let i=a;i<N;i++)o[i]+=.17*o[i-a]+(i>=b?.12*o[i-b]:0)}
 let mx=0;for(let i=0;i<N;i++){o[i]=Math.tanh(o[i]*1.5);mx=Math.max(mx,Math.abs(o[i]))}const k=(ad=='ucus'?.5:.9)/(mx||1);for(let i=0;i<N;i++)o[i]*=k;return o}
const ARI=(()=>{
 const W=34,H=30,im=new Image(),B={},KAP=.8,ACS=1.18;let hazir=0,A=null,son=0,dongu=null,bag=null,IZ=[];im.onload=()=>{hazir=1};im.src='@ARI@';
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),yum=u=>{u=cl(u,0,1);return u*u*(3-2*u)};
 function buf(ad){if(bag!==AC){bag=AC;for(const k in B)delete B[k];dongu=null}if(!B[ad]){const d=ariSes(ad,AC.sampleRate),b=AC.createBuffer(1,d.length,AC.sampleRate);b.getChannelData(0).set(d);B[ad]=b}return B[ad]}
 function cal(ad,g){if(api.gunluk)api.gunluk.push([ad,TIME]);if(!AC||!LF.sfx)return;const s=AC.createBufferSource(),v=AC.createGain();s.buffer=buf(ad);v.gain.value=g||1.5;s.connect(v);v.connect(SG);s.start()}
 function vizilti(g){if(api.ucusLog)api.ucusLog.push([TIME,g]);if(!AC||!LF.sfx){return}if(g>0&&(!dongu||bag!==AC)){const s=AC.createBufferSource(),v=AC.createGain();s.buffer=buf('ucus');s.loop=true;v.gain.value=0;s.connect(v);v.connect(SG);s.start();dongu={s,v}}
  if(dongu){dongu.v.gain.setTargetAtTime(g,AC.currentTime,.08);if(g<=0){const d=dongu;dongu=null;d.s.stop(AC.currentTime+.5)}}}
 // rota üstünde oyuncunun d metre ilerisi
 function ileri(d){const R=WP.R;let bi=0,bd=1e9,bt=0;for(let k=0;k<R.length-1;k++){const q=segD(P.x,P.y,R[k],R[k+1]);if(q.d<bd-.01){bd=q.d;bi=k;bt=q.t}}
  let x=R[bi][0]+(R[bi+1][0]-R[bi][0])*bt,y=R[bi][1]+(R[bi+1][1]-R[bi][1])*bt;for(let k=bi+1;k<R.length;k++){const l=Math.hypot(R[k][0]-x,R[k][1]-y);if(l>=d){const u=d/l;return[x+(R[k][0]-x)*u,y+(R[k][1]-y)*u]}d-=l;x=R[k][0];y=R[k][1]}return[x,y]}
 function tik(dt){const ac=WP&&WP.R&&WP.R.length>1&&P.inside<0&&!RIDE&&!TITLE_ON;
  if(!A){if(!ac||!hazir)return;const s=P.d==2?-1:1;A={x:P.x+.55*s,y:P.y+.1,z:.75,vx:0,vy:0,ev:'ac',t:0,yon:'yan',ayna:s<0,dur:0,g:null,ac:Math.random()*6};cal('ac',1.9)}
  A.t+=dt;const mes=Math.hypot(P.x-A.x,P.y-A.y);let hx=A.x,hy=A.y,hz=1.55;
  if(ac)A.g=[WP.x,WP.y];
  if(A.ev=='ac'){hx=P.x+(A.ayna?-1:1)*.95;hy=P.y+.05;hz=.75+.95*yum(A.t/.8);if(A.t>ACS){A.ev='uc';A.t=0}}
  else if(A.ev=='uc'){
   if(!ac){const g=A.g;A.ev=g&&Math.hypot(g[0]-P.x,g[1]-P.y)<9&&!RIDE?'var':'kapan';A.t=0;A.a0=Math.atan2(A.y-P.y,A.x-P.x);cal(A.ev=='var'?'var':'kapan',A.ev=='var'?.95:1.7)}
   else{const yur=Math.hypot(P.x-(A.px||P.x),P.y-(A.py||P.y))/Math.max(dt,.001);A.hiz=(A.hiz||0)+(yur-(A.hiz||0))*Math.min(1,dt*5);A.dur=A.hiz>.6?0:A.dur+dt;const q=ileri(A.dur>1.2?2.4:3+.34*Math.min(8,A.hiz));hx=q[0]+Math.sin(A.t*1.9)*.16;hy=q[1]+Math.cos(A.t*2.3)*.12;
    if(A.dur>2.6&&(A.cagri==null||A.t-A.cagri>6)){A.cagri=A.t;cal('gel',.7)}if(A.cagri!=null&&A.t-A.cagri<.7)hz+=.35*Math.sin((A.t-A.cagri)/.7*Math.PI)}
   A.px=P.x;A.py=P.y}
  else if(A.ev=='var'){const a=A.a0+A.t*5.2,r=1.5;hx=P.x+Math.cos(a)*r;hy=P.y+Math.sin(a)*r*.62;hz=1.6+.25*Math.sin(A.t*6);if(A.t>1.35){A.ev='kapan';A.t=0;cal('kapan',1.6)}}
  else if(A.ev=='kapan'){const u=yum(A.t/KAP);hx=P.x+(A.x>P.x?.5:-.5)*(1-u*.4);hy=P.y+.06;hz=1.5-.75*u;if(A.t>KAP+.12){A=null;vizilti(0);return}}
  const k=A.ev=='var'?90:A.ev=='uc'?26:60,c=2*Math.sqrt(k)*.86;A.vx+=((hx-A.x)*k-A.vx*c)*dt;A.vy+=((hy-A.y)*k-A.vy*c)*dt;const v=Math.hypot(A.vx,A.vy),mx=mes>14?60:13;if(v>mx){A.vx*=mx/v;A.vy*=mx/v}A.x+=A.vx*dt;A.y+=A.vy*dt;A.z+=(hz-A.z)*Math.min(1,dt*7);
  // yön: uçarken gidişe, beklerken oyuncuya bakar; titremesin diye eşikli
  let bx=A.vx,by=A.vy;if(v<.9||A.dur>1.2){bx=P.x-A.x;by=P.y-A.y}if(A.ev=='uc'||A.ev=='var'){const ya=Math.abs(bx),yb=Math.abs(by);if(A.yon=='yan'?yb>ya*1.9:ya<yb*1.15)A.yon=by>0?'on':'arka';else{A.yon='yan';if(Math.abs(bx)>.25)A.ayna=bx<0}}else A.yon='yan';
  // ibre: açılırken döner, sonra hedefi gösterir
  const h=A.g?Math.atan2(A.g[1]-A.y,A.g[0]-A.x):0;let fark=((h-A.ac+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;A.ac+=A.ev=='ac'&&A.t<.7?dt*17:fark*Math.min(1,dt*9);
  if(A.ev=='uc'&&v>1.2&&(A.iz=(A.iz||0)+dt)>.11){A.iz=0;IZ.push([A.x,A.y-A.z+.25,TIME])}while(IZ.length&&TIME-IZ[0][2]>1.1)IZ.shift();
  vizilti(cl(1-mes/13,.1,1)*(A.ev=='ac'?cl((A.t-.85)*4,0,1):A.ev=='kapan'?cl(1-A.t*3,0,1):1)*(.22+.045*Math.min(6,v)))}
 function ciz(cx,cy,s){const dt=Math.min(.06,Math.max(0,TIME-son));son=TIME;tik(dt);if(!A||!hazir)return;const k=TS*s,u=s,X=A.x*k-cx,Y=(A.y-A.z)*k-cy,dal=A.ev=='uc'||A.ev=='var'?Math.sin(TIME*7)*.06*k:0;
  ctx.save();ctx.imageSmoothingEnabled=false;
  const gb=Math.round((9-2.2*A.z)*u);ctx.fillStyle='rgba(10,14,30,.24)';ctx.fillRect(Math.round(X-gb/2),Math.round(A.y*k-cy-u),gb,Math.round(2*u));ctx.fillRect(Math.round(X-gb/2+u),Math.round(A.y*k-cy-2*u),gb-2*Math.round(u),Math.round(4*u));
  for(const q of IZ){const e=1-(TIME-q[2])/1.1,w=Math.max(1,Math.round((e>.55?2:1)*u));ctx.globalAlpha=e*.8;ctx.fillStyle=e>.5?'#ffe894':'#f0a838';ctx.fillRect(Math.round(q[0]*k-cx-w/2),Math.round(q[1]*k-cy-w/2),w,w)}ctx.globalAlpha=1;
  if(NIGHT>.02){const r=3.1*k,g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,214,120,'+(.5*NIGHT).toFixed(3)+')');g.addColorStop(1,'rgba(255,214,120,0)');ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,2*r,2*r)}
  let sx,sy,kad=[1,.0];const ka=Math.floor(TIME*22)%6;
  if(A.ev=='ac'){sx=Math.min(13,Math.floor(A.t/1.05*14));sy=0}else if(A.ev=='kapan'){sx=13-Math.min(13,Math.floor(A.t/KAP*14));sy=0}else{sx=ka;sy=A.yon=='yan'?1:A.yon=='on'?2:3}
  const f=A.yon=='yan'&&A.ayna?-1:1,gx=Math.round(X),gy=Math.round(Y+dal);ctx.translate(gx,gy);ctx.scale(f*u,u);ctx.drawImage(im,sx*W,sy*H,W,H,-W/2,-H/2,W,H);
  if(sy!=3){const my=sy==2?2.8:1.9,ux=Math.cos(A.ac)*f,uy=Math.sin(A.ac),n=sy==2?1:1;for(let i=1;i<=2;i++){ctx.fillStyle='#d8382a';ctx.fillRect(Math.round(ux*i*n-.5),Math.round(my+uy*i*n-.5),1,1)}ctx.fillStyle='#4a5868';ctx.fillRect(Math.round(-ux-.5),Math.round(my-uy-.5),1,1);ctx.fillStyle='#8f5a20';ctx.fillRect(-1,Math.round(my-.5),1,1)}
  ctx.restore()}
 const api={ciz,durum:()=>A,ses:cal,gunluk:null,ucusLog:null};return api})();
{const m=markers128;markers128=function(cx,cy,s){m.apply(this,arguments);ARI.ciz(cx,cy,s)}}
{const w=wpTick;let e=null;wpTick=function(){const b=RIDE&&wpAlightK;w.apply(this,arguments);if(RIDE&&wpAlightK&&wpAlightK!==b&&wpAlightK!==e){e=wpAlightK;ARI.ses('ring',1.2)}}}
