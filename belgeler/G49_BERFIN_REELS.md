# G49 · Berfin influencer reklam videosu: Astra için eksiksiz talimat

Yazan: Claude · 21.12.2026 · Arda'nın isteği: "Berfin ile bir infu reklam videosu hazırlıyoruz, Astra yapsın, hiçbir detayı atlama; taslaklarda karakter bir sahnede tek diş görünüyor, onu düzelt."

Bu video, daha önce yayımlanan Soner, Özge, Selinay (influencer) ve Şoför Amca (Yıldız tanıtımı) videolarıyla **aynı yapıda ve aynı görsel dilde** olacak. Bütün araçlar `araclar/reels/` klasöründe hazır. Aşağıdaki sırayı izle, her adımın sonunda Arda'ya göster, onay almadan sonraki pahalı adıma geçme.

---

## 0. Önce Arda'dan alınacaklar (eksikse sor, tahmin etme)

1. Berfin'in **bölümü** ve kısaca kim olduğu (Selinay'da "ekonomi okuyorum" gibi videoda geçecek).
2. Videonun **konusu / anlatacağı oyun özelliği**. Daha önce işlenenler: Soner ve Özge açık dünya, Selinay kampüs ekonomisi, Şoför Amca Yıldız Kampüsü. Berfin'e çakışmayan bir konu seçilmeli (öneri listesi aşağıda). Arda ne derse o.
3. Berfin'in **fotoğrafı** (portre çizimi için, en az bir yüz, varsa ikinci açı). Fotoğraflar **depoya konmaz** (depo herkese açık), yalnızca kendi çalışma alanında dursun.
4. Sesler: metin onaylandıktan sonra Arda **ElevenLabs ile 8 ayrı mp3** gönderir; **sıralama metindeki cümle sırasıyla birebir aynıdır** (s1.mp3 … s8.mp3). Arda metinde değişiklik yapmaz; ses neyse metin odur.
5. Elinde **daha önce hazırlanmış Berfin taslakları** varsa onları başlangıç noktası al (aşağıda "tek diş" düzeltmesi).

Konu önerileri (Arda seçer): kampüs ligi ve bölümler arası rekabet · Kampüs Tahmini günlük oyunu · çok oyunculu oda (arkadaşla gerçek zamanlı gezme) · binaların içinde hayat ve dersler (G46) · BisiKampüs bisiklet ve scooter (G45) · YTÜ Overheard seçkisi (G44) · ilişki ve arkadaşlık sistemi · ambiyans ve müzik.

## 1. Metin (8 cümle)

- **Tam 8 cümle**, her biri ayrı ses dosyası olacak. Toplam süre ~45 sn (cümle başı ~4–6 sn; çok uzun cümle yazma).
- Arda'nın kuralları: **cümleler devrik olmasın**, doğal ve akıcı Türkçe; temel/giriş anlatımı yerine **oyunun genişliğine ve somut özelliklere** odaklan; abartılı reklam dili yok.
- Yapı (Selinay'da işe yarayan kalıp):
  1. Merak uyandıran açılış sorusu/iddia
  2. "Ben Berfin, … okuyorum ve size … anlatacağım."
  3–7. Her cümle bir somut özellik + oyunda nerede olduğu (yer adlarını oyundaki gibi yaz: Ajanda, Yemekhane, Hokka, Route 95, Kütüphane, Kampüs Tahmini, BisiKampüs, Yıldız Parkı…)
  8. Kapanış: "Kampüslü 1 Ocak gece yarısı ücretsiz olarak açılıyor. Adresi kampuslu.com.tr. Kampüste görüşürüz!" (veya Berfin'e uygun benzeri; **1 Ocak, gece yarısı, ücretsiz, kampuslu.com.tr** dördü de mutlaka geçsin, son sahnedeki yazılar bu kelimelere göre beliriyor).
- Her cümle için: **ifade** (`normal`, `gulumseme`, `saskin`, `dusunceli`) ve **ekran etiketi** (büyük harf, kısa: `KAMPÜS LİGİ` gibi) belirle. Bir cümlede sahne değişecekse hangi kelimede değişeceğini yaz (montaj.py'deki `('kelime', 'sahne', 'ETİKET')` yapısı).
- Metni Arda'ya liste hâlinde gönder, onay al. Onaydan sonra Arda sesleri hazırlar.

## 2. Portre (64×64 piksel, 4 ifade × 4 kare)

- Araç: `araclar/reels/portre_taban.py` (taban üretici) + `portre_selinay_ornek.py` (kişiye özel saç/kıyafet/ten nasıl özelleştirilir: örnek). Berfin için `portre_berfin.py` yaz: Selinay örneğini kopyala, renkleri (`C.update`), saçı (`sac`), kıyafeti (`taban`) fotoğrafa göre değiştir.
- Çıktılar: `berfin_{ifade}_agiz0/1/2.png` ve `berfin_{ifade}_goz_kapali.png`, ifadeler `normal, gulumseme, saskin, dusunceli` → 16 dosya. İnceleme sayfası (4 ifade × 4 kare, 6× büyütülmüş, yanında fotoğraf) üret ve Arda'ya gönder.
- Arda'nın önceki portre geri bildirimleri (aynı hatalara düşme):
  - Saç düzgün ve bakımlı görünsün; "öğretmenli korku oyunları" gibi dağınık/ürkütücü olmasın.
  - Alın biraz açık olsun, perçem yüzü boğmasın.
  - Fotoğraftaki küpe gibi küçük beyaz parlamaları aksesuar sanma; Arda ayrıca istemedikçe ekleme.
  - Fotoğraftaki kişiye benzesin: saç rengi/uzunluğu, ten, gözlük, kıyafet rengi.
- **Tek diş düzeltmesi (Arda'nın özel isteği):** Taban üreticideki `agiz()` fonksiyonunda `normal` ifadenin `agiz1` (yarı açık ağız) karesi, 6 piksel genişliğindeki ağzın yalnızca **soluna 2 piksel diş** çiziyordu; konuşurken karakter **tek dişli** görünüyordu. `portre_taban.py`'de düzeltildi: artık `row(g, 37, 30, 33, 'th')` ile ortalı 4 piksel üst diş sırası çiziliyor. **Elindeki Berfin taslakları eski kodla üretildiyse** bütün `*_agiz1.png` ve `*_agiz2.png` karelerini yeni kodla yeniden üret, sonra şu kontrolü yap: her ifadenin agiz1/agiz2 karesinde diş pikselleri (`th` rengi) **ağzın ortasına göre simetrik** olmalı ve en az 3 piksel genişlikte tek parça olmalı; tek başına duran 1–2 piksellik beyaz diş kalmamalı. Kendi özel ağız çizimin varsa aynı kuralı orada da uygula. Düzeltmeden sonra o sahnenin karesini (montaj.py `kare` modu, aşağıda) Arda'ya göster.

## 3. Oyun görüntüleri (her cümleye bir sahne)

- Araç: `araclar/reels/oyun_kaydi.py` (Playwright + Chromium). Oyunu `oyna/index.html`'den açar, saati dondurur, oyuncuyu istenen yere koyar, yürütür ve **her sahne için ayrı klasöre** 1080×800 JPEG kareler kaydeder (`fr/s1/0000.jpg …`).
- Sahne süresi = ilgili ses dosyasının süresi + 0,75 sn (kod `ffprobe` ile kendisi hesaplar). Bu yüzden **önce sesler gelsin**, sonra kayıt.
- Yardımcılar: `koy(x,y,zoom,dy)` oyuncuyu bir yere ışınlar; `git(x,y)` oraya yürütür; `binRing(k)` ringe bindirir; `bDoor(b)` bina kapısını verir; `interior(b)` binaya sokar; `CLOCK=dakika` saati ayarlar (ders saatlerinde binalar dolu: 09:00 ve 13:30; 07:40'tan önce ve 18:45'ten sonra fakülteler boş, G46).
- Kurallar: hava `LF.weather='gunes'`, `window.VOICE_OFF=true`, açılış diyaloglarını kapat, ekranda panel/uyarı kalmasın. Konuşulan özelliği **gerçekten gösteren** kare seç (ör. lig cümlesinde Kampüs Ligi ekranı). Kayıttan sonra her sahneden 1 kare seçip kontrol sayfası yap ve bak.
- Son sahne (s8): havai fişek katmanı `fr/s8/fw####.png` (saydam PNG) varsa montaj otomatik ekler.

## 4. Montaj (1080×1920, 30 fps)

- Araç: `araclar/reels/montaj.py`. Dosyanın başındaki `K` (çalışma klasörü) ve `RF` (yazı tipi klasörü: `araclar/reels/` içindeki `pix400.ttf`, `pix700.ttf`, Pixelify Sans) yollarını kendi ortamına göre değiştir. `L` listesini Berfin'in 8 cümlesiyle doldur. Konuşma panelindeki isim kutusunu `'Selinay'` yerine `'Berfin'` yap (kutu genişliğini isme göre ayarla: `d.rectangle([370, 14, 560, 70] …)` ve metnin ortası).
- Sabit düzen (değiştirme):
  - Lacivert (18,26,46) arka plan, 8 pikselde bir koyu şerit.
  - Üstte `KAMPÜSLÜ` (sarı #ffcf33, 128 px, siyah kontur) ve `DAVUTPAŞA` (beyaz, 64 px).
  - y=300'de 1080×800 oyun penceresi, siyah çerçeve ve kırmızı (214,48,49) gölge.
  - Altta `1 OCAK 2027 · 00:00`, `kampuslu.com.tr   @kampuslugames` ve açıklama satırı: **`Bağımsız öğrenci projesi · YTÜ ile resmî bağı yoktur · Seslendirme: yapay zekâ`**. Bu satır **zorunlu, kaldırma**.
  - Konuşma paneli y=1170: solda 256×256 portre (ağız sese göre 0/1/2, 95 karede bir göz kırpma), sağda daktilo efektiyle akan metin. Sol üstte sahne etiketi (sarı kutu).
  - Son cümlede `1 OCAK / GECE YARISI / ÜCRETSİZ / kampuslu.com.tr` yazıları sırayla belirir: `cta()` fonksiyonu metinde `Ring`/`atla` gibi kelimelere bakıyor, Berfin'in son cümlesindeki kelimelere göre güncelle (ör. `ücretsiz`, `kampuslu`).
- Önce sadece kontrol kareleri al: `python3 montaj.py kare 0:60 3:150 7:140` gibi. Bak, Arda'ya gönder. Sonra tam çıktı: her cümle `sc/k.mp4`; birleştir: `ffmpeg -f concat -safe 0 -i l.txt -c copy v.mp4`; ardından sesleri sırayla ekle (her cümlenin sesi 0,35 sn gecikmeyle başlar, sahne süresi ses + 0,75 sn; ses dosyalarını aynı düzenle `adelay` + `concat` ile tek wav yap ve `-c:v copy -map 0:v -map 1:a` ile birleştir).
- Videoyu baştan sona izle: dudak/ses uyumu, yazım hatası, etiketler, son sahne.

## 5. Müzik

- Araç: `araclar/reels/muzik.py`: Kampüslü tarzı 8-bit döngü üretir: `python3 muzik.py <süre_sn> m_berfin.wav`.
- Konuşmanın altında kalmalı (ducking). Örnek:
  `ffmpeg -i video_sesli.mp4 -i m_berfin.wav -filter_complex "[0:a]asplit[v1][v2];[1:a]volume=0.35[m];[m][v1]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[md];[v2][md]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k Kampuslu_Berfin_Reels.mp4`
- Daha önce Selinay videosunda müzik unutulmuştu. **Müziksiz teslim etme.**

## 6. Teslim edilecekler

1. `Kampuslu_Berfin_Reels.mp4`: 1080×1920, 30 fps, ~45 sn, müzikli.
2. `Kampuslu_Berfin_Hikaye_1.mp4` (cümle 1–4) ve `Kampuslu_Berfin_Hikaye_2.mp4` (cümle 5–8), her biri ~23 sn, müzikli. Selinay'daki gibi.
3. Portre inceleme görseli (16 kare).
4. Dosya adlarında yalnız harf, rakam, `_ - .` kullan.

## 7. Kesin kurallar

- **Depoya koyma:** Berfin'in fotoğrafı, ses dosyaları, e-posta adresleri, hesap bilgileri. Depo herkese açık. Betikler ve yazı tipleri depoya girebilir.
- "YTÜ ile resmî bağı yoktur" satırı her videoda kalır.
- Oyunda olmayan bir özelliği videoda vaat etme; her cümlede gösterilen özellik oyunda gerçekten çalışmalı (gerekirse önce oyunda dene).
- Kod dondurma 30 Aralık akşamı; video oyun koduna dokunmaz ama oyunda değişiklik gerekiyorsa o tarihten önce yap ve `yayinla.py` ile yayınla.
- Her adımda Arda'ya Türkçe, kısa rapor ver: ne bitti, neye onay gerekiyor.
- Bitince panoda G49'u `✅ bitti` yap ve bu dosyaya kısa bir not ekle.

## 8. (İsteğe bağlı, yalnız Arda isterse) Berfin'i oyuna eklemek

Soner, Özge, Selinay G20 kapsamında kampüste dolaşan karakterler olarak oyunda (sponsor/influencer NPC). Berfin de eklenecekse bu ayrı bir iştir; Arda'ya sor. Ekleme yapılırsa G20 bloğundaki mevcut üçünün yapısını izle (özel çizim, 4 ifadeli portre, kampüste rastgele dolaşma, konuşma satırları).

## Teslim · 21.12.2026 · Astra-1

Kulüp etkinlikleri ve YTÜ Overheard temalı müzikli Reels (51,3 sn) ile iki hikâye (22,9 ve 28,4 sn) 1080 × 1920, 30 kare/sn olarak hazırlandı. Sekiz kaydın özgün hızı korundu. Portredeki tek diş görünümü düzeltildi. Üç videoda ses ve görüntü eşleşmesi doğrulandı. Dosyalar özel olarak teslim edildi. Oyun kodu değişmedi.
