const {N,egri,maske,Tuval,hs,rampa,ten}=require('./motor'),{YUZ,cift,kis,G,A,konusAgzi,KASLAR,BURUN,karP}=require('./yuz'),{SAC}=require('./sac');
// baş parçaları büyük çizilmişti: %86 küçülür, gövdeye yer açılır
const KB=.86,HF=([x,y])=>[31.9+(x-33)*KB,.9+(y-2)*KB];
const gz=(x,y,cx,cy,sx,sy,a)=>{const u=(x-cx)/sx,v=(y-cy)/sy,d=u*u+v*v;return d>6?0:a*Math.exp(-d)};
const hat=(x,y,p,q,w,a)=>{const vx=q[0]-p[0],vy=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*vx+(y-p[1])*vy)/(vx*vx+vy*vy||1e-6))),d=((x-p[0]-vx*t)**2+(y-p[1]-vy*t)**2)/(w*w);return d>6?0:a*Math.exp(-d)};
function palet(o){const h=rampa(o.hair||'#573325'),t=rampa(o.top||'#297387'),n=ten(o.skin||'#edb58d'),g=rampa(o.goz||'#6b4423',{lo:.46,doy:1.75}),q=rampa(o.ikinci||'#f2efe6'),k=rampa(o.sleeve||o.top||'#297387'),kd=o.kadin,B=karP,D=B(h[0],[52,8,48],.62);
 const R={sac:h,ust:t,ten:n,boyun:n,kol:k,iki:q,ortu:h,sapka:rampa(o.cap||o.bere||'#b33a3a'),kasket:rampa(o.kasket||'#8d8f96'),kul:rampa(typeof o.phones=='string'?o.phones:'#ffcf4a'),yastik:rampa('#5d5870'),atki:rampa(o.scarf||'#c0392b'),onluk:rampa(o.onluk||'#f2efe6'),yelek:rampa(o.yelek||'#f07a28'),toka:rampa(o.toka||'#ff6860'),canta:rampa(o.bag||'#6b4b2a'),kravat:rampa(o.kravat||'#8a3324'),
  serit:[[110,114,130],[150,156,172],[200,206,218],[232,236,242],[250,252,255],[255,255,255]],
  // 0 bebek, 1 iris, 2 iris ışığı, 3 ak, 4 akın mavi gölgesi, 5 parıltı
  goz:[B(g[0],[40,8,48],.4),B(g[1],g[2],.55),B(g[3],g[4],.35),[255,255,255],[172,186,244],[255,255,255]],kapak:[D,B(n[1],D,.3)],
  agiz:[kd?B(n[0],[136,14,62],.78):B(n[1],[120,24,64],.55),kd?B(n[1],[226,70,96],.6):n[2],kd?B(n[2],[246,96,108],.66):n[2],[104,18,48],[158,44,78],[255,252,246],[232,212,212]],
  kas:o.hijab?[[62,30,44],[128,70,72]]:o.yasli?[h[1],h[2]]:[B(h[0],D,.35),B(h[1],n[1],.3)],
  gozluk:[typeof o.glasses=='string'?rampa(o.glasses)[1]:[58,34,62],[92,82,104],[255,255,255]],cam:[[30,20,44],[58,48,92],[140,160,226]],metal:[[140,84,20],[242,190,60],[255,242,160]]};
 R.allik=n.map((c,i)=>i==3?B(c,n[2],.5):c);if(o.sakalR)R.sakal=rampa(o.sakalR);if(o.kasR)R.kas=[rampa(o.kasR)[1],rampa(o.kasR)[2]];return R}
// ================= GÖVDE =================
function govde(T,o){const kd=o.kadin,g=o.giy||'sweat',B=T.gor(([x,y])=>[32.4+(x-33)*(kd?.86:1),y-(kd?1:0)],1);
 const OM=[[2.4,72],[3,61.4],[5.6,57],[12,53.8],[20,51],[25,47.6],[29,50.6],[33.4,52],[37.8,50.6],[40.6,47.4],[46,50.8],[53.4,53.6],[59.6,57],[62,61.4],[62.6,72]];
 const ustK=B.yuzey(OM,'ust');
 const seam=(m='ust')=>{B.cizgi([[13.6,70],[14.4,62],[12.6,56.8]],m,1);B.cizgi([[52.6,70],[51.6,62],[53.2,57]],m,1)};
 const boya=(p,m,ofs,s)=>B.yuzey(p,m,ofs,s);
 // boyun: çene gölgesi alta düşer
 T.yuzey(kd?[[27.4,38],[27.6,46],[24.6,50],[28.4,53],[32.4,54],[36.4,53],[40.2,50],[36.8,46],[37,38]]:[[25.4,37],[25.6,46],[21.8,50.4],[26.8,53.4],[32.4,54.8],[38,53.4],[43,50.4],[39,46],[39,37]],'boyun');
 const kolAyir=()=>{for(let i=0;i<N*N;i++)if(T.m[i]=='ust'){const x=(i%N-33)/(kd?.86:1)+33;if(x<14||x>52.6)T.m[i]='kol'}};
 const bisiklet=(m='ust',o1=.12)=>{B.cizgi([[23.6,50.2],[28,53.6],[33.4,55],[38.8,53.4],[42.6,50]],m,1);B.cizgi([[23.8,49.2],[28.2,52.6],[33.4,54],[38.6,52.4],[42.2,49]],m,4);B.cizgi([[24.4,48.6],[28.6,51.7],[33.4,53],[38.2,51.5],[41.4,48.4]],m,3)};
 const yazi=()=>{const H={Y:['1.1','1.1','.1.','.1.','.1.'],T:['111','.1.','.1.','.1.','.1.'],U:['1.1','...','1.1','1.1','111']},P={1:['iki',4]};['Y','T','U'].forEach((c,i)=>T.damga(H[c],28+i*4,58,P));for(let x=26;x<41;x++)T.px(x,64,'iki',3)};
 if(g=='tisort'){if(o.print)yazi();bisiklet();B.cizgi([[8,60],[11,62],[14,62.6]],'ust',2);seam()}
 else if(g=='sweat'){if(o.print)yazi();bisiklet();B.cizgi([[22.6,51.4],[27.4,55],[33.4,56.4],[39.4,54.8],[43.6,51.2]],'ust',2);T.damga(['nn','.n'],33,56,{n:['ust',1]});seam()}
 else if(g=='kazak'){bisiklet();for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(T.m[i]!='ust'||T.v[i]!=T.v[i])continue;const e=y-Math.pow((x-33)/30,2)*3.4,z=((x%4)+4)%4,q=e+(z==0?1:z==2?-1:0);if(q>=58&&q<60||q>=62&&q<63)T.m[i]='iki'}seam()}
 else if(g=='kapson'){boya([[14.6,54.6],[15.4,49.6],[18.6,45.4],[23,42.8],[25.6,45.2],[27.2,49],[33.4,53.6],[33,56.6],[27,58],[19.6,57.8]],'ust',.08);boya([[51.4,54.4],[50,49.6],[47,45.6],[42.6,43],[40,45.2],[38.6,49],[33.6,53.6],[34,56.6],[39.6,57.8],[46.8,57.4]],'ust',-.03);
  B.cizgi([[24.6,45],[26.2,49.2],[29.4,52.4],[33.2,54.6]],'ust',1);B.cizgi([[41.2,45],[39.8,49.2],[37,52.2],[33.4,54.6]],'ust',1);B.cizgi([[17,52.4],[18.8,48.4],[22.6,45.4]],'ust',4);B.cizgi([[18,54.4],[22.6,55.4],[28.4,54.6],[31.6,55]],'ust',2);B.cizgi([[21.4,50.4],[24.4,53],[28.6,54]],'ust',2);B.cizgi([[48.6,54.4],[44,55.4],[38.8,54.4],[36,55]],'ust',2);
  B.cizgi([[30,57.4],[29.6,64]],'iki',4,{egrisel:false});B.cizgi([[37.2,57.4],[37.6,63]],'iki',3,{egrisel:false});B.cizgi([[23,64],[27,61.6],[40,61.6],[44,64]],'ust',2,{egrisel:false});seam()}
 else if(g=='gomlek'||g=='uniforma'){B.cizgi([[33.4,54],[33.6,70]],'ust',1,{egrisel:false});B.cizgi([[34.6,54],[34.8,70]],'ust',4,{egrisel:false});for(const y of[57,61])T.px(33,y,'iki',4);
  if(g=='uniforma'){boya([[31.4,53.4],[35.8,53.4],[35,56.4],[37,67],[30.6,67],[32,56.4]],'iki',0);boya([[3.4,59.4],[6,56],[13,53],[15.4,54.6],[8.6,58],[5.6,61]],'iki',.05);boya([[63-3.4,59.4],[63-6,56],[63-9.4,53.4],[63-12,55],[63-7,58]],'iki',-.1);T.damga(['aaaa','abba','aaaa'],41,57,{a:['metal',1],b:['metal',2]})}
  else{boya([[40,59],[47,59.6],[46.8,66],[40,66]],'ust',.02);B.cizgi([[40,60.6],[47,61.2]],'ust',1,{egrisel:false})}
  boya([[24.6,45],[20.8,49],[24,56.4],[27.6,57.4],[33.4,53.4],[28,50.6]],'ust',.16);boya([[40.8,45.2],[44.8,49],[42,56],[38.8,57],[33.8,53.4],[38.4,50.4]],'ust',.04);seam()}
 else if(g=='mont'||g=='kolej'||g=='takim'||g=='hirka'){
  boya([[22,49],[28,53],[33.6,54.8],[39.4,52.6],[43,49],[43,70],[24,70]],'iki',.02,{kontur:false});
  const sol=[[2.4,72],[3,61.4],[5.6,57],[12,53.8],[20,51],[24.8,47.6],[26.2,52],[28.6,58],[29.4,72]],sag=[[62.6,72],[62,61.4],[59.6,57],[53.4,53.6],[46,50.8],[41,47.8],[40.4,52],[38.6,58],[38.2,72]];
  boya(sol,'ust',.02);boya(sag,'ust',-.06);
  if(g=='mont'||g=='hirka'){B.cizgi([[23.8,50],[28,53.4],[33.6,55],[39.2,52.8],[42.4,49.6]],'iki',2)}
  if(g=='kolej'){B.cizgi([[23.8,50],[28,53.4],[33.6,55],[39.2,52.8],[42.4,49.6]],'iki',2);kolAyir();B.cizgi([[21.6,49.6],[24.8,53.6],[27.2,59],[28,70]],'iki',4);B.cizgi([[44.4,49.8],[41.8,53.8],[39.8,59],[39.4,70]],'iki',3);T.damga(['Y...Y','YY.YY','.YYY.','..Y..','..Y..','.YYY.'],18,57,{Y:['iki',4]})}
  else if(g=='takim'){boya([[25.4,45.4],[23,49],[27.2,55.4],[33.2,53.6],[28.4,50.4]],'iki',.14);boya([[40.4,45.6],[42.6,49],[39.4,55],[33.8,53.6],[38.2,50.2]],'iki',.02);
   if(o.kravat){boya([[31.4,53.4],[35.8,53.4],[35.2,56.4],[37.4,70],[30.4,70],[32,56.4]],'kravat',0)}else{B.cizgi([[33.4,54],[33.6,70]],'iki',2,{egrisel:false})}
   boya([[24.6,47],[20,50.4],[18.6,55.6],[22.4,56.4],[21.4,59],[29.2,70],[29,60],[26.6,52.6]],'ust',.14);boya([[41.2,47.2],[46,50.6],[47.2,55.4],[43.8,56.2],[44.4,58.8],[38.2,70],[38.6,60],[40.2,52.6]],'ust',.04);if(o.cep!==false)T.damga(['aaaa','.aa.'],kd?43:46,59,{a:['iki',4]})}
  else if(g=='hirka'){B.cizgi([[23.6,48.6],[25.8,53],[28,58.4],[28.8,70]],'ust',4);B.cizgi([[22.4,49.4],[24.6,54],[26.8,59],[27.4,70]],'ust',1);for(const y of[59,63])T.px(kd?29:28,y,'iki',5);B.cizgi([[41.8,49],[40.6,53],[39.2,58.4],[38.8,70]],'ust',4)}
  else{B.cizgi([[25,49.6],[26.8,54],[28.6,59],[29,70]],'ust',5);B.cizgi([[24,50],[25.8,54.6],[27.6,59.4],[28,70]],'ust',1);B.cizgi([[41,49.8],[40,54],[38.8,59],[38.6,70]],'ust',1);boya([[25,44.4],[20,47],[17.6,52.6],[21.6,55.4],[27.2,53.6],[26,49]],'ust',.16);boya([[41,44.6],[45.8,47.2],[47.8,52.4],[44.4,55.2],[39.4,53.6],[40.2,49]],'ust',.03);B.cizgi([[17,61.6],[22,62.6]],'ust',1,{egrisel:false});B.cizgi([[45,62.4],[50,61.4]],'ust',1,{egrisel:false})}
  if(g!='kolej')seam()}
 if(o.onluk){boya([[21,56],[27.6,57.4],[33.4,57.8],[40,57.2],[46,55.8],[48,72],[19.6,72]],'onluk',.04);B.cizgi([[21.4,56],[22.8,49.8]],'onluk',4,{egrisel:false});B.cizgi([[22.4,56],[23.8,49.4]],'onluk',2,{egrisel:false});B.cizgi([[45.4,55.8],[43.4,49.6]],'onluk',2,{egrisel:false});B.cizgi([[44.4,56],[42.6,49.4]],'onluk',3,{egrisel:false});B.cizgi([[25,63],[42,63]],'onluk',2,{egrisel:false})}
 if(o.yelek){boya([[6.4,72],[8.4,58],[13,54.2],[20.6,51.2],[24.4,48.6],[27.4,54],[31.4,60],[32,72]],'yelek',.08);boya([[60,72],[58,58],[53,54.2],[45.6,51.2],[41.6,48.8],[39.4,54],[35.6,60],[35.2,72]],'yelek',-.04);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(T.m[i]!='yelek'||T.v[i]!=T.v[i])continue;const e=y+Math.abs(x-33)*.02;if(e>=60&&e<63||(x>=15&&x<18||x>=49&&x<52)&&y<61)T.m[i]='serit'}}
 if(o.bag&&!o.yelek&&!o.onluk){boya([[14.4,53.4],[19.4,51.4],[21.4,58],[21.8,72],[16.6,72],[16.4,60]],'canta',.04);boya([[46.6,51.2],[51.4,53],[50,60],[49.8,72],[45,72],[45.4,58]],'canta',-.08);T.damga(['aa','aa'],kd?20:18,60,{a:['metal',1]})}
 if(o.scarf){boya([[17.6,51],[19.6,45.6],[25,43.4],[33,46.6],[40.4,43.8],[45.8,46],[47.4,51.4],[42.6,56],[33.4,58],[23.6,56.6]],'atki',.04);B.cizgi([[19.6,50],[26,53],[34,54],[41.4,52],[46.4,49]],'atki',1);B.cizgi([[21,47],[27,49.8],[34,51],[41,48.6]],'atki',2);B.cizgi([[23,54.6],[30,56],[38,55.6]],'atki',2);boya([[35.6,54],[42.6,53],[45.6,70],[37.4,70]],'atki',-.04);B.cizgi([[39.4,56],[41,68]],'atki',1);B.cizgi([[42,57],[43.6,68]],'atki',2)}
 return ustK}
// kumaş ışığı: omuz üstü aydınlık, çene altı ve sağ yan gölgede, hafif kıvrımlar
function kumasIsik(o){const kd=o.kadin?.86:1,no=(o.no||0);return(x,y)=>{const X=(x+.5-33)/kd,Y=y+.5,a=Math.abs(X),sil=a<8?49:49+Math.pow((a-8)/22,1.5)*9.4,d=Math.max(0,Y-sil);
  let v=.5-X*.0062+.2*Math.exp(-d/2.4)-.03*Math.max(0,d-4)*.35;
  v+=gz(X,Y,1.5,51.5,9,3.4,-.24);v+=hat(X,Y,[-20,60],[-18,70],1.7,-.14)+hat(X,Y,[20.4,60],[18.6,70],1.9,-.16)+(X>21?-.08:0);
  v+=hat(X,Y,[-15,55],[-7,62],1.3,.09)+hat(X,Y,[-12.6,56],[-5,63.6],1.2,-.09)+hat(X,Y,[14,55.6],[7,63],1.3,-.1)+hat(X,Y,[16,56],[10,63.4],1.1,.06);return v}}
// ================= SAÇ =================
function sacArka(T,o){if(o.hijab){T.alan(cift([[32,6],[39,7],[44,11],[45.6,18],[45.4,28],[43.6,36],[39.6,42],[32,45]]),'ortu',1);return}const Q=SAC[o.sac]||SAC['Kısa'],H=T.gor(HF,KB),kapali=o.cap||o.bere||o.kasket;let no=40;
 for(const p of Q.arka)H.alan(p,'sac',(x,y)=>[1,2,2,1,2,3,2][(x+(y>>4))%7]);
 if(Q.kuyruk){H.tutam([[18,14],[10,18],[7.4,28],[9.4,40],[13,50],[10.6,57]],[5,8,10,9.4,7,1],'sac',{no:51});H.tutam([[17,15],[12.6,21],[11.6,31],[14,42],[15.4,49]],[3,5,5.6,4.6,1],'sac',{koyu:1,no:52});H.alan([[14.6,12.6],[18.6,11.2],[19.6,15.4],[16,17.2]],'toka',3)}
 if(Q.topuz&&!kapali){H.tutam([[18.4,11],[18.2,6.8],[23.4,4.1],[29.4,5.2],[31.2,9.6]],[5,6.6,7,6.6,5],'sac',{no:61});H.tutam([[20.6,10.4],[24.6,7.6],[29,9.6]],[3,4.6,2],'sac',{no:62,koyu:1});H.cizgi([[18.4,12.6],[24.6,11.4],[31.6,10.6]],'toka',4);H.cizgi([[18.6,13.6],[24.6,12.6],[31.6,11.8]],'toka',2)}
 T.kontur('sac',0)}
function sacOn(F,o){const Q=SAC[o.sac]||SAC['Kısa'],kapali=o.cap||o.bere||o.kasket,T=F.gor(HF,KB);
 if(o.hijab){const dis=F.msk(cift([[32,3.6],[38.6,4.6],[44,9],[46.7,15.6],[47,24],[46.2,32],[44.4,38],[42.6,42],[46.4,45.6],[49,50.4],[46.6,54.6],[40,57.2],[32,58]])),ic=F.msk(cift([[32,12.6],[37.4,13.2],[41,16],[42.7,20.8],[43,26.4],[42.1,31.6],[39.5,36.4],[35.8,40.2],[32,41.6]])),k=dis.map((v,i)=>v&&!ic[i]?1:0);
  F.yuzey(k,'ortu');const L=(p,t)=>F.cizgi(p,'ortu',t);
  L([[21,27],[20.8,20],[23,14.6],[28,11],[34,10.4],[40,12.4],[43.4,17.4],[44.4,24]],2);L([[22,33],[25,39],[29,43.4],[34,44.6],[39,42],[42.4,36.4]],1);L([[19.4,35],[22.4,41.4],[28,46.6],[36,50],[45,52]],1);L([[17,51],[24,48.8],[32,50.4],[40,55.4]],2);L([[18.4,54.6],[26,53],[34,55.4]],1);
  L([[19,17],[22,10.6],[28,6.8]],4);L([[20,18.6],[23,12.4],[28.4,8.8]],4);L([[20.4,37],[24,43],[30,47]],4);L([[45.4,14],[46,22],[45.2,31]],2);
  F.cizgi([[22.6,20],[24.4,15.8],[28,13.4],[32,12.6],[36,13.4],[39.6,15.8],[41.4,20]],'iki',3);return}
 const L=new Tuval(),V=L.gor(HF,KB);let no=1;
 V.alan(Q.on,'sac',2,{kontur:false});
 if(Q.bukle){const B=[[18,30.6,3],[48.6,28,2.8],[16.4,25.4,3.4],[49.6,22.4,3.2],[16,19.4,3.6],[49,16.4,3.6],[18,13.4,3.8],[46,10.8,3.8],[22,8.6,3.8],[41.4,7.2,3.8],[27.6,6.2,3.7],[34.4,5.6,3.7],[20.4,24.4,3.2],[20,18.6,3.6],[46.2,22,3.2],[45.2,16.4,3.5],[24,13.6,3.8],[40.6,12,3.8],[29.6,11.4,3.8],[35,10.8,3.7],[24,19.6,3.4],[41.8,18.4,3.4],[28.6,17,3.6],[37,16.4,3.6],[32.8,16.2,3.5],[20,29,2.8],[45.8,26.4,2.6]];
  B.forEach(([bx,by,br],q)=>{const[x,y]=HF([bx,by]),r=br*KB*1.04;for(let yy=Math.floor(y-r-1);yy<=y+r+1;yy++)for(let xx=Math.floor(x-r-1);xx<=x+r+1;xx++){const dx=xx+.5-x,dy=yy+.5-y,d=Math.hypot(dx,dy);if(d>r)continue;const l=(-dx*.6-dy*.8)/r;let c=l>.45?4:l>-.15?3:2;const a=Math.atan2(dy,dx)+q*1.7,sp=(d*1.25+a*.62)%2;if(sp>1.3)c-=1;if(l>.5&&sp<.6&&hs(q,3)>.45)c=5;if(d>r-.9&&l<.3)c=1;if(x>41)c-=.6;L.px(xx,yy,'sac',Math.max(1,Math.round(c)))}})}
 else for(const[p,w,q]of Q.t)V.tutam(p,w,'sac',{...q,no:no++});
 if(Q.kisa)for(let y=2;y<34;y++)for(let x=12;x<52;x++){const i=y*N+x;if(L.m[i]=='sac'){const l=-(x-32)*.05-(y-12)*.03,h=hs(x*3+(y>>1),y+7);L.t[i]=Math.max(1,Math.min(4,Math.round(2.6+l+(h<.3?-1:h>.8?1:0))))}}
 if(Q.orgu)for(const[x0,yn]of[[17.4,0],[48,1]]){for(let k=0;k<5;k++){const[x,y]=HF([x0+(k%2?.8:-.8)+(yn?k*.3:-k*.3),37+k*4.6]),r=[3.9,3.8,3.6,3.3,2.9][k]*KB,ry=3.1*KB;for(let yy=Math.floor(y-4);yy<=y+4;yy++)for(let xx=Math.floor(x-r-1);xx<=x+r+1;xx++){const dx=(xx+.5-x)/r,dy=(yy+.5-y)/ry,d=Math.hypot(dx,dy);if(d>1.02)continue;const l=-dx*.6-dy*.7,st=Math.floor((dx*(k%2?1:-1)+dy)*2.2+9)%2;L.px(xx,yy,'sac',Math.max(1,Math.min(5,(d>.78&&l<.25?1:l>.3?4:l>-.2?3:2)+(st?0:-1)+(l>.5?1:0)-(yn&&l<.5?1:0))))}}
  const[tx,ty]=HF([x0+(yn?1.2:-1.6),59.6]);for(let k=0;k<2;k++)for(let x=-2;x<=1;x++)L.px(Math.round(tx+x),Math.floor(ty)+k,'toka',k?2:4);V.tutam([[x0+(yn?1.4:-1.4),61.6],[x0+(yn?1.6:-1.8),68]],[4.6,3],'sac',{koyu:yn,no:70+yn})}
 if(kapali)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(L.m[y*N+x]=='sac'&&y<(o.bere?13:14))L.m[y*N+x]=null;
 L.temizle('sac');L.kontur('sac',0,{disari:q=>q!='sac'});for(let y=0;y<12;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(L.m[i]=='sac'&&(y==0||!L.m[i-N])&&!L.m[i-1]&&!L.m[i+1]&&!Q.sivri)L.m[i]=null}for(let i=0;i<N*N;i++)if(L.m[i]){F.m[i]=L.m[i];F.t[i]=L.t[i];F.v[i]=NaN}
 const C=(p,m,v)=>F.yuzey(cift(p),m,v||0),iki=(p,m,t)=>{for(const s of[0,1])F.gor(([x,y])=>s?[64-x,y]:[x,y],1).cizgi(p,m,t)};
 if(o.cap){C([[32,.8],[38.6,1.6],[43.6,5],[46.3,10],[46.8,15],[40,13.4],[32,13]],'sapka');iki([[26,1.8],[23,7],[22.6,13.6]],'sapka',2);F.cizgi([[32,1.4],[32,13]],'sapka',2,{egrisel:false});F.alan([[30,-.2],[34,-.2],[34,1.8],[30,1.8]],'sapka',4,{egrisel:false});
  C([[32,11.8],[39,12.4],[45,13.8],[48.6,16.6],[47,18.4],[41,16.4],[32,15.6]],'sapka',-.06);F.cizgi([[20,14.4],[26,13.2],[32,12.8],[37,13.2]],'sapka',4);if(o.yelek)F.damga(['.aa.','abba','.aa.'],30,6,{a:['metal',1],b:['metal',2]})}
 if(o.kasket){C([[32,1.6],[40,2.2],[46.4,5.6],[49,10.4],[47.4,14.4],[40,13.2],[32,12.8]],'kasket');iki([[17.4,12],[22,8],[28,6.4]],'kasket',2);F.cizgi([[19,9],[23,5.4],[29,3.6]],'kasket',4);C([[32,11.8],[39.4,12.2],[45,13.6],[46.4,16.4],[39.6,15.6],[32,15.2]],'kasket',-.14);F.cizgi([[20,14.2],[26,13.4],[33,13]],'kasket',3)}
 if(o.bere){C([[32,-.2],[38.6,.8],[43.8,4.8],[46,10.4],[46.4,13],[32,11]],'sapka');for(const p of[[[23.4,10],[24,5],[27.6,1]],[[28,9.6],[28.6,5],[30,.8]]])iki(p,'sapka',2);C([[32,8.8],[40,9.2],[46.8,10.8],[47.2,16],[40.4,14.8],[32,14.4]],'sapka',.1);for(let x=17;x<48;x+=3)F.cizgi([[x,9.4+Math.abs(x-32)*.09],[x,14.2+Math.abs(x-32)*.1]],'sapka',x>38?1:2,{egrisel:false,yalniz:'sapka'})}
 if(o.pin&&!kapali)F.damga(['..a..','.aba.','abbba','.aba.','..a..'],20,11,{a:['metal',1],b:['metal',2]})}
// ================= YÜZ =================
function yuzTaban(T,o){
 // kulaklar (uzun saç ve örtü üstünü kapatır)
 for(const s of[0,1]){const A=T.gor(([x,y])=>s?[64-x,y]:[x,y],1);A.alan([[17.8,23.6],[19.4,22],[21.6,23],[22,28],[21,31],[19.2,30.4],[17.8,27]],'ten',3);A.cizgi([[19.6,24.6],[20.4,26],[19.8,28.6]],'ten',s?1:2)}
 const k=T.alan(cift(kis(YUZ[o.yuz])),'ten',3),ic=i=>k[i]&&T.t[i]>0,kn=(i,d)=>{for(const j of d)if(k[i+j]&&T.t[i+j]==0)return true;return false};
 // kenar gölgesi: solda ince, sağda iki piksel
 const E=[];for(let y=9;y<46;y++)for(let x=18;x<46;x++){const i=y*N+x;if(!ic(i))continue;const sag=x>=32,d1=kn(i,[1,-1,N]),d2=sag&&(k[i+2]&&T.t[i+2]==0);if(d1&&(sag||y>25)||d2&&y>20&&y<40)E.push(i)}for(const i of E)T.t[i]=2;
 if(o.kadin||o.genc)for(const[x,y]of[[23,29],[24,29],[25,29],[24,30],[25,30],[38,29],[39,29],[40,29],[38,30],[39,30]]){const i=y*N+x;if(T.m[i]=='ten'&&T.t[i]==3)T.m[i]='allik'}
 if(o.yasli)for(const p of[[[23,26.4],[24.6,27.2],[27,27]],[[27.4,31.4],[26,33.4],[25.8,35.4]],[[27,12.6],[32,12],[37,12.6]]])for(const s of[0,1])T.gor(([x,y])=>s?[64-x,y]:[x,y],1).cizgi(p,'ten',2,{yalniz:'ten'})}
const ters=r=>[...r].reverse().join('');
const SAGA={k:['..llll..','.DDDDD..','DDDDDDD.','.bbIPIDD','.WWJPID.','.WWJJJ..','...pp...'],e:['..llll..','.DDDDDD.','.bbIPID.','.WWIPJ..','.WWJJJ..','...pp...','........']};
// konuşma kodu (100 ve üstü): açıklık, genişlik, özel dudak, baş eğme, kaş kaldırma. Kodu agiz53 üretir
const kodAc=(a,en=3)=>a>=100?{o:Math.min(en,a-100&3),w:(a-100>>2&3)-1,z:a-100>>4&3,bas:a-100>>6&1,kas:a-100>>7&1}:null;
function ifadeCiz(T,o,ifade,agiz,kapali){const c=o.kadin?'k':'e',Q=kodAc(agiz,ifade=='uzgun'?2:3),g=G[c][kapali?'kapali':ifade=='normal'&&o.yasli&&c=='e'?'yasli':ifade]||G[c].normal,a=Q?(Q.o||Q.w||Q.z?konusAgzi(c,ifade,Q.o,Q.w,Q.z):(A[c][ifade]||A[c].normal)[0]):(A[c][ifade]||A[c].normal)[agiz||0],b=BURUN[o.burun],
  P={D:['kapak',0],l:['kapak',1],W:['goz',3],b:['goz',4],I:['goz',1],J:['goz',2],P:['goz',0],H:['goz',5],p:['ten',2]};
 if(o.cil)for(const[x,y]of[[23,29],[25,28],[26,30],[28,29],[35,29],[37,30],[38,28],[40,29]]){const i=y*N+x;if(T.m[i]=='ten'||T.m[i]=='allik'){T.m[i]='ten';T.t[i]=2}}
 T.damga(b[2],b[0],b[1],{1:['ten',1],2:['ten',2],4:['ten',4]});
 // sakal ve bıyık
 const sk=o.sakalR?'sakal':'sac',by=o.mous||o.beard;
 if(o.beard){const k=T.msk(cift([[32,31],[36,31.6],[39.4,32],[41.6,30.4],[42.8,27],[44.6,26],[45,31.4],[44.2,36.4],[42,40.4],[37.8,43.2],[32,44]])),bos=T.msk(cift([[32,33.4],[35.4,33.6],[36.6,35],[35.4,36.6],[32,37]]));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!k[i]||bos[i])continue;const e=!k[i+N]||!k[i-1]||!k[i+1],ust=!k[i-N],q=(x*2+y+((y>>1)%2)*3)%7;T.px(x,y,sk,e&&y>30?0:ust?2:q==0?1:q==3&&x<38&&y<43?4:x>39?2:3)}}
 if(by){const k=T.msk(cift(o.beard?[[32,31.2],[35.4,31.2],[38.4,32.2],[39.6,34.2],[36.4,34],[32,33.6]]:[[32,31.2],[35,30.8],[38.6,31.6],[41,33.4],[42,35.6],[39,35.6],[36,34.6],[32,34]]));
  for(let y=28;y<40;y++)for(let x=18;x<46;x++){const i=y*N+x;if(!k[i])continue;const alt=!k[i+N],us=!k[i-N],or=Math.abs(x-31.5);T.px(x,y,sk,alt?0:us?(x<32?4:3):or<1?1:(x+y)%3==0?2:3)}}
 // gözler
 const sag=ifade=='dusunceli'&&!kapali?SAGA[c]:g.map(ters),y0=o.kadin?20:21;T.damga(g,21,y0,P);T.damga(sag,35,y0,P);
 // kaşlar
 const ki=kapali?'normal':ifade,K1=(KASLAR[c][ki]||KASLAR[c].normal),ky=(o.kadin?17:16)-({mutlu:1,saskin:2,dusunceli:1}[ki]||0)-(Q&&Q.kas&&ki!='saskin'&&ki!='kizgin'?1:0),KP={K:['kas',0],k:['kas',1]};
 T.damga(K1,21,ky,KP);T.damga(K1.map(ters),35,ky+(ki=='dusunceli'?1:0),KP);if(o.kas=='gur'&&ki!='kizgin')for(const s of[0,1])T.damga(['.kKKk.'],s?37:21+1,ky-1,KP);
 // ağız
 T.damga(a,27,by?33:32,{M:['agiz',0],m:['agiz',1],L:['agiz',2],D:['agiz',3],t:['agiz',4],V:['agiz',5],v:['agiz',6],2:o.beard?0:['ten',2]});
 // ağız iyice açılınca çene bir piksel iner
 if(Q&&Q.o>1)for(let y=N-1;y>(by?33:32)+Q.o+2;y--)for(let x=0;x<N;x++){const i=y*N+x;T.m[i]=T.m[i-N];T.t[i]=T.t[i-N];T.v[i]=T.v[i-N]}
 // gözlük: cam hafif açılır
 if(o.sun)for(const s of[0,1]){const Q=T.gor(([x,y])=>s?[64-x,y]:[x,y],1);Q.alan([[20,21],[29.6,21.4],[29.4,25.6],[27,28],[23,28],[20.4,25.4]],'cam',1);Q.cizgi([[29,22],[32,22]],'cam',0,{egrisel:false});for(const[x,y]of[[22,22],[23,22],[22,23]])T.px(s?x+14:x,y,'cam',2)}
 else if(o.glasses){T.camlar=T.camlar||[];const cer=(x0,y0,x1,y1)=>{for(let x=x0+1;x<x1;x++){T.px(x,y0,'gozluk',0);T.px(x,y1,'gozluk',0)}for(let y=y0+1;y<y1;y++){T.px(x0,y,'gozluk',0);T.px(x1,y,'gozluk',0);for(let x=x0+1;x<x1;x++)T.camlar.push(y*N+x)}};cer(20,21,29,27);cer(34,21,43,27);T.cizgi([[30,23],[34,23]],'gozluk',0,{egrisel:false})}}
// yüz tipi ve burun: künyede yazmıyorsa renklerden sabit bir seçim (oyuncuda hep aynı)
function varsay(o){o={...o};if(o.hijab)o.kadin=true;if(o.kadin==null)o.kadin=!!(o.skirt||o.kirpik);const q=[...String(o.skin)+o.hair+o.top].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7),sec=(L,k)=>L[o.sabit?0:Math.floor(hs(q&65535,k)*L.length)];
 if(!o.yuz)o.yuz=o.yasli?'yasli':sec(o.kadin?['kadin','yuvarlak','kuzun']:['oval','kose','uzun','yuvarlak'],3);if(!o.burun)o.burun=sec(o.kadin?['ince','kalkik','uzunca']:['duz','kemerli','genis','duz'],9);return o}
const IN=3;// baş katmanlarının aşağı kayması
// kulaklık: bant saçın, şapkanın ya da örtünün tepesine oturur, kapaklar kulağı örter. Ayrı katmandır, en üste biner
function kulaklik(F,Y,S){const K=new Tuval(),L=[];
 for(let x=26;x<39;x++){let y=0;while(y<30&&!F.m[y*N+x]&&!Y.m[y*N+x])y++;L.push(y)}
 const t=Math.max(.2,L.sort((a,b)=>a-b)[6]+IN-2.6);
 const d=K.msk(cift([[32,t],[35.6,t+.2],[39.8,t+1.3],[45.6,t+5.6],[48.8,t+12.6],[49.6,26],[49.4,30],[32,30]])),i=K.msk(cift([[32,t+4.1],[35.2,t+4.3],[38.6,t+5.2],[43,t+8.6],[45.4,t+14],[46.2,26],[46.2,31],[32,31]]));
 K.yuzey(d.map((v,q)=>v&&!i[q]?1:0),'kul',.1);
 for(const s of[0,1]){const Q=K.gor(([x,y])=>s?[64-x,y]:[x,y],1);
  Q.yuzey([[18.4,23.6],[21.4,23.6],[22.8,26.4],[22.8,31],[21.4,33.8],[18.4,33.8]],'yastik',0);
  Q.yuzey([[13.6,26],[15,23.2],[17.6,22.2],[19.6,23.4],[20,28.6],[19.6,33.8],[17.6,35],[15,34],[13.6,31.2]],'kul',s?.13:.02);
  Q.cizgi([[16.6,25.6],[16.2,28],[16.6,31.4]],'kul',s?1:3)}
 K.isikla(['kul','yastik'],(x,y)=>.5-(x-32)/17*.22-(y-24)/20*.2,.1);
 // bandın saça düşen gölgesi
 for(let x=14;x<50;x++){let y=0;while(y<24&&!K.m[y*N+x])y++;while(y<24&&K.m[y*N+x])y++;const q=(y-IN)*N+x;if(y<24&&F.m[q]&&F.t[q]>1)F.t[q]--}
 // bandın dışında kalan küçük saç kırıntıları silinir; topuz ve uzun saç gibi büyük parçalar kalır
 const g=new Uint8Array(N*N),sac=q=>q>=IN*N&&q<N*N&&!K.m[q]&&!d[q]&&(F.m[q-IN*N]||S.m[q-IN*N]);
 for(let q=0;q<N*N;q++)if(!g[q]&&sac(q)){const Q=[q];g[q]=1;for(let k=0;k<Q.length;k++)for(const e of[1,-1,N,-N])if(!g[Q[k]+e]&&sac(Q[k]+e)){g[Q[k]+e]=1;Q.push(Q[k]+e)}
  if(Q.length<36)for(const e of Q)F.m[e-IN*N]=S.m[e-IN*N]=null}
 return K}
const bindir=(T,L,dy)=>{for(let y=N-1;y>=0;y--)for(let x=0;x<N;x++){const j=(y-dy)*N+x;if(y-dy<0||!L.m[j])continue;const i=y*N+x;T.m[i]=L.m[j];T.t[i]=L.t[j]}};
function hazirla(o){o=varsay(o);const S=new Tuval(),B=new Tuval(),Y=new Tuval(),F=new Tuval();sacArka(S,o);govde(B,o);B.isikla(['ust','kol','iki','kravat','onluk','yelek','serit','canta','atki'],kumasIsik(o),.13);
 B.isikla(['boyun'],(x,y)=>{const d=y-45.5,a=Math.abs(x-31.5);return d<2.6-a*.12?.1:x>32+(y-46)*.3||d<4?.3:.55},0);
 yuzTaban(Y,o);sacOn(F,o);F.isikla(['ortu','sapka','kasket'],(x,y)=>{const nx=(x-32)/17,ny=(y-(y>44?60:22))/20;return .5-nx*.24-ny*.2+(y>44?gz(x,y,33,47,9,2.4,-.2):0)},.12);
 // öndeki saçın yüze düşen gölgesi
 const gl=[];for(let y=1;y<N;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if((Y.m[i]=='ten'||Y.m[i]=='allik')&&Y.t[i]>1&&!F.m[i]){if(F.m[i-N])gl.push([i,Y.t[i]==2?1:2]);else if(y>1&&F.m[i-2*N]&&y<18||F.m[i-1]&&x>31||F.m[i+1]&&x>31)gl.push([i,Math.min(2,Y.t[i])])}}for(const[i,t]of gl){Y.t[i]=t;if(Y.m[i]=='allik')Y.m[i]='ten'}
 const K=o.phones?kulaklik(F,Y,S):null,arka=dy=>{const A=new Tuval();bindir(A,S,IN+dy);bindir(A,B,0);return A};return{o,A:arka(0),A1:arka(1),Y,F,K,R:palet(o)}}
function kur(H,ifade,agiz,kapali){const e=kodAc(agiz)?.bas||0,{o,Y,F,K,R}=H,A=e?H.A1:H.A,T=new Tuval(),Z=new Tuval();T.m=A.m.slice();T.t=A.t.slice();Z.m=Y.m.slice();Z.t=Y.t.slice();ifadeCiz(Z,o,ifade||'normal',agiz||0,kapali);bindir(T,Z,IN+e);bindir(T,F,IN+e);if(K)bindir(T,K,e);const C=T.cikti(R);if(Z.camlar)for(const j of Z.camlar){if(F.m[j]||K&&K.m[j+IN*N])continue;const i=(j+(IN+e)*N)*4,q=[226,220,250];for(let k=0;k<3;k++)C[i+k]=Math.round(C[i+k]*.8+q[k]*.2)}return C}
const portre=(o,i,a,k)=>kur(hazirla(o),i,a,k);
module.exports={portre,hazirla,kur};
