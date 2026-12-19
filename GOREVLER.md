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
| G2 | Harita: 41AT girişi + Store ve Route 95'in A101 binasına taşınması | 🔵 çalışılıyor | Astra-1 | "kampüs girişi" bölümü, IETT rotası, "21: Store + Route 95" bölümü, kampüs verisi (bina 40 ve 72), kapılar · ekleme yeri: değiştirilen harita bölümlerinin içi |
| G3 | Bölümler, sıralama, hazırlık, İYS/SBS, kurlar | ✅ bitti | Claude | ders yoklama döngüsüne tek koşul (s.exam); geri kalanı yeni blokta sarmalayıcılarla · ekleme yeri: "// Erguvan • 16 × 32 hücreler" satırının hemen önü |
| G4 | Ekonomi dengesi | ✅ bitti | Astra-2 | newDay içindeki +150₺ ve harçlık metni, beginCampusDay içindeki burs, fiyatlar, yeni dükkân · ekleme yeri: dosyanın en sonu (`</script>` satırının hemen önü) |
| G5 | Lansman paketi: hata bildir, öğrenci kartı, yılbaşı ve rozet | ✅ bitti | Claude | duraklat menüsü, telefon Kart uygulaması, gece efektleri · ekleme yeri: G3 bloğunun hemen arkası |
| G6 | Tanıtım içerikleri: geri sayım gönderileri, oynanış videosu | ⚪ bekliyor | Claude | oyun dosyasına dokunmaz |
| G7 | Son kontrol ve kod dondurma (29–30 Aralık) | 🔵 çalışılıyor | Astra-1 | sadece hata düzeltmeleri |
| G8 | Hikâye omurgası: hazırlık → 1–4. sınıf → mezuniyet | ✅ bitti | Astra-1 | dönem/hikâye akışı |
| G9 | Takvim olayları: bahar şenliği, final haftası, kar tatili, kayıt yenileme | ⚪ lansman sonrası | – | takvim ve olaylar |
| G10 | Kafede yarı zamanlı iş | ⚪ lansman sonrası | – | kafe iç mekânları, ekonomi |
| G11 | FSM yurdu iç mekânı (krokiye göre) | ⚪ lansman sonrası | – | bina iç mekânları |
| G12 | Yurt odaları ve oda eşyaları | ⚪ lansman sonrası | – | yurt iç mekânları, ekonomi |
| G13 | Karsız kış ağaçları | ⚪ lansman sonrası | – | ağaç çizimi |
| G14 | Çevrim içi mod | ⚪ uzun vade | – | – |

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
- **Kod:** `// ===== kampüs girişi: 41AT'nin geldiği Yıldız Cd., göbek (havuzlu) ve yaya köprüsü =====` bölümü.
- **Sorun:** Bu bölüm 41AT'nin kampüse girdiği yolu çizerken kampüsün içindeki sağlam yolun üstüne de çiziyor ve
  onu bozuyor. Dışarıdaki yolun dokusu içerideki yollarla uyuşmuyor.
- **İstenen:**
  - Giriş yolu yalnızca kampüs dışında kalan hücrelere çizilsin (`T==0`). İçerideki yol ve kaldırım
    hücrelerine (`T==10` asfalt, `T==11` kaldırım/patika) dokunmasın.
  - Dışarı çıkan yol içerideki yollarla **aynı dokuda** olsun: aynı asfalt, kaldırım ve şerit çizgileri;
    birleştiği yerde kesinti ya da dikiş görünmesin.
  - Yerleşim uydu görüntüsündeki gibi: Yıldız Caddesi, havuzlu göbek (dönel kavşak), yaya köprüsü.
    Uydu görüntüsü kullanıcıda; gerekirse isteyin.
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
- ✅ Soner (19.12): açık dünya teması · reels 45 sn + iki hikâye kesiti.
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
- **G11 FSM yurdu iç mekânı:** kullanıcının verdiği krokiye göre.
- **G12 Yurt odaları ve oda eşyaları:** kullanıcının oda videoları gelince.
- **G13 Karsız kış ağaçları:** v1.27'deki mevsimlik ağaçlar bunu karşılıyorsa kapatılır.
- **G14 Çevrim içi mod:** uzun vade; sunucu gerektirir.

## Kullanıcıdan beklenenler
- G12: oda videoları.
- Doku paketleri (kardeş): A101 doğu cephesi vitrinleri (G2), yılbaşı süsleri ve havai fişek (G5).

## Devir notları
