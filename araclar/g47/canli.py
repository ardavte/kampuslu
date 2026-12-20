import json,numpy as np,cv2
from PIL import Image
def hls(rgb):  # rgb float 0-1 (N,3) -> H deg, L, S
    return cv2.cvtColor(rgb.reshape(1,-1,3).astype(np.float32),cv2.COLOR_RGB2HLS).reshape(-1,3)
def rgb(h):
    return cv2.cvtColor(h.reshape(1,-1,3).astype(np.float32),cv2.COLOR_HLS2RGB).reshape(-1,3)
def hue_toward(H,target,amt):
    d=((target-H+540)%360)-180;return (H+np.clip(d,-abs(amt),abs(amt))*np.sign(amt)*np.sign(amt)+360)%360 if False else (H+np.sign(d)*np.minimum(np.abs(d),amt)+360)%360
def canli_px(c):  # c (N,3) 0-1
    h=hls(c);H,L,S=h[:,0],h[:,1],h[:,2]
    gri=S<0.1
    S2=np.where(gri,S+0.05+np.clip(0.45-L,0,0.45)*0.25,np.minimum(1,S*1.28+0.04))
    dark=np.clip((0.45-L)/0.45,0,1);light=np.clip((L-0.68)/0.32,0,1)
    H2=hue_toward(H,250,dark*16);H2=np.where(light>0,hue_toward(H2,48,light*10),H2)
    H2=np.where(gri,np.where(L<0.6,235,45),H2)
    L2=np.clip(0.5+(L-0.5)*1.07,0,1)
    return np.clip(rgb(np.stack([H2,L2,S2],1)),0,1)
def canlandir(img):  # PIL RGBA -> PIL RGBA (renkler, renkli kontür)
    a=np.asarray(img).astype(np.float32)/255;A=a[...,3];C=a[...,:3].reshape(-1,3)
    m=A.reshape(-1)>0.5;out=C.copy();out[m]=canli_px(C[m]);out=out.reshape(a.shape[:2]+(3,))
    # dış kontür: koyu ve saydamlığa komşu pikseller -> komşu iç rengin koyu, doygun hâli
    op=A>0.5;h=hls(a[...,:3].reshape(-1,3)).reshape(a.shape[:2]+(3,))
    H,W=op.shape;pad=np.pad(op,1);edge=op&~(pad[:-2,1:-1]&pad[2:,1:-1]&pad[1:-1,:-2]&pad[1:-1,2:])
    dk=edge&(h[...,1]<0.24)
    ys,xs=np.nonzero(dk);oh=hls(out.reshape(-1,3)).reshape(out.shape)
    for y,x in zip(ys,xs):
        best=None
        for dy,dx in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            yy,xx=y+dy,x+dx
            if 0<=yy<H and 0<=xx<W and op[yy,xx] and not dk[yy,xx] and h[yy,xx,1]>=0.24:best=oh[yy,xx];break
        if best is None:continue
        hh=hue_toward(np.array([best[0]]),250,np.array([10.0]))[0]
        out[y,x]=rgb(np.array([[hh,0.15 if best[2]>0.12 else 0.14,min(1,best[2]*0.8+0.2) if best[2]>0.12 else 0.18]]))[0]
    r=np.concatenate([out,a[...,3:]],2);return Image.fromarray((r*255).round().astype(np.uint8))
