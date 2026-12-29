#!/usr/bin/env python3
"""Kampüslü: Davutpaşa — ortak yayın ve görev aracı (Claude ve Astra ekibi aynı aracı kullanır).

  python3 araclar/yayinla.py kontrol
      Son hâli çeker; sürümleri, açık görevleri ve yarım işleri gösterir.
  python3 araclar/yayinla.py al G2 Astra
      Görevi üstlenir: panoda 🔵 olur, diğer ekip görür. Oyun dosyasını göndermez.
  python3 araclar/yayinla.py yeni "Oyuncuya not 1" "Not 2" --bitti G2 --kim Astra [--ozet "kısa özet"]
      Yeni sürüm yayınlar. Numarayı araç verir: depodaki son sürüm + 1.
  python3 araclar/yayinla.py duzeltme "açıklama" [--bitti G2] [--kim Astra]
      Sürüm artırmadan gönderir (oyuncuya not gösterilmez).
  python3 araclar/yayinla.py devret G3 Claude "Yapılan… Kalan… Nasıl test edilir…"
      Yarım işi canlı oyuna değil devir/G3 dalına koyar, panoya not düşer.
  python3 araclar/yayinla.py devral G3 Astra
      Yarım işi devir/G3 dalından çalışma kopyasına alır.

Sürüm dosyalarını (oyna/surum.json, surum.json, oyna/sw.js, index.html içindeki SURUM) elle değiştirmeyin.
Ayrıntılar: CALISMA.md
"""
import json, re, subprocess, sys, os, shutil, tempfile, datetime

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + os.sep
IDX, SJ, SW, KOK, PANO = 'oyna/index.html', 'oyna/surum.json', 'oyna/sw.js', 'surum.json', 'GOREVLER.md'
AYZ = 'ayazaga'  # araclar/ayazaga/derle.py üretir
TR = datetime.timezone(datetime.timedelta(hours=3))


def git(*a, ok=False):
    r = subprocess.run(['git', '-C', R] + list(a), capture_output=True, text=True, encoding='utf-8')
    if r.returncode and not ok:
        sys.exit('git hatası (git ' + ' '.join(a) + '):\n' + (r.stderr or r.stdout).strip())
    return r


def oku(p):
    with open(R + p, encoding='utf-8', newline='') as f:
        return f.read()


def yaz(p, s):
    with open(R + p, 'w', encoding='utf-8', newline='') as f:
        f.write(s)


def simdi():
    return datetime.datetime.now(TR)


def sonraki(v):
    a, b = v.split('.')
    return '%s.%d' % (a, int(b) + 1)


def vt(v):
    return tuple(int(x) for x in v.split('.'))


def gomulu_aralik(h):
    m = re.search(r'\bSURUM=(?=\{)', h)
    if not m:
        sys.exit('oyna/index.html içinde SURUM={...} bulunamadı.')
    _, e = json.JSONDecoder().raw_decode(h[m.end():])
    return m.end(), m.end() + e


def surum_alanlarini_sifirla():
    """Sürüm alanlarını HEAD'deki hâline döndürür; elle yapılmış sürüm değişiklikleri çakışma yaratmasın."""
    for p in (SJ, KOK, AYZ):
        git('checkout', 'HEAD', '--', p, ok=True)
    # sw.js'in yalnız sürüm numarası sıfırlanır; dosyada yapılan başka değişiklikler korunur
    ds = r"kampuslu-v[0-9a-z.]+'"
    es = re.search(ds, git('show', 'HEAD:' + SW).stdout)
    if es and os.path.exists(R + SW):
        w = oku(SW)
        y = re.sub(ds, es.group(0), w)
        if y != w:
            yaz(SW, y)
    h = oku(IDX)
    i, j = gomulu_aralik(h)
    hh = git('show', 'HEAD:' + IDX).stdout
    a, b = gomulu_aralik(hh)
    if h[i:j] != hh[a:b]:
        yaz(IDX, h[:i] + hh[a:b] + h[j:])


def elle_notlar():
    """Eski alışkanlıkla oyna/surum.json elle artırılıp not yazıldıysa o notları kullan."""
    try:
        L = json.loads(oku(SJ))
        H = json.loads(git('show', 'HEAD:' + SJ).stdout)
        if vt(L['v']) > vt(H['v']) and L.get('notlar') and L['notlar'] != H.get('notlar'):
            return L['notlar']
    except Exception:
        pass
    return None


def guncelle():
    """Depodaki son hâli alır; kaydedilmemiş değişikliklerini onun üstüne uygular."""
    git('fetch', '-q', 'origin')
    dal = git('rev-parse', '--abbrev-ref', 'HEAD').stdout.strip()
    if dal != 'main':
        sys.exit('Şu an "%s" dalındasın; yayın ve pano işleri ana daldan (main) yapılır: git checkout main' % dal)
    degisik = bool(git('status', '--porcelain').stdout.strip())
    if degisik:
        git('stash', 'push', '-q', '--include-untracked', '-m', 'yayinla-oto')
    r = git('rebase', '-q', 'origin/main', ok=True)
    if r.returncode:
        git('rebase', '--abort', ok=True)
        if degisik:
            git('stash', 'pop', '-q', ok=True)
        sys.exit('ÇAKIŞMA: yerel commitlerin depodakilerle aynı satırlara dokunuyor; elle birleştirin.')
    if degisik:
        r = git('stash', 'pop', '-q', ok=True)
        if r.returncode:
            u = git('diff', '--name-only', '--diff-filter=U').stdout.strip()
            sys.exit('ÇAKIŞMA: değişikliklerin, diğer ekibin yeni gönderdikleriyle aynı satırlarda.\n'
                     'Çakışan dosyalar: ' + (u or '?') + '\n'
                     '<<<<<<< / ======= / >>>>>>> işaretli yerlerde iki tarafın değişikliğini de koruyarak birleştirin,\n'
                     'işaretleri silin, "git reset -q && git stash drop" yapın ve komutu yeniden çalıştırın.')


def denetle():
    for p in (IDX, SJ, KOK, PANO):
        if os.path.exists(R + p) and re.search(r'^(<{7}|>{7})( |$)', oku(p), re.M):
            sys.exit('Birleştirme işaretleri (<<<<<<< / >>>>>>>) kalmış: %s — yayınlanmadı.' % p)
    for p in (SJ, KOK):
        json.loads(oku(p))
    if not shutil.which('node'):
        print('(node bulunamadı: JavaScript sözdizimi denetimi atlandı — oyunu açıp deneyin)')
        return
    n, hata = js_denetle(oku(IDX))
    if hata:
        sys.exit('JavaScript SÖZDİZİMİ HATASI — yayınlanmadı:\n' + hata)
    print('Denetim: %d betik, sözdizimi tamam.' % n)


def js_denetle(h):
    """Sayfadaki betikleri node ile sınar; (betik sayısı, hata metni) döndürür."""
    node = shutil.which('node')
    if not node:
        return 0, ''
    n = 0
    for m in re.finditer(r'<script\b([^>]*)>(.*?)</script>', h, re.S | re.I):
        at, kod = m.group(1), m.group(2)
        if 'src=' in at or 'json' in at.lower() or not kod.strip():
            continue
        uz = '.mjs' if 'module' in at else '.js'
        with tempfile.NamedTemporaryFile('w', suffix=uz, delete=False, encoding='utf-8') as f:
            f.write(kod)
            ad = f.name
        r = subprocess.run([node, '--check', ad], capture_output=True, text=True)
        os.unlink(ad)
        n += 1
        if r.returncode:
            return n, r.stderr[-1500:]
    return n, ''


def ayazaga():
    """Kampüslü: Ayazağa'yı güncel Davutpaşa'dan yeniden derler. Tutmazsa eski hâli yerinde kalır, yayın sürer."""
    p = R + 'araclar/ayazaga/derle.py'
    if not os.path.exists(p):
        return
    r = subprocess.run([sys.executable, '-B', p], capture_output=True, text=True, encoding='utf-8')
    hata = (r.stdout + r.stderr)[-1500:] if r.returncode else js_denetle(oku(AYZ + '/index.html'))[1]
    if hata:
        git('checkout', 'HEAD', '--', AYZ, ok=True)
        print('UYARI: Kampüslü: Ayazağa bu yayında güncellenmedi, eski hâli yerinde. Davutpaşa etkilenmedi.\n'
              '       Düzeltmek için araclar/ayazaga/OKU.md. Sebep: ' + hata.strip())
    else:
        print(r.stdout.strip())


def surum_yaz(S):
    js = json.dumps(S, ensure_ascii=False, indent=1) + '\n'
    yaz(SJ, js)
    yaz(KOK, js)
    yaz(SW, re.sub(r"kampuslu-v[0-9a-z.]+'", "kampuslu-v%s'" % S['v'], oku(SW)))
    h = oku(IDX)
    i, j = gomulu_aralik(h)
    yaz(IDX, h[:i] + json.dumps(S, ensure_ascii=False) + h[j:])


def pano_satir(kod, durum=None, kim=None):
    if not os.path.exists(R + PANO):
        sys.exit('GOREVLER.md bulunamadı.')
    out, bulundu = [], False
    for l in oku(PANO).split('\n'):
        if re.match(r'\|\s*%s\s*\|' % re.escape(kod), l):
            c = [x.strip() for x in l.strip().strip('|').split('|')]
            if durum:
                c[2] = durum
            if kim:
                c[3] = kim
            l = '| ' + ' | '.join(c) + ' |'
            bulundu = True
        out.append(l)
    if not bulundu:
        sys.exit('GOREVLER.md panosunda "%s" satırı yok.' % kod)
    yaz(PANO, '\n'.join(out))


def pano_not(metin):
    s = oku(PANO)
    if '## Devir notları' not in s:
        s = s.rstrip('\n') + '\n\n## Devir notları\n'
    yaz(PANO, s.rstrip('\n') + '\n' + metin + '\n')


def gonder(mesaj, hazirla, yollar=None, denetim=True):
    """hazirla() güncel ana dalın üstünde dosyaları değiştirir. Push reddedilirse baştan birleştirip dener."""
    pano_elle = bool(git('status', '--porcelain', '--', PANO).stdout.strip())
    for _ in range(4):
        surum_alanlarini_sifirla()
        guncelle()
        hazirla()
        if not yollar:
            ayazaga()
        if denetim:
            denetle()
        if yollar:
            git('add', '--', *yollar)
        else:
            git('add', '-A')
        if git('diff', '--cached', '--quiet', ok=True).returncode == 0:
            print('Gönderilecek değişiklik yok.')
            return False
        if not yollar:
            print('Gönderilecek dosyalar:\n' + git('diff', '--cached', '--stat').stdout.rstrip())
        m = mesaj()
        if yollar:
            git('commit', '-q', '-m', m, '--', *yollar)
        else:
            git('commit', '-q', '-m', m)
        if git('push', '-q', 'origin', 'HEAD:main', ok=True).returncode == 0:
            print('Gönderildi:', m)
            return True
        print('Bu arada diğer ekip de gönderdi; yeniden birleştirip deniyorum…')
        git('reset', '-q', '--mixed', 'HEAD~1')
        if not pano_elle:
            git('checkout', 'HEAD', '--', PANO, ok=True)
    sys.exit('Gönderilemedi (4 deneme). Ağ ya da izin sorununu kontrol edin.')


def dal_sil(kod):
    d = 'devir/' + kod
    if git('ls-remote', '--exit-code', '--heads', 'origin', d, ok=True).returncode == 0:
        git('push', '-q', 'origin', '--delete', d, ok=True)
        print('Devir dalı silindi:', d)


def kontrol():
    guncelle()
    S = json.loads(oku(SJ))
    h = oku(IDX)
    i, j = gomulu_aralik(h)
    G = json.loads(h[i:j])
    K = json.loads(oku(KOK))
    sw = re.search(r"kampuslu-v([0-9.]+)'", oku(SW))
    print('Sürüm — oyna/surum.json: %s | oyun içi: %s | ana sayfa: %s | önbellek: %s'
          % (S['v'], G['v'], K['v'], sw.group(1) if sw else '?'))
    if os.path.exists(R + PANO):
        acik = [l for l in oku(PANO).split('\n') if re.match(r'\|\s*G\d+\s*\|', l) and '✅' not in l]
        print('\nAçık görevler:\n' + '\n'.join('  ' + l for l in acik))
    d = git('ls-remote', '--heads', 'origin', 'devir/*', ok=True).stdout.strip()
    if d:
        print('\nYarım işler (devir dalları):\n' + '\n'.join('  ' + x.split('refs/heads/')[-1] for x in d.split('\n')))
    yerel = git('status', '--porcelain').stdout.strip()
    if yerel:
        print('\nYayınlanmamış yerel değişiklikler:\n' + yerel)


def al(kod, kim):
    gonder(lambda: 'Pano: %s → %s (çalışıyor)' % (kod, kim),
           lambda: pano_satir(kod, '🔵 çalışılıyor', kim), yollar=[PANO], denetim=False)


def yeni(notlar, bitti, kim, ozet):
    notlar = list(notlar) or elle_notlar()
    if not notlar:
        sys.exit('Oyuncuya gösterilecek en az bir not yazın: yeni "Not 1" "Not 2"')
    st = {}

    def hazirla():
        S = json.loads(git('show', 'HEAD:' + SJ).stdout)
        Y = dict(S)
        Y['v'] = sonraki(S['v'])
        Y['tarih'] = simdi().strftime('%Y-%m-%d')
        Y['notlar'] = notlar
        Y['gecmis'] = [{'v': S['v'], 'tarih': S.get('tarih', ''), 'notlar': S.get('notlar', [])}] + S.get('gecmis', [])
        surum_yaz(Y)
        st['v'] = Y['v']
        if bitti:
            pano_satir(bitti, '✅ bitti', kim)

    if gonder(lambda: 'Kampüslü: Davutpaşa v%s – %s' % (st['v'], ozet or notlar[0]), hazirla) and bitti:
        dal_sil(bitti)


def duzeltme(aciklama, bitti, kim):
    st = {}

    def hazirla():
        S = json.loads(git('show', 'HEAD:' + SJ).stdout)
        st['v'] = S['v']
        surum_yaz(S)
        if bitti:
            pano_satir(bitti, '✅ bitti', kim)

    if gonder(lambda: 'v%s düzeltme – %s' % (st['v'], aciklama), hazirla) and bitti:
        dal_sil(bitti)


def devret(kod, kim, notu):
    if not notu.strip():
        sys.exit('Devir notu zorunlu: ne yapıldı, ne kaldı, hangi fonksiyonlara dokunuldu, nasıl test edilir.')
    surum_alanlarini_sifirla()
    guncelle()
    if not git('status', '--porcelain').stdout.strip():
        sys.exit('Devredilecek değişiklik yok.')
    dal = 'devir/' + kod
    git('checkout', '-q', '-B', dal)
    git('add', '-A')
    git('commit', '-q', '-m', 'DEVİR %s (%s): %s' % (kod, kim, notu[:200]))
    git('push', '-q', '-f', 'origin', dal)
    git('checkout', '-q', 'main')
    zaman = simdi().strftime('%d.%m %H:%M')

    def hazirla():
        pano_satir(kod, '🟡 yarım', kim)
        pano_not('- **%s** · %s · %s · dal: `%s`\n  %s' % (kod, zaman, kim, dal, notu))

    gonder(lambda: 'Pano: %s yarım, %s dalında (%s)' % (kod, dal, kim), hazirla, yollar=[PANO], denetim=False)
    print('Yarım iş %s dalına kondu; canlı oyun etkilenmedi.\nDevralan: python3 araclar/yayinla.py devral %s <Kim>' % (dal, kod))


def devral(kod, kim):
    if git('status', '--porcelain').stdout.strip():
        sys.exit('Çalışma kopyan temiz değil: önce kendi değişikliklerini yayınla ya da devret.')
    dal = 'devir/' + kod
    git('fetch', '-q', 'origin')
    if git('rev-parse', '-q', '--verify', 'origin/' + dal, ok=True).returncode:
        sys.exit('Depoda %s dalı yok.' % dal)
    gonder(lambda: 'Pano: %s devralındı (%s)' % (kod, kim),
           lambda: pano_satir(kod, '🔵 çalışılıyor', kim), yollar=[PANO], denetim=False)
    r = git('merge', '--squash', '--no-commit', 'origin/' + dal, ok=True)
    git('reset', '-q', ok=True)
    if r.returncode:
        print('UYARI: birleştirmede çakışma var; <<<<<<< işaretli yerleri düzeltin.\n' + (r.stdout + r.stderr)[-800:])
    for blok in re.split(r'\n(?=- \*\*)', oku(PANO)):
        if blok.startswith('- **%s**' % kod):
            print(blok.split('\n## ')[0])
    print('Yarım iş çalışma kopyanda. Bitirince: python3 araclar/yayinla.py yeni "Not…" --bitti %s --kim %s' % (kod, kim))


def main(a):
    if not a or a[0] in ('-h', '--help', 'yardim', 'yardım'):
        print(__doc__)
        return

    def sec(ad):
        if ad in a:
            i = a.index(ad)
            v = a[i + 1] if i + 1 < len(a) else None
            del a[i:i + 2]
            return v
        return None

    bitti, kim, ozet = sec('--bitti'), sec('--kim'), sec('--ozet')
    k = a[0]
    if k == 'kontrol':
        kontrol()
    elif k == 'al' and len(a) >= 2:
        al(a[1], a[2] if len(a) > 2 else (kim or '?'))
    elif k == 'yeni':
        yeni(a[1:], bitti, kim or '?', ozet)
    elif k == 'duzeltme':
        duzeltme(' '.join(a[1:]) or 'küçük düzeltme', bitti, kim or '?')
    elif k == 'devret' and len(a) >= 4:
        devret(a[1], a[2], ' '.join(a[3:]))
    elif k == 'devral' and len(a) >= 2:
        devral(a[1], a[2] if len(a) > 2 else (kim or '?'))
    elif k in ('al', 'devret', 'devral'):
        print(__doc__)
        sys.exit('Eksik bilgi.')
    else:
        # Eski kullanım: yayinla.py "Kısa özet" (oyna/surum.json elle artırıldıysa onun notlarıyla yeni sürüm)
        en = elle_notlar()
        if en:
            yeni(en, bitti, kim or '?', ' '.join(a))
        else:
            duzeltme(' '.join(a), bitti, kim or '?')


if __name__ == '__main__':
    main(sys.argv[1:])
