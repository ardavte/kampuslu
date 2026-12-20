#!/usr/bin/env python3
"""Soner reels'i: 1080×1920, 30 fps. Her cümle ayrı dosya; sonra birleştirme ve ses (birlestir.sh)."""
import json, subprocess, os, glob, sys
import numpy as np, cv2, soundfile as sf
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
K = '/home/claude/selinay/'
RF = '/home/claude/reel/'
F7 = lambda s: ImageFont.truetype(RF + 'pix700.ttf', s)
F4 = lambda s: ImageFont.truetype(RF + 'pix400.ttf', s)
Y = '#ffcf33'; NAVY = (18, 26, 46)
L = [
 ("Bir öğrencinin bütçesi ay sonuna kadar dayanır mı? Kampüslü'de bunu kendin deneyimliyorsun.", 'gulumseme', [(None, 's1', 'KAMPÜS EKONOMİSİ')]),
 ("Ben Selinay, ekonomi okuyorum ve size Kampüslü: Davutpaşa'nın ekonomisini anlatacağım.", 'normal', [(None, 's2', 'SELİNAY · EKONOMİ')]),
 ("Haftalık harçlığını ve faturalarını Ajanda'dan takip ediyor, paranı nasıl harcayacağına kendin karar veriyorsun.", 'dusunceli', [(None, 's3b', 'AJANDA · BÜTÇE')]),
 ("Yemekhanede uygun fiyata karnını doyurabilir ya da kafelerde kahve alabilirsin.", 'gulumseme',
  [(None, 's4a', 'YEMEKHANE'), ('kafelerde', 's4b', 'KAFELER')]),
 ("Paran azalırsa Hokka'da ya da Route 95'te yarı zamanlı çalışıp para kazanabiliyorsun.", 'saskin',
  [(None, 's5a', 'HOKKA'), ('yarı', 's3', 'KAFE VARDİYASI')]),
 ("Kütüphanede ders çalışıp haftalık ligde bölümün için puan topluyorsun.", 'normal',
  [(None, 's6a', 'ODAK MODU'), ('haftalık', 's6b', 'KAMPÜS LİGİ')]),
 ("Her gün herkese aynı yeri soran Kampüs Tahmini'ni çözüp sonucunu paylaşabilirsin.", 'gulumseme', [(None, 's7', 'KAMPÜS TAHMİNİ')]),
 ("Kampüslü 1 Ocak gece yarısı ücretsiz olarak açılıyor. Adresi kampuslu.com.tr. Kampüste görüşürüz!", 'gulumseme', [(None, 's8', '')]),
]

# ---------- ses: 44.1 kHz mono wav, hece yoğunluğu (ağız ve daktilo için) ----------
os.makedirs(K + 'wav', exist_ok=True)
EV = []
for k in range(8):
    w = f'{K}wav/s{k+1}.wav'
    if not os.path.exists(w):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{K}ses/s{k+1}.mp3', '-ac', '1', '-ar', '44100', w], check=True)
    a, sr = sf.read(w); hop = sr // FPS
    r = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2)) for i in range(len(a) // hop)]); r /= r.max()
    vo = (r > 0.12).astype(float); cum = np.cumsum(vo) / max(1, vo.sum())
    EV.append((len(a) / sr, r, cum))

def otext(d, xy, t, f, fill, sw=6, anchor='la'):
    d.text(xy, t, font=f, fill=fill, stroke_width=sw, stroke_fill='black', anchor=anchor)

# ---------- sabit arka plan ----------
bg = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(bg)
for y in range(0, H, 8):
    if (y // 8) % 2 == 0: d.rectangle([0, y, W, y + 3], fill=(22, 31, 54))
otext(d, (W // 2, 120), 'KAMPÜSLÜ', F7(128), Y, 10, 'mm')
otext(d, (W // 2, 225), 'DAVUTPAŞA', F7(64), 'white', 7, 'mm')
GY = 300
d.rectangle([20 + 14, GY - 12 + 14, W - 20 + 14, GY + 800 + 12 + 14], fill=(214, 48, 49)); d.rectangle([20, GY - 12, W - 20, GY + 812], fill='black')
otext(d, (W // 2, 1712), '1 OCAK 2027 · 00:00', F7(76), Y, 8, 'mm')
otext(d, (W // 2, 1796), 'kampuslu.com.tr   @kampuslugames', F4(44), 'white', 5, 'mm')
d.text((W // 2, 1868), 'Bağımsız öğrenci projesi · YTÜ ile resmî bağı yoktur · Seslendirme: yapay zekâ', font=F4(24), fill=(170, 182, 206), anchor='mm')
BG = cv2.cvtColor(np.array(bg), cv2.COLOR_RGB2BGR)

# ---------- portre + konuşma paneli ----------
PY, PH = 1170, 430
PD = K + 'portreler/'
_por = {}
def por(e, k):
    key = (e, k)
    if key not in _por:
        _por[key] = Image.open(PD + f'selinay_{e}_{k}.png').convert('RGBA').resize((256, 256), Image.NEAREST)
    return _por[key]

def panel(text, n, expr, mouth, blink):
    im = Image.fromarray(cv2.cvtColor(BG[PY:PY + PH], cv2.COLOR_BGR2RGB)); d = ImageDraw.Draw(im)
    d.rectangle([28, 40, 316, 360], fill='black'); d.rectangle([36, 48, 308, 352], fill=(251, 233, 196))
    p = por(expr, 'goz_kapali' if blink else f'agiz{mouth}'); im.paste(p, (44, 72), p)
    d.rectangle([340, 40, 1052, PH - 10], fill='black'); d.rectangle([348, 48, 1044, PH - 18], fill=(251, 233, 196))
    d.rectangle([356, 56, 1036, PH - 26], outline=(160, 112, 64), width=4)
    d.rectangle([370, 14, 560, 70], fill=(58, 110, 180)); d.rectangle([370, 14, 560, 70], outline='black', width=4)
    d.text((465, 42), 'Selinay', font=F7(36), fill='white', anchor='mm')
    f = F7(44); full = text.split(' '); lines = []; cur = ''
    for w in full:
        t = (cur + ' ' + w).strip()
        if f.getlength(t) > 640 and cur: lines.append(cur); cur = w
        else: cur = t
    lines.append(cur)
    rem = n; y = 96
    for ln in lines:
        s = ln[:max(0, rem)]; rem -= len(ln) + 1
        d.text((380, y), s, font=f, fill=(60, 34, 20)); y += 64
    return cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)

# ---------- oyun kareleri ----------
_fs = {}
def frames(sc):
    if sc not in _fs: _fs[sc] = sorted(glob.glob(f'{K}fr/{sc}/0*.jpg'))
    return _fs[sc]

def gframe(sc, i):
    fs = frames(sc); im = cv2.imread(fs[max(0, min(i, len(fs) - 1))])
    if im.shape[:2] != (800, 1080): im = cv2.resize(im, (1080, 800), interpolation=cv2.INTER_AREA)
    return im

def _fwkat(i):
    fs = frames('s8'); n = len(fs)
    fw = f'{K}fr/s8/fw{i % n:04d}.png'
    if not os.path.exists(fw): return None
    a = cv2.imread(fw, cv2.IMREAD_UNCHANGED)
    if a is None or a.shape[2] != 4: return None
    a = cv2.resize(a, (1080, 800), interpolation=cv2.INTER_NEAREST)
    a = cv2.dilate(a, np.ones((5, 5), np.uint8))
    a[..., :3] = (a[..., :3].astype(np.float32) * (a[..., 3:4] / 255)).astype(np.uint8)
    return a

def fisek(im, i):
    for off, dx, dy in ((0, 0, -60), (37, -330, -20), (71, 330, -40)):
        a = _fwkat(i + off)
        if a is None: continue
        a = np.roll(a, (dy, dx), axis=(0, 1))
        if dy < 0: a[dy:] = 0
        if dx < 0: a[:, dx:] = 0
        elif dx > 0: a[:, :dx] = 0
        al = a[..., 3:4].astype(np.float32) / 255
        glow = cv2.GaussianBlur(cv2.resize(a[..., :3], (270, 200), interpolation=cv2.INTER_AREA), (0, 0), 3)
        im = cv2.add(im, (cv2.resize(glow, (1080, 800)) * 1.8).clip(0, 255).astype(np.uint8))
        im = (im * (1 - al) + a[..., :3].astype(np.float32) / np.maximum(al, 1e-3) * al).clip(0, 255).astype(np.uint8)
    return im

_tag = {}
def tagimg(t):
    if t not in _tag:
        f = F7(40); w = int(f.getlength(t)) + 48; im = Image.new('RGB', (w, 64), Y); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, w - 1, 63], outline='black', width=5); d.text((w // 2, 32), t, font=f, fill='black', anchor='mm')
        _tag[t] = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
    return _tag[t]

def cta(g, t, n, text, fi):
    g = fisek((g * 0.5).astype(np.uint8), fi); gi = Image.fromarray(cv2.cvtColor(g, cv2.COLOR_BGR2RGB)); dd = ImageDraw.Draw(gi)
    s = min(1, 0.55 + t * 1.4)
    otext(dd, (540, 400), '1 OCAK', F7(int(140 * s)), Y, 10, 'mm')
    otext(dd, (540, 515), 'GECE YARISI', F7(int(76 * s)), 'white', 8, 'mm')
    if n > text.index('ücretsiz'):
        otext(dd, (540, 612), 'ÜCRETSİZ', F7(84), Y, 9, 'mm')
    if n > text.index('Adresi'):
        bob = int(8 * np.sin(t * 6))
        dd.rectangle([170, 676 + bob, 910, 770 + bob], fill=Y, outline='black', width=8)
        dd.text((540, 723 + bob), 'kampuslu.com.tr', font=F7(60), fill='black', anchor='mm')
    return cv2.cvtColor(np.array(gi), cv2.COLOR_RGB2BGR)

def render(k, sadece_kare=None):
    text, expr, subs = L[k]; ed, rms, cum = EV[k]; dur = ed + 0.75; N = int(round(dur * FPS))
    out = f'{K}sc/{k}.tmp.mp4'
    pr = None
    if sadece_kare is None:
        os.makedirs(K + 'sc', exist_ok=True)
        pr = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), out], stdin=subprocess.PIPE)
    cache = {}; aktif = 0; bas = 0
    for i in range(N):
        if sadece_kare is not None and i not in sadece_kare:
            # yine de alt sahne geçişlerini izlemek için n hesapla
            pass
        t = i / FPS; fr = BG.copy()
        j = int((t - 0.35) * FPS)
        if j < 0: n = 0; mouth = 0
        elif j >= len(rms): n = len(text); mouth = 0
        else:
            n = int(round(len(text) * cum[j])); m = rms[j]; mouth = 2 if m > 0.5 else (1 if m > 0.15 else 0)
        # hangi alt sahne
        yeni = aktif
        for q, (kel, sc, tg) in enumerate(subs):
            if kel is None or n > text.index(kel): yeni = q
        if yeni != aktif: aktif = yeni; bas = i
        kel, sc, tg = subs[aktif]
        g = gframe(sc, i - bas)
        if k == 7: g = cta(g, t, n, text, i - bas)
        if i - bas < 3 and (k > 0 or i < 3):  # sahne geçişinde kısa kararma
            g = (g * ((i - bas + 1) / 4)).astype(np.uint8)
        fr[GY:GY + 800, 0:1080] = g
        if tg:
            ti = tagimg(tg); fr[GY + 24:GY + 88, 48:48 + ti.shape[1]] = ti
        blink = (int(t * FPS) % 95) < 4; key = (n, mouth, blink)
        if key not in cache: cache[key] = panel(text, n, expr, mouth, blink)
        fr[PY:PY + PH] = cache[key]
        if sadece_kare is not None:
            if i in sadece_kare: cv2.imwrite(f'{K}kare_{k}_{i}.jpg', fr, [cv2.IMWRITE_JPEG_QUALITY, 88])
            continue
        pr.stdin.write(fr.tobytes())
    if pr:
        pr.stdin.close(); assert pr.wait() == 0; os.replace(out, f'{K}sc/{k}.mp4')
    return N

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'kare':
        for a in sys.argv[2:]:
            k, i = map(int, a.split(':')); render(k, {i})
        sys.exit()
    NS = []
    for k in range(8):
        NS.append(render(k)); print(k, NS[-1], flush=True)
    json.dump(NS, open(K + 'ns.json', 'w'))
