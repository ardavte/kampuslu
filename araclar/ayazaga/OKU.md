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

Bilinen sınırlar: taban puan ve sıralar tek bir derleme siteden alındı; kulüp adları konuya göre genel yazıldı, resmî liste değil.
Kampüsün güneydoğu kenarı düz kesiktir.
