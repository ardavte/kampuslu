// ===== G68 · Şehrin görünüşü: taş cephe tonları, tabelalar, masalar, teleferik kabinleri, cadde trafiği =====
const SEHIR68=(()=>{
 const R=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const en=t=>{const c=cv(1,1).getContext('2d');c.font='7px monospace';return Math.ceil(c.measureText(t).width)};
 const yz=(g,t,cx,y,k,renk)=>{const w=en(t),c=cv(w+2,10),q=c.getContext('2d');q.font='7px monospace';q.textBaseline='top';q.fillStyle=renk;q.fillText(t,1,2);const m=q.getImageData(0,0,w+2,10);for(let i=3;i<m.data.length;i+=4)m.data[i]=m.data[i]>110?255:0;q.putImageData(m,0,0);g.imageSmoothingEnabled=false;g.drawImage(c,Math.round(cx-(w+2)*k/2),y,(w+2)*k,10*k)};
 // ---------- cephe tonu: aynı taş doku, binaya göre başka renk
 const TON={krem:(r,g,b)=>{const l=.3*r+.59*g+.11*b;return r>g&&g>b&&l>95?[Math.min(255,l*.62+104),Math.min(255,l*.62+97),Math.min(255,l*.6+76)]:[r,g,b]},pembe:(r,g,b)=>{const l=.3*r+.59*g+.11*b;return r>g&&g>b&&l>95?[Math.min(255,l*.62+110),Math.min(255,l*.55+62),Math.min(255,l*.5+58)]:[r,g,b]},macka:(r,g,b)=>{const l=.3*r+.59*g+.11*b;return[l+(r-l)*.62+4,l+(g-l)*.62+1,l+(b-l)*.62+2]},gumus:(r,g,b)=>[r*.72+252*.28,g*.72+238*.28,b*.72+206*.28]};
 [['sil','macka'],['isl','macka'],['gum','gumus']].forEach(([k,t])=>{BS[Y40.B[k]].ton=t});['sil','isl'].forEach(k=>BS[Y40.B[k]].roof='cati_kiremit_kirmizi');
 const hazir={};
 function kit(t){if(hazir[t])return true;if(!PK.duvar_taskisla||!PK.duvar_taskisla.img)return false;
  for(const n of Object.keys(PK))if(/_taskisla$/.test(n)&&n!=='bina_taskisla'){const p=PK[n],c=cv(p.w,p.h),g=c.getContext('2d');try{g.drawImage(p.img,p.x,p.y,p.w,p.h,0,0,p.w,p.h);const m=g.getImageData(0,0,p.w,p.h),d=m.data;for(let i=0;i<d.length;i+=4){const q=TON[t](d[i],d[i+1],d[i+2]);d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}g.putImageData(m,0,0)}catch(e){return false}PK[n+'_'+t]=Object.assign({},p,{img:c,x:0,y:0})}
  return hazir[t]=true}
 const bld0=drawBld;drawBld=function(g,i,X,Y,ox,oy){const S=BS[BI[i]];if(!S||!S.ton||!kit(S.ton))return bld0(g,i,X,Y,ox,oy);const k=S.kit;S.kit=k+'_'+S.ton;try{return bld0(g,i,X,Y,ox,oy)}finally{S.kit=k}};
 // ---------- kırma çatı: dört yöne bakan yüzeylerin tonu, mahya çizgisi ve bacalar (yalnız avlulu tarihî binalar)
 const CATI=new Set(['sil','isl','gum'].map(k=>Y40.B[k])),yuzler={};
 function yuz(b){if(yuzler[b])return yuzler[b];const a=BA[b],w=a.x1-a.x0+1,h=a.y1-a.y0+1,F=new Uint8Array(w*h),I=(x,y)=>BI[a.x0+x+(a.y0+y)*GW]===b,L=[0,1,2,3].map(()=>new Uint16Array(w*h));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(I(x,y)){const i=x+y*w;L[0][i]=x?L[0][i-1]+1:1;L[1][i]=y?L[1][i-w]+1:1}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--)if(I(x,y)){const i=x+y*w;L[2][i]=x<w-1?L[2][i+1]+1:1;L[3][i]=y<h-1?L[3][i+w]+1:1}
  for(let i=0;i<w*h;i++){let m=1e9,k=0;for(let q=0;q<4;q++)if(L[q][i]&&L[q][i]<m){m=L[q][i];k=q+1}F[i]=k}
  // tek hücrelik lekeleri komşusuna uydur
  for(let t=0;t<2;t++)for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=x+y*w;if(!F[i])continue;const s={};for(const j of [i-1,i+1,i-w,i+w,i-w-1,i-w+1,i+w-1,i+w+1])if(F[j])s[F[j]]=(s[F[j]]||0)+1;const e=Object.keys(s).sort((p,q)=>s[q]-s[p])[0];if(e&&s[e]>=6)F[i]=+e}
  return yuzler[b]={F,w,h,a}}
 const TONU=[0,'rgba(255,214,160,.13)','rgba(30,14,24,.2)','rgba(30,14,24,.11)','rgba(255,196,130,.05)'];
 const bld1=drawBld;drawBld=function(g,i,X,Y,ox,oy){bld1(g,i,X,Y,ox,oy);const b=BI[i];if(b<Y40.first||b===Y40.B.tas||wallRow(i)>=0)return;if(SEAS==='kis'){R(g,ox,oy,16,16,'rgba(228,238,250,.76)');if(hash(X,Y,692)<.3)R(g,ox+hash(X,Y,693)*10,oy+hash(X,Y,694)*13,6,1,'rgba(170,192,216,.7)')}if(!CATI.has(b))return;const q=yuz(b),x=X-q.a.x0,y=Y-q.a.y0,j=x+y*q.w,f=q.F[j],s=x<q.w-1?q.F[j+1]:0,d=y<q.h-1?q.F[j+q.w]:0;R(g,ox,oy,16,16,TONU[f]);
  const kis=SEAS==='kis',A=kis?'#eef4fa':'#e2a076',B_='rgba(40,16,16,.45)';
  if(f===1&&s===3){R(g,ox+13,oy,3,16,A);R(g,ox+12,oy,1,16,B_);for(let e=0;e<16;e+=5)R(g,ox+13,oy+e,3,1,B_)}
  if(f===2&&d===4){R(g,ox,oy+13,16,3,A);R(g,ox,oy+12,16,1,B_);for(let e=0;e<16;e+=5)R(g,ox+e,oy+13,1,3,B_)}
  if((f===1&&s===3||f===2&&d===4)&&(X*7+Y*3)%23===0){R(g,ox+3,oy+9,10,5,'rgba(20,10,16,.3)');R(g,ox+2,oy,9,12,'#b98a68');R(g,ox+9,oy,2,12,'#8a6048');R(g,ox+1,oy,11,3,'#e3c8a6');R(g,ox+3,oy+1,3,1,'#4a2f28');R(g,ox+7,oy+1,3,1,'#4a2f28')}};
 // ---------- küçük eşyalar
 const koy=(n,c)=>{PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};return n};
 function masa(v){const n='seh_masa'+v;if(PK[n])return n;const c=cv(38,46),g=c.getContext('2d'),[a,b,d]=[['#2f8f62','#48b582','#1f6a49'],['#c9553f','#ea8262','#8f3a30'],['#e6e0cf','#fffaf0','#b9b09a']][v];
  R(g,4,40,30,5,'rgba(20,20,30,.24)');R(g,5,31,5,9,'#6b4a34');R(g,28,31,5,9,'#6b4a34');R(g,4,30,7,3,'#9a6b45');R(g,27,30,7,3,'#9a6b45');R(g,12,28,14,4,'#c39a68');R(g,12,28,14,1,'#e5c48f');R(g,17,32,4,10,'#5b4030');R(g,18,10,2,20,'#d9d3c6');
  for(let i=0;i<10;i++)R(g,19-2-i*1.7,3+i*1.1,4+i*3.4,2,i%2?a:b);R(g,1,14,36,2,d);for(let i=0;i<6;i++)R(g,2+i*6,16,3,2,i%2?a:d);R(g,18,1,2,3,'#efe9da');return koy(n,c)}
 function bank(){const n='seh_bank';if(PK[n])return n;const c=cv(34,22),g=c.getContext('2d');R(g,3,18,28,4,'rgba(20,20,30,.24)');R(g,2,3,30,3,'#8a5c3a');R(g,2,3,30,1,'#b98555');R(g,2,8,30,3,'#8a5c3a');R(g,2,12,30,4,'#a06f48');R(g,2,12,30,1,'#c99a66');R(g,4,3,2,17,'#3b4048');R(g,28,3,2,17,'#3b4048');return koy(n,c)}
 function m2(ist){const n='seh_m2_'+ist;if(PK[n])return n;const c=cv(46,58),g=c.getContext('2d');R(g,14,54,18,4,'rgba(20,20,30,.28)');R(g,21,24,4,32,'#8d949b');R(g,21,24,1,32,'#cfd4d8');R(g,1,1,44,25,'#0b2546');R(g,2,2,42,23,'#1b57b0');R(g,2,2,42,1,'#5b8fdc');R(g,2,19,42,6,'#c8302b');yz(g,'M2',23,1,1,'#fff');yz(g,ist,23,9,1,'#ffe9a8');R(g,14,21,12,2,'#fff');R(g,26,20,2,4,'#fff');R(g,28,21,2,2,'#fff');return koy(n,c)}
 function tabela(a,b){const n='seh_t_'+a;if(PK[n])return n;const w=Math.max(en(a)*2,en(b))+14,c=cv(w,46),g=c.getContext('2d');R(g,w*.16,42,w*.68,4,'rgba(20,20,30,.25)');R(g,w*.2,30,3,13,'#6d7680');R(g,w*.8-3,30,3,13,'#6d7680');R(g,0,0,w,32,'#0b2546');R(g,2,2,w-4,28,'#12386b');R(g,2,2,w-4,1,'#3c68a6');yz(g,a,w/2,0,2,'#fff');yz(g,b,w/2,18,1,'#f2cf7a');return koy(n,c)}
 const bosmu=(x,y)=>{const i=x+y*GW,t=T[i];return(t>=1&&t<=4||t===8||t===11)&&!BLK[i]&&BI[i]<0&&!DOOR[i-GW]};
 function yerles(x,y,r,yol){let en_=null,ed=1e9;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=Math.floor(x)+dx,Y=Math.floor(y)+dy;if(!bosmu(X,Y)||!bosmu(X-1,Y)||!bosmu(X+1,Y)||!yol&&T[X+Y*GW]===11)continue;const d=dx*dx+dy*dy;if(d<ed){ed=d;en_=[X+.5,Y+.85]}}return en_}
 function onuAc(x,y){for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if(!/^(oak|birch|pine|cyp)$/.test(o.k)||Math.abs(o.x-x)>3.8||o.y<y-1||o.y>y+6.2)continue;OBJ.splice(i,1);const L=OB[(Math.floor(o.x)>>5)+','+(Math.floor(o.y)>>5)],j=L?L.indexOf(o):-1;if(j>=0)L.splice(j,1);BLK[Math.floor(o.x)+Math.floor(o.y-.3)*GW]=0}}
 SEHIR.deko.forEach(([ad,x,y,ada],k)=>{const q=yerles(x,y,ad==='masa'?2:5,ad==='masa');if(!q)return;const [t,a,b]=ad.split(':'),n=t==='masa'?masa(a?0:hash(k,1,68)<.7?0:hash(k,2,68)<.5?1:2):t==='bank'?bank():t==='m2'?m2(ada==='m'?'OSMANBEY':'TAKSİM'):tabela(a,b);if(t==='tabela'||t==='m2')onuAc(q[0],q[1]);objAdd({x:q[0],y:q[1],k:'deco',n});const i=Math.floor(q[0])+Math.floor(q[1])*GW;BLK[i]=1;if(t==='tabela'){BLK[i-1]=1;BLK[i+1]=1}});
 // ana kapıların önünde iki bayrak
 for(const k of ['tas','sil','gum']){const b=Y40.B[k],a=BA[b],d=DOORS[b].filter(d=>!d.side||d.side==='s').sort((p,q)=>q.y-p.y)[0];if(!d)continue;for(const dx of[-3,4]){const x=d.x+dx,y=d.y+2;if(bosmu(x,y)){const o={x:x+.5,y:y+.9,k:'flag'};OBJ.push(o);bucket(o);BLK[x+y*GW]=1}}}
 // ---------- kampüsün dışı: üç kampüs şehrin ortasında, bu yüzden boşluk orman değil apartman çatısı. Taşkışla ile Maçka'nın arası (Maçka Parkı) yeşil kalır
 const BL=12,BV=14,blok={};
 function tac(g,x,y,r,kis){const D=(cx,cy,q,k)=>{for(let d=-q;d<=q;d+=2){const e=Math.sqrt(q*q-d*d);R(g,cx-e,cy+d,e*2,2,k)}};D(x+3,y+5,r,'rgba(16,26,30,.34)');D(x,y,r,kis?'#7f968e':'#2c5f38');D(x-1,y-2,r*.8,kis?'#c6d6da':'#3d7a45');D(x-2,y-r*.4,r*.45,kis?'#f0f6fa':'#5e9c55')}
 // park: 36 hücrede bir, kenarı kenarına uyan ağaç örtüsü
 const PB=36,koru={};function park(){if(koru[SEAS])return koru[SEAS];const N=PB*16,c=cv(N,N),g=c.getContext('2d'),h=(a,b)=>hash(a+40,b,683),kis=SEAS==='kis';R(g,0,0,N,N,kis?'#b9c8d6':'#4b7f42');for(let i=0;i<900;i++)R(g,h(i,1)*N,h(i,2)*N,3,1,kis?'#a4b6c8':'#5a9150');
  const q=[];for(let i=0;i<330;i++){const x=h(i,3)*N,y=h(i,4)*N,r=10+h(i,5)*8;if(Math.sin(x/N*6.283*2+Math.sin(y/N*6.283)*1.4)>.82)continue;for(const u of[-N,0,N])for(const v of[-N,0,N])if(x+u>-30&&x+u<N+30&&y+v>-30&&y+v<N+30)q.push([x+u,y+v,r])}q.sort((a,b)=>a[1]-b[1]).forEach(a=>tac(g,a[0],a[1],a[2],kis));if(SEAS==='sonbahar')R(g,0,0,N,N,'rgba(190,120,30,.28)');R(g,0,0,N,N,kis?'rgba(70,92,128,.2)':'rgba(14,30,32,.36)');return koru[SEAS]=c}
 const PEN={};function mahalle(v){const key=SEAS+v;if(blok[key])return blok[key];PEN[v]=[];const c=cv(BL*16,BL*16),g=c.getContext('2d'),h=(a,b)=>hash(v*7+a,b,681),kis=SEAS==='kis';
  R(g,0,0,BL*16,BL*16,kis?'#7f8894':'#4a4f59');for(let i=0;i<90;i++)R(g,h(i,1)*190,h(i,2)*190,2,1,kis?'#a9b3bf':'#565c67');
  const satir=[[[5,92],[97,187]],[[4,64],[68,126],[130,188]],[[4,74],[79,187]]][v%3];
  satir.forEach(([y0,y1],iy)=>{let x=5;for(let ix=0;x<150;ix++){const w=Math.min(188-x,Math.round(34+h(ix+31,iy+5)*46)),x0=x,x1=188-x-w<26?188:x+w;x=x1+(h(ix+61,iy+9)<.25?7:1);bina(x0,y0,x1,y1,ix,iy)}});
  function bina(x0,y0,x1,y1,ix,iy){const r=h(ix+9,iy+3),w=x1-x0,H=y1-y0,on=17,C=[['#a5553c','#bb6a4b','#8a4431'],['#8f8d88','#a3a19b','#77756f'],['#9a4f3b','#ad6048','#7e3f30'],['#7c838c','#8f969f','#666d76'],['#b08a5e','#c19c70','#94724b']][Math.floor(h(ix+3,iy+7)*5)],D=['#d9c7a4','#cbb3a0','#c5c9c6','#dcd3c0','#b9a68a','#c9a78c'][Math.floor(h(ix+5,iy+11)*6)];
   if(r<.09){R(g,x0,y0,w,H,kis?'#c9d6e2':'#5d8f4a');for(let i=0;i<5;i++)tac(g,x0+10+h(i,ix+20)*(w-20),y0+9+h(i,iy+30)*(H-22),8+h(i,ix+44)*4,kis);return}
   R(g,x0+3,y0+4,w,H,'rgba(18,22,32,.38)');R(g,x0,y1-on,w,on,D);R(g,x0,y1-2,w,2,'rgba(20,20,30,.35)');for(let q=x0+5;q<x1-8;q+=11){if(h(q,y0+91)<.42)PEN[v].push(q,y1-on+4);R(g,q,y1-on+4,6,7,'#46596c');R(g,q,y1-on+4,6,2,'#6f8798')}
   const yh=H-on;if(C[0][1]!=='8'&&C[0][1]!=='7'){for(let q=0;q<yh;q+=4){R(g,x0-1,y0+q,w+2,4,q<yh/2?C[1]:C[0]);R(g,x0-1,y0+q+3,w+2,1,C[2]);for(let e=(q/4%2)*4;e<w;e+=8)R(g,x0+e,y0+q,1,3,C[2])}R(g,x0-1,y0+(yh>>1)-1,w+2,2,C[2])}
   else{R(g,x0-1,y0,w+2,yh,C[0]);R(g,x0-1,y0,w+2,3,C[1]);R(g,x0-1,y0,3,yh,C[1]);R(g,x1-2,y0,3,yh,C[2]);R(g,x0-1,y0+yh-3,w+2,3,C[2]);R(g,x0+10+h(ix,40)*30,y0+10,16,12,C[2]);R(g,x0+10+h(ix,40)*30,y0+8,16,10,C[1])}
   for(let i=0;i<3;i++){const a=x0+8+h(ix*3+i,iy+50)*(w-22),b=y0+6+h(ix+i,iy+60)*(yh-18),m=h(i+ix,iy+70);if(m<.45){R(g,a+1,b+7,8,3,'rgba(20,20,30,.3)');R(g,a,b,6,9,'#8b5f4c');R(g,a,b,6,2,'#d7c4b0')}else if(m<.7){R(g,a+1,b+6,9,3,'rgba(20,20,30,.3)');R(g,a,b,9,7,'#c7ccd0');R(g,a+1,b+1,5,3,'#eef1f3')}else{R(g,a,b,12,8,'#2f4a63');R(g,a,b,12,1,'#7fa6c4');R(g,a+5,b,1,8,'#7fa6c4')}}
   if(kis){g.globalAlpha=.72;R(g,x0-1,y0,w+2,yh-3,'#e4edf5');g.globalAlpha=1;for(let i=0;i<14;i++)R(g,x0+h(i,ix+80)*(w-14),y0+h(i,iy+90)*(yh-6),12,1,'#c3d2e0')}}
  R(g,0,0,BL*16,BL*16,kis?'rgba(70,92,128,.2)':'rgba(24,34,58,.3)');return blok[key]=c}
 const parkMi=(X,Y)=>{Y=Math.max(Y,Y40.H0);const a=Y40.ada(X,Y),u=(X-a.x0)/(a.x1-a.x0),v=(Y-a.y0)/(a.y1-a.y0),n=(hash(X,Y,688)-.5)*.1;return a.id==='t'?u+n>.5&&v<.93:a.id==='m'?u+v*.2+n<.36&&v>.12:u+n>.8&&v>.45};
 // yan kapıların önünde taş basamak ve paspas: kapı yan duvarda olduğu için dışarıdan böyle belli olur
 const esik=new Map();for(const [b,x,y,s] of Y40.kapilar){const X=x+(s==='w'?-1:1);if(BI[x+y*GW]===b)esik.set(X+y*GW,s)}
 const yer0=drawGround;drawGround=function(g,t,X,Y,ox,oy){yer0(g,t,X,Y,ox,oy);const s=esik.get(X+Y*GW);if(!s)return;const u=esik.has(X+(Y-1)*GW)?0:1,k=s==='w'?1:-1,q=(d,w)=>k>0?ox+16-d-w:ox+d;R(g,ox,oy+u,16,16-u,'#8c8474');R(g,q(0,10),oy+u,10,16-u,'#d9cfb9');R(g,q(0,5),oy+u,5,16-u,'#efe7d4');R(g,q(9,1),oy+u,1,16-u,'#6f685b');R(g,q(4,1),oy+u,1,16-u,'#a89f8c');R(g,q(0,3),oy+u,3,16-u,'#8f2f34')};
 const dis0=drawOut;
 drawOut=function(g,X,Y,ox,oy){
  if(Y<Y40.H0)return dis0(g,X,Y,ox,oy);
  if(parkMi(Math.floor(X/BL)*BL+6,Math.floor(Y/BL)*BL+6)){g.drawImage(park(),(X%PB)*16,(Y%PB)*16,16,16,ox,oy,16,16);return}
  g.drawImage(mahalle(Math.floor(hash(Math.floor(X/BL),Math.floor(Y/BL),687)*BV)),(X%BL)*16,(Y%BL)*16,16,16,ox,oy,16,16);
  // caddeye komşu hücre kaldırım, bahçeye komşu hücre alçak taş duvar olur (demir çit varsa duvar çizilmez)
  const s=(x,y)=>{const q=at(x,y);return q===0?0:q===10||q===7?1:q===14||EDGE[x+y*GW]===1?0:2},n=[s(X,Y-1),s(X+1,Y),s(X,Y+1),s(X-1,Y)];
  if(n.includes(1)){R(g,ox,oy,16,16,'#a8a398');for(let q=0;q<16;q+=8){R(g,ox,oy+q,16,1,'#8e897e');R(g,ox+(q?4:12),oy+q,1,8,'#8e897e')}return}
  if(n[2]===2){R(g,ox,oy+7,16,9,'#7d7466');R(g,ox,oy+5,16,4,'#b5aa95');R(g,ox,oy+5,16,1,'#d8cfbb')}if(n[0]===2){R(g,ox,oy,16,5,'#b5aa95');R(g,ox,oy+4,16,4,'#7d7466')}if(n[1]===2){R(g,ox+11,oy,5,16,'#b5aa95');R(g,ox+11,oy,1,16,'#7d7466')}if(n[3]===2){R(g,ox,oy,5,16,'#b5aa95');R(g,ox+4,oy,1,16,'#7d7466')}
 };
 // ---------- teleferik: istasyon tekeri, halatlar ve gidip gelen iki kabin (yalnız hat çalışırken)
 const IST={t:{b:Y40.B.tt,d:[.909,-.417],L:92},m:{b:Y40.B.tm,d:[-.912,.41],L:78}};
 let kabinSpr=null;
 function kabin(){if(kabinSpr)return kabinSpr;const c=cv(48,52),g=c.getContext('2d');R(g,20,0,8,4,'#d8a628');R(g,20,0,8,1,'#ffe07a');R(g,23,3,2,13,'#3b4048');R(g,14,14,20,3,'#3b4048');R(g,1,16,46,35,'#24303f');R(g,2,17,44,33,'#eef1f2');R(g,2,17,44,5,'#d8453a');R(g,2,17,44,1,'#f58a72');R(g,2,42,44,8,'#c8372f');R(g,2,49,44,1,'#8f2722');for(let i=0;i<3;i++){R(g,4+i*14,24,12,15,'#4f7f9c');R(g,5+i*14,25,10,13,'#9fd0e4');R(g,5+i*14,25,4,13,'#d3eef6')}R(g,23,22,1,28,'#aeb7bd');yz(g,'TF1',24,41,1,'#fff');return kabinSpr=c}
 function telCiz(){
  if(P.inside>=0||P.y<Y40.H0)return;const S=IST[G33.nerde()];if(!S)return;const a=BA[S.b],k=TS*Z,cx=Math.round(cam.x*k-VW/2),cy=Math.round(cam.y*k-VH/2),x0=(a.x0+a.x1)/2+.5,y0=a.y0+1.4,X=u=>x0+S.d[0]*u,Y=u=>y0+S.d[1]*u,yk=u=>3.6+Math.min(u,70)*.13,p=[-S.d[1],S.d[0]];
  const sx=(u,o)=>(X(u)+p[0]*o)*k-cx,sy=(u,o,h)=>(Y(u)+p[1]*o-h)*k-cy;if(Math.abs(X(30)-cam.x)>90||Math.abs(Y(30)-cam.y)>90)return;
  // halat makaranın iki ucundan çıkar; kabin aynı çizgi üstünde asılı
  const bw=4.6*k,bx=x0*k-cx,by=(y0-3.6)*k-cy,hat=(u,o)=>{const f=u/S.L,ax=bx+Math.sign(o)*Math.sign(S.d[0])*bw*.36,ex=sx(S.L,o),ey=sy(S.L,o,yk(S.L));return[ax+(ex-ax)*f,by+(ey-by)*f]};
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.lineWidth=Math.max(1,Z*.8);
  for(const o of[-1.5,1.5]){ctx.strokeStyle='rgba(30,36,46,.85)';ctx.beginPath();ctx.moveTo(...hat(0,o));ctx.lineTo(...hat(S.L,o));ctx.stroke()}
  // istasyonun üstündeki makara
  const w=4.6*k,h=1.1*k,qx=x0*k-cx,qy=(y0-3.6)*k-cy;ctx.fillStyle='#2b3440';ctx.fillRect(Math.round(qx-w/2),Math.round(qy-h/2),Math.round(w),Math.round(h));ctx.fillStyle='#d8453a';ctx.fillRect(Math.round(qx-w/2),Math.round(qy-h/2),Math.round(w),Math.max(1,Math.round(h*.3)));for(const s of[-1,1]){ctx.fillStyle='#4b525c';ctx.fillRect(Math.round(qx+s*w*.4-Z),Math.round(qy),Math.max(1,Math.round(2*Z)),Math.round(3*k))}
  const don=G33.telAcik(),f=(TIME/34)%1;
  for(const [i,o] of [[0,-1.5],[1,1.5]]){let q=don?(f+i*.5)%1:i?.96:.46;const u=q<.44?q/.44:q<.5?1:q<.94?1-(q-.5)/.44:0;if(u>=1)continue;const U=u*S.L,H_=hat(U,o),s=kabin(),W=48*Z*.95,H=52*Z*.95;
   ctx.fillStyle='rgba(20,28,40,.2)';ctx.fillRect(Math.round(H_[0]-W*.34),Math.round(sy(U,o,0)-2*Z),Math.round(W*.68),Math.round(4*Z));
   ctx.globalAlpha=Math.min(1,(S.L-U)/8);ctx.drawImage(s,Math.round(H_[0]-W/2+Math.sin(TIME*1.3+i)*Z*.8*(don?1:0)),Math.round(H_[1]-1),Math.round(W),Math.round(H));ctx.globalAlpha=1}
  ctx.restore()}
 // gece: çevredeki apartmanlarda yanan pencereler
 function pencereler(){const N=NIGHT;if(P.inside>=0||P.y<Y40.H0||!(N>.25))return;const k=TS*Z,cx=Math.round(cam.x*k-VW/2),cy=Math.round(cam.y*k-VH/2),X0=Math.floor(cx/k/BL),X1=Math.floor((cx+VW)/k/BL),Y0=Math.floor(cy/k/BL),Y1=Math.floor((cy+VH)/k/BL),en=6*Z,boy=7*Z;ctx.save();
  for(let by=Y0;by<=Y1;by++)for(let bx=X0;bx<=X1;bx++){if(by*BL+BL<=Y40.H0||parkMi(bx*BL+6,by*BL+6))continue;const L=PEN[Math.floor(hash(bx,by,687)*BV)];if(!L)continue;for(let i=0;i<L.length;i+=2){const gx=bx*BL+L[i]/16,gy=by*BL+L[i+1]/16,a=hash(bx*31+i,by,695);if(a<.45||at(Math.floor(gx),Math.floor(gy))!==0||at(Math.floor(gx+.4),Math.floor(gy+.45))!==0)continue;const x=Math.round(gx*k-cx),y=Math.round(gy*k-cy);ctx.globalAlpha=Math.min(1,N*1.1)*(.55+a*.4);ctx.fillStyle=a>.9?'#bfe0ff':a>.7?'#ffe2a0':'#ffc56e';ctx.fillRect(x,y,Math.ceil(en),Math.ceil(boy));ctx.globalAlpha*=.22;ctx.fillRect(x-Z*2,y-Z*2,Math.ceil(en+Z*4),Math.ceil(boy+Z*4))}}
  ctx.restore()}
 const yel0=breeze127;breeze127=function(){try{pencereler();telCiz()}catch(e){}return yel0()};breeze127.rm=yel0.rm;
 // ---------- cadde trafiği: yalnız bulunduğun kampüsün önündeki yolda
 const TUR=['arac_taksi','arac_sedan_beyaz','arac_hatchback_kirmizi','arac_taksi','arac_suv_beyaz','arac_minibus_beyaz','arac_sedan_kirmizi','arac_motosiklet_kirmizi','arac_hatchback_lacivert','arac_panelvan_beyaz'],YOL=SEHIR.araba.filter(q=>q.p.length>20).map(q=>({ada:q.ada,r:mkRoute(q.p,[],false)})),ARB=[];
 YOL.forEach((y,j)=>{const n=y.r.LEN>150?3:2;for(let i=0;i<n;i++){const v={r:y.r,kind:'car',spr:TUR[(j*3+i)%TUR.length],s:y.r.LEN*(i+.4)/n,v:0,wait:0,last:-1,on:false,t:1e9,sehir:y.ada};ARB.push(v);VEH.push(v)}});
 let son='';function trafik(){const n=P?G33.nerde():'a';if(n===son)return;son=n;ARB.forEach((v,i)=>{const a=v.sehir===n;v.on=a;v.t=a?0:1e9;v.v=0;if(a)v.s=v.r.LEN*(.08+.84*((i*.37)%1))})}
 setInterval(()=>{if(!TITLE_ON)trafik()},700);
 return{telCiz,trafik,ARB,kit}
})();
