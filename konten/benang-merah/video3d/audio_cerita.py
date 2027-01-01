# Audio "Seutas Benang di Hari Hujan" (20 dtk): hujan, lonceng pintu, langkah, angin, kertas, benang, ketikan, lofi.
import numpy as np, wave, sys
SR = 44100; L = 20.0; N = int(SR * L); mix = np.zeros(N); rng = np.random.default_rng(9)
F = lambda fr: (fr - 1) / 24
K = dict(pintu=76, masuk=82, tiba=122, taruh=126, dorong=132, duduk=150, angin=164, terbang=168, melayang=206,
         benang=262, tarik=300, rapi=334, tawa=340, ketik=376, layar=388, selesai=398, balik=420)
def env(n, a, r):
    t = np.arange(n) / SR; d = n / SR; return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
def put(s, at, v=1):
    i = int(at * SR); j = min(N, i + len(s))
    if 0 <= i < N: mix[i:j] += s[:j - i] * v
def lp(x, k): return np.convolve(x, np.ones(k) / k, 'same')
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
def rhodes(f, d, vol):
    n = int(SR * d); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.1)
    return s * env(n, .01, .4) * vol * (1 + .15 * np.sin(2 * np.pi * 4.5 * t))
def bellsnd(f, d, vol):
    n = int(SR * d); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * (3 + 2 * i)) * a for i, (r, a) in enumerate([(1, 1), (2.76, .5), (5.4, .25), (8.9, .12)])) * vol * env(n, .002, .3)
def kick(vol=.45):
    n = int(SR * .3); t = np.arange(n) / SR; f = 60 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) * vol
def snare(vol=.13):
    n = int(SR * .2); t = np.arange(n) / SR; w = lp(rng.uniform(-1, 1, n), 3); return w * np.exp(-t * 22) * vol
def hat(vol=.035):
    n = int(SR * .05); w = rng.uniform(-1, 1, n); w = w - lp(w, 6); return w * np.exp(-np.arange(n) / SR * 80) * vol
def noise_burst(d, vol, smooth=1, hp=False):
    n = int(SR * d); w = rng.uniform(-1, 1, n)
    if smooth > 1: w = lp(w, smooth)
    if hp: w = w - lp(w, 8)
    return w * np.sin(np.linspace(0, np.pi, n)) * vol
def tick(f=2200, vol=.1, d=.05):
    n = int(SR * d); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t * 80) * vol

# --- rain bed (louder while the door is open) ---
w = rng.uniform(-1, 1, N); rain = w - lp(w, 4); rain = lp(rain, 3)
amp = np.full(N, .05); t = np.arange(N) / SR
op = (t > F(K['pintu'])) & (t < F(K['melayang'] + 30))
amp[op] = .11; amp = lp(amp, 4000)
mix += rain * amp
for at in rng.uniform(0, L, 260): put(tick(rng.uniform(2500, 5200), .03, .02), at)      # drips on the glass

# --- lofi: soft at first, full after Sulam sits, little break before the laugh ---
bpm = 80; b = 60 / bpm; CH = [[62, 65, 69, 72], [60, 64, 67, 71], [57, 60, 64, 67], [58, 62, 65, 69]]
bar = 4 * b; tb = 0; i = 0
while tb < L:
    for m in CH[i % 4]: put(rhodes(nt(m), bar + .4, .045), tb)
    put(rhodes(nt(CH[i % 4][0] - 12), bar, .07), tb)
    for k in range(4):
        x = tb + k * b
        if F(K['tawa']) - .6 < x < F(K['tawa']): continue
        if F(K['duduk']) <= x:
            if k in (0, 2): put(kick(), x)
            if k in (1, 3): put(snare(), x + .01)
        for h in (0, .5): put(hat(), x + h * b + (.04 if h else 0))
    tb += bar; i += 1

# --- story sounds ---
put(noise_burst(.5, .05, 30), F(K['pintu']))                                     # door creak/air
for k in range(4): put(bellsnd(nt(88 + (k % 2) * 3), 1.6, .07 * .75 ** k), F(K['pintu']) + .08 + k * .13)   # door bell
for f in range(K['masuk'], K['tiba'], 5): put(noise_burst(.06, .12, 12), F(f))   # footsteps
put(tick(1800, .18, .08), F(K['taruh'])); put(tick(1200, .1, .08), F(K['taruh']) + .02)   # mug set down
put(noise_burst(.55, .05, 6, hp=True), F(K['dorong']))                          # mug slide
put(tick(1600, .12, .08), F(K['dorong'] + 14))
put(tick(1500, .14, .08), F(K['duduk']))                                         # her mug on the table
n = int(SR * 2.2); wnd = lp(rng.uniform(-1, 1, n), 60) * env(n, .5, 1.2)            # wind gust
wnd *= 1 + .5 * np.sin(np.linspace(0, 9, n)); put(wnd / np.max(np.abs(wnd)), F(K['angin']), .22)
for k in range(10): put(noise_burst(.18, .07, 1, hp=True), F(K['terbang']) + k * .09 + rng.uniform(0, .05))   # papers
put(noise_burst(.25, .2, 20), F(K['melayang'] + 30))                              # door shuts
put(tick(220, .3, .2), F(K['melayang'] + 30))
for k, m in enumerate([76, 79, 83, 86, 88, 91, 95]): put(bellsnd(nt(m), 1.2, .045), F(K['benang']) + k * .17)  # thread shimmer
for k in range(10): put(noise_burst(.1, .06, 1, hp=True), F(K['tarik']) + k * 2.2 / 24 + .1)                  # sheets snapping back
for k in range(10): put(tick(1900 + k * 60, .06, .03), F(K['tarik']) + k * 2.2 / 24 + .38)
put(bellsnd(nt(84), 1.5, .08), F(K['rapi']) + .2); put(bellsnd(nt(91), 1.5, .06), F(K['rapi']) + .32)          # tied with a bow
for k in range(26): put(tick(rng.uniform(2600, 3400), .07, .025), F(K['ketik']) + k * .065 + rng.uniform(0, .02))   # typing
for k, m in enumerate([79, 84, 88, 91]): put(bellsnd(nt(m), 1.6, .07), F(K['selesai']) + k * .09)                  # success chime
for m, a in [(81, 0), (79, .5), (77, 1.0), (76, 1.6), (74, 2.2)]: put(rhodes(nt(m), 1.4, .06), F(K['balik']) + a)  # outro melody

fade = np.ones(N); k = int(SR * 1.5); fade[-k:] = np.linspace(1, 0, k); fade[:int(SR * .3)] = np.linspace(0, 1, int(SR * .3)); mix *= fade
mix = mix / np.max(np.abs(mix)) * .82
with wave.open(sys.argv[1], 'w') as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix * 32767).astype(np.int16).tobytes())
