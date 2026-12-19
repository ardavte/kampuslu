# G3 şartnamesi — Bölümler, sıralama, hazırlık, İYS/SBS, kurlar

Kaynaklar: YÖK Atlas 2026 (YTÜ, İstanbul, devlet, örgün; 63 kayıt, KKTC uyruklu 7 kontenjan oyunda yok)
ve YTÜ Yabancı Diller Yüksekokulu (YDYO) sayfaları. Veri: `belgeler/yok_programlar.json`.

## 1. Kullanıcının kuralları (değiştirilmez)
1. SAY / EA / SÖZ / DİL ayrımına dikkat edilir. YTÜ'de TYT hariç her puan türünde bölüm var.
2. Oyuncu hangi bölümü seçerse o bölüme girer. Gösterilen sıralama o bölüme uygun olur: bölümün başarı
   sırasının **±1.500** aralığında rastgele.
3. İngilizce (%100) ya da İngilizce %30 olan **her bölüm hazırlıkla başlar.** Türkçe bölümler hazırlıksız başlar.
4. Oyuncu geldiği ilk gün **İYS'ye (hazırlık atlama sınavı)** girebilir; bu **isteğe bağlıdır, oyuncuya sorulur.**
5. **SBS (seviye belirleme; YDYO'daki adı DBS) zorunludur.**
6. Gerçek sınavlarda dinleme/konuşma bölümleri var ama oyunda sınavlar **biraz zor, 10 soruluk testlerdir.**
   Yerleştirme ve muafiyet bu teste göre yapılır.
7. **Sonuçlar sınavdan 1 gün sonra açıklanır.**

## 2. Bölüm seçimi
- 56 program, fakültelere göre gruplanmış. Aynı bölümün İngilizce ve %30 İngilizce hâlleri **ayrı seçenek**
  (sıraları farklı; ör. Endüstri Müh. İngilizce 15.016, %30 hâli 17.327).
- Oyundaki mevcut listede düzeltilecekler:
  - **Matematik Mühendisliği** oyunda Fen-Edebiyat altında; doğrusu **Kimya-Metalurji Fakültesi**.
  - **İç Mimarlık** YÖK listesinde yok → seçimden çıkar.
  - **"Diğer"** (sıralaması yok) ve **"Hazırlık (YDYO)"** seçenekleri kalkar; hazırlık artık bölümün diline
    göre kendiliğinden belirlenir.
- Eski kayıtlarda (save) bölüm adı/indeksi değişeceği için geçiş kodu gerekir.

## 3. Sıralama, puan ve sonuç ekranı
- Sıra = seçilen programın `sira` değeri ± 1.500 içinde rastgele (alt sınır 1). Oyun başında bir kez üretilir,
  kayıtta saklanır.
- Puan, aynı puan türündeki programların (sıra, puan) noktalarından doğrusal ara değerle bulunur (sıra
  küçüldükçe puan büyür), böylece sıra ile puan tutarlı olur.
- Sonuç ekranında: puan türü, o türün puanı, başarı sırası. TYT neti her zaman; ikinci net türe göre:
  SAY → AYT (Matematik + Fen), EA → AYT (Matematik + Türk Dili ve Edebiyatı-Sosyal Bilimler 1),
  SÖZ → AYT (Türk Dili ve Edebiyatı-Sosyal Bilimler 1 + Sosyal Bilimler 2), DİL → **YDT**.

## 4. Gerçek YDYO sistemi (referans)
**Kurlar** — DBS/SBS sonucuna göre yerleştirilir. Dersler: Main Course, Dinleme & Konuşma, Okuma, Yazma.

| Kur | Güz | Güz saat/hafta | Bahar | Bahar saat/hafta |
|---|---|---|---|---|
| P1 | A1 → A2 | 20 | A2+ → B1 | 20 |
| P2 | A2 → A2+ | 20 | B1 → B1+ | 20 |
| P3 | A2+ → B1 | 20 | B1+ | 16 |
| P4 | B1 | 12 | B1+ | 12 |

- Güz programını tamamlayamayanlar baharda **tamamlama programına** devam eder: P1 → P1E (A2/A2+),
  P2 → P2E (A2+/B1), P3 ve P4 → P3E (B1/B1+); hepsi haftada 20 saat.
- **İYS** yılda üç kez: Eylül, Ocak, Haziran.
  - Eylül İYS iki aşamalı. 1. aşama: Use of English + Reading; 60 üzerinden 30'un altında kalan, DBS puanına
    göre kura yerleştirilir. 2. aşama: Listening + Writing. Toplam 100 üzerinden 60 ve üzeri bölüme geçer;
    59 ve altı kura yerleştirilir.
  - Ağırlıklar: Use of English & Reading %60, Listening %20, Writing %20.
  - Ocak ve Haziran İYS'ye devamsızlık sorunu olmayan ve dönem içi/yıl sonu şartını sağlayan öğrenciler ile
    beklemeli öğrenciler girebilir.

## 5. Oyundaki tasarım
### İlk gün (hazırlıklı bölümler)
- Zeynep Hoca: "İYS'ye girmek ister misin?" → Evet / Hayır.
- **İYS (isteğe bağlı), 10 soru:** 6 Use of English + Reading, 2 Listening tipi, 2 Writing tipi.
  1. aşama barajı: ilk 6 sorudan en az 3 doğru; değilse 2. aşamaya geçilmez. Toplam **6/10 ve üzeri → muaf**:
  hazırlık atlanır, bölüm dersleri başlar.
- **SBS (zorunlu), 10 soru.** Ertesi gün sonuç: **0–3 → P1, 4–5 → P2, 6–7 → P3, 8–10 → P4.**
- Sonuçlar ertesi sabah telefona bildirim olarak ve dönem uygulamasında "Sınav sonuçları" olarak gelir.
- Türkçe bölümler bu adımları görmez, doğrudan bölüm dersleriyle başlar.

### Dönem boyunca
- Kur, haftalık ders programını belirler: P1–P3 haftada 20 saat, P4 haftada 12 saat (daha çok boş zaman).
- Ders adları gerçek YDYO derslerine göre: Main Course, Dinleme & Konuşma, Okuma, Yazma.
- Soru bankası kura göre zorlaşır.
- Kur sınıfı ve hocası öğrenci kartında/telefonda görünür.

### Dönem sonları
- **Güz sonu: Ocak İYS.** Geçen bölüme başlar. Geçemeyen: güz kurunu tamamladıysa bahar kuruna,
  tamamlamadıysa tamamlama programına (P1E/P2E/P3E).
- **Bahar sonu: Haziran İYS.** Geçemeyen "beklemeli" olur ve Eylül İYS'yi bekler.
- **Devamsızlık sınırını aşan** Ocak ve Haziran İYS'lerine giremez (derse gitmenin bir anlamı olur).
- İYS'yi geçene **"Muafiyet belgesi"** başarımı.

### Mevcut kodla ilişki
- Şimdiki akış (`TERM_LEN=12`, `MID_DAY=5`, eski "Yeterlilik Sınavı", `DERS=['Reading & Writing',
  'Listening & Speaking','Grammar','Vocabulary Workshop','Integrated Skills']`) bu sisteme dönüştürülür.
- v1.26'daki ders, not takibi ve ajanda sistemiyle birleşik çalışır.
- Oyun içi zaman oyuncunun kendi hızında ilerler; gerçek takvime yayılmaz.

## 6. DİL bölümleri (kullanıcı kararı, 19.12)
- **İngilizce Öğretmenliği** ve **Fransızca Mütercim ve Tercümanlık** da hazırlıkla başlar (`G3_HZ_DIL`).
- Hazırlıktan muafiyet için geçme notu: İngilizce Öğretmenliği **8/10**, Fransızca Mütercim **7/10**, diğer bölümler 6/10
  (`hzGecme()`). Dönem sonu sınavlarında hazırlık puanı eşiği bu notun altına indiremez.
- Fransızca Mütercim'in hazırlığı Fransızcadır: sınavın adı **FYS** (Fransızca yeterlik), SBS ve FYS soruları ile
  ders içi sorular ayrı Fransızca bankadan (`G3QF`) gelir; ana dersin adı "Fransızca Ana Ders".
