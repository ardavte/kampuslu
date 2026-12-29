// ===== G68 · Taşkışla'nın dışı: sarıya çalan beyaz cephe, pembe avlu, köşe kuleleri ve mermer kenarlı havuz =====
// Renk ve biçimler Arda'nın gönderdiği üç fotoğraftan (28.12): dışı krem, avlusu pembe ve kemerli, dört köşesi bir kat yüksek ve düz damlı.
const TAS68=(()=>{
 const B=Y40.B.tas,R=(g,x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 // ---------- bina çerçevesi: avlunun kuzeybatı köşesi başlangıç, U avlunun kısa kenarı, V uzun kenarı boyunca (hücre = metre)
 const O=[98.1,1668.6],E1=[.9861,.166],E2=[-.166,.9861],yer=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*E1[0]+b*E1[1],a*E2[0]+b*E2[1]]};
 // köşe kuleleri: [sol üst köşe, en, boy]
 const KULE=[[74.9,1633,27.7,28.2],[143.8,1644.5,28.1,27.2],[57.6,1736.3,27.6,27.9],[126.4,1751.2,27.4,27.4]].map(([x,y,w,h])=>{const q=yer(x,y);return{u0:q[0],v0:q[1],u1:q[0]+w,v1:q[1]+h}});
 const kule=(u,v)=>{for(const k of KULE)if(u>=k.u0-1.4&&u<=k.u1+1.4&&v>=k.v0-1.4&&v<=k.v1+1.4)return k;return null};
 const DIS=[],IC=[];(D.bld[B].p||[]).forEach((q,n)=>{const L=n?IC:DIS,P=typeof q[0]==='number'?q:q.flat();for(let i=0;i+3<P.length;i+=2)L.push([P[i],P[i+1],P[i+2],P[i+3]])});
 const uzak=(L,x,y)=>{let m=99;for(const [a,b,c,d] of L){const X=c-a,Y=d-b,l=X*X+Y*Y;if(!l)continue;const t=Math.max(0,Math.min(1,((x-a)*X+(y-b)*Y)/l)),e=(x-a-X*t)**2+(y-b-Y*t)**2;if(e<m)m=e}return Math.sqrt(m)};
 // ---------- cephe parçaları: 3 hücrelik düzen, pencere orta hücrede
 const K={a:'#fffaea',b:'#f6ecd2',c:'#e8dbba',d:'#d0c29b',e:'#a89a76',cam:'#4c6a7d',cam2:'#7f9fb0',cer:'#f2f3ee'},M={a:'#eab5a6',b:'#dd9c8c',c:'#cb8576',d:'#ad6a5e',ak:'#fbf6ec',ak2:'#ded3c3'};
 function pencere(g,x,y,w,h){R(g,x-2,y-1,w+4,h+3,K.a);R(g,x-2,y+h+1,w+4,2,K.d);R(g,x-1,y,w+2,h+1,K.d);R(g,x,y,w,h,K.cam);R(g,x,y,w,2,'#36505f');R(g,x+1,y+3,3,Math.max(2,h-6),K.cam2);R(g,x+(w>>1),y,1,h,K.cer);R(g,x,y+Math.round(h*.42),w,1,K.cer)}
 function dis(kuleMi){const H=kuleMi?112:80,c=cv(48,H),g=c.getContext('2d'),t=kuleMi?32:0;R(g,0,0,48,H,K.b);
  for(let i=0;i<70;i++)R(g,hash(i,1,701)*46,hash(i,2,701)*H,2,1,hash(i,3,701)<.5?K.c:K.a);
  // saçak
  const silme=(y,s)=>{R(g,0,y,48,2,K.a);R(g,0,y+2,48,s,K.c);R(g,0,y+2+s,48,1,K.e)};
  silme(0,3);for(let x=1;x<48;x+=4)R(g,x,3,2,2,K.d);
  if(kuleMi){for(const x of[0,45])R(g,x,7,3,22,K.a),R(g,x===0?3:44,7,1,22,K.d);pencere(g,18,11,12,13);silme(29,2);for(let x=1;x<48;x+=4)R(g,x,31,2,1,K.d)}
  // ana kat: üçgen alınlıklı uzun pencere, iki yanda yassı sütun
  const y=t+(kuleMi?4:7);for(const x of[0,45]){R(g,x,y,3,33-(kuleMi?-2:0),K.a);R(g,x===0?3:44,y,1,34,K.d);R(g,x===0?0:44,y,4,2,K.c)}
  pencere(g,18,t+16,12,19);for(let i=0;i<4;i++)R(g,16+i*2,t+12-i,16-i*4,1,i===3?K.a:K.c);R(g,15,t+13,18,1,K.a);R(g,15,t+14,18,1,K.e);R(g,16,t+37,16,2,K.c);
  R(g,0,t+42,48,2,K.a);R(g,0,t+44,48,1,K.c);R(g,0,t+45,48,1,K.e);
  // zemin kat: kesme taş derzi
  for(let q=t+51;q<H-6;q+=6)R(g,0,q,48,1,K.c);pencere(g,18,t+51,12,16);R(g,0,H-7,48,2,K.a);R(g,0,H-5,48,5,K.d);R(g,0,H-1,48,1,K.e);return c}
 function avlu(){const c=cv(48,80),g=c.getContext('2d');R(g,0,0,48,80,M.b);for(let i=0;i<60;i++)R(g,hash(i,1,702)*46,hash(i,2,702)*80,2,1,hash(i,3,702)<.5?M.a:M.c);
  R(g,0,0,48,3,M.ak);R(g,0,3,48,2,M.ak2);R(g,0,5,48,1,'#8f7d70');for(let x=1;x<48;x+=4)R(g,x,3,2,2,'#b9ab9b');
  const kemer=(x,y,h)=>{R(g,x-3,y+4,20,h-3,M.ak);R(g,x-1,y+1,16,4,M.ak);R(g,x+2,y-1,10,3,M.ak);R(g,x+14,y+5,1,h-5,M.ak2);R(g,x,y+6,14,h-7,'#33505f');R(g,x+1,y+4,12,2,'#33505f');R(g,x+3,y+2,8,2,'#33505f');R(g,x+2,y+8,3,h-11,'#6f93a4');R(g,x+6,y+3,2,h-4,'#f2f3ee');R(g,x,y+Math.round(h*.45),14,1,'#f2f3ee');R(g,x-4,y+h,22,2,M.ak);R(g,x-4,y+h+2,22,1,M.d)};
  kemer(17,9,24);R(g,0,38,48,3,M.ak);R(g,0,41,48,1,M.d);kemer(17,46,25);for(const x of[0,45]){R(g,x,6,3,32,M.c);R(g,x,42,3,32,M.c)}R(g,0,75,48,5,'#cbbfae');R(g,0,75,48,1,M.ak);R(g,0,79,48,1,'#8f8474');return c}
 let C=null;const cephe=()=>C||(C={w:dis(0),k:dis(1),a:avlu()});
 // ---------- duvar yüksekliği: kanat 5, kule 7 sıra
 const a=BA[B],GEN=a.x1-a.x0+1,BOY=a.y1-a.y0+1,TIP=new Uint8Array(GEN*BOY);// 1 kanat cephesi, 2 kule cephesi, 3 avlu cephesi
 const SIRA=[0,5,7,5];
 function tip(i){const j=i%GW-a.x0+(((i/GW)|0)-a.y0)*GEN;if(TIP[j])return TIP[j];const X=i%GW,Y=((i/GW)|0)+RB[i]+1;const [u,v]=yer(X+.5,Y-.5);let t=1;if(u>-2&&u<43&&v>-2.5&&v<68)t=3;else if(kule(u,v))t=2;return TIP[j]=t}
 const wr0=wallRow;wallRow=function(i){if(BI[i]!==B)return wr0(i);if(RB[i]>6)return -1;const h=Math.min(SIRA[tip(i)],Math.max(1,Math.floor((RB[i]+RU[i]+1)*.55)));return RB[i]<h?h-1-RB[i]:-1};
 const GV=yer(70.5,1699)[1];
 // damın yüzü: [yön 1 batı 2 kuzey 3 doğu 4 güney, mahyaya uzaklık, komşu yüze uzaklık]
 function yuzey(u,v){const du=u<0?Math.min(u+22.8,-u):u>41?Math.min(u-41.1,63.8-u):99,dv=v<0?Math.min(v+22.6,-v):v>69?Math.min(v-69.8,92.8-v):99,ara=du===99||dv===99?9:Math.abs(du-dv);
  if(du!==99&&(dv===99||du<dv)){const e=u<0?u<-11.4:u>52.4;return[(u<0?e:!e)?1:3,11.4-du,ara]}if(dv!==99){const e=v<0?v<-11.3:v>81.3;return[(v<0?e:!e)?2:4,11.4-dv,ara]}return[4,9,9]}
 const TR=[0,[255,206,150],[40,14,22],[40,14,22],[255,190,130]],TA=[0,50,44,22,26],TON_=(k,kis)=>kis?(k===2||k===3?'rgba(219,230,241,.88)':'rgba(233,240,247,.88)'):'rgba('+TR[k].join(',')+','+(TA[k]/255).toFixed(3)+')';
 const parca=([a,b,c,d],X,Y)=>Math.min(a,c)<X+3.2&&Math.max(a,c)>X-2.2&&Math.min(b,d)<Y+3.2&&Math.max(b,d)>Y-2.2;
 // ---------- dam: her piksel binanın kendi eksenine göre boyanır; eğik bina basamak basamak görünmez
 const pv=cv(16,16),pg=pv.getContext('2d'),im=pg.createImageData(16,16),px=im.data,koy=(o,c,al)=>{px[o]=c[0];px[o+1]=c[1];px[o+2]=c[2];px[o+3]=al==null?255:al},Z_={};
 const c_=h=>Z_[h]||(Z_[h]=rgb(h));
 function dam(g,i,X,Y,ox,oy){const kis=SEAS==='kis',kn=(()=>{for(let b=-2;b<=2;b++)for(let e=-2;e<=2;e++)if(BI[i+e+b*GW]!==B)return true;return false})();
  // hızlı yol: kenardan, kuleden ve mahyadan uzak hücre tek dikdörtgenle boyanır
  if(!kn){const [u,v]=yer(X+.5,Y+.5);let ic=null,yakin=false;for(const q of KULE){const e=Math.min(u-q.u0,q.u1-u,v-q.v0,q.v1-v);if(e>2)ic=q;else if(e>-.8||u>q.u0-1&&u<q.u1+3&&v>q.v0-1&&v<q.v1+4.2)yakin=true}
   if(ic){const uu=u-(ic.u0+ic.u1)/2,vv=v-(ic.v0+ic.v1)/2;if(Math.abs(uu)>5.8||Math.abs(vv)>4.4){R(g,ox,oy,16,16,kis?'#edf3f9':'#cfc7b4');for(let k=0;k<14;k++)R(g,ox+hash(X,Y*9+k,704)*15,oy+hash(X*9+k,Y,704)*15,k%3?2:1,1,kis?'#d6e2ee':k%2?'#bdb49f':'#ddd6c5');return}}
   else if(!yakin){const w=yuzey(u,v);if(Math.abs(w[1])>1.2&&w[2]>1.2&&!(u<-16&&Math.abs(v-GV)<7)){R(g,ox,oy,16,16,TON_(w[0],kis));if(kis)for(let k=0;k<5;k++)R(g,ox+hash(X,Y*9+k,704)*13,oy+hash(X*9+k,Y,704)*15,4,1,'rgba(200,214,230,.8)');return}}}
  const DN=kn?DIS.filter(q=>parca(q,X,Y)):DIS,IN=kn?IC.filter(q=>parca(q,X,Y)):IC;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=(x+y*16)*4,wx=X+(x+.5)/16,wy=Y+(y+.5)/16,[u,v]=yer(wx,wy),n=hash(X*16+x>>1,Y*16+y>>1,703);px[o+3]=0;
   let k=null;for(const q of KULE)if(u>=q.u0&&u<q.u1&&v>=q.v0&&v<q.v1){k=q;break}
   const d=kn?uzak(DN,wx,wy):9,dc=kn?uzak(IN,wx,wy):9;
   if(!k&&kn&&(d<1.3||dc<1.3)){const w=kule(u,v);if(w&&d<1.3)k=w}
   if(k){// kule: düz dam, çepeçevre korkuluk
    const e=Math.min(u-k.u0,k.u1-u,v-k.v0,k.v1-v,d),yu=e===u-k.u0||e===v-k.v0;
    if(e<0)koy(o,c_(n<.12?K.c:K.b));else if(e<.1)koy(o,c_(K.e));else if(e<.62)koy(o,c_(kis?'#ffffff':n<.12?K.b:K.a));else if(e<.76)koy(o,c_(K.d));else if(e<1.15)koy(o,c_(yu?'#a59d8c':'#cfc8b6'));
    else{const uu=u-(k.u0+k.u1)/2,vv=v-(k.v0+k.v1)/2,m=Math.max(Math.abs(uu)/4.2,Math.abs(vv)/3);if(m<1){if(m>.86)koy(o,c_(vv>0||uu>0?K.d:K.a));else{const q=((uu+8)%1.4+1.4)%1.4<.12||Math.abs(vv)<.07;koy(o,c_(q?'#dfe6e6':kis?'#cfdde6':uu+vv<-1.2?'#8fb1bf':'#5b7d8e'))}}
     else if(m<1.12&&uu+vv>0)koy(o,c_('#aaa28f'));
     else koy(o,c_(kis?(n<.12?'#d6e2ee':'#edf3f9'):n<.07?'#bdb49f':n>.94?'#ddd6c5':((u*.5|0)+(v*.5|0))%2?'#cdc5b2':'#d1c9b7'))}
    continue}
   // batı ana girişinin çıkıntısı: krem taş saçak, ortada üçgen alınlık
   if(u<-17.6&&Math.abs(v-GV)<5.6){const e=Math.min(-17.6-u,5.6-Math.abs(v-GV)),al=Math.abs(v-GV)<3.6*(1-(-18.6-u)/3.4)&&u<-18.6;koy(o,c_(e<.14?K.e:e<.6||d<.7?(kis?'#ffffff':K.a):e<.74?K.d:al?(v<GV?(kis?'#ffffff':'#fff6de'):K.c):n<.1?K.c:K.b));continue}
   // dış kenar: korniş, dere, ardından kiremit
   if(d<1.9){koy(o,c_(d<.12?K.e:d<.86?(kis?'#ffffff':n<.12?K.b:K.a):d<1?K.e:d<1.78?(kis?'#f4f7fa':n<.14?K.d:K.c):'#5a3526'));continue}
   if(dc<.98){koy(o,c_(dc<.62?(kis?'#ffffff':M.ak):dc<.74?M.ak2:'#8f7d70'));continue}
   // kulenin kanat damına bakan yüzü: iki sıra yüksek duvar
   let yuz=false;for(const q of KULE){if(u<q.u0||u>q.u1)continue;const dy=(v-q.v1)/E2[1];if(dy>=0&&dy<2){const p=dy*16|0,s=(X*16+x)%48;koy(o,c_(p<2?K.a:p<4?K.c:p<5?K.e:p>29?K.e:s>=18&&s<30&&p>9&&p<24?(s===24||p===15?K.cer:p<12?'#36505f':K.cam):s>=16&&s<32&&p>7&&p<27?K.a:n<.1?K.c:K.b));yuz=true;break}if(dy>=2&&dy<3.1){koy(o,[24,12,20],70);yuz=true;break}}
   if(yuz)continue;
   // kiremit: yüzün baktığı yöne göre ton, mahya
   const w_=yuzey(u,v),t=w_[0],s=w_[1];
   if(s<.16&&s>-.6){koy(o,c_(kis?'#ffffff':n<.2?'#d99a74':'#e9b08a'));continue}if(s<.3&&s>-.6){koy(o,[60,24,20],150);continue}
   let g_=0;for(const q of KULE)if(v>=q.v0&&v<=q.v1&&u>q.u1&&u<q.u1+1.7)g_=1;
   if(kis)koy(o,c_(n<.12?'#d2dfec':t===2||t===3?'#dbe6f1':'#e9f0f7'),g_?255:225);else if(g_)koy(o,[24,12,20],84);else koy(o,TR[t],TA[t])}
  pg.putImageData(im,0,0);g.drawImage(pv,ox,oy)}
 // bacalar mahya üzerinde
 const BACA=[[-11.4,12],[-11.4,30],[-11.4,52],[52.4,14],[52.4,38],[52.4,56],[12,-11.3],[30,-11.3],[10,81.3],[30,81.3]].map(([u,v])=>[Math.round(O[0]+u*E1[0]+v*E2[0]),Math.round(O[1]+u*E1[1]+v*E2[1])]);
 const bld0=drawBld;drawBld=function(g,i,X,Y,ox,oy){if(BI[i]!==B)return bld0(g,i,X,Y,ox,oy);const wr=wallRow(i),S=BS[B];
  if(DOOR[i]||(wr>=0&&RB[i]===1&&DOOR[i+GW])){S.ton=tip(i)===3?'pembe':'krem';try{return bld0(g,i,X,Y,ox,oy)}finally{S.ton=null}}
  if(wr<0){bld0(g,i,X,Y,ox,oy);dam(g,i,X,Y,ox,oy);if(SEAS!=='sakla')for(const [x,y] of BACA)if(x===X&&y===Y){R(g,ox+4,oy+9,11,5,'rgba(20,10,16,.32)');R(g,ox+3,oy+1,9,12,K.c);R(g,ox+10,oy+1,2,12,K.e);R(g,ox+2,oy,11,3,K.a);R(g,ox+4,oy+1,3,1,'#4a3a30');R(g,ox+8,oy+1,3,1,'#4a3a30')}return}
  const t=tip(i),n=SIRA[t],c=cephe()[t===3?'a':t===2?'k':'w'],alt=RB[i],sr=wr===0?0:n-1-alt,sol=BI[i-1]!==B,sag=BI[i+1]!==B,dar=(sol||RB[i-1]!==alt)&&(sag||RB[i+1]!==alt),ko=dar||sol||sag;
  g.drawImage(c,(ko?0:X%3)*16,sr*16,16,16,ox,oy,16,16);
  if(ko){const p=t===3?M:K;if(sol){R(g,ox,oy,2,16,t===3?M.ak:K.a);R(g,ox+2,oy,1,16,p.c)}if(sag){R(g,ox+13,oy,3,16,t===3?M.c:K.c);R(g,ox+15,oy,1,16,t===3?M.d:K.e)}if(!dar&&sr>0&&alt>0&&(alt%1===0)){R(g,ox+(sol?0:11),oy+7,5,1,p.d)}}};
 // ---------- avludaki havuz: mermer kenarlı düzenli oval, turkuaz su, ortada küçük mermer çeşme
 const [HX,HY,HA,HB]=SEHIR.havuz,KN=.72,PW=Math.ceil((HA+KN)*32)+4,PH=Math.ceil((HB+KN)*32)+10,ox0=PW/2,oy0=(HB+KN)*16+2,NK=24;
 // hücreleri yamalar.py motorun BLK satırında işaretler: içi su, kenar taşı geçilmez. Burada yalnız üstüne taşan ağaç ve lambalar kalkar
 for(let k=OBJ.length-1;k>=0;k--){const o=OBJ[k];if(Math.hypot((o.x-HX)/(HA+KN+1.1),(o.y-HY)/(HB+KN+1.1))<1||(/^(oak|birch|pine|cyp|bush|flower|lamp)/.test(o.k)&&Math.hypot((o.x-HX)/(HA+2.6),(o.y-HY)/(HB+2.6))<1)){OBJ.splice(k,1);const L=OB[(Math.floor(o.x)>>5)+','+(Math.floor(o.y)>>5)],j=L?L.indexOf(o):-1;if(j>=0)L.splice(j,1);const c=Math.floor(o.x)+Math.floor(o.y-.3)*GW;if(T[c]!==9&&Math.hypot((c%GW+.5-HX)/(HA+KN),(((c/GW)|0)+.5-HY)/(HB+KN))>=1.04)BLK[c]=0}}
 const MR=['#fbfaf5','#eceae2','#d5d1c5','#b3ad9e','#8b8577'].map(rgb),SU=['#c8f3ec','#93e0de','#6bd0d5','#4fbfcb','#3ea9bc','#2f8fa6'].map(rgb),SK=['#e6f4f7','#c4e2ea','#a5d0de','#8fc0d2','#7fb0c6','#6d9db5'].map(rgb);
 let kare=[],kenar=null,mv='';
 function kenarYap(){const c=cv(PW,PH),g=c.getContext('2d'),I=g.createImageData(PW,PH),d=I.data,kis=SEAS==='kis'&&LF.kar>0,yz=(x,y,q,a)=>{const o=(x+y*PW)*4;d[o]=q[0];d[o+1]=q[1];d[o+2]=q[2];d[o+3]=a==null?255:a};
  const e=(x,y,a,b)=>Math.hypot((x+.5-ox0)/(a*16),(y+.5-oy0)/(b*16));
  for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const k=e(x,y,HA+KN,HB+KN),s=e(x,y,HA,HB),al=e(x,y-4,HA+KN,HB+KN);
   if(s<1)continue;if(k<=1){const X=x-ox0,Y=y-oy0,w=Math.atan2(Y/(HB+KN),X/(HA+KN))/6.28318*26+26,f=Math.abs(w-Math.round(w)),n=hash(x>>1,y>>1,711);let q=MR[1];if(f<.028)q=MR[3];else if(s<1.022)q=MR[Y>0?2:3];else if(k>.985)q=MR[2];else if(Y<0?k>.955:s<1.05)q=MR[0];else if(n<.06)q=MR[2];else if(n>.8)q=MR[0];if(kis&&k>.93&&n>.2)q=[255,255,255];yz(x,y,q)}
   else if(al<=1)yz(x,y,al>.985||e(x,y-3,HA+KN,HB+KN)>1?MR[4]:MR[3]);else if(e(x-2,y-6,HA+KN,HB+KN)<=1)yz(x,y,[24,30,40],62)}
  g.putImageData(I,0,0);return c}
 let SB=null;
 function sabit(){const V=new Float32Array(PW*PH).fill(-1);for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const X=(x+.5-ox0)/16,Y=(y+.5-oy0)/16,s=Math.hypot(X/HA,Y/HB);if(s>=1)continue;let v=Math.min(4,1+(1-s)*2.7)+(hash(x>>2,y>>2,712)-.5)*.5;const u=Y+HB*Math.sqrt(Math.max(0,1-(X/HA)**2));if(u<.42)v=5;else if(u<.62)v+=1;V[x+y*PW]=v}return V}
 function kareYap(n){if(!SB)SB=sabit();const c=cv(PW,PH),g=c.getContext('2d'),I=g.createImageData(PW,PH),d=new Uint32Array(I.data.buffer),t=n/NK*6.28318,P_=(SEAS==='kis'?SK:SU).map(q=>(255<<24|q[2]<<16|q[1]<<8|q[0])>>>0),sin=Math.sin;
  for(let y=0,k=0;y<PH;y++){const Y=(y+.5-oy0)/16,s1=sin(Y*1.7+t)*.55;for(let x=0;x<PW;x++,k++){let v=SB[k];if(v<0)continue;const X=(x+.5-ox0)/16;
   const wx=X*2.1+s1+sin(X*1.3-Y*2.2-t)*.35,wy=Y*2.6+sin(X*1.9-t)*.6+sin(X*2.7+Y*1.1+t*2)*.28,b=Math.abs(sin(wx*1.55)+sin(wy*1.45+wx*.35));
   if(b<.075)v=0;else if(b<.19)v=Math.min(v,1.3)-.3;else if(b>1.62)v+=.7;d[k]=P_[v<0?0:v>5?5:Math.round(v)]}}
  g.putImageData(I,0,0);const X=Math.round(ox0),Y=Math.round(oy0);
  // çeşme: suda gölge ve genişleyen halka, ayak, geniş çanak, ortada damlayan su
  for(let k=0;k<2;k++){const u=((n/NK+k*.5)%1),r=11+u*15;g.globalAlpha=(1-u)*.75;for(let a=0;a<70;a++){const w=a/70*6.28318;R(g,X+Math.cos(w)*r,Y+4+Math.sin(w)*r*.62,1,1,'#f2fdfb')}}g.globalAlpha=1;
  R(g,X-9,Y+3,20,5,'rgba(16,70,92,.45)');R(g,X-7,Y+2,15,4,'#c9c4b6');R(g,X-7,Y+2,15,1,'#f4f2ea');R(g,X-2,Y-4,5,7,'#dedacd');R(g,X-2,Y-4,2,7,'#fbfaf5');R(g,X+2,Y-4,1,7,'#a8a293');
  R(g,X-10,Y-8,21,3,'#fbfaf5');R(g,X-9,Y-5,19,1,'#d5d1c5');R(g,X-7,Y-4,15,1,'#b3ad9e');R(g,X-8,Y-8,17,1,'#8fdde0');R(g,X-1,Y-13,3,5,'#ece8dc');R(g,X-1,Y-13,1,5,'#fff');R(g,X-2,Y-14,5,1,'#fbfaf5');
  if(SEAS!=='kis')for(let k=0;k<4;k++){const u=(n/NK*2+k/4)%1,h=u*1.7;for(const s of[-1,1]){R(g,X+s*(2+h*5)+(s<0?0:1),Y-15-Math.sin(u*2.4)*4+u*u*12,1,2,'#effcfb')}const z=(n/NK*3+k*.27)%1;R(g,X-9+k*6,Y-4+z*7,1,2,'#dff6f4')}
  return c}
 function havuz(cx,cy,s){const x=(HX*16-ox0)*s-cx,y=(HY*16-oy0)*s-cy,w=PW*s,h=PH*s;if(x>VW||y>VH||x+w<0||y+h<0)return;const k=SEAS+(LF.kar>0?1:0);if(k!==mv){mv=k;kare=[];kenar=null}if(!kenar)kenar=kenarYap();if(kare.length<NK)kare.push(kareYap(kare.length));
  const f=kare[Math.floor(TIME*8)%NK]||kare[kare.length-1];ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(f,Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  if(LF.weather==='yagmur'){ctx.fillStyle='rgba(240,252,252,.8)';for(let i=0;i<14;i++){const e=Math.floor(TIME*5+i*.37),a=hash(i,e,713)*6.28,r=Math.sqrt(hash(i,e,714))*.9,X=HX+Math.cos(a)*r*HA,Y=HY+Math.sin(a)*r*HB,u=(TIME*5+i*.37)%1,q=1+u*3;ctx.globalAlpha=1-u;ctx.fillRect(Math.round((X*16-q)*s-cx),Math.round(Y*16*s-cy),Math.ceil(s),Math.ceil(s));ctx.fillRect(Math.round((X*16+q)*s-cx),Math.round(Y*16*s-cy),Math.ceil(s),Math.ceil(s))}ctx.globalAlpha=1}
  ctx.drawImage(kenar,Math.round(x),Math.round(y),Math.round(w),Math.round(h));ctx.restore()}
 const bizim=i=>{const x=i%GW,y=(i/GW)|0;return y>=HY-HB-3&&y<=HY+HB+3&&x>=HX-HA-3&&x<=HX+HA+3};
 return{B,yer,kule,tip,KULE,cephe,havuz,bizim}
})();
