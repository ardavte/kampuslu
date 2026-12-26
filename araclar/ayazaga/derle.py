#!/usr/bin/env python3
"""Kampüslü: Ayazağa derleyicisi.

  python3 araclar/ayazaga/derle.py          → ayazaga/ klasörünü yeniden üretir
  python3 araclar/ayazaga/derle.py --dene   → dosya yazmadan yamaları dener

Ayazağa ayrı bir kopya değildir: oyna/index.html (Davutpaşa) motorundan derlenir. Harita harita.json'dan,
yer/bölüm/metin farkları yamalar.py ve metin.py'den, kişiler arkadaslar.py'den, yalnız Ayazağa'ya özgü kod ekler/*.js'ten gelir.
ayazaga/index.html elle DÜZENLENMEZ. yayinla.py her yayında bu betiği kendisi çalıştırır; bir yama tutmazsa
Ayazağa'nın eski sürümü yerinde kalır ve uyarı yazılır, Davutpaşa yayını etkilenmez.
"""
import json, os, re, sys

B = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(os.path.dirname(B))
sys.path.insert(0, B)
import arkadaslar, metin, yamalar  # noqa: E402


class Yama(Exception):
    pass


class Kaynak:
    """Metin üzerinde çapa denetimli yamalar. Çapa bulunamazsa derleme durur."""

    def __init__(self, s):
        self.s = s
        # gömülü görsel/ses verileri yamalardan korunur
        self.veri = []
        self.uyari = []

        def sakla(m):
            self.veri.append(m.group(0))
            return '\x01%d\x02' % (len(self.veri) - 1)
        self.s = re.sub(r'(?:data:[a-z]+/[a-z0-9.+-]+;base64,)?[A-Za-z0-9+/]{400,}={0,2}', sakla, self.s)

    def d(self, eski, yeni, n=1):
        k = self.s.count(eski)
        if k != n:
            raise Yama('%d yerine %d kez bulundu: %r' % (n, k, eski[:140]))
        self.s = self.s.replace(eski, yeni)

    def yumusak(self, *ciftler):
        """Sohbet/hikâye satırları sık değişir: satır yoksa derleme durmaz, uyarı yazılır."""
        for eski, yeni in ciftler:
            if eski in self.s:
                self.s = self.s.replace(eski, yeni)
            else:
                self.uyari.append(eski)

    def hepsi(self, eski, yeni, enaz=1):
        k = self.s.count(eski)
        if k < enaz:
            raise Yama('en az %d olmalıydı, %d bulundu: %r' % (enaz, k, eski[:140]))
        self.s = self.s.replace(eski, yeni)

    def r(self, kalip, yeni, n=1, bayrak=0):
        self.s, k = re.subn(kalip, yeni if callable(yeni) else (lambda m: yeni), self.s, flags=bayrak)
        if n is not None and k != n:
            raise Yama('%d yerine %d kez eşleşti: /%s/' % (n, k, kalip[:140]))

    def blok(self, bas, son, yeni, dahil=False):
        """bas ile başlayan, son'dan hemen önce biten parçayı değiştirir."""
        if self.s.count(bas) != 1:
            raise Yama('blok başı %d kez: %r' % (self.s.count(bas), bas[:140]))
        i = self.s.index(bas)
        j = self.s.find(son, i + len(bas))
        if j < 0:
            raise Yama('blok sonu yok: %r' % son[:140])
        if dahil:
            j += len(son)
        self.s = self.s[:i] + yeni + self.s[j:]

    def once(self, capa, ek):
        self.d(capa, ek + capa)

    def sonra(self, capa, ek):
        self.d(capa, capa + ek)

    def bitir(self):
        return re.sub('\x01(\\d+)\x02', lambda m: self.veri[int(m.group(1))], self.s)


def oku(*p):
    with open(os.path.join(R, *p), encoding='utf-8', newline='') as f:
        return f.read()


def yaz(s, *p):
    y = os.path.join(R, *p)
    os.makedirs(os.path.dirname(y), exist_ok=True)
    with open(y, 'w', encoding='utf-8', newline='') as f:
        f.write(s)


def ek(ad):
    return oku('araclar', 'ayazaga', 'ekler', ad)


def manz():
    import base64
    o = {}
    for ad in sorted(os.listdir(os.path.join(B, 'manzara'))):
        with open(os.path.join(B, 'manzara', ad), 'rb') as f:
            o[ad[:-5]] = 'data:image/webp;base64,' + base64.b64encode(f.read()).decode()
    return json.dumps(o)


def gorsel(K):
    """gorsel/*.webp: aynı adlı gömülü görselin yerine geçer (yazısız ring otobüsleri)."""
    import base64
    for ad in sorted(os.listdir(os.path.join(B, 'gorsel'))):
        m = re.search(r'"%s": ?"\x01(\d+)\x02"' % ad[:-5], K.s)
        if not m:
            raise Yama('görsel yok: ' + ad)
        with open(os.path.join(B, 'gorsel', ad), 'rb') as f:
            K.veri[int(m.group(1))] = 'data:image/webp;base64,' + base64.b64encode(f.read()).decode()


def derle():
    K = Kaynak(oku('oyna', 'index.html'))
    gorsel(K)
    harita = oku('araclar', 'ayazaga', 'harita.json').strip()
    S = json.loads(oku('araclar', 'ayazaga', 'surum.json'))
    yamalar.manzara(K, manz())
    yamalar.yapi(K, harita, ek)          # harita ve Davutpaşa'ya özgü kod
    K.s = metin.cevir(K.s)               # yer adları ve ekleri
    yamalar.icerik(K, ek)                # İTÜ içeriği (metinden sonra)
    arkadaslar.uygula(K, ek)             # Ayazağa'nın kendi insanları
    yamalar.surum(K, S)
    return K.bitir(), S, K.uyari


def main():
    try:
        h, S, U = derle()
    except (Yama, ValueError) as e:
        sys.exit('AYAZAĞA YAMASI TUTMADI: %s' % e)
    for u in U:
        print('  uyarı: değişen satır artık yok →', u[:90])
    if '--dene' in sys.argv:
        print('Yamalar tuttu (%d KB).' % (len(h.encode()) // 1024))
        return
    yaz(h, 'ayazaga', 'index.html')
    yaz(json.dumps(S, ensure_ascii=False, indent=1) + '\n', 'ayazaga', 'surum.json')
    sw = oku('oyna', 'sw.js')
    sw = re.sub(r"kampuslu-v[0-9a-z.]+'", "kampusluaz-v%s'" % S['v'], sw).replace('/^kampuslu-v\\d/', '/^kampusluaz-v\\d/')
    yaz(sw.replace('Kampüslü: Davutpaşa', 'Kampüslü: Ayazağa'), 'ayazaga', 'sw.js')
    M = json.loads(oku('oyna', 'manifest.webmanifest'))
    M.update(name='Kampüslü: Ayazağa', short_name='Ayazağa',
             description="İTÜ Ayazağa Kampüsü'nün gerçek haritasından yapılmış piksel kampüs oyunu.")
    yaz(json.dumps(M, ensure_ascii=False, indent=1) + '\n', 'ayazaga', 'manifest.webmanifest')
    import shutil
    for ad in ('apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png', 'icon-512-maskable.png'):
        src = os.path.join(B, 'simge', ad)
        shutil.copyfile(src if os.path.exists(src) else os.path.join(R, 'oyna', ad), os.path.join(R, 'ayazaga', ad))
    print('Ayazağa v%s derlendi (%d KB).' % (S['v'], len(h.encode()) // 1024))


if __name__ == '__main__':
    main()
