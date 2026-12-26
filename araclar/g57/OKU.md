# G57 · Yüz yüze sohbet

Arkadaşlarla konuşma kampüsün içinde geçen bir sahnedir. Hikâyeler `senaryo/` klasöründedir, oyuna `python3 araclar/g57/yaz.py` ile yazılır. Oyundaki G57 bloğunu elle değiştirmeyin; araç yazım hatalarını satır numarasıyla söyler.

- `00_ece.txt` … `11_baran.txt`: 12 arkadaşın bölümleri (`#`) ve `## günlük` altında kendi kısa sohbetleri. Bölümler sırayla, günde bir tane açılır.
- `90_ortak.txt`: hikâye bitince herkesle açılabilen günlük sohbetler. Aynı sohbet, hepsi görülmeden ikinci kez gelmez.
- `91_kisa.txt`: aynı gün ikinci kez yanına gidince ve ayrılırken söylenen sözler.

## Yazım

```
# Bölüm adı
Normal söz.
m| Mutlu söz            (u üzgün, s şaşkın, k kızgın, d düşünceli)
* Anlatı satırı, kimse konuşmuyor.
[iz] Sadece "iz" seçildiyse söylenir.   [!iz] seçilmediyse   [a+b] ikisi de seçildiyse
[~yagmur] Sadece yağmurda söylenir.     (durumlar: motor.js içindeki DURUM)
- Oyuncunun seçeneği >iz+ :: m| Arkadaşın cevabı || u| İkinci cevap satırı
```

- `>iz` kalıcıdır, sonraki bölümlerde `[iz]` ile hatırlanır. `+` olan seçenek arkadaşın hoşuna gider (kalp, +2 yakınlık).
- Art arda 2 ya da 3 seçenek yazılır, seçenek en fazla 44, söz en fazla 150 karakterdir. Oyuncunun adı hiçbir sözde geçmez, çünkü sözler önceden seslendirilir. `{memleket}` oyuncunun şehridir, yalnız ortak sohbetlerde ve ek almadan kullanılır.
- Kesme işareti ’ olur. Devrik cümle kurmayın. Bir karakterin yönelimi hiçbir sözde sezdirilmez.
- Yayından sonra bir izi silmeyin ya da adını değiştirmeyin; eski kayıtlarda o ad durur. Bölüm eklenecekse sona ekleyin.

Sınama: depo kökünde `node araclar/g57_test.cjs chromium` (`RESIM=klasör` ekran görüntüsü bırakır).
