#!/usr/bin/env python3
"""G53 kaynaklarını derleyip oyna/index.html içindeki bloğa yazar. Depo kökünde: python3 araclar/g53/yaz.py"""
import subprocess,os
B=os.path.dirname(os.path.abspath(__file__));subprocess.run(['node',B+'/uret.js'],check=True)
p=os.path.join(B,'..','..','oyna','index.html');s=open(p,encoding='utf8').read();blok=open(B+'/blok.js',encoding='utf8').read();os.remove(B+'/blok.js')
a=s.index('// ===== G53 · Karakter');son='// ===== G53 sonu =====\n';b=s.index(son,a)+len(son);yeni=s[:a]+blok+s[b:]
if yeni==s:print('değişiklik yok')
else:open(p,'w',encoding='utf8').write(yeni);print('yazıldı:',len(yeni)-len(s),'karakter fark')
