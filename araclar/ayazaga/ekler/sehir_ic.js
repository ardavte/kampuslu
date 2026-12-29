// ===== G68 · Avlulu tarihî binaların içi: avluyu çeviren koridor, dışında stüdyolar ve salonlar =====
// Plan elle çizilmez: binanın haritadaki dış çizgisinden ve avlusundan üretilir. Koridor avluya, odalar dışarı bakar.
const IC68=(()=>{
 const R=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 // ---------- yeni eşyalar: [en, boy, kaplanan hücre eni, boyu]
 const es=(ad,w,h,tw,th,fn)=>{const c=cv(w,h),g=c.getContext('2d');fn(g);XSPR['x_'+ad]=c;ICJ['x_'+ad]=[0,0,w,h,tw,th]};
 const cizgi=(g,x,y,w,h,s)=>{R(g,x,y,w,h,'#d3c7a8');R(g,x,y,w-1,h-1,'#fbf8ee');const r=i=>hash(s,i,677);if(s%3===0){R(g,x+3,y+h-6,w-7,1,'#4a5a70');for(let i=0;i<4;i++){const q=4+Math.floor(r(i)*(h-12));R(g,x+3+i*(w-8)/4,y+h-6-q,(w-8)/4-1,q,i%2?'#8fa2b8':'#b7c4d2');R(g,x+3+i*(w-8)/4,y+h-6-q,(w-8)/4-1,1,'#4a5a70')}}
  else if(s%3===1){R(g,x+3,y+3,w-7,h-7,'#5b6b80');R(g,x+4,y+4,w-9,h-9,'#fbf8ee');R(g,x+3+(w-7)*.45,y+3,1,h-7,'#5b6b80');R(g,x+3,y+3+(h-7)*.5,(w-7)*.45,1,'#5b6b80');R(g,x+w-9,y+h-8,3,3,'#d8694a')}
  else{R(g,x+3,y+3,w-7,(h-7)*.55,'#a9c4b4');R(g,x+5,y+6,w-13,(h-7)*.4,'#d9a86a');for(let i=0;i<3;i++)R(g,x+3,y+h-7+i*2,(w-8)*(.5+r(i)*.5),1,'#8a8f98')}};
 es('pafta',64,30,4,0,g=>{R(g,0,0,64,30,'#7c5a3c');R(g,1,1,62,28,'#c2a27a');cizgi(g,3,3,18,23,0);cizgi(g,23,4,18,22,1);cizgi(g,43,3,18,23,2);for(const x of[11,31,51])R(g,x,2,2,2,'#d8453a')});
 es('pafta2',32,30,2,0,g=>{R(g,0,0,32,30,'#7c5a3c');R(g,1,1,30,28,'#c2a27a');cizgi(g,2,3,13,17,4);cizgi(g,17,5,13,20,5);R(g,8,2,2,2,'#d8453a');R(g,22,3,2,2,'#3a78c8')});
 es('ayakli',46,44,3,1,g=>{R(g,3,40,40,3,'rgba(30,24,30,.3)');for(const x of[4,40]){R(g,x,6,2,36,'#4a5058');R(g,x-2,40,6,2,'#4a5058')}R(g,6,4,34,28,'#e9e4d6');R(g,6,4,34,1,'#fffdf6');R(g,6,31,34,2,'#b8b09c');cizgi(g,9,7,13,21,7);cizgi(g,24,7,13,21,9)});
 // Milo Venüsü: baş hafif yana dönük, saç ortadan ayrık ve arkada topuz, iki kol da kopuk, kumaş kalçadan aşağı, sol diz önde
 es('venus',30,74,1,1,g=>{const A='#fffdf6',B='#f3eee1',C='#ddd5c4',D='#bfb5a1',E='#978c78',F='#6f6656',p=(x,y,w,h,k)=>R(g,x+3,y,w,h,k);
  R(g,1,70,28,3,'rgba(30,24,30,.35)');
  // kaide
  p(1,48,22,3,A);p(1,51,22,1,D);p(2,52,20,16,B);p(18,52,4,16,C);p(21,52,1,16,D);p(5,55,12,9,A);p(5,55,12,1,D);p(5,63,12,1,C);p(7,58,8,1,E);p(8,60,6,1,E);p(0,67,24,3,A);p(0,69,24,2,D);
  // satır satır gövde: [y, sol, sağ]; ışık soldan
  const G=[[9,9,16],[10,7,18],[11,6,19],[12,5,19],[13,5,19],[14,5,18],[15,5,17],[16,5,16],[17,5,16],[18,8,16],[19,9,15],[20,9,15],[21,8,15],[22,8,16],[23,8,16],[24,7,17],[25,7,17],[26,6,17],[27,6,18],[28,6,18],[29,6,18],[30,6,19],[31,6,19],[32,6,19],[33,6,20],[34,6,20],[35,6,20],[36,6,19],[37,6,19],[38,6,18],[39,6,18],[40,6,18],[41,6,19],[42,5,19],[43,5,19],[44,5,20],[45,5,20]];
  for(const [y,a,b] of G){const w=b-a+1;p(a,y,w,1,B);p(a,y,1,1,C);p(a+1,y,Math.max(1,Math.round(w*.3)),1,A);p(b-Math.round(w*.24),y,Math.round(w*.24)+1,1,C);p(b,y,1,1,D)}
  // boyun ve baş
  p(11,6,4,4,B);p(14,6,1,4,D);p(11,8,3,1,C);p(10,1,6,6,B);p(10,2,3,4,A);p(15,2,1,5,C);p(11,7,4,1,C);
  p(10,0,6,1,D);p(9,1,8,1,D);p(11,0,2,1,C);p(9,2,2,3,D);p(15,2,2,3,E);p(12,1,1,1,F);p(9,1,3,1,E);p(16,3,2,2,E);p(17,3,1,1,D);p(9,4,1,2,E);
  p(11,3,1,1,E);p(14,3,1,1,E);p(12,3,1,2,A);p(13,4,1,1,D);p(12,5,2,1,E);p(12,6,2,1,C);
  // omuz, göğüs, karın
  p(8,10,3,1,A);p(12,10,3,1,C);p(8,13,3,2,A);p(13,13,3,2,A);p(8,16,3,1,D);p(13,16,3,1,D);p(11,13,1,4,C);p(7,15,1,2,C);p(12,18,1,5,C);p(9,18,1,3,A);p(12,24,1,1,E);p(10,25,5,1,C);
  // kopuk kollar: solda dirseğin üstünde, sağda omuzun hemen altında kırık yüzey
  p(5,12,2,5,A);p(7,13,1,5,D);p(5,17,3,1,E);p(5,16,1,1,C);p(6,17,1,1,F);p(17,12,2,2,C);p(17,14,2,1,E);p(18,13,2,1,D);p(19,12,1,2,E);p(16,14,1,3,D);
  // kalçada toplanan kumaş: iki yandan ortaya doğru sarkar
  for(let x=6;x<=18;x++){const y=25+Math.round(2.6*Math.sin((x-4.5)/15*3.14)+(x<8?1:0));p(x,y-1,1,1,x>13?C:D);p(x,y,1,1,x>15?B:A);p(x,y+1,1,1,x>14?C:B);p(x,y+2,1,1,D);p(x,y+3,1,1,x%4===1?E:C)}
  // etek: öne çıkan dizden ayak ucuna inen geniş kıvrımlar
  const kat=(x0,y0,x1,y1,eg,k,w)=>{for(let y=y0;y<=y1;y++){const t=(y-y0)/(y1-y0);p(Math.round(x0+(x1-x0)*t+Math.sin(t*3.14)*eg),y,w||1,1,k)}};
  kat(7,31,6,45,0,D);kat(9,31,7,45,.4,A);kat(11,32,8,45,.4,E);kat(12,32,9,45,.6,A,2);kat(14,33,11,45,.8,D);kat(15,40,13,45,0,E);kat(16,40,14,45,0,A,2);kat(18,39,17,45,0,D);kat(19,36,19,45,.3,E);
  p(15,31,4,6,B);p(15,31,3,4,A);p(18,32,2,4,C);p(15,37,3,1,C);p(16,38,3,1,E);p(14,34,1,4,D);
  for(let x=5;x<=20;x+=2)p(x,45,1,1,D);p(7,46,4,2,B);p(7,47,4,1,D);p(8,46,1,1,A);p(5,46,2,1,E);p(11,46,9,1,E);p(3,47,18,1,C)});
 es('kaide',18,32,1,1,g=>{R(g,2,28,15,3,'rgba(30,24,30,.3)');R(g,3,14,12,15,'#e7e3da');R(g,12,14,3,15,'#c4bfb3');R(g,2,12,14,3,'#fbf9f3');R(g,4,8,5,5,'#f6f2e6');R(g,9,4,4,9,'#ded8c8');R(g,4,8,5,1,'#fff');R(g,9,4,4,1,'#fff');R(g,6,10,1,2,'#8f98a5');R(g,10,7,1,2,'#8f98a5');R(g,10,10,1,1,'#8f98a5')});
 es('rulo',14,24,1,1,g=>{R(g,1,21,12,2,'rgba(30,24,30,.3)');for(const [x,y,c] of [[3,1,'#f7f3e6'],[7,3,'#cfe0ea'],[10,0,'#f0dfc0']]){R(g,x,y,3,14,c);R(g,x,y,3,1,'#8a8f98')}R(g,2,11,11,12,'#5a6a7c');R(g,2,11,11,2,'#8196ab');R(g,10,13,3,10,'#46535f')});
 es('lazer',46,36,3,1,g=>{R(g,2,33,42,3,'rgba(30,24,30,.3)');R(g,2,12,42,22,'#d5dade');R(g,2,30,42,4,'#8b939b');R(g,2,6,42,12,'#3b4653');R(g,4,8,30,8,'#e07a3a');R(g,5,9,28,6,'#f4a765');R(g,36,8,6,4,'#7fe0c0');R(g,17,8,2,8,'#5a2f1c');R(g,37,14,2,2,'#d8453a');R(g,40,14,2,2,'#5cc46a');R(g,4,20,38,1,'#b4bcc3')});
 es('uzunmasa68',64,30,4,1,g=>{R(g,2,26,60,4,'rgba(30,24,30,.3)');R(g,4,16,4,12,'#5a3f2b');R(g,56,16,4,12,'#5a3f2b');R(g,1,8,62,10,'#c99b63');R(g,1,8,62,2,'#e8c58e');R(g,1,17,62,2,'#8f6538');cizgi(g,6,5,16,11,1);cizgi(g,40,5,14,11,2);R(g,26,3,6,8,'#f3efe2');R(g,31,6,5,5,'#dcd6c6');R(g,26,3,6,1,'#fff')});
 es('dokuma',62,46,4,1,g=>{R(g,3,42,56,4,'rgba(30,24,30,.3)');for(const x of[3,55]){R(g,x,4,4,39,'#7a5334');R(g,x,4,1,39,'#a77c50')}R(g,3,4,56,4,'#8f6540');R(g,3,4,56,1,'#c09566');for(let i=0;i<24;i++)R(g,8+i*2,8,1,20,i%3?'#e9e1cf':'#c9bfa6');for(let i=0;i<9;i++)R(g,8,20+i*2,46,1,['#b9453c','#e6b94c','#3f7fa8'][i%3]);R(g,6,16,50,3,'#5b3b22');R(g,5,32,52,6,'#a8784a');R(g,5,32,52,2,'#d2a574');R(g,8,36,46,3,'#b9453c')});
 es('kumas',46,34,3,1,g=>{R(g,2,31,42,3,'rgba(30,24,30,.3)');R(g,4,18,3,14,'#5a3f2b');R(g,39,18,3,14,'#5a3f2b');R(g,1,12,44,8,'#d9dee2');R(g,1,12,44,1,'#fff');['#b9453c','#3f7fa8','#e6b94c','#4f8f6a','#8a5aa0'].forEach((k,i)=>{R(g,4+i*8,6,7,9,k);R(g,4+i*8,6,7,2,'rgba(255,255,255,.35)')})});
 es('motor',44,38,3,1,g=>{R(g,2,34,40,4,'rgba(30,24,30,.3)');R(g,4,27,36,8,'#4a525b');R(g,4,27,36,1,'#7d8893');R(g,8,10,28,18,'#8c949c');R(g,8,10,28,2,'#c5ccd2');for(let i=0;i<4;i++){R(g,10+i*6,4,4,7,'#b9453c');R(g,10+i*6,4,4,1,'#ee8a78');R(g,11+i*6,13,2,12,'#5c656e')}R(g,2,15,6,10,'#2f353c');R(g,3,17,4,6,'#7d8893');R(g,36,17,5,3,'#c98f3c');R(g,38,20,3,9,'#c98f3c')});
 Object.assign(RSTY,{studyo:['parke_mese','sinif'],juri:['parke_acik','ahsap'],atolye:['cimento_atolye','beton'],hol68:['granit_koyu','taskisla'],kafe68:['kantin_karo','tugla'],salon68:['hali_bordo','ahsap'],kut68:['parke_ceviz','ahsap'],ders68:['granit_gri','sinif'],bilg68:['epoksi_mavi','lab'],ofis68:['parke_mese','ofis'],wc68:['fayans_beyaz','tuvalet'],tezgah68:['cimento_atolye','beton'],lab68:['epoksi_gri','lab'],kumas68:['parke_acik','sinif'],masa68:['hali_gri','ofis']});
 // ---------- plan: avlu ve dış çizgiden koridor, duvar, oda, kapı
 function plan(K,w,h,b,ayar){
  const n=w*h,D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],D4=D8.slice(0,4),ic=(x,y)=>x>=0&&y>=0&&x<w&&y<h,a=BA[b];
  const V=new Int8Array(n);// 0 dış, 1 bina, 2.. avlular
  for(let i=0;i<n;i++)V[i]=K[i]?1:-1;
  const doldur=(s,v)=>{const q=[s];V[s]=v;for(let k=0;k<q.length;k++){const x=q[k]%w,y=(q[k]/w)|0;for(const [u,t] of D4){const X=x+u,Y=y+t;if(ic(X,Y)&&V[X+Y*w]===-1){V[X+Y*w]=v;q.push(X+Y*w)}}}return q};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((!x||!y||x===w-1||y===h-1)&&V[x+y*w]===-1)doldur(x+y*w,0);
  const avlu=[];for(let i=0;i<n;i++)if(V[i]===-1){const v=2+avlu.length,q=doldur(i,v);if(q.length<40){for(const j of q)V[j]=0;continue}const A={v,ust:{},alt:{},sol:{},sag:{},x:0,y:0};for(const j of q){const x=j%w,y=(j/w)|0;A.x+=x/q.length;A.y+=y/q.length;A.ust[x]=Math.min(A.ust[x]??1e9,y);A.alt[x]=Math.max(A.alt[x]??-1,y);A.sol[y]=Math.min(A.sol[y]??1e9,x);A.sag[y]=Math.max(A.sag[y]??-1,x)}avlu.push(A)}
  // avlusu bir yandan açık bina (U plan): dışbükey sınırın içinde kalan en büyük boşluk avlu sayılır
  if(!avlu.length){const N=[];for(let y=0;y<h;y++){let l=-1,s=-1;for(let x=0;x<w;x++)if(V[x+y*w]===1){if(l<0)l=x;s=x}if(l>=0)N.push([l,y],[s,y])}
   const zar=N=>{const u=[];for(const p of N){while(u.length>1&&(u[u.length-1][0]-u[u.length-2][0])*(p[1]-u[u.length-2][1])-(u[u.length-1][1]-u[u.length-2][1])*(p[0]-u[u.length-2][0])<=0)u.pop();u.push(p)}return u};
   N.sort((m,n)=>m[0]-n[0]||m[1]-n[1]);const Z=zar(N).slice(0,-1).concat(zar(N.slice().reverse()).slice(0,-1)),ici=(x,y)=>Z.every((p,i)=>{const q=Z[(i+1)%Z.length];return(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0])>=0});
   const M=new Uint8Array(n);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(V[x+y*w]===0&&ici(x,y))M[x+y*w]=1;let en=[];for(let i=0;i<n;i++){if(M[i]!==1)continue;const q=[i];M[i]=2;for(let k=0;k<q.length;k++){const x=q[k]%w,y=(q[k]/w)|0;for(const [u,t] of D4){const X=x+u,Y=y+t;if(ic(X,Y)&&M[X+Y*w]===1){M[X+Y*w]=2;q.push(X+Y*w)}}}if(q.length>en.length)en=q}
   if(en.length<150)return null;const A={v:2,ust:{},alt:{},sol:{},sag:{},x:0,y:0};for(const j of en){V[j]=2;const x=j%w,y=(j/w)|0;A.x+=x/en.length;A.y+=y/en.length;A.ust[x]=Math.min(A.ust[x]??1e9,y);A.alt[x]=Math.max(A.alt[x]??-1,y);A.sol[y]=Math.min(A.sol[y]??1e9,x);A.sag[y]=Math.max(A.sag[y]??-1,x)}avlu.push(A)}
  const uz=kaynak=>{const d=new Int16Array(n).fill(999),o=new Int8Array(n),q=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(kaynak(V[x+y*w])){d[x+y*w]=0;o[x+y*w]=V[x+y*w];q.push(x+y*w)}}for(let k=0;k<q.length;k++){const x=q[k]%w,y=(q[k]/w)|0;for(const [u,t] of D8){const X=x+u,Y=y+t,j=X+Y*w;if(ic(X,Y)&&V[j]===1&&d[j]>d[q[k]]+1){d[j]=d[q[k]]+1;o[j]=o[q[k]];q.push(j)}}}return{d,o}};
  const C=uz(v=>v>=2),O=uz(v=>v===0),kor=ayar.kor||4;
  const disi=(x,y)=>D8.some(([u,t])=>!ic(x+u,y+t)||V[x+u+(y+t)*w]===0);
  const kanat=new Array(n);
  const boy=(L,k0,k1)=>{const t=Math.max(1,Math.round((k1-k0+1)/L));return k=>Math.min(t-1,Math.floor((k-k0)/((k1-k0+1)/t)))};
  for(const A of avlu){const xs=Object.keys(A.ust).map(Number),ys=Object.keys(A.sol).map(Number),L=ayar.boy||14;A.bx=boy(L,Math.min(...xs),Math.max(...xs));A.by=boy(L,Math.min(...ys),Math.max(...ys))}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=x+y*w;if(V[i]!==1)continue;const c=C.d[i];
   if(disi(x,y)||c===1){K[i]=2;continue}if(c<=1+kor){K[i]=3;continue}if(c===2+kor){K[i]=2;continue}K[i]=1;
   const A=avlu[C.o[i]-2],q=[];if(A.ust[x]!=null){if(y<A.ust[x])q.push(['N',A.ust[x]-y,A.bx(x)]);if(y>A.alt[x])q.push(['S',y-A.alt[x],A.bx(x)])}if(A.sol[y]!=null){if(x<A.sol[y])q.push(['W',A.sol[y]-x,A.by(y)]);if(x>A.sag[y])q.push(['E',x-A.sag[y],A.by(y)])}
   q.sort((m,n)=>m[1]-n[1]);kanat[i]=A.v+(q.length?q[0][0]+q[0][2]:(y<A.y?'n':'s')+(x<A.x?'w':'e'))}
  // dış kapının ardındaki oda baştan giriş holü olarak ayrılır; duvarlar kapının iki yanına kayar
  Kampus128.exits[b].forEach((g,z)=>{if(g.parent>=0)return;const gx=g.i%GW-a.x0,gy=((g.i/GW)|0)-a.y0,yan=Math.abs(g.d)===1,s=Math.sign(g.d),dx=yan?gx+s:gx,dy=yan?gy:gy+s;if(ic(dx,dy)&&V[dx+dy*w]>1)return;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(K[x+y*w]!==1)continue;const u=yan?y-gy:x-gx,v=yan?(gx-x)*s:(gy-y)*s;if(u>=-5&&u<=6&&v>=0&&v<32)kanat[x+y*w]='H'+z}});
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=x+y*w;if(K[i]===1&&kanat[i]&&((K[i+1]===1&&kanat[i+1]!==kanat[i])||(y<h-1&&K[i+w]===1&&kanat[i+w]!==kanat[i])))K[i]=2}
  // duvar yüzü iki hücre: altında zemin olan duvarın üstü de duvar
  for(let y=h-2;y>0;y--)for(let x=0;x<w;x++){const i=x+y*w;if(K[i]===2&&(K[i+w]===1||K[i+w]===3)&&(K[i-w]===1||K[i-w]===3))K[i-w]=2}
  // odalar
  const oda=new Int16Array(n).fill(-1),L=[];
  for(let i=0;i<n;i++){if(K[i]!==1||oda[i]>=0)continue;const r={id:L.length,c:[i],k:{}};oda[i]=r.id;for(let k=0;k<r.c.length;k++){const x=r.c[k]%w,y=(r.c[k]/w)|0;if(kanat[r.c[k]])r.k[kanat[r.c[k]]]=(r.k[kanat[r.c[k]]]||0)+1;for(const [u,t] of D4){const j=x+u+(y+t)*w;if(K[j]===1&&oda[j]<0){oda[j]=r.id;r.c.push(j)}}}
   r.kanat=Object.keys(r.k).sort((p,q)=>r.k[q]-r.k[p])[0]||'';r.x=r.c.reduce((s,j)=>s+j%w,0)/r.c.length;r.y=r.c.reduce((s,j)=>s+((j/w)|0),0)/r.c.length;L.push(r)}
  // dış kapısı olan oda giriş holüdür
  for(const g of Kampus128.exits[b]){const x=g.i%GW-a.x0,y=((g.i/GW)|0)-a.y0;for(let e=1;e<4;e++){const j=x-Math.sign(g.d%GW)*(Math.abs(g.d)===1?e:0)+(y-(Math.abs(g.d)===GW?Math.sign(g.d)*e:0))*w;if(oda[j]>=0){L[oda[j]].hol=true;break}}}
  for(const r of L){if(r.c.length<16)continue;const ad=[];
   for(const j of r.c)for(const [u,t] of D4){let k=j,z=0;do{k+=u+t*w;z++}while(K[k]===2&&z<3);if(z<2||K[k]!==3)continue;const p=[];for(let e=1;e<z;e++)p.push(j+(u+t*w)*e);const s=u?w:1,duz=p.every(q=>K[q-s]===2&&K[q+s]===2);if(!duz)continue;const x=j%w,y=(j/w)|0;ad.push({p,s,yon:u?0:1,m:Math.hypot(x-r.x,(y-r.y))+(u?0:-2)})}
   ad.sort((p,q)=>p.m-q.m);const d=ad[0];if(!d)continue;const en=r.hol?2:0;
   for(let e=-en;e<=en;e++)for(const q of d.p){const j=q+e*d.s;if(K[j]===2)K[j]=3}
   if(!r.hol){const q=d.yon?Math.max(...d.p):d.p[0];K[q]=6}r.kapi=d.p[0]}
  return{oda,L,avlu,w,h}
 }
 // ---------- döşeme yardımcıları
 function ust(r,kk){const o=[];const gor={};for(const j of r.c)gor[j]=1;let k=null;for(let x=r.x0;x<=r.x1;x++){let y=-1;for(let q=r.y0;q<=r.y1;q++)if(kk(x,q)===1||kk(x,q)===4){y=q;break}if(y<0||kk(x,y-1)!==2){k=null;continue}if(k&&k.y===y)k.x1=x;else o.push(k={x0:x,x1:x,y})}return o}
 function doser(r,o,b){const U=ust(r,o.kk),bos=U.map(u=>({...u}));
  // duvara sırayla asar: genişliği tw hücre olan nesne, altY piksel yüksekliğinde
  const as=(ad,tw,altY,cam)=>{let e=null;for(const u of bos)if(u.x1-u.x0+1>=tw&&(!cam||o.kk(u.x0,u.y-2)===0)&&(!e||Math.abs((u.x0+u.x1)/2-o.cx)<Math.abs((e.x0+e.x1)/2-o.cx)))e=u;if(!e)return false;const x=e.x0+Math.floor((e.x1-e.x0+1-tw)/2);o.wput(ad,x,e.y,altY);bos.push({x0:x+tw,x1:e.x1,y:e.y});e.x1=x-1;return[x,e.y]};
  const pencere=()=>{const win=SEAS==='kis'&&LF.weather==='kar'?'kar':CLOCK>=19*60||CLOCK<6.5*60?'gece':'gunduz';for(const u of bos.slice())if(o.kk(u.x0,u.y-2)===0)for(let x=u.x0+1;x+1<=u.x1;x+=5){o.wput('pencere_kemerli_'+win,x,u.y,38);const kal=bos.find(q=>q.y===u.y&&x>=q.x0&&x<=q.x1);if(kal){bos.push({x0:x+2,x1:kal.x1,y:kal.y});kal.x1=x-1}}};
  const otur=(x,y,p,d)=>{if(o.rn()<p)o.np.push({x:o.a.x0+x+.5,y:o.a.y0+y+.85,d:d??3,sit:1})};
  const kose=(...ad)=>{const q=[[r.x0,r.y1],[r.x1,r.y1],[r.x1,r.y0+1],[r.x0,r.y0+1]];let k=0;for(const n of ad){for(;k<16;k++){const [x,y]=q[k%4],s=Math.floor(k/4);if(o.put(r,n,x+(k%4===0||k%4===3?s:-s-(ICJ[n][4]>1?ICJ[n][4]-1:0)),y)){k++;break}}}};
  const ayak=(x,y,g)=>o.put(r,'sandalye_'+g+'_arka',x,y,{nb:1});
  const yazi=(n,x,y,t)=>o.acts.push({x:o.a.x0+x,y:o.a.y0+y,k:'s68',n,t});
  // yukarıdan başlayıp hx'e en yakın boş yere koyar
  const bul=(ad,hx,y0,y1)=>{for(let y=y0;y<=(y1??r.y1);y++)for(let e=0;e<=r.x1-r.x0;e++)for(const x of e?[hx+e,hx-e]:[hx])if(x>=r.x0&&x<=r.x1&&o.put(r,ad,x,y))return[x,y];return null};
  return{as,pencere,otur,kose,ayak,yazi,bos,bul}}
 const TUR={
  studyo(r,o,d,b){d.pencere();d.as('x_pafta',4,30);d.as('x_pafta',4,30);d.as('x_pafta2',2,30);let k=0,ilk=null;
   for(let y=r.y0+2;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=4){const ad=(k++)%4===2?'maket_masasi':'cizim_masasi';if(!o.put(r,ad,x,y))continue;if(!ilk)ilk=[x+1.5,y+1.6];d.ayak(x+1,y+1,'ahsap');d.otur(x+1,y+1,.55);if(ad==='maket_masasi')d.ayak(x+2,y+1,'ahsap')}
   d.kose('x_rulo','x_kaide','saksi_ficus','cop_kagit');if(ilk&&b===Y40.B.tas)d.yazi('studyo',ilk[0],ilk[1],'✏️ Eskiz masasına otur');r.cl=1},
  juri(r,o,d,b){d.pencere();d.as('x_pafta',4,30);d.as('x_pafta',4,30);d.as('x_pafta2',2,30);const cy=Math.floor((r.y0+r.y1)/2);let v=0;
   for(let y=r.y0+3;y<=r.y1-1;y+=4)for(let x=r.x0+1;x+2<=r.x1;x+=5)if((v++)%2===0)o.put(r,'x_ayakli',x,y);else o.put(r,'x_kaide',x+1,y);
   o.put(r,'x_uzunmasa68',Math.max(r.x0+1,o.cx-2),cy+1);for(let i=0;i<4;i++){d.ayak(Math.max(r.x0+1,o.cx-2)+i,cy+2,'siyah');d.otur(Math.max(r.x0+1,o.cx-2)+i,cy+2,.6)}d.kose('saksi_palmiye','x_rulo');if(b===Y40.B.tas)d.yazi('juri',o.cx+.5,cy+3.2,'📐 Jüriyi izle')},
  atolye(r,o,d){d.pencere();d.as('x_pafta2',2,30);d.as('yangin_dolabi',1,30);const S=['maket_masasi','x_lazer','maket_masasi','3d_yazici_k0','cnc_makinesi','maket_masasi'];let k=0,ilk=null;
   for(let y=r.y0+2;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=4){const ad=S[(k++)%S.length];if(!o.put(r,ad,x,y))continue;if(ad==='maket_masasi'){d.ayak(x,y+1,'ahsap');d.ayak(x+2,y+1,'ahsap');d.otur(x,y+1,.45)}if(!ilk&&ad==='x_lazer')ilk=[x+1.5,y+1.6]}
   d.kose('x_rulo','x_kaide','cop_kagit','dosya_dolabi_2');if(ilk)d.yazi('atolye',ilk[0],ilk[1],'🔪 Lazer kesici')},
  salon68(r,o,d){const t=d.as('perde_projeksiyon_inik',4,40);d.as('turk_bayragi',2,26);d.pencere();const x0=t?t[0]:o.cx-2,y0=t?t[1]:r.y0;o.put(r,'amfi_kursu_masasi',x0,y0+1);o.put(r,'kursu',x0+4,y0+1);
   for(let y=y0+4;y<=r.y1;y+=2)for(let x=r.x0+1;x<=r.x1-1;x++){if(x===x0+1||x===x0+2)continue;if(o.put(r,'amfi_koltuk_bordo_arka',x,y,{nb:1}))d.otur(x,y-.02,.2)}r.cl=1},
  ders68(r,o,d){d.pencere();const t=d.as('akilli_tahta',4,31);d.as('turk_bayragi',2,26);d.as('duvar_saati',1,12);const x0=t?t[0]:o.cx-2,y0=t?t[1]:r.y0;o.put(r,'hoca_masasi',x0,y0+1);
   for(let y=y0+4;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=4)if(o.put(r,'sira_ikili',x,y)){d.ayak(x,y+1,'mavi');d.ayak(x+2,y+1,'mavi');d.otur(x,y+1,.3);d.otur(x+2,y+1,.25)}d.kose('cop_kutusu','saksi_ficus');r.cl=1},
  bilg68(r,o,d){d.pencere();d.as('akilli_tahta',4,31);d.as('ilan_panosu_kucuk',2,14);for(let y=r.y0+3;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=4)if(o.put(r,'bilgisayar_masasi_cift',x,y)){o.put(r,'koltuk_ofis_arka',x,y+1,{nb:1});o.put(r,'koltuk_ofis_arka',x+2,y+1,{nb:1});d.otur(x,y+1,.35)}d.kose('sunucu_rafi_k0','yazici_ofis');r.cl=1},
  kut68(r,o,d){d.pencere();for(const u of d.bos)for(let x=u.x0;x+1<=u.x1;x+=2)o.put(r,'kitaplik_uzun',x,u.y);const m=Math.floor((r.y0+r.y1)/2);
   for(let y=r.y0+3;y<=m;y+=3)for(let x=r.x0+1;x+1<=r.x1-1;x+=4)o.put(r,'kitaplik_koyu_ahsap',x,y);for(let y=m+2;y+1<=r.y1-1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=5)if(o.put(r,'okuma_masasi_uzun',x,y)){d.ayak(x,y+1,'ahsap');d.ayak(x+2,y+1,'ahsap');d.otur(x,y+1,.5);d.otur(x+2,y+1,.35)}
   o.put(r,'danisma_tezgahi',o.cx-2,r.y1,{act:{k:'lib'}})||o.put(r,'danisma_tezgahi',o.cx-2,r.y1-1,{act:{k:'lib'}});d.kose('dunya_kuresi','iade_kutusu')},
  kafe68(r,o,d){const t=d.bos.slice().sort((p,q)=>(q.x1-q.x0)-(p.x1-p.x0))[0],x0=t?t.x0:r.x0,y0=t?t.y:r.y0;o.put(r,'kantin_tezgah',x0+1,y0+1,{act:{k:'menu',m:'kafe'}})||o.put(r,'kantin_tezgah_kisa',x0+1,y0+1,{act:{k:'menu',m:'kafe'}});o.put(r,'x_espresso',x0+5,y0+1);o.put(r,'kasa',x0+7,y0+1);o.put(r,'buzdolabi_camli',x0+9,y0);d.pencere();d.as('x_pafta2',2,30);
   for(let y=y0+4;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+1<=r.x1-1;x+=4)if(o.put(r,'kantin_masa_kare',x,y)){d.ayak(x,y+1,'ahsap');d.ayak(x+1,y+1,'ahsap');o.put(r,'sandalye_ahsap_on',x,y-1,{nb:1});d.otur(x,y+1,.5);if(o.rn()<.3)o.np.push({x:o.a.x0+x+.5,y:o.a.y0+y-.15,d:0,sit:1})}d.kose('saksi_ficus','cop_kutusu')},
  ofis68(r,o,d){d.pencere();d.as('ilan_panosu_kucuk',2,14);d.as('tarihi_portre',2,26);let k=0;for(let y=r.y0+3;y<=r.y1-1;y+=4)for(let x=r.x0+1;x+1<=r.x1;x+=5)if(o.put(r,'hoca_masasi_kisa',x,y)){o.put(r,'koltuk_ofis_on',x+1,y-1,{nb:1});if(o.rn()<.5)o.np.push({x:o.a.x0+x+1.5,y:o.a.y0+y-.1,d:0,sit:1});k++}d.kose('dosya_dolabi_3','kitaplik_dar','saksi_palmiye','dosya_dolabi_2')},
  tezgah68(r,o,d){d.pencere();d.as('yangin_dolabi',1,30);d.as('ilan_panosu',3,30);const S=['torna_tezgahi','cnc_makinesi','torna_tezgahi','maket_masasi'];let k=0;for(let y=r.y0+2;y+1<=r.y1;y+=4)for(let x=r.x0+1;x+2<=r.x1;x+=5){o.put(r,S[(k++)%4],x,y);if(o.rn()<.3)o.np.push({x:o.a.x0+x+1.5,y:o.a.y0+y+1.9,d:3})}d.kose('dosya_dolabi_2','cop_geri_donusum_sari','cop_kutusu');r.cl=1},
  lab68(r,o,d){d.pencere();d.as('ilan_panosu',3,30);const S=/Otomotiv/.test(r.nmx||'')?['x_motor','x_motor','bilgisayar_masasi_tek']:['lab_masasi','osiloskop_masasi','lab_masasi_lavabolu'];let k=0;for(let y=r.y0+2;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+2<=r.x1;x+=4)if(o.put(r,S[(k++)%3],x,y)){if(!/motor/.test(S[(k-1)%3])){d.ayak(x+1,y+1,'gri');d.otur(x+1,y+1,.35)}}d.kose('kimya_dolabi','sunucu_rafi_k0','cop_kutusu');r.cl=1},
  kumas68(r,o,d){d.pencere();d.as('x_pafta2',2,30);let k=0;for(let y=r.y0+3;y+1<=r.y1;y+=4)for(let x=r.x0+1;x+3<=r.x1;x+=5)if(o.put(r,(k++)%3===1?'x_kumas':'x_dokuma',x,y)&&o.rn()<.45)o.np.push({x:o.a.x0+x+1.5,y:o.a.y0+y+1.9,d:3});d.kose('x_rulo','saksi_ficus','dosya_dolabi_2');r.cl=1},
  masa68(r,o,d){d.pencere();d.as('beyaz_tahta',4,31);d.as('ilan_panosu_kucuk',2,14);for(let y=r.y0+3;y+2<=r.y1;y+=5)for(let x=r.x0+1;x+3<=r.x1;x+=6)if(o.put(r,'toplanti_masasi',x,y))for(let i=0;i<4;i+=1){o.put(r,'sandalye_siyah_on',x+i,y-1,{nb:1});d.ayak(x+i,y+2,'siyah');d.otur(x+i,y+2,.4)}d.kose('tahta_standi','saksi_palmiye')},
  wc68(r,o,d){const y=ust(r,o.kk).sort((p,q)=>(q.x1-q.x0)-(p.x1-p.x0))[0];if(y)for(let x=y.x0;x<=Math.min(y.x1,y.x0+7);x++){if((x-y.x0)%4===3)continue;o.put(r,'lavabo',x,y.y);o.wput('ayna',x,y.y,14)}
   for(let s=r.y1;s>=r.y0+6;s-=6)for(let x=r.x0;x<=r.x1;x++){if((x-r.x0)%7===6)continue;o.put(r,'kabin_on_kapali',x,s,{act:{k:'wc'}})}d.kose('temizlik_arabasi','cop_kutusu','saksi_kaktus')},
  hol68(r,o,d){d.pencere();d.as('kat_plani',3,30);d.as('ilan_panosu',3,30);const cy=Math.floor((r.y0+r.y1)/2);if(r.venus){o.put(r,'x_venus',o.cx,cy);d.yazi('venus',o.cx+.5,cy+1.5,'🏛️ Heykele bak')}else o.put(r,'x_kaide',o.cx,cy);
   for(const [x,y] of [[r.x0+2,r.y0+2],[r.x1-2,r.y0+2],[r.x0+2,r.y1-2],[r.x1-2,r.y1-2]])o.put(r,'tarihi_sutun',x,y);o.put(r,'tarihi_bank',r.x0+1,r.y1);o.put(r,'tarihi_bank',r.x1-3,r.y1);o.np.push({x:o.a.x0+r.x0+2.5,y:o.a.y0+cy+2.5,d:2},{x:o.a.x0+r.x1-1.5,y:o.a.y0+cy+.5,d:1})}
 };
 // koridorlar: avluya bakan kemerli pencereler, duvarda paftalar, bank ve kaideler
 function koridor(o,p,b){const {kk,wput,a}=o,win=CLOCK>=19*60||CLOCK<6.5*60?'gece':'gunduz';let k=0;
  for(let y=1;y<p.h;y++)for(let x=0;x<p.w;x++){if(kk(x,y)!==3||kk(x,y-1)!==2)continue;let e=x;while(e+1<p.w&&kk(e+1,y)===3&&kk(e+1,y-1)===2)e++;const dis=kk(x,y-2)===0;
   for(let q=x+1;q+(dis?1:3)<=e;q+=dis?4:7){if(dis)wput('pencere_kemerli_'+win,q,y,38);else wput(['x_pafta','x_pafta2','ilan_panosu','x_pafta'][(k++)%4],q,y,30)}x=e}
 }
 // ---------- bina kaydı
 function kur(b,ayar){const T={};let p=null;
  VENP[b]={sade:true,pre:(K,w,h)=>{p=plan(K,w,h,b,ayar);T.p=p;if(!p)return;ayar.dagit(p.L.filter(r=>r.c.length>=16),p)},
   type:r=>{const q=p&&p.L[p.oda[r.c[0]]];if(!q||!q.t)return'depo';r.nmx=q.nm;r.venus=q.venus;return q.t},
   furn:(r,o)=>{if(!p)return false;if(!T.k||T.k!==o.kk){T.k=o.kk;koridor(o,p,b)}const f=TUR[r.t];if(!f)return false;const c=Math.floor(r.c.reduce((s,j)=>s+j%p.w,0)/r.c.length);o.cx=c;f(r,o,doser(r,o,b),b);return true}};
  delete INT[b];return T}
 // saat yönünde sırala: kuzeybatıdan başla
 const saat=(L,p)=>L.map(r=>[Math.atan2(r.y-p.h/2,r.x-p.w/2),r]).sort((m,n)=>m[0]-n[0]).map(q=>q[1]);
 // Taşkışla: oda numaraları fakültenin zemin kat listesinden (106, 107, 109, 110, 111, 112, 119, 123, 127, 131–134)
 kur(Y40.B.tas,{kor:4,boy:15,dagit(L,p){const S=saat(L,p),kose=k=>S.filter(r=>r.kanat.slice(1)===k).sort((m,n)=>n.c.length-m.c.length)[0],ver=(r,t,nm)=>{if(r&&!r.t){r.t=t;r.nm=nm;return true}};
  const hol=S.filter(r=>r.hol);const vh=hol.slice().sort((m,n)=>(m.x+m.y)-(n.x+n.y))[0];hol.forEach(r=>{r.t='hol68';r.nm=r===vh?'Venüs Holü':'Giriş holü';r.venus=r===vh});
  ver(kose('ne'),'kafe68','Mios Cafe');ver(kose('se'),'kafe68','Eslab');ver(kose('sw'),'salon68','109 No’lu Salon');ver(kose('nw'),'kut68','Mimarlık Kütüphanesi');
  const kal=S.filter(r=>!r.t),az=kal.slice().sort((m,n)=>m.c.length-n.c.length);ver(az[0],'wc68','WC');ver(az.slice(1).sort((m,n)=>Math.hypot(n.x-az[0].x,n.y-az[0].y)-Math.hypot(m.x-az[0].x,m.y-az[0].y))[0],'wc68','WC');
  const D=[['studyo','Temel Stüdyo'],['studyo','Stüdyo 106'],['studyo','Stüdyo 107'],['atolye','Maket Atölyesi'],['studyo','Stüdyo 110'],['juri','Jüri ve Sergi Salonu'],['studyo','Stüdyo 111'],['bilg68','Bilgisayar Laboratuvarı'],['studyo','Stüdyo 119'],['ofis68','Dekanlık'],['salon68','127 No’lu Salon'],['studyo','Stüdyo 123'],['ders68','Derslik 131'],['studyo','Stüdyo 132'],['ders68','Derslik 133'],['studyo','Stüdyo 134'],['ofis68','Bölüm başkanlıkları'],['ofis68','Öğrenci İşleri'],['studyo','Stüdyo 105'],['atolye','Ahşap Atölyesi'],['studyo','Stüdyo 103']];
  let i=0;for(const r of kal)if(!r.t){const q=D[i++%D.length];ver(r,q[0],q[1])}}});
 // öbür üç avlulu bina: gerçek kat planı yayımlanmadığı için oda dağılımı oyuna göre
 function sirali(kose4,D,hol){return function(L,p){const S=saat(L,p),kose=k=>S.filter(r=>r.kanat.slice(1)===k&&!r.t).sort((m,n)=>n.c.length-m.c.length)[0],ver=(r,q)=>{if(r&&!r.t){r.t=q[0];r.nm=q[1]}};S.filter(r=>r.hol).forEach(r=>ver(r,['hol68',hol]));S.filter(r=>!r.t&&r.c.length<60).forEach((r,i)=>ver(r,r.c.length<34?['depo','Depo']:i%3?['ofis68','Çalışma odası']:['wc68','WC']));
  const kosesiz=[];for(const k in kose4){const r=kose(k);if(r&&r.c.length>=90)ver(r,kose4[k]);else kosesiz.push(kose4[k])}
  // köşesi çıkmayan salonlar en büyük boş odalara gider
  S.filter(r=>!r.t).sort((m,n)=>n.c.length-m.c.length).slice(1,1+kosesiz.length).forEach((r,i)=>ver(r,kosesiz[i]));const kal=S.filter(r=>!r.t),az=kal.slice().sort((m,n)=>m.c.length-n.c.length);ver(az[0],['wc68','WC']);let i=0;for(const r of kal)if(!r.t){const q=D[i%D.length],n=Math.floor(i++/D.length);ver(r,[q[0],q[0]==='ders68'?'Derslik '+(100+i):q[1]+(n?' '+(n+1):'')])}}}
 const DR=['ders68','Derslik'];
 kur(Y40.B.isl,{kor:4,boy:13,dagit:sirali({ne:['salon68','Konferans Salonu'],sw:['kafe68','Kantin'],nw:['kut68','Okuma Salonu']},[DR,['masa68','Vaka Çalışma Odası'],DR,['bilg68','Bilgisayar Laboratuvarı'],DR,['ofis68','Dekanlık'],['masa68','Proje Odası'],DR,['ofis68','Öğrenci İşleri'],['salon68','Seminer Salonu']],'Giriş holü')});
 kur(Y40.B.gum,{kor:4,boy:15,dagit:sirali({ne:['tezgah68','Takım Tezgâhları Atölyesi'],sw:['salon68','Konferans Salonu'],nw:['kut68','Okuma Salonu'],se:['kafe68','Kantin']},[DR,['lab68','Otomotiv Laboratuvarı'],DR,['studyo','Teknik Resim Salonu'],['kumas68','Dokuma Laboratuvarı'],DR,['lab68','Isı Tekniği Laboratuvarı'],['ofis68','Makina Fakültesi Dekanlığı'],DR,['tezgah68','Döküm ve Kaynak Atölyesi'],['kumas68','Kumaş Laboratuvarı'],['ofis68','Tekstil Fakültesi Dekanlığı'],['bilg68','Bilgisayar Laboratuvarı'],DR],'Giriş holü')});
 kur(Y40.B.sil,{kor:4,boy:15,dagit:sirali({ne:['salon68','Konferans Salonu'],sw:['kafe68','Kantin'],nw:['kut68','Okuma Salonu'],se:['juri','Sergi Salonu']},[DR,DR,['masa68','Konuşma Kulübü'],DR,['ofis68','Enstitü ofisi'],DR,['bilg68','Dil Laboratuvarı'],DR,['masa68','Seminer Odası'],['ofis68','Araştırma görevlileri']],'Giriş holü')});
 // ---------- küçük binalar: konservatuvar, Bilim Merkezi, atölyeler, kulüpler, gerilim laboratuvarı, kahveciler
 es('piyano',54,44,3,2,g=>{R(g,4,40,46,4,'rgba(30,24,30,.35)');R(g,6,30,4,12,'#17131a');R(g,44,30,4,12,'#17131a');R(g,3,8,48,20,'#201a22');R(g,1,12,52,14,'#201a22');R(g,8,4,34,8,'#201a22');R(g,8,5,33,1,'#6b5f70');R(g,3,9,46,1,'#51475a');R(g,2,24,50,8,'#120e14');R(g,5,26,44,5,'#fbf8ef');for(let i=0;i<14;i++)R(g,5+i*3.2,26,.8,5,'#a9a294');for(let i=0;i<13;i++)if(i%7!==2&&i%7!==6)R(g,7+i*3.2,26,1.8,3,'#17131a');R(g,18,15,18,8,'#f4eedd');R(g,20,17,13,1,'#6b6470');R(g,20,19,11,1,'#6b6470');R(g,20,21,12,1,'#6b6470')});
 es('calgi',64,34,4,0,g=>{R(g,0,2,64,3,'#6d4a30');R(g,0,2,64,1,'#a5794f');const u=(x,k,b,s)=>{R(g,x+3,4,2,b,'#4a2f1f');R(g,x+1,4,6,2,'#2e1d14');for(let i=0;i<s;i++){const e=Math.sin((i+.7)/(s+.4)*3.14)*5.2;R(g,x+4-e,4+b+i,e*2,1,i%3?k:'#e9c08a')}R(g,x+3,5+b+s*.4,2,2,'#2e1d14')};u(3,'#c98a4a',8,16);u(17,'#8f4a2c',14,11);u(31,'#d7a25e',7,18);R(g,46,8,15,18,'#a8683a');R(g,47,9,13,16,'#e3bd84');for(let i=0;i<6;i++)R(g,47,11+i*2.3,13-i*1.6,.8,'#7a4a2a')});
 es('calgi2',32,34,2,0,g=>g.drawImage(XSPR.x_calgi,0,0,32,34,0,0,32,34));
 es('nota',16,30,1,1,g=>{R(g,3,27,10,2,'rgba(30,24,30,.3)');R(g,7,12,2,16,'#3b3f47');R(g,4,26,8,2,'#3b3f47');R(g,1,2,14,11,'#2b2f36');R(g,2,3,6,9,'#f7f2e4');R(g,8,3,6,9,'#efe8d6');for(let i=0;i<3;i++){R(g,3,5+i*2,4,.8,'#6b6470');R(g,9,5+i*2,4,.8,'#6b6470')}});
 es('davul',44,36,3,1,g=>{R(g,3,32,38,4,'rgba(30,24,30,.3)');R(g,14,16,17,17,'#a83a34');R(g,16,18,13,13,'#efe6d4');R(g,14,16,17,1,'#e27a6c');R(g,5,12,10,8,'#a83a34');R(g,5,11,10,2,'#f3ead8');R(g,30,12,10,8,'#a83a34');R(g,30,11,10,2,'#f3ead8');R(g,1,4,12,2,'#e2b846');R(g,32,3,12,2,'#e2b846');R(g,6,6,1,26,'#8b939b');R(g,38,5,1,27,'#8b939b')});
 es('mikser',50,34,3,1,g=>{R(g,2,31,46,3,'rgba(30,24,30,.3)');R(g,4,20,42,12,'#4a3a30');R(g,1,8,48,14,'#2a2f37');R(g,1,8,48,1,'#5b6470');for(let i=0;i<11;i++){R(g,4+i*4,11,1,8,'#12151a');R(g,3+i*4,12+(i*5)%6,3,2,'#e6e0d2');R(g,4+i*4,9,1,1,i%3?'#5cc46a':'#d8453a')}R(g,16,0,18,8,'#12151a');R(g,17,1,16,6,'#1f6f86');for(let i=0;i<8;i++)R(g,18+i*2,6-(i*3)%5,1,1+(i*3)%5,'#8ff0d0')});
 es('hoparlor',18,36,1,1,g=>{R(g,2,33,15,3,'rgba(30,24,30,.3)');R(g,2,2,14,32,'#23262d');R(g,2,2,14,1,'#525a66');R(g,5,5,8,7,'#0f1114');R(g,7,7,4,3,'#58606c');R(g,4,15,10,12,'#0f1114');R(g,6,18,6,6,'#454c57');R(g,8,20,2,2,'#8b939b')});
 es('mikrofon',14,34,1,1,g=>{R(g,2,31,10,2,'rgba(30,24,30,.3)');R(g,6,8,2,23,'#3b3f47');R(g,3,30,8,2,'#3b3f47');R(g,4,1,6,8,'#8b939b');R(g,4,1,6,1,'#dfe4e8');R(g,4,4,6,1,'#5b6470');R(g,5,9,4,2,'#23262d')});
 es('besik',34,34,2,1,g=>{R(g,2,31,30,3,'rgba(30,24,30,.3)');R(g,3,22,28,10,'#7b5637');R(g,3,22,28,2,'#b98a5b');R(g,5,3,2,19,'#8b939b');R(g,27,3,2,19,'#8b939b');R(g,5,3,24,2,'#c5ccd2');for(let i=0;i<5;i++){R(g,11+i*3,5,.8,11,'#d9dee2');R(g,10+i*3,15,3,3,i?'#8b939b':'#d8453a')}});
 es('plazma',20,38,1,1,g=>{R(g,3,35,14,3,'rgba(30,24,30,.3)');R(g,4,22,12,14,'#2f3540');R(g,4,22,12,1,'#5b6470');R(g,3,5,14,16,'#3a2a6a');R(g,5,3,10,20,'#3a2a6a');R(g,9,10,2,6,'#fff');R(g,6,6,1,5,'#d58cff');R(g,12,7,1,4,'#d58cff');R(g,7,14,1,5,'#ff9ae0');R(g,13,13,1,5,'#ff9ae0');R(g,6,5,2,1,'#cfc4ff')});
 es('prizma',46,34,3,1,g=>{R(g,2,31,42,3,'rgba(30,24,30,.3)');R(g,4,20,3,12,'#5a3f2b');R(g,39,20,3,12,'#5a3f2b');R(g,1,13,44,9,'#2b3140');R(g,1,13,44,1,'#5b6470');R(g,3,8,16,2,'#fff7d0');for(let i=0;i<7;i++)R(g,19+Math.abs(3-i)*.8,5+i,7-Math.abs(3-i)*1.6,1,'#bfe3ef');['#e2473d','#ee9438','#f2dc4a','#5cc46a','#4a8fe0','#7a55c8'].forEach((c,i)=>R(g,26,5+i*1.5,17,1.5,c))});
 es('marx',44,66,2,1,g=>{R(g,4,61,36,5,'rgba(30,24,30,.35)');for(const x of[7,33]){R(g,x,8,4,54,'#b9a37e');R(g,x,8,1,54,'#e6d3ae')}for(let i=0;i<6;i++){R(g,4,10+i*8,36,3,'#8b939b');R(g,4,10+i*8,36,1,'#d9dee2');R(g,13,13+i*8,8,4,'#c98f3c');R(g,24,13+i*8,8,4,'#3f7fa8')}R(g,14,1,16,8,'#c5ccd2');R(g,12,3,20,4,'#c5ccd2');R(g,14,1,16,1,'#fff');R(g,2,58,40,5,'#4a525b')});
 es('izolator',18,48,1,1,g=>{R(g,3,44,13,4,'rgba(30,24,30,.3)');for(let i=0;i<7;i++){R(g,3,8+i*5,12,3,'#7a3f2c');R(g,3,8+i*5,12,1,'#b9694c');R(g,6,11+i*5,6,2,'#5a2c1e')}R(g,5,2,8,6,'#c5ccd2');R(g,5,2,8,1,'#fff');R(g,4,42,10,4,'#4a525b')});
 Object.assign(RSTY,{prova68:['parke_koyu','ahsap'],calgi68:['parke_mese','ahsap_acik'],kayit68:['hali_gri','ahsap'],bilim68:['epoksi_mavi','lab'],gerilim68:['beton_cilali','beton'],kulup68:['hali_yesil','ofis']});
 Object.assign(TUR,{
  prova68(r,o,d){d.pencere();d.as('perde_bordo_acik',2,36);d.as('perde_bordo_acik',2,36);const p=d.bul('x_piyano',o.cx-3,r.y0+2,r.y0+9);let y0=r.y0+3;if(p){d.yazi('piyano',p[0]+1.5,p[1]+2.8,'🎹 Piyanoya otur');y0=p[1]+3}d.bul('x_davul',o.cx+2,Math.max(r.y0+2,y0-3),y0);
   for(let i=0;i<4;i++){const x=o.cx-2+i*2;if(o.put(r,'x_nota',x,y0)){d.ayak(x,y0+1,'siyah');d.otur(x,y0+1,.7)}}for(let y=y0+4;y<=r.y1;y+=2)for(let x=r.x0+1;x<=r.x1-1;x++)if(x!==o.cx&&o.put(r,'amfi_koltuk_bordo_arka',x,y,{nb:1}))d.otur(x,y-.02,.14);r.cl=1},
  calgi68(r,o,d){d.pencere();d.as('x_calgi',4,34)||d.as('x_calgi2',2,34);d.as('x_calgi',4,34)||d.as('x_calgi2',2,34);for(let y=r.y0+3;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+1<=r.x1;x+=3)if(o.put(r,'x_nota',x,y)){d.ayak(x,y+1,'ahsap');d.otur(x,y+1,.4)}d.kose('saksi_ficus','x_hoparlor','dosya_dolabi_2');r.cl=1},
  kayit68(r,o,d){d.as('x_calgi',4,34)||d.as('x_calgi2',2,34);d.as('duvar_saati',1,12);const p=d.bul('x_mikser',o.cx-1,r.y0+2);if(p){d.ayak(p[0]+1,p[1]+1,'siyah');d.otur(p[0]+1,p[1]+1,1)}o.put(r,'x_hoparlor',o.cx-3,r.y0+2);o.put(r,'x_hoparlor',o.cx+3,r.y0+2);const m=Math.min(r.y1-2,r.y0+7);o.put(r,'x_mikrofon',o.cx,m);o.put(r,'x_davul',r.x0+1,m);o.put(r,'x_nota',o.cx+2,m);d.yazi('kayit',o.cx+.5,m+1.5,'🎙️ Kayda gir');d.kose('sunucu_rafi_k0','saksi_ficus');r.cl=1},
  bilim68(r,o,d){d.pencere();d.as('ilan_panosu',3,30);const S=['x_prizma','x_besik','x_plazma','lab_masasi','dunya_kuresi','x_besik','x_plazma'];let k=0,ilk=0;for(let y=r.y0+3;y+1<=r.y1;y+=4)for(let x=r.x0+2;x+2<=r.x1;x+=6){const ad=S[(k++)%S.length];if(!o.put(r,ad,x,y))continue;if(ilk++%3===0)d.yazi('deney',x+ICJ[ad][4]/2,y+1.6,'🔬 Deneyi dene');if(o.rn()<.3)o.np.push({x:o.a.x0+x+.5,y:o.a.y0+y+1.9,d:3})}d.kose('saksi_ficus','cop_kutusu')},
  gerilim68(r,o,d){d.as('yangin_dolabi',1,30);d.as('ilan_panosu_kucuk',2,14);const p=d.bul('x_marx',o.cx,r.y0+4)||[o.cx,r.y0+3];o.put(r,'x_izolator',p[0]-2,p[1]);o.put(r,'x_izolator',p[0]+3,p[1]);d.yazi('gerilim',p[0]+1,p[1]+2,'⚡ Deneyi izle');d.kose('x_izolator','sunucu_rafi_k0');r.cl=1},
  kulup68(r,o,d){d.pencere();d.as('x_pafta2',2,30);d.as('afis_kulup',1,22);const p=d.bul('kanepe_uclu_bordo',o.cx-1,r.y0+1);if(p)o.put(r,'sehpa',p[0],p[1]+2);o.put(r,'x_uzunmasa68',Math.max(r.x0+1,o.cx-1),r.y1-2);for(let i=0;i<4;i++){d.ayak(Math.max(r.x0+1,o.cx-1)+i,r.y1-1,'turuncu');d.otur(Math.max(r.x0+1,o.cx-1)+i,r.y1-1,.5)}d.kose('kitaplik_dar','saksi_palmiye')}
 });
 // büyükten küçüğe odalara verilir; liste bitince kalanlar depo
 function kucuk(b,D,az){VENP[b]={type:(r,rooms)=>{const S=rooms.filter(q=>q.c.length>=(az||30)).sort((m,n)=>n.c.length-m.c.length),i=S.indexOf(r),q=i<0?null:D[i];if(!q){if(r.c.length>=18&&r.c.length<(az||30)){r.nmx='WC';return'wc68'}return'depo'}r.nmx=q[1];return q[0]},
   furn:(r,o)=>{const f=TUR[r.t];if(!f)return false;const w=BA[b].x1-BA[b].x0+1;o.cx=Math.floor(r.c.reduce((s,j)=>s+j%w,0)/r.c.length);f(r,o,doser(r,o,b),b);return true}};delete INT[b]}
 const B=Y40.B;
 kucuk(B.cal,[['prova68','Prova Salonu'],['calgi68','Ud ve Tanbur Dersliği'],['prova68','Piyano Dersliği'],['calgi68','Bağlama Dersliği'],['calgi68','Kanun Dersliği'],['calgi68','Kemençe Dersliği']]);
 kucuk(B.muz,[['prova68','Konser Salonu'],['kayit68','Kayıt Stüdyosu'],['ders68','Müzik Teorisi Dersliği'],['bilg68','Ses Tasarımı Laboratuvarı'],['ofis68','Araştırma görevlileri'],['kayit68','Miks Odası']]);
 kucuk(B.bil,[['bilim68','Deney Salonu'],['bilim68','Işık ve Renk'],['bilim68','Ses ve Titreşim'],['salon68','Gösteri Salonu'],['ders68','Atölye']]);
 kucuk(B.ate,[['atolye','Model Atölyesi'],['atolye','Lazer Kesim'],['studyo','Çizim Odası'],['atolye','Boya ve Seramik']]);
 kucuk(B.kul,[['kulup68','Taşkışla Kulüpleri']]);
 kucuk(B.ger,[['gerilim68','Yüksek Gerilim Salonu'],['bilg68','Kumanda Odası']],30);
 kucuk(B.kah,[['kafe68','Taşkışla Kahvecisi'],['kafe68','Bahçe Salonu'],['ofis68','Depo ve ofis']],30);
 kucuk(B.sos,[['kafe68','Yemek Salonu'],['kafe68','Maçka Kafe'],['ofis68','İdare']],30);
 return{plan,TUR,kur,saat}
})();
