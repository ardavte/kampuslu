# Kampüslü tarzı neşeli 8-bit döngü (kare dalga melodi + üçgen bas + gürültü hi-hat)
import numpy as np, soundfile as sf, sys
SR=44100; BPM=112; BEAT=60/BPM; S16=BEAT/4
dur=float(sys.argv[1]); out=sys.argv[2]
def nf(n): return 440*2**((n-69)/12)
def sq(f,t,duty=.5): return np.where((t*f)%1<duty,1.,-1.)
def tri(f,t): return 2*np.abs(2*((t*f)%1)-1)-1
def env(n,a=.005,r=.08):
    t=np.arange(n)/SR; e=np.minimum(1,t/a)*np.exp(-t/max(r,1e-3)); return e
N=int(dur*SR); mix=np.zeros(N)
# akorlar (2 vuruşluk): C G Am F
chords=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)]
mel=[72,76,79,76, 74,79,83,79, 72,76,81,76, 77,81,84,81]  # 16'lık arpej taban
lead=[ (0,76,2),(2,79,2),(4,81,1),(5,79,1),(6,76,2),(8,74,2),(10,76,2),(12,72,4),
       (16,76,2),(18,79,2),(20,84,2),(22,83,1),(23,81,1),(24,79,4),(28,76,4)]  # 16'lık adım, nota, uzunluk (iki ölçü)
step=0; t0=0
bar16=int(round(S16*SR))
nsteps=N//bar16+1
for s in range(nsteps):
    i0=s*bar16
    if i0>=N: break
    ch=chords[(s//8)%4]
    # bas: her vuruşta kök, oktav zıplama
    if s%4==0:
        n=int(BEAT*SR*.9); t=np.arange(n)/SR; f=nf(ch[0]-24+(12 if (s//4)%2 else 0))
        seg=.32*tri(f,t)*env(n,.003,.35)
        e=min(N,i0+n); mix[i0:e]+=seg[:e-i0]
    # arpej (kısık kare, %25 duty)
    n=bar16; t=np.arange(n)/SR; f=nf(ch[s%3]+12)
    seg=.07*sq(f,t,.25)*env(n,.002,.05); e=min(N,i0+n); mix[i0:e]+=seg[:e-i0]
    # hi-hat
    if s%2==1:
        n=int(.03*SR); seg=.05*np.random.uniform(-1,1,n)*env(n,.0005,.01); e=min(N,i0+n); mix[i0:e]+=seg[:e-i0]
    # trampet 2 ve 4
    if s%8==4:
        n=int(.12*SR); seg=.12*np.random.uniform(-1,1,n)*env(n,.001,.04); e=min(N,i0+n); mix[i0:e]+=seg[:e-i0]
    # kick
    if s%8==0:
        n=int(.15*SR); t=np.arange(n)/SR; f=120*np.exp(-t*25)+40; seg=.35*np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.001,.08); e=min(N,i0+n); mix[i0:e]+=seg[:e-i0]
# melodi: 32 adımlık döngü, ilk 4 ölçüden sonra girer
for s in range(nsteps):
    if s<32: continue
    p=s%32
    for (a,n_,L) in lead:
        if a==p:
            n=int(L*S16*SR); t=np.arange(n)/SR; f=nf(n_)
            vib=1+.004*np.sin(2*np.pi*5.5*t)
            seg=.11*sq(f*vib,t,.5)*env(n,.004,L*S16*.9)
            i0=s*bar16; e=min(N,i0+n)
            if i0<N: mix[i0:e]+=seg[:e-i0]
fi=int(1.5*SR); fo=int(2.5*SR)
mix[:fi]*=np.linspace(0,1,fi); mix[-fo:]*=np.linspace(1,0,fo)
mix/=np.abs(mix).max(); sf.write(out,(mix*.8).astype(np.float32),SR)
print('müzik',dur,'sn')
