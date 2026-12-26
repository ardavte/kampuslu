// ===== Ayazağa 1.3: anıtlar, heykeller, Hafıza Yolu, Gölet kıyısı =====
// Yerleri haritadan. Çizimler oyunun kendi yorumudur: gerçek heykellerin kopyası değildir. Hafıza Yolu ve anıt bilgileri haber.itu.edu.tr (12.01.2024) ile TDV İslâm Ansiklopedisi'nden.
const ANIT=[],ANIT_T={gunes:null};
const AR=(w,h,f,ol)=>{const c=cv(w,h),g=c.getContext('2d'),G=[];g.imageSmoothingEnabled=false;f((x,y,ww,hh,col)=>{const q=[Math.round(x),Math.round(y),Math.round(ww),Math.round(hh)];if(col.startsWith('rgba(20')){G.push(q);return}g.fillStyle=col;g.fillRect(...q)},g);if(ol!==false)outline(c,ol||0x241c22);g.globalCompositeOperation='destination-over';g.fillStyle='rgba(20,20,30,.3)';G.forEach(q=>g.fillRect(...q));g.globalCompositeOperation='source-over';return c};
(function(){
 const yaz=(g,t,cx,y,k,renk)=>{const w=pxW(t),c=cv(w+2,9),q=c.getContext('2d');q.font='7px monospace';q.textBaseline='top';q.textAlign='left';q.fillStyle=renk;q.fillText(t,1,2);g.imageSmoothingEnabled=false;g.drawImage(c,Math.round(cx-(w+2)*k/2),Math.round(y-2*k),(w+2)*k,9*k)};
 const altigen=(g,cx,cy,rx,ry,renk)=>{g.fillStyle=renk;for(let y=-ry;y<=ry;y++){const w=Math.abs(y)<=ry/2?rx:rx*(1-(Math.abs(y)-ry/2)/(ry/2)*.98);g.fillRect(Math.round(cx-w),Math.round(cy+y),Math.round(w*2),1)}};
 // yatık altıgen (yandan bakılan kaide üstü): uçları sağda ve solda
 const yatik=(g,cx,cy,rx,ry,renk)=>{g.fillStyle=renk;for(let y=-ry;y<=ry;y++){const w=rx-Math.abs(y)/ry*rx*.42;g.fillRect(Math.round(cx-w),Math.round(cy+y),Math.round(w*2),1)}};
 const temiz=(cx,cy,rx,ry,her)=>{const sil=new Set();for(const o of OBJ)if((o.tn||/^(rock|fidan|bush|flowers|oak|pine|birch|cyp|bench|bin|lamp)$/.test(o.k))&&Math.abs(o.x-cx)<rx&&o.y-cy>-ry&&o.y-cy<ry+(o.tn?3.8:.6)&&(her||o.k!='lamp'))sil.add(o);if(!sil.size)return;
  for(let i=OBJ.length-1;i>=0;i--)if(sil.has(OBJ[i])){const o=OBJ[i],j=Math.floor(o.x)+Math.floor(o.y)*GW;if(T[j]&&T[j]!=9&&EDGE[j]!=1)BLK[j]=0;OBJ.splice(i,1)}for(const q in OB)OB[q]=OB[q].filter(o=>!sil.has(o))};
 const kapat=(x0,y0,x1,y1)=>{for(let y=Math.floor(y0);y<=Math.floor(y1);y++)for(let x=Math.floor(x0);x<=Math.floor(x1);x++){const i=x+y*GW;if(T[i])BLK[i]=1}};
 const koy=(n,c,x,y,o)=>{PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};const p=Object.assign({x,y,k:'anit',n},o||{});OBJ.push(p);bucket(p);return p};
 const zemin=(n,c,x,y)=>{PK[n]={img:c,x:0,y:0,w:c.width,h:c.height};addTxt(x,y,n)};
 const isik=(x,y)=>{PK.anit_bos=PK.anit_bos||{img:cv(1,1),x:0,y:0,w:1,h:1};const p={x,y,k:'lamp',n:'anit_bos'};OBJ.push(p);bucket(p)};
 const cimYer=(x,y,w,r=9)=>{let en=null,ed=1e9;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=Math.floor(x)+dx,Y=Math.floor(y)+dy;let ok=true;for(let b=-1;b<=1&&ok;b++)for(let a=-w;a<=w;a++){const i=X+a+(Y+b)*GW,t=T[i];if(!(t>=1&&t<=4)||BI[i]>=0){ok=false;break}}const d=dx*dx+dy*dy;if(ok&&d<ed){ed=d;en={x:X+.5,y:Y+.9}}}return en};
 // yuvarlak taş zemin
 const tas=(cx,cy,rx,ry)=>{const c=cv(rx*2+2,ry*2+2),g=c.getContext('2d');const d=(a,b,r)=>{g.fillStyle=r;for(let y=-b;y<=b;y++){const w=Math.round(a*Math.sqrt(Math.max(0,1-y*y/b/b)));g.fillRect(rx+1-w,ry+1+y,w*2,1)}};d(rx,ry,'#7d776a');d(rx-1,ry-1,'#c9c2b2');d(rx-4,ry-3,'#aaa392');d(rx-5,ry-4,'#d4cdbd');g.globalCompositeOperation='source-atop';for(let y=0,k=0;y<ry*2;y+=8,k++)for(let x=-(k%2)*8;x<rx*2;x+=16){g.fillStyle=hash(x+Math.floor(cx),y+Math.floor(cy),4)<.5?'rgba(120,112,96,.16)':'rgba(255,255,255,.14)';g.fillRect(x,y,15,7)}zemin('anit_tas'+Math.floor(cx)+'_'+Math.floor(cy),c,cx,cy)};
 Object.assign(ANIT_T,{cimYer,koy,kapat,yaz});
 // id, ad, incelenecek nokta, kısa başlık, söz
 const ekle=(id,ad,x,y,r,f)=>ANIT.push({id,ad,x,y,r,f});
 const poi=rx=>{const p=D.poi.find(q=>rx.test(q[2]));return p?[p[0],p[1]]:null};

 // ---------- 250. Yıl Anıtı ve altı duvar
 {const [x,y]=poi(/^250\. Yıl Anıtı$/),cx=Math.floor(x)+.5,cy=Math.floor(y)+.9;temiz(cx,cy,13,10,true);
  // yerdeki petek döşeme
  const Z=cv(300,214),z=Z.getContext('2d');for(let r=0;r<13;r++)for(let k=-9;k<=9;k++){const hx=150+k*22+(r%2?11:0),hy=11+r*16,d=Math.hypot((hx-150)/140,(hy-107)/100);if(d>1)continue;altigen(z,hx,hy,11,10.5,'#5c5a5c');altigen(z,hx,hy,10,9.5,d<.34?'#c9a24c':(r+k)%3?'#a7a29a':'#b6b0a4');altigen(z,hx,hy-1,8,7.5,d<.34?'#dcb95f':(r+k)%3?'#b3aea5':'#c4beb1')}
  zemin('anit_zemin250',Z,cx,cy-1.4);
  const c=AR(96,116,(R,g)=>{
   yatik(g,48,104,46,10,'#2c2a30');yatik(g,48,101,46,10,'#4a474f');yatik(g,48,101,43,8,'#57545d');
   R(14,90,68,8,'#3a3740');yatik(g,48,90,34,7,'#6a6670');yatik(g,48,89,31,6,'#7b7781');
   R(30,82,36,8,'#2c2a30');R(30,82,36,1,'#8d8995');
   // petek kule
   const sat=[2,3,4,3,2,1],h=13;sat.forEach((n,s)=>{for(let k=0;k<n;k++){const hx=48+(k-(n-1)/2)*15,hy=76-s*h,dolu=(s*3+k*5)%4;
     altigen(g,hx,hy,8,9,'#7d551a');altigen(g,hx-.4,hy-.6,7,8,'#e2b040');altigen(g,hx-.6,hy-1,5,6,dolu==0?'#ffd978':dolu==1?'#c98a24':'#3b2a1c');if(dolu==0)R(hx-3,hy-4,2,3,'#fff3c4');if(dolu>1)R(hx-3,hy+2,6,2,'#5d3f1f')}});
   // kaidedeki yazı
   yaz(g,'250. YIL',48,84,1,'#f2cf7a')});
  // küçük arılar
  const g=c.getContext('2d'),ari=(X,Y,s)=>{const R=(a,b,w,h,cl)=>{g.fillStyle=cl;g.fillRect(X+(s>0?a:5-a-w),Y+b,w,h)};R(0,2,6,3,'#f2c230');R(1,2,1,3,'#2a2018');R(3,2,1,3,'#2a2018');R(5,2,1,2,'#2a2018');R(2,0,3,2,'#eaf4fb')};
  [[14,58,1],[74,50,-1],[22,30,1],[68,22,-1],[33,12,1],[84,74,-1],[8,78,1]].forEach(q=>ari(...q));
  koy('anit_250',c,cx,cy+1.2);kapat(cx-2.4,cy-.8,cx+2.4,cy+.4);isik(cx,cy-1);isik(cx,cy-3.4);
  const duvar=i=>AR(46,34,(R,g)=>{R(2,30,42,3,'rgba(20,20,30,.3)');R(2,4,42,27,'#39363f');R(2,1,42,4,'#67636f');R(2,4,42,1,'#24222a');R(5,8,36,19,'#2c2a32');
   for(let r=0;r<3;r++)for(let k=0;k<5;k++){const hx=9+k*7+(r%2?3:0),hy=12+r*6;if(hx>38)continue;altigen(g,hx,hy,3,3,(r*5+k+i*2)%6<i%6+1?'#d9a63a':'#4c4955')}R(5,28,36,1,'#d9a63a')},0x17151b);
  [[-10.5,-.6],[-8.6,-5.2],[-3.4,-7.6],[3.4,-7.6],[-8.6,4],[-3.4,6]].forEach(([dx,dy],i)=>{const X=cx+dx,Y=cy+dy;if([0,1,2].some(k=>BI[Math.floor(X)-1+k+Math.floor(Y)*GW]>=0))return;koy('anit_duvar'+i,duvar(i),X,Y+.4);kapat(X-1.2,Y-.4,X+1.2,Y-.4)});
  // meydan tabelası
  const t=AR(60,46,(R,g)=>{R(27,30,6,14,'#4a474f');R(22,42,16,3,'rgba(20,20,30,.3)');altigen(g,30,17,27,16,'#1f1d24');altigen(g,30,17,25,14,'#2c2a32');yaz(g,'250. YIL',30,11,1,'#f2cf7a');yaz(g,'MEYDANI',30,19,1,'#fff')});
  const T0=freeNear(764,899,0);if(T0){koy('anit_meydan_tab',t,T0.x,T0.y);kapat(T0.x,T0.y-.3,T0.x,T0.y-.3)}
  ekle('anit250','250. Yıl Anıtı',cx,cy+.8,4.2,()=>['250. Yıl Anıtı','Üniversitenin 250. yılı için 12 Ocak 2024\'te açıldı. Gerçek anıtın içinde 500 altın kaplama arı birleşip “İTÜ” yazar.\nMeydandaki altı duvar kurucu fakülteleri, altı kaide de üniversite tarihinin dönüm noktalarını anlatır.'])}

 // ---------- Hafıza Yolu: altı kaide, ışıklı direkler, banklar
 {const yol=y=>[736+(y-730)*.19,740.4+(y-730)*.198];
  const kaide=AR(18,26,(R,g)=>{R(1,20,16,4,'rgba(20,20,30,.3)');R(3,8,12,13,'#6b4a2e');R(3,8,3,13,'#845d3a');R(12,8,3,13,'#523722');R(5,14,8,1,'#5b3e26');altigen(g,9,6,8,6,'#8a6424');altigen(g,9,5.5,7,5,'#e7bd55');R(5,4,8,1,'#8a6424');R(6,6,6,1,'#8a6424');R(8,8,2,2,'#5b3e17')});
  const KISI=[
   ['abdurrahman','Abdurrahman Efendi','Mühendishâne-i Berrî-i Hümâyun\'un kurucu hocalarından. Geometri ve cebir okuttu, okulun başhocalığını yıllarca yaptı.'],
   ['tamani','Hüseyin Rıfkı Tamânî','Kırım\'ın Taman beldesinden. 1801\'de okulun başına geçti. İlk kapsamlı Türkçe mühendislik kitabı onun kaleminden çıktı.'],
   ['ishak','Başhoca İshak Efendi','Dört ciltlik Mecmûa-i Ulûm-i Riyâziyye\'yi yazdı: matematikten fiziğe, astronomiye kadar modern bilimleri Türkçe anlatan ilk büyük eserlerden.'],
   ['vidinli','Vidinli Hüseyin Tevfik Paşa','1832–1901. 1882\'de İstanbul\'da İngilizce bir kitap bastırdı: Linear Algebra. Evet, lineer cebir. Finalde aklına gelsin.'],
   ['taylan','Osman Tevfik Taylan','1944\'te okul İstanbul Teknik Üniversitesi adını aldığında ilk rektörü oldu.'],
   ['inan','Mustafa İnan','1911–1967. Mekanik hocası. Kütüphaneye adı verildi; hayatını öğrencisi Oğuz Atay “Bir Bilim Adamının Romanı”nda yazdı.']];
  KISI.forEach((k,i)=>{const y=748+i*22,[a,b]=yol(y),x=i%2?Math.ceil(b)+1.5:Math.floor(a)-.5;temiz(x,y,1.6,2.4);koy('anit_kaide',kaide,x,y+.9);kapat(x,y+.4,x,y+.4);
   ekle('kaide_'+k[0],k[1],x,y+.6,2.2,()=>['Hafıza Yolu · '+k[1],k[2]+'\n(Gerçek kaidedeki karekod, kişinin hayatını anlatan videoya gider.)'])});
  const dir=(ust,isikli)=>AR(9,30,(R)=>{R(1,27,8,2,'rgba(20,20,30,.3)');R(3,9,4,19,'#2b2a30');R(3,9,1,19,'#4b4954');R(3,1,4,8,ust);R(3,1,1,8,'#fff');if(isikli)R(4,2,2,6,'#fff6cf')});
  PK.anit_isik={img:dir('#e6e8ea'),x:0,y:0,w:9,h:30};PK.anit_isik_y={img:dir('#ffe9a6',1),x:0,y:0,w:9,h:30};
  const direk=(x,y)=>{const j=Math.floor(x)+Math.floor(y)*GW;if(BLK[j]||BI[j]>=0||T[j]==10||T[j]==7)return;const p={x,y,k:'lamp'};Object.defineProperty(p,'n',{get:()=>NIGHT>.5?'anit_isik_y':'anit_isik',enumerable:true});OBJ.push(p);bucket(p);BLK[j]=1};
  for(let y=738;y<=880;y+=12){const [a,b]=yol(y);direk(Math.floor(a)-.5,y+.9);direk(Math.ceil(b)+1.5,y+.9)}
  for(let k=0;k<5;k++){direk(730.5+k*11,943.9-k*.9);}
  const bank=(x,y)=>{const j=Math.floor(x)+Math.floor(y)*GW;for(let k=-1;k<=1;k++)if(BLK[j+k]||BI[j+k]>=0||T[j+k]==10||T[j+k]==7||T[j+k]==9)return;const o={x,y,k:'bench'};OBJ.push(o);bucket(o);BLK[j]=BLK[j-1]=1};ANIT_T.bank=bank;ANIT_T.temiz=temiz;
  for(let i=0;i<6;i++){const y=758+i*22,[a,b]=yol(y),x=i%2?Math.floor(a)-1.5:Math.ceil(b)+2.5;temiz(x,y+.4,2,1.6);bank(x,y+.9)}
  [[742,912],[750,912],[760,934],[770,934]].forEach(q=>bank(q[0]+.5,q[1]+.9))}

 // ---------- Güneş Saati: gölge oyunun saatine göre döner
 {const q=poi(/^Güneş Saati Heykeli$/),p=cimYer(q[0]+4,q[1]+7,3)||{x:q[0],y:q[1]+4},cx=Math.floor(p.x)+.5,cy=Math.floor(p.y)+.5;temiz(cx,cy,4.5,4.5,true);
  const z=cv(92,92),g=z.getContext('2d'),daire=(r,c)=>{g.fillStyle=c;for(let y=-r;y<=r;y++){const w=Math.round(Math.sqrt(r*r-y*y));g.fillRect(46-w,46+y,w*2,1)}};
  daire(45,'#6d675c');daire(44,'#d9d1be');daire(38,'#b9b09a');daire(37,'#e6dfcd');
  // saat çizgileri: İstanbul enleminde yatay güneş saati (tan θ = sin 41° · tan H)
  for(let h=6;h<=18;h++){const H=(h-12)*15*Math.PI/180,a=Math.atan2(Math.sin(H)*Math.sin(41.1*Math.PI/180),Math.cos(H));for(let r=27;r<37;r++){g.fillStyle=h%3?'#9d9480':'#5b5344';g.fillRect(Math.round(46+Math.sin(a)*r)-(h%3?0:1),Math.round(46-Math.cos(a)*r),h%3?1:2,h%3?1:2)}}
  daire(5,'#8f8672');zemin('anit_gunes_z',z,cx,cy);
  const m=AR(22,30,R=>{R(3,26,16,3,'rgba(20,20,30,.3)');R(5,22,12,5,'#8f8672');R(5,22,12,1,'#d9d1be');for(let i=0;i<20;i++)R(10-Math.max(0,1),22-i,Math.max(2,Math.round(8-i*.36)),1,i%6?'#b9863a':'#dcab56');R(9,3,2,20,'#f0cf82')});
  koy('anit_gunes',m,cx,cy+.5);kapat(cx,cy,cx,cy);ANIT_T.gunes={x:cx,y:cy,c:cv(92,92),t:-99};
  ekle('gunes','Güneş Saati',cx,cy+.4,3.4,()=>{const t=CLOCK/60,gs=t-1.07,s=h=>fmtT(Math.round((h+24)%24*60));
   return ['Güneş Saati',t<8||t>17.5?'Güneş battı ya da daha yükselmedi, saat de uyuyor. Gündüz gel.':/yagmur|kar|sis/.test(LF.weather)?'Bulut var, gölge yok. Dünyanın en güzel mazereti: “Hocam, güneş saatim çalışmıyordu.”':'Gölge '+s(gs)+' civarını gösteriyor, telefonun '+s(t)+' diyor.\nBozuk değil: Türkiye\'nin saati, İstanbul\'un güneşinden bir saat kadar ileride.']})}

 const TUNC=['#4a3120','#7d5631','#a9793f','#d9ab62'],YOSUN=['#26443f','#3f6b61','#64968a','#a6cbbd'];
 const kaide=(R,x,y,w,h,ac='#cfc7b6',ko='#a59c89',is='#ece6d8')=>{R(x,y,w,h,ac);R(x,y,w,2,is);R(x+w-3,y+2,3,h-2,ko);R(x-2,y+h-4,w+4,4,ko);R(x-2,y+h-4,w+4,1,is)};
 const heykel=(id,ad,rx,c,yari,r,f,kay)=>{const q=poi(rx);if(!q)return;const p=cimYer(q[0]+(kay?kay[0]:0),q[1]+(kay?kay[1]:0),3)||{x:q[0],y:q[1]},x=Math.floor(p.x)+.5,y=Math.floor(p.y)+.9;temiz(x,y,c.width/32+2,3,true);tas(x,y-.2,46,34);koy('anit_'+id,c,x,y);kapat(x-yari,y-.5,x+yari,y-.5);ekle(id,ad,x,y,r||2.6,f);isik(x,y+.4);return[x,y]};
 // ---------- Balerin
 heykel('balerin','Balerin Heykeli',/^Balerin Heykeli$/,AR(40,64,(R)=>{const [k,o,a,i]=TUNC;R(6,60,28,3,'rgba(20,20,30,.3)');kaide(R,10,46,20,15);
   R(19,30,3,16,o);R(20,30,1,16,a);R(19,44,2,3,k);              // yere basan bacak
   for(let j=0;j<13;j++)R(21+j,30-Math.round(j*.45),2,3,j%4?o:a);R(33,22,3,2,i); // geriye uzanan bacak
   R(13,25,14,3,a);R(11,27,17,2,i);R(14,29,11,2,o);              // tütü
   R(17,16,6,10,o);R(18,16,2,9,a);R(18,12,4,4,o);                // gövde, boyun
   R(16,6,6,7,a);R(17,7,3,4,i);R(18,3,4,4,k);                    // baş, topuz
   for(let j=0;j<12;j++){R(16-Math.round(j*.55),17-j,2,2,j%3?a:i);R(23+Math.round(j*.45),16-j,2,2,j%3?o:a)}R(9,4,2,2,i);R(27,3,2,2,a)}),.6,2.6,()=>['Balerin Heykeli','Tek ayağının ucunda, yıllardır kıpırdamadan duruyor. Vize haftasında sen de böyle duruyorsun ama ona alkış geliyor.']);
 // ---------- Hezarfen
 heykel('hezarfen','Hezarfen Ahmet Çelebi Heykeli',/^Hezarfen/,AR(84,78,(R)=>{const [k,o,a,i]=YOSUN;R(26,74,34,3,'rgba(20,20,30,.3)');kaide(R,31,48,22,27,'#b9b2a4','#8f8878','#ddd7ca');R(34,60,16,8,'#8a6424');R(35,61,14,6,'#d9ab62');
   for(const s of[-1,1]){const X=x=>s>0?42+x:42-x;                 // kanatlar
    for(let j=0;j<34;j++){const y=20-Math.round(Math.sin(j/34*2.4)*13),u=17-Math.round(j*.32),x=X(6+j)-(s>0?0:1);R(x,y,1,u,j%5==4?k:j%5==0?i:a);R(x,y,1,2,i)}
    for(let j=0;j<5;j++)R(X(7+j*3)-1,36-Math.round(j*1.5),2,2,o)}
   R(38,20,9,17,o);R(39,20,3,16,a);R(37,34,11,9,k);R(38,34,4,8,o);R(38,42,3,6,o);R(44,42,3,6,k); // gövde, kaftan, bacak
   R(39,12,7,8,a);R(40,13,3,5,i);R(38,8,9,5,i);R(39,6,7,3,a);R(40,17,5,3,o);                    // baş, kavuk, sakal
   R(33,22,6,3,o);R(46,22,6,3,o)}),.7,3,()=>['Hezarfen Ahmet Çelebi','Evliya Çelebi\'nin anlattığına göre 17. yüzyılda taktığı kanatlarla Galata Kulesi\'nden Üsküdar\'a uçtu.\nUçak-Uzay\'dan biri mutlaka “Taşıma katsayısı yetmez” der. Sen bir şey deme, tadını çıkar.']);
 // ---------- Sonsuz Döngü
 heykel('dongu','Sonsuz Döngü Heykeli',/^Sonsuz Döngü/,AR(60,46,(R)=>{R(8,42,44,3,'rgba(20,20,30,.3)');kaide(R,16,34,28,9,'#8e939b','#686d76','#c5cad1');R(28,28,4,7,'#686d76');
   const P=[];for(let t=0;t<6.283;t+=.02){const d=1+Math.sin(t)*Math.sin(t);P.push([30+26*Math.cos(t)/d,16+34*Math.sin(t)*Math.cos(t)/d,t])}
   const ciz=(q,al)=>q.forEach(([x,y,t])=>{const n=Math.sin(t*2+.6);R(x-3,y-3,6,6,al?'#4f5863':n>.55?'#eef3f7':n>0?'#b7c1cb':'#8490a0')});ciz(P,1);ciz(P.map(([x,y,t])=>[x-.7,y-1.2,t]))
   ;P.filter(([,,t])=>t>1.1&&t<2.1).forEach(([x,y])=>R(x-2.5,y-3.4,4,4,'#e3eaf0'))}),1.1,2.8,()=>['Sonsuz Döngü Heykeli','while (true) { otur(); seyret(); }\nBilgisayarcılar buradan geçerken bir çıkış koşulu arar. Yok.']);
 // ---------- İnek
 heykel('inek','İnek Heykeli',/^İnek Heykeli$/,AR(54,42,(R)=>{const b='#f4f1e8',g='#c9c5b8',l='#1d3c78',y='#f2c230';R(6,38,42,3,'rgba(20,20,30,.3)');R(7,34,40,5,'#8f8878');R(7,34,40,1,'#d9d3c4');
   R(12,14,28,13,b);R(12,24,28,4,g);R(13,12,24,3,b);                       // gövde
   for(const x of[13,18,32,37]){R(x,26,4,9,x%2?b:g);R(x,33,4,2,'#3a3036')}  // bacaklar
   R(16,14,8,7,l);R(18,12,5,3,l);R(28,18,7,7,y);R(30,16,4,3,y);R(22,22,5,4,l);
   R(38,8,11,11,b);R(38,17,11,3,g);R(46,14,5,6,'#e8a9a0');R(48,16,1,1,'#7a3f3a');R(43,11,2,2,'#1d1a24'); // baş
   R(36,8,4,3,l);R(39,4,2,4,'#d8c48a');R(46,4,2,4,'#d8c48a');R(48,8,4,3,b);
   R(10,14,2,11,g);R(9,24,3,4,l);R(24,27,6,3,'#e8a9a0')}),1.1,2.8,()=>{const f=LF.event&&LF.event.id=='final';if(f&&!LF.today.inek){LF.today.inek=1;LF.study=(LF.study||0)+1;LF.xp+=10;sfx('quest');return['İnek Heykeli','Final haftasındasın, burnuna dokundun. Çalışma azmi geldi: +10 puan.']}return['İnek Heykeli','Çok çalışana “inek” denen bir ülkede, teknik üniversiteye yakışan heykel.\nFinal haftasında burnuna dokunmaya gel, belki işe yarar.']});
 // ---------- 250. Yıl Heykeli
 heykel('yil250','250. Yıl Heykeli',/^250\. Yıl Heykeli$/,AR(72,44,(R)=>{R(4,40,64,3,'rgba(20,20,30,.3)');kaide(R,6,32,60,9,'#4a474f','#2c2a30','#7b7781');
   const D3={2:['111','001','111','100','111'],5:['111','100','111','001','111'],0:['111','101','101','101','111']};[2,5,0].forEach((n,i)=>D3[n].forEach((s,j)=>[...s].forEach((q,k)=>{if(q=='1'){R(10+i*18+k*5+2,3+j*6+1,5,6,'#7d551a')}})));
   [2,5,0].forEach((n,i)=>D3[n].forEach((s,j)=>[...s].forEach((q,k)=>{if(q=='1'){R(10+i*18+k*5,2+j*6,5,6,'#d9a63a');R(10+i*18+k*5,2+j*6,5,1,'#f6dc92');R(10+i*18+k*5,2+j*6,1,6,'#f6dc92')}})))}),1.6,2.8,()=>['250. Yıl Heykeli','1773\'te Kasımpaşa\'da başlayan okul, 2023\'te 250 yaşına bastı. Rektörlüğün yanında, fotoğraf çektirmelik bir köşe.'],[2,0]);
 // ---------- Atatürk Anıtı
 {const e=heykel('ataturk','Atatürk Anıtı',/^Atatürk Anıtı$/,AR(56,94,(R)=>{const [k,o,a,i]=TUNC;R(2,89,52,3,'rgba(20,20,30,.3)');kaide(R,6,76,44,13,'#e4ded0','#b9b2a0','#f7f3ea');kaide(R,14,48,28,30,'#dcd5c5','#aaa28f','#f3eee2');R(18,56,20,12,'#c9c1ae');R(20,60,16,1,'#8a6424');R(22,63,12,1,'#8a6424');
   R(22,45,5,3,k);R(29,45,5,3,k);R(23,31,4,15,o);R(29,31,4,15,o);R(23,31,1,15,a);R(29,31,1,15,a);R(27,31,2,12,k); // ayakkabı, bacaklar
   R(20,15,16,3,a);R(19,17,18,15,o);R(19,17,3,15,a);R(34,18,3,14,k);R(21,32,14,3,o);R(27,24,1,11,k);               // omuz, redingot
   R(26,15,4,8,'#efe2c4');R(27,16,2,7,k);R(25,15,1,6,a);R(30,15,1,6,k);                                            // gömlek, kravat, yaka
   R(17,18,3,13,o);R(17,18,1,13,a);R(17,31,3,3,i);R(36,18,3,9,k);R(31,26,7,3,o);R(29,26,3,3,i);                     // kollar
   R(25,12,6,4,o);R(24,3,8,10,a);R(24,4,3,7,i);R(31,5,1,6,o);R(24,2,8,2,k);R(23,3,2,3,k);R(30,3,3,3,k);R(26,7,1,1,k);R(29,7,1,1,k);R(27,10,3,1,o)}),1.7,3.4,()=>['Atatürk Anıtı','“Hayatta en hakiki mürşit ilimdir.”']);
  if(e){[-4.5,4.5].forEach(dx=>{const x=e[0]+dx,y=e[1]+.2,j=Math.floor(x)+Math.floor(y)*GW;const f={x,y,k:'flag'};OBJ.push(f);bucket(f);BLK[j]=1});[-2.6,2.6].forEach(dx=>{const f={x:e[0]+dx,y:e[1]+1.6,k:'anit'};Object.defineProperty(f,'n',{get:()=>sn('cicek_tarhi'),enumerable:true});OBJ.push(f);bucket(f);kapat(f.x-.5,f.y-.5,f.x+.5,f.y-.5)})}}

 // ---------- Gölet: ahşap iskeleler, sazlık, nilüfer, banklar, spor aletleri
 {const tahta=(X,Y,m)=>{const c=cv(16,16),g=c.getContext('2d'),R=(x,y,w,h,cl)=>{g.fillStyle=cl;g.fillRect(x,y,w,h)};for(let j=0;j<4;j++){const v=hash(X,Y*4+j,5);R(0,j*4,16,4,v<.33?'#a5733f':v<.66?'#b07d47':'#9a6a39');R(0,j*4+3,16,1,'#6f4925');R(0,j*4,16,1,'#c59458');const k=Math.floor(hash(X>>1,Y*4+j,6)*16);R(k,j*4,1,3,'#7d532b');R((k+3)%16,j*4+1,1,1,'#5b3a1e')}
    if(m&1)R(0,0,1,16,'#5b3a1e');if(m&2)R(15,0,1,16,'#5b3a1e');if(m&4)R(0,0,16,1,'#5b3a1e');if(m&8){R(0,12,16,4,'#4a2f18');R(0,12,16,1,'#6f4925');if(X%2)R(6,12,4,4,'#38220f')}return c};
  const iskele=(D.lines||[]).filter(l=>l.t=='bridge'),su=i=>T[i]==9,is=new Set();
  iskele.forEach(l=>{let x0=1e9,y0=1e9,x1=0,y1=0;for(let k=0;k<l.p.length;k+=2){x0=Math.min(x0,l.p[k]);x1=Math.max(x1,l.p[k]);y0=Math.min(y0,l.p[k+1]);y1=Math.max(y1,l.p[k+1])}
   for(let y=Math.floor(y0-l.w);y<=y1+l.w;y++)for(let x=Math.floor(x0-l.w);x<=x1+l.w;x++){const X=x+.5,Y=y+.5;let d=1e9;for(let k=2;k<l.p.length;k+=2){const ax=l.p[k-2],ay=l.p[k-1],bx=l.p[k]-ax,by=l.p[k+1]-ay,t=Math.max(0,Math.min(1,((X-ax)*bx+(Y-ay)*by)/(bx*bx+by*by||1)));d=Math.min(d,Math.hypot(ax+bx*t-X,ay+by*t-Y))}if(d<=l.w/2&&T[x+y*GW]==11)is.add(x+y*GW)}});
  const kiyi=new Set();is.forEach(i=>{const m=(su(i-1)?1:0)|(su(i+1)?2:0)|(su(i-GW)?4:0)|(su(i+GW)?8:0),X=i%GW,Y=i/GW|0;zemin('iskele_'+i,tahta(X,Y,m),X+.5,Y+.5);for(const d of[-1,1,-GW,GW,-GW-1,-GW+1,GW-1,GW+1])if(su(i+d))kiyi.add(i+d)});
  // iskelenin yanındaki su, kıyı kumu değil su görünsün
  kiyi.forEach(i=>{if(![-1,1,-GW,GW,-GW-1,-GW+1,GW-1,GW+1].some(d=>T[i+d]!=9&&!is.has(i+d)))WATER.push(i)});
  const direk=AR(6,15,R=>{R(1,1,4,13,'#7d532b');R(1,1,1,13,'#b07d47');R(1,1,4,2,'#d8c9a6')});PK.iskele_direk={img:direk,x:0,y:0,w:6,h:15};
  is.forEach(i=>{const X=i%GW,Y=i/GW|0,n=(su(i-1)?1:0)+(su(i+1)?1:0)+(su(i-GW)?1:0)+(su(i+GW)?1:0);if(n>=2||n==1&&(X+Y)%4==0){const o={x:X+(su(i-1)?.15:su(i+1)?.85:.5),y:Y+(su(i-GW)?.3:.95),k:'anit',n:'iskele_direk'};OBJ.push(o);bucket(o)}});
  ANIT_T.iskele=is;ANIT_T.temiz(1311,888,9,5,true);
  // kıyı bitkileri
  const gx0=1290,gx1=1555,gy0=845,gy1=1090;for(let y=gy0;y<gy1;y++)for(let x=gx0;x<gx1;x++){const i=x+y*GW;if(T[i]!=9)continue;let k=0,yakin=false;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const t=T[i+dx+dy*GW];if(t!=9)k++}
    for(let d=-3;d<=3&&!yakin;d++)for(let e=-3;e<=3;e++)if(is.has(i+d+e*GW)){yakin=true;break}if(yakin)continue;
    const kume=hash(x>>4,y>>4,331);if(k&&kume<.55&&hash(x,y,332)<.34){const o={x:x+.5,y:y+.95,k:'anit',n:'sazlik'};OBJ.push(o);bucket(o)}
    else if(!k&&kume<.4&&hash(x,y,333)<.05){let u=false;for(let d=2;d<=5&&!u;d++)for(const e of[-d,d,-d*GW,d*GW])if(T[i+e]!=9){u=true;break}if(u){const o={x:x+.5,y:y+.8,k:'anit'};Object.defineProperty(o,'n',{get:()=>SEAS=='kis'?'anit_bos':'nilufer',enumerable:true});OBJ.push(o);bucket(o)}}}
  // yürüyüş yolu boyunca banklar, çöp kovaları ve tabela
  [[1296,872],[1322,925],[1346,958],[1373,1008],[1389,892],[1404,911],[1446,936],[1449,956],[1350,871],[1467,987],[1506,1017],[1380,1052]].forEach(([x,y])=>{let en=null,ed=1e9;for(let dy=-7;dy<=7;dy++)for(let dx=-7;dx<=7;dx++){const X=x+dx,Y=y+dy,i=X+Y*GW;let ok=true;for(let k=-1;k<=1;k++)if(T[i+k]==9||T[i+k]==11||T[i+k]==10||BI[i+k]>=0||!T[i+k])ok=false;if(!ok)continue;let yk=false;for(let k=-1;k<=1;k++)if(T[i+k+GW]==11||T[i+k-GW]==11||T[i+k+2*GW]==11)yk=true;if(!yk)continue;const d=dx*dx+dy*dy;if(d<ed){ed=d;en=[X+.5,Y+.9]}}
   if(en){ANIT_T.temiz(en[0],en[1],2,1.6);ANIT_T.bank(en[0],en[1])}});
  const alet=[AR(30,38,R=>{R(3,34,24,3,'rgba(20,20,30,.3)');R(5,4,3,31,'#2f6fc0');R(5,4,1,31,'#6fb3e8');R(22,4,3,31,'#2f6fc0');R(5,4,20,3,'#f2c230');R(10,7,2,12,'#8b8f98');R(18,7,2,12,'#8b8f98');R(9,18,4,3,'#1d1a24');R(17,18,4,3,'#1d1a24')}),
   AR(34,34,R=>{R(3,30,28,3,'rgba(20,20,30,.3)');R(6,14,3,17,'#2f6fc0');R(25,10,3,21,'#2f6fc0');R(6,14,14,3,'#f2c230');R(18,17,3,11,'#f2c230');R(23,10,8,3,'#1d1a24');R(4,11,8,3,'#1d1a24');R(9,27,16,3,'#8b8f98')})];
  const A0=cimYer(1285,846,3);if(A0){A0.x-=2;temiz(A0.x+2,A0.y,6,3.4,true);alet.forEach((c,i)=>{const x=A0.x+i*4,y=A0.y;koy('anit_alet'+i,c,x,y);kapat(x-.4,y-.4,x+.4,y-.4)});ekle('alet','Spor aletleri',A0.x+1,A0.y+.4,6.2,null)}
  const tab=AR(58,40,(R,g)=>{R(9,18,3,20,'#6b4a2e');R(46,18,3,20,'#6b4a2e');R(8,37,42,2,'rgba(20,20,30,.3)');R(2,2,54,20,'#6b4a2e');R(4,4,50,16,'#b07d47');R(4,4,50,1,'#d9ab62');yaz(g,'GÖLET',29,8,2,'#fff6df')});
  const B0=cimYer(1301.5,899,2);if(B0){temiz(B0.x,B0.y,3.4,3,true);koy('anit_golet_tab',tab,B0.x,B0.y);kapat(B0.x-1.4,B0.y-.4,B0.x-1,B0.y-.4);kapat(B0.x+1,B0.y-.4,B0.x+1.4,B0.y-.4);
   ekle('golet','Gölet',B0.x,B0.y+.3,3.8,()=>['Gölet','Kampüsün ortasında, ormanın içinde bir göl. Çevresinde yürüyüş yolu, spor aletleri ve sayısız ördek var.\nEkmek ördekleri hasta eder. Yem istersen iskeledeki kutuda var.'])}
  const kutu=AR(20,28,R=>{R(2,24,16,3,'rgba(20,20,30,.3)');R(8,14,4,12,'#6b4a2e');R(2,3,16,13,'#35a06a');R(2,3,16,2,'#8fd9a8');R(5,7,10,6,'#fff6df');R(7,9,5,2,'#e8842a');R(12,8,2,1,'#e8842a')});
  const K0={x:1306.5,y:888.9};koy('anit_yem',kutu,K0.x,K0.y);kapat(K0.x,K0.y-.4,K0.x,K0.y-.4);ANIT_T.yem=K0}
 // ---------- Gölet Seyir Noktası
 {const q=poi(/^Gölet Seyir/);if(q){const cx=Math.floor(q[0])-6.5,cy=Math.floor(q[1])+4.5;temiz(cx,cy,7,5,true);const c=cv(160,80),g=c.getContext('2d');for(let y=0;y<80;y+=5){for(let x=0;x<160;x+=32){const v=hash(x,y,9);g.fillStyle=v<.4?'#a5733f':v<.75?'#b07d47':'#9a6a39';g.fillRect(x-(y%10?16:0),y,32,5)}g.fillStyle='#6f4925';g.fillRect(0,y+4,160,1)}g.fillStyle='#5b3a1e';g.fillRect(0,0,160,1);g.fillRect(0,0,1,80);g.fillRect(159,0,1,80);g.fillStyle='#4a2f18';g.fillRect(0,76,160,4);zemin('anit_seyir_z',c,cx,cy);
   const kor=AR(162,20,R=>{for(let x=1;x<=157;x+=26)R(x,2,4,17,'#7d532b');R(0,2,162,3,'#b07d47');R(0,2,162,1,'#d9ab62');R(0,10,162,2,'#9a6a39')});koy('anit_seyir_k',kor,cx,cy+2.6);kapat(cx-5,cy+2.1,cx+4.9,cy+2.1);
   const dur=AR(24,36,R=>{R(5,32,14,3,'rgba(20,20,30,.3)');R(10,16,4,17,'#4a5260');R(10,16,1,17,'#8b8f98');R(4,6,16,9,'#5b6672');R(4,6,16,2,'#9aa6b3');R(1,8,4,6,'#2b2f38');R(19,7,4,3,'#2b2f38');R(19,11,4,3,'#2b2f38')});koy('anit_durbun',dur,cx-2,cy+1.7);kapat(cx-2,cy+1.2,cx-2,cy+1.2);ANIT_T.bank(cx+2.5,cy-.4);
   ekle('seyir','Gölet Seyir Noktası',cx-2,cy+1.5,2.6,null)}}
 // ---------- Hatıra Ormanı: oyuncunun kendi fidanı
 {const q=poi(/^Hatıra Ormanı/);if(q){const p=cimYer(q[0]-8,q[1]+2,6,12)||{x:q[0],y:q[1]+6},x=Math.floor(p.x)+.5,y=Math.floor(p.y)+.9;temiz(x,y-3,8,5);
   const c=AR(72,42,(R,g)=>{R(5,38,62,3,'rgba(20,20,30,.3)');R(8,6,4,33,'#6b4a2e');R(60,6,4,33,'#6b4a2e');R(2,4,68,4,'#845d3a');R(4,10,64,18,'#6b4a2e');R(6,12,60,14,'#b07d47');yaz(g,'HATIRA',36,13,1,'#fff6df');yaz(g,'ORMANI',36,20,1,'#fff6df')});
   koy('anit_orman',c,x,y);kapat(x-1.9,y-.4,x-1.6,y-.4);kapat(x+1.5,y-.4,x+1.8,y-.4);ANIT_T.orman=[[x-5,y-3.4],[x-2,y-4.2],[x+1,y-3.4]];ekle('orman','Hatıra Ormanı',x,y+.2,2.8,null)}}
})();
// ---------- güneş saatinin gölgesi: zemin üstüne, karakterlerin altına
function anitCiz(x0,x1,y0,y1){const s=ANIT_T.gunes;if(!s||s.x<x0-4||s.x>x1+4||s.y<y0-4||s.y>y1+4||P.inside>=0)return;const t=CLOCK/60;if(t<8||t>17.5||/yagmur|kar|sis/.test(LF.weather||''))return;
 if(Math.abs(CLOCK-s.t)>4){s.t=CLOCK;const g=s.c.getContext('2d');g.clearRect(0,0,92,92);const H=(t-13.07)*15*Math.PI/180,a=Math.atan2(Math.sin(H)*Math.sin(41.1*Math.PI/180),Math.cos(H)),L=Math.min(36,20+Math.abs(t-13.07)*4);g.fillStyle='rgba(30,28,50,.55)';for(let r=0;r<L;r+=.5){const w=Math.max(1,Math.round(5-r/L*4));g.fillRect(Math.round(46+Math.sin(a)*r-w/2),Math.round(46-Math.cos(a)*r-w/2),w,w)}}
 const k=TS*Z,X=Math.round(cam.x*k-VW/2),Y=Math.round(cam.y*k-VH/2);ctx.drawImage(s.c,Math.round(s.x*k-X-46*Z),Math.round(s.y*k-Y-46*Z),92*Z,92*Z)}
