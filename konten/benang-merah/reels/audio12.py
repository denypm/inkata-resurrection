import numpy as np, wave, sys
SR=44100; L=15.0; N=int(SR*L); mix=np.zeros(N)
def env(n,att=.01,rel=.3):
    t=np.arange(n)/SR; d=n/SR; return np.minimum(1,t/att)*np.clip((d-t)/rel,0,1)
def pluck(f,d,vol=.15):
    n=int(SR*d); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*6)*env(n,.005,.05)*vol
def pad(f,d,vol=.05):
    n=int(SR*d); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.003*t))*env(n,.3,.6)*vol
def put(sig,at):
    i=int(at*SR); j=min(N,i+len(sig)); 
    if i<N: mix[i:j]+=sig[:j-i]
nt=lambda m:440*2**((m-69)/12)
bpm=120; b=60/bpm
# C - G - Am - F, 2 bars each (8 beats = 4s)... use 1 bar per chord (2s)
prog=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]]
for bar in range(8):
    ch=prog[bar%4]; t0=bar*4*b
    if t0>=L: break
    for m in ch: put(pad(nt(m),4*b+.3,.035),t0)
    put(pluck(nt(ch[0]-24),.5,.22),t0); put(pluck(nt(ch[0]-12),.4,.12),t0+2*b)
    # arpeggio 8ths
    arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12]*2
    for k,m in enumerate(arp): put(pluck(nt(m),.3,.06 if k%2 else .08),t0+k*b/2)
    # light shaker
    for k in range(8):
        n=int(SR*.03); put(np.random.default_rng(bar*8+k).uniform(-1,1,n)*np.linspace(1,0,n)*(.05 if k%2 else .025),t0+k*b/2)
# melody (sing-song)
mel=[(72,0.0,.5),(74,.5,.5),(76,1,1),(79,2,1),(77,3,.5),(76,3.5,.5),(74,4,1.5),
     (72,6,.5),(74,6.5,.5),(76,7,1),(72,8,1),(74,9,.5),(72,9.5,.5),(69,10,1.5),
     (72,12,.5),(76,12.5,.5),(79,13,1),(84,14,1.4)]
for m,a,d in mel: put(pluck(nt(m),d+.2,.07),a*b*2/1*0.5*2) if False else put(pluck(nt(m),d*b+.25,.07),a*b)
# sfx
def pop(f0=700,f1=1400,d=.09,vol=.25):
    n=int(SR*d); t=np.arange(n)/SR; f=np.linspace(f0,f1,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)*vol
def ding(f=1760,vol=.12): return pluck(f,.8,vol)+pluck(f*1.5,.8,vol*.5)
def thump(vol=.5):
    n=int(SR*.35); t=np.arange(n)/SR; f=np.linspace(140,45,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)*vol
for a in [.05,3.25,3.55,3.85,13.0,13.15,13.3,13.45]: put(pop(),a)
for a in [1.85,5.4,9.3]: put(ding(),a)
for i in range(5): put(pop(1200,1800,.05,.12),7.9+i*.32)
put(thump(),11.15); put(ding(2093,.1),11.3)
fade=np.ones(N); k=int(SR*1.2); fade[-k:]=np.linspace(1,0,k); mix*=fade
mix=mix/np.max(np.abs(mix))*.85
with wave.open(sys.argv[1],'w') as o:
    o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((mix*32767).astype(np.int16).tobytes())
