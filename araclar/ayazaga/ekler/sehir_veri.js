// ===== Şehir kampüsleri: Taşkışla, Maçka, Gümüşsuyu · G68 (Claude) =====
// © OpenStreetMap katkıda bulunanlar · ODbL 1.0. Üç kampüs Ayazağa ızgarasının altına, yeni satırlara eklenir (sehir.json).
// Eski hücre ve bina numaraları değişmez; şehir binaları listenin sonundadır.
const SEHIR=/*SEHIR*/;
var Y40=(function(){
 const H0=D.H,first=D.bld.length,B={};
 if(H0!==SEHIR.H0)throw new Error('sehir.json bu haritaya göre değil: '+H0);
 const AD={'Taşkışla':'tas','İTÜ Bilim Merkezi':'bil','Taşkışla Atölyeleri':'ate','Taşkışla Kahvecisi':'kah','Kulüp Odaları':'kul','Taşkışla Teleferik İstasyonu':'tt','Maçka Teleferik İstasyonu':'tm','Maçka Silahhanesi':'sil','İşletme Fakültesi':'isl','Müzik Teknolojileri ve Müzikoloji':'muz','Çalgı ve Ses Eğitimi':'cal','Gümüşsuyu Kışlası · Makina Fakültesi':'gum','Gümüşsuyu Karma Öğrenci Yurdu':'gyu','Fuat Külünk Yüksek Gerilim Laboratuvarı':'ger','Maçka Sosyal Tesisleri':'sos'};
 for(const b of SEHIR.bld){if(AD[b.nm])B[AD[b.nm]]=D.bld.length;D.bld.push({p:b.p,nm:b.nm,k:b.ist?'station':/Yurdu$/.test(b.nm)?'dormitory':'university',am:'',lv:b.lv,hist:b.h,sehir:b.ada})}
 for(const a of SEHIR.ada)D.campus.push(a.p);
 D.area.push(...SEHIR.area);D.lines.push(...SEHIR.lines);D.poi.push(...SEHIR.poi);
 D.H=SEHIR.H;
 const ada=(x,y)=>y<H0?null:SEHIR.ada.reduce((en,a)=>{const d=Math.max(a.x0-x,0,x-a.x1);return !en||d<en[0]?[d,a]:en},null)[1];
 // yan kapılar: [bina, x, y, yön]. Taşkışla'nın batı ana girişi ile doğu kapısı ve ikisinin avluya açılan karşılıkları
 const kapilar=[[B.tas,70,1698,'w'],[B.tas,70,1699,'w'],[B.tas,91,1704,'e'],[B.tas,91,1705,'e'],[B.tas,132,1710,'w'],[B.tas,132,1711,'w'],[B.tas,158,1714,'e'],[B.tas,158,1715,'e']],ana=new Set([70+1698*D.W]);
 return {kapilar,ana,H0,first,B,ada,campus:null,park:null,at:(x,y)=>y>=H0,inPark:()=>false,inCampus:(x,y)=>y>=H0,tc:(x,y)=>[x,y],tp:(x,y)=>[x,y],seeds:SEHIR.tohum}
})();
