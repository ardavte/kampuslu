// ===== Ayazağa'nın mekânları: adlar ve yerler OSM'den (z19) ve İTÜ Tanıtım'ın yeme içme listesinden; menüler oyun için yazıldı =====
const MEKAN=(()=>{
 const kahve=[['Filtre kahve',60,10],['Latte',75,10],['Americano',65,9],['Çay',15,4],['Kruvasan',60,13],['Cheesecake',85,14],['Sandviç',90,20]],
  kafe=[['Çay',12,4],['Türk kahvesi',35,6],['Poğaça',25,10],['Kaşarlı tost',55,18],['Karışık tost',70,22],['Ayran',15,6],['Limonata',40,6]],
  lokanta=[['Mercimek çorbası',35,12],['Tavuk sote',85,26],['Köfte pilav',110,32],['Makarna',75,22],['Mevsim salata',50,10],['Ayran',15,6]],
  market=[['Su',10,2],['Ayran',15,6],['Çikolata',25,7],['Bisküvi',20,6],['Cips',35,6],['Hazır sandviç',50,20],['Meyve',20,8]],
  borek=[['Çay',10,4],['Kıymalı börek',65,22],['Peynirli börek',60,20],['Su böreği',75,24],['Poğaça',25,10],['Ayran',15,6],['Türk kahvesi',35,6]];
 // anahtar, binanın adı, tür, tabela rengi, şerit rengi, saatler, menü
 return [
 ['c21','Meşhur Sarıyer Börekçisi','borek','#7a4a1e','#f2d9a0',[8,20],borek],
 ['espressolab','Espressolab','kahve','#23262b','#e8e2d6',[8,21],kahve],
 ['moc','MOC Coffee Roastery','kahve','#4a3226','#e9c98f',[8,21],kahve],
 ['kahve1773','1773 İTÜ Kahve','kahve','#12386b','#f2cf7a',[8,20],kahve],
 ['cafe1773','1773 Cafe','kafe','#12386b','#f2cf7a',[8,20],kafe],
 ['cajun','Cajun Corner','lokanta','#a3331f','#f7dfa6',[10,20],[['Tavuk burger',95,28],['Acılı tavuk',105,28],['Tavuk wrap',90,24],['Patates',45,16],['Mısır',35,9],['Limonata',40,6]]],
 ['sofra','Sofra Börek','borek','#8a5a2a','#f7ead0',[8,19],borek],
 ['fanfan','Fanfan','lokanta','#b5472c','#f7dfa6',[9,21],lokanta],
 ['coffy','Coffy','kahve','#2f6b4a','#f2f0e6',[8,21],kahve],
 ['pilav','Unkapanı Pilavcısı','lokanta','#7a2a2a','#f7dfa6',[10,21],[['Tereyağlı pilav',45,18],['Nohutlu pilav',60,22],['Tavuklu pilav',75,26],['Turşu',20,4],['Ayran',15,6],['Şalgam',20,5]]],
 ['selfis','Selfiş','lokanta','#2b5a8e','#ffffff',[9,21],lokanta],
 ['bestra','Bestra Kitchen','lokanta','#35523f','#f2e2b8',[9,21],lokanta],
 ['tost','Tost Akademisi','kafe','#8a3b1e','#f7dfa6',[8,19],[['Kaşarlı tost',55,18],['Karışık tost',70,22],['Sucuklu tost',75,24],['Çift kaşarlı tost',80,26],['Ayran',15,6],['Çay',12,4]]],
 ['cabra','Cabra Loca','kafe','#5a4a8a','#f2e6cf',[8,19],kafe],
 ['mg','MG Coffee','kahve','#31404c','#f2cf7a',[8,19],kahve],
 ['luqs','LUQS Cafeteria','kafe','#2a6a78','#f2f0e6',[8,18],kafe],
 ['kucukev','Küçük Ev','lokanta','#7a4a2a','#f7ead0',[8.5,18],lokanta],
 ['kuzey','Kuzey Cafeteria','kafe','#2b4f7a','#ffffff',[8,18],kafe],
 ['osm','Öğrenci Sosyal Merkezi','kafe','#4a5a2a','#f7ead0',[8,19],kafe],
 ['caldo','Caffe Caldo','kahve','#6b2b2b','#f7ead0',[7,22],kahve],
 ['starbucks','Starbucks','kahve','#234a3a','#ffffff',[8,21],kahve],
 ['migros','Migros','market','#d8761e','#ffffff',[8,22],market],
 ['sok','Şok','market','#c8a21a','#2b2b2b',[9,21.5],market]
 ].map(q=>[...q,bName(new RegExp('^'+q[1]+'$'))]).filter(q=>q[7]>=0)})();
(function(){
 const ZEMIN={kahve:['parke_ceviz','ahsap_acik'],kafe:['kantin_karo','kantin'],lokanta:['parke_mese','ahsap_acik'],market:['seramik_beyaz','beton'],borek:['parke_koyu','ahsap']},KAPI=[];
 const enBuyuk=(r,rooms)=>r===rooms.slice().sort((p,q)=>q.c.length-p.c.length)[0];
 const otur=(o,r,x,y,k)=>{if(o.rn()<.5)o.np.push({x:o.a.x0+x+.5,y:o.a.y0+y+1.85,d:3,sit:1,z:k})};
 // çapraz duran binalarda arka duvar basamaklıdır: tezgâh, sığdığı en arka sıraya konur
 const koy=(o,r,ad,tx,opt,ty=r.y0)=>{for(let y=ty;y<=r.y0+9;y++)for(let d=0;d<=12;d++)for(const k of d?[tx+d,tx-d]:[tx])if(o.put(r,ad,k,y,opt))return[k,y];return null};
 const tezgah=(r,o,k,ad,yan)=>{const q=koy(o,r,ad,o.cx-1,{act:{k:'menu',m:k}})||[o.cx-1,r.y0];o.wput('x_t_'+k,q[0]-1,q[1],24);yan.forEach(([e,dx])=>koy(o,r,e,q[0]+dx,undefined,q[1]));return q[1]};
 const DOSE={
  kahve(r,o,k){const y0=tezgah(r,o,k,'x_espresso',[['kasa',3],['buzdolabi_camli',-3],['saksi_ficus',5]]);
   for(let y=y0+3,s=0;y+1<=r.y1;y+=3,s++)for(let x=r.x0+1;x+1<=r.x1-1;x+=3){if(s%2&&x<r.x0+3?o.put(r,'kanepe_ikili_gri',x,y):o.put(r,'kantin_masa_yuvarlak',x,y)){if(!(s%2&&x<r.x0+3))o.put(r,'sandalye_ahsap_arka',x,y+1,{nb:1});otur(o,r,x,y,k)}}},
  kafe(r,o,k){const y0=tezgah(r,o,k,'kantin_tezgah_kisa',[['x_semaver',-2],['buzdolabi_camli',4]]);
   for(let y=y0+3;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+1<=r.x1-1;x+=4){if(o.put(r,'kantin_masa_kare',x,y)){o.put(r,'tabure_kirmizi',x,y+1,{nb:1});o.put(r,'tabure_kirmizi',x+1,y+1,{nb:1});otur(o,r,x,y,k)}}},
  lokanta(r,o,k){const y0=tezgah(r,o,k,'kantin_tezgah_kisa',[['kasa',3],['buzdolabi_camli',-3],['saksi_palmiye',5]]);
   for(let y=y0+3;y+1<=r.y1;y+=3)for(let x=r.x0+1;x+3<=r.x1;x+=5){if(o.put(r,'x_uzunmasa',x,y)){for(let j=0;j<4;j++){o.put(r,'sandalye_ahsap_on',x+j,y-1,{nb:1});o.put(r,'sandalye_ahsap_arka',x+j,y+1,{nb:1})}otur(o,r,x+1,y,k)}}},
  market(r,o,k){const q=koy(o,r,'kasa',o.cx+2,{act:{k:'menu',m:k}},Math.min(r.y1-1,r.y0+8))||koy(o,r,'kasa',o.cx,{act:{k:'menu',m:k}});o.wput('x_t_'+k,o.cx-2,r.y0,24);
   for(let x=r.x0;x+1<=r.x1;x+=2)for(let y=r.y0;y<=r.y0+4;y++)if(o.put(r,'buzdolabi_camli',x,y))break;koy(o,r,'x_meyve',r.x1-3,undefined,r.y0+3);
   for(let y=r.y0+4;y<=r.y1-2;y+=3)for(let x=r.x0+1;x+1<=r.x1-1;x+=3)if(!q||Math.abs(x-q[0])>3||Math.abs(y-q[1])>2)o.put(r,'x_raf',x,y);if(q)o.np.push({x:o.a.x0+q[0]+.5,y:o.a.y0+q[1]+1.9,d:3,z:k})}};
 DOSE.borek=DOSE.kafe;
 MEKAN.forEach(([k,nm,tur,bg,fg,H,it,b])=>{
  xs('x_t_'+k,48,14,3,0,(g,R)=>{R(0,0,48,14,'#2a2018');R(1,1,46,12,bg);R(5,9,38,1,fg);R(5,4,38,1,fg)});
  FM[k]={t:nm,open:H,it:it.map(q=>q.slice())};RNAME[k]='Salon';RSTY[k]=ZEMIN[tur];if(BS[b])BS[b].kit='cam';
  VENP[b]={type:(r,rooms)=>enBuyuk(r,rooms)?k:r.c.length>=12?'mutfak':'depo',furn:(r,o)=>{if(r.t!=k)return false;DOSE[tur](r,o,k);return true}};
  setV(b,{nm,H,food:1,menu:k})});
 if(ROUTE95B>=0){
  VENP[ROUTE95B]={type:(r,rooms)=>enBuyuk(r,rooms)?'route95':'depo',furn:(r,o)=>{if(r.t!='route95')return false;DOSE.lokanta(r,o,'route95');return true}};
  Object.assign(RSTY,{route95:['parke_koyu','beton']});Object.assign(RNAME,{route95:'Salon'});setV(ROUTE95B,{nm:'Big Slice Pizza',H:FM.route95.open,food:1,menu:'route95'})}
 // binaların içi işine göre: idare ofis, enstitü ve araştırma merkezi laboratuvar, konukevi oda
 const TUR=[[/Konukevi$/,'dorm'],[/Daire Başkanlığı|Rektörlük|Güvenlik|Genç Ofis|Kariyer|Kosgeb|KOSGEB/,'office'],[/Araştırma Merkezi|Enstitüsü|MEM-TEK|OTAM|UHUZAM|Veri Merkezi|Hesaplama Merkezi|Teknolojileri Merkezi|Prototip|Genetik Bölümü|Afet Yönetimi/,'lab']];
 D.bld.forEach((b,i)=>{const q=TUR.find(q=>q[0].test(b.nm||''));if(q&&BS[i])BS[i].it=q[1]});
 Object.assign(RNAME,{atolye:'Atölye',kulupoda:'Kulüp odası',guvenlik:'Güvenlik'});Object.assign(RSTY,{atolye:['epoksi_gri','beton'],kulupoda:['parke_mese','ahsap'],guvenlik:['granit_gri','ofis']});
 const KUR={atolye(r,o){const L=['3d_yazici_k0','osiloskop_masasi','torna_tezgahi','lab_masasi','maket_masasi'];let k=o.a.x0%5;o.put(r,'dolap_sirasi_3',r.x0,r.y0);o.put(r,'tahta_standi',r.x1-1,r.y0);
   for(let y=r.y0+2;y<=r.y1;y+=3)for(let x=r.x0;x<=r.x1-1;x+=3)o.put(r,L[k++%5],x,y);o.np.push({x:o.a.x0+r.x1-.5,y:o.a.y0+r.y1-.1,d:3})},
  kulupoda(r,o){o.put(r,'kitaplik_alcak',r.x0,r.y0);o.put(r,'tahta_standi',r.x1-1,r.y0);o.wput('afis_kulup',r.x0+3,r.y0,22);if(o.put(r,'kanepe_ikili_gri',r.x0,r.y0+2))o.np.push({x:o.a.x0+r.x0+1,y:o.a.y0+r.y0+2.9,d:0,sit:1});o.put(r,'kantin_masa_yuvarlak',r.x1-1,r.y0+3)},
  guvenlik(r,o){o.put(r,'bilgisayar_masasi_tek',r.x0,r.y0);o.put(r,'dosya_dolabi_2',r.x1,r.y0)}};
 D.bld.forEach((b,i)=>{const nm=b.nm||'';let t=/ Takımı$|Atölyesi$|^Bisikletevi$/.test(nm)?'atolye':/Kulübü Odası$/.test(nm)?'kulupoda':/^Güvenlik/.test(nm)?'guvenlik':/Tuvalet$/.test(nm)?'wc':/^İTÜ Kariyer|^İTÜ Genç|Güvenlik Binası/.test(nm)?'ofis':/^Kovan/.test(nm)?'calisma':/^Barça/.test(nm)?'soyunma':!nm&&BA[i].n<170?'depo':null;
  if(t&&!VENP[i])VENP[i]={type:r=>r.c.length>=8||t=='guvenlik'?t:'depo',furn:(r,o)=>{if(!KUR[r.t])return false;KUR[r.t](r,o);return true}}});
 const AD={};MEKAN.forEach(q=>AD[q[1]]=q[0]);AD['Big Slice Pizza']='route95';
 const kind=foodKind,act=computeAct;
 foodKind=nm=>AD[nm]||kind(nm);
 computeAct=function(){const a=act();if(RIDE||P.inside<0||a&&!/Menü|menü/.test(a.t||''))return a;const k=AD[D.bld[P.inside].nm];return k?{t:'🍽️ '+FM[k].t+' · Menü',f:()=>foodMenu(k)}:a};
})();

