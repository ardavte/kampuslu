from port import *
GOZ={
 'normal':[".KKKKK.","KKHDDDK","KWDDIIW",".WIIIW.","..LLL.."],
 'saskin':[".KKKKK.","KWWHDWK","KWWDIWK","KWWIIWK","..KKK.."],
 'uzgun': [".......","KKKKKK.","KWHDDDK",".WIIIW.","..LLL.."],
 'kizgin':[".......",".KKKKKK","KKHDDDK",".WIIIW.","......."],
 'mutlu': [".......","..KKK..",".K...K.","K.....K","......."],
 'kapali':[".......",".......","KKKKKK.",".LLLL..","......."],
}
# kaş: (dx,dy) iç köşe sağda (sol kaş)
KAS={'normal':[(0,0),(1,-1),(2,-1),(3,-1),(4,-1),(5,-1),(6,0)],'mutlu':[(0,0),(1,-1),(2,-2),(3,-2),(4,-2),(5,-1),(6,-1)],
     'uzgun':[(0,1),(1,0),(2,0),(3,-1),(4,-1),(5,-2),(6,-2)],'saskin':[(0,-1),(1,-2),(2,-3),(3,-3),(4,-3),(5,-2),(6,-2)],
     'kizgin':[(0,-2),(1,-2),(2,-1),(3,-1),(4,0),(5,1),(6,1)]}
AGIZ={'normal':["..KKK..",".L...L."],'mutlu':[".KKKKK.","KWWWWWK",".KTTTK.","..KKK.."],'uzgun':["..KKK..",".K...K."],
      'saskin':["..KK..",".KDDK.",".KDDK.","..KK.."],'kizgin':[".KKKKK.","..L.L.."],'konusan':["..KKK..",".KDDDK.",".KTTTK.","..KKK.."]}
IFADE={'normal':('normal','normal','normal'),'mutlu':('mutlu','mutlu','mutlu'),'uzgun':('uzgun','uzgun','uzgun'),'saskin':('saskin','saskin','saskin'),
       'kizgin':('kizgin','kizgin','kizgin'),'konusan':('normal','normal','konusan'),'goz_kapali':('kapali','normal','normal')}
def sablon(T,rows,x0,y0,renk,ayna=False):
    for j,r in enumerate(rows):
        for i,ch in enumerate(r):
            if ch in renk:T.px(x0+(len(r)-1-i if ayna else i),y0+j,renk[ch])
def cizgi(T,m,pts,c,n=30):
    for k in range(len(pts)-1):
        (x0,y0),(x1,y1)=pts[k],pts[k+1]
        for t in np.linspace(0,1,n):
            x=int(round(x0+(x1-x0)*t));y=int(round(y0+(y1-y0)*t))
            if 0<=x<S and 0<=y<S and (m is None or m[y,x]):T.c[y,x]=c;T.a[y,x]=True
def yay(T,m,cx,cy,rx,ry,a0,a1,c):
    for a in np.linspace(a0,a1,60):
        x=int(round(cx+rx*np.cos(a)));y=int(round(cy+ry*np.sin(a)))
        if 0<=x<S and 0<=y<S and m[y,x]:T.c[y,x]=c
def yuz_golge(T,yuz,ten,on):
    # ön saç/şapka altına düşen gölge
    p=np.zeros_like(on);p[2:]=on[:-2]|np.roll(on,1,0)[2:];g=yuz&~on&(np.roll(on,1,0)|np.roll(on,2,0))
    T.c[g]=ten[2]
def kisi(K,ifade='normal'):
    T=Tuval();ten=TEN[K['ten']];sac=ramp(K.get('sac','#3a2616'));kiy=ramp(K['ust']);gz,ks,ag=IFADE[ifade];model=K.get('model','kisa')
    uzun=model in('uzun','dalga','topuz_uzun');ortu=K.get('ortu')
    if ortu:
        o=ramp(ortu);m=elips((12,5,52,46))|poly([(12,30),(8,60),(56,60),(52,30)])
        T.boya(m,o,sigma=4,isik=0.05)
    elif uzun:
        m=elips((13,6,51,40))|poly([(13,24),(11,46),(14,57),(23,58),(25,42),(39,42),(41,58),(50,57),(53,46),(51,24)])
        T.boya(m,sac,isik=-0.15,sigma=3)
        if model=='dalga':
            for x0 in(15,19,45,49):cizgi(T,m,[(x0,30),(x0-1,38),(x0+1,46),(x0,55)],sac[1])
    # gövde
    gov=poly([(1,64),(3,56),(9,51),(20,48),(32,49),(44,48),(55,51),(61,56),(63,64)])
    T.boya(gov,kiy,sigma=4,esik=(0.8,0.5,0.3))
    yaka=K.get('yaka','bisiklet')
    # boyun
    if not ortu:
        boy=kutu((27,40,37,51));T.boya(boy,ten,isik=-0.3,cizgi=False);T.c[kutu((27,40,37,44))&boy]=ten[1];T.c[kutu((27,45,37,51))&boy]=ten[2]
        for y in range(40,52):T.c[y,37]=ten[1]
    # kıyafet detayları
    if yaka=='kapusonlu':
        ky=poly([(17,50),(23,46),(27,48),(32,55),(37,48),(41,46),(47,50),(42,57),(32,60),(22,57)])&~poly([(27,48),(32,55),(37,48),(37,51),(27,51)])
        T.boya(ky,kiy,isik=0.2,sigma=1.6)
        for y in range(56,63):T.px(29,y,kiy[4]);T.px(35,y,kiy[4])
        T.px(29,63,kiy[0]);T.px(35,63,kiy[0])
    elif yaka=='bisiklet':
        ky=poly([(25,48),(32,52),(39,48),(40,50),(32,55),(24,50)]);T.c[ky]=kiy[1];T.a|=ky
        cizgi(T,None,[(24,50),(32,55),(40,50)],kiy[0])
    elif yaka in('ceket','hirka'):
        ic=ramp(K.get('ic','#e8eef5'));v=poly([(25,48),(32,57),(39,48),(37,64),(27,64)]);T.boya(v,ic,sigma=2,isik=0.1,cizgi=False)
        if yaka=='ceket':
            for sg in(1,-1):
                cizgi(T,None,[(32-sg*7,48),(32-sg*3,57),(32-sg*5,64)],kiy[0]);cizgi(T,None,[(32-sg*8,49),(32-sg*4,58),(32-sg*6,64)],kiy[4] if sg==1 else kiy[2])
            cizgi(T,None,[(28,49),(32,53),(36,49)],ic[0] if False else ic[2])
        else:
            cizgi(T,None,[(24,49),(27,64)],kiy[0]);cizgi(T,None,[(40,49),(37,64)],kiy[0])
            for y in(55,59,63):T.px(26,y,kiy[4])
    elif yaka=='gomlek':
        cizgi(T,None,[(25,48),(29,53),(32,50),(35,53),(39,48)],kiy[0]);T.c[poly([(26,48),(29,52),(31,49)])]=kiy[4];T.c[poly([(38,48),(35,52),(33,49)])]=kiy[3]
        cizgi(T,None,[(32,52),(32,64)],kiy[1]);[T.px(33,y,kiy[4]) for y in(56,60)]
    elif yaka=='hakim':
        cizgi(T,None,[(26,49),(32,51),(38,49)],kiy[0]);cizgi(T,None,[(32,51),(32,64)],kiy[1])
    if K.get('onluk'):
        on=ramp(K['onluk']);a=poly([(22,64),(23,54),(41,54),(42,64)]);T.boya(a,on,sigma=2,isik=0.1)
        cizgi(T,None,[(23,54),(20,49)],on[1]);cizgi(T,None,[(41,54),(44,49)],on[1])
    if K.get('yelek'):
        ye=ramp(K['yelek']);a=poly([(3,64),(5,56),(11,51),(22,48),(27,56),(27,64)])|poly([(61,64),(59,56),(53,51),(42,48),(37,56),(37,64)])
        T.boya(a,ye,sigma=2.5,isik=0.1)
        if K.get('serit'):
            s=ramp(K['serit'])
            for x in list(range(6,27))+list(range(38,59)):
                if a[58,x]:T.c[58,x]=s[4];T.c[59,x]=s[3]
    if K.get('aski'):
        a=hx(K['aski']);cizgi(T,None,[(22,49),(25,64)],a);cizgi(T,None,[(42,49),(39,64)],a)
    if K.get('rozet'):
        r=ramp(K['rozet']);T.boya(kutu((42,55,45,58)),r,sigma=1)
    if K.get('fular'):
        f=ramp(K['fular']);T.boya(poly([(26,48),(38,48),(34,53),(32,57),(30,53)]),f,sigma=1.2)
    # kulaklar + yüz
    if not ortu or True:
        for b in((16,27,21,36),(43,27,48,36)):T.boya(elips(b),ten,isik=-0.05,sigma=1)
    yuz=YUZ.copy()
    if ortu:yuz&=~maske(lambda d:None)
    T.boya(yuz,ten,sigma=3.5,esik=(0.975,0.5,0.2),isik=0.04)
    for p in((24,31),(25,32),(23,32)):T.c[p[1],p[0]]=ten[4] if False else T.c[p[1],p[0]]
    for x,y in((22,33),(23,33),(27,22),(28,21),(29,21)):
        if yuz[y,x]:T.c[y,x]=ten[4]
    if K.get('cil'):
        for x,y in((23,34),(25,35),(24,33),(40,34),(42,33),(41,35)):T.c[y,x]=ten[2]
    if K.get('yasli'):
        for x,y in((19,31),(20,32),(44,31),(45,32),(26,40),(38,40)):T.c[y,x]=ten[2]
    # allık
    for (x,y) in((21,35),(22,35),(23,35),(24,36),(41,35),(42,35),(43,35),(40,36)):T.c[y,x]=T.c[y,x]*0.5+BLUSH*0.5
    # burun
    T.px(33,34,ten[2]);T.px(33,35,ten[2]);T.px(33,36,ten[1]);T.px(32,37,ten[2]);T.px(31,35,ten[4])
    # sakal / bıyık
    if K.get('sakal'):
        sk=ramp(K['sakal']);m=YUZ&~elips((21,14,43,40))&kutu((16,31,48,47))|(YUZ&kutu((26,37,38,47)))
        m&=~kutu((29,39,35,41)) if ag=='normal' else ~kutu((28,38,36,43))
        T.boya(m,sk,sigma=1.8,esik=(0.85,0.45,0.2))
    if K.get('biyik'):
        b=ramp(K['biyik']);m=poly([(27,38),(29,36),(35,36),(37,38),(37,39),(34,38),(30,38),(27,39)]);T.boya(m,b,sigma=1)
    # gözler
    goz=ramp(K.get('goz','#6b4423'));ren={'K':hx('#2a1418'),'W':hx('#fbfaf5'),'I':goz[3],'D':goz[1],'H':hx('#ffffff'),'L':ten[2]}
    sablon(T,GOZ[gz],21,28,ren);sablon(T,GOZ[gz],37,28,ren,ayna=True)
    if K.get('cins')=='k' and gz not in('mutlu','kapali'):
        for p in((20,28),(20,27),(44,28),(44,27),(19,27)):T.px(*p,ren['K'])
        T.px(45,27,ren['K'])
    # kaşlar
    kc=hx(K['kas']) if K.get('kas') else sac[1]
    for dx,dy in KAS[ks]:
        T.px(21+dx,26+dy,kc);T.px(43-dx,26+dy,kc)
        if K.get('cins')!='k' and 1<=dx<=5:T.px(21+dx,25+dy,kc);T.px(43-dx,25+dy,kc)
    # ağız
    ar={'K':hx('#7a2c2c'),'W':hx('#fbfaf5'),'T':hx('#e46a6a'),'D':hx('#5a1c1c'),'L':ten[2]}
    sablon(T,AGIZ[ag],29 if ag!='saskin' else 29,39,ar)
    # ön saç / örtü / şapka
    on=np.zeros((S,S),bool)
    if ortu:
        o=ramp(ortu);acik=poly([(20,22),(19,30),(20,37),(24,43),(32,47),(40,43),(44,37),(45,30),(44,22),(38,17),(26,17)])
        m=(elips((12,5,52,46))|poly([(12,30),(8,60),(56,60),(52,30)]))&~acik
        m&=~kutu((0,49,64,64))|poly([(10,49),(54,49),(56,60),(8,60)])
        T.boya(m,o,sigma=3,esik=(0.85,0.5,0.28));on=m
        cizgi(T,m,[(20,20),(16,32),(17,46),(13,58)],o[2]);cizgi(T,m,[(44,20),(48,32),(47,46),(51,58)],o[1])
        yay(T,m,32,20,14,10,np.pi*1.1,np.pi*1.45,o[4])
        if K.get('ortu_bant'):cizgi(T,m,[(21,19),(26,16),(32,15),(38,16),(43,19)],hx(K['ortu_bant']))
    elif model=='kisa' or model=='dik' or model=='kivircik':
        tepe=elips((15,5,49,31))
        kesik=poly([(18,27),(20,23),(22,25),(24,20),(27,22),(29,18),(32,20),(35,16),(38,18),(41,16),(44,19),(46,24),(47,44),(17,44)])
        if model=='dik':tepe=elips((15,5,49,31))|poly([(17,14),(19,5),(23,10),(26,2),(30,8),(33,1),(36,7),(40,2),(42,9),(46,5),(47,14)]);kesik=poly([(18,25),(20,21),(23,23),(26,19),(29,22),(32,18),(35,21),(38,18),(41,21),(44,19),(46,24),(47,44),(17,44)])
        m=tepe&~kesik
        m|=poly([(15,16),(15,30),(18,31),(19,22)])|poly([(49,16),(49,30),(46,31),(45,22)])
        T.boya(m,sac,sigma=2.4,esik=(0.88,0.55,0.32));on=m
        for pts in([(30,8),(26,15),(22,23)],[(36,8),(32,13),(28,19)],[(42,10),(39,13),(35,16)],[(19,14),(18,20),(17,28)],[(45,13),(46,20),(47,28)]):cizgi(T,m,pts,sac[1])
        for pts in([(32,9),(28,15),(25,20)],[(38,9),(34,14),(31,18)]):cizgi(T,m,pts,sac[3])
        yay(T,m,30,17,10,8,np.pi*1.12,np.pi*1.55,sac[4]);yay(T,m,30,18,10,8,np.pi*1.15,np.pi*1.5,sac[3])
        if model=='kivircik':
            for x in range(17,48,3):
                for y in range(7,22,3):
                    if m[y,x]:T.c[y,x]=sac[4] if (x+y)%2 else sac[2]
    elif uzun:
        m=elips((14,4,50,31))&~poly([(19,27),(22,21),(27,18),(31,21),(36,18),(41,20),(45,25),(47,44),(17,44)])
        m|=poly([(14,15),(13,44),(16,48),(20,42),(21,24)])|poly([(50,15),(51,44),(48,48),(44,42),(43,24)])
        if K.get('ayrik')=='yan':m&=~poly([(36,10),(46,24),(45,30),(38,20)]) if False else m
        T.boya(m,sac,sigma=2.4,esik=(0.88,0.55,0.32));on=m
        for pts in([(26,7),(22,16),(19,26)],[(32,6),(29,13),(27,19)],[(38,7),(43,16),(45,26)],[(17,20),(16,32),(15,44)],[(47,20),(48,32),(49,44)]):cizgi(T,m,pts,sac[1])
        yay(T,m,30,17,11,9,np.pi*1.1,np.pi*1.55,sac[4]);yay(T,m,30,18,11,9,np.pi*1.12,np.pi*1.5,sac[3])
        for pts in([(16,24),(15,36)],[(48,24),(49,36)]):cizgi(T,m,pts,sac[4])
    elif model=='kel':
        m=elips((17,7,47,24))&~elips((19,9,45,30));T.boya(m,sac,sigma=1.5);on=m
    yuz_golge(T,YUZ,ten,on)
    # şapka
    if K.get('sapka'):
        sp=ramp(K['sapka'])
        if K.get('sapka_tip','kep')=='kep':
            kub=elips((15,3,49,30))&kutu((0,0,64,21));T.boya(kub,sp,sigma=2.5);siper=poly([(13,20),(16,18),(46,18),(50,20),(48,24),(16,24)])
            T.boya(siper,sp,isik=-0.25,sigma=1.2);yuz_golge(T,YUZ,ten,kub|siper)
            for y in(24,25):
                for x in range(19,46):
                    if YUZ[y,x]:T.c[y,x]=ten[1] if y==24 else ten[2]
            if K.get('arma'):T.boya(kutu((29,9,34,14)),ramp(K['arma']),sigma=1)
            cizgi(T,kub,[(32,4),(32,18)],sp[2])
        else:  # kasket
            kub=elips((14,6,50,24));T.boya(kub,sp,sigma=2.5);siper=poly([(16,20),(48,20),(47,24),(17,24)]);T.boya(siper,sp,isik=-0.3,sigma=1)
            yuz_golge(T,YUZ,ten,kub|siper)
            for x in range(18,47):
                if YUZ[25,x]:T.c[25,x]=ten[2]
    # gözlük
    if K.get('gozluk'):
        g=hx(K.get('gozluk_renk','#2a2230'));cam=hx('#d9ecff')
        for x0 in(20,36):
            for x in range(x0+1,x0+8):T.px(x,26,g);T.px(x,34,g)
            for y in range(27,34):T.px(x0,y,g);T.px(x0+8,y,g)
            T.px(x0+2,27,cam);T.px(x0+1,28,cam)
        for x in(29,30,31,32,33,34,35):T.px(x,28,g)
    return T.img()
