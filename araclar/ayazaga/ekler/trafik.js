// ===== Trafik: üç hat aynı yolları paylaşır. Araç öndekini düz çizgide değil kendi yolu üzerinde arar;
// karşıdan gelen durdurmaz, yan yana birleşende numarası küçük olan geçer, birbirini bekleyen halka çözülür =====
function aracOnde(b,p){
 if(b.gec59>TIME){b.on59=null;return 99}
 const r=b.r,L=BHL(b),ben=VEH.indexOf(b),Y=[];let f=99,on=null;
 const yolum=k=>Y[k]||(Y[k]=r.pos(b.s+k*1.5));
 const govde=o=>{const H=BHL(o);return[o.r.pos(o.s-H),o.r.pos(o.s),o.r.pos(o.s+H)]};
 const gorur=(o,G)=>{const q=o.r,s=o.s;for(let k=1;k<=11;k++){const t=q.pos(s+k*1.5);for(const g of G)if(Math.hypot(g[0]-t[0],g[1]-t[1])<2)return true}return false};
 let G0=null;
 for(let j=0;j<VEH.length;j++){const o=VEH[j];if(j===ben||!o.on)continue;let m;
  if(o.r.LEN===r.LEN){const d=((o.s-b.s)%r.LEN+r.LEN)%r.LEN;if(d>26)continue;m=d-BHL(o)-L+1}
  else{const q=o.r.pos(o.s);if(Math.abs(q[0]-p[0])>24||Math.abs(q[1]-p[1])>24||Math.cos(q[2]-p[2])<-.2)continue;
   const G=govde(o);let k=1,v=0;for(;k<=14&&!v;k++){const t=yolum(k);for(const g of G)if(Math.hypot(g[0]-t[0],g[1]-t[1])<2){v=1;break}}
   if(!v)continue;if(ben<j&&gorur(o,G0||(G0=govde(b))))continue;m=(k-1)*1.5-L+1}
  if(m<f){f=m;on=o}}
 b.on59=on&&f<L+1.8?on:null;
 if(b.on59&&b.v<.05){let o=b.on59,n=0,ilk=true;while(o&&n++<16){if(o===b){if(ilk){b.gec59=TIME+1.6;b.on59=null;return 99}break}if(VEH.indexOf(o)<ben)ilk=false;if(o.wait>0)break;o=o.on59}}
 return f}
// virajda durakta bekleyen, dümdüz bakınca aracın önünde görünür ama yolunda değildir
function yolUstu(b,x,y,f){for(let k=Math.max(0,f-5);k<=f+4;k++){const q=b.r.pos(b.s+k);if(Math.hypot(q[0]-x,q[1]-y)<2.2)return true}return false}
