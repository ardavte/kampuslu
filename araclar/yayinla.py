#!/usr/bin/env python3
"""Kampüslü: Davutpaşa — ortak yayın aracı (Claude ve Astra ekibi aynı aracı kullanır).

Tek kaynak: oyna/index.html  +  oyna/surum.json
Kullanım:
  python3 araclar/yayinla.py kontrol          # depoyu günceller, sürümlerin tutarlı olup olmadığını söyler
  python3 araclar/yayinla.py "Kısa özet"      # sürüm dosyalarını eşitler, commit atar, gönderir
Yayından önce oyna/surum.json içinde "v" bir artırılmış ve "notlar" yazılmış olmalı
(eski sürüm "gecmis" listesinin başına eklenir).
"""
import json, re, subprocess, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
def git(*a, ok=False):
    r = subprocess.run(['git', '-C', R] + list(a), capture_output=True, text=True)
    if r.returncode and not ok: sys.exit('git hatası: ' + ' '.join(a) + '\n' + r.stderr)
    return r
def vt(v): return tuple(int(x) for x in v.split('.'))

# 1) Önce başkasının gönderdiği her şeyi al (yerel değişiklik varsa üstüne uygula)
git('fetch', '-q', 'origin')
git('stash', '-q', '--include-untracked', ok=True) if git('status', '--porcelain').stdout.strip() else None
st = git('stash', 'list').stdout.strip()
git('pull', '-q', '--rebase', 'origin', 'main')
if st: 
    if git('stash', 'pop', ok=True).returncode: sys.exit('ÇAKIŞMA: uzak depodaki değişikliklerle seninkiler aynı yere dokunuyor. Elle birleştirin.')

S = json.load(open(R + 'oyna/surum.json', encoding='utf-8')); v = S['v']
uzak = json.loads(git('show', 'origin/main:oyna/surum.json').stdout)['v']
h = open(R + 'oyna/index.html', encoding='utf-8').read()
i = h.find('SURUM=') + 6
gomulu, e = json.JSONDecoder().raw_decode(h[i:])
sw = open(R + 'oyna/sw.js', encoding='utf-8').read()
kok = json.load(open(R + 'surum.json', encoding='utf-8'))['v']
print('oyna/surum.json:', v, '| oyun içi:', gomulu['v'], '| ana sayfa:', kok,
      '| önbellek:', re.search(r"kampuslu-v([0-9.]+)", sw).group(1), '| uzak depo:', uzak)
if len(sys.argv) < 2 or sys.argv[1] == 'kontrol': sys.exit(0)

if vt(v) < vt(uzak): sys.exit('HATA: depoda daha yeni sürüm var (%s). Önce onun üstüne çalışın.' % uzak)
yeni_surum = vt(v) > vt(uzak)
# 2) Üç yeri tek kaynaktan eşitle
h = h[:i] + json.dumps(S, ensure_ascii=False) + h[i + e:]
open(R + 'oyna/index.html', 'w', encoding='utf-8').write(h)
open(R + 'surum.json', 'w', encoding='utf-8').write(json.dumps(S, ensure_ascii=False, indent=1) + '\n')
open(R + 'oyna/sw.js', 'w', encoding='utf-8').write(re.sub(r"kampuslu-v[0-9a-z.]+'", "kampuslu-v%s'" % v, sw))
# 3) Commit + gönder
git('add', '-A')
if git('diff', '--cached', '--quiet', ok=True).returncode == 0: sys.exit('Değişiklik yok.')
msg = ('Kampüslü: Davutpaşa v%s – ' % v if yeni_surum else 'v%s düzeltme – ' % v) + sys.argv[1]
git('commit', '-qm', msg)
git('push', '-q', 'origin', 'HEAD:main')
print('Gönderildi:', msg)
