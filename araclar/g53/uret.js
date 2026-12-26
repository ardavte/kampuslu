// parça kitaplığı + çizici -> oyuna girecek tek blok
const fs=require('fs');process.chdir(__dirname);
const renk=fs.readFileSync('renk.js','utf8').replace(/^\/\/.*\n/,'').replace(/module\.exports=.*\n?/,'').trim();
const parca=fs.readFileSync('parca.js','utf8').replace(/^\/\/ G53 parça kitaplığı.*\n/,'').replace(/const Z=\{[\s\S]*$/,'').replace(/\n\/\/ =+ /g,'\n// ').replace(/ =+\n/g,'\n').trim();
const kar=fs.readFileSync('kar53.js','utf8').replace(/^const \{rampa.*\n/,'').replace(/module\.exports=.*\n?/,'').trim();
const P='portre/',oku=f=>fs.readFileSync(P+f,'utf8').replace(/^const \{[^\n]*require\([^\n]*\n/gm,'').replace(/module\.exports=.*\n?/,'').trim();
const motor=oku('motor.js').replace(/^\/\/ -+ (.*?) -+\n/,'// $1\n'),yuz=oku('yuz.js').replace(/\/\/ =+ (.*?) =+\n/g,'// $1\n'),sac=oku('sac.js'),ciz=oku('ciz.js').replace(/const portre=\(o,i,a,k\).*\n?/,'').replace(/\/\/ =+ (.*?) =+\n/g,'// $1\n').trim();
const kunye=fs.readFileSync('kunye.js','utf8').replace(/^\/\/.*\n/,'').replace(/^const KISI=/,'').replace(/;\s*module\.exports=.*\s*$/,'').trim();
const govde=[renk,parca,'const Z={Y,H,S,G,K,B,E,EU,D,A,C};',kar].join('\n');
const blok=`// ===== G53 · Karakter tasarımı 2.0 (Claude) =====
// Oyundaki herkes buradan çizilir: oyuncu, kalabalık, isimli karakterler, arkadaşlar, bisiklettekiler.
// Hücre 16×32; sayfa 80×256 = 5 kare (duruş, adım, duruş, adım, göz kırpma) × 8 yön. Son satır ayak hizası.
// Parçalar [ilk satır, 16 harflik satırlar]; '.' boş. Harfler renk tonudur (koyudan açığa):
// saç a b c d e f · ten o n s S T · üst u v w x y z · kol 1 2 3 4 · alt 5 6 7 8 · ayakkabı 9 , ; : · göz K W I J
// allık B · ağız M m · ikinci renk p P Q · toka r R E · çanta/şapka/kulaklık g G H L Y
function kur53(){
${govde}
return {ciz:kar53,binis:binis53,rampa,ten,tamamla}}
function student127(o){
 const K=student127.K||(student127.K=kur53()),c=cv(80,256),g=c.getContext('2d'),im=g.createImageData(80,256);
 im.data.set(K.ciz(o));g.putImageData(im,0,0);
 const s=cv(64,128);[0,2,6,4].forEach((d,i)=>s.getContext('2d').drawImage(c,0,d*32,64,32,0,i*32,64,32));s.art127=c;s._8=c;c.o53=o;return s
}
// bisiklet ve scooter pozu: ilk binişte üretilir. {b:[alt,üst], s:[alt,üst]}; hücre 24×40
function surucu53(c){if(c.bin53)return c.bin53;const R=(student127.K||(student127.K=kur53())).binis(c.o53),T=(d,w)=>{const q=cv(w,320),g=q.getContext('2d'),im=g.createImageData(w,320);im.data.set(d);g.putImageData(im,0,0);return q};
 return c.bin53={b:R.b.map(d=>T(d,96)),s:R.s.map(d=>T(d,24))}}
// ---- isimli karakterler: hem oyundaki çizim hem portre bu künyeden çıkar ----
function kisi53(ad){return(kisi53.L||(kisi53.L=${kunye}))[ad]||null}
function kisiS53(ad){const S=kisiS53.S||(kisiS53.S={});return S[ad]||(S[ad]=student127(kisi53(ad)))}
// ---- portre motoru: 64×64 büst; oyundaki çizimle aynı görünüm seçeneklerinden çıkar ----
// Her piksel [malzeme, ton]. Yüzeylerin ışığı hesaplanıp titrek (noktalı) geçişle tona çevrilir; göz, burun, ağız elle çizilmiş damgadır. İfadeler: normal mutlu uzgun saskin kizgin dusunceli; ağız 0 kapalı, 1 yarım, 2 açık.
function porF53({rampa,ten}){
${motor}
${yuz}
${sac}
${ciz}
return {hazirla,kur}}
// görünüm -> portre tuvali. Son 12 kişinin kareleri bellekte kalır
function portre53(bak,ifade,agiz,kapali){if(!bak)return null;const K=student127.K||(student127.K=kur53()),M=porF53.K||(porF53.K=porF53(K)),B=portre53.B||(portre53.B=new Map());let e=B.get(bak);
 if(!e){if(B.size>11)B.delete(B.keys().next().value);e={H:M.hazirla(K.tamamla(bak)),c:{},n:0};B.set(bak,e)}
 const a=(ifade||'normal')+(agiz||0)+(kapali?'k':'');if(e.c[a])return e.c[a];
 if(++e.n>160){e.c={};e.n=0}
 const c=e.c[a]=cv(64,64),g=c.getContext('2d'),im=g.createImageData(64,64);im.data.set(M.kur(e.H,ifade,agiz,kapali));g.putImageData(im,0,0);return c}
function porYaz53(c,bak,ifade,agiz,kapali){const p=portre53(bak,ifade,agiz,kapali);if(!p||c.son53===p)return;c.son53=p;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(p,0,0,c.width,c.height)}
// ---- konuşan ağız: metnin harflerini ağız şekline çevirir. basla(metin) → her karede tik(dt) portreye verilecek kodu döndürür → sus()
// Çene ve dudak her adımda sınırlı oynar, şekiller birbirine akar; vurgulu hecelerde baş hafifçe eğilir, soruda ve ünlemde kaş kalkar.
function agiz53(){
 const SES={a:[3,0],e:[2,1],ı:[1,0],i:[1,1],o:[2,-1],ö:[2,-1],u:[1,-1],ü:[1,-1],m:[0,0,1],b:[0,0,1],p:[0,0,1],f:[1,0,2],v:[1,0,2]},yok=[0,0,0];
 let L=null,p=0,n=-1,h=yok,o=0,w=0,z=0,adim=0,hece=0,bas=0,kas=0,hiz=13;
 function harf(i){
  const c=L[i];
  if(SES[c]){h=SES[c];if(c in{a:1,e:1,ı:1,i:1,o:1,ö:1,u:1,ü:1}&&(hece++%6===0||h[0]===3&&Math.random()<.18)&&bas<-.35)bas=.15}
  else if(/[a-zçğşâîû]/.test(c))h=[Math.min(1,Math.max(1,o-1)),/[szcçşj]/.test(c)&&w>=0?1:w,0];
  else if(c===' ')h=[0,w,0];
  else{h=yok;hece=0}
  if(c===' '||i===0){const s=L.slice(i).search(/[.!?…]/);if(s>=0&&s<16&&/[!?]/.test(L[i+s]))kas=.4}
 }
 return{
  basla(t,v){L=String(t||'').toLocaleLowerCase('tr');p=0;n=-1;hiz=v||13;hece=0},
  sus(){L=null;h=yok},
  // s: gerçek kayıtta o anki ses yüksekliği (0-1). Verilirse ağız yalnızca ses varken ilerler ve sesin gücü kadar açılır.
  tik(dt,s){
   if(L){p+=dt*hiz*(s==null?/[.!?…,]/.test(L[n]||'')?.45:1:s>.08?1:0);while(n<Math.min(L.length-1,Math.floor(p)))harf(++n);if(p>L.length){L=null;h=yok}}
   bas-=dt;kas-=dt;adim+=dt;
   while(adim>=.045){adim-=.045;o+=Math.max(-2,Math.min(2,(s==null?h[0]:s<.08?0:Math.max(s>.3?1:0,Math.min(h[0],s<.22?1:s<.45?2:3)))-o));w+=Math.sign(h[1]-w);z=o<2&&h[2]&&n>=0?h[2]:0;if(z===1)o=0}
   return L||o||w||z||bas>0||kas>0?100+o+(w+1<<2)+(z<<4)+(bas>0?64:0)+(kas>0?128:0):0
  }
 }
}
function bak53(s){return s?s.o53||(s.art127&&s.art127.o53)||null:null}// çizim sayfası -> görünüm
// ===== G53 sonu =====
`;
fs.writeFileSync('blok.js',blok);console.log(blok.length);
