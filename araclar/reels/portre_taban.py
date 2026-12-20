#!/usr/bin/env python3
"""Soner'in 64×64 piksel portresi ve ifade paketi (Zeynep Hoca paketiyle aynı düzen):
soner_{ifade}_agiz{0,1,2}.png ve soner_{ifade}_goz_kapali.png · ifadeler: normal, gulumseme, saskin, dusunceli"""
from PIL import Image
import os, sys

OUT = '/home/claude/soner/portreler/'
os.makedirs(OUT, exist_ok=True)
C = {
 'ol': (34, 22, 18), 'ol2': (58, 38, 30),
 'sk': (240, 196, 162), 'sk2': (222, 164, 128), 'sk3': (196, 136, 104), 'skh': (250, 218, 190),
 'h1': (30, 22, 18), 'h2': (46, 33, 26), 'h3': (70, 50, 38), 'h4': (96, 70, 52),
 'br': (32, 22, 16), 'ey': (28, 20, 16), 'iris': (74, 46, 30), 'wh': (250, 250, 246), 'sc': (236, 232, 226),
 'lip': (184, 104, 92), 'lip2': (214, 140, 124), 'mo': (92, 30, 34), 'tg': (204, 96, 104), 'th': (252, 252, 248),
 'bl': (240, 140, 128),
 'j1': (24, 25, 30), 'j2': (38, 40, 47), 'j3': (58, 61, 70), 'zip': (150, 156, 166), 'zip2': (196, 200, 208),
 's1': (120, 124, 132), 's2': (146, 150, 158), 's3': (96, 100, 108), 's4': (172, 176, 184),
 'ap': (246, 246, 246), 'ap2': (204, 206, 210), 'spk': (120, 200, 255), 'dot': (90, 96, 110),
}
W = H = 64

def yeni():
    return [[None] * W for _ in range(H)]

def px(g, x, y, c):
    if 0 <= x < W and 0 <= y < H:
        g[y][x] = C[c] if isinstance(c, str) else c

def rect(g, x0, y0, x1, y1, c):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            px(g, x, y, c)

def row(g, y, x0, x1, c):
    for x in range(x0, x1 + 1):
        px(g, x, y, c)

# ---------- yüz (her satırın yarı genişliği, merkez x=31.5 → sol=32-w, sağ=31+w) ----------
YUZ = {15: 8, 16: 10, 17: 11, 18: 12, 19: 12, 20: 12, 21: 12, 22: 12, 23: 12, 24: 12, 25: 12, 26: 12, 27: 12, 28: 12,
       29: 12, 30: 12, 31: 12, 32: 11, 33: 11, 34: 11, 35: 10, 36: 10, 37: 9, 38: 9, 39: 8, 40: 7, 41: 6, 42: 5, 43: 3}

def taban():
    g = yeni()
    # ceket ve omuzlar
    for y in range(45, 64):
        w = min(31, 14 + (y - 45) * 2 if y < 52 else 28 + (y - 52) // 3)
        row(g, y, 32 - w, 31 + w, 'j1')
    for y in range(47, 64):  # ceket kıvrım ışığı
        px(g, 32 - min(31, 14 + (y - 45) * 2 if y < 52 else 28 + (y - 52) // 3) + 2, y, 'j2')
        px(g, 31 + min(31, 14 + (y - 45) * 2 if y < 52 else 28 + (y - 52) // 3) - 2, y, 'j2')
    # boyun
    rect(g, 27, 41, 36, 47, 'sk2')
    row(g, 42, 28, 35, 'sk3'); row(g, 43, 28, 35, 'sk3')
    # dik yaka (fermuarlı mont)
    for y in range(44, 52):
        row(g, y, 24 - (y - 44) // 3, 27 + (y - 44) // 2, 'j2')
        row(g, y, 36 - (y - 44) // 2, 39 + (y - 44) // 3, 'j2')
    row(g, 44, 24, 27, 'j3'); row(g, 44, 36, 39, 'j3')
    for y in range(46, 64):
        px(g, 31, y, 'j1'); px(g, 32, y, 'zip')
    rect(g, 32, 49, 33, 51, 'zip2'); px(g, 33, 52, 'zip')
    # sırt çantası askıları
    for y in range(48, 64):
        a = 15 - (y - 48) // 4
        rect(g, a, y, a + 6, y, 's1'); px(g, a, y, 's3'); px(g, a + 6, y, 's3'); px(g, a + 2, y, 's2')
        b = 42 + (y - 48) // 4
        rect(g, b, y, b + 6, y, 's1'); px(g, b, y, 's3'); px(g, b + 6, y, 's3'); px(g, b + 4, y, 's2')
    for x in range(16, 22): px(g, x, 47, 's2')
    for x in range(42, 48): px(g, x, 47, 's2')
    rect(g, 13, 56, 19, 57, 's3'); rect(g, 44, 56, 50, 57, 's3')  # askı tokası
    px(g, 15, 56, 's4'); px(g, 48, 56, 's4')
    # kulaklar (kulaklık yok)
    for y in range(25, 34):
        px(g, 19, y, 'sk2'); px(g, 44, y, 'sk2')
        if 26 <= y <= 32: px(g, 18, y, 'sk2'); px(g, 45, y, 'sk2')
    for y in range(27, 31): px(g, 19, y, 'sk3'); px(g, 44, y, 'sk3')
    px(g, 18, 33, 'sk3'); px(g, 45, 33, 'sk3')
    # yüz
    for y, w in YUZ.items():
        row(g, y, 32 - w, 31 + w, 'sk')
    for y, w in YUZ.items():  # yanak-çene gölgesi
        if y >= 30:
            px(g, 32 - w, y, 'sk2'); px(g, 31 + w, y, 'sk2')
        if y >= 38:
            px(g, 33 - w, y, 'sk2'); px(g, 30 + w, y, 'sk2')
    row(g, 41, 26, 37, 'sk2'); row(g, 42, 27, 36, 'sk2'); row(g, 43, 29, 34, 'sk2')
    # burun
    for y in range(28, 32): px(g, 30, y, 'sk2')
    px(g, 31, 29, 'skh'); px(g, 31, 30, 'skh'); px(g, 31, 31, 'skh')
    row(g, 33, 29, 34, 'sk2'); px(g, 30, 32, 'sk2'); px(g, 30, 33, 'sk3'); px(g, 33, 33, 'sk3'); px(g, 33, 32, 'sk2')
    # alın ışığı
    for x in range(25, 39, 3): px(g, x, 20, 'skh')
    return g

def sac(g):
    # üst hacim: yuvarlak tepe
    S = {3: (30, 32), 4: (26, 37), 5: (23, 40), 6: (21, 42), 7: (20, 43), 8: (19, 44), 9: (18, 45), 10: (18, 45),
         11: (17, 46), 12: (17, 46), 13: (17, 46), 14: (17, 46), 15: (17, 46), 16: (18, 45)}
    for y, (a, b) in S.items():
        row(g, y, a, b, 'h1')
    # dağınık tutamlar (tepe ve yanlar)
    for (x, y) in [(28, 3), (35, 3), (36, 4), (24, 4), (41, 5), (19, 7), (44, 7), (17, 9), (46, 9), (16, 12), (47, 13)]:
        px(g, x, y, 'h1')
    # şakaklar: kulak üstünde incelerek biter
    for y in range(17, 21):
        row(g, y, 18, 20, 'h1'); row(g, y, 43, 45, 'h1')
    for y in (21, 22, 23):
        px(g, 19, y, 'h1'); px(g, 44, y, 'h1')
    px(g, 18, 21, 'h2'); px(g, 45, 21, 'h2')
    # perçem: alna düşen dağınık uçlar (kaşların üstünde biter, ortada biraz uzun)
    uc = {21: 18, 22: 18, 23: 19, 24: 18, 25: 17, 26: 18, 27: 19, 28: 19, 29: 18, 30: 17, 31: 18, 32: 19,
          33: 18, 34: 17, 35: 18, 36: 18, 37: 17, 38: 18, 39: 17, 40: 18, 41: 17, 42: 17}
    for x, yb in uc.items():
        for y in range(16, yb + 1):
            px(g, x, y, 'h1')
    for x, yb in uc.items():  # perçem gölgesi
        if g[yb + 1][x] == C['sk']: px(g, x, yb + 1, 'sk2')
    # tel tel ışık: tepeden öne doğru akan parlak çizgiler
    akis = [[(30, 5), (29, 6), (28, 7), (27, 8), (26, 9), (25, 10)],
            [(33, 5), (34, 6), (35, 7), (36, 8), (37, 9), (38, 10), (39, 11)],
            [(36, 6), (37, 7), (39, 8), (40, 9), (41, 10), (42, 11), (43, 12)],
            [(26, 6), (25, 7), (23, 8), (22, 9), (21, 10), (20, 11)],
            [(31, 9), (31, 10), (30, 11), (30, 12), (29, 13), (29, 14)],
            [(35, 11), (36, 12), (36, 13), (37, 14), (37, 15)],
            [(26, 13), (25, 14), (25, 15), (24, 16)]]
    for k, cizgi in enumerate(akis):
        for i, (x, y) in enumerate(cizgi):
            px(g, x, y, 'h4' if (i < 2 and k < 3) else 'h3')
    # perçem tellerinin uçlarında orta ton
    for x, yb in uc.items():
        if yb >= 18 and x % 2 == 0: px(g, x, yb - 1, 'h2')
    for (x, y) in [(22, 16), (27, 16), (33, 16), (38, 16), (19, 15), (45, 15)]:
        px(g, x, y, 'h2')

def kas(g, tur):
    for cx, yon in ((25, -1), (37, 1)):
        # kalın, dışa doğru hafif inen kaş: iç uç cx-3 (sol) / cx+3 (sağ)
        if tur == 'normal': ys = [22, 22, 22, 22, 22, 23, 23]; kal = [1, 1, 0, 0, 0, 0, 0]
        elif tur == 'kalk': ys = [21, 20, 20, 20, 20, 21, 22]; kal = [1, 1, 1, 0, 0, 0, 0]
        elif tur == 'mutlu': ys = [22, 21, 21, 21, 22, 22, 23]; kal = [1, 0, 0, 0, 0, 0, 0]
        else:  # düşünceli: sol kaş kalkık, sağ kaş çatık
            ys = [21, 21, 21, 21, 21, 22, 22] if yon < 0 else [24, 23, 23, 23, 22, 22, 22]
            kal = [1, 1, 1, 0, 0, 0, 0]
        for i in range(7):
            x = (cx + 3 - i) if yon < 0 else (cx - 3 + i)
            px(g, x, ys[i], 'br')
            if kal[i]: px(g, x, ys[i] + 1, 'br')

def goz(g, tur):
    for cx in (25, 37):
        if tur == 'kapali':
            row(g, 26, cx - 2, cx + 3, 'ey'); px(g, cx - 3, 25, 'ey'); px(g, cx + 4, 25, 'ey')
            continue
        if tur == 'mutlu':
            row(g, 25, cx - 2, cx + 3, 'ey'); px(g, cx - 3, 26, 'ey'); px(g, cx + 4, 26, 'ey')
            row(g, 26, cx - 1, cx + 2, 'iris'); px(g, cx + 1, 26, 'ey')
            row(g, 27, cx - 1, cx + 2, 'sk2')
            continue
        if tur == 'genis':
            row(g, 24, cx - 2, cx + 3, 'ey')
            rect(g, cx - 2, 25, cx + 3, 28, 'wh')
            px(g, cx - 3, 25, 'ey'); px(g, cx + 4, 25, 'ey')
            rect(g, cx, 26, cx + 1, 27, 'ey')
            row(g, 29, cx - 1, cx + 2, 'sk2')
            continue
        # normal / yukari: kalın üst kirpik çizgisi, göz akı, koyu iris
        row(g, 25, cx - 2, cx + 3, 'ey'); px(g, cx - 3, 26, 'ey'); px(g, cx + 4, 26, 'ey')
        row(g, 26, cx - 2, cx + 3, 'sc'); row(g, 27, cx - 1, cx + 2, 'sc')
        ix = cx + (1 if tur == 'yukari' else 0)
        iy = 26
        rect(g, ix, iy, ix + 1, iy + 1, 'ey'); px(g, ix - 1, iy + 1, 'iris') if tur != 'yukari' else px(g, ix + 2, iy, 'iris')
        px(g, ix + 1, iy, 'wh')
        row(g, 28, cx - 1, cx + 2, 'sk2')

def agiz(g, tur, n):
    """tur: normal, mutlu, saskin, dusunceli · n: 0 kapalı, 1 yarı, 2 açık"""
    if tur == 'saskin':
        if n == 0:
            rect(g, 31, 37, 32, 38, 'mo'); px(g, 30, 37, 'lip'); px(g, 33, 37, 'lip'); px(g, 30, 38, 'lip'); px(g, 33, 38, 'lip')
            row(g, 36, 31, 32, 'lip'); row(g, 39, 31, 32, 'lip')
        elif n == 1:
            rect(g, 30, 36, 33, 39, 'mo'); row(g, 35, 31, 32, 'lip'); row(g, 40, 31, 32, 'lip')
            for y in (36, 39): px(g, 30, y, 'lip'); px(g, 33, y, 'lip')
            px(g, 29, 37, 'lip'); px(g, 29, 38, 'lip'); px(g, 34, 37, 'lip'); px(g, 34, 38, 'lip')
            row(g, 39, 31, 32, 'tg')
        else:
            rect(g, 29, 35, 34, 40, 'mo'); row(g, 34, 30, 33, 'lip'); row(g, 41, 30, 33, 'lip')
            for y in (35, 40): px(g, 29, y, 'lip'); px(g, 34, y, 'lip')
            for y in range(36, 40): px(g, 28, y, 'lip'); px(g, 35, y, 'lip')
            row(g, 40, 30, 33, 'tg'); row(g, 39, 31, 32, 'tg')
        return
    if tur == 'mutlu':
        if n == 0:
            row(g, 37, 29, 34, 'lip'); px(g, 28, 36, 'lip'); px(g, 35, 36, 'lip'); row(g, 38, 30, 33, 'lip2')
        elif n == 1:
            row(g, 36, 28, 35, 'lip'); rect(g, 29, 37, 34, 38, 'mo'); row(g, 37, 29, 34, 'th'); px(g, 28, 37, 'lip'); px(g, 35, 37, 'lip')
            row(g, 39, 30, 33, 'lip')
        else:
            row(g, 35, 28, 35, 'lip'); rect(g, 28, 36, 35, 39, 'mo'); row(g, 36, 28, 35, 'th')
            row(g, 39, 30, 33, 'tg'); row(g, 38, 31, 32, 'tg'); px(g, 27, 36, 'lip'); px(g, 36, 36, 'lip')
            row(g, 40, 29, 34, 'lip')
        return
    if tur == 'dusunceli':
        if n == 0:
            row(g, 37, 30, 33, 'lip'); px(g, 34, 36, 'lip'); px(g, 29, 37, 'lip2')
        elif n == 1:
            row(g, 36, 31, 34, 'lip'); rect(g, 31, 37, 34, 37, 'mo'); row(g, 38, 31, 33, 'lip'); px(g, 35, 36, 'lip')
        else:
            row(g, 35, 31, 34, 'lip'); rect(g, 30, 36, 34, 38, 'mo'); row(g, 38, 31, 33, 'tg'); row(g, 39, 31, 34, 'lip')
            px(g, 35, 36, 'lip'); px(g, 29, 37, 'lip')
        return
    # normal
    if n == 0:
        row(g, 37, 29, 34, 'lip'); px(g, 28, 37, 'sk2'); px(g, 35, 37, 'sk2'); row(g, 38, 30, 33, 'lip2')
    elif n == 1:
        row(g, 36, 29, 34, 'lip'); rect(g, 29, 37, 34, 37, 'mo'); row(g, 38, 30, 33, 'lip'); row(g, 37, 30, 33, 'th')  # üst diş sırası ortalı (eskiden solda 2 piksel: 'tek diş' görünüyordu)
    else:
        row(g, 35, 29, 34, 'lip'); rect(g, 28, 36, 35, 38, 'mo'); row(g, 36, 29, 34, 'th'); row(g, 38, 30, 33, 'tg')
        row(g, 39, 29, 34, 'lip')

def ekstra(g, tur):
    if tur == 'mutlu':
        for (x, y) in [(21, 31), (22, 31), (23, 31), (21, 32), (22, 32), (40, 31), (41, 31), (42, 31), (41, 32), (42, 32)]:
            if g[y][x] in (C['sk'], C['sk2']): px(g, x, y, 'bl')
    if tur == 'saskin':
        for (x, y) in [(52, 6), (52, 7), (52, 8), (51, 7), (53, 7), (52, 5), (52, 9), (50, 7), (54, 7)]:
            px(g, x, y, 'spk')
    if tur == 'dusunceli':
        for cx in (50, 55, 60):
            rect(g, cx - 1, 6, cx + 1, 8, 'dot'); px(g, cx, 5, 'dot'); px(g, cx, 9, 'dot')

def cerceve(g):
    """dolu piksellerin çevresine 1 px koyu kontur"""
    out = [r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x] is None:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    X, Y = x + dx, y + dy
                    if 0 <= X < W and 0 <= Y < H and g[Y][X] is not None and g[Y][X] not in (C['spk'], C['dot']):
                        out[y][x] = C['ol']; break
    return out

def ic_cizgi(g):
    """saç ile yüz arasına ince koyu çizgi, çene altı"""
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            if g[y][x] == C['sk'] and g[y - 1][x] in (C['h1'], C['h2']):
                pass
    for y, w in YUZ.items():
        if y >= 37:
            px(g, 31 - w, y, 'ol2') if g[y][31 - w] is None else None

def kaydet(g, ad):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    p = im.load()
    for y in range(H):
        for x in range(W):
            if g[y][x] is not None:
                p[x, y] = g[y][x] + (255,)
    im.save(OUT + ad)
    return im

IF = {'normal': ('normal', 'normal', 'normal'), 'gulumseme': ('mutlu', 'mutlu', 'mutlu'),
      'saskin': ('kalk', 'genis', 'saskin'), 'dusunceli': ('dus', 'yukari', 'dusunceli')}

def uret():
    ims = {}
    for ad, (k, gz, ag) in IF.items():
        for n in (0, 1, 2, 'k'):
            g = taban(); sac(g); kas(g, k)
            goz(g, 'kapali' if n == 'k' else gz)
            agiz(g, ag, 0 if n == 'k' else n)
            ekstra(g, ag)
            g = cerceve(g)
            isim = 'soner_%s_%s.png' % (ad, 'goz_kapali' if n == 'k' else 'agiz%d' % n)
            ims[isim] = kaydet(g, isim)
    return ims

if __name__ == '__main__':
    ims = uret()
    # inceleme sayfası: 4 ifade × (agiz0, agiz1, agiz2, kapalı), 6 kat büyütme + fotoğraf
    S = 6
    sira = ['normal', 'gulumseme', 'saskin', 'dusunceli']
    can = Image.new('RGB', (4 * 64 * S + 5 * 6 + 380, 4 * 64 * S + 5 * 6), (64, 84, 116))
    for i, e in enumerate(sira):
        for j, n in enumerate(['agiz0', 'agiz1', 'agiz2', 'goz_kapali']):
            im = ims['soner_%s_%s.png' % (e, n)]
            bg = Image.new('RGBA', im.size, (70, 90, 120, 255)); bg.alpha_composite(im)
            can.paste(bg.resize((64 * S, 64 * S), Image.NEAREST), (6 + j * (64 * S + 6), 6 + i * (64 * S + 6)))
    foto = Image.open('/mnt/user-data/uploads/49a02753-image.jpg').convert('RGB').crop((140, 640, 940, 1440)).resize((370, 370))
    can.paste(foto, (4 * (64 * S + 6) + 6, 6))
    can.resize((can.width // 2, can.height // 2), Image.NEAREST).save('/home/claude/soner/inceleme.png')
    print('ok', len(ims))
