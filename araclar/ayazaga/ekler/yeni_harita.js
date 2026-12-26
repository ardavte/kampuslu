// ===== Ayazağa 1.1: tam kampüs haritası =====
// Mekân tabelaları (kapı yönleri Kampus128'de belli olduktan sonra)
(function(){const yap=(k,acik)=>{const S=XSPR['x_t_'+k];if(!S)return null;const w=S.width,c=cv(w,S.height+22),g=c.getContext('2d'),R=(x,y,W,H,cl)=>{g.fillStyle=cl;g.fillRect(x,y,W,H)};
  R(w/2-6,S.height+19,12,3,'rgba(0,0,0,.22)');R(w/2-1,S.height,2,20,'#3b3f45');g.drawImage(S,0,0);R(w/2-13,S.height+3,26,9,'#1a1a1a');R(w/2-12,S.height+4,24,7,acik?'#3f9b4a':'#b33a3a');return c};
 MEKAN.forEach(q=>{const k=q[0],b=q[7],o=Kampus128.outside(b);if(!o)return;const a=yap(k,1),c=yap(k,0);if(!a)return;
  PK['vs_x_t_'+k]={img:a,x:0,y:0,w:a.width,h:a.height};PK['vs_x_t_'+k+'_k']={img:c,x:0,y:0,w:c.width,h:c.height};
  let en=null,ed=1e9;for(let dy=-3;dy<=3;dy++)for(let dx=-5;dx<=5;dx++){const x=Math.floor(o.x)+dx,y=Math.floor(o.y)+dy,i=x+y*GW,t=T[i];if(!(t>=1&&t<=4||t==8||t==11)||BLK[i]||BI[i]>=0||DOOR[i])continue;const u=Math.abs(dx),v=Math.abs(dy);if(u<2&&v<2)continue;const d=Math.abs(u-2.6)+v*.8;if(d<ed){ed=d;en=[x+.5,y+.85]}}
  if(!en)return;const s={x:en[0],y:en[1],k:'deco',n:'vs_x_t_'+k};objAdd(s);VSG.push({o:s,ka:'vs_x_t_'+k,kc:'vs_x_t_'+k+'_k',H:q[5]})})})();
// 1773 Kafeterya, mekanSAL ve A101: çapraz duvarda tezgâh yerine sığmıyordu, sığdığı en arka sıraya konur
[[HOKB,'hokka','kantin_tezgah_kisa'],[KAYB,'kayinti','kantin_tezgah_kisa'],[A101B,'a101','kasa']].forEach(([b,k,ad])=>{const V=VENP[b];if(!V||!V.furn)return;const f=V.furn;
 V.furn=(r,o)=>{const once=o.acts.length;let v;const koy=()=>{for(let y=r.y0;y<=r.y0+10;y++)for(let d=0;d<=16;d++)for(const x of d?[o.cx+d,o.cx-d]:[o.cx])if(o.put(r,ad,x,y,{act:{k:'menu',m:k}})){if(ad!='kasa')o.put(r,'kasa',x+3,y)||o.put(r,'kasa',x-2,y);return true}return false};
  if(r.t===k&&r.c.length>40){const kol=o.put;let var_=false;o.put=(q,n,x,y,p)=>{const t=kol(q,n,x,y,p);if(t&&p&&p.act&&p.act.k=='menu')var_=true;return t};const yer=[];v=f(r,o);o.put=kol;if(!var_)koy();return v}
  return f(r,o)}});
// Hat önerisi: iki yönde ayrı duraklar var, yürüme + yol toplamı en kısa olan çift seçilir
transitTip=function(a,b,L){if(L<450)return null;let en=null;
 [[RING,'Ring'],[IETT[0],'Mühendishane Ringi'],[GNG,'Lojman Ringi']].forEach(([r,ln])=>{const A=r.ST.map(s=>[Math.hypot(s.x-a.x,s.y-a.y),s]),B=r.ST.map(s=>[Math.hypot(s.x-b.x,s.y-b.y),s]),ma=Math.min(...A.map(q=>q[0])),mb=Math.min(...B.map(q=>q[0]));
  A.forEach(([d1,s])=>{if(d1>ma+60)return;B.forEach(([d2,q])=>{if(d2>mb+60||s===q)return;const yol=((q.s-s.s)%r.LEN+r.LEN)%r.LEN;if(yol<=60)return;const yuru=(d1+d2)*1.25;if(yuru>L*.6)return;const c=yuru+yol*.35;if(c<L&&(!en||c<en.cost))en={cost:c,r,a:s,b:q,ride:yol,ln}})})});
 if(!en)return null;const x=shortName(en.a.nm),y=shortName(en.b.nm);return{ln:en.ln,a:en.a.nm,b:en.b.nm,r:en.r,short:en.ln+': '+x+' → '+y,long:'Yürümek uzun sürer. '+x+' durağından '+en.ln+(en.ln=='Ring'?'\'e':'\'ne')+' bin, '+y+' durağında in.'}};
// Büyük harita: üç hat kendi rengiyle çizilir, yolun iki yakasındaki aynı adlı durağın adı bir kez yazılır
function hatlar59(g,T2){[[IETT[0],'rgba(40,150,70,.95)','#4fb866'],[GNG,'rgba(70,150,225,.95)','#7cc0f5']].forEach(([r,cizgi,kare])=>{g.strokeStyle=cizgi;g.lineWidth=3*DPR;g.setLineDash([3*DPR,4*DPR]);g.beginPath();r.R.forEach((p,k)=>{const q=T2(p[0],p[1]);k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.stroke();g.setLineDash([]);
  r.ST.forEach(s=>{if(RING.ST.some(q=>Math.hypot(q.x-s.x,q.y-s.y)<14))return;const q=T2(s.x,s.y);g.fillStyle=kare;g.strokeStyle='#1d2c5a';g.lineWidth=2*DPR;g.fillRect(q[0]-4*DPR,q[1]-4*DPR,8*DPR,8*DPR);g.strokeRect(q[0]-4*DPR,q[1]-4*DPR,8*DPR,8*DPR)})})}
// Adlar üst üste binmez: önce duraklar, sonra kapılar ve ana binalar, en son küçük yerler; sığmayan ad yakınlaştırınca çıkar
let _dur59=null,_yer59=null;
function adlar59(g,T2){
 if(!_dur59){_dur59=[];[RING,IETT[0],GNG].forEach(r=>r.ST.forEach(s=>{const v=_dur59.find(q=>q.nm===s.nm&&Math.hypot(q.x-s.x,q.y-s.y)<45);if(v)v.y=Math.min(v.y,s.y);else _dur59.push({nm:s.nm,x:s.x,y:s.y})}));
  const sira=L=>/Kapı/.test(L.n)&&L.poi?0:/Fakültesi|Merkezi Derslik|Kütüphane|^Yemekhane|Rektörlük|Süleyman Demirel|Yabancı Diller|MED Çimleri|^Gölet$|Stadyum|Olimpik|250\. Yıl Meydanı/.test(L.n)?1:L.big?2:3;
  _yer59=LBL.map(L=>({L,o:sira(L),n:L.bi>=0?BA[L.bi].n:0})).sort((a,b)=>a.o-b.o||b.n-a.n)}
 const K=[],yaz=(t,x,y,ic,dis)=>{const w=g.measureText(t).width/2+3*DPR,b=[x-w,y-10*DPR,x+w,y+3*DPR];if(b[2]<0||b[0]>VW||b[3]<0||b[1]>VH||K.some(k=>b[0]<k[2]&&b[2]>k[0]&&b[1]<k[3]&&b[3]>k[1]))return;K.push(b);g.lineWidth=3*DPR;g.strokeStyle=dis;g.strokeText(t,x,y);g.fillStyle=ic;g.fillText(t,x,y)};
 _dur59.forEach(s=>{const q=T2(s.x,s.y);K.push([q[0]-5*DPR,q[1]-5*DPR,q[0]+5*DPR,q[1]+5*DPR])});
 _dur59.forEach(s=>{const q=T2(s.x,s.y);yaz('🚌 '+s.nm,q[0],q[1]-9*DPR,'#f2c94c','#1d2c5a')});
 _yer59.forEach(({L,o})=>{if(o==3&&MV.s<1.2)return;const q=T2(L.x,L.y);yaz(o==0?'🚪 '+L.short:L.short,q[0],q[1],o==0?'#ffffff':'#1c2430',o==0?'#1d2c5a':'rgba(255,255,255,.9)')})}
// 1.0 kayıtları: harita büyüdü, bina numaraları değişti
const GOC_BINA=/*GOC*/[8,9,7,-1,10,11,12,-1,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,183,80,188,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,106,107,109,110,111,112,113,114,115,116,117,118,119,120,122,123,124,125,126,128,129,130,132,133,134,135,136,137,138,139,140,141,142,143,144,145,-1,150,151,152],HARITA_NO=2;
function gocKayit(sv){if(!sv||sv.hv===HARITA_NO)return sv;
 const yeni=b=>b>=0&&GOC_BINA[b]>=0?GOC_BINA[b]:-1,L=sv.life||{};
 if(sv.inside>=0){const b=yeni(sv.inside),q=b>=0?bDoor(b):null;sv.inside=-1;sv.pos=q?[q.x,q.y]:null}
 else if(sv.pos)sv.pos=[sv.pos[0]+5,sv.pos[1]+136];
 if(sv.pos){const q=freeNear(sv.pos[0],sv.pos[1],0);sv.pos=q?[q.x,q.y]:null}
 if(!sv.pos){const q=kapiIc('ari');sv.pos=[q.x,q.y]}
 if(L.lodge&&L.lodge.type=='campus'){const b=yeni(L.lodge.b);if(b>=0){L.lodge.b=b;L.lodge.nm=D.bld[b].nm}else L.lodge={type:'home'}}
 (L.sched||[]).forEach(s=>{if(s.b>=0){const b=yeni(s.b);s.b=b>=0?b:YDB}});
 L.bst=null;(Array.isArray(L.friends)?L.friends:[]).forEach(f=>{if(f)delete f.pos});
 sv.hv=HARITA_NO;return sv}
const _swH2=startWorld;startWorld=function(cfg,save){return _swH2(cfg,save?gocKayit(save):save)};
// Kaldırımın kenarında kıpırdayamayan yaya aracı (ve arkasındaki bütün hattı) sonsuza dek bekletmesin
const _ub59=updBus;updBus=function(b,dt){_ub59(b,dt);if(!b.on)return;
 if(b.v>.05||b.wait>0||b.on59){b.yt59=0;return}
 if((b.yt59=(b.yt59||0)+dt)<4)return;b.yt59=0;
 const Q=[];for(let k=0;k<=BHL(b)+15;k+=1.5)Q.push(b.r.pos(b.s+k));
 const p=Q[0],hx=Math.sin(p[2]),hy=-Math.cos(p[2]);
 NPC.forEach(n=>{const dx=n.x-p[0],dy=n.y-p[1],f=dx*hx+dy*hy,yolda=Q.some(q=>Math.hypot(q[0]-n.x,q[1]-n.y)<2.9);
  if(!yolda&&!(f>0&&f<16&&Math.abs(dy*hx-dx*hy)<2.5))return;n.gec59=TIME+5;if(!yolda)return;
  if(!n.oda&&!n.g45&&!n.g20&&n.peer==null&&Math.hypot(n.x-cam.x,n.y-cam.y)>34)npcTasi(n,true);
  else if(!n.oda){n.curbPath=null;n.curbTimer=0;n.idle=n.wait=0;yieldToVehicle(n,b)}})};
