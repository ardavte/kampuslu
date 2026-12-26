const {N,egri,maske,Tuval,hs,rampa,ten}=require('./motor');
const karP=(a,b,t)=>a.map((v,i)=>Math.round(v*(1-t)+b[i]*t));
// yüz önden: sağ yarının noktaları verilir, sol yarı aynalanır (eksen x=32)
const cift=p=>[...p,...p.slice(0,-1).reverse().map(([x,y])=>[64-x,y])];
// alt yüz kısa: 30. satırın altı %90'a iner
const kis=p=>p.map(([x,y])=>[x,y>30?30+(y-30)*.9:y]);
const YUZ={
 kadin:[[32,9],[39,10.6],[42.8,16],[43.5,23],[43.2,28.6],[41.9,33.2],[39.2,37.8],[35.6,41.4],[32,42.7]],
 kuzun:[[32,9],[38.6,10.6],[42.3,16],[42.9,23],[42.6,29],[41.4,34],[38.8,38.8],[35.4,42.4],[32,43.6]],
 yuvarlak:[[32,9],[39.4,10.8],[43.4,17],[44.3,24],[44,30],[42.8,34.8],[40,39.4],[36.2,42.2],[32,43]],
 oval:[[32,9],[39.2,10.4],[43.2,16],[43.8,23],[43.6,29.6],[42.7,34.8],[40.4,39.4],[36.6,42.7],[32,43.7]],
 kose:[[32,9],[39.4,10.4],[43.6,16],[44.3,23],[44.1,30.6],[43.4,36],[41.4,40.4],[37.6,43.5],[32,44.3]],
 uzun:[[32,8.6],[38.8,10.2],[42.6,16],[43.1,23],[42.9,30.4],[41.9,36.4],[39.4,41.2],[36,44.2],[32,45]],
 yasli:[[32,9],[39.4,10.4],[43.6,16],[44.3,23],[44.3,31.4],[43.8,37],[41.6,41.4],[37.6,44],[32,44.6]]};
// ================= GÖZLER =================
// D kirpik · l göz kapağı · b akın gölgesi · W ak · I iris · J iris ışığı · P bebek · H parıltı · p alt pembe.  sol göz x0=21, y0=20; sağ göz aynalanır
const G={
 k:{normal:['..llll..','..DDDDD.','.DDDDDDD','DDbHPIb.','.DWIPJW.','..WJJJW.','...pp...'],
  mutlu:['..llll..','..DDDDD.','.DDDDDDD','DDbIPIb.','.DWJPJW.','..pppp..','........'],
  uzgun:['....llll','...lDDDD','.lDDDDD.','.DDbIPIb','..DWIPJW','...WJJJW','....pp..'],
  saskin:['..DDDDD.','.DDDDDDD','.DbbbbbD','.DWIPIW.','..WIPJW.','..WJJJW.','...WWW..'],
  kizgin:['.DD.....','.DDDDl..','..DDDDDD','..bIPDDD','..WIPJW.','..WJJJW.','...pp...'],
  dusunceli:['..llll..','..DDDDD.','.DDDDDDD','DDbbIPIb','.DWWIPJ.','..WWJJJ.','...pp...'],
  kapali:['........','..llll..','..llll..','DD....DD','.DDDDDD.','........','........']},
 e:{normal:['..llll..','.DDDDDD.','.DbIPIb.','..WIPJW.','..WJJJW.','...pp...','........'],
  mutlu:['..llll..','.DDDDDD.','.DbIPIb.','..WJPJW.','..pppp..','........','........'],
  uzgun:['....llll','...DDDDD','.DDbIPIb','..WIPJW.','..WJJJW.','...pp...','........'],
  saskin:['.DDDDDD.','.DbbbbD.','.DWIPIW.','..WIPJW.','..WJJJW.','..WWWW..','........'],
  kizgin:['.DD.....','.DDDDD..','..bIPDDD','..WIPJW.','..WJJJW.','...pp...','........'],
  dusunceli:['..llll..','.DDDDDD.','.DbbIPI.','..WWIPJ.','..WWJJJ.','...pp...','........'],
  yasli:['..llll..','.DDDDDD.','.DbIPIb.','..WJPJW.','...pp...','........','........'],
  kapali:['........','..llll..','.D....D.','..DDDD..','........','........','........']}};
// ================= AĞIZ =================
// M çizgi · m dudak · L dudak ışığı · 2 gülümseme köşesi · D ağız içi · t dil · V diş.  x0=27 (10 sütun), y0=33
const A={
 k:{normal:[['..........','.2.mmmm.2.','..MMMMMM..','...LLLL...','..........'],['..........','...mmmm...','..MttttM..','...LLLL...','..........'],['...mmmm...','..MVVVVM..','..MttttM..','...LLLL...','..........']],
  mutlu:[['..........','.M.mmmm.M.','..MMMMMM..','...LLLL...','....22....'],['..........','.MmmmmmmM.','..MVVVVM..','...LLLL...','..........'],['.MmmmmmmM.','.MVVVVVVM.','..MttttM..','...LLLL...','..........']],
  uzgun:[['..........','...mMMm...','..MmLLmM..','.2......2.','..........'],['..........','...mMMm...','..MttttM..','..MLLLLM..','..........'],['...mMMm...','..MDDDDM..','..MttttM..','...LLLL...','..........']],
  saskin:[['..........','....mm....','...MDDM...','...MttM...','....LL....'],['....mm....','...MDDM...','...MDDM...','...MttM...','....LL....'],['...mmmm...','..MDDDDM..','..MDDDDM..','..MttttM..','...LLLL...']],
  kizgin:[['..........','...mmmm...','..MMMMMM..','..2.LL.2..','..........'],['...mmmm...','..MVVVVM..','..MttttM..','...LLLL...','..........'],['..mmmmmm..','..MVVVVM..','..MDDDDM..','..MVVVVM..','...LLLL...']],
  dusunceli:[['..........','....mmm2..','...MMMMM..','....LLL...','..........'],['..........','....mmm...','...MttM...','....LL....','..........'],['....mmm...','...MDDM...','...MttM...','....LL....','..........']]},
 e:{normal:[['..........','.M......2.','.2MMMMMM..','..........','....22....'],['..........','..MMMMMM..','..MttttM..','...MMMM...','..........'],['..MMMMMM..','..MVVVVM..','..MttttM..','...MMMM...','..........']],
  mutlu:[['..........','.M......M.','..MMMMMM..','...2222...','..........'],['..........','.MMMMMMMM.','..MVVVVM..','...MMMM...','..........'],['.MMMMMMMM.','.MVVVVVVM.','..MttttM..','...MMMM...','..........']],
  uzgun:[['..........','...MMMM...','..M....M..','....22....','..........'],['..........','...MMMM...','..MttttM..','..M2222M..','..........'],['...MMMM...','..MDDDDM..','..MttttM..','...MMMM...','..........']],
  saskin:[['..........','....MM....','...MDDM...','...MttM...','....MM....'],['....MM....','...MDDM...','...MDDM...','...MttM...','....MM....'],['...MMMM...','..MDDDDM..','..MDDDDM..','..MttttM..','...MMMM...']],
  kizgin:[['..........','..MMMMMM..','.2......2.','...2222...','..........'],['..MMMMMM..','..MVVVVM..','..MttttM..','...MMMM...','..........'],['..MMMMMM..','..MVVVVM..','..MDDDDM..','..MVVVVM..','...MMMM...']],
  dusunceli:[['..........','.......2..','...MMMM...','..........','....22....'],['..........','....MMM...','...MttM...','....MM....','..........'],['....MMM...','...MDDM...','...MttM...','....MM....','..........']]}};
// Konuşma ağzı. Anahtar: açıklık (0–3) + genişlik (o: yuvarlak o ö u ü · d: düz a ı · y: yayık e i). Üst dudak yerinde durur, alt dudak ve çene iner.
// b: dudaklar kapalı (m b p) · f: diş alt dudakta (f v). v: gölgedeki diş
const KON={
 '0d':['..........','...mmmm...','..MMMMMM..','...LLLL...'],'0y':['..........','...mmmm...','.MMMMMMMM.','...LLLL...'],'0o':['..........','....mm....','...MMMM...','....LL....'],
 '1d':['..........','...mmmm...','..MDDDDM..','...LLLL...'],'1y':['..........','..mmmmmm..','.MDvvvvDM.','...LLLL...'],'1o':['..........','....mm....','...MDDM...','....LL....'],
 '2d':['..........','...mmmm...','..MvvvvM..','..MDDDDM..','...LLLL...'],'2y':['..........','..mmmmmm..','.MvvvvvvM.','..MDDDDM..','...LLLL...'],'2o':['..........','....mm....','...MDDM...','...MDDM...','....LL....'],
 '3d':['..........','...mmmm...','..MvvvvM..','..MDDDDM..','..MDttDM..','...LLLL...'],'3y':['..........','..mmmmmm..','.MvvvvvvM.','..MDDDDM..','..MDttDM..','...LLLL...'],'3o':['..........','....mm....','...MDDM...','...MDDM...','...MttM...','....LL....'],
 b:['..........','..........','..MMMMMM..','...mmmm...'],f:['..........','...mmmm...','..MvvvvM..','...mmmm...']};
// c: k kadın, e erkek (dudak boyasız, üst çizgi koyu). İfade dudak köşesini kaldırır ya da indirir
function konusAgzi(c,ifade,o,w,z){
 let L=(z==1?KON.b:z==2?KON.f:KON[o+(w<0?'o':w>0?'y':'d')]).map(r=>[...r]);const n=L.length-1,kos=(y,x)=>{for(const q of[x,9-x])if(L[y][q]=='.')L[y][q]='M'};
 if(c=='k'&&o>1&&!z)L[n]=L[n].map(q=>q=='L'?'m':q); // açık ağızda parlak alt dudak dil gibi duruyordu
 if(c=='e'){if(o||z==2)L[1]=L[1].map(q=>q=='m'?'M':q);else L[1]=L[1].map(()=>'.');L[n]=L[n].map(q=>q=='L'||q=='m'?'2':q)}
 if(w>=0){if(ifade=='mutlu')kos(1,1);else if(ifade=='uzgun'||ifade=='kizgin')kos(n,2)}
 return L.map(r=>r.join(''))}
// kaşlar (sol; sağ aynalanır), 8 sütun
const KASLAR={
 k:{normal:['..KKKK..','.KKkkkKk'],uzgun:['.....KKk','..KKKKk.','.KKk....'],kizgin:['.KKk....','..KKKKk.','.....KKK'],saskin:['..KKKK..','.KKk.kKk']},
 e:{normal:['...KKKK.','.KKKKKKK','KKk.....'],uzgun:['.....KKK','..KKKKKK','.KKKKk..','KK......'],kizgin:['KKK.....','.KKKKKk.','..KKKKKK','.....KKK'],saskin:['..KKKKK.','.KKkkkKK','KK......']}};
// burunlar: ten tonu damgası (1 koyu, 2 gölge, 4 ışık). [x0,y0,satırlar]
const BURUN={
 ince:[30,28,['2...','1...','.112']],
 kalkik:[29,29,['......','2....2','.2112.']],
 uzunca:[30,26,['2...','2...','2...','1...','.112']],
 duz:[29,25,['.2....','.2....','.2....','.2....','.1...2','..111.']],
 kemerli:[29,24,['..2...','.2....','2.....','.2....','.2....','.1...1','..111.']],
 genis:[28,25,['..2.....','..2.....','..2.....','.2....2.','1......1','.112211.']],
 top:[28,26,['..2..2..','.2....2.','1..44..1','1......1','.112211.']]};
module.exports={YUZ,cift,kis,G,A,konusAgzi,KASLAR,BURUN,karP};
