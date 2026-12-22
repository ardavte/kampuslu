// OKLCH tabanlı renk rampası: gölge soğuğa, ışık sarıya kayar; doygunluk korunur
function h2r(c){const n=parseInt(c.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
const li=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),gm=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
function r2lch(c){const[r,g,b]=h2r(c).map(li),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 const L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360]}
function lch2r(L,C,H){for(let k=0;k<24;k++){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  const o=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
  if(o.every(v=>v>=-.002&&v<=1.002)||C<.002)return o.map(v=>Math.max(0,Math.min(255,Math.round(gm(Math.max(0,Math.min(1,v)))*255))));C*=.93}return[0,0,0]}
const yon=(h,t,a)=>{const d=((t-h+540)%360)-180;return(h+Math.sign(d)*Math.min(Math.abs(d),a)+360)%360};
// gölgenin ve ışığın kayacağı renk
const gol=(h,a)=>h<115||h>=335?(h<115?yon(h,5,a):yon(h,320,a)):h<205?yon(h,235,a):h<300?yon(h,292,a):yon(h,285,a);
const isk=(h,a)=>h<100?yon(h,95,a):h<205?yon(h,112,a):h<290?yon(h,215,a):yon(h,350,a);
// tonlar: 0 kontür, 1 koyu, 2 gölge, 3 taban, 4 ışık, 5 parlama
function rampa(c,{doy=1.18,lo=.3,hi=.86}={}){let[L,C,H]=r2lch(c);const gri=C<.018;L=Math.max(lo,L>hi?hi+(L-hi)*.35:L);if(!gri)C=Math.min(.23,C*doy+.012);const kk=Math.max(0,.62-L),sicak=H<115||H>=335;
 const t=(l,cc,h)=>lch2r(l,cc,h);
 if(gri){const w=L>.6;return[t(L*.34+.06,.035,295),t(L*.54+.05,.035,285),t(L*.77+.03,.026,280),t(L,.008,w?85:275),t(L+(.985-L)*(w?.55:.3),.006,85),t(L+(1-L)*(w?.95:.58),.004,90)]}
 return[t(L*.36+.05,Math.max(.045,C*.72),gol(H,34)),t(L*.56+.04,C*.95,gol(H,24)),t(L*.78+.025,C*1.04,gol(H,12)),t(L,C,H),t(L+(.97-L)*(.36-kk*.42),C*(.96+(sicak?kk*2.1:kk*.5)),isk(H,9)),t(L+(.99-L)*(.68-kk*.62),C*(.7+(sicak?kk*3:kk)),isk(H,17))]}
const kayH=(h,t,a)=>{const d=((t-h+540)%360)-180;return(h+Math.sign(d)*Math.min(Math.abs(d),a)+360)%360};
// ten tonları: 0 mor kontür, 1 koyu pembe, 2 somon gölge, 3 taban, 4 ışık
function ten(c){let[L,C,H]=r2lch(c);const k=Math.max(0,.8-L);L=Math.min(.93,L+.02+k*.05);C=Math.min(.13,Math.max(.055,C*1.16+k*.05));H=kayH(H,58,8);
 return[lch2r(L*.4+.05,.085+k*.05,kayH(H,350,60)),lch2r(L*.7+.02,C*1.35+.035,kayH(H,18,34)),lch2r(L*.875,C*1.3+.02,kayH(H,36,20)),lch2r(L,C,H),lch2r(L+(.99-L)*.55,C*.6,kayH(H,82,16))]}
module.exports={rampa,ten,r2lch,lch2r};
