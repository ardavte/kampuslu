#!/usr/bin/env python3
"""G57 senaryolarını denetler, motorla birleştirip oyna/index.html içindeki bloğa yazar. Depo kökünde: python3 araclar/g57/yaz.py"""
import glob,os,re,sys
B=os.path.dirname(os.path.abspath(__file__));motor=open(B+'/motor.js',encoding='utf8').read()
durum=set(re.findall(r'(\w+):(?:i|\(\))=>',motor[motor.index('const DURUM={'):motor.index('const sinif=')]))
hata=[];metin=[];say={'bölüm':0,'günlük':0,'söz':0,'seçim':0}
def kosul(c,iz,yer):
    for x in c.split('+'):
        x=x.lstrip('!')
        if x.startswith('~'):
            if x[1:] not in durum:hata.append(f'{yer}: bilinmeyen durum {x}')
        elif x not in iz:hata.append(f'{yer}: [{x}] izi daha önce hiçbir seçimde yok')
def soz(t,iz,yer):
    m=re.match(r'\[([^\]]+)\]\s*',t)
    if m:kosul(m[1],iz,yer);t=t[m.end():]
    if t.startswith('*'):hata.append(f'{yer}: anlatı satırı yok; ekranda görünmeyen hareket ve eşya yazılmaz')
    t=re.sub(r'^[muskd]\|\s*','',t)
    if not t or '|' in t or '>' in t or '[' in t:hata.append(f'{yer}: söz okunamadı: {t[:60]}')
    if len(t)>150:hata.append(f'{yer}: söz çok uzun ({len(t)}): {t[:60]}')
    say['söz']+=1
for f in sorted(glob.glob(B+'/senaryo/*.txt')):
    iz=set();gun=False;grup=0;kisa=False;ad=os.path.basename(f);basliklar=set()
    satirlar=open(f,encoding='utf8').read().split('\n')
    for n,l in enumerate(satirlar+['']):
        yer=f'{ad}:{n+1}'
        if l.startswith('- '):
            grup+=1;m=re.match(r'- (.+?) >(\w+)(\+?) :: (.+)$',l)
            if not m:hata.append(f'{yer}: seçim okunamadı');continue
            if len(m[1])>44:hata.append(f'{yer}: seçim uzun ({len(m[1])}): {m[1]}')
            say['seçim']+=1;iz.add(m[2])
            for r in m[4].split(' || '):soz(r,iz,yer)
            continue
        if grup and not 2<=grup<=3:hata.append(f'{yer}: seçim sayısı {grup}')
        grup=0
        if not l.strip():continue
        if l[0]=='@':kisa=l.startswith('@kisa');gun=l.startswith('@*')
        elif l.startswith('## '):gun=True
        elif l.startswith('# '):
            if kisa:continue
            say['günlük' if gun else 'bölüm']+=1
            if gun:iz=set()
            t=l[2:];m=re.match(r'\[([^\]]+)\]\s*',t)
            if m:kosul(m[1],iz,yer);t=t[m.end():]
            if t in basliklar:hata.append(f'{yer}: başlık iki kez kullanılmış: {t}')
            basliklar.add(t)
        else:soz(l,iz,yer)
    metin.append('\n'.join(x.rstrip() for x in satirlar if x.strip()))
metin='\n'.join(metin)
for k in ('`','\\','${'):
    if k in metin:hata.append('senaryoda yasak işaret: '+k)
if '{ad}' in metin:hata.append('sözlerde oyuncunun adı geçmez, sesler önceden kaydedilir: {ad}')
if "'" in metin:hata.append("düz kesme işareti var, ’ kullanın")
if hata:print('\n'.join(hata));sys.exit(1)
sesler=sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(B,'..','..','oyna','ses','*.mp3')))
blok=motor.replace('/*SENARYO*/',metin).replace('/*SESLER*/',' '.join(sesler))
p=os.path.join(B,'..','..','oyna','index.html');s=open(p,encoding='utf8').read()
bas='// ===== G57 BAŞLANGIÇ';son='// ===== G57 sonu =====\n'
if bas in s:a=s.index(bas);b=s.index(son,a)+len(son)
else:a=b=s.index('// ===== G50 sonu =====\n')+len('// ===== G50 sonu =====\n')
yeni=s[:a]+blok+s[b:]
print(', '.join(f'{v} {k}' for k,v in say.items()))
# Kaydı olan ve olmayan sözler: metin değişince iz de değişir, o söz yeniden seslendirilmelidir.
def iz57(x):
    h=2166136261;b=x.encode('utf-16-le')
    for i in range(0,len(b),2):h=((h^(b[i]|b[i+1]<<8))*16777619)&0xffffffff
    return f'{h:08x}'
bek={}
for i,f in enumerate(sorted(glob.glob(B+'/senaryo/[01][0-9]_*.txt'))):
    for l in open(f,encoding='utf8'):
        l=l.strip()
        if not l or l[0] in '#@':continue
        for p2 in (l.split(' :: ',1)[1].split(' || ') if l.startswith('- ') else [l]):
            t=re.sub(r'^[muskd]\|\s*','',re.sub(r'^\[[^\]]+\]\s*','',p2.strip()));bek[iz57(f'{i}|{t}')]=(os.path.basename(f),t)
yok=[v for k,v in bek.items() if k not in sesler];fazla=[k for k in sesler if k not in bek]
print(f'ses kaydı: {len(bek)-len(yok)}/{len(bek)}'+(f', kullanılmayan {len(fazla)}' if fazla else ''))
for v in yok[:10]:print('  kaydı yok:',*v)
if yeni==s:print('değişiklik yok')
else:open(p,'w',encoding='utf8').write(yeni);print('yazıldı:',len(yeni)-len(s),'karakter fark')
