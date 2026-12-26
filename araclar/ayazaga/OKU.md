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
| `ekler/*.js` | Yalnız Ayazağa'da olan kod ve veri (yamalar.py yerine koyar) |
| `gorsel/`, `manzara/`, `simge/` | Yazısız ring otobüsleri, giriş sahneleri, uygulama simgeleri |
| `surum.json` | Ayazağa'nın kendi sürümü ve "Neler yeni" notu |

**"AYAZAĞA YAMASI TUTMADI" derse:** Davutpaşa'da o satır değişmiştir. Mesajdaki metni `yamalar.py` içinde bulun, eski metni
`oyna/index.html`'deki yeni hâliyle değiştirin, `--dene` ile sınayın. Sohbet satırları `yumusak(...)` içindedir; onlar yayını durdurmaz.

**Yeni sürüm notu göstermek için:** `surum.json` içindeki `v` değerini artırıp `notlar`ı yazın, sonra normal yayınlayın.

**Kontrol:** `kampuslu.com.tr/ayazaga/?test=AYAZAGA1773` (1 Ocak 2027'ye kadar kilit bu kodla açılır).

## Harita verisi

`harita.json` OpenStreetMap karolarından çıkarıldı (1 birim = 1 metre, `W`×`H` = 2005×1389). Elle düzeltilebilir; tek satırdır, bir betikle açıp yazın.

| Alan | İçerik |
| --- | --- |
| `bld` | Binalar: `p` köşeler, `nm` ad, `k` tür, `am` işlev, `lv` kat. **Sıra bina numarasıdır.** Araya bina eklemek numaraları kaydırır, kayıtlı oyunları bozar; yeni binayı sona ekleyin |
| `kapi` | Kampüs kapıları: `c` yer, `t` yaya/arac, `a` yolun açısı, `s` şeritler (ortadan uzaklık, yön), `ic` kapının iç tarafı, `tab` tabela yeri. Çizimi `ekler/kapi.js` |
| `ring`, `iett.in`, `gng` | Üç kapalı hat ve durakları. Hat iki yönü de içerir, duraklar yolun iki yakasında ayrı ayrıdır |
| `poi` | Haritada adı görünen noktalar |

Bina sırası değişmek zorundaysa `ekler/yeni_harita.js` içindeki `GOC_BINA` (eski numara → yeni numara) ve `HARITA_NO` güncellenir; `gocKayit` eski kaydı taşır.

## Yalnız Ayazağa'da olanlar

| Dosya | Ne yapar |
| --- | --- |
| `ekler/dukkan.js` | `MEKAN` tablosu: kafe, lokanta ve marketlerin adı, tabelası, saatleri, menüsü ve içi |
| `ekler/kulupler.js` | 91 kulüp (İTÜ Öğrenci Faaliyetleri listesi) |
| `ekler/bolumler.js`, `ekler/fakulte.js` | Programlar, fakülteler, dersler, derslik adlarının başındaki bina kodları |
| `ekler/yeni_harita.js` | Mekân tabelaları, hat önerisi, büyük harita adları, eski kaydı taşıma |

**Ring hattına ya da araç koduna dokunursanız** en az bir saatlik benzetimle sınayın: `node araclar/g60_test.cjs` (Ayazağa için `node araclar/g60_test.cjs /ayazaga/`). Hiçbir araç 20 saniyeden uzun beklememeli. Trafik kuralları (`aracOnde`, `yolUstu`, yaya kuralı) `oyna/index.html` içindeki G60 satırlarında, iki oyunda ortaktır.

## Kaynaklar

Harita ve adlar: OpenStreetMap (ODbL). Ring hatları ve duraklar: sks.itu.edu.tr. Yeme içme yerleri: tanitim.itu.edu.tr ve OpenStreetMap. Kulüpler: ogrencifaaliyetleri.itu.edu.tr. Bina kodları: sis.itu.edu.tr.
Kapıların görünüşü için Wikimedia Commons fotoğraflarına bakıldı; fotoğraf ya da amblem kullanılmadı.

Bilinen sınırlar:

- Taban puan ve sıralar tek bir derleme siteden alındı. İki yıllık Siber Güvenlik Meslek Yüksekokulu programı yok (motor TYT puanıyla tercih bilmiyor).
- Menüler, fiyatlar, açılış saatleri ve kulüp açıklamaları oyun için yazıldı.
- 20 binanın adı haritada bulunamadı, oyunda "Kampüs binası" görünür.
- Hat adları (Mühendishane Ringi, Lojman Ringi) ve KYK önündeki dönüş cebi oyuna aittir.
- `araclar/g57/senaryo`'daki sözlerden 13'ü İTÜ'ye uyarlandığı için ses kaydı yoktur; o sözler sessiz geçer.
