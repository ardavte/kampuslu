#!/usr/bin/env python3
"""Oyuna gömülü PNG resimlerini kayıpsız WebP'ye çevirir: pikseller birebir aynı kalır, dosya küçülür.

  python3 araclar/resimleri_kucult.py          # çevirir ve oyna/index.html'i yazar
  python3 araclar/resimleri_kucult.py --dene   # sadece ne kadar küçüleceğini gösterir

Her resim çevrildikten sonra geri açılıp piksel piksel karşılaştırılır; birebir aynı değilse ya da
küçülmüyorsa PNG olarak bırakılır. <link>/<meta> içindeki resimlere (sekme ikonu vb.) dokunmaz.
Yeni PNG eklendiğinde tekrar çalıştırmak güvenlidir. Gerekli: pip install pillow
"""
import base64, io, os, re, sys
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + os.sep
P = R + 'oyna/index.html'
dene = '--dene' in sys.argv
with open(P, encoding='utf-8', newline='') as f:
    h = f.read()

parca, son, once, sonra, n, atla = [], 0, 0, 0, 0, 0
for m in re.finditer(r'data:image/png;base64,([A-Za-z0-9+/=]+)', h):
    bas = h.rfind('<', 0, m.start())
    if h[bas:bas + 5].lower() in ('<link', '<meta') and '>' not in h[bas:m.start()]:
        continue
    raw = base64.b64decode(m.group(1))
    im = Image.open(io.BytesIO(raw))
    im.load()
    if 'icc_profile' in im.info or 'gamma' in im.info:
        atla += 1
        continue
    rgba = im.convert('RGBA')
    hedef = rgba if rgba.getextrema()[3][0] < 255 else rgba.convert('RGB')
    o = io.BytesIO()
    hedef.save(o, 'WEBP', lossless=True, quality=100, method=6, exact=True)
    w = o.getvalue()
    if len(w) >= len(raw) or Image.open(io.BytesIO(w)).convert('RGBA').tobytes() != rgba.tobytes():
        atla += 1
        continue
    parca += [h[son:m.start()], 'data:image/webp;base64,' + base64.b64encode(w).decode()]
    son = m.end()
    once += len(raw)
    sonra += len(w)
    n += 1
parca.append(h[son:])
yeni = ''.join(parca)
print('%d resim çevrildi (%d atlandı): %d KB → %d KB · oyun dosyası %d KB → %d KB'
      % (n, atla, once // 1024, sonra // 1024, len(h.encode()) // 1024, len(yeni.encode()) // 1024))
if n and not dene:
    with open(P, 'w', encoding='utf-8', newline='') as f:
        f.write(yeni)
