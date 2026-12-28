// ===== G68 · Şehrin görünüşü: taş cephe tonları, tabelalar, masalar, teleferik kabinleri, cadde trafiği =====
const SEHIR68=(()=>{
 const R=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const en=t=>{const c=cv(1,1).getContext('2d');c.font='7px monospace';return Math.ceil(c.measureText(t).width)};
 const yz=(g,t,cx,y,k,renk)=>{const w=en(t),c=cv(w+2,10),q=c.getContext('2d');q.font='7px monospace';q.textBaseline='top';q.fillStyle=renk;q.fillText(t,1,2);const m=q.getImageData(0,0,w+2,10);for(let i=3;i<m.data.length;i+=4)m.data[i]=m.data[i]>110?255:0;q.putImageData(m,0,0);g.imageSmoothingEnabled=false;g.drawImage(c,Math.round(cx-(w+2)*k/2),y,(w+2)*k,10*k)};
 // ---------- cephe tonu: aynı taş doku, binaya göre başka renk
 const TON={macka:(r,g,b)=>{const l=.3*r+.59*g+.11*b;return[l+(r-l)*.62+4,l+(g-l)*.62+1,l+(b-l)*.62+2]},gumus:(r,g,b)=>[r*.72+252*.28,g*.72+238*.28,b*.72+206*.28]};
 [['sil','macka'],['isl','macka'],['gum','gumus']].forEach(([k,t])=>{BS[Y40.B[k]].ton=t});['sil','isl'].forEach(k=>BS[Y40.B[k]].roof='cati_kiremit_kirmizi');
 const hazir={};
 function kit(t){if(hazir[t])return true;if(!PK.duvar_taskisla||!PK.duvar_taskisla.img)return false;
  for(const n of Object.keys(PK))if(/_taskisla$/.test(n)&&n!=='bina_taskisla'){const p=PK[n],c=cv(p.w,p.h),g=c.getContext('2d');try{g.drawImage(p.img,p.x,p.y,p.w,p.h,0,0,p.w,p.h);const m=g.getImageData(0,0,p.w,p.h),d=m.data;for(let i=0;i<d.length;i+=4){const q=TON[t](d[i],d[i+1],d[i+2]);d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}g.putImageData(m,0,0)}catch(e){return false}PK[n+'_'+t]=Object.assign({},p,{img:c,x:0,y:0})}
  return hazir[t]=true}
 const bld0=drawBld;drawBld=function(g,i,X,Y,ox,oy){const S=BS[BI[i]];if(!S||!S.ton||!kit(S.ton))return bld0(g,i,X,Y,ox,oy);const k=S.kit;S.kit=k+'_'+S.ton;try{return bld0(g,i,X,Y,ox,oy)}finally{S.kit=k}};
 // ---------- küçük eşyalar
 const koy=(n,c)=>{PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};return n};
 function masa(v){const n='seh_masa'+v;if(PK[n])return n;const c=cv(38,46),g=c.getContext('2d'),[a,b,d]=[['#2f8f62','#48b582','#1f6a49'],['#c9553f','#ea8262','#8f3a30'],['#e6e0cf','#fffaf0','#b9b09a']][v];
  R(g,4,40,30,5,'rgba(20,20,30,.24)');R(g,5,31,5,9,'#6b4a34');R(g,28,31,5,9,'#6b4a34');R(g,4,30,7,3,'#9a6b45');R(g,27,30,7,3,'#9a6b45');R(g,12,28,14,4,'#c39a68');R(g,12,28,14,1,'#e5c48f');R(g,17,32,4,10,'#5b4030');R(g,18,10,2,20,'#d9d3c6');
  for(let i=0;i<10;i++)R(g,19-2-i*1.7,3+i*1.1,4+i*3.4,2,i%2?a:b);R(g,1,14,36,2,d);for(let i=0;i<6;i++)R(g,2+i*6,16,3,2,i%2?a:d);R(g,18,1,2,3,'#efe9da');return koy(n,c)}
 function bank(){const n='seh_bank';if(PK[n])return n;const c=cv(34,22),g=c.getContext('2d');R(g,3,18,28,4,'rgba(20,20,30,.24)');R(g,2,3,30,3,'#8a5c3a');R(g,2,3,30,1,'#b98555');R(g,2,8,30,3,'#8a5c3a');R(g,2,12,30,4,'#a06f48');R(g,2,12,30,1,'#c99a66');R(g,4,3,2,17,'#3b4048');R(g,28,3,2,17,'#3b4048');return koy(n,c)}
 function m2(){const n='seh_m2';if(PK[n])return n;const c=cv(46,58),g=c.getContext('2d');R(g,14,54,18,4,'rgba(20,20,30,.28)');R(g,21,24,4,32,'#8d949b');R(g,21,24,1,32,'#cfd4d8');R(g,1,1,44,25,'#0b2546');R(g,2,2,42,23,'#1b57b0');R(g,2,2,42,1,'#5b8fdc');R(g,2,19,42,6,'#c8302b');yz(g,'M2',23,1,1,'#fff');yz(g,'TAKSİM',23,9,1,'#ffe9a8');R(g,14,21,12,2,'#fff');R(g,26,20,2,4,'#fff');R(g,28,21,2,2,'#fff');return koy(n,c)}
 function tabela(a,b){const n='seh_t_'+a;if(PK[n])return n;const w=Math.max(en(a)*2,en(b))+14,c=cv(w,46),g=c.getContext('2d');R(g,w*.16,42,w*.68,4,'rgba(20,20,30,.25)');R(g,w*.2,30,3,13,'#6d7680');R(g,w*.8-3,30,3,13,'#6d7680');R(g,0,0,w,32,'#0b2546');R(g,2,2,w-4,28,'#12386b');R(g,2,2,w-4,1,'#3c68a6');yz(g,a,w/2,0,2,'#fff');yz(g,b,w/2,18,1,'#f2cf7a');return koy(n,c)}
 const bosmu=(x,y)=>{const i=x+y*GW,t=T[i];return(t>=1&&t<=4||t===8||t===11)&&!BLK[i]&&BI[i]<0&&!DOOR[i-GW]};
 function yerles(x,y,r,yol){let en_=null,ed=1e9;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=Math.floor(x)+dx,Y=Math.floor(y)+dy;if(!bosmu(X,Y)||!bosmu(X-1,Y)||!bosmu(X+1,Y)||!yol&&T[X+Y*GW]===11)continue;const d=dx*dx+dy*dy;if(d<ed){ed=d;en_=[X+.5,Y+.85]}}return en_}
 SEHIR.deko.forEach(([ad,x,y],k)=>{const q=yerles(x,y,ad==='masa'?2:5,ad==='masa');if(!q)return;const [t,a,b]=ad.split(':'),n=t==='masa'?masa(a?0:hash(k,1,68)<.7?0:hash(k,2,68)<.5?1:2):t==='bank'?bank():t==='m2'?m2():tabela(a,b);objAdd({x:q[0],y:q[1],k:'deco',n});const i=Math.floor(q[0])+Math.floor(q[1])*GW;BLK[i]=1;if(t==='tabela'){BLK[i-1]=1;BLK[i+1]=1}});
 // ana kapıların önünde iki bayrak
 for(const k of ['tas','sil','gum']){const b=Y40.B[k],a=BA[b],d=DOORS[b].filter(d=>!d.side||d.side==='s').sort((p,q)=>q.y-p.y)[0];if(!d)continue;for(const dx of[-3,4]){const x=d.x+dx,y=d.y+2;if(bosmu(x,y)){const o={x:x+.5,y:y+.9,k:'flag'};OBJ.push(o);bucket(o);BLK[x+y*GW]=1}}}
 // ---------- teleferik: istasyon tekeri, halatlar ve gidip gelen iki kabin (yalnız hat çalışırken)
 const IST={t:{b:Y40.B.tt,d:[.909,-.417],L:92},m:{b:Y40.B.tm,d:[-.912,.41],L:78}};
 let kabinSpr=null;
 function kabin(){if(kabinSpr)return kabinSpr;const c=cv(48,52),g=c.getContext('2d');R(g,20,0,8,4,'#d8a628');R(g,20,0,8,1,'#ffe07a');R(g,23,3,2,13,'#3b4048');R(g,14,14,20,3,'#3b4048');R(g,1,16,46,35,'#24303f');R(g,2,17,44,33,'#eef1f2');R(g,2,17,44,5,'#d8453a');R(g,2,17,44,1,'#f58a72');R(g,2,42,44,8,'#c8372f');R(g,2,49,44,1,'#8f2722');for(let i=0;i<3;i++){R(g,4+i*14,24,12,15,'#4f7f9c');R(g,5+i*14,25,10,13,'#9fd0e4');R(g,5+i*14,25,4,13,'#d3eef6')}R(g,23,22,1,28,'#aeb7bd');yz(g,'TF1',24,41,1,'#fff');return kabinSpr=c}
 function telCiz(){
  if(P.inside>=0||P.y<Y40.H0)return;const S=IST[G33.nerde()];if(!S)return;const a=BA[S.b],k=TS*Z,cx=Math.round(cam.x*k-VW/2),cy=Math.round(cam.y*k-VH/2),x0=(a.x0+a.x1)/2+.5,y0=a.y0+1.4,X=u=>x0+S.d[0]*u,Y=u=>y0+S.d[1]*u,yk=u=>3.6+Math.min(u,70)*.13,p=[-S.d[1],S.d[0]];
  const sx=(u,o)=>(X(u)+p[0]*o)*k-cx,sy=(u,o,h)=>(Y(u)+p[1]*o-h)*k-cy;if(Math.abs(X(30)-cam.x)>90||Math.abs(Y(30)-cam.y)>90)return;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.lineWidth=Math.max(1,Z*.8);
  for(const o of[-1.5,1.5]){ctx.strokeStyle='rgba(30,36,46,.85)';ctx.beginPath();ctx.moveTo(sx(0,o),sy(0,o,yk(0)));ctx.lineTo(sx(S.L,o),sy(S.L,o,yk(S.L)));ctx.stroke()}
  // istasyonun üstündeki makara
  const w=4.6*k,h=1.1*k,qx=x0*k-cx,qy=(y0-3.6)*k-cy;ctx.fillStyle='#2b3440';ctx.fillRect(Math.round(qx-w/2),Math.round(qy-h/2),Math.round(w),Math.round(h));ctx.fillStyle='#d8453a';ctx.fillRect(Math.round(qx-w/2),Math.round(qy-h/2),Math.round(w),Math.max(1,Math.round(h*.3)));for(const s of[-1,1]){ctx.fillStyle='#4b525c';ctx.fillRect(Math.round(qx+s*w*.4-Z),Math.round(qy),Math.max(1,Math.round(2*Z)),Math.round(3*k))}
  const don=G33.telAcik(),f=(TIME/34)%1;
  for(const [i,o] of [[0,-1.5],[1,1.5]]){let q=don?(f+i*.5)%1:i?.96:.46;const u=q<.44?q/.44:q<.5?1:q<.94?1-(q-.5)/.44:0;if(u>=1)continue;const U=u*S.L,h_=yk(U),s=kabin(),W=48*Z*.95,H=52*Z*.95;
   ctx.fillStyle='rgba(20,28,40,.2)';ctx.fillRect(Math.round(sx(U,o)-W*.34),Math.round(sy(U,o,0)-2*Z),Math.round(W*.68),Math.round(4*Z));
   ctx.globalAlpha=Math.min(1,(S.L-U)/8);ctx.drawImage(s,Math.round(sx(U,o)-W/2+Math.sin(TIME*1.3+i)*Z*.8*(don?1:0)),Math.round(sy(U,o,h_)-1),Math.round(W),Math.round(H));ctx.globalAlpha=1}
  ctx.restore()}
 const yel0=breeze127;breeze127=function(){try{telCiz()}catch(e){}return yel0()};breeze127.rm=yel0.rm;
 // ---------- cadde trafiği: yalnız bulunduğun kampüsün önündeki yolda
 const TUR=['arac_taksi','arac_sedan_beyaz','arac_hatchback_kirmizi','arac_taksi','arac_suv_beyaz','arac_minibus_beyaz','arac_sedan_kirmizi','arac_motosiklet_kirmizi','arac_hatchback_lacivert','arac_panelvan_beyaz'],YOL=SEHIR.araba.filter(q=>q.p.length>20).map(q=>({ada:q.ada,r:mkRoute(q.p,[],false)})),ARB=[];
 YOL.forEach((y,j)=>{const n=y.r.LEN>150?3:2;for(let i=0;i<n;i++){const v={r:y.r,kind:'car',spr:TUR[(j*3+i)%TUR.length],s:y.r.LEN*(i+.4)/n,v:0,wait:0,last:-1,on:false,t:1e9,sehir:y.ada};ARB.push(v);VEH.push(v)}});
 let son='';function trafik(){const n=P?G33.nerde():'a';if(n===son)return;son=n;ARB.forEach((v,i)=>{const a=v.sehir===n;v.on=a;v.t=a?0:1e9;v.v=0;if(a)v.s=v.r.LEN*(.08+.84*((i*.37)%1))})}
 setInterval(()=>{if(!TITLE_ON)trafik()},700);
 return{telCiz,trafik,ARB,kit}
})();
