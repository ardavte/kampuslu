import importlib.util,random,os
spec=importlib.util.spec_from_file_location('p','/home/claude/soner/portre.py');p=importlib.util.module_from_spec(spec);spec.loader.exec_module(p)
p.OUT='/home/claude/selinay/portreler/';os.makedirs(p.OUT,exist_ok=True)
C=p.C;C.update({'sk':(244,204,176),'sk2':(228,176,146),'sk3':(204,148,118),'skh':(252,222,198),
 'h1':(72,46,30),'h2':(118,80,50),'h3':(150,106,68),'h4':(176,132,88),
 'bz':(166,150,128),'bz2':(140,124,104),'bz3':(118,104,88),'tp':(26,26,30),'au':(232,192,90),'au2':(180,140,50),'lip':(176,86,80),'lip2':(204,120,110)})
_t=p.taban
def taban():
    g=_t()
    for y in range(44,64):
        for x in range(64):
            if g[y][x] in (C['j1'],C['j2'],C['j3'],C['s1'],C['s2'],C['s3'],C['s4'],C['zip'],C['zip2']):g[y][x]=C['bz'] if (x*3+y)%11 else C['bz2']
    for y in range(46,64):
        w=4+(y-46)//2
        for x in range(32-w,32+w):g[y][x]=C['tp']
        p.px(g,32-w-1,y,'bz3');p.px(g,31+w+1,y,'bz3')
    for y in range(44,50):
        for x in range(28,36):
            if g[y][x]!=C['tp']:g[y][x]=C['sk2'] if y>46 else C['sk']
    return g
def sac(g):
    import math
    PART=33
    def yuzde(x,y):
        yz=p.YUZ.get(y);return bool(yz) and 32-yz<=x<=31+yz
    ic={}
    # tepe: kafayı saran yuvarlak kubbe
    for y in range(8,24):
        for x in range(12,52):
            dx=(x-31.5)/16.5;dy=(y-21)/12.5
            if dx*dx+dy*dy<=1:
                if yuzde(x,y):
                    d=abs(x+.5-PART);sinir=14+max(0,d-2.5)*0.85
                    if y>=sinir:continue
                ic[(x,y)]='ust'
    # yanlar: yanaklara iner, omuzlara dökülür, uçlar dışa hafif kıvrılır
    for y in range(17,58):
        yz=p.YUZ.get(y);fe=(32-yz) if yz else 23
        dis=16+(y-17)*0.10 if y<=42 else 18.5+(y-42)*0.42
        if y>=53:dis-= (y-52)*0.9
        for side in(-1,1):
            for x in range(64):
                xo=(31.5-x) if side<0 else (x-31.5)
                ice=(31.5-fe+1.5) if y<=41 else 9.5+ (y-41)*0.25
                if ice<=xo<=dis:
                    if y>=45 and abs(x-31.5)<8:continue
                    ic.setdefault((x,y),'yan')
    for (x,y),t in ic.items():
        kenar=any((x+dx,y+dy) not in ic and not yuzde(x+dx,y+dy) for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))
        yuzkenar=any(yuzde(x+dx,y+dy) and (x+dx,y+dy) not in ic for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))
        if kenar:c='h1'
        elif yuzkenar:c='h1' if y<26 else 'h2'
        elif t=='ust':
            yon=math.atan2(y-24,x+.5-PART)
            serit=math.sin(yon*14)
            parlak=11<=y<=13 and abs(x-31.5)<10
            c='h4' if parlak and (x%3) else ('h3' if serit>.55 else 'h2')
        else:
            serit=math.sin(x*1.15+math.sin(y*.28)*1.4)
            c='h3' if serit>.62 else ('h1' if serit<-.9 else 'h2')
            if 46<=y<=50 and serit>.2:c='h3'
        g[y][x]=C[c]
    for y in range(9,14):
        if (PART,y) in ic:p.px(g,PART,y,'h1')
_g=p.goz
def goz(g,tur):
    _g(g,tur)
    for (x,y) in [(32-p.YUZ[31]-1,31),(32-p.YUZ[31]-1,32),(32-p.YUZ[31]-2,33),(31+p.YUZ[31]+1,31),(31+p.YUZ[31]+1,32),(31+p.YUZ[31]+2,33)]:
        p.px(g,x,y,'au' if y<33 else 'au2')
p.uret.__globals__.update(taban=taban,sac=sac,goz=goz)
ims=p.uret()
for k,v in list(ims.items()):v.save(p.OUT+k.replace('soner_','selinay_'))
for f in os.listdir(p.OUT):
    if f.startswith('soner_'):os.remove(p.OUT+f)
from PIL import Image
S=6;c=Image.new('RGB',(4*64*S,64*S))
for i,e in enumerate(['normal','gulumseme','saskin','dusunceli']):
    im=Image.open(p.OUT+f'selinay_{e}_agiz1.png');bg=Image.new('RGBA',im.size,(70,90,120,255));bg.alpha_composite(im);c.paste(bg.resize((64*S,64*S),Image.NEAREST),(i*64*S,0))
c.resize((c.width//2,c.height//2),Image.NEAREST).save('/home/claude/selinay/portre_ifadeler.png')
