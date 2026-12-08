# claire os wallpaper. run from the repo root: python3 scripts/wallpaper_neurons.py
# the blossom neurons from round 2, flared out a little more, plus a myelinated
# axon (light blue sheaths) and one bipolar cell.
import sys, math, numpy as np
from PIL import Image
sys.path.insert(0, __import__('os').path.dirname(__file__))
import wallpaper_art as art
from wallpaper_art import compose, line, disc, INK, PEACH, PINK, LAV
import wallpaper_parts as nn
SHEATH = (169, 193, 240)   # a lighter blue than the dendrites

def blossom(W, H, cells, seed=2, Lk=1.4, depth=5):
    rng = np.random.default_rng(seed)
    den = np.zeros((H, W)); syn = np.zeros((H, W))
    def grow(x, y, ang, L, d):
        if d == 0 or L < 2:
            if 0 <= int(y) < H and 0 <= int(x) < W and rng.random() < .22: syn[int(y), int(x)] = 1
            return
        x1, y1 = x + L*math.cos(ang), y + L*math.sin(ang)
        line(den, x, y, x1, y1, 1.0, 2 if d > depth - 1 else 1)
        for _ in range(2 if rng.random() < .8 else 3):
            grow(x1, y1, ang + rng.normal(0, .55), L*rng.uniform(.62, .8), d-1)
    soma = np.zeros((H, W)); glow = np.zeros((H, W))
    for cx, cy, a0, Lc in cells:
        for k in range(6): grow(cx, cy, a0 + k*1.05 + rng.normal(0, .2), Lc, depth)
        dd = disc(W, H, cx, cy, 0.035*max(W, H))
        soma = np.maximum(soma, np.clip(1.2 - dd, 0, 1)); glow = np.maximum(glow, 0.30*np.exp(-dd/0.9))
    return compose(W, H, [(glow, PEACH), (den*0.45, INK), (syn, PINK), (soma, PEACH)])

def myelinated(cv, x, y, ang, L, terminals=3):
    pts, a = nn.curve(cv.rng, x, y, ang, L, steps=6, wob=0.07)
    cv.stroke(pts, 1.2, 1.2, INK)
    lerp = lambda p, q, t: (p[0] + (q[0]-p[0])*t, p[1] + (q[1]-p[1])*t)
    for i in range(1, len(pts) - 2): cv.stroke([lerp(pts[i], pts[i+1], .3), lerp(pts[i], pts[i+1], .7)], 2.8, 2.8, SHEATH)
    ex, ey = pts[-1]
    for k in range(terminals):
        tp, _ = nn.curve(cv.rng, ex, ey, a + (k - (terminals-1)/2)*0.55, L*0.14, steps=4, wob=.2)
        cv.stroke(tp, 1, 1, INK); cv.dot(*tp[-1], 1.4, PINK)

def bipolar(cv, x, y, L, ang):
    for d in (-1, 1):
        a = ang if d > 0 else ang + math.pi
        p, e = nn.curve(cv.rng, x + 3*math.cos(a), y + 3*math.sin(a), a, L, steps=6, wob=0.06)
        cv.stroke(p, 1.8, 1.2, INK)
        for da in (-0.5, 0, 0.5):
            nn.dendrite(cv, *p[-1], e + da, L*0.35, 1.0, 1, tips=True)
    cv.field(0.30*np.exp(-np.hypot(cv.x-x, cv.y-y)/4.5), PEACH)
    cv.dot(x, y, 3.2, PEACH)

def build(W, H, cells, axon_from, bip, seed, far):
    img = blossom(W, H, cells, Lk=1.0)
    cv = nn.Canvas(W, H, seed); cv.img = img
    if far: 
        nn.DIM = (52, 70, 120)
        for _ in range(far):
            x, y = cv.rng.uniform(0, W), cv.rng.uniform(0, H)
            if (img[int(y), int(x)] == art.NAVY).all(): cv.dot(x, y, 0.5, (61, 80, 135) if cv.rng.random() < .8 else (150, 110, 140))
    myelinated(cv, *axon_from)
    bipolar(cv, *bip)
    return cv.img

U = lambda W, H: 0.10*min(W, H)
W, H = 480, 300
desk = build(W, H, [(0.395*W, 0.70*H, 3.75, U(W, H)*1.75), (0.97*W, 0.98*H, 4.2, U(W, H)*1.6), (0.405*W, -0.02*H, 1.2, U(W, H)*0.95)],
             (0.385*W, 0.73*H, 2.15, 0.25*H), (0.15*W, 0.67*H, 0.05*W, -0.3), 9, 120)
Image.fromarray(desk).save('public/wall/neurons-desk.png')
W, H = 200, 430
ph = build(W, H, [(0.72*W, 0.82*H, 3.8, 0.12*W*1.6*1.1), (0.2*W, 0.97*H, 5.0, 0.12*W*1.6)],
           (0.70*W, 0.84*H, 2.5, 0.16*H), (0.84*W, 0.66*H, 0.06*W, -1.2), 9, 80)
Image.fromarray(ph).save('public/wall/neurons-phone.png')
print('ok')
