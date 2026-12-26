"""Ayazağa'nın kendi insanları: 12 arkadaş, görevliler, kediler ve Eksik Kare'nin kahramanı.

Davutpaşa'daki kişiler bu oyunda hiç görünmez. Arkadaşların bilgileri ekler/arkadaslar.js'te, yüz yüze sohbetleri
senaryo/*.txt'te, ses kayıtları ayazaga/ses/ klasöründedir. Bu dosya onları motordaki yerlerine koyar.
"""
import glob
import os
import re

import metin

B = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(B))

# ---------------------------------------------------------------- senaryo


def iz57(x):
    """Ses kaydının adı: `kişi numarası|söz` metninin FNV-1a özeti (motor.js sesIzi ile aynı)."""
    h, b = 2166136261, x.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h = ((h ^ (b[i] | b[i + 1] << 8)) * 16777619) & 0xffffffff
    return '%08x' % h


def sozler(l):
    """Bir senaryo satırındaki arkadaş sözleri (koşul ve duygu işaretleri atılmış)."""
    for p in (l.split(' :: ', 1)[1].split(' || ') if l.startswith('- ') else [l]):
        yield re.sub(r'^[muskd]\|\s*', '', re.sub(r'^\[[^\]]+\]\s*', '', p.strip()))


def senaryo():
    """(arkadaş bölümleri, kısa sözler, beklenen kayıtlar) döndürür; yazım hatasında durur."""
    hata, bolum, bek = [], [], {}
    for n, f in enumerate(sorted(glob.glob(B + '/senaryo/[01][0-9]_*.txt'))):
        ad, iz, grup = os.path.basename(f), set(), 0
        L = [x.rstrip() for x in open(f, encoding='utf-8')]
        if int(ad[:2]) != n or not re.match(r'@%d \w+$' % n, L[0]):
            hata.append('%s: ilk satır "@%d Ad" olmalı' % (ad, n))
        for k, l in enumerate(L + ['']):
            yer = '%s:%d' % (ad, k + 1)
            sec = re.match(r'- (.+?) >(\w+)\+? :: .+$', l)
            if l.startswith('- '):
                grup += 1
                if not sec or len(sec[1]) > 44:
                    hata.append('%s: seçim okunamadı ya da 44 harften uzun' % yer)
                    continue
                iz.add(sec[2])
            else:
                if grup and not 2 <= grup <= 3:
                    hata.append('%s: seçim sayısı %d' % (yer, grup))
                grup = 0
            if not l or l[0] in '@#':
                continue
            for c in re.findall(r'\[([^\]]+)\]', l):
                hata += ['%s: [%s] izi daha önce hiçbir seçimde yok' % (yer, x) for x in c.split('+') if x.lstrip('!')[0] != '~' and x.lstrip('!') not in iz]
            for t in sozler(l):
                if not t or len(t) > 150 or re.search(r"[|>\[\]`\\{}']", t):
                    hata.append('%s: söz okunamadı, uzun ya da yasak işaretli: %s' % (yer, t[:60]))
                bek[iz57('%d|%s' % (n, t))] = (ad, t)
        bolum.append('\n'.join(x for x in L if x))
    kisa, kim = [], None
    for l in open(B + '/senaryo/92_kisa.txt', encoding='utf-8'):
        l = l.rstrip()
        if not l or l[0] == '@':
            continue
        kisa.append(l)
        if l.startswith('# '):
            kim = int(re.match(r'# (?:acilis|tekrar|veda)(\d+)$', l)[1])
        else:
            for t in sozler(l):
                bek[iz57('%d|%s' % (kim, t))] = ('92_kisa.txt', t)
    if hata or len(bolum) != 12:
        raise ValueError('Ayazağa senaryosu: ' + ('\n'.join(hata) or '%d arkadaş var, 12 olmalı' % len(bolum)))
    return '\n'.join(bolum), '\n'.join(kisa), bek


def sesler():
    return sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(R, 'ayazaga', 'ses', '*.mp3')))


# ---------------------------------------------------------------- görevliler, kediler, Hülya

GOREVLI = [('Hasan', 'Cemal', ' Abi'), ('Ramazan', 'İsmail', ' Amca'), ('Ayten', 'Gülsüm', ' Abla'), ('Kemal', 'Yaşar', ' Abi'),
           ('Zeynep', 'Nihal', ' Hoca'), ('Selin', 'Perihan', ' Hanım'), ('Burak', 'Onur', ' Abi'), ('Burak', 'Onur', r' \(4\. sınıf\)')]
KEDI = [('Pamuk', 'Dipnot'), ('Tarçın', 'Köfte'), ('Kömür', 'Perde'), ('Duman', 'Hello'), ('Boncuk', 'Benek'), ('Paşa', 'Fındık'),
        ('Fıstık', 'Şeftali'), ('Zeytin', 'Volt'), ('Limon', 'Kuvars'), ('Prenses', 'Latte'), ('Mırnav', 'Vızvız'), ('Simit', 'Balık')]
KUNYE = {
    'zeynep_hoca': "{yuz:'oval',burun:'uzunca',kadin:true,skin:'#fbe3cf',hair:'#2a1c22',hs:'Kakül',goz:'#4a6a8a',top:'#2f7a72',giy:'takim',ikinci:'#fff0d2',pants:'#2b3245',shoe:'#2b2b2b',glasses:'#8a2f4a'}",
    'selin_hanim': "{yuz:'yuvarlak',burun:'ince',kadin:true,yasli:true,skin:'#f1c9a5',hair:'#a89a94',hs:'Topuz',goz:'#6b4423',top:'#b0465a',giy:'hirka',ikinci:'#fff0d2',pants:'#4a3a5a',shoe:'#6b3a24',glasses:'#2a2230'}",
    'burak': "{yuz:'uzun',burun:'kemerli',kadin:false,skin:'#c9966b',hair:'#3a2616',hs:'Kıvırcık',goz:'#5b3a1e',glasses:'#2a2230',top:'#3f8a5a',giy:'kapson',ikinci:'#f2efe6',pants:'#3a3f55',shoe:'#d8443e',bag:'#e2a23a'}",
    'hasan_abi': "{yuz:'yuvarlak',burun:'top',kadin:false,skin:'#e0b48c',hair:'#6b4423',hs:'Kısa',goz:'#4a7a5a',cap:'#1f4a3a',beard:true,top:'#2f5a48',giy:'gomlek',yelek:'#f2d22e',pants:'#2b3245',shoe:'#1a1a1a'}",
    'ayten_abla': "{yuz:'kuzun',burun:'ince',kadin:true,skin:'#dcae84',hair:'#5a2f1e',hs:'Örgülü',goz:'#5b3a1e',top:'#e0607a',giy:'tisort',ikinci:'#f2efe6',onluk:'#fff0d2',pants:'#4a5a7a',shoe:'#2b2b2b'}",
    'kemal_abi': "{yuz:'kose',burun:'genis',kas:'gur',kadin:false,yasli:true,skin:'#d8a77c',hair:'#c9c9cc',hs:'Kısa',goz:'#4a6a8a',mous:true,top:'#7fb2dc',giy:'uniforma',ikinci:'#8a2f3a',toka:'#8a2f3a',pants:'#33405a',shoe:'#1a1a1a'}",
    'ramazan_amca': "{yuz:'uzun',burun:'kemerli',kadin:false,yasli:true,skin:'#c9966b',hair:'#e6e6e8',hs:'Kısa',goz:'#5b3a1e',kasket:'#6b4a2e',glasses:'#3a3a48',beard:true,top:'#3a6fb3',giy:'gomlek',onluk:'#f2efe6',pants:'#5a4a3a',shoe:'#3a2418'}",
    'leyla': "{yuz:'oval',burun:'kalkik',kadin:true,skin:'#e0b48c',hair:'#7a3a22',hs:'Orta boy',goz:'#4f8a4f',top:'#c4577a',giy:'mont',ikinci:'#fff0d2',scarf:'#3a8fb3',pants:'#3a3f55',shoe:'#f0f0f0'}"}


def kisiler(K):
    """Görevlilerin ve kedilerin adları, yüzleri. En sonda uygulanır: bütün sözlerin içini gezer."""
    h = r'(?<![A-Za-zÇĞİÖŞÜçğıöşü0-9_])'
    for eski, yeni, unvan in GOREVLI:
        K.s = re.sub(h + eski + '(?=' + unvan + ')', yeni, K.s)
    K.d("[/Zeynep/,'zeynep_hoca'],[/Selin/,'selin_hanim'],[/Burak/,'burak'],[/Güvenlik|Hasan/,'hasan_abi'],[/Ayten/,'ayten_abla'],[/Kemal|Şoför/,'kemal_abi'],[/Ramazan|Simitçi/,'ramazan_amca']",
        "[/Nihal/,'zeynep_hoca'],[/Perihan/,'selin_hanim'],[/^Onur/,'burak'],[/Güvenlik|Cemal/,'hasan_abi'],[/Gülsüm/,'ayten_abla'],[/Yaşar|Şoför/,'kemal_abi'],[/İsmail|Simitçi/,'ramazan_amca']")
    K.yumusak(('“Mert wanted to buy', '“Selim wanted to buy'), ('Why did Mert rent', 'Why did Selim rent'))
    K.d("[/^Leyla/,'leyla']", "[/^Hülya/,'leyla']")
    K.d("if(/Zeynep/.test(nm))return'zeynep_hoca'", "if(/Nihal/.test(nm))return'zeynep_hoca'")
    K.d("/Kantin|Ayten|Kütüphaneci|Selin|Yemekhane/", "/Kantin|Gülsüm|Kütüphaneci|Perihan|Yemekhane/")
    K.d("if(/Burak/.test(nm))return'ogrenci_erkek'", "if(/^Onur/.test(nm))return'ogrenci_erkek'")
    K.s = K.s.replace('Kömür mü, Pamuk mu', 'Perde mi, Dipnot mu')
    # kedi adı büyük harfle başlar; yemek adları (Limonata, Tarçınlı, Simitçi) kelime sınırında ayrılır
    a, z = K.s.index("const CATS=[['Pamuk'"), K.s.index('const TALK=[')
    kume = K.s[a:z]
    for eski, yeni in KEDI:
        kume = kume.replace("['%s'," % eski, "['%s'," % yeni)
    K.s = K.s[:a] + kume + K.s[z:]
    for eski, yeni in KEDI:
        if eski in ('Pamuk', 'Tarçın', 'Kömür', 'Mırnav'):
            K.s = metin.Ad(eski, yeni)(K.s, [])
    for ad, bak in KUNYE.items():
        K.r(r'\n %s:\{[^}]*\}' % ad, '\n %s:%s' % (ad, bak), 1)


# ---------------------------------------------------------------- Eksik Kare

SAYFA = """ const pages=[
  [2,'Mavi kapak','SDKM’nin girişinde, basamağın kenarında unutulmuş mavi bir defter. İlk sayfada “Hülya Soylu, Fotoğraf Kulübü” yazıyor. Arasından katlanmış bir ilan çıkıyor. “KAYIP. En son 17 Mayıs’ta okulda görüldü.” İlandaki kız, defterdeki vesikalıktan sana bakıyor.'],
  [3,'İade fişi','Defterdeki fişin izinden kitabı buldun. Kapağının içinde bir fotoğraf saklı. Hülya, bir çınarın altına boş sandalyeler diziyor. Arkasında kendi el yazısıyla “MED Çimleri, her sandalyede bir gölge” yazıyor.'],
  [1,'Altıncı sandalye','Yağmur fotoğraftaki gölgeleri bugünküyle karşılaştırıyor. “Güneş bu açıya mayısta gelir, saat dört buçuk.” Bankın altında kulübün eski metal etiketi duruyor. Üstündeki altı çizgiden biri kırmızı. “Bu bir bant numarası,” diyor Yağmur. “Ozan’ın arşivinde aynısı var.”'],
  [5,'Tepsi sesleri','Ozan yemekhanede eski bandı dinletiyor. Çatal seslerinin arasında Hülya gülüyor. “Babam iyileşsin, serginin son karesini birlikte çekeceğiz.” Arkadan bir anons geliyor. “Mühendishane Ringi kalkmak üzere.” Kayıt, kayıp ilanından iki gün sonra yapılmış.'],
  [0,'Ters yönde','Arı Kapı’da Yağmur telefonunu uzatıyor. Kulübün eski başkanı yazmış. “Hülya babasının yanına gitmişti. Üç gün sonra haber verdi, aramayı bıraktık. O ilan hâlâ duruyor mu?” Mesajın altında sararmış bir zarfın fotoğrafı var. Üstünde senin fakültenin adı yazıyor.'],
  [4,'Gönderilmeyen mektup','Fakültenin arşivinde zarfı açıyorsun. “Kaydımı dondurdum, bir daha dönemedim. Boş sandalyeler, veda edemeden gidenler içindi. Sonuncusu benimmiş.” Zarfın içinde dört damgalı küçük bir kart var. “Buraya hangi yoldan geldiğini hatırla.”'],
  [3,'Bir cevap','Kütüphanede telefonun titriyor. “Ben Hülya. Babam iyi. Şimdi birlikte küçük bir fotoğrafçı dükkânı işletiyoruz. Beni aradığınızı duydum, o sergiyi yıllar sonra ilk defa düşündüm. SDKM’ye gelirsem bana bir sandalye ayırır mısın?”'],
  [2,'Eksik kare','SDKM’nin kapısında, boynunda eski bir makineyle bekliyor. “Siz beni ararken ben de bu defteri arıyordum,” diyor Hülya. “En son burada, babamın telefonunu açarken elimdeydi.” Sandalyeyi yerine koyuyorsun. Deklanşör iki kez ses çıkarıyor. “Biri senin. Ötekini ne yapalım?”']
 ];
 const hints=['SDKM’nin basamaklarında mavi bir köşe görünüyor.','Fişteki kitabın peşine düş.','Fotoğraftaki çınarın yerini bul.','Ozan’la bandı dinle.','Banttaki ringin kalktığı durağa git.','Zarfı fakültende ara.','Yağmur’la okuma salonunun önünde buluş.','Hülya’ya bir sandalye götür.'];
 const endings=['Hülya’yla birlikte altı fotoğrafı SDKM’de sergilediniz. İlk ziyaretçi cebinden bir aile fotoğrafı çıkarıp boş sandalyeye bıraktı. Sergi artık yedi kare.','Fotoğrafı defterin arasına koyup Hülya’ya verdin. Bir hafta sonra sana bir kart geldi. Altı sandalye, bir baba, bir kız. Arkasında “Babamla ilk sergimiz. Teşekkür ederim.” yazıyor.'];
"""
SAHNE = """ const scenes={
  1:[['Yağmur','Bir dakika… İlanda 17 Mayıs yazıyor. Dedemin defterine göre o gün hava çok açıkmış.'],['Sen','Fotoğraftaki kızın adı Hülya. Onu bulan olmuş mu?'],['Yağmur','Bilmiyorum. Ama şu fişteki kitap hâlâ kütüphanede olabilir.']],
  3:[['Yağmur','Gölgelere bak, hepsi aynı yana yatıyor. Demek ki öğleden sonra çekilmiş.'],['Sen','Fotoğrafta altı sandalye var. Burada sadece bir bank.'],['Yağmur','Altına baksana. Bu kırmızı çizgiyi Ozan’ın bantlarında gördüm.']],
  4:[['Ozan','Radyo odasındaki eski kasetçalar hâlâ çalışıyor. Şu çatal sesinden hemen sonra dinle.'],['Hülya · bant kaydı','Baba, ışığın en güzel olduğu saatte gel. Son kareyi sana sakladım.'],['Ozan','Kutunun üstünde 19 Mayıs yazıyor. İlanı bir daha açsana.']],
  8:[['Hülya','Sandalye de gelmiş! Yerini göstereyim.'],['Sen','Bu sefer sen de kadraja gir. Zamanlayıcıyı kurdum.'],['Hülya','Babam buna çok sevinecek. Peki, ikinci baskıyı ne yapalım?']]
 };
"""


def eksik_kare(K):
    d, b = K.d, K.blok
    b(" const pages=[\n  [2,'Mavi kapak'", " const names=['İlk adım'", SAYFA)
    b(" const scenes={\n  1:[['Ece'", " const leyla=student127(", SAHNE)
    for eski, yeni in (
            ("['eksik8','Eksik Kare','Leyla’nın hikâyesini tamamla']", "['eksik8','Eksik Kare','Hülya’nın hikâyesini tamamla']"),
            ("msgPush('Ece',n===0?'SDKM’de bir defter buldum. Gelip bakar mısın?", "msgPush('Yağmur',n===0?'SDKM’de bir defter buldum. Gelip bakar mısın?"),
            ("'Leyla, kep attığın anı da fotoğrafladı.'", "'Hülya, kep attığın anı da fotoğrafladı.'"),
            ("<p>Leyla’nın sesini duyduğun kayıt 19 Mayıs tarihli.", "<p>Hülya’nın sesini duyduğun kayıt 19 Mayıs tarihli."),
            ("Leyla Aksu · '+i+' / 8 sayfa", "Hülya Soylu · '+i+' / 8 sayfa"),
            ("btn126('Leyla’ya kalsın','g8share:1')", "btn126('Hülya’ya kalsın','g8share:1')"),
            ("“17 Mayıs. Leyla Aksu, son kez", "“17 Mayıs. Hülya Soylu, son kez"),
            ("'19 Mayıs’ta Leyla hâlâ kampüsteymiş.", "'19 Mayıs’ta Hülya hâlâ kampüsteymiş."),
            ("msgPush('Leyla',s.end?'Annem fotoğrafı tezgâhın üstüne astı. Yolun düşerse bekleriz.':'Serginin ilk ziyaretçisi annemdi.", "msgPush('Hülya',s.end?'Babam fotoğrafı tezgâhın üstüne astı. Yolun düşerse bekleriz.':'Serginin ilk ziyaretçisi babamdı."),
            ("'Leyla deklanşöre bastığında", "'Hülya deklanşöre bastığında"),
            ("'Zarf açıldı. Ece mektubu kulübe iletti.'", "'Zarf açıldı. Yağmur mektubu kulübe iletti.'")):
        d(eski, yeni)
    # mezuniyet: en yakın arkadaşın veda sözü
    b("   ['Sana bir baskı ayırdım. İlk günkü gibi,", "[best]||", "   peers126[best].kep||")
    d("peers126[best].kep||[best]||", "peers126[best].kep||")
    # dönem projesi: Melis kedileri değil arıları sayar
    d("['Saha notları',2,1,'Bahçede kaç kedi yaşadığını araştırıyoruz. Aynı kediyi iki kere saymayı nasıl önleriz?','Her miyavlamayı sayalım','Tüy desenlerini kaydedelim','Kulağı benekli olanı üç defa görmüşüz. İyi ki not almışız.']",
      "['Saha notları',2,1,'Bahçeye bir saatte kaç arı geldiğini sayıyoruz. Aynı arıyı iki kere saymayı nasıl önleriz?','Her vızıltıyı sayalım','Gelenleri küçük boyayla işaretleyelim','Sırtı mavi noktalı olan üç defa gelmiş. İyi ki işaretlemişiz.']")
    d("'Aynı kedi defalarca seslenebilir.'", "'Aynı arı defalarca vızıldayabilir.'")


# ---------------------------------------------------------------- 12 arkadaş

SAHNE_ARKA = """  if(k===7)azArka(i,r);
"""


def arkadaslar(K, ek):
    d, b = K.d, K.blok
    b('const peers126=[', 'let actors126=[]', ek('arkadaslar.js') + "const peers126=AZ_KISI.map(k=>({...k,look:[0,0,0,0,0,0]}));\n")
    b("  const s=student127({...outfit,...[\n", "  const target=peerDest(i)", "  const s=student127({...outfit,sabit:false,...p.style});\n")
    d("'Ben Ece. Aynı öğrenci grubundayız! Arı Kapı’dayım. Kampüsü beraber keşfedelim mi?'", "'Ben Yağmur. Aynı öğrenci grubundayız! Arı Kapı’dayım. Kampüsü beraber gezelim mi? Hava durumu benden.'")
    # --- G36: ilişkiler
    b(" const extra=[\n", " for(const [name,title,tone,look", " const extra=[];\n")
    b(" const stories=[\n", " const links=[[4,8", " const stories=AZ_KISI.map(k=>({bio:k.bio,invite:k.invite,scene:k.scene.split('|'),arc:k.arc.split('|'),end:k.end}));\n")
    b(" const links=[[4,8", " const venues=[", " const links=AZ_BAG;\n")
    b(" const venues=[", "\n", " const venues=AZ_KISI.map(k=>k.venue);")
    b(" const morning=[\n", " const names=['Tanışma'", " const morning=AZ_KISI.map(k=>k.sabah);\n")
    b(" const EVET38=[", "\n", " const EVET38=AZ_KISI.map(k=>k.evet);")
    b(" const HAYIR38=[", "\n", " const HAYIR38=AZ_KISI.map(k=>k.hayir);")
    b(" const gestures=[\n", " function gift(i){", " const gestures=AZ_KISI.map(k=>[...k.jest.slice(0,3),t=>k.jest[3](t,n=>dist(places126[n]))]);\n")
    b(" const dailyWords=[", "\n", " const dailyWords=AZ_KISI.map(k=>k.gun);")
    d("dm(8,'Nehir bugün üçüncü kez senin nerede olduğunu sordu. Senin haberin var mı?')", "dm(8,'Derin bugün üçüncü kez senin nerede olduğunu sordu. Haberin olsun.')")
    d("&&!(i===3&&j===6||i===6&&j===3)", "")
    d("['Fotoğraf kulübü',bDoor(bName(/^Süleyman Demirel/))],['İnşaat',bDoor(bName(/^İnşaat Fakültesi$/))]", "['Radyo odası',bDoor(bName(/^Süleyman Demirel/))],['Takımlar Köyü',poiPos(/^Öğrenci Takımları Köyü$/)]")
    d("['Teknokent',bDoor(bName(/^ARI-3$/))||campusPoint()]]", "['Teknokent',bDoor(bName(/^ARI-3$/))||campusPoint()],...AZ_YER()]")
    d("if(places126.length<=12)return p;", "if(places126.length<=17)return p;")
    d("r.cat??='Pusula'", "r.cat??='Meşe'")
    d("'Birlikte baktığınız kedi · '", "'Birlikte baktığınız kovan · '")
    # özel buluşma resimleri
    d("k===7&&[6,7,9,11].includes(i)", "k===7&&[3,6,9].includes(i)")
    d("if(k===2||i===9||i===7)for(let a=0;a<3;a++)", "if(k===2||k===7&&i===9)for(let a=0;a<3;a++)")
    d("else for(const x of [111,165]){", "else if(k!==7)for(const x of [111,165]){")
    d("  const gap=k===6?52:", SAHNE_ARKA + "  const gap=k===6?52:")
    b("  if(k===7){\n   // İki kişinin arasındaki küçük hatıra eşyası", "  if(R(i).step>=2)for(const [y,x,w] of", "  if(k===7)azEsya(i,r,144,inside?64:69,peers126[i].tone);\n")
    # --- G57: yüz yüze sohbet
    bolum, kisa, bek = senaryo()
    a = K.s.index('const METIN=`') + len('const METIN=`')
    z = K.s.index('\n@* ', a)
    K.s = K.s[:a] + bolum + K.s[z:]
    d("\n[~sevgili] Şimdiden özledim. Hadi git.`;", "\n[~sevgili] Şimdiden özledim. Hadi git.\n" + kisa + "`;")
    var = sesler()
    b(" const SESLER=new Set('", "'.split(' '))", " const SESLER=new Set('" + ' '.join(v for v in var if v in bek))
    d("fetch('../oyna/ses/'+iz+'.mp3')", "fetch('ses/'+iz+'.mp3')")
    b(" const PERDE=[", "\n", " const PERDE=AZ_KISI.map(k=>k.perde);")
    d("peers126[i].style?.hs==='Kıvırcık'||/^(Aras|Can|Eren|Kerem|Mert|Baran)$/.test(peers126[i].name)?1:0", "peers126[i].style.kadin?0:1")
    b("    if(i===2&&h.b===hik[i].length)G36.kedi(2,", "\n", "    if(i===2&&h.b===hik[i].length)G36.kedi(2,'Meşe');")
    # her arkadaşın kendi açılış, ikinci geliş ve veda sözleri vardır; ortak günlük sohbet (kayıtsız) ortak sözlerle biter
    d("if(f.talk===LF.day){ac(i);return menu(i,kisaSoz('tekrar',i))}", "if(f.talk===LF.day){ac(i);Y.oz=1;return menu(i,kisaSoz('tekrar',i))}")
    d("'. bölüm / '+hik[i].length});Y.k=b.k.slice();", "'. bölüm / '+hik[i].length});Y.oz=1;Y.k=b.k.slice();sesHazirla(i,[...kisa['acilis'+i],...kisa['veda'+i]]);")
    d("  let l=kisa[tur].filter(x=>tutar(x.c,i)&&!sonKisa.includes(x));if(!l.length)l=kisa[tur];",
      "  const hep=Y?.oz?kisa[tur+i]:tur==='acilis'?ACILIS.map(t=>({t})):kisa[tur].filter(x=>tutar(x.c,i));let l=hep.filter(x=>!sonKisa.includes(x));if(!l.length)l=hep;")
    d("soyle([ilk||{t:ACILIS[Math.floor(Math.random()*ACILIS.length)]},{sec}])", "soyle([ilk||kisaSoz('acilis',i),{sec}])")
    eksik = ['%s: %s' % v for k, v in bek.items() if k not in var]
    fazla = [v for v in var if v not in bek]
    K.uyari += ['kaydı olmayan söz: ' + v for v in eksik[:6]] + (['… toplam %d söz kayıtsız' % len(eksik)] if len(eksik) > 6 else []) + (['kullanılmayan %d ses kaydı' % len(fazla)] if fazla else [])


def uygula(K, ek):
    arkadaslar(K, ek)
    eksik_kare(K)
    kisiler(K)
