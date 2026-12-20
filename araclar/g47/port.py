import numpy as np, cv2
from PIL import Image, ImageDraw
S=64
def hx(c):c=c.lstrip('#');return np.array([int(c[i:i+2],16) for i in (0,2,4)],np.float32)/255
def _hls(c):return cv2.cvtColor(np.array([[c]],np.float32),cv2.COLOR_RGB2HLS)[0,0]
def _rgb(h):return np.clip(cv2.cvtColor(np.array([[h]],np.float32),cv2.COLOR_HLS2RGB)[0,0],0,1)
def toward(H,t,a):d=((t-H+540)%360)-180;return (H+np.sign(d)*min(abs(d),a))%360
def ramp(base,koyu=1.0):
    H,L,Sa=_hls(hx(base));gri=Sa<.12
    def t(dl,dh,ds,hedef):
        h=toward(H,hedef,dh) if not gri else H;s=min(1,Sa*ds+(0.06 if gri and dl<0 else 0))
        if gri and dl<0:h=235
        return _rgb([h,np.clip(L+dl,0.04,0.97),s])
    return [t(-L*0.72*koyu,22,1.25,255),t(-L*0.40*koyu,14,1.18,250),t(-L*0.19*koyu,7,1.1,245),_rgb([H,L,min(1,Sa*1.05)]),t((1-L)*0.42,9,0.92,50)]
# ten tonları (çizgi, gölge2, gölge1, taban, ışık) — sıcak, pembemsi gölgeler
TEN={1:['#6e3434','#c27466','#e9a487','#fbd2b2','#fff0e2'],2:['#6a3230','#b8695a','#de9a7c','#f6c6a0','#ffe6cf'],3:['#5e2c26','#9c5644','#c98466','#e5ad86','#f7d3b0'],
     4:['#4a2220','#7a4232','#a3634a','#c78a64','#e5b088'],5:['#36181a','#5e3226','#7e4a36','#9e6648','#c38c66']}
TEN={k:[hx(c) for c in v] for k,v in TEN.items()}
BLUSH=hx('#f28b8b')
LIGHT=np.array([-0.55,-0.7,0.6]);LIGHT/=np.linalg.norm(LIGHT)
class Tuval:
    def __init__(s):s.c=np.zeros((S,S,3),np.float32);s.a=np.zeros((S,S),bool);s.lab=np.full((S,S),-1);s.n=0
    def boya(s,mask,R,isik=None,cizgi=True,esik=(0.86,0.6,0.38),sigma=2.6,kenar_ic=False):
        m=mask.astype(np.float32);b=cv2.GaussianBlur(m,(0,0),sigma);gy,gx=np.gradient(b)
        n=np.stack([-gx*5,-gy*5,np.ones_like(gx)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);I=n@LIGHT
        if isik is not None:I=I+isik
        idx=np.where(I>esik[0],4,np.where(I>esik[1],3,np.where(I>esik[2],2,1)))
        col=np.array(R)[idx];s.c[mask]=col[mask];s.a|=mask;s.n+=1;s.lab[mask]=s.n
        if cizgi:
            p=np.pad(mask,1);ic=p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:];kn=mask&~ic
            s.c[kn]=R[0]
        return idx
    def px(s,x,y,c):
        if 0<=x<S and 0<=y<S:s.c[y,x]=c;s.a[y,x]=True
    def img(s):
        o=np.zeros((S,S,4),np.uint8);o[...,:3]=(s.c*255).round();o[...,3]=s.a*255;return Image.fromarray(o)
def maske(f):
    im=Image.new('L',(S,S),0);d=ImageDraw.Draw(im);f(d);return np.asarray(im)>0
def poly(pts):return maske(lambda d:d.polygon(pts,fill=255))
def elips(b):return maske(lambda d:d.ellipse(b,fill=255))
def kutu(b):return maske(lambda d:d.rectangle(b,fill=255))
# yüz şekli
YUZ=poly([(19,20),(18,26),(19,32),(20,36),(22,39),(25,42),(28,44),(31,45),(33,45),(36,44),(39,42),(42,39),(44,36),(45,32),(46,26),(45,20)])|elips((18,9,46,36))
def kenar_dis(m):p=np.pad(m,1);return m&~(p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:])
