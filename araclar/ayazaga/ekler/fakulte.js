var FAKS=[
 ['Yabancı Diller Yüksekokulu',null,null,['Hazırlık (YDYO)']],
 ['Elektrik-Elektronik Fakültesi',/^Elektrik-Elektronik Fakültesi/,['Devre Teorisi','Programlama','Lineer Cebir','Fizik II','Sayısal Tasarım','Diferansiyel Denklemler'],
  ['Elektrik Mühendisliği','Elektronik ve Haberleşme Mühendisliği','Kontrol ve Otomasyon Mühendisliği']],
 ['Uçak ve Uzay Bilimleri Fakültesi',/^Uçak ve Uzay Bilimleri Fakültesi/,['Aerodinamik','Statik','Termodinamik','Uçuş Mekaniği','Matematik I','Fizik I'],['Uçak Mühendisliği','Uzay Mühendisliği','İklim Bilimi ve Meteoroloji Mühendisliği']],
 ['Kimya-Metalurji Fakültesi',/^Kimya-Metalurji Fakültesi/,['Genel Kimya','Organik Kimya','Malzeme Bilimi','Matematik I','Fizikokimya','Kimya Laboratuvarı'],['Kimya Mühendisliği','Metalurji ve Malzeme Mühendisliği','Gıda Mühendisliği']],
 ['İnşaat Fakültesi',/^İnşaat Fakültesi/,['Statik','Mukavemet','Jeodezi','Teknik Resim','Matematik I','Yapı Malzemesi'],['İnşaat Mühendisliği','Harita Mühendisliği','Çevre Mühendisliği']],
 ['Fen-Edebiyat Fakültesi',/^Fen-Edebiyat Fakültesi/,['Analiz I','Lineer Cebir','Fizik I','Olasılık','Programlama','Ayrık Matematik'],['Matematik Mühendisliği','Fizik Mühendisliği','Kimya','Moleküler Biyoloji ve Genetik']],
 ['Bilgisayar ve Bilişim Fakültesi',/^Bilgisayar ve Bilişim Fakültesi/,['Programlama','Veri Yapıları','Ayrık Matematik','Lineer Cebir','Sayısal Devreler','Algoritma Analizi'],['Bilgisayar Mühendisliği','Yapay Zekâ ve Veri Mühendisliği','Siber Güvenlik Mühendisliği']],
 ['Gemi İnşaatı ve Deniz Bilimleri Fakültesi',/^Gemi İnşaatı ve Deniz Bilimleri Fakültesi/,['Gemi Teorisi','Statik','Termodinamik','Teknik Resim','Matematik I','Akışkanlar Mekaniği'],['Gemi İnşaatı ve Gemi Makineleri Mühendisliği','Gemi ve Deniz Teknolojisi Mühendisliği']],
 ['Maden Fakültesi',/^Maden Fakültesi/,['Genel Jeoloji','Mineraloji','Statik','Matematik I','Fizik I','Teknik Resim'],['Maden Mühendisliği','Cevher Hazırlama Mühendisliği','Jeoloji Mühendisliği','Jeofizik Mühendisliği','Petrol ve Doğal Gaz Mühendisliği']],
 ['Diğer',/^Merkezi Derslik A/,['Matematik I','Fizik I','Türk Dili','Atatürk İlkeleri','İngilizce','Programlama'],['Diğer']]];
var DERSOZEL={'Moleküler Biyoloji ve Genetik':['Genel Biyoloji','Hücre Biyolojisi','Genetik','Biyokimya','Genel Kimya','Mikrobiyoloji'],
 'Fizik Mühendisliği':['Fizik I','Analiz I','Mekanik','Fizik Laboratuvarı','Lineer Cebir','Modern Fizik'],
 'Kimya':['Genel Kimya','Analitik Kimya','Organik Kimya','Kimya Laboratuvarı','Analiz I','Fizik I'],
 'Harita Mühendisliği':['Jeodezi','Ölçme Bilgisi','Fotogrametri','CBS\'ye Giriş','Matematik I','Teknik Resim'],
 'Çevre Mühendisliği':['Çevre Kimyası','Ekoloji','Genel Kimya','Matematik I','Akışkanlar Mekaniği','Su Kalitesi'],
 'Uzay Mühendisliği':['Yörünge Mekaniği','Aerodinamik','Statik','Termodinamik','Matematik I','Programlama'],
 'İklim Bilimi ve Meteoroloji Mühendisliği':['Meteorolojiye Giriş','Atmosfer Fiziği','Termodinamik','Klimatoloji','Matematik I','Programlama'],
 'Yapay Zekâ ve Veri Mühendisliği':['Python ile Programlama','Makine Öğrenmesine Giriş','Lineer Cebir','Olasılık','Veri Yapıları','Analiz I'],
 'Siber Güvenlik Mühendisliği':['Ağ Temelleri','Kriptografiye Giriş','Programlama','İşletim Sistemleri','Ayrık Matematik','Olasılık'],
 'Jeofizik Mühendisliği':['Sismolojiye Giriş','Genel Jeoloji','Matematik I','Fizik I','Sinyal İşleme','Programlama'],
 'Petrol ve Doğal Gaz Mühendisliği':['Rezervuar Mühendisliği','Sondaj Tekniği','Genel Jeoloji','Termodinamik','Matematik I','Akışkanlar Mekaniği']};
// İTÜ Öğrenci Bilgi Sistemi'ndeki bina kodları; tabloda kodu olmayan binada (Bilgisayar, YDY) adın ilk harfi kullanılır
var BINAKOD=[[/^Elektrik-Elektronik Fak/,'EEB'],[/^Fen-Edebiyat Fak/,'FEB'],[/^Gemi İnşaatı/,'GDB'],[/^İnşaat Fak/,'INB'],[/^Kimya-Metalurji Fak/,'KMB'],[/^Maden Fak/,'MDB'],[/^Uçak ve Uzay Bil/,'UUB'],[/^Merkezi Derslik A/,'MED'],[/^Merkezi Derslik B/,'MEDB'],[/^Merkezi Derslik C/,'MEDC'],[/^Enerji Enst/,'ENB'],[/^Moleküler Biyoloji/,'MOBGAM']];
