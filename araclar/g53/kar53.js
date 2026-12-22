const {rampa,ten}=require('./renk'),Z=require('./parca');
const kar=(a,b,t)=>a.map((v,i)=>Math.round(v*(1-t)+b[i]*t));
const hs=(a,b)=>{let t=(a*374761393+b*668265263)|0;t=Math.imul(t^t>>>13,1274126177);return((t^t>>>16)>>>0)/4294967296};
const sayi=c=>parseInt(String(c||'#777777').slice(1),16)||0;
function palet(o){
 const h=rampa(o.hair||'#573325'),t=rampa(o.top||'#297387'),p=rampa(o.pants||'#454474'),a=rampa(o.shoe||'#f0f0f0'),n=ten(o.skin||'#edb58d'),y=rampa(o.goz,{lo:.42,doy:1.5}),c=rampa(o.ikinci),k=rampa(o.sleeve||o.top||'#297387'),tk=rampa(o.toka||'#ff6860');
 const P={a:h[0],b:h[1],c:h[2],d:h[3],e:h[4],f:h[5],u:t[0],v:t[1],w:t[2],x:t[3],y:t[4],z:t[5],5:p[0],6:p[2],7:p[3],8:p[4],9:a[0],',':a[2],';':a[3],':':a[4],o:n[0],n:n[1],s:n[2],S:n[3],T:n[4],
  1:k[0],2:k[2],3:k[3],4:k[4],K:kar(h[0],[26,14,30],.5),W:[255,253,246],I:y[1],J:y[3],B:kar(n[3],[255,92,108],.5),M:kar(n[1],[170,40,60],.42),m:kar(n[2],[226,92,92],.42),p:c[2],P:c[3],Q:c[4],r:tk[2],R:tk[3],E:tk[4],Y:[255,214,102]};
 P.ten={...P,1:n[0],2:n[2],3:n[3],4:n[4]};P.uzak={...P,1:k[0],2:k[1],3:k[2],4:k[3]};P.uzakTen={...P,1:n[0],2:n[1],3:n[2],4:n[3]};return P}
const renkP=(c,ek)=>{const r=rampa(c);return{g:r[0],G:r[2],H:r[3],L:r[4],Y:[255,214,102],1:r[0],2:r[2],3:r[3],4:r[4],...ek}};
// hücre: 512 renk (ya da null)
const bos=()=>new Array(512).fill(null);
function koy(C,q,P,dy,dx){if(!q)return;const y0=q[0]+(dy||0),L=q[1];dx=dx||0;for(let r=0;r<L.length;r++){const y=y0+r;if(y<0||y>31)continue;const s=L[r];for(let x=0;x<16;x++){const c=P[s[x]],X=x+dx;if(c&&X>=0&&X<16)C[y*16+X]=c}}}
// üç çeyrek görünüş: ayrıntılar yöne doğru 1 piksel kayar, siluet aynı kalır
function kaydir(C,y0,y1,ek){for(let y=y0;y<y1;y++){let L=-1,R=-1;for(let x=0;x<16;x++)if(C[y*16+x]){if(L<0)L=x;R=x}if(R-L<4)continue;for(let x=R-1;x>(ek&&y<22?Math.max(L+1,ek):L+1);x--)C[y*16+x]=C[y*16+x-1]}return C}
const ust=(A,B)=>{for(let i=0;i<512;i++)if(B[i])A[i]=B[i];return A};
// baş: yüz, aksesuar, saç, şapka (16×32 hücre)
function basHucre(o,P,d,f,H0){
 const yon=d<2?'on':d==2?'yan':'arka',K=bos();
 koy(K,Z.Y[yon],P,H0);if(yon=='on'&&o.agiz)koy(K,Z.Y.agiz[o.agiz],P,H0);if(f==4&&yon!='arka')koy(K,Z.Y[yon+'Kapali'],P,H0);
 if(o.kirpik&&yon=='on'&&f!=4){const yy=(H0+7)*16;K[yy+4]=P.K;K[yy+11]=P.K}
 if(yon!='arka'){if(o.beard)koy(K,Z.A.sakal[yon],P,H0);if(o.mous)koy(K,Z.A.biyik[yon],P,H0);
  if(o.glasses)koy(K,Z.A.gozluk[yon],{g:kar(typeof o.glasses=='string'?rampa(o.glasses)[2]:[70,70,100],[150,160,192],.42)},H0);if(o.sun)koy(K,Z.A.gunes[yon],{g:[30,22,38],G:[52,44,74],L:[150,170,220]},H0)}
 const sac=o.hijab?'ortu':Z.H[o.sac]?o.sac:'Kısa',Hs=Z.H[sac],sapka=o.cap?'sapka':o.bere?'bere':o.kasket?'kasket':null;
 if(sapka&&!o.hijab){const uzun=/Uzun|Orta|Örgü|kuyruğu/.test(sac),Hh=Hs[yon];if(uzun){const k=sapka=='bere'?7:6;koy(K,[Hh[0]+Math.max(0,k-Hh[0]),Hh[1].slice(Math.max(0,k-Hh[0]))],P,H0)}else koy(K,Z.S[sapka=='bere'?'berealt':'sapkaalt'][yon],P,H0);koy(K,Z.S[sapka][yon],{...P,...renkP(o.cap||o.bere||o.kasket)},H0)}
 else koy(K,Hs[yon],P,H0);
 if(o.pin&&yon!='arka')koy(K,Z.A.pin[yon],{Y:[255,214,92]},H0);
 if(o.phones)koy(K,Z.A.kulak[yon],renkP(typeof o.phones=='string'?o.phones:'#ffcf4a'),H0);
 return d==1||d==3?kaydir(K,0,32):K}
// gövde: bacak, üst, kol, çanta, atkı. bin=true sürüş için kolsuz ve bacaksız
function govdeHucre(o,P,d,adim,ky,bin){
 const yon=d<2?'on':d==2?'yan':'arka',yap=o.ince?'ince':'genis',tisort=o.giy=='tisort',G=bos();
 const kolCiz=(Q,uzak)=>{if(tisort){koy(G,[Q[0],Q[1].slice(0,3)],uzak?P.uzak:P,ky);koy(G,[Q[0]+3,Q[1].slice(3)],uzak?P.uzakTen:P.ten,ky)}else koy(G,Q,uzak?P.uzak:P,ky)};
 const kolD=Z.K[yap][yon=='yan'?'yan':'on'],bagP=o.bag&&renkP(o.bag);
 if(!o.etek&&!bin)koy(G,Z.B[yap][yon][adim],P);
 if(yon=='yan'){if(adim&&!bin)kolCiz(kolD[adim],true);if(bagP)koy(G,Z.C.yan,bagP,ky)}
 koy(G,Z.G[yon],P,ky);const D=Z.D[o.giy];if(D){koy(G,D[yon],P,ky);if(o.print&&D.desen&&yon=='on')koy(G,D.desen,P,ky)}
 if(o.kravat&&yon=='on'){const q=rampa(o.kravat);koy(G,Z.D.kravat.on,{R:q[3],r:q[1]},ky)}
 if(o.yelek)koy(G,Z.D.yelek[yon],{...renkP(o.yelek),5:[238,242,248]},ky);if(o.onluk&&yon!='arka')koy(G,Z.D.onluk[yon],renkP(o.onluk),ky);
 const Et=o.hijab?Z.EU:Z.E;if(o.etek)koy(G,bin?[Et[yon][0][0],Et[yon][0][1].slice(0,5)]:Et[yon][adim],P);
 if(bagP&&yon=='on')koy(G,Z.C.on,bagP,ky);if(bagP&&yon=='yan')koy(G,Z.C.yanAski,bagP,ky);
 if(o.onluk&&yon=='arka')koy(G,Z.D.onluk.arka,renkP(o.onluk),ky);
 if(!bin)kolCiz(kolD[yon=='on'?adim:adim?3-adim:0],false);
 if(bagP&&yon=='arka')koy(G,Z.C.arka,bagP,ky);
 if(o.scarf)koy(G,Z.A.atki[yon],{...P,...(r=>({u:r[0],v:r[1],w:r[2],x:r[3],y:r[4],z:r[5]}))(rampa(o.scarf))},ky);
 return d==1||d==3?kaydir(G,0,32,5):G}
function hucre(o,P,d,f){// d: 0 ön, 1 ön çapraz, 2 yan, 3 arka çapraz, 4 arka
 const adim=f==1?1:f==3?2:0,ky=(o.ince?1:0)+(adim?1:0);
 return ust(govdeHucre(o,P,d,adim,ky),basHucre(o,P,d,f,2+ky))}
// ---- sürüş: 24×40 hücre (üstte 8 satır saç payı), koordinatlar araç hücresiyle aynı ----
// Sürücü iki kattır: alt (aracın ön katmanının arkasında kalan uzuvlar) ve üst (gövde, yakın kol ve bacak, baş)
const BIN={
 b:[ // kalça, omuz ve el noktaları: [sol, sağ] ya da [uzak, yakın]
  {L:3,dx:4,bx:4,kalca:[[10,19.5],[14,19.5]],ayak:[[9,[27,24,26,28.4]],[15,[26,28.4,27,24]]],diz:[-1,1],omuz:[[7.6,14.4],[15.6,14.4]],el:[[8.6,20.6],[15.4,20.6]],dirsek:[-1,1],bacakUst:0,kolUst:1},
  {L:3,dx:3,bx:5,kalca:[[12.5,19.5],[9,20]],merkez:[[14,25],[11.5,26]],omuz:[[15.5,14],[7.5,14.5]],el:[[18.4,17.8],[14.6,20.2]],dirsek:[1,1]},
  {L:3,dx:2,bx:5,egim:.3,kalca:[[9.6,19.6],[9.6,19.6]],merkez:[[12.4,25],[12.4,25.4]],omuz:[[12.6,14],[11.8,14]],el:[[18,16.2],[17.6,16.8]],dirsek:[1,1]},
  {L:3,dx:3,bx:4,kalca:[[12.6,19.5],[9.5,20]],merkez:[[14.5,24.4],[12,26]],omuz:[[15.6,14],[7.8,14.4]],el:[[18.6,17.4],[9,19]],dirsek:[1,-1],elGizli:1},
  {L:3,dx:4,bx:4,kalca:[[10,20],[14,20]],ayak:[[9,[26,28.4,27,24]],[15,[27,24,26,28.4]]],diz:[-1,1],omuz:[[7.6,14.4],[15.6,14.4]],el:[[7.2,18.4],[16,18.4]],dirsek:[-1,1],bacakUst:0,kolUst:1,elGizli:1}],
 s:[
  {L:2,dx:4,bx:4,omuz:[[7.6,15.4],[15.6,15.4]],el:[[8.8,19.4],[15,19.4]],dirsek:[-1,1]},
  {L:2,dx:3,bx:4,omuz:[[15.2,15],[7.5,15.4]],el:[[18.2,17.2],[12.8,19.4]],dirsek:[1,1]},
  {L:2,dx:2,bx:3,omuz:[[10.4,15],[9.8,15]],el:[[16.4,16.6],[16,17.2]],dirsek:[1,1]},
  {L:2,dx:3,bx:4,omuz:[[15.4,15],[7.6,15.4]],el:[[18,16.8],[8.6,20]],dirsek:[1,-1],elGizli:1},
  {L:2,dx:4,bx:4,omuz:[[7.6,15.4],[15.6,15.4]],el:[[7.2,19.4],[16,19.4]],dirsek:[-1,1],elGizli:1}]};
function binisHucre(o,P,d,f,sc){
 const Q=BIN[sc?'s':'b'][d],A=new Array(960).fill(null),U=new Array(960).fill(null),yan=d>0&&d<4;
 const nk=(C,x,y,c)=>{y+=8;if(c&&x>=0&&x<24&&y>=0&&y<40)C[y*24+x]=c};
 const tasi=(C,H,dx,dy,egim)=>{for(let y=0;y<32;y++)for(let x=0;x<16;x++){const c=H[y*16+x];if(c)nk(C,x+dx+(egim?Math.round(Math.max(0,22-y)*egim):0),y+dy,c)}};
 // iki parçalı uzuv: a-b-c noktaları, r yarıçap, t1/t2 ton dörtlüleri [kontür, gölge, taban, ışık]
 const uzuv=(C,a,b,c,r,t1,t2)=>{const sg=(x,y,p,q)=>{const vx=q[0]-p[0],vy=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*vx+(y-p[1])*vy)/((vx*vx+vy*vy)||1)));const dx=x-p[0]-vx*t,dy=y-p[1]-vy*t;return[Math.hypot(dx,dy),dx,dy]};
  const x0=Math.floor(Math.min(a[0],b[0],c[0])-r-2),x1=Math.ceil(Math.max(a[0],b[0],c[0])+r+2),y0=Math.floor(Math.min(a[1],b[1],c[1])-r-2),y1=Math.ceil(Math.max(a[1],b[1],c[1])+r+2);
  for(const kat of[0,1])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const s1=sg(x,y,a,b),s2=sg(x,y,b,c),i=s1[0]<=s2[0]?0:1,s=i?s2:s1,t=i?t2:t1;
   if(kat==0){if(s[0]<=r+.95)nk(C,x,y,t[0])}else if(s[0]<=r){const l=-(s[1]*.6+s[2]*.8)/r;nk(C,x,y,l>.35?t[3]:l<-.45?t[1]:t[2])}}};
 const ara=(a,c,l1,l2,yn)=>{const dx=c[0]-a[0],dy=c[1]-a[1],D=Math.min(l1+l2-.01,Math.max(.5,Math.hypot(dx,dy))),q=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-q*q)),ux=dx/(Math.hypot(dx,dy)||1),uy=dy/(Math.hypot(dx,dy)||1);return[a[0]+ux*q+yn*uy*h,a[1]+uy*q-yn*ux*h]};
 const tn=(k,u)=>u?[P[k[0]],P[k[1]].map(v=>Math.round(v*.72)),P[k[1]],P[k[2]]]:[P[k[0]],P[k[1]],P[k[2]],P[k[3]]],alt=o.etek&&!o.hijab?'onST':'5678',kolT=o.giy=='tisort',ky=o.ince?1:0;
 const ayak=(C,x,y,u)=>{x=Math.round(x);y=Math.round(y);const r=yan?['.99999','9:;;;9','999999']:['.999.','9:;,9','99999'];r.forEach((s,j)=>{for(let i=0;i<s.length;i++)nk(C,x-(yan?2:2)+i,y-1+j,u&&s[i]!='9'?P[',']:P[s[i]])})};
 const el=(C,x,y,u)=>{x=Math.round(x);y=Math.round(y);for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++)if(!((i==-1||i==2)&&(j==-1||j==2)))nk(C,x+i-1,y+j-1,i==-1||i==2||j==-1||j==2?P.o:(i+j>1?P.s:u?P.s:P.S))};
 const bacak=(C,i,u)=>{const h=Q.kalca[i];let a;if(Q.ayak)a=[Q.ayak[i][0],Q.ayak[i][1][f]];else{const w=[0,270,180,90][i?f:(f+2)%4]*Math.PI/180;a=[Q.merkez[i][0]+2.9*Math.cos(w)*(d==2?1:.8),Q.merkez[i][1]+2.6*Math.sin(w)]}
  const b=ara(h,[a[0]-(yan?.6:0),a[1]-1.6],4.8,4.8,Q.diz?-Q.diz[i]:1);uzuv(C,h,b,[a[0]-(yan?.6:0),a[1]-1.6],1.25,tn(alt,u),tn(alt,u));ayak(C,a[0],a[1],u)};
 const kol=(C,i,u)=>{const s=Q.omuz[i],h=Q.el[i],b=ara(s,h,3.6,3.6,-Q.dirsek[i]),t1=tn('1234',u),t2=kolT?tn('onST',u):t1;uzuv(C,[s[0],s[1]-(sc?0:0)],b,h,1.05,t1,t2);if(!Q.elGizli||i==0&&yan)el(C,h[0],h[1],u)};
 const Gv=govdeHucre(o,P,d,0,ky,!sc||true),Bs=basHucre(o,P,d,f==9?4:0,2+ky);
 if(sc){// ayakta: bacaklar güverteye basar
  const Bc=bos();if(o.etek){const q=(o.hijab?Z.EU:Z.E)[d<2?'on':d==2?'yan':'arka'][0];koy(Bc,o.hijab?q:[26,q[1].slice(5)],P)}else koy(Bc,Z.B[o.ince?'ince':'genis'][d<2?'on':d==2?'yan':'arka'][0],P);if(d==1||d==3)kaydir(Bc,0,32);
  const ilk=d==0||d==1?A:U;tasi(ilk,Bc,Q.dx,-Q.L);if(yan){kol(A,0,true);tasi(U,Gv,Q.dx,-Q.L);if(d==3)kol(A,1);else kol(U,1)}else{tasi(d==0?A:U,Gv,Q.dx,-Q.L);kol(d==0?U:A,0);kol(d==0?U:A,1)}
  tasi(U,Bs,Q.bx,-Q.L)}
 else if(yan){bacak(A,0,true);kol(A,0,true);if(d==3)kol(U,1);tasi(U,Gv,Q.dx,-Q.L,Q.egim);bacak(U,1);if(d!=3)kol(U,1);tasi(U,Bs,Q.bx,-Q.L)}
 else{bacak(A,0);bacak(A,1);if(d==4){kol(U,0);kol(U,1)}tasi(d==0?A:U,Gv,Q.dx,-Q.L);if(d==0){kol(U,0);kol(U,1)}tasi(U,Bs,Q.bx,-Q.L)}
 return[A,U]}
// {b,s}: her biri [alt, üst] RGBA; b 96×320 (4 pedal karesi × 8 yön), s 24×320
function binis53(o0){const o=tamamla(o0),P=palet(o),R={};for(const[k,n]of[['b',4],['s',1]]){const W=24*n,k2=[0,1].map(()=>new Uint8ClampedArray(W*320*4));
  for(let d=0;d<5;d++)for(let f=0;f<n;f++){const C=binisHucre(o,P,d,f,k=='s');for(let q=0;q<2;q++)for(const ay of d>0&&d<4?[0,1]:[0]){const dir=ay?8-d:d;for(let y=0;y<40;y++)for(let x=0;x<24;x++){const c=C[q][y*24+(ay?23-x:x)];if(!c)continue;const i=((dir*40+y)*W+f*24+x)*4,O=k2[q];O[i]=c[0];O[i+1]=c[1];O[i+2]=c[2];O[i+3]=255}}}
  R[k]=k2}return R}
const GOZ=['#6b4423','#7a5227','#5b3a1e','#8a6a2a','#4f8a4f','#3a78b8','#2f8f8f','#6b4423'];
function tamamla(o){o={...o};const q=sayi(o.hair)*7+sayi(o.skin)*3+sayi(o.top),r=k=>hs(q%100003,k),st=o.hs||(o.long?'Uzun':'Kısa');
 if(o.hijab)o.kadin=true;o.sac=st;if(/^(Uzun|Uzun dalgalı|Orta boy|Örgülü|Topuz|At kuyruğu)$/.test(st)||o.hijab||o.skirt){o.ince=o.ince??(o.kadin??true);o.kirpik=o.kirpik??(o.kadin??!(o.beard||o.mous))}else if(o.kadin){o.ince=o.ince??true;o.kirpik=o.kirpik??true}
 if(o.kadin==null)o.kadin=!!o.kirpik;
 o.etek=!!o.skirt;o.agiz=o.agiz??[0,0,1,3,2,0][Math.floor(r(5)*6)];o.goz=o.goz||GOZ[Math.floor(r(1)*GOZ.length)];
 if(!o.giy)o.giy=o.sleeve?'kolej':o.print?(r(2)<.5?'sweat':'tisort'):['sweat','kapson','gomlek','mont','kazak','hirka','kapson','tisort'][Math.floor(r(3)*8)];
 if(o.hijab&&o.giy=='tisort')o.giy='sweat';// başörtülüde kol hep uzun
 o.ikinci=o.ikinci||o.print||(o.giy=='mont'||o.giy=='hirka'?['#f2efe6','#2b3245','#e2b84e','#f2efe6'][Math.floor(r(4)*4)]:'#f2efe6');return o}
function kar53(o0){const o=tamamla(o0),P=palet(o),W=80,out=new Uint8ClampedArray(W*256*4),yaz=(C,dir,f,ay)=>{
  for(let y=0;y<32;y++)for(let x=0;x<16;x++){const i=((dir*32+y)*W+f*16+x)*4,c=C[y*16+(ay?15-x:x)];if(c){out[i]=c[0];out[i+1]=c[1];out[i+2]=c[2];out[i+3]=255}
   else if(y>=27&&y<=30&&((x-7.5)/6.4)**2+((y-28.6)/1.9)**2<=1){out[i]=43;out[i+1]=32;out[i+2]=58;out[i+3]=86}}};
 for(let d=0;d<5;d++)for(const f of[0,1,3,4]){const C=hucre(o,P,d,f);for(const q of f?[f]:[0,2]){yaz(C,d,q,false);if(d>0&&d<4)yaz(C,8-d,q,true)}}
 return out}
module.exports={kar53,tamamla,binis53};
