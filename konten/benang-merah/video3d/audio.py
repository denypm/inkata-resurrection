# Musik lembut untuk video diorama (15 dtk): piano-pluck pentatonik + pad + efek pop & desir kertas
import numpy as np, wave, sys
SR=44100; L=15.0; N=int(SR*L); mix=np.zeros(N); rng=np.random.default_rng(3)
def env(n,att,rel):
    t=np.arange(n)/SR; d=n/SR; return np.minimum(1,t/att)*np.clip((d-t)/rel,0,1)
def piano(f,d,vol):
    n=int(SR*d); t=np.arange(n)/SR
    s=sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(1.6+h*.9)) for h,a in [(1,1),(2,.45),(3,.2),(4,.1)])
    return s*env(n,.004,.2)*vol
def pad(f,d,vol):
    n=int(SR*d); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.004*t)+.3*np.sin(2*np.pi*f*2.001*t))*env(n,1.2,1.5)*vol
def put(sig,at):
    i=int(at*SR); j=min(N,i+len(sig))
    if 0<=i<N: mix[i:j]+=sig[:j-i]
nt=lambda m:440*2**((m-69)/12)
# chords Fmaj7 - Am7 - Dm9 - Bbmaj7 (3.75 s each)
CH=[[53,57,60,64],[57,60,64,67],[50,57,60,65],[46,53,57,62]]
for i,ch in enumerate(CH):
    t0=i*3.75
    for m in ch: put(pad(nt(m),4.6,.022),t0)
    put(piano(nt(ch[0]-12),3.5,.10),t0)
# melody, slow & sparse
mel=[(72,.4),(76,1.2),(79,2.0),(77,3.1),(76,4.3),(72,5.0),(74,5.9),(69,7.4),(72,8.2),(74,9.0),(76,9.8),(77,11.2),(81,12.0),(79,12.9),(84,13.7)]
for m,a in mel: put(piano(nt(m),2.6,.075),a); put(piano(nt(m),2.6,.02),a+.33)  # soft echo
# pops when standees spring up (frames 104,132,160 @24fps) + logo chime
def pop(vol=.18):
    n=int(SR*.12); t=np.arange(n)/SR; f=np.linspace(380,900,n)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*28)*vol
def paper(d,vol):
    n=int(SR*d); w=rng.uniform(-1,1,n)
    for k in (4,4): w=np.convolve(w,np.ones(k)/k,'same')
    return w*np.sin(np.linspace(0,np.pi,n))**2*vol
for fr in (104,132,160): put(pop(),(fr+8)/24); put(paper(.35,.05),(fr)/24)
put(paper(6.5,.018),.4)   # thread sliding across paper
for k,m in enumerate([84,88,91]): put(piano(nt(m),2.5,.05),12.9+k*.12)
fade=np.ones(N); k=int(SR*1.5); fade[-k:]=np.linspace(1,0,k); fi=int(SR*.3); fade[:fi]=np.linspace(0,1,fi); mix*=fade
mix=mix/np.max(np.abs(mix))*.8
with wave.open(sys.argv[1],'w') as o:
    o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((mix*32767).astype(np.int16).tobytes())
