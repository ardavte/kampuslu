import json,sys,numpy as np
from PIL import Image
sys.path.insert(0,'/home/claude/portre')
from canli import canli_px,hls,rgb,hue_toward
K=np.asarray(Image.open('k8.png')).copy();J=json.load(open('k8j.json'))
def hx(c):return tuple(int(c.lstrip('#')[i:i+2],16) for i in (0,2,4))
TEN={1:['#6e3434','#c27466','#e9a487','#fbd2b2','#fff0e2'],2:['#6a3230','#b8695a','#de9a7c','#f6c6a0','#ffe6cf'],3:['#5e2c26','#9c5644','#c98466','#e5ad86','#f7d3b0'],
     4:['#4a2220','#7a4232','#a3634a','#c78a64','#e5b088'],5:['#36181a','#5e3226','#7e4a36','#9e6648','#c38c66']}
# her ten katmanının renklerini (aydınlıktan karanlığa) yeni paletle eşle
SKIN={}
for k in range(1,6):
    x,y=J['govde_ten%d'%k];f=K[y:y+256,x:x+192].reshape(-1,4);f=f[f[:,3]>200][:,:3]
    u,c=np.unique(f,axis=0,return_counts=True);u=[tuple(int(v) for v in q) for q,n in zip(u,c) if n>3]
    L=lambda q:0.3*q[0]+0.59*q[1]+0.11*q[2]
    for q in u:
        if q==(0x2b,0x2b,0x35):continue
        l=L(q);base=L(hx(['#f1c9a5','#e0b48c','#c9966b','#a8774f','#8a5a3a'][k-1]))
        r=l/base;i=4 if r>1.02 else 3 if r>0.9 else 2 if r>0.72 else 1 if r>0.5 else 0
        SKIN[q]=hx(TEN[k][i])
AGIZ=hx('#b0605a');GOZ=hx('#24182a');PEMBE=np.array(hx('#f28b8b'),np.float32)
def isle(n):
    x,y=J[n];A=K[y:y+256,x:x+192].astype(np.float32);O=A.copy()
    rgbq=[tuple(int(v) for v in p) for p in A[...,:3].reshape(-1,3)]
    sk=np.array([q in SKIN and a>200 for q,a in zip(rgbq,A[...,3].reshape(-1))]).reshape(256,192)
    yuz=n.startswith('govde_ten') or n.startswith('h_')
    if yuz:
        for d,frames in((0,[(6,9)]),(1,[(7,10)]),(7,[(5,8)]),(2,[(9,)]),(6,[(6,)])):
            for c in range(12):
                f=A[d*32:d*32+32,c*16:c*16+16]
                for ey in(6,7):
                    for ex in frames[0]:
                        if not(f[ey,ex,3]>200 and f[ey,ex,:3].sum()<200):continue
                        Y,X=d*32+ey,c*16+ex
                        if sk[Y-1,X]:O[Y-1,X,:3]=GOZ;sk[Y-1,X]=False
                        O[Y,X,:3]=GOZ
                        # allık
                        bx=X-1 if (ex==frames[0][0] and len(frames[0])>1) else X+1 if len(frames[0])>1 else (X-1 if d==2 else X+1)
                        for (yy,xx) in((Y+1,bx),):
                            if sk[yy,xx]:O[yy,xx,:3]=np.array(SKIN[rgbq[yy*192+xx]],np.float32)*0.45+PEMBE*0.55;sk[yy,xx]=False
                    # ağız
                    for mx in range(3,13):
                        q=tuple(int(v) for v in f[ey+2,mx,:3]) if ey+2<32 else None
                        if q in((0x9d,0x83,0x6b),):O[d*32+ey+2,c*16+mx,:3]=AGIZ
    for i,(q,a) in enumerate(zip(rgbq,A[...,3].reshape(-1))):
        if a>200 and sk.reshape(-1)[i]:O.reshape(-1,4)[i,:3]=SKIN[q]
    # ten dışı renkleri canlandır + renkli kontür
    from canli import canlandir
    oimg=Image.fromarray(O.clip(0,255).astype(np.uint8));m=~sk
    c=np.asarray(canlandir(oimg)).copy()
    keep=np.asarray(oimg)
    c[sk]=keep[sk]
    # ten bölgesindeki göz/allık/ağız (sk False oldu) canlandırılmasın
    for Y,X in zip(*np.nonzero((~sk)&(np.abs(O-A).sum(-1)>1))):c[Y,X]=keep[Y,X]
    return c
if __name__=='__main__':
    out=K.copy()
    for n in J:
        if n.endswith('_tint') or n=='golge':continue
        x,y=J[n];out[y:y+256,x:x+192]=isle(n)
    Image.fromarray(out).save('k8_yeni.png');print('ok')
