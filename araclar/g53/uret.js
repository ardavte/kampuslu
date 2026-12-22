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
 if(!e){if(B.size>11)B.delete(B.keys().next().value);e={H:M.hazirla(K.tamamla(bak)),c:{}};B.set(bak,e)}
 const a=(ifade||'normal')+(agiz||0)+(kapali?'k':'');if(e.c[a])return e.c[a];
 const c=e.c[a]=cv(64,64),g=c.getContext('2d'),im=g.createImageData(64,64);im.data.set(M.kur(e.H,ifade,agiz,kapali));g.putImageData(im,0,0);return c}
function porYaz53(c,bak,ifade,agiz,kapali){const p=portre53(bak,ifade,agiz,kapali);if(!p||c.son53===p)return;c.son53=p;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(p,0,0,c.width,c.height)}
function bak53(s){return s?s.o53||(s.art127&&s.art127.o53)||null:null}// çizim sayfası -> görünüm
// ===== G53 sonu =====
`;
fs.writeFileSync('blok.js',blok);console.log(blok.length);
