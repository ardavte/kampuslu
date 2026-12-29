# Kampüslü: Ayazağa nasıl derlenir?

```
python3 araclar/ayazaga/derle.py          # ayazaga/ klasörünü yeniden üretir
python3 araclar/ayazaga/derle.py --dene   # dosya yazmadan yamaları dener
```

Ayazağa ayrı bir kopya değil, `oyna/index.html` motorundan derlenen ikinci oyun. `yayinla.py` her yayında kendisi çalıştırır.

| Dosya | Ne işe yarar |
| --- | --- |
| `harita.json` | Kampüs haritası: binalar, yollar, duraklar, ring hatları (OpenStreetMap, ODbL). 1 birim ≈ 1 metre |
| `metin.py` | Davutpaşa yer adlarını Ayazağa karşılıklarına, Türkçe ekleriyle birlikte çevirir |
| `yamalar.py` | Motorda değişen yerler: bölümler, mekânlar, prolog, kayıt anahtarı, kampüse geliş |
| `arkadaslar.py` | Ayazağa'nın kendi insanları: 12 arkadaş, görevliler, kediler, Eksik Kare'nin kahramanı. Senaryoyu da denetler |
| `senaryo/*.txt` | Arkadaşların yüz yüze sohbetleri. Yazım kuralları `araclar/g57/OKU.md` ile aynıdır |
| `ekler/*.js` | Yalnız Ayazağa'da olan kod ve veri (yamalar.py yerine koyar) |
| `gorsel/`, `manzara/`, `simge/` | Yazısız ring otobüsleri, giriş sahneleri, uygulama simgeleri |
| `surum.json` | Ayazağa'nın kendi sürümü ve "Neler yeni" notu |

**"AYAZAĞA YAMASI TUTMADI" derse:** Davutpaşa'da o satır değişmiştir. Mesajdaki metni `yamalar.py` içinde bulun, eski metni
`oyna/index.html`'deki yeni hâliyle değiştirin, `--dene` ile sınayın. Sohbet satırları `yumusak(...)` içindedir; onlar yayını durdurmaz.

**Yeni sürüm notu göstermek için:** `surum.json` içindeki `v` değerini artırıp `notlar`ı yazın, sonra normal yayınlayın.

**Kontrol:** `kampuslu.com.tr/ayazaga/?test=AYAZAGA1773` (25 Ocak 2027 20.00'ye kadar kilit bu kodla açılır; tarih `yamalar.py` içinde `LANSMAN`).

## Harita verisi

`harita.json` OpenStreetMap karolarından çıkarıldı (1 birim = 1 metre, `W`×`H` = 2005×1389). Elle düzeltilebilir; tek satırdır, bir betikle açıp yazın.

| Alan | İçerik |
| --- | --- |
| `bld` | Binalar: `p` köşeler, `nm` ad, `k` tür, `am` işlev, `lv` kat. **Sıra bina numarasıdır.** Araya bina eklemek numaraları kaydırır, kayıtlı oyunları bozar; yeni binayı sona ekleyin |
| `kapi` | Kampüs kapıları: `c` yer, `t` yaya/arac, `a` yolun açısı, `s` şeritler (ortadan uzaklık, yön), `ic` kapının iç tarafı, `tab` tabela yeri. Çizimi `ekler/kapi.js` |
| `ring`, `iett.in`, `gng` | Üç kapalı hat ve durakları. Hat iki yönü de içerir, duraklar yolun iki yakasında ayrı ayrıdır |
| `poi` | Haritada adı görünen noktalar |

Bina sırası değişmek zorundaysa `ekler/yeni_harita.js` içindeki `GOC_BINA` (eski numara → yeni numara) ve `HARITA_NO` güncellenir; `gocKayit` eski kaydı taşır (1.2'de arkadaşlar değiştiği için eski yakınlıkları sıfırlar).

## Yalnız Ayazağa'da olanlar

| Dosya | Ne yapar |
| --- | --- |
| `ekler/dukkan.js` | `MEKAN` tablosu: kafe, lokanta ve marketlerin adı, tabelası, saatleri, menüsü ve içi |
| `ekler/kulupler.js` | 91 kulüp (İTÜ Öğrenci Faaliyetleri listesi) |
| `ekler/bolumler.js`, `ekler/fakulte.js` | Programlar, fakülteler, dersler, derslik adlarının başındaki bina kodları |
| `ekler/yeni_harita.js` | Mekân tabelaları, hat önerisi, büyük harita adları, eski kaydı taşıma |
| `ekler/anit.js` | `ANIT` tablosu: anıtlar, heykeller, Hafıza Yolu, Güneş Saati, Gölet iskeleleri, Seyir Noktası, Hatıra Ormanı. Çizimleri ve bilgi yazıları |
| `ekler/doga.js` | `DOGA` tablosu: 36 tür (ad, Latince ad, yer, mevsim, saat, sıklık, bilgi). Çizimleri, ortaya çıkışları, kaçmaları |
| `ekler/kesif.js` | Telefondaki Keşif Defteri, anıt okuma, banka oturma, ördek yemi, fidan, dürbün |
| `ekler/crn.js` | Telefondaki Ders Kaydı: CRN yarışı |
| `ekler/roket.js` | Roket Atölyesi. Günün hedefi gerçek tarihten gelir, herkeste aynıdır |
| `ekler/etkinlik.js` | Beş kampüs etkinliğinin takvimi (`TAK`: ay → haftanın sırası) ve iki kişilik konuşmalar (`ETK13.kon`) |

**1.3'ün kayıt alanları** (`LF.doga, anit, fidan13, yem13, crn13, roket13, etk13, tan13, roketGun`) motorun `lifeStart` zinciri bittikten **sonra** eklenir; motor bilmediği alanları açılışta siler. Yeni alan eklerken `kesif.js` içindeki yere yazın.

**Sınama:** `node araclar/g62_test.cjs` (depo kökünde). Bütün anıtlara yürünebildiğini, 36 türün hepsinin kendi mevsiminde çıktığını, CRN tahtalarının çözülebildiğini, etkinliklerin takvime dağıldığını ve eski kaydın açıldığını denetler.

**Ring hattına ya da araç koduna dokunursanız** en az bir saatlik benzetimle sınayın: `node araclar/g60_test.cjs` (Ayazağa için `node araclar/g60_test.cjs /ayazaga/`). Hiçbir araç 20 saniyeden uzun beklememeli. Trafik kuralları (`aracOnde`, `yolUstu`, yaya kuralı) `oyna/index.html` içindeki G60 satırlarında, iki oyunda ortaktır.

### Navigasyon: İTÜ Tayfa (G70)

- Uygulama adı `ekler/rehber.js`, simge `ortak/itu_tayfa.png` (128×128, saydam zemin). Simge değişecekse yalnız bu dosya değişir, sonra `derle.py` çalıştırılır.
- Simge, İTÜ Tayfa'nın robot arısıdır (çizimi Arda verdi, 29.12.2026'da onayladı). Üniversitenin halkası, adı ve kuruluş yılı kullanılmaz: resmî amblemi andırır ve "resmî bağı yoktur" notuyla çelişir.
- İTÜ Tayfa'dan Ahmet kurgusal bir öğrencidir, Arı Kapı'da durur (`ekler/kisiler.js`).
- Sınama: `node araclar/g70_test.cjs`.

## Şehir kampüsleri (G68)

Taşkışla, Maçka ve Gümüşsuyu ayrı oyun değil, Ayazağa haritasının altına eklenen ikinci bölgedir (satır 1389'dan sonrası). Eski hücre ve bina numaraları değişmez, bu yüzden eski kayıtlar açılır.

| Dosya | Ne yapar |
| --- | --- |
| `sehir.json` | Üç kampüsün haritası. `ada` sınırlar, `bld` binalar (**sıra bina numarasıdır, yenisini sona ekleyin**), `area` zemin, `lines` yollar, `yer` durak ve buluşma noktaları, `araba` cadde trafiği, `deko` tabela, masa, bank, `tohum` avlular |
| `ekler/sehir_veri.js` | Haritayı motora ekler (`Y40`). `kapilar`: yan kapılar, `ana`: rotanın bitirdiği ana giriş |
| `ekler/g33.js` | Kurallar: M2, teleferik (08.00–19.00, rüzgârda ve karda kapalı), yürüyüş süreleri (`DK`), yer adları, sorular (`SORU`), bina içi işler (`ISLER`), konuşmalar (`SOZ`), harita penceresi, şehirde okunan bölümlerin dersleri (`FK`) |
| `ekler/sehir_sahne.js` | Metro, teleferik ve yürüyüş geçiş sahneleri |
| `ekler/sehir_cizim.js` | Taş tonları, kırma çatı, tabelalar, teleferik kabinleri, cadde trafiği, çevredeki mahalle ve Maçka Parkı, gece yanan pencereler |
| `ekler/taskisla.js` | Taşkışla'nın dışı: krem cephe, pembe kemerli avlu, dört köşe kulesi, batı girişi ve avludaki mermer kenarlı havuz (`sehir.json` → `havuz`: merkez x, y, yarıçap en, boy). Renkler Arda'nın gönderdiği üç fotoğraftan |
| `ekler/sehir_ic.js` | Bina içleri. `plan()` koridoru ve odaları binanın dış çizgisinden ve avlusundan kendisi çıkarır, `kur()` oda adlarını dağıtır, `TUR` her oda türünü döşer. Küçük binalar `kucuk()` ile |

- **Yeni bölüm eklemek:** `bolumler.js` içindeki `PROG` listesinin ve `fakulte.js` içindeki `FAKS` listesinin **sonuna** yazın. Kayıtlar sıra numarası tutar.
- **Kayıt:** `LF.sehir68` (`visits`, `done`, `haber`). Alan adı `kesif.js` içindeki listede; listede olmayan alanı motor açılışta siler.
- **Keşif Defteri** şehirde sayılmaz; oradaki 36 tür Ayazağa kaydıdır.
- **Sınama:** `node araclar/g68_test.cjs`. 34 yere yürür, 194 odanın kapısını dener, Mimarlık öğrencisini derse sokar, kaydı Taşkışla'nın içinde açar.
- **Kesin olmayanlar:** Tekstil Fakültesi'nin Gümüşsuyu'ndaki binası bulunamadı, Makina ile aynı binada gösteriliyor. Taşkışla'nın oda numaraları gerçek, yerleri oyuna göre. Makina, İşletme ve Silahhane'nin iç düzeni oyuna göre. Maçka ve Gümüşsuyu'nun taş renkleri yaklaşık; Taşkışla'nınki fotoğraftan. Venüs Holü'ndeki heykel Milo Venüsü'nün kopyasıdır.
- **Kaynaklar:** OpenStreetMap (ODbL), mim.itu.edu.tr (Taşkışla tarihi, 2022–23 oryantasyon programındaki oda listesi: 106, 107, 109, 110, 111, 112, 119, 123, 127, 131–134), mkn.itu.edu.tr, YÖK tez merkezi (Maçka Silahhanesi), 2026 taban puanları için YÖK Atlas verisini yayınlayan üç liste (birbirini tutuyor).

## Kişiler

Ayazağa ayrı bir evrendir: **Davutpaşa'daki hiçbir arkadaş, görevli ya da kedi burada görünmez.** Ortak motora yeni bir kişi adı yazarsanız `arkadaslar.py` içinde Ayazağa'daki karşılığını da verin; `node araclar/g61_test.cjs` eski bir ad kalırsa söyler.

- Arkadaşların adı, yüzü, bölümü, ilişki metinleri ve buluşma resmi `ekler/arkadaslar.js` içindedir. **Sıra değişmez**, kayıtlar kişiyi numarasıyla tutar.
- Görevlilerin ve kedilerin yeni adları ile yüzleri `arkadaslar.py` içindeki `GOREVLI`, `KEDI`, `KUNYE` tablolarındadır.
- Her arkadaşın 4 bölümlük hikâyesi ile kendi açılış, ikinci geliş ve veda sözleri vardır (`92_kisa.txt`). Hikâye bitince iki oyunun ortak günlük sohbetleri açılır; onlar kayıtsızdır, mırıldanır.

### Ses kayıtları

363 sözün kaydı `ayazaga/ses/<iz>.mp3` içindedir (mono, 32 kHz, 48 kbps). İz, `kişi numarası|söz` metninin özetidir: **bir sözün metni değişirse kaydı düşer**, `derle.py` kaydı olmayan sözü uyarı olarak yazar. ElevenLabs kütüphanesinden, yapay zekâ ile üretildi (`eleven_v4`, stability .45, similarity .8; duygu etiketi sözün başında).

| Kişi | Ses kimliği |
| --- | --- |
| Yağmur | yLicw52DLpAN2Snhr13z |
| Kaan | mSz3aIanm1okwXRHeNGA |
| Melis | aEJD8mYP0nuof1XHShVY |
| Ozan | 1CHZaHFxO6Rbh3tFQWXE |
| Derin | 4XsbOSxQHw4NUVaEeo2o |
| Öykü | Rnbz9MZgX4nkmTzXgezp |
| Beril | oPC5I9GKjMReiaM29gjY |
| Asya | PVbzZmwmdI99VcmuRK7G |
| Sarp | BYEWHFyDLw2N4T4XAVh8 |
| Tuna | iT6b0cLRmfeArLHAi7jr |
| Poyraz | tBgCZHLKv367f83jbEKr |
| Emir | yFos0tkwiJICbdNor14Z |

## Kaynaklar

Harita ve adlar: OpenStreetMap (ODbL). Ring hatları ve duraklar: sks.itu.edu.tr. Yeme içme yerleri: tanitim.itu.edu.tr ve OpenStreetMap. Kulüpler: ogrencifaaliyetleri.itu.edu.tr. Bina kodları ve ders kaydı kuralları: sis.itu.edu.tr (Ders Seçim Rehberi).
Doğa: iNaturalist "İTÜ Ayazağa Kampüsü Biyoçeşitliliği" projesindeki kayıtlar ve sustainability.itu.edu.tr. Anıtlar: haber.itu.edu.tr (250. Yıl Meydanı ve Hafıza Yolu, 12.01.2024); kaidelerdeki kişiler için TDV İslâm Ansiklopedisi.
Kapıların görünüşü için Wikimedia Commons fotoğraflarına bakıldı; fotoğraf ya da amblem kullanılmadı.

Bilinen sınırlar:

- Taban puan ve sıralar tek bir derleme siteden alındı. İki yıllık Siber Güvenlik Meslek Yüksekokulu programı yok (motor TYT puanıyla tercih bilmiyor).
- Menüler, fiyatlar, açılış saatleri ve kulüp açıklamaları oyun için yazıldı.
- Anıt ve heykeller gerçeğinin kopyası değildir; yerleri ve konuları doğrudur, çizimleri oyun için yapılmış yorumlardır. Eser sahibinden izin alınmadan birebir çizmeyin.
- CRN numaraları ve ders saatleri uydurmadır. İki kişilik konuşmalar oyun için yazıldı, kimseden alıntı değildir.
- 20 binanın adı haritada bulunamadı, oyunda "Kampüs binası" görünür.
- Hat adları (Mühendishane Ringi, Lojman Ringi) ve KYK önündeki dönüş cebi oyuna aittir.
