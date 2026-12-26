# G57 · Yüz yüze sohbet

Arkadaşlarla konuşma kampüsün içinde geçen bir sahnedir. Hikâyeler `senaryo/` klasöründedir, oyuna `python3 araclar/g57/yaz.py` ile yazılır. Oyundaki G57 bloğunu elle değiştirmeyin; araç yazım hatalarını satır numarasıyla söyler.

- `00_ece.txt` … `11_baran.txt`: 12 arkadaşın bölümleri (`#`) ve `## günlük` altında kendi kısa sohbetleri. Bölümler sırayla, günde bir tane açılır.
- `90_ortak.txt`: hikâye bitince herkesle açılabilen günlük sohbetler. Aynı sohbet, hepsi görülmeden ikinci kez gelmez.
- `91_kisa.txt`: aynı gün ikinci kez yanına gidince ve ayrılırken söylenen sözler.

## Gerçekçilik

Ekranda ayakta duran iki öğrenci var, başka hiçbir şey yok. O yüzden:

- Elde tutulan, uzatılan, gösterilen bir eşya yok. "Şunu tut", "topu at", "bak burada" gibi sözler yazılmaz.
- O anda yapılan bir hareket yok. Olaylar ya önceden olmuştur ("dün aradım") ya sonra olacaktır ("akşam atarım").
- Sohbet selamla başlar, konu kendiliğinden açılır. Kısa ve günlük cümle kurulur; özlü söz, şiirsel cümle yok.

## Yazım

```
# Bölüm adı
Normal söz.
m| Mutlu söz            (u üzgün, s şaşkın, k kızgın, d düşünceli)
[iz] Sadece "iz" seçildiyse söylenir.   [!iz] seçilmediyse   [a+b] ikisi de seçildiyse
[~yagmur] Sadece yağmurda söylenir.     (durumlar: motor.js içindeki DURUM)
- Oyuncunun seçeneği >iz+ :: m| Arkadaşın cevabı || u| İkinci cevap satırı
```

- `>iz` kalıcıdır, sonraki bölümlerde `[iz]` ile hatırlanır. `+` olan seçenek arkadaşın hoşuna gider (kalp, +2 yakınlık).
- Art arda 2 ya da 3 seçenek yazılır, seçenek en fazla 44, söz en fazla 150 karakterdir. Oyuncunun adı hiçbir sözde geçmez, çünkü sözler önceden seslendirilir. `{memleket}` oyuncunun şehridir, yalnız ortak sohbetlerde ve ek almadan kullanılır.
- Kesme işareti ’ olur. Devrik cümle kurmayın. Bir karakterin yönelimi hiçbir sözde sezdirilmez.
- Yayından sonra bir izi silmeyin ya da adını değiştirmeyin; eski kayıtlarda o ad durur. Bölüm eklenecekse sona ekleyin.

Sınama: depo kökünde `node araclar/g57_test.cjs chromium` (`RESIM=klasör` ekran görüntüsü bırakır).

## Gerçek sesler

- Kayıtlar `oyna/ses/<iz>.mp3` içinde (mono, 48 kbps). İz, `kişi numarası|söz` metninin FNV-1a özetidir; motor.js `sesIzi` ve yaz.py `iz57` aynı hesabı yapar.
- **Bir sözün metni değişirse kaydı düşer.** `yaz.py` kaydı olmayan sözleri listeler; o söz yeniden seslendirilmeden yayınlanmasın.
- Kaydı olmayan sözler (ortak günlük sohbetler, kısa sözler) mırıldanır. Gerçek sesle başlayan sohbetin kaydı olmayan kapanış sözü sessiz geçer.
- Kayıtlar `../oyna/ses/` yolundan iner. Böylece oyundan derlenen Ayazağa da aynı dosyaları kullanır; orada metni değişen sözlerin kaydı olmaz.
- Ağız, kaydın 20 ms'lik ses yüksekliğini izler (`agiz53().tik(dt, seviye)`).
- Sesler ElevenLabs kütüphanesinden, yapay zekâ ile üretildi (`eleven_v4`, stability .45, similarity .8). Duygu etiketi sözün başına eklenir: m [cheerfully], s [surprised], u [sad], k [frustrated], d [thoughtful].

| Kişi | Ses kimliği |
|---|---|
| Ece | xpL1ZDXV5e2JlFDz6T6P |
| Aras | QU4zpu6YASSbTLAIbQ0x |
| Duru | xFsOR54lR471QiCvQ5re |
| Can | qUGjOGoUuQBTUqwY8n0e |
| Nehir | 5RqXmIU9ikjifeWoXHMG |
| İdil | s6NwEvQL6ubnC5i0wAGj |
| Nazlı | uPxbcLLbS61WAxoePBhG |
| Yasemin | ABViQqybYl9g037AxITK |
| Eren | nhdKQlPtAiGaPMemdVVb |
| Kerem | 16oUZgJmfjLsqIpTPCoN |
| Mert | D1U9fDt671vz7Bpo0FQM |
| Baran | qiYSibuYxMVcoiWBNsky |
