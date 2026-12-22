const {rampa,ten}=require('../renk');
// ---------- çizim çekirdeği: 64×64, her piksel [malzeme, ton]; v: yüzey ışığı (NaN ise ton sabit) ----------
const N=64,BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const hs=(a,b)=>{let t=(a*374761393+b*668265263)|0;t=Math.imul(t^t>>>13,1274126177);return((t^t>>>16)>>>0)/4294967296};
function egri(p,kapali,ad=8){const n=p.length,o=[];const g=i=>kapali?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<(kapali?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);for(let k=0;k<ad;k++){const t=k/ad,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(-a[j]+3*b[j]-3*c[j]+d[j])*t3)))}}if(!kapali)o.push(p[n-1]);return o}
function maske(p){const m=new Uint8Array(N*N);for(let y=0;y<N;y++){const xs=[];const Y=y+.5;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>Y)!=(b[1]>Y))xs.push(a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2)for(let x=Math.max(0,Math.ceil(xs[k]-.5));x<=Math.min(N-1,Math.floor(xs[k+1]-.5));x++)m[y*N+x]=1}return m}
// ışık -> ton: 1 koyu, 2 gölge, 3 taban, 4 ışık, 5 parlama
const tonla=v=>v<.2?1:v<.42?2:v<.67?3:v<.88?4:5;
class Tuval{
 constructor(){this.m=new Array(N*N).fill(null);this.t=new Int8Array(N*N);this.v=new Float32Array(N*N).fill(NaN);this.f=p=>p;this.k=1}
 // koordinat dönüşümü: sonraki çizimler f'den geçer
 gor(f,k){const g=Object.create(this);g.f=f;g.k=k;return g}
 cev(p){return p.map(this.f)}
 px(x,y,m,t){if(x>=0&&x<N&&y>=0&&y<N){const i=y*N+x;this.m[i]=m;this.t[i]=t;this.v[i]=NaN}}
 msk(p,egrisel=true){return p instanceof Uint8Array?p:maske(egrisel?egri(this.cev(p),true):this.cev(p))}
 // yüzey: ışığı sonradan hesaplanan alan; ofs parçanın kendi açıklık payı
 yuzey(p,m,ofs=0,{kontur=true,egrisel=true,kt=0}={}){const k=this.msk(p,egrisel);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!k[i])continue;this.m[i]=m;this.v[i]=ofs;if(kontur&&(!(x>0&&k[i-1])||!(x<N-1&&k[i+1])||!(y>0&&k[i-N])||(y<N-1&&!k[i+N]))){this.t[i]=kt;this.v[i]=NaN}}return k}
 alan(p,m,ton,{kontur=true,egrisel=true,kt=0}={}){const k=this.msk(p,egrisel);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!k[i])continue;let t=typeof ton=='function'?ton(x,y):ton;if(kontur&&(!(x>0&&k[i-1])||!(x<N-1&&k[i+1])||!(y>0&&k[i-N])||(y<N-1&&!k[i+N])))t=kt;this.px(x,y,m,t)}return k}
 // ışığı ya da tonu kaydır
 ek(p,m,d,egrisel=true){const k=this.msk(p,egrisel);for(let i=0;i<N*N;i++)if(k[i]&&this.m[i]==m){if(this.v[i]==this.v[i])this.v[i]+=d;else if(this.t[i]>0)this.t[i]=Math.max(1,Math.min(5,this.t[i]+Math.sign(d)))}}
 cizgi(p,m,t,{egrisel=true,yalniz=null}={}){p=this.cev(p);const q=egrisel&&p.length>2?egri(p,false,10):p;let son=-1;for(let i=0;i+1<q.length;i++){const[a,b]=[q[i],q[i+1]],n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))*2)+1;for(let k=0;k<=n;k++){const x=Math.floor(a[0]+(b[0]-a[0])*k/n),y=Math.floor(a[1]+(b[1]-a[1])*k/n);if(x<0||y<0||x>=N||y>=N)continue;const j=y*N+x;if(j==son)continue;if(yalniz&&this.m[j]!=yalniz)continue;this.px(x,y,m,t);son=j}}}
 // tutam: saç teli demeti. İnce teller akış boyunca uzar; ışık soldan gelir
 tutam(p,w,m,{koyu=0,parlak=1,tel=1,no=0}={}){p=this.cev(p);w=w.map(v=>v*this.k);const q=egri(p,false,5),n=q.length-1,L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const T=L[n]||1,W=q.map((_,i)=>{const k=L[i]/T*(w.length-1),j=Math.min(w.length-2,Math.floor(k));return(w[j]+(w[j+1]-w[j])*(k-j))/2}),en=new Float32Array(N*N).fill(9),U=new Float32Array(N*N),V=new Float32Array(N*N),nt=Math.max(3,Math.round(Math.max(...w)*1.05));
  for(let i=0;i<n;i++){const a=q[i],b=q[i+1],vx=b[0]-a[0],vy=b[1]-a[1],l=vx*vx+vy*vy||1e-6,g=Math.max(W[i],W[i+1])+1,x0=Math.max(0,Math.floor(Math.min(a[0],b[0])-g)),x1=Math.min(N-1,Math.ceil(Math.max(a[0],b[0])+g)),y0=Math.max(0,Math.floor(Math.min(a[1],b[1])-g)),y1=Math.min(N-1,Math.ceil(Math.max(a[1],b[1])+g)),ters=vy<-Math.abs(vx)*.4;
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=x+.5-a[0],Y=y+.5-a[1],k=Math.max(0,Math.min(1,(X*vx+Y*vy)/l)),dx=X-vx*k,dy=Y-vy*k,r=W[i]+(W[i+1]-W[i])*k,o=Math.sqrt(dx*dx+dy*dy)/(r>.01?r:.01),j=y*N+x;if(o<=1&&o<en[j]){en[j]=o;V[j]=(L[i]+(L[i+1]-L[i])*k)/T;const u=vx*dy-vy*dx>0?-o:o;U[j]=ters?-u:u}}}
  for(let i=0;i<N*N;i++)if(en[i]<=1){const u=U[i],t=V[i],s=Math.min(nt-1,Math.floor((u+1)/2*nt)),q=(s+.5)/nt;
   let c=q<.12?2:q<.62?3:2;if(nt>3&&(s==Math.round(nt*.3)||nt>6&&s==Math.round(nt*.62)))c=4;if(nt>5&&s==Math.round(nt*.46))c=2;
   if(t>.12&&t<.5&&c==4&&parlak>.5)c=5;else if(t>.1&&t<.62&&c==3&&q<.4)c=4;if(t>.86)c-=1;if(q>1-1.05/nt||u<-.97)c=1;
   this.m[i]=m;this.v[i]=NaN;this.t[i]=Math.max(1,Math.min(5,c-(koyu?1:0)))}}
 temizle(m){for(let i=0;i<N*N;i++)if(this.m[i]==m){const x=i%N;let k=0;for(const j of[i-1,i+1,i-N,i+N,i-N-1,i-N+1,i+N-1,i+N+1])if(this.m[j]==m)k++;if(k<2&&x>0)this.m[i]=null}}
 kontur(m,t=0,{disari=null}={}){const L=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(this.m[y*N+x]==m){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=N||Y>=N)continue;const q=this.m[Y*N+X];if(q!=m&&(disari?disari(q):!q)){L.push(y*N+x);break}}}for(const i of L){this.t[i]=t;this.v[i]=NaN}}
 damga(L,x0,y0,P){L.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=P[r[i]];if(!c)continue;const x=x0+i,y=y0+j,k=y*N+x;if(c[0]==='ek'){if(this.m[k]=='ten'){if(this.v[k]==this.v[k])this.v[k]+=c[1];else if(this.t[k]>0)this.t[k]=Math.max(1,Math.min(5,this.t[k]+Math.sign(c[1])))}}else this.px(x,y,c[0],c[1])}})}
 // yüzey ışığını tona çevir; dg: titrek geçişin genişliği
 isikla(mal,F,dg=.1){const S=new Set(mal);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!S.has(this.m[i])||this.v[i]!=this.v[i])continue;this.t[i]=tonla(this.v[i]+F(x,y)+BY[(y&3)*4+(x&3)]*dg);this.v[i]=NaN}}
 cikti(R){const o=new Uint8ClampedArray(N*N*4);for(let i=0;i<N*N;i++){const m=this.m[i];if(!m)continue;const r=R[m];if(!r)throw new Error('renk yok: '+m);const c=r[Math.max(0,Math.min(r.length-1,this.t[i]))];o[i*4]=c[0];o[i*4+1]=c[1];o[i*4+2]=c[2];o[i*4+3]=255}return o}
}
module.exports={N,egri,maske,Tuval,hs,rampa,ten};
