# G53 · Karakter ve portre üreticisi

Oyundaki herkes (oyuncu, NPC, isimli karakterler, arkadaşlar, bisiklettekiler) ve bütün portreler aynı **görünüm seçeneklerinden** kodla çizilir. Resim dosyası yoktur.

Değiştirmek için bu klasördeki dosyayı düzenle, sonra depo kökünde `python3 araclar/g53/yaz.py` çalıştır. Oyundaki `G53` bloğunu elle düzenleme; bir sonraki derlemede silinir.

| Dosya | Ne işe yarar |
|---|---|
| `kunye.js` | İsimli karakterler. Yeni kişi eklemek için bir satır yeter |
| `renk.js` | Renk rampaları: `rampa(renk)` 6 ton, `ten(renk)` 5 ton |
| `parca.js` | Oyundaki küçük çizimin parçaları (saç, kıyafet, şapka; 16 harflik satırlar) |
| `kar53.js` | 80×256 yürüme sayfası (5 kare × 8 yön) ve bisiklet/scooter pozu |
| `portre/yuz.js` | Yüz tipleri, gözler, ağızlar, kaşlar, burunlar |
| `portre/sac.js` | Portre saçları |
| `portre/ciz.js` | Portre gövdesi, kıyafetler, şapka, örtü, ifade |
| `portre/motor.js` | 64×64 çizim çekirdeği |

## Görünüm seçenekleri

- Renkler: `skin hair top pants shoe goz ikinci bag sleeve`
- Saç `hs`: Kısa, Kazınmış, Kıvırcık, Dikleştirilmiş, Kakül, Uzun, Uzun dalgalı, Orta boy, Örgülü, Topuz, At kuyruğu
- Kıyafet `giy`: sweat, kapson, tisort, gomlek, kazak, mont, hirka, kolej, takim, uniforma. Üstüne: `yelek onluk kravat scarf`
- Baş: `cap bere kasket hijab phones pin glasses sun beard mous`
- Kişi: `kadin` (true/false), `yasli`, `cil`, `yuz` (oval kose uzun yuvarlak kadin kuzun), `burun` (duz kemerli genis top ince kalkik uzunca), `kas:'gur'`

Kural: `hijab` varsa kollar ve bacaklar hep kapalıdır; kod bunu kendisi uygular.

Kulaklık (`phones`) portrede ayrı katmandır (`ciz.js` içinde `kulaklik`): bant saçın, şapkanın ya da örtünün tepesine kendiliğinden oturur. Yeni saç eklerken ayrıca bir şey yapmak gerekmez.

## Oyunda kullanım

- Çizim: `student127(seçenekler)` · isimli kişi: `student127(kisi53('burak'))`
- Portre: `portre53(kisi53('burak'),'mutlu',ağız,gözKapalı)` 64×64 tuval verir. İfadeler: normal, mutlu, uzgun, saskin, kizgin, dusunceli. Ağız: 0 kapalı, 1 yarım, 2 açık
- Konuşan ağız: `const m=agiz53(); m.basla(metin); … porYaz53(tuval,bak,ifade,m.tik(dt),kirp); m.sus()`. Harfleri ağız şekline çevirir (şekiller `yuz.js` içindeki `KON`), çeneyi, başı ve kaşı da oynatır. Yeni ekranlarda ağız karelerini elle döndürmeyin, bunu kullanın
- Bir çizimin görünümü: `bak53(sayfa)` · diyalogda konuşanın görünümü: `konusan53(ad)`. Yeni bir isim konuşacaksa `porKim` listesine ekle, portresi kendiliğinden çıkar

Sınama: `node araclar/g53_test.cjs`
