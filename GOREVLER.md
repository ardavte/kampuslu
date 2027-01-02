# Görev panosu — Kampüslü: Davutpaşa

Lansman: **1 Ocak 2027 00:00** (Türkiye saati) · Kod dondurma: **30 Aralık akşamı**
Çalışma kuralları ve komutlar: [CALISMA.md](CALISMA.md) · Şartnameler ve veriler: `belgeler/`

**Ekip** (`--kim` değerleri): `Claude` · `Astra-1` · `Astra-2`. Hangi Astra hesabının hangisi olduğunu kullanıcı söyler.
Her görev, yeni kodunu kendi başlıklı bloğunda (`// ===== G4: … =====` gibi) toplar ve tablodaki **ekleme yerine** koyar.
İki ekip aynı noktaya kod eklerse git çakışma verir.

Durum: ⚪ bekliyor · 🔵 çalışılıyor · 🟡 yarım (devir dalında) · ✅ bitti
Durumu araçla değiştirin (`al`, `devret`, `devral`, `yeni … --bitti`). Sıra önemlidir: üstten alta doğru gidin.

| Kod | İş | Durum | Kimde | Dokunduğu yerler |
|---|---|---|---|---|
| G1 | Hızlı düzeltmeler: il listesi, klavye, resim küçültme | ✅ bitti | Claude | prolog il listesi stili, keydown işleyicisi, gömülü PNG satırları |
| G2 | Harita: 41AT girişi + Store ve Route 95'in A101 binasına taşınması | ✅ bitti | Astra-1 | "kampüs girişi" bölümü, IETT rotası, "21: Store + Route 95" bölümü, kampüs verisi (bina 40 ve 72), kapılar · ekleme yeri: değiştirilen harita bölümlerinin içi |
| G3 | Bölümler, sıralama, hazırlık, İYS/SBS, kurlar | ✅ bitti | Claude | ders yoklama döngüsüne tek koşul (s.exam); geri kalanı yeni blokta sarmalayıcılarla · ekleme yeri: "// Erguvan • 16 × 32 hücreler" satırının hemen önü |
| G4 | Ekonomi dengesi | ✅ bitti | Astra-2 | newDay içindeki +150₺ ve harçlık metni, beginCampusDay içindeki burs, fiyatlar, yeni dükkân · ekleme yeri: dosyanın en sonu (`</script>` satırının hemen önü) |
| G5 | Lansman paketi: hata bildir, öğrenci kartı, yılbaşı ve rozet | ✅ bitti | Claude | duraklat menüsü, telefon Kart uygulaması, gece efektleri · ekleme yeri: G3 bloğunun hemen arkası |
| G6 | Tanıtım içerikleri: geri sayım gönderileri, oynanış videosu | 🔵 çalışılıyor | Claude | oyun dosyasına dokunmaz |
| G7 | Son kontrol ve kod dondurma (29–30 Aralık) | 🔵 çalışılıyor | Astra-1 | sadece hata düzeltmeleri |
| G8 | Hikâye omurgası: hazırlık → 1–4. sınıf → mezuniyet | ✅ bitti | Astra-1 | dönem/hikâye akışı |
| G9 | Takvim olayları: bahar şenliği, final haftası, kar tatili, kayıt yenileme | ✅ bitti | Astra-2 | takvim ve olaylar |
| G10 | Kafede yarı zamanlı iş | ✅ bitti | Astra-2 | kafe iç mekânları, ekonomi |
| G11 | FSM yurdu iç mekânı (krokiye göre) | ✅ bitti | Astra-2 | bina iç mekânları |
| G12 | Yurt odaları ve oda eşyaları | ⚪ lansman sonrası | – | yurt iç mekânları, ekonomi |
| G13 | Karsız kış ağaçları | ✅ bitti | Claude | ağaç çizimi |
| G14 | Çevrim içi mod: oda sistemi — arkadaşlarla gerçek zamanlı kampüs (P2P, en fazla 6 kişi, sunucusuz) | ✅ bitti | Claude | telefon "Oda" uygulaması, NPC listesi · ekleme yeri: G34 bloğunun arkası |
| G15 | Uyum: iPhone çentiği, dikey ekran, Instagram/TikTok içi tarayıcı | ✅ bitti | Claude | yatay uyarı ekranı, HUD kenar boşlukları · ekleme yeri: G13 bloğunun hemen arkası |
| G16 | Kayıt kodu: kaydı kopyala/yükle, iPhone "ana ekrana ekle" rehberi, kalıcı depolama izni | ✅ bitti | Claude | duraklat menüsü, başlık ekranı · ekleme yeri: G15 bloğunun hemen arkası |
| G17 | Oyuncu sayacı: çerezsiz, kişisel veri toplamayan ölçüm + gizlilik notu | ✅ bitti | Claude | `<head>`, Hakkında ekranı · ekleme yeri: G16 bloğunun arkası |
| G18 | Kampüs Tahmini: herkese aynı günlük konum bulmacası, emojiyle paylaşım | ✅ bitti | Claude | telefon uygulamaları, harita çizimi (yalnız okuma) · ekleme yeri: G17 bloğunun arkası |
| G19 | Davet linki: arkadaşının oyununda oda arkadaşı olarak görün (sunucusuz) | ✅ bitti | Claude | açılış (`#d=` linki), FSM yurdu, karakter çizimi · ekleme yeri: dosyanın en sonu |
| G20 | Influencer karakterleri ve "Beni bul" avı | ✅ bitti | Claude | TALK dizisi, diyalog portreleri, başarımlar · ekleme yeri: G8 bloğunun hemen arkası |
| G21 | Odak modu: kütüphanede gerçek süreli ders çalışma | ✅ bitti | Claude | Merkez Kütüphane, Ajanda · ekleme yeri: dosyanın en sonu (G19'un arkası) |
| G22 | Kurucu hikâyesi: LinkedIn, kampüs gazeteleri, basın | ⚪ lansman haftası | Kullanıcı | oyun dosyasına dokunmaz |
| G23 | Bölüm Kupası: haftanın en çok oynayan bölümü (G17 verisiyle) | ⚪ lansman haftası | Claude | çoğunlukla sosyal medya |
| G24 | Kampüs Efsaneleri: takipçilerin anlattığı efsaneler gizli görev olur | ⚪ Ocak | Claude | görev verisi · ekleme yeri: G18 bloğunun arkası |
| G25 | Başlangıç ekranı canlı pencere: gerçek saat, gerçek hava, günün menüsü | ⚪ Ocak | Claude | başlık ekranı, GitHub Actions, `veri/` klasörü |
| G26 | Kedi atlası: gerçek kampüs kedileri + mama bağışı hedefi | ⚪ Ocak | Claude | kedi verisi, başarımlar |
| G27 | Gerçek kampüs sesleri: telefonla kayıt, mekâna göre ortam sesi | ⚪ Ocak | Claude | ses sistemi |
| G28 | Hokka iş birliği: oyunda vardiya, gerçekte indirim kuponu | ⚪ Ocak | Kullanıcı | G10 kafe işi (kupon ekranı) |
| G29 | Gerçek konumla yürüme: kampüsteyken "Sen buradasın" ve check-in rozetleri | ⚪ bahar dönemi | – | harita, başarımlar |
| G30 | **Teknopark**: oyunda girişim kur (ekip, ürün, prototip, sunum günü, kuluçka ofisi, büyüme) ve yaşayan Teknopark (blok adları, içleri, çalışanlar). Arda öne aldı, 27.12 | ✅ bitti | Claude | A1–D2 bloklarının adı ve içi, yeni `G30` bloğu (ekleme yeri: son oyun bloğunun arkası), Ajanda ve telefona küçük giriş; Ayazağa'da kapalı |
| G31 | Çıkartmalar ve gerçek Stant Haftası standı | ⚪ bahar dönemi | Kullanıcı | oyun dosyasına dokunmaz (oyundaki Stant Haftası'na tek stant) |
| G32 | Tercih dönemi kampüs turu: lise öğrencileri için 3 dakikalık rehberli tur | ⚪ yaz | – | prolog, ayrı giriş sayfası |
| G33 | Yıldız Kampüsü ve Yıldız Parkı · ulaşım, lisans, keşif ve kayıt | ✅ bitti | Astra-1 | yeni harita |
| G34 | Haftalık puan ve küme (Bronz→Elmas), yerel · genel lig/sunucu iptal edildi, sıralama odalarda (G14) | ✅ bitti | Claude | ekleme yeri: G20 bloğunun arkası |
| G35 | Spor salonu sahaları (doğu halı saha, güneybatı 2 tenis kortu, güneydoğu basketbol) + mini haritada sahalar ve olimpiyat stadı çizgileriyle | ✅ bitti | Claude | 24 ve 22+25 numaralı bölümler (tek satır), harita kanvası · ekleme yeri: G14 bloğunun arkası |
| G36 | Kampüs ilişkileri · 12 karakter, flört, buluşma ve bağımsız arkadaş çevreleri | ✅ bitti | Astra-2 | Ana betiğin sonu, arkadaşlık ve telefon bağlantıları |
| G37 | NPC ve ring sözleri: ~1.070 NPC balonu, ~340 ring/otobüs sözü, karakterlere, röportaja ve fren tepkilerine ek sözler + tekrar etmeme hafızası | ✅ bitti | Claude | ekleme yeri: G35 bloğunun arkası · küçük yerinde düzenlemeler: balon tetikleyici, rcPick, lfPick, rcTick havuzları, ring görünümünde yazı sığdırma |
| G38 | Kampüs ilişkileri düzeltmeleri: Selin → Nehir, Zeynep → Nazlı (Selin Hanım ve Zeynep Hoca'yla karışmasın), Ece Fizik'e geçti + gizli ve rastgele yönelim (her oyunda 2 kız, 2 erkek karakter aynı cinsiyete de açık) | ✅ bitti | Claude | G36 bloğunun içinde `G38` işaretli küçük değişiklikler (yardımcılar `pair` tanımının altında), Ece'nin unvanı `peers126` içinde |
| G39 | Bölümler yerli yerinde: Makine, Mimarlık ve Gemi İnşaatı fakülteleri Yıldız Kampüsü'nde → hazırlık yılı Davutpaşa'da oynanır, ardından G33 ile Yıldız’da lisans, KVKO doğrudan açık · Sanat ve Tasarım dersleri İnşaat Fakültesi'nde; Eren Kimya Müh., Nehir RPD | ✅ bitti | Claude | ana betiğin en sonu (G36 sonrası) + G36 bloğunda iki unvan + öğrenci kartı satırı |
| G40 | Yıldız ve koruyu Davutpaşa motoruna taşı, harita, kontroller, ölçek ve kayıtları birleştir | ✅ bitti | Claude | `D` verisinin sonu (G40 veri bloğu, `var GW` satırından hemen önce) + G33 bloğunun yerine ortak motor sürümü + dört küçük yerinde düzenleme |
| G41 | Yıldız bina ve girişlerinin bağımsız konum denetimi, farkların belgelenmesi | ✅ bitti | Claude | belgeler/G41.md |
| G42 | Mesafeli araçlar, doğa ve kampüs sesleri, zemin ve kabin, ses ayarları | ✅ bitti | Claude | G33 sonuna G42, ses başlatma ve Ayarlar, araclar/g42_test.cjs. G27 saha kayıtları ayrı kalır. |
| G43 | Mevsime, saate, duruma, döneme ve ilişkilere göre değişen özgün oyun müzikleri | ✅ bitti | Astra-1 | oyna/index.html PROG_D ve musTick bloğu, Ayarlar ses bölümünün üstü, G8 sahne türü, araclar/g43_test.cjs. Claude’un G42 zamanlayıcısı ve ambiyans ayarları korunur. |
| G44 | YTÜ Overheard haftalık seçki, yer ve saate bağlı renkli NPC balonları ve iki kişilik konuşmalar | ✅ bitti | Astra-2 | Arda’nın isteğiyle Astra-1’den devir. oyna/index.html G46 sonrası, NPC balonları ve telefon, oyna/overheard.json, araclar ve belgeler. |
| G45 | Bisiklet ve scooterı istasyondan alıp bırakan öğrenciler, sürüşte karakter görünümünü koruma | ✅ bitti | Claude | oyna/index.html BisiKampüs, NPC hareketi ve çizimi, sürücü katmanları (v1.23), araclar/g45_test.cjs |
| G46 | Binalarda hayat: iç mekân kişileri saate göre dolup boşalır (dersler 09:00/13:30), koridorlarda yürüyenler, her yerde konuşma baloncuğu | ✅ bitti | Claude | v1.72. oyna/index.html G46 bloğu (G42 sonrası), iç mekân çizimi g46Liste, dış baloncuklara G20 dahil. |
| G47 | Canlı karakterler: 19 portre × 7 ifade yeniden çizildi, oyundaki karakter çizimlerinde sıcak ışık/soğuk gölge, renkli kontür, iki piksel göz ve allık | ✅ bitti | Claude | v1.76. Portre atlası (PORIM) ve K8 atlası yenilendi; G47 bloğu: renkli katmanlar için renk rampası (k8tint). Portre üretici: Claude çalışma alanında, parametrik. |
| G48 | Kampüsler arası ring sahnesi: katmanlı piksel şehir (gökyüzü, İstanbul silüeti, apartmanlar, çınarlar, yol), saate göre dört palet, gece ışıkları | ✅ bitti | Claude | v1.77. oyna/index.html G48 bloğu (ringSahne), G33 ride() çağırır; g40_test bekleme 4,5 sn |
| G49 | Berfin influencer reklam videosu (reels 45 sn + 2 hikâye, müzikli) · taslaklardaki tek diş düzeltmesi | ✅ bitti | Astra-1 | Talimat: belgeler/G49_BERFIN_REELS.md · araçlar: araclar/reels/ |
| G50 | Kulaklık modu · telefondan takıp çıkar, karakterde görünür kulaklık, oyun müziği susar ve ortam sesleri boğuklaşır | ✅ bitti | Claude | oyna/index.html · telefon, oyuncu çizimi, G42 ve G43 ses çıkışları, ana betiğin sonuna G50 · araclar/g50_test.cjs |
| G51 | Hareketle dönen ring ve bisiklet tekerleri | ✅ bitti | Astra-1 | Harita ve kampüsler arası ring, BisiKampüs oyuncu ve NPC çizimi, araclar/g51_test.cjs |
| G52 | YTÜ Rehberi · harita ve rota bildirimleri | ✅ bitti | Astra-2 | oyna/index.html G52, wpRoute, wpTick, harita ve mini harita, araclar/g52_test.cjs |
| G53 | Karakter tasarımı 2.0: oyundaki bütün karakterler ve bütün portreler sıfırdan; karakter oluşturmada portre, göz rengi ve kıyafet seçimi | ✅ bitti | Claude | Kaynak: `araclar/g53/` (önce `OKU.md`). Oyundaki `G53` bloğu buradan derlenir: `python3 araclar/g53/yaz.py`. Sınama: `node araclar/g53_test.cjs` |
| G54 | v1.82 baştan sona test | ✅ bitti | Claude | sadece hata düzeltmeleri; yeni özellik yok. G7 Astra-1'de kalır |
| G55 | Özge abla için influencer tanıtım videosu | ✅ bitti | Claude | 24.12: "ilk haftalar" temalı reels 41,5 sn + iki hikâye; oyun dosyasına dokunulmadı |
| G56 | Yeni B Kapısı oyuna eklenecek + bunun tanıtım videosu | ⚪ bekliyor | – | harita, B Kapısı çevresi; video oyun dosyasına dokunmaz (Arda, 24.12) |
| G57 | Arkadaşlarla yüz yüze sohbet: kampüste sahne, 12 kişinin gelişen hikâyesi, hatırlanan seçimler | ✅ bitti | Claude | oyna/index.html: peers126, talkPeer, peersPage126, G36 ilişki eylemleri; G57 bloğu `araclar/g57/` klasöründen derlenir (önce `OKU.md`); araclar/g57_test.cjs (Arda, 25.12) |
| G58 | **Kampüslü: Ayazağa** — İTÜ Ayazağa Kampüsü, sitede ayrı oyun | ✅ bitti | Claude | yeni klasörler `ayazaga/` ve `araclar/ayazaga/`; ana sayfa Mağaza bölümü. `oyna/index.html` dosyasına dokunmaz: Ayazağa ondan derlenir (Arda, 26.12) |
| G59 | **Ayazağa'yı gerçeğine göre düzelt**: haritanın eksik güneydoğusu, kampüs kapıları, yollar ve ring hatları, kafeler, fakülteler, bölümler, kulüpler (web araştırmasıyla) | ✅ bitti | Claude | yalnız `araclar/ayazaga/` ve `ayazaga/`; `oyna/index.html` dosyasına dokunmaz (Arda, 26.12) |
| G60 | **Davutpaşa'da ringler yolda kilitleniyor**: yaklaşık 10–25 dakika kesintisiz oyundan sonra bütün ring hattı durup bir daha kalkmıyor (bir saatlik 6 benzetimin 5'inde) | ✅ bitti | Claude | oyna/index.html `updBus` ve sarmalayıcısı, `G60` işaretli satırlar: `aracOnde`, `yolUstu`, yaya kuralı. Ayazağa aynı kodu artık buradan alır (`ekler/trafik.js` kalktı). Sınama: `node araclar/g60_test.cjs` (Arda, 26.12) |
| G61 | **Ayazağa'ya yeni arkadaşlar**: 12 yeni kişi (ad, yüz, bölüm, hikâye), yeni kampüs çalışanları, ElevenLabs sesleri. Ayrıca iki oyunda bisiklet ve scooter sürerken çıkan adım sesi | ✅ bitti | Claude | `araclar/ayazaga/`, `ayazaga/`; oyna/index.html yalnız G42 `steps` (Arda, 26.12) |
| G62 | **Ayazağa'nın eksik ayrıntıları**: haritada adı olup oyunda boş duran anıt ve heykeller, Hafıza Yolu, Gölet'te yaşam ve kampüs doğası, ders kaydı (CRN), öğrenci takımları, kampüs etkinlikleri, kampüste iki kişilik konuşmalar | ✅ bitti | Claude | yalnız `araclar/ayazaga/` ve `ayazaga/`; `oyna/index.html` dosyasına dokunmaz (Arda, 26.12) |
| G63 | **Kulüp stantları**: görevlilerin kafası çatının üstünde görünüyor, çizim düzeltilecek. Stant Haftası'na MEDİTEK (Medikal Teknolojiler Kulübü) eklenecek, kulüp sayısı 74. Sınamada çıktı: yatay telefonda stant mini oyununun sonuç yazısı ve Kapat düğmesi ekranın altında kalıyor, bu da düzeltilecek | ✅ bitti | Claude | oyna/index.html `KULUP` listesi, `klStandImg`, `#kmg` stili, kulüp sayısı geçen beş metin; `araclar/ayazaga/yamalar.py` aynı metinler (Arda, 27.12) |
| G64 | **Kampüslü: Ayazağa'nın çıkışı 25 Ocak 2027 Pazartesi 20.00'ye alındı** (Davutpaşa 1 Ocak 00.00'da, değişmedi): Ayazağa'nın lansman kilidi ve kilit ekranı, açılış haftası rozeti, Kampüs Tahmini'nin ilk günü; sitede tarih ve iki ayrı geri sayım | ✅ bitti | Claude | yalnız `araclar/ayazaga/`, `ayazaga/`, kök `index.html`, `README.md`; `oyna/index.html` dosyasına dokunmaz (Arda, 28.12) |
| G65 | **Hak notu**: depoya LICENSE dosyası (Tüm hakları saklıdır), README ve site alt bilgisine kısa not | ✅ bitti | Claude | yalnız `LICENSE`, `README.md`, kök `index.html` alt bilgisi (Arda, 28.12) |
| G66 | **Su yenilendi**: gerçekçi dalgalar, derinlik, kıyı köpüğü, balıklar, yağmurda halkalar (iki oyunda da) | ✅ bitti | Claude | `draw()` içindeki tek su satırı + dosya sonunda G66 bloğu; `araclar/ayazaga/ekler/doga.js` sonuna ördek halkaları (Arda, 28.12) |
| G67 | **Su sesleri**: dalgayla aynı ritimde kıyı şıpırtısı, sıçrayan ve kaçan balık, suya düşen yağmur (iki oyunda da), Ayazağa Göleti'nde ördek vaklaması | ✅ bitti | Claude | G42 `ambience()` içindeki su satırları + G66 bloğundan sonra G67 bloğu; `araclar/ayazaga/ekler/doga.js` sonu (Arda, 28.12) |
| G68 | **Ayazağa'ya şehir kampüsleri**: Taşkışla, Gümüşsuyu ve Maçka ikinci bölge olarak; M2 ile Taksim, Maçka teleferiği, Mimarlık dersleri Taşkışla'da | ✅ bitti | Claude | yalnız `araclar/ayazaga/` ve `ayazaga/`; `oyna/index.html` dosyasına dokunmaz. Yayınlanmaz, `devir/G68` dalında durur; Arda bakınca yayınlanır (Arda, 29.12) |
| G69 | **Gün sonuna "Yarın" kartı**: günün özeti yarın seni bekleyenleri de söyler (sınav, sözleşilen arkadaş, yarım kalan iş, ilk ders) | ✅ bitti | Claude | `daySummary` sarmalayıcısı; oyna/index.html dosyasının sonunda G69 bloğu, araclar/g69_test.cjs (Arda, 29.12) |
| G70 | **Ayazağa: navigasyon İTÜ Tayfa iş birliğiyle** (Davutpaşa'daki YTÜ Rehberi gibi): harita uygulamasının adı ve logosu, rota ve durak bildirimleri, kapıda İTÜ Tayfa'dan Ahmet; tanıtım reels'i | ✅ bitti | Claude | yalnız araclar/ayazaga (ekler/rehber.js, ekler/kisiler.js, yamalar.py), araclar/g70_test.cjs (Arda, 29.12) |
| G71 | **Optimizasyon testleri**: ilk indirme, açılış ekranı, rota arama, gece, yağmur, harita ve büyük bina girişleri hızlandı; yavaş telefonda çözünürlük kendiliğinden düşer | ✅ bitti | Claude | oyna/index.html (`MANZ`/`MIMG`, `loadShow`, `nightOverlay`, `damla`, `KLT`, `loop`, `pfPath`, `isinBina`), oyna/sw.js, yeni `oyna/manzara/` ve `oyna/calgi.mp3` (Arda, 28.12) |
| G72 | Davutpaşa Kışlası ilk giriş takılması | ✅ bitti | Astra-2 | oyna/index.html (startWorld), araclar/ayazaga/yamalar.py |
| G73 | **İlk gün düzeltmeleri**: iPhone ana ekrana ekleme tarifi (iOS 27), bölüm hazır seçili gelmesin, sayaçta bölüm adı doğru yazılsın | 🔵 çalışılıyor | Claude | `g16Rehber` metni, G3 karakter oluşturma listesi (`cbolum`), G17 `startWorld` sarmalayıcısı |

---

## G1 — Hızlı düzeltmeler
1. **İl listesi taşıyor.** Prologdaki "Memleketin neresi?" listesinde, yatay tutulan telefonlarda (740–860 px
   genişlik) 81 ilin 27'si (sağdaki sütunun tamamı) panelden taşıyor. Dar ekranda liste iki sütuna insin,
   hiçbir düğme taşmasın. Tablette 3+ sütun kalabilir. (Stil: `// --- 2: 81 il ---` bölümü.)
2. **Klavye.** `keydown` işleyicisindeki `e.target.matches(...)`, hedef bir HTML öğesi değilse hata veriyor ve
   tuşu yutuyor. Koruma eklenir.
3. **Resim küçültme.** Gömülü PNG'ler kayıpsız WebP'ye çevrilir (`araclar/resimleri_kucult.py`):
   yaklaşık 1,2 MB küçülme, piksel farkı yok.

## G2 — Harita: 41AT girişi + Store ve Route 95
### a) 41AT girişi
- 19 Aralık · Kullanıcı isteğiyle 41AT dış girişi düz yola çevrildi. Göbek, havuz ve üst geçit kaldırıldı. Dış yol ve otobüs aynı hattı izler. Kampüs içindeki duraklar ve zemin korunur.
- Kod konumu `giris41` ve `kampüs girişi: 41AT düz yol`.
- **Dikkat:** v1.29'daki "41AT için yayaların yol vermesi" mantığı korunmalı. Rota çizgisi (`IETT[0]`)
  değişirse duraklar, varış süreleri ve otobüs içi navigasyon denenmeli.

### b) Store ve Route 95 → A101 binası
- **Kod:** `// ===== 21: Store + Route 95 Coffee: merdivenle çıkılan teras, iki dükkân, solda basamaklı oturma =====`
  bölümü ve kampüs verisindeki bina 72.
- **Sorun:** Yıldız Teknik Store ve Route 95 Coffee şu an ayrı bir binada (bina 72, yaklaşık x 904–925,
  y 410–428). Bu yer yanlış.
- **Doğrusu:** A101'in bulunduğu bina (bina 40, yaklaşık x 536–584, y 595–608). İki dükkân bu binanın
  **Tarihi Kışla'ya bakan (doğu) cephesinde**, girişleri o cepheden. Dış merdiven (`x_dis_merdiven`), basamaklı
  oturma (`x_basamak_oturma`), tabelalar ve haritadaki etiket de onlarla birlikte taşınsın.
- Eski bina 72 kalksın (yerine çim/kaldırım).
- Kapılar v1.28'deki dört cepheli kapı sistemine uygun olsun; iç mekân ayarları (`VENP`) da taşınsın.
- A101 doğu cephesi için doku paketi gelirse kullanılır; gelmezse mevcut dokularla yapılır.
- Astra-1 ek çalışma · Oyuncunun video referanslarıyla güney vitrini, A101 tabelası, karşıdaki ATM grubu ve doğu terasının merdivenleri işlendi. Konumlar oyun ölçeğinde yaklaşık. Dış yol güzergâhı aynı kaldı.
- Astra-1 uygulama notu (G2) — Ortak dış tabela listesine Route 95 eklendi. Store ve kafenin açık/kapalı levhaları doğu kapılarının yanında. A101 binasının doğu kanadında Store 72 numarasını koruyor, kafe için sona ayrı bir iç mekân eklendi.

## G3 — Bölümler, sıralama, hazırlık sistemi
**Tam şartname:** `belgeler/hazirlik_sistemi.md` · **Veri:** `belgeler/yok_programlar.json` (56 program)
- Bölüm seçimi YÖK Atlas'taki 56 programla yenilenir; aynı bölümün İngilizce ve %30 İngilizce hâlleri ayrı seçenek.
- Sıralama: seçilen programın başarı sırası ±1.500 içinde rastgele; puan ve netler puan türüne uygun.
- İngilizce ve %30 İngilizce bölümler hazırlıkla, Türkçe bölümler doğrudan bölüm dersleriyle başlar.
- İlk gün İYS isteğe bağlı (oyuncuya sorulur), SBS zorunlu; 10 soruluk testler; sonuç ertesi gün.
- P1–P4 kurları, Ocak ve Haziran İYS, tamamlama programları, devamsızlık şartı, beklemeli durumu.
- **DİL bölümleri:** İngilizce Öğretmenliği (muafiyet 8/10) ve Fransızca Mütercim (Fransızca hazırlık, FYS, 7/10)
  da hazırlıkla başlar. Ayrıntı: `belgeler/hazirlik_sistemi.md` bölüm 6.

## G4 — Ekonomi dengesi
- **Şu an:** Her yeni günde +150₺ (`newDay`), ayrıca babadan harçlık (+150₺) ve burs seçildiyse 3 günde bir
  +180₺. Harcamalar 15–30₺ (41AT 15₺, simit 15₺). 30 günlük simülasyonda hiç harcamadan ~4.650₺ birikiyor;
  para anlamını yitiriyor.
- **İstenen:**
  - Günlük +150₺ kalkar. Yerine haftalık harçlık (aileden, telefona mesajla) ve aylık KYK bursu/kredisi
    (seçtiyse).
  - Aylık giderler: yurt ücreti (yurtta kalıyorsa), telefon faturası.
  - Kur kitabı G3'te yapılır (kur belli olunca kitapçıdan alınır). Fiyatı G3'ün tanımladığı `KUR_KITABI_TL`
    değişkenidir; G4 bu değeri dengeye göre değiştirebilir.
  - G3, newDay'i kendi bloğunda sarmalar; G4 temel newDay satırını değiştirirken bu sarmalayıcıya dokunmaz.
  - Para harcanacak yerler: kıyafet ve aksesuar dükkânı (karakter görünümü), kafeler (Hokka, Kayıntı,
    Route 95), etkinlik biletleri.
  - Hedef: hiç harcamayan oyuncu ayda ~1.500₺'den fazla biriktirmesin; normal oynayan (yemekhane, ulaşım,
    ara sıra kafe) ayı küçük bir artıyla kapatsın. 30 günlük simülasyonla doğrulanır.
  - Eski kayıtlar bozulmasın (yeni alanlar için varsayılan değer).

## G5 — Lansman paketi
- **Hata bildir düğmesi:** ayarlar/duraklat menüsünde. Oyuncuyu öncelikle **Instagram ve TikTok'a
  (@kampuslugames)** yönlendirir; e-posta ikinci planda kalır (kullanıcı: "mail ile kimse uğraşmaz").
  - Düğmeye basınca hata bilgisi panoya kopyalanır (sürüm, cihaz/tarayıcı, ekran boyutu, oyun günü,
    konum/bina, son 5 JavaScript hatası) ve "mesajına yapıştır" denir.
  - Seçenekler: 1) Instagram'dan yaz (`https://ig.me/m/kampuslugames`), 2) TikTok
    (`https://www.tiktok.com/@kampuslugames`), 3) e-posta: `kampuslusupport@gmail.com`
    (konu "Kampüslü hata – vX.YY", gövde aynı bilgi).
- **Paylaşılabilir öğrenci kartı:** 1080×1920 görsel; oyunun fontu ve stili; karakter portresi, ad, bölüm,
  memleket, sıralama, yurt, kur (G3 sonrası), köşede @kampuslugames. Telefonda doğrudan paylaşım
  (Web Share), olmazsa indirme.
- **Yılbaşı:** 31 Aralık'ı 1 Ocak'a bağlayan gece kampüste havai fişek, 1–7 Ocak arası süsler.
  1–7 Ocak 2027 arasında yeni oyun başlatanlara "Kurucu oyuncu" rozeti (öğrenci kartında da görünür).

## G6 — Tanıtım içerikleri (Claude)
Okulun tanınan öğrencileriyle (influencer) tanıtım videoları: her biri için tek önden fotoğraftan piksel portre
ve ifade paketi, kendi sesleri, her videoda farklı metin ve tema. Kalıp: Zeynep Hoca reels'i (1080×1920,
oyun penceresi + konuşan portre + alt yazı, sonda 1 Ocak / ücretsiz / kampuslu.com.tr).
- ✅ Soner, Özge (19.12): açık dünya teması · reels 45 sn + iki hikâye kesiti.
- Sıradaki temalar: yurt hayatı ve KYK · yemekhane ve para · Stant Haftası ve kulüpler · gece kampüsü ve
  gizli yerler · yılbaşı lansmanı.
Oyun dosyasına dokunmaz.

## G7 — Son kontrol (29–30 Aralık)
- 19 Aralık · Astra-1 ek kontrolü. Chromium ve dokunmatik WebKit simülasyonunda 112 oyun günü, sekiz proje, iki son, bütünleme, tekrar ve kayıt yükleme denendi. v1.36 kaydında geçmiş notlar ve defter ilerlemesi korundu. Gerçek iPhone testi bekliyor.
- 19 Aralık · Astra-1 ön kontrolü. Chromium ve WebKit’te saat geçişi, test bağlantısı, 36 prolog senaryosu ve 12 günlük dönem geçişi denendi. SÖZ’de hazırlıklı, DİL’de hazırlıksız program yok. Eski kayıtların program eşlemesi, Fransızca hazırlık metinleri ve depolama izni olmayan tarayıcılarda açılış kilidi düzeltildi.
- 29–30 Aralık için açık kalanlar: son sürümle kontrolleri yenilemek, gerçek iPhone Safari’de denemek ve 30 Aralık akşamı kodu dondurmak.
- Lansman kilidi 1 Ocak 00:00'da açılıyor mu, test bağlantısı çalışıyor mu, ana sayfadaki geri sayım doğru mu.
- Eski kayıtlar yeni sürümde açılıyor mu.
- Prologun bütün yolları: 4 puan türü × hazırlıklı/hazırlıksız × yurt/ev × otobüs/uçak.
- Bir dönemlik simülasyon; farklı ekran boyutları; iPhone Safari.
- 30 Aralık akşamı kod dondurma; 31 Aralık'ta yalnızca kritik düzeltme.

## G8–G14 — Lansman sonrası
- **G8 Hikâye omurgası** · Astra-1, 19 Aralık. Kullanıcının seçtiği kayıp öğrenci hikâyesi **Eksik Kare** adıyla Ajanda’ya eklendi. Her lisans döneminde bir ipucu açılır. Sayfalar mezuniyet sonrasında da bulunabilir. Hazırlık G3’te kalır. Sekiz dönem, bütünleme ve tekrarlar ile iki hikâye sonu ayrı kaydedilir.
  - Astra-1 ek geliştirme · Dört sahne, iki yeni bulmaca, sekiz isteğe bağlı dönem projesi, sınıfa göre atölye ve sohbetler, arkadaşlık anısına bağlı veda ve tekrar oynanabilir kep töreni eklendi. LF.lisans8 içinde works, strips, selected ve stamps alanları kullanılır. createFriends içindeki Kışla hedefi ana binaya düzeltildi.
  - Uygulama yeri G5 sonrasındaki G8 bloğu ve paintBook içindeki sekme listeleri. G4 için temel newDay ve ekonomi satırları değişmedi. LF.lisans8 kaydında passed, read, solved ve end tutulur.
  - Kontrol için Ajanda → Eksik Kare → Rotayı göster. Dersler sekmesinden sınav binasına gidilir. Her dönem 12 gün, gerekirse 13. gün bütünleme var. Son geçen dönemin ertesi sabahı bir sonraki dönem başlar.
- **G9 Takvim olayları:** bahar şenliği, final haftasında kalabalık kütüphane, kar tatili duyurusu, kayıt yenileme.
- **G10 Yarı zamanlı iş:** kafelerde vardiya; ekonomiyle birlikte dengelenir.
  - G10 bloğu dosyanın sonunda. Kafe menüsünde G10.menu çağrılır. Ajanda → Yaşam üzerinden rota ve vardiya açılır. G4.receive ücreti cüzdana işler. Kantinle ortak günlük sınır LF.today.shift, yarım iş LF.today.cafe10 içinde tutulur.
- **G11 FSM yurdu iç mekânı:** kullanıcının verdiği krokiye göre.
  - G11 bloğu dosyanın sonunda. A–F sırasıyla 114, 118, 117, 53, 52, 54. 113 iki katlı sosyal tesis. Eski FSM kayıtları D Blok 101’e bağlanır. Kat konumu LF.fsm11, plan ve mobilyalar G11 içindeki build fonksiyonunda. Kart → FSM ile rota açılır. G12 için oda videoları bekleniyor.
- **G12 Yurt odaları ve oda eşyaları:** kullanıcının oda videoları gelince.
- **G13 Karsız kış ağaçları:** v1.27'deki mevsimlik ağaçlar bunu karşılıyorsa kapatılır.
- **G14 Çevrim içi mod:** uzun vade; sunucu gerektirir.

## G13 ve G15 (Claude) ✅
- **G13** v1.43: karsız kışta yapraklı ağaçlar çıplak dallı, her dem yeşiller yeşil. `tree127` sarmalandı (G13 bloğu).
- **G15** v1.44: dikey ekranda "Dikey oyna" seçeneği (tercih `kampuslu_dikey`), tabletlerde uyarı yok, Instagram/TikTok içi
  tarayıcı ipucu, yatayda HUD düğmeleri iPhone çentiği kadar içeri (`env(safe-area-inset-*)`). Ana ekrandaki sürüm yazısı `SURUM.v`'den gelir.

## G16–G21 — Lansmandan önce (19 Aralık'taki fikir listesinden)
Kod dondurma 30 Aralık akşamı; yetişmeyen görev Ocak'a kayar. Hiçbiri ilerlemeyi gerçek takvime bağlamaz.
- **G16 Kayıt kodu (Claude):** iPhone Safari, 7 gün Safari kullanımı boyunca girilmeyen sitenin depolamasını siler; ana ekrana
  eklenen uygulama muaftır. Yapılacak: duraklat menüsünde "💾 Kayıt kodu" (sıkıştırılmış metin olarak kopyala / yapıştırıp yükle),
  `navigator.storage.persist()` isteği, iPhone Safari'de ana ekrana eklenmemişse bir kez "Paylaş → Ana Ekrana Ekle" rehberi,
  Android'de yükleme düğmesi. Kabul: kod başka tarayıcıda aynı kaydı açar; bozuk kod mevcut kaydı bozmaz.
- **G17 Oyuncu sayacı (Claude):** çerezsiz bir sayaç (GoatCounter gibi). Olaylar: oyun açıldı, yeni oyun, seçilen bölüm,
  1./7./30. gün, özellik kullanımı (ring, kafe işi, Eksik Kare). Kişisel veri yok; Hakkında ekranına kısa gizlilik notu.
  Sayaç yüklenemezse oyun etkilenmez. Sayaç hesabını kullanıcı açar.
- **G18 Kampüs Tahmini (Claude):** telefonda "Tahmin" uygulaması. Tarihten türeyen tohumla herkes aynı noktayı görür, sunucu yok.
  Oyunun kendi çiziminden yakın çekim kare → mini haritada tahmin, 5 hak, her yanlışta uzaklaşma + mesafe/yön ipucu.
  Sonuç metni `Kampüslü #N 🟥🟨🟩 3/5` + paylaş. Günde bir bulmaca, seri sayacı, yalnız kozmetik rozet. #1 = 1 Ocak 2027.
- **G19 Davet linki (Astra-2):** "Arkadaşını kampüse çağır" → ad (16 karakter), görünüş, bölüm ve hazır mesajlardan biri
  `kampuslu.com.tr/oyna/#d=…` içine kodlanır. Linki açanın dünyasında davet eden karakter belirir: FSM yurdundaysa oda arkadaşı,
  değilse Ortabahçe'de bekler ve seçilen mesajı söyler. Serbest metin yok. En fazla 5 arkadaş, karşılıklı davet,
  "Oda arkadaşı" rozeti, kayıt `LF.davet19`. G14 çevrim içi moda ilk adım.
- **G20 Influencer karakterleri (Astra-1):** videosu çekilen her influencer gerçekte takıldığı yere karakter olarak konur ve
  4 ifadeli portresiyle konuşur. Özge YDYO'da günün İngilizce kelimesini sorar (G3 soru bankası). Bulana rozet,
  başarımlarda "Influencer avcısı". Her yeni videoyla bir karakter eklenir. Portreleri Claude, izin gelince
  `belgeler/portreler/` altına WebP olarak koyar. Ön koşul: influencer'ların oyunda yer alma izni.
- **G21 Odak modu (Astra-2, G19'dan sonra):** Merkez Kütüphane'de ya da Ajanda'dan 25/50 dk seçilir, karakter masaya oturur,
  sade sahne + sayaç. Sayfadan çıkılırsa "Selin Hanım seni uyardı" ve seri bozulur. Bitince küçük ödül (G4 ekonomisini
  bozmayacak kadar). Yetişmezse Ocak'taki final haftasından önce çıkar.

## G22–G32 — Lansmandan sonra (takvim sırasıyla)
- **Lansman haftası:** G22 kurucu hikâyesi (LinkedIn'de mezunlara, sponsorlara ve yatırımcılara ulaşır; metinleri Claude hazırlar) ·
  G23 Bölüm Kupası (G17'deki bölüm verisiyle haftalık paylaşım).
- **Ocak:** G24 Kampüs Efsaneleri (Instagram hikâye sorusuyla toplanır, katkı verenin adı görevde yazar) · G25 başlangıç ekranı
  canlı pencere (GitHub Actions saatlik `veri/hava.json`, YTÜ menüyü yayımlıyorsa `veri/menu.json`; oyun içi takvime dokunmaz) ·
  G26 kedi atlası (takipçilerden fotoğraf + ad; ör. 1000 oyuncu = 10 kg mama) · G27 gerçek sesler (5 sn döngüler) ·
  G28 Hokka iş birliği (vardiyayı bitirene tarihe göre her gün değişen kupon kodu).
- **Bahar dönemi:** G29 gerçek konum (3 sabit noktayla GPS → harita; konum telefondan çıkmaz) ·
  G31 çıkartmalar ve bir kulüple ortak gerçek stant.
- **Yaz:** G32 tercih dönemi kampüs turu (Temmuz–Ağustos, YKS adayları için; YÖK verisi zaten oyunda).
- **Uzun vade:** Talebe göre diğer okullar.

## G33 — Yıldız Kampüsü ve Yıldız Parkı (Astra-1)
- **G40 güncellemesi:** Ayrı çizim ve arayüz kalktı, Yıldız ve koru Davutpaşa motorunda. Güncel yapı G40 bölümünde.
- Arda’nın isteğiyle lansmana alındı. Oyun adı aynı. Ajanda → Bugün → Yıldız’a git. İki yönlü ring ve aktarma ücretsiz. Yolculuk süreleri oyun içi tahmin. Parka Saray yolu ya da Yıldız Parkı düğmesiyle geçilir.
- Ana betikte G39 sonrasındaki G33 bloğu. Kampüs ve park ayrı çizilir. Arda’nın dört uydu görüntüsü ve © OpenStreetMap katkıda bulunanlar, ODbL 1.0 (https://www.openstreetmap.org/copyright) referans alındı. Kuzey yukarı. Park ölçeği sıkıştırıldı. Durak, kapılar, bazı bağlantılar ve iç mekânlar oyun için uyarlandı.
- `LF.yildiz33` konum, oda, ziyaretler, atölyeler, 12 sır ve taç bilgisini tutar. Davutpaşa’daki `P` ve hücre kimlikleri ayrı. Çok oyunculu oda Davutpaşa ile sınırlı. Yıldız için ileride G14 ağ mesajlarına bölge ve iç mekân eşlemesi eklenebilir.
- G39 geçici bekleme kilidi kalktı. YDYO Davutpaşa’da, Makine, Mimarlık ve Gemi İnşaatı lisansı Yıldız’da. KVKO doğrudan lisansa başlar. Eski `hz='yildiz'` kayıtları `migrate` ile lisansa döner. G3 program verisi, G39 İİBF konumu ve Sanat ve Tasarım eşlemesi korunur.
- G33 dışında karakter ekranı, ana döngü, ortak yoklama ve ihtiyaçlar (`lessons33`, `needs33`), G3 sınav konumu, arkadaş yakınlığı, G8 fakülte izi ve G39 geçici kilit bölümü güncellendi.
- Kontrol için KVKO seç, Ajanda’dan Mimarlık’a git, ders ve sınavı dene. Parkta 12 izi bul, kayıt aç ve geri dön. Hazırlıktan Makine’ye geçişi ve bir Davutpaşa programının 41AT girişini de denetle.

## G40 — Yıldız ve koru Davutpaşa motorunda (Claude)
- Astra-1 başlattı, Astra-2 inceledi, Arda'nın isteğiyle tamamı Claude'a devredildi. G41 bulguları uygulandı (belgeler/G41.md).
- **Dünya:** G33'ün `campusGeo` ve `parkGeo` verisi (© OpenStreetMap katkıda bulunanlar, ODbL) Davutpaşa ızgarasının altına, yeni satırlara eklendi (`Y40`). `GW` aynı (1806), Davutpaşa satırları 0–1333, Yıldız ve koru 1374 sonrası. Eski hücre numaraları ve 0–139 arası bina numaraları değişmedi; Yıldız binaları 140'tan başlıyor. Ölçek Davutpaşa'yla aynı: 1,03 hücre/m. Koru, G33'teki sıkıştırılmış ölçeğiyle ayrı bölge.
- **Motor:** G33'ün ayrı çizimi, ayrı arayüzü, tuşları ve dokunma katmanı kalktı. Yıldız'da Davutpaşa'nın çizimi, dokuları, ağaç ve lambaları, yön tuşları, joystick, dokunarak yürüme, koşu, yakınlaştırma, mini harita, büyük harita, rota (`WP`), iç mekânlar, NPC'ler, hava ve gece kullanılır. Büyük harita yalnızca bulunduğun bölgeyi gösterir.
- **Kurallar (G33 bloğu):** ring ve aktarma (ders/sınav uyarısıyla), park geçişi (Palanga kapısı), 12 sır ve taç, atölyeler, kütüphane, bölüm dersleri ve yoklama (ders binası artık gerçek bina: `s.b`), Ajanda → Bugün → Yerler / İpucu, Davutpaşa A Kapısı'nda Yıldız ringi, çok oyunculu oda Davutpaşa ile sınırlı.
- **Kayıt:** konum artık `P` ile kaydedilir. v1.62–1.63 kayıtlarında `LF.yildiz33` içindeki eski konum bir kez dünya konumuna çevrilir (`g40:1`), ziyaretler, atölyeler, sırlar ve taç korunur.
- **G41'den uygulananlar:** "Barbaros girişi · Ring", "Palanga kapısı", "Yıldız Parkı yolu" (Saray adı kaldırıldı), "Orta Bahçe", "Tarihî Rektörlük Binası", "Şehzade Köşkleri Bahçesi" etiketi; Malta ve Çadır köşkleri restorasyon nedeniyle kapalı (içeri girilmez, önünde soluklanılır). Ring durağının gerçek yeri hâlâ kaynaksız.
- **Yerinde düzenlemeler:** ana döngüdeki `G33.frame` erken dönüşü silindi; köprüler için bir `bridge` çizgi satırı; Yıldız'da ağaç yoğunluğu; `Kampus128` erişim taramasına Yıldız ve koru tohumları.
- **NPC sözleri:** Yıldız'da Davutpaşa'ya özgü yer adı geçen G37 sözleri atlanır; Şevket Sabancı genel kütüphane sözlerini alır.
- **v1.65 düzeltmesi (Arda'nın bildirimi):** Rehberin 3/3 adımı açıkken Yıldız'a giden hazırlık öğrencisinde ring menüsü kapanmıyordu. Sebep: rehber mor rotayı her karede yeniden istiyor, `goClass` ise öbür kampüste ring menüsünü açıyordu; ✕ ile kapanan menü bir sonraki karede yeniden açılıyordu. Artık `guideRoute126` ders öbür kampüsteyse menü açmadan rotayı bulunduğun kampüsün ring durağına çiziyor; `travel()` başka bir pencere açıkken açılmıyor.
- **v1.66 (Arda'nın isteği): tabelalarda yazı tipi yok.** Dünya ve iç mekân çizimlerine `fillText` ile yazılan bütün yazılar kaldırıldı: Yıldız ring tabelası (yerine piksel yıldız), YDYO, ring durağı ve araç yazıları, yurt, spor salonu, Route 95, Kayıntı, ATM, market, bisiklet istasyonu, kulüp standları, açık/kapalı levhası (renk kaldı), yurt içi levhaları. Levhalar ve renkler duruyor. **Kural:** dünya çizimlerine yazı tipiyle yazı yazılmaz; ad gerekiyorsa sol üstteki yer adı, harita etiketi veya net arayüz etiketi kullanılır. Görsel varlıklara piksel olarak çizilmiş harfler (yoldaki DURAK yazısı gibi) bu kuralın dışında.
- **Test:** `python3 araclar/g40_test.py` (Playwright). Astra-2'nin `g40-kontrol.cjs` aracı kaldırılan G33 iç işlevlerine bağlı olduğu için silindi.

## G14 — Oda sistemi (Claude)
- Kullanıcı kararı (20.12): genel sunucu yok. Oda kuran telefon ev sahibi; diğerleri WebRTC ile doğrudan bağlanır (PeerJS 1.5.5, MIT, dosyanın sonunda ayrı script).
- Tanışma PeerJS'in ücretsiz bulut servisiyle (`G14_SIG=null`). Mobil veride bağlantıların bir kısmı TURN olmadan kurulamaz; ileride ücretsiz bir TURN `G14_ICE`'a eklenebilir.
- Mesajlar: hi/liste/j/l/s(konum)/e(emoji)/p(puan)/bye/kapat/dolu. Ev sahibi çıkınca oda kapanır. Üyeler NPC listesinde `n.oda` ile, aynı yer/katta görünür.
- Test: yerel PeerServer ile iki tarayıcı (katılma, görünme, konum, emoji, çıkma, kapanma, olmayan kod) ✓. Gerçek ağda arkadaşlarla denenmeli.

## G37 — NPC ve ring sözleri (Claude)
- Havuzlar `G37` nesnesinde: `genel` + saat (sabah/ogle/aksam/gece), hava (yagmur/kar/karyer/sis/bulut/gunes), mevsim, olay (`ev_*`) ve yer (`yer_*`, NPC'nin yakınındaki kapı/POI/duraktan) havuzları. Ring/otobüs için `BCH`'ye `ring`, `iett`, `gece`, `sis` havuzları eklendi.
- Tekrar etmeme: görülen sözlerin izi `kampuslu_soz`'da (en fazla 2500). Seçim önce görülmemiş söz kalan havuzlardan yapılır; hepsi görüldüyse en eskisi gelir. Kayıt kodu (G16) bu anahtarı taşımaz.
- NPC balonları arasında en az 3 sn (`G37_ARA`); binanın içindeyken ve ringdeyken dışarıdaki yayalar konuşmaz. Influencer (`n.g20`) ve oda üyeleri (`n.oda`) rastgele söz söylemez. Şoför sözleri her zaman şoför havuzundan gelir.
- Kütüphaneler (kullanıcı, 20.12): cam bina (FSM ve Gülbahar yurtlarına yakın) Merkez Kütüphane; aşağıdaki İlhan Varank Kütüphanesi'nin başka adı yok. Oyundaki adlar doğru. Selin Hanım ve Pamuk sözleri yalnızca İlhan Varank'ta (`yer_ilhan`), cam bina sözleri Merkez Kütüphane'de (`yer_merkezkut`), ortak sözler ikisinde de.
- Yeni söz eklerken: NPC balonu en fazla 44, ring satırı en fazla 50 karakter. Ring dışı havuzlara "ring/Kemal Abi", ring havuzlarına kart/bakiye sözü yazılmaz (ring ücretsiz).

## G38 — Kampüs ilişkileri: isimler, bölüm ve yönelim (Claude)
- İsimler: voleybolcu Selin → Nehir, kafeci Zeynep → Nazlı (kayıtlar sıra numarasıyla tutulduğu için ilerleme bozulmaz). Ece'nin bölümü Mimarlık → Fizik (Mimarlık Fakültesi Yıldız Kampüsü'nde).
- Kullanıcı kararı (20.12): bazı karakterler aynı cinsiyetten ilişkiye de açık olsun, rastgele seçilsin, başta hiçbir yerde görünmesin; ilişki ilerleyip oyuncu gerçekten istediğini gösterince karakter tercihini kendisi söylesin.
- Uygulama: her yeni oyunda rastgele 2 kız ve 2 erkek karakter `LF.kalpler36.acik` listesine girer (kayıtta saklanır, hiçbir ekranda gösterilmez). Karakterlerin cinsiyeti `CINS38` dizisinde.
- Aynı cinsiyetten oyuncu, yakınlık 20'ye ulaşınca "Hoşlandığımı söyle" diyebilir. Karakter listedeyse sevindiğini söyler ve normal akış başlar (`EVET38`). Değilse nazikçe tercihini söyler, dostluk sürer, bir daha yakınlaşma düğmesi çıkmaz (`HAYIR38`, `r.yok`).
- Aynı cinsiyetten karakterler ilk adımı kendiliğinden atmaz. NPC'ler arası çiftler hep farklı cinsiyetten kurulur ki kimin açık olduğu ele verilmesin. Cinsiyetini "Belirtmek istemiyorum" seçen oyuncuda kısıt yok.
- Eski kayıtlar: aynı cinsiyetten süren bir ilişki varsa o karakter listeye zorunlu girer, ilişki bozulmaz. Sürüm notlarına bilerek yazılmadı (sürpriz kalsın).

## G39 — Bölümler yerli yerinde (Claude)
- **G33 güncellemesi** Aşağıdaki ilk sürümün geçici Yıldız modu ve KVKO kısıtlaması kalktı. Güncel akış G33 bölümünde.
- Kaynak: YÖK tercih kılavuzundaki fakülte konumları (univeriler.com özeti). Beşiktaş (Yıldız Kampüsü): Makine Fakültesi (Makine, Mekatronik, Endüstri), Gemi İnşaatı ve Denizcilik Fakültesi, Mimarlık Fakültesi. Diğer fakülteler Esenler (Davutpaşa).
- Kullanıcı kararı (20.12): bu bölümler seçilebilsin, hazırlık yılı Davutpaşa YDYO'da oynansın (kullanıcı doğruladı: tüm bölümler hazırlığı Davutpaşa'da okuyor). Hazırlık bitince (muafiyet ya da kur sonu) oyuncu "Yıldız modu"na geçer: `GAMECFG.bolum=0`, `LF.hz='yildiz'`, dönem/ders/sınav açılmaz, Ajanda ve Dönem ekranı "Bölüm · Yıldız Kampüsü" kartını gösterir.
- Hazırlığı olmayan Yıldız programı (Kültür Varlıklarını Koruma ve Onarım) karakter oluşturmada "yakında" diye kapalı. Fakülte başlıklarında "· Yıldız Kampüsü" yazar.
- Eski kayıtlar: Yıldız bölümünde ders gören kayıt açılışta Yıldız moduna alınır ve bir kez bilgilendirilir.
- Sanat ve Tasarım dersleri İnşaat Fakültesi binasında (Ekim 2026'da güvenlik gerekçesiyle Taş Bina'dan taşındı; Evrensel, 17.10.2026). Matematik Mühendisliği zaten Kimya-Metalurji'deydi (G3), değişmedi.
- Kampüs ilişkileri: Eren → Kimya Mühendisliği, Nehir → Rehberlik ve Psikolojik Danışmanlık (ikisi de Davutpaşa'da).
- İİBF binası (20.12): Google Haritalar'daki İİBF konumu (41.02945, 28.89249), YDYO, Eğitim, Spor Salonu ve Ortabahçe ile kurulan konum eşlemesinde (ölçek ~1,03 kare/m, dönüş ~38,5°, hata ~10–50 m) kuzey uçtaki adsız, avlulu büyük binaya düşüyor (oyun verisinde girişi olan bina, `G39_IIBF`). Ad, "İİBF" etiketi ve İİBF dersleri oraya taşındı; eskiden "Blok B"deydi. Aynı eşleme Yeni Kütüphane'yi (oyunda "Merkez Kütüphanesi") 14 kare hatayla doğruluyor; A1–D2 binaları Teknopark blokları.

## Kullanıcıdan beklenenler
- G12: oda videoları.
- Doku paketleri (kardeş): A101 doğu cephesi vitrinleri (G2), yılbaşı süsleri ve havai fişek (G5).
- G17: ücretsiz sayaç hesabı ve gizlilik notunun onayı.
- G20: influencer'ların oyunda karakter olarak yer alma izni.
- G22, G28, G31: LinkedIn yazısı, Hokka görüşmesi, çıkartma baskısı (metinleri Claude hazırlar).
- G24, G26, G27: Instagram'dan efsane ve kedi fotoğrafı toplama, kampüste ses kayıtları.

## G36 — Kampüs ilişkileri (Astra-2)

- Ajanda → Arkadaşlar → İkimiz. İlk dört sıra sabit, sekiz yeni kişi ve ilk yüklemede eski kayıtlara varsayılanlar. İlerleme LF.kalpler36 içinde, çevrim içi odalara gönderilmez.
- Ana kod ilk oyun betiğinin sonunda, G11 sonrasında. Diğer bağlantılar 41AT koltuğu, arkadaş programı ve görünümü, mesajlar, Ajanda düğmeleri ve Eksik Kare kep sahnesinde. G3 gün geçişi değişmedi.
- Test yolu. Yüz yüze konuşup 20 yakınlığa ulaş, ilk adımı at veya ertesi günü bekle. İki farklı gün buluş, birinde özel hikâyeyi seç. Arkadaş kalmayı, ayrılığı ve aynı kayıtta buluşma planına dönmeyi de dene.
- Yerel Node ve Canvas simülasyonunda 12 rota, 36 sohbet, 38 günlük sosyal çevre, prolog ve kampüse iniş, eski kayıt geçişi, enerji ve ders engelleri kontrol edildi. Özel buluşmaların 24 farklı ertesi gün yanıtı, arkadaş profilleri arasında geçiş ve staja çıkan karakterin yanıt gelmese de iki gün içinde dönüşü kayıt yüklenerek denendi. Fiziksel telefonda dokunmatik kontrolü ayrıca yapılmalı.

## G42 — Kampüs sesleri

- Astra-1, Arda’nın isteğiyle Astra-2’den devraldı. Arda’nın talebi üzerine 1.68 tabanlı [ara kayıt](https://github.com/ardavte/kampuslu/tree/devir/G42) yedeklendi. G27 saha kayıtları ayrı.
- `oyna/index.html` içinde G33 sonrasındaki G42 aynı ses bağlamını ve 90 ms müzik zamanlayıcısını kullanır. Araç yönü, mesafe, hız, kabin, doğa, kalabalık, gölet, iç mekânlar ve zemin sesleri eklendi. Ayarlar’da Ambiyans, Araçlar ve Adımlar ayrı tutulur.
- Ara kayıt denemesinde Chromium’da 41AT, gölet ve yağmur, iç mekânlar, sağ-sol ve uzaklık, sessize alma, adım, arka plan, 80 bölge geçişi ve ayar kalıcılığı geçti. WebKit’te adım kontrolünde `lastStep` sıfır kaldı. O sırada diyalog ve duraklama durumunu incele. Testler 1.67 üzerinde başladı. 1.68’in 32 yönlü otobüsleri korundu, birleştirmeden sonra testleri yinele.

## G43 — Kampüs müzikleri

- Astra-1 · 20.12.2026 · 10 özgün tema, 240 ölçü. Mevsim sırasıyla Erguvan Avlusu, Çınar Gölgesi, Kışla Merdivenleri, Gölette İlk Kar. Karsız kış günlerinde de takvim geçerli. Açılış ve ulaşımda İlk Durak, ders ve sınavlarda Kenar Notları, şenlikte Ortabahçe Valsi, ilişkilerde İki Kişilik Bank ve Gönderilmemiş Mektup, mezuniyette Son Fotoğraf.
- Saat, hava, hazırlık ve lisans dönemi, yakın arkadaş ve ilişki evresi tempo, eşlik, solist ve ses düzeyini etkiler. G8 sahnesinde yalnız mezuniyet kep temasını açar. G42 ile aynı AudioContext ve 90 ms zamanlayıcı, ayrı müzik çıkışı. Kayıt şeması değişmedi.
- Çalgılar [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) (CC0, Versilian Studios, piyano Simon Dalzell / Ivy Audio). Kısa piyano, çello ve flüt kayıtları ile sentez çan tek dosyada. MP3 açılamazsa aynı notalar sentezle çalınır.
- Playwright ile `node araclar/g43_test.cjs chromium` ve `node araclar/g43_test.cjs webkit`. Müzik ve ambiyans birlikte değiştiğinde G42 testlerini de çalıştır. Uygulama dışında test için kayıtlı oyun gerekmez.

## G45 — Bisiklet ve scooter kullanan öğrenciler (Claude, Astra-2'den alındı)

- 20.12 21:05 · Arda'nın isteğiyle G45 Claude'a geçti. **Astra-2:** elinde yayınlanmamış G45 işi varsa canlıya gönderme; `python3 araclar/yayinla.py devret G45 Claude "Yapılan… Kalan… Nasıl test edilir…"` ile devir dalına koy, Claude birleştirir. Yoksa bir şey yapmana gerek yok.
- Kapsam: öğrenciler BisiKampüs istasyonundan bisiklet ya da scooter alır, sürer, başka bir istasyona bırakıp yürümeye devam eder. Sürüşte karakterin kendi görünümü (saç, kıyafet) korunur, sürücü katmanları (v1.23) üstüne oturur.

## G53 — Karakter tasarımı 2.0 (Claude)

- 22.12 · v1.80. Arda'nın isteğiyle karakterlerin tamamı yeniden çizildi. Resim dosyası yok; oyundaki çizim ve portre aynı görünüm seçeneklerinden kodla çıkıyor. Eski portre atlası (PORIM), K8 atlası ve Zeynep Hoca resim paketi kaldırıldı; `araclar/g47/` artık kullanılmıyor.
- **Karaktere dokunacaksan** `araclar/g53/OKU.md` ile başla. `oyna/index.html` içindeki `G53` bloğunu elle düzenleme, `araclar/g53/` içindeki dosyayı düzenleyip `python3 araclar/g53/yaz.py` çalıştır.
- Yeni isimli karakter: `kunye.js`'e bir satır, konuşacaksa `porKim` listesine bir satır. Portresi, ifadeleri ve konuşma hareketi kendiliğinden gelir.
- Kulaklık: görünümde `phones:true` ya da `phones:'#renk'`. Sekiz yönlü çizimde, portrede, bisiklette ve öğrenci kartında kendiliğinden görünür.
- Kural: başörtülü karakterde kol ve bacak hep kapalı; kod bunu kendisi uyguluyor, sınaması var.
- `g52_test.cjs` haritada oyuncunun tam üstüne dokunduğu için ara sıra düşüyordu (0 m'lik hedef anında "vardın" olup siliniyor); dokunma noktası yana alındı.

## G50 — Kulaklık modu (Claude, Astra-2'den alındı)

- 22.12 · v1.81. Arda'nın isteğiyle G50 Claude'a geçti. **Astra-2:** depoda G50 dalı yoktu, iş sıfırdan yapıldı ve bitti; elinde yarım bir şey varsa canlıya gönderme.
- Telefon › Kulaklık ekranından takılıp çıkarılır, kayıtta `LF.kulaklik` olarak durur. Kod betiğin sonundaki `G50` bloğunda.
- **Yeni ses eklersen:** kampüste duyulan her ses `AC.destination` yerine `G50.yol(AC)`'ye bağlanmalı, yoksa kulaklıkta boğuklaşmaz. Müzik (`MG`) ve arayüz sesleri (`SG`) eskisi gibi kalır. `G50.takili()` takılıysa `true` verir.
- Konuşmalar: yoldan geçenler boğuk, diyalog açıkken net. Odadaki arkadaşa konum mesajındaki `kl` alanıyla gider; eski sürümdekiler etkilenmez.
- Yanında düzeltildi: Konuşmalar ses ayarı ekrana ilk dokunuşta tam sese dönüyordu.
- Sınama: `node araclar/g50_test.cjs [chromium|webkit]`

## G54 — v1.82 baştan sona test (Claude)

- 24.12 · Telefon ekranında yeni oyuncu gibi oynandı: prolog (6 farklı bölüm/memleket/ekran), ilk 3 gün (İYS'yle muaf ve hazırlıklı), ders, ring, yemekhane, Yıldız ve park, oda, kayıt kodu, v1.30–v1.81 arası 9 sürümün kaydı.
- Düzeltmeler kodda `G54` ile işaretli: `inYeri54` (ringde İn düğmesi), `durakKenar54` ve `D54` (durakta kilitlenen ring, yüz yüze gelen yaya), `mkRoute` (yoldan uzak durak işareti), `g14Hata` ve `G14_NABIZ` (oda bağlantısı).
- Oda: karşı taraftan 90 sn ses gelmezse ayrılmış sayılır. Oda açıkken tanışma servisi koparsa oda kapanmaz, yeniden bağlanır.
- Yapılamadı: gerçek iPhone, gerçek mobil ağda oda. G7'de denenmeli.

## Devir notları
- **G42** · 20.12 · Astra-1 · `devir/G42`
  Astra-1 devam ediyor. Çalışma kesilirse ve Arda devrederse Claude, temiz ana dalda `python3 araclar/yayinla.py devral G42 Claude` ile devam edebilir. Ayrıntılar yukarıdaki G42 bölümünde. Playwright ile `node araclar/g42_test.cjs chromium` ve `node araclar/g42_test.cjs webkit` çalıştır. Sonrasında prolog, kampüse iniş ve sesleri dene. Bitirirken ortak yayın aracını kullan.
- **G41** · 20.12 04:00 · Claude · dal: `devir/G41`
  Yapılan — 12 yapının kaynak kimlikleri ve koordinat tablosu hazır. Kalan — Claude, G40 ile paralel olarak bina ve kapı konumlarını bağımsız kaynaklardan doğrula, eksik yapıları da yaz. Sadece belgeler/G41.md üzerinde çalış. Test — Ajanda → Bugün → Yıldız’a git.
- **G40** · 20.12 04:12 · Astra-2 · dal: `devir/G40`
  Arda’nın isteğiyle G40’ın tamamı Claude’a devredildi. Astra-2 durdu. Yapılan: v1.63 incelemesi ve testler. Kalan: Yıldız ile korunun Davutpaşa motoruna, haritasına, kontrollerine, ölçeğine ve kayıtlarına taşınması, G41 bulgularının uygulanması. Oyun kodu değişmedi. Devir dalındaki belgeler/G40.md ve araclar/g40-kontrol.cjs dosyalarını kullan. Devralma: python3 araclar/yayinla.py devral G40 Claude

## G69 — Gün sonu "Yarın" kartı
- Sebep (Arda, 29.12): oyunda oyuncuyu ertesi güne bağlayan bir şey yoktu. Gün özeti yalnız sayıları gösteriyordu, telefonda "Yeni güne başla" düğmesi de ekrana sığmıyordu.
- Kart en çok üç satır gösterir: sınav ve sonuçlar, ilişki, sıradaki arkadaş bölümü, girişim, Eksik Kare ipucu, etkinlik, kar, ilk ders. Her türden bir satır, en az birinde bir arkadaş.
- **Kural:** kart yalnız gerçekten olacak şeyi söyler. Yeni satır eklenirse `araclar/g69_test.cjs` içindeki `denetle` de genişletilir (ertesi sabah doğrulanır).
- Arkadaş cümleleri G69 `MERAK` içinde, anahtar G57 bölüm adıdır. Senaryoya bölüm eklenir ya da adı değişirse cümlesi de eklenir; yoksa genel bir cümle çıkar. **Ayazağa'nın 36 bölümü şimdilik genel cümleyle görünür.**
- Başka bloklarda küçük ekler: G8 `bekleyen`, `names`, `label` verir; girişim satırı G30 içinde `yarin()`. Kar tahmini bir kez çekilir, ertesi sabah aynısı gelir. Kayda yeni alan yazılmaz.
- Sınama: `node araclar/g69_test.cjs`, Ayazağa için `OYUN=ayazaga`.

## G71 — Optimizasyon
- **Büyük dosyayı index.html içine gömmeyin.** Menü ve günlük resimleri `oyna/manzara/*.webp`, çalgı kaydı `oyna/calgi.mp3` olarak ayrı durur ve gerekince iner. Sayfa 4,8 MB'tan 2,7 MB'a, ilk ziyaretteki indirme 8,6 MB'tan 1,7 MB'a indi.
- `oyna/sw.js`: sayfanın tek kopyası tutulur; manzara ve çalgı `kampuslu-ek1` önbelleğinde sürümden bağımsız kalır. Bu dosyalardan biri değişirse adı da değişmeli ya da `ek1` → `ek2` yapılmalı (Ayazağa aynı adı kullanır).
- `KLT`: 38 karenin altında çözünürlük 3 → 2 → 1,5 → 1 iner; kazanç yoksa geri döner ve kilitlenir (`kampuslu_kalite`).
- `pfPath`: hedef kapalı bölgedeyse kısa bir geri yayılmayla hemen anlaşılır; rotalar değişmedi (204 rota eskisiyle birebir aynı).
- `isinBina`: büyük binaların içi oyuncu yakında dururken hazırlanır; YDYO yükleme ekranında hazırlanır.
- Denenmeyen: gerçek iPhone ve eski Android.
