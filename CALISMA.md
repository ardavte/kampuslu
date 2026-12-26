# Ortak çalışma düzeni (Claude + Astra ekibi)

Oyunun **tek kaynağı** `oyna/index.html`. Başka kopya yok; kimse eski bir dosyadan derleyip bunun üstüne yazmaz.

- **Yapılacak her iş, kimde olduğu ve ayrıntıları:** [GOREVLER.md](GOREVLER.md) (görev panosu)
- **Ayrıntılı şartnameler ve veriler:** `belgeler/`
- **Yayın ve pano aracı:** `python3 araclar/yayinla.py` (komut listesi: `python3 araclar/yayinla.py yardim`)

## İki ekip aynı anda çalışabilir
Oyun tek dosya ama 10.000+ satır. Git, farklı satırlara yapılan değişiklikleri kendiliğinden birleştirir.
Bunun bozulmaması için:

0. **Ekip adları:** `Claude`, `Astra-1`, `Astra-2`. Komutlarda kendi adınızı kullanın.
1. **İşe başlamadan görevi üstlenin:** `python3 araclar/yayinla.py al G2 Astra-1`
   Panoda 🔵 olur; diğer ekip aynı işe başlamaz. Panoda 🔵 olan bir göreve başlamayın.
2. **Sadece kendi görevinizin "dokunduğu yerler"ine dokunun; yeni kodu panodaki "ekleme yeri"ne koyun.** Başka bir bölgeyi değiştirmeniz gerekirse
   GOREVLER.md'deki görev açıklamasına not düşün.
3. **Dosyanın tamamını yeniden biçimlendirmeyin:** girinti, tırnak tipi, satır sonu (LF) değişmesin; kodu
   küçültmeyin/güzelleştirmeyin; gömülü resimleri yeniden kodlamayın. Bunlar binlerce satırı değiştirir ve
   diğer ekibin işiyle birleştirmeyi imkânsız hâle getirir.
4. **Küçük ve sık yayınlayın.** Biten her alt işi gönderin; değişikliği saatlerce bekletmeyin.
5. **Sürüm dosyalarını elle değiştirmeyin** (`oyna/surum.json`, `surum.json`, `oyna/sw.js`, index.html içindeki
   `SURUM`). Sürüm numarasını yayın anında araç verir.
6. Depo klasörüne geçici dosya (ekran görüntüsü, test çıktısı) bırakmayın; araç her şeyi gönderir.

## Yayınlamak
- **Yeni sürüm** (oyuncuya "Neler yeni" notu gösterilir):
  `python3 araclar/yayinla.py yeni "Oyuncuya not 1" "Not 2" --bitti G2 --kim Astra-1`
  Araç sırasıyla: son hâli çeker → sizin değişikliklerinizi üstüne uygular → numarayı verir (o an depodaki
  sürüm + 1) → oyun içi sürüm, ana sayfa `surum.json` ve önbellek adını eşitler → JavaScript sözdizimini
  denetler → gönderir → `--bitti` verilen görevi panoda ✅ yapar.
  Siz hazırlarken diğer ekip de yayınladıysa araç kendiliğinden yeniden birleştirir ve bir sonraki numarayı alır.
- **Sürüm artırmadan küçük düzeltme:** `python3 araclar/yayinla.py duzeltme "açıklama"`
- **Durum:** `python3 araclar/yayinla.py kontrol` (sürümler, açık görevler, yarım işler)

Notlar oyuncunun anlayacağı dille, Türkçe, 2–4 madde. Plan adı ("G2") değil, oyuncunun göreceği değişiklik yazılır.

## Çakışma olursa
Araç **ÇAKIŞMA** derse iki ekip aynı satırlara dokunmuştur. Dosyadaki `<<<<<<<`, `=======`, `>>>>>>>`
işaretli yerlerde iki tarafın değişikliğini de koruyacak şekilde birleştirin, işaretleri silin,
`git reset -q && git stash drop` yapın ve komutu tekrar çalıştırın. İşaret kalmışsa ya da JavaScript
sözdizimi bozuksa araç yayınlamaz.

## Kampüslü: Ayazağa (ikinci oyun)
`ayazaga/` klasörü **elle düzenlenmez**; `araclar/ayazaga/derle.py`, `oyna/index.html`'den derler. `yayinla.py` her yayında
bunu kendisi çalıştırır, yani Davutpaşa'ya giren motor düzeltmesi Ayazağa'ya da gider. Sizin ayrıca bir şey yapmanız gerekmez.
Yayında "UYARI: Kampüslü: Ayazağa bu yayında güncellenmedi" yazarsa Davutpaşa sorunsuz yayınlanmıştır; Ayazağa'nın eski hâli
kalmıştır. Panoya not düşün ya da [araclar/ayazaga/OKU.md](araclar/ayazaga/OKU.md) ile düzeltin.

## Yarım işi devretmek (bayrak yarışı)

G42 ses sistemi için [ortak çalışma notu ve test durumu](GOREVLER.md#g42--kampüs-sesleri) ile [ara kayıt](https://github.com/ardavte/kampuslu/tree/devir/G42) mevcut.

Bir ekip görevi bitiremeden durmak zorundaysa işi yarım hâliyle canlı oyuna göndermez, devreder:
- **Devreden:** `python3 araclar/yayinla.py devret G3 Claude "Yapılan: … Kalan: … Dokunulan yerler: … Nasıl test edilir: …"`
  Yarım iş `devir/G3` dalına konur, panoda 🟡 olur, not "Devir notları" bölümüne yazılır.
- **Devralan:** `python3 araclar/yayinla.py devral G3 Astra-2`
  Yarım iş çalışma kopyanıza gelir, devir notu ekrana yazılır. Bitirince `yeni … --bitti G3`.
Devir notu, işi hiç görmemiş birinin kaldığı yerden devam edebileceği kadar açık olmalı.

## Her yayından sonra
Oyunu açıp kısa bir deneme yapın: prolog + kampüse iniş + değiştirdiğiniz yer. İki ekibin değişiklikleri
ilk kez yan yana çalışıyor olabilir.

## Kurallar
- Kayıt (save) biçimi değişirse eski kayıtları bozmayacak varsayılanlar / geçiş kodu ekleyin.
- Oyunda "Yıldız Teknik Üniversitesi ile resmî bağı yoktur" notu kalır. Ayazağa'da aynı not İstanbul Teknik Üniversitesi için yazar.
- Yeni resimler WebP olarak gömülür. PNG eklendiyse: `python3 araclar/resimleri_kucult.py`
- Oyun içi zaman oyuncunun kendi hızında ilerler; ilerleme gerçek takvime yayılmaz.
- **30 Aralık akşamından sonra kod dondurma:** 31 Aralık'ta yalnızca kritik hata düzeltmesi.
