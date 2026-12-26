"""Davutpaşa metinlerini Ayazağa'ya çevirir: yer adları, ekleriyle birlikte (Kışla'ya → SDKM'ye)."""
import re

UNL = 'aeıioöuüAEIİOÖUÜ'
# hedef ad: (ek ünlüsü kalın mı, son ses ünlü mü, tamlama mı, yuvarlak mı, sert ünsüz mü)
KALIN = set('aıouAIOU')

# ek kökleri → durum
EK = [
    (r'(?:n?[dt][ae]n)', 'abl'), (r'(?:n?[dt][ae])', 'lok'), (r'(?:n[ıiuü]n|[ıiuü]n)', 'gen'),
    (r'(?:y?l[ae])', 'ins'), (r'(?:[yn]?[ae])', 'dat'), (r'(?:[yn]?[ıiuü])', 'acc'),
]


def ses(ad, oku=None):
    """Adın okunuşunun son ünlüsü ve son harfi."""
    o = oku or ad
    v = [c for c in o if c in UNL]
    return v[-1], o[-1] in UNL, o[-1]


def ekle(ad, durum, kuyruk, tamlama, oku=None):
    v, unlu, son = ses(ad, oku)
    kalin = v in 'aıouAIOU'
    yuv = v in 'ouöüOUÖÜ'
    a = 'a' if kalin else 'e'
    i = ('u' if kalin else 'ü') if yuv else ('ı' if kalin else 'i')
    sert = not unlu and son in 'fstkçşhp'
    if tamlama:
        k = {'lok': 'nd' + a, 'abl': 'nd' + a + 'n', 'dat': 'n' + a, 'acc': 'n' + i, 'gen': 'n' + i + 'n', 'ins': 'yl' + a}[durum]
    else:
        d = 't' if sert else 'd'
        k = {'lok': d + a, 'abl': d + a + 'n', 'dat': ('y' if unlu else '') + a, 'acc': ('y' if unlu else '') + i,
             'gen': ('n' if unlu else '') + i + 'n', 'ins': ('y' if unlu else '') + 'l' + a}[durum]
    return k + kuyruk


def durum_bul(ek):
    for p, d in EK:
        m = re.match(p + r'(ki(?:ler|n)?.*|y[ıiuü]m|y[ıiuü]z|yken|dir|d[ıiuü]r|ym[ıi]ş|)$', ek)
        if m:
            return d, m.group(1)
    return None, None


class Ad:
    def __init__(self, eski, yeni, tamlama=False, oku=None, sinir=True):
        self.eski, self.yeni, self.tamlama, self.oku = eski, yeni, tamlama, oku
        h = 'A-Za-zÇĞİÖŞÜçğıöşü0-9_'
        on = '(?<![%s])' % h if sinir else ''
        self.re = re.compile(on + re.escape(eski) + r"(?:(\\?['’])([a-zçğıöşü]+)|(?![%s]))" % h)

    def __call__(self, s, artan):
        def f(m):
            if not m.group(1):
                return self.yeni
            d, k = durum_bul(m.group(2))
            if not d:
                artan.append(m.group(0))
                return self.yeni + m.group(1) + m.group(2)
            return self.yeni + m.group(1) + ekle(self.yeni, d, k, self.tamlama, self.oku)
        return self.re.sub(f, s)


# Uzun adlar önce. (eski, yeni, tamlama eki alır mı, okunuşu)
ADLAR = [
    Ad('YTÜ Davutpaşa Yerleşkesi', 'İTÜ Ayazağa Yerleşkesi', True),
    Ad('Yıldız Teknik Üniversitesi', 'İstanbul Teknik Üniversitesi', True),
    Ad('Yıldız Teknik Store', '1773 Satış Mekânı', True),
    Ad('YTÜ Store', '1773 Satış Mekânı', True),
    Ad('YTÜ STORE', '1773 SATIŞ', oku='satış'),
    Ad('Davutpaşa Kışlası', 'Süleyman Demirel Kültür Merkezi', True),
    Ad('Davutpaşa Kampüsü', 'Ayazağa Kampüsü', True),
    Ad('Davutpaşa Yerleşkesi', 'Ayazağa Yerleşkesi', True),
    Ad('Fatih Sultan Mehmet Erkek Öğrenci Yurdu', 'Gölet Yurtları', True),
    Ad('Fatih Sultan Mehmet Erkek Yurdu', 'Gölet Yurtları', True),
    Ad('Fatih Sultan Mehmet', 'Gölet Yurtları', True),
    Ad('Gülbahar Hatun', 'Ferhunde Birkan'),
    Ad('İlhan Varank Kütüphanesi', 'Mustafa İnan Kütüphanesi', True),
    Ad('İlhan Varank', 'Mustafa İnan'),
    Ad('Merkez Kütüphanesi', 'Mustafa İnan Kütüphanesi', True),
    Ad('Merkez Kütüphane', 'Mustafa İnan Kütüphanesi', True),
    Ad('Tarihi Kışla', 'SDKM', oku='sedeKAME'),
    Ad('Tarihî Kışla', 'SDKM', oku='sedeKAME'),
    Ad('Kışla', 'SDKM', oku='sedekame'),
    Ad('Ortabahçe', 'MED Çimleri', True),
    Ad('Yıldızbahçe', 'Hafıza Yolu', True),
    Ad('Büyük Ev', 'Fanfan'),
    Ad('BÜYÜK EV', 'Fanfan'),
    Ad('Hokka', '1773 Kafeterya', oku='kafeterya'),
    Ad('Kayıntı Kafe', 'mekanSAL', oku='mekansal'),
    Ad('Kayıntı', 'mekanSAL', oku='mekansal'),
    Ad('Route 95 Coffee', 'Big Slice Pizza', oku='pizza'),
    Ad('Route 95', 'Big Slice Pizza', oku='pizza'),
    Ad('Yıldız Park Cafe', 'Espressolab'),
    Ad('Yirmibirco Kahve', 'Sarıyer Börekçisi', True),
    Ad('Yirmibirco', 'Sarıyer Börekçisi', True),
    Ad('21CO Kahve', 'Sarıyer Börekçisi', True),
    Ad('21CO', 'Sarıyer Börekçisi', True),
    Ad('21co', 'Sarıyer Börekçisi', True),
    Ad('İETT 41AT', 'Mühendishane Ringi', True),
    Ad('41AT', 'Mühendishane Ringi', True),
    Ad('Güngören Ringi', 'Lojman Ringi', True),
    Ad('Fakülte B Kapısı', '1773 Kapısı', True),
    Ad('YTÜ Davutpaşa Ana Giriş Kapısı', 'Arı Kapı'),
    Ad('A Kapısı', 'Arı Kapı'),
    Ad('B Kapısı', '1773 Kapısı', True),
    Ad('Üniversite Camii', 'Abdülhakim Sancak Camii', True),
    Ad('FSM', 'Gölet Yurtları', True),
    Ad('Elektrik Elektronik', 'Elektrik-Elektronik'),
    Ad('Fen Edebiyat', 'Fen-Edebiyat'),
    Ad('Kimya Metalurji', 'Kimya-Metalurji'),
    Ad('Davutpaşa', 'Ayazağa'),
    Ad('YTÜ', 'İTÜ'),
]


def cevir(s, artan=None):
    artan = [] if artan is None else artan
    for a in ADLAR:
        s = a(s, artan)
    cevir.artan = artan
    return s
