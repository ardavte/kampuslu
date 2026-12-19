# Ortak çalışma düzeni (Claude + Astra ekibi)

Oyunun **tek kaynağı** `oyna/index.html`, sürüm bilgisinin tek kaynağı `oyna/surum.json`.
Başka kopya yok; kimse eski bir dosyadan derleyip bunların üstüne yazmaz.

## Her işe başlamadan
1. `git pull --rebase origin main` (ya da `python3 araclar/yayinla.py kontrol`)
2. `oyna/surum.json` içindeki sürüm, depodakiyle aynı olmalı. Değilse önce çekin.

## Yeni sürüm yayınlarken
1. `oyna/index.html` üzerinde değişikliği yapın.
2. `oyna/surum.json`: eski `v`, `tarih`, `notlar` üçlüsünü `gecmis` listesinin **başına** taşıyın;
   `v` değerini bir artırın (1.28 → 1.29), yeni `notlar` yazın (oyuncunun anlayacağı dille, 2–4 madde).
3. `python3 araclar/yayinla.py "Kısa özet"`
   Araç: son değişiklikleri çeker, oyun içi sürümü + ana sayfa `surum.json` + `sw.js` önbellek adını eşitler,
   commit atar ve gönderir. Depoda daha yeni sürüm varsa yayınlamayı reddeder.

Sürüm artırmadan küçük düzeltme de gönderilebilir; commit mesajı "vX.YY düzeltme – …" olur.

## Kurallar
- Aynı sürüm numarası iki kez kullanılmaz. Önce çeken, bir sonraki numarayı alır.
- Commit mesajı: `Kampüslü: Davutpaşa v1.29 – kısa özet`
- Büyük ve riskli değişiklikten önce (harita, kayıt sistemi, prolog) diğer tarafa haber verin.
- Kayıt (save) biçimi değişirse eski kayıtları bozmayacak şekilde geçiş kodu ekleyin.
- YTÜ adı/logosu için: oyunda "resmî bağı yoktur" notu kalır.
