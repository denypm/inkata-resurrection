# Lofi kafe 20 dtk: rhodes + beat lembut + derak vinil + riuh kafe, efek per lapisan (timing/sound per aksi)
import numpy as np, wave, sys
SR=44100; L=20.0; N=int(SR*L); mix=np.zeros(N); rng=np.random.default_rng(5)
F=lambda fr:(fr-1)/24
T=dict(tekstur=48,softbox=84,bump=120,karakter=156,kertas=192,praktis=228,uap=264,sore=300,dof=336,grade=372,senyum=420)
def env(n,a,r):
    t=np.arange(n)/SR; d=n/SR; return np.minimum(1,t/a)*np.clip((d-t)/r,0,1)
def put(s,at,v=1):
    i=int(at*SR); j=min(N,i+len(s))
    if 0<=i<N: mix[i:j]+=s[:j-i]*v
nt=lambda m:440*2**((m-69)/12)
def rhodes(f,d,vol):
    n=int(SR*d); t=np.arange(n)/SR
    s=np.sin(2*np.pi*f*t+1.2*np.sin(2*np.pi*f*t)*np.exp(-t*3))*np.exp(-t*1.1)
    return s*env(n,.01,.4)*vol*(1+.15*np.sin(2*np.pi*4.5*t))
def kick(vol=.5):
    n=int(SR*.3); t=np.arange(n)/SR; f=60+90*np.exp(-t*30); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)*vol
def snare(vol=.15):
    n=int(SR*.2); t=np.arange(n)/SR; w=rng.uniform(-1,1,n)
    w=np.convolve(w,np.ones(3)/3,'same'); return w*np.exp(-t*22)*vol
def hat(vol=.04):
    n=int(SR*.05); w=rng.uniform(-1,1,n); w=w-np.convolve(w,np.ones(6)/6,'same'); return w*np.exp(-np.arange(n)/SR*80)*vol
bpm=80; b=60/bpm
CH=[[62,65,69,72],[60,64,67,71],[57,60,64,67],[58,62,65,69]]  # Dm9-ish Cmaj7 Am7 Bbmaj7
bar=4*b; t=0; i=0
while t<L:
    for m in CH[i%4]: put(rhodes(nt(m),bar+.4,.05),t)
    put(rhodes(nt(CH[i%4][0]-12),bar,.08),t)
    for k in range(4):
        tb=t+k*b
        if F(T['senyum'])-.75 < tb < F(T['senyum']): continue    # short silence before the reveal
        if t>=F(T['tekstur']):
            if k in (0,2): put(kick(),tb)
            if k in (1,3): put(snare(),tb+.01)
        for h in (0,.5): put(hat(),tb+h*b+(.04 if h else 0))
    t+=bar; i+=1
# melody after reveal
for m,a in [(81,F(420)),(79,F(420)+.5),(77,F(420)+1.0),(76,F(420)+1.6),(74,F(420)+2.2)]: put(rhodes(nt(m),1.4,.06),a)
# vinyl crackle + cafe murmur
w=rng.uniform(-1,1,N)
for k in (40,40): w=np.convolve(w,np.ones(k)/k,'same')
mix+=w/np.max(np.abs(w))*.05
for at in rng.uniform(0,L,160): n=int(SR*.002); put(rng.uniform(-1,1,n),at,.05)
# per-layer sounds
def tick(f=2200,vol=.12):
    n=int(SR*.06); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*np.exp(-t*70)*vol
def rustle(d,vol):
    n=int(SR*d); s=rng.uniform(-1,1,n); s=s-np.convolve(s,np.ones(8)/8,'same'); return s*np.sin(np.linspace(0,np.pi,n))*vol
def pop(vol=.2):
    n=int(SR*.12); t=np.arange(n)/SR; f=np.linspace(400,1000,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*26)*vol
for k,v in T.items():
    if k!='senyum': put(tick(),F(v))
put(pop(),F(T['karakter'])+.3); put(pop(),F(T['karakter'])+.55)
for s in range(16): put(rustle(.12,.06),F(T['kertas'])+s*1.6/24+.25)
put(tick(900,.25),F(T['praktis'])); put(tick(1300,.2),F(T['praktis'])+.05)        # lamp click
put(rustle(2.5,.015),F(T['uap']))                                                     # steam hiss
for k,m in enumerate([84,88,91,96]): put(rhodes(nt(m),1.5,.05),F(T['senyum'])+k*.08)   # chime on smiles
fade=np.ones(N); k=int(SR*1.5); fade[-k:]=np.linspace(1,0,k); mix*=fade
mix=mix/np.max(np.abs(mix))*.82
with wave.open(sys.argv[1],'w') as o:
    o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((mix*32767).astype(np.int16).tobytes())
