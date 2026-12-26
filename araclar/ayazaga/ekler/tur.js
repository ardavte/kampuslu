const SECRETS=[[/^Gölet$/,'Gölet'],[/Hafıza Yolu/,'Hafıza Yolu'],[/Balerin Heykeli/,'Balerin Heykeli'],[/Hezarfen/,'Hezarfen Ahmet Çelebi Heykeli'],[/Sonsuz Döngü/,'Sonsuz Döngü Heykeli'],[/Hatıra Ormanı/,'Hatıra Ormanı Parkı'],[/Güneş Saati/,'Güneş Saati Parkı'],[/Öğrenci Takımları/,'Takım atölyeleri']];
// ---------- tur ----------
const TOUR=[{nm:'Arı Kapı',p:()=>stopPos(/^Arı Kapı/),t:'Kampüsün metroya açılan kapısı. Ringler buradan kalkar, sabahları en kalabalık yer burası.'},
 {nm:'Rektörlük',p:()=>bDoor(bIdx(/^Rektörlük$/)),t:'Kapıdan girince ilk karşına çıkan bina. Önündeki bayraklar uzaktan görünür.'},
 {nm:'Yabancı Diller Yüksekokulu',p:()=>bDoor(YDB),t:'Hazırlık öğrencilerinin ilk durağı. Bir yıl boyunca en çok burada olacaksın.'},
 {nm:'MED Çimleri',p:()=>poiPos(/^MED Çimleri$/),t:'Merkezi Derslik\'in önündeki çimenlik. Oyunda kulüp stantları burada kurulur.'},
 {nm:'Hafıza Yolu',p:()=>poiPos(/^Hafıza Yolu$/),t:'Ana yoldan 250. Yıl Meydanı\'na inen yürüyüş yolu.'},
 {nm:'250. Yıl Meydanı',p:()=>poiPos(/^250\. Yıl Meydanı$/),t:'Üniversitenin 1773\'teki kökenine adanmış meydan. Güneyinde stadyum var.'},
 {nm:'Kütüphane',p:()=>bDoor(bIdx(/^Mustafa İnan/)),t:'Mustafa İnan Kütüphanesi. Sınav haftalarında boş masa bulmak zorlaşır.'},
 {nm:'Yemekhane',p:()=>bDoor(bIdx(/^Yemekhane$/)),t:'Öğle arasında herkesin buluştuğu yer. Enerjin azaldığında buraya gel.'},
 {nm:'Gölet',p:()=>poiPos(/^Gölet Yurtları Bahçesi$/),t:'Yurtların arasından inince ormanın içindeki Gölet\'e çıkarsın. Kampüsün en sakin köşesi.'}];
