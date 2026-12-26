// ===== Ayazağa kapıları =====
// Yerleri haritadan (D.kapi). Görünüm Arı Kapı ve araç kapısının fotoğraflarına bakılarak çizildi:
// açık renk kaplama, altın renkli petek örgü, uzun saçak, turnike, güvenlik kulübesi, sarı kutulu bariyer. Amblem çizilmez.
const KAPI_PARCA=[],KAPI_GOLGE=[];
function kapiKur(){
 const K={ac:'#ece7da',kap:'#ddd6c6',derz:'#c6bda9',gol:'#b9af9a',isik:'#faf6ec',yazi:'#4b4336',altin:'#c4943c',altin2:'#e3bd68',koyu:'#4a3517'};
 const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const kapla=(g,x,y,w,h,dx,dy)=>{R(g,x,y,w,h,K.kap);for(let i=0;i<w;i+=dx)R(g,x+i,y,1,h,K.derz);for(let j=0;j<h;j+=dy)R(g,x,y+j,w,1,K.derz);R(g,x,y,1,h,K.isik);R(g,x+w-2,y,2,h,K.gol)};
 const petek=(g,x,y,w,h)=>{R(g,x,y,w,h,K.altin);for(let j=2,s=0;j<h-4;j+=5,s++)for(let i=(s%2?-1:3);i<w-3;i+=8){if(i<1)continue;R(g,x+i+1,y+j,3,1,K.koyu);R(g,x+i,y+j+1,5,3,K.koyu);R(g,x+i+1,y+j+4,3,1,K.koyu);R(g,x+i+1,y+j+1,1,1,'#6d5122')}R(g,x,y,w,1,K.altin2);R(g,x,y+h-1,w,1,'#8a6424')};
 // 3x5 piksel yazı, k kat büyütülür
 const yaz=(g,t,cx,y,k,renk)=>{const w=pxW(t),c=cv(w+2,9),q=c.getContext('2d');q.font='7px monospace';q.textBaseline='top';q.textAlign='left';q.fillStyle=renk;q.fillText(t,1,2);g.imageSmoothingEnabled=false;g.drawImage(c,Math.round(cx-(w+2)*k/2),Math.round(y-2*k),(w+2)*k,9*k)};
 const parca=(ad,c,x,y,o)=>{const n='kapi_'+ad;PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};const p=Object.assign({x,y,k:'kapi',n,a:n,wx:c.width/32+1,hy:c.height/16+1},o||{});
  if(p.kutu){const s=cv(c.width,c.height),g=s.getContext('2d');g.globalAlpha=.3;g.drawImage(c,0,0);PK[n+'_s']={img:s,x:0,y:0,w:c.width,h:c.height};p.s=n+'_s'}
  KAPI_PARCA.push(p);return p};
 const kapat=(x0,y0,x1,y1)=>{for(let y=Math.floor(y0);y<=Math.floor(y1);y++)for(let x=Math.floor(x0);x<=Math.floor(x1);x++){const i=x+y*GW;if(T[i])BLK[i]=1}};
 const direk=(h)=>{const c=cv(8,h+3),g=c.getContext('2d');R(g,1,h,7,3,'rgba(20,20,30,.28)');R(g,2,0,4,h,K.ac);R(g,2,0,1,h,'#fff');R(g,5,0,1,h,K.gol);R(g,1,h-2,6,3,'#a49b88');return c};
 // iki satırlı kapı tabelası
 const tabela=(id,s1,s2,x,y)=>{let en=null,ed=1e9;for(let dy=-7;dy<=7;dy++)for(let dx=-7;dx<=7;dx++){const X=Math.floor(x)+dx,Y=Math.floor(y)+dy;let ok=true;for(let k=-2;k<=2&&ok;k++){const i=X+k+Y*GW,t=T[i];if(!(t>=1&&t<=4||t==8)||BLK[i]||BI[i]>=0)ok=false}if(ok){const d=dx*dx+dy*dy;if(d<ed){ed=d;en=[X+.5,Y+.9]}}}
  if(!en)return;const w=Math.max(pxW(s1),pxW(s2))*2+14,c=cv(w,52),g=c.getContext('2d');R(g,w/2-w*.32,36,3,14,'#6d7680');R(g,w/2+w*.32-3,36,3,14,'#6d7680');R(g,w/2-w*.36,49,w*.72,3,'rgba(20,20,30,.25)');
  R(g,0,0,w,38,'#0b2546');R(g,2,2,w-4,34,'#12386b');R(g,2,2,w-4,1,'#3c68a6');yaz(g,s1,w/2,8,2,'#fff');yaz(g,s2,w/2,23,2,'#f2cf7a');parca('tab_'+id,c,en[0],en[1]);kapat(en[0]-1.2,en[1]-.5,en[0]+1.2,en[1]-.5)};
 // yaya kapısı: portal (iki ayak, petek pano, yazı bandı), turnikeler
 const portal=(id,x,y,o)=>{const W=o.w,a=o.ayak,H=o.acik+8+o.petek+o.bant+8,c=cv(W+4,H+2),g=c.getContext('2d'),X=2,b=H;
  R(g,X+a+8,b-o.acik,8,o.acik-9,'#a79d88');R(g,X+W-a-16,b-o.acik,8,o.acik-9,'#a79d88');// arka ayaklar
  R(g,X+a,b-o.acik,W-2*a,9,'rgba(30,24,16,.62)');R(g,X+a,b-o.acik+9,W-2*a,5,'rgba(30,24,16,.28)');
  const n=o.turnike;for(let i=0;i<n;i++){const tx=X+a+(W-2*a)*(i+.5)/n-4;R(g,tx-1,b-3,11,3,'rgba(20,20,30,.3)');R(g,tx,b-19,8,17,'#6f7780');R(g,tx,b-20,8,3,'#c3c9ce');R(g,tx+1,b-14,6,2,i%2?'#7ed08a':'#d9614e');R(g,tx+7,b-13,1,8,'#49525b')}
  kapla(g,X,b-o.acik,a,o.acik,15,12);kapla(g,X+W-a,b-o.acik,a,o.acik,15,12);
  kapla(g,X,b-o.acik-8-o.petek-o.bant,W,o.bant,15,12);kapla(g,X,b-o.acik-8-o.petek,a,o.petek+8,15,12);kapla(g,X+W-a,b-o.acik-8-o.petek,a,o.petek+8,15,12);
  petek(g,X+a,b-o.acik-8-o.petek,W-2*a,o.petek);R(g,X+a,b-o.acik-8,W-2*a,8,K.kap);R(g,X+a,b-o.acik-8,W-2*a,1,K.isik);R(g,X+a,b-o.acik-1,W-2*a,1,K.gol);
  R(g,X,b-H,W,8,K.isik);R(g,X,b-H+7,W,1,K.derz);R(g,X,b-H,W,1,K.derz);
  if(o.ic)yaz(g,o.ic,X+W/2,b-o.acik-8-o.petek/2-5,2,'#f8e7b8');
  o.yazi.forEach((t,i)=>yaz(g,t,X+W/2,b-o.acik-8-o.petek-o.bant+6+i*14,2,K.yazi));
  parca(id,c,x,y,{kutu:[x-W/32,y-H/16-.4,x+W/32,y-o.acik/16+.1]});
  kapat(x-W/32,y-1.6,x-W/32+a/16-.05,y-.2);kapat(x+W/32-a/16+.05,y-1.6,x+W/32-.05,y-.2);
  KAPI_GOLGE.push([x+.6,y-.4,W,26])};
 const uzun=(id,x0,x1,y,derin,yuk)=>{// düz saçak: üstten çatı, önde alın, ince direkler
  const w=(x1-x0)*16,H=derin+9+yuk,c=cv(w,H),g=c.getContext('2d');R(g,0,0,w,derin,'#d3cbb9');for(let i=0;i<w;i+=9)R(g,i,2,1,derin-3,'#a59c88');R(g,0,0,w,2,K.isik);R(g,0,derin,w,9,K.ac);for(let i=0;i<w;i+=26)R(g,i,derin,1,9,K.derz);R(g,0,derin+8,w,1,K.gol);
  R(g,0,derin+9,w,6,'rgba(30,24,16,.22)');parca(id,c,(x0+x1)/2,y,{kutu:[x0,y-H/16-.3,x1,y-.05]});
  for(let x=x0+.6,i=0;x<=x1-.3;x+=(x1-x0-1.2)/Math.max(1,Math.round((x1-x0)/5)),i++){parca(id+'_d'+i,direk(yuk),x,y+.05);kapat(x-.1,y-.4,x+.1,y-.4)}
  KAPI_GOLGE.push([(x0+x1)/2,y-.6,w,20])};
 // araç kapısı: yola dik saçak, ortada kulübe ve petek kutu, her şeritte bariyer
 const arac=k=>{const A=k.a*Math.PI/180,r=[Math.cos(A),Math.sin(A)],p=[-r[1],r[0]],L=k.L,yy=Math.abs(p[0])>.9,w=yy?2:2.1,h=yy?86:58,f=yy?16:10,[cx,cy]=k.c,kb=k.k||[4,2];
  const C=[[L,w],[L,-w],[-L,-w],[-L,w]].map(q=>[(p[0]*q[0]+r[0]*q[1])*16,(p[1]*q[0]+r[1]*q[1])*16]);
  const x0=Math.min(...C.map(q=>q[0])),x1=Math.max(...C.map(q=>q[0])),y0=Math.min(...C.map(q=>q[1])),y1=Math.max(...C.map(q=>q[1]));
  const kut=54,by=y1+9,Wc=Math.ceil(x1-x0)+6,Hc=Math.ceil(y1-y0+h+kut+9)+4,c=cv(Wc,Hc),g=c.getContext('2d'),X=x=>x-x0+3,Y=y=>Hc-(by-y);
  const cok=(pts,renk)=>{g.fillStyle=renk;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
  const tp=q=>[X(q[0]),Y(q[1])-h];
  // alın yüzleri (güneye bakan kenarlar)
  for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(...m)||1;if(m[1]/l<.12)continue;const u=tp(a),v=tp(b);cok([u,v,[v[0],v[1]+f],[u[0],u[1]+f]],m[1]/l>.75?K.ac:K.kap);
   g.strokeStyle=K.gol;g.lineWidth=1;g.beginPath();g.moveTo(u[0],u[1]+f-.5);g.lineTo(v[0],v[1]+f-.5);g.stroke();const n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/26);for(let j=1;j<n;j++)R(g,u[0]+(v[0]-u[0])*j/n,u[1]+(v[1]-u[1])*j/n,1,f,K.derz)}
  cok(C.map(tp),'#d8d1c0');
  g.save();g.beginPath();C.map(tp).forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip();g.strokeStyle='#b1a893';g.lineWidth=1;
  for(let s=-L;s<=L;s+=1.1){const a=tp([(p[0]*s+r[0]*w)*16,(p[1]*s+r[1]*w)*16]),b=tp([(p[0]*s-r[0]*w)*16,(p[1]*s-r[1]*w)*16]);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
  g.restore();g.strokeStyle=K.isik;g.lineWidth=2;g.beginPath();C.map(tp).forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.stroke();
  // kulübenin üstündeki petek kutu
  const kw=Math.max(56,kb[0]*16+14),kx=X(0)-kw/2,ky=yy?Y(w*16)-h+f:Y(0)-h+12,kh=yy?44:34;R(g,kx,ky-kh-14,kw,14,K.isik);R(g,kx,ky-kh-14,kw,1,K.derz);R(g,kx,ky-kh,kw,kh,K.ac);R(g,kx,ky-1,kw,1,K.gol);petek(g,kx+5,ky-kh+5,kw-10,kh-(yy?f+4:10));yaz(g,'1773',kx+kw/2,ky-kh+(yy?11:10),2,'#f8e7b8');
  if(yy){const s='İSTANBUL TEKNİK',e='ÜNİVERSİTESİ';yaz(g,s,X(-L*8.6),Y(w*16)-h+4,2,K.yazi);yaz(g,e,X(L*8.6),Y(w*16)-h+4,2,K.yazi)}
  const im=g.getImageData(0,0,Wc,Hc),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;g.putImageData(im,0,0);// kenarlar piksel kalsın
  parca(k.id+'_sacak',c,cx+(x0+x1)/32,cy+by/16,{ust:1,kose:C.map(q=>[cx+q[0]/16,cy+q[1]/16]),kutu:1,h:h/16});
  // kulübe
  const Kw=kb[0]*16,Kh=46,q=cv(Kw+6,Kh+kb[1]*8+3),e=q.getContext('2d'),B=q.height-3;R(e,4,B-1,Kw+2,4,'rgba(20,20,30,.3)');kapla(e,2,B-Kh,Kw,Kh,16,12);R(e,2,B-Kh-kb[1]*8,Kw,kb[1]*8,'#c9c1af');R(e,2,B-Kh-kb[1]*8,Kw,1,K.isik);
  R(e,6,B-36,Kw-8,17,'#2f3c45');for(let i=0;i<Math.floor((Kw-8)/15);i++){R(e,7+i*15,B-35,13,15,'#54707f');R(e,8+i*15,B-34,5,6,'#a9c6d2')}R(e,6,B-19,Kw-8,2,K.isik);
  parca(k.id+'_kulube',q,cx,cy+kb[1]/2);kapat(cx-kb[0]/2+.05,cy-kb[1]/2+.05,cx+kb[0]/2-.05,cy+kb[1]/2-.05);
  for(const s of[-1,1]){const x=cx+p[0]*s*(L-.6),y=cy+p[1]*s*(L-.6);parca(k.id+'_dir'+s,direk(h),x,y+.4);kapat(x,y,x,y)}
  // bariyerler: yaklaşınca kalkar
  k.s.forEach(([o,yn],i)=>{const s=Math.sign(o),b0=o-s*2.95,bx=cx+p[0]*b0,byy=cy+p[1]*b0,dx=p[0]*s*5.1*16,dy=p[1]*s*5.1*16;
   const kol=acik=>{const X0=Math.min(0,acik?0:dx)-12,X1=Math.max(0,acik?0:dx)+12,Y1=Math.max(0,acik?0:dy)+4,Y0=Math.min(acik?-86:-18,(acik?0:dy)-20),c=cv(Math.ceil(X1-X0),Math.ceil(Y1-Y0)),g=c.getContext('2d'),ox=-X0,oy=-Y0;
    R(g,ox-5,oy-1,12,3,'rgba(20,20,30,.3)');
    const u=acik?[4*s,-70]:[dx,dy],n=22;for(let j=0;j<=n;j++){const t=j/n;R(g,ox+u[0]*t-1.5,oy-15+u[1]*t-1.5,acik?3:Math.max(3,Math.abs(dx)/n+1),acik?4:Math.max(3,Math.abs(dy)/n+1),(j>>1)%2?'#d8453a':'#f7f4ec')}
    R(g,ox-5,oy-19,11,19,'#e0a41e');R(g,ox-5,oy-19,11,2,'#f6cf5a');R(g,ox+4,oy-19,2,19,'#a97610');R(g,ox-3,oy-12,6,4,'#5b4313');return{c,ax:(X0+X1)/2/16,ay:Y1/16}};
   const ka=kol(false),kc=kol(true),n1='kapi_'+k.id+'_kol'+i;PK[n1+'_ac']={img:kc.c,x:0,y:0,w:kc.c.width,h:kc.c.height};PK[n1+'_kp']={img:ka.c,x:0,y:0,w:ka.c.width,h:ka.c.height};
   KAPI_PARCA.push({x:bx+ka.ax,y:byy+ka.ay,k:'kapi',n:n1+'_kp',a:n1+'_kp',wx:8,hy:8,kol:{x:cx+p[0]*o,y:cy+p[1]*o,ac:[n1+'_ac',bx+kc.ax,byy+kc.ay],kp:[n1+'_kp',bx+ka.ax,byy+ka.ay]}});kapat(bx,byy-.3,bx,byy-.3)});
  KAPI_GOLGE.push([cx,cy,0,0,C])};
 // kapının altında ve önünde ağaç, bank, lamba kalmasın
 const temizle=(cx,cy,rx,ry,C)=>{const sil=new Set();OBJ.forEach(o=>{const dx=o.x-cx,dy=o.y-cy;if(Math.abs(dx)<rx&&Math.abs(dy)<ry)sil.add(o)});if(!sil.size)return;for(let i=OBJ.length-1;i>=0;i--)if(sil.has(OBJ[i])){const o=OBJ[i],j=Math.floor(o.x)+Math.floor(o.y)*GW;if(T[j]>=1&&T[j]<=12&&T[j]!=9&&EDGE[j]!=1)BLK[j]=0;OBJ.splice(i,1)}for(const q in OB)OB[q]=OB[q].filter(o=>!sil.has(o))};
 for(const k of D.kapi){const[x,y]=k.c;if(k.t=='yaya')temizle(x,y,k.id=='ari'?13:8,k.id=='ari'?16:9);else{const A=k.a*Math.PI/180;temizle(x,y,Math.abs(Math.sin(A))*k.L+5,Math.abs(Math.cos(A))*k.L+7)}
  if(k.id=='ari'){
   portal('ari',x,y,{w:176,ayak:30,acik:58,petek:52,bant:36,turnike:5,ic:'1773',yazi:['İSTANBUL TEKNİK','ÜNİVERSİTESİ']});
   uzun('ari_sacak',x+5.6,x+27,y-6.6,20,40);
   // camlı güvenlik pavyonu
   const c=cv(84,66),g=c.getContext('2d');R(g,0,0,84,16,'#d3cbb9');for(let i=0;i<84;i+=9)R(g,i,2,1,13,'#a59c88');R(g,0,16,84,9,K.ac);R(g,0,24,84,1,K.gol);R(g,2,25,80,40,'#35564f');for(let i=0;i<5;i++){R(g,4+i*16,27,14,17,'#6fa598');R(g,5+i*16,28,5,9,'#a8d0c4');R(g,4+i*16,46,14,17,'#578a7e')}
   parca('ari_pavyon',c,x-8.2,y);kapat(x-10.8,y-2.6,x-5.7,y-.2);
   // metro totemi
   const m=cv(18,60),t=m.getContext('2d');R(t,3,57,13,3,'rgba(20,20,30,.3)');R(t,7,20,4,38,'#8d949b');R(t,1,0,16,22,'#0f3f86');R(t,1,22,16,7,'#c8302b');R(t,3,2,12,18,'#1b57b0');yaz(t,'M2',9,7,1,'#fff');parca('ari_metro',m,x-9.6,y-15.6);kapat(x-9.6,y-15.9,x-9.6,y-15.9);
   tabela('ari','ARI','KAPI',x-8,y+7)}
  else if(k.id=='istinyepark'){portal('istinyepark',x,y,{w:136,ayak:22,acik:52,petek:22,bant:22,turnike:4,yazi:['İTÜ']});tabela('istinyepark','İSTİNYEPARK','KAPISI',x+9,y+7)}
  else{arac(k);const[u,v]=k.id=='1773'?['1773','KAPISI']:k.id=='akademik'?['AKADEMİK','KAPI']:k.id=='borsa'?['BORSA','KAPISI']:['ETİLER','KAPISI'];tabela(k.id,u,v,k.tab[0],k.tab[1])}}
}
// gölgeler zemine basılır (yol yazılarıyla aynı katman)
function kapiGolge(){KAPI_GOLGE.forEach(([x,y,w,h,C],i)=>{let c;if(C){const a=C.map(q=>q[0]),b=C.map(q=>q[1]),x0=Math.min(...a),x1=Math.max(...a),y0=Math.min(...b),y1=Math.max(...b);c=cv(Math.ceil(x1-x0)+2,Math.ceil(y1-y0)+2);const g=c.getContext('2d');g.fillStyle='rgba(15,20,35,.24)';g.beginPath();C.forEach((q,j)=>j?g.lineTo(q[0]-x0,q[1]-y0):g.moveTo(q[0]-x0,q[1]-y0));g.closePath();g.fill();x+=(x0+x1)/32;y+=(y0+y1)/32}
 else{c=cv(w,h);c.getContext('2d').fillStyle='rgba(15,20,35,.2)';c.getContext('2d').fillRect(0,0,w,h)}
 const n='kapi_golge'+i;PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};addTxt(x,y,n)})}
function kapiIcinde(C,x,y){let c=false;for(let i=0,j=3;i<4;j=i++){const a=C[i],b=C[j];if((a[1]>y)!=(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function kapiCiz(L,x0,x1,y0,y1){const dis=P.inside<0;
 for(const p of KAPI_PARCA){if(p.x<x0-p.wx||p.x>x1+p.wx||p.y<y0-2||p.y>y1+p.hy)continue;
  if(p.kol){const k=p.kol,q=dis&&Math.hypot(k.x-P.x,k.y-P.y)<7.5?k.ac:k.kp;p.n=q[0];p.x=q[1];p.y=q[2]}
  else if(p.ust)p.n=dis&&(kapiIcinde(p.kose,P.x,P.y+p.h)||kapiIcinde(p.kose,P.x,P.y+p.h-1.4)||kapiIcinde(p.kose,P.x,P.y))?p.s:p.a;
  else if(p.kutu){const k=p.kutu;p.n=dis&&P.x>k[0]&&P.x<k[2]&&P.y>k[1]&&P.y<k[3]?p.s:p.a}
  L.push(p)}}
// kapının kampüs tarafındaki noktası
function kapiIc(id){const k=D.kapi.find(q=>q.id==id);return k?freeNear(k.ic[0],k.ic[1],0)||{x:k.ic[0],y:k.ic[1]}:null}
