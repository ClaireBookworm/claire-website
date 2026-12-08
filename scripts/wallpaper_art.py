# three dithered wallpapers on one navy, each with a couple of warm accents.
# every layer is an intensity field; ordered-dither it, paint its ink, stack.
import numpy as np, math
from PIL import Image
B = np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0
NAVY = (11,21,48)
hx = lambda h: tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
INK, PEACH, PINK, MINT, GOLD, LAV = map(hx, ['#7f97d0', '#ffb38a', '#ff8fb8', '#7fe0c0', '#ffd27a', '#b9a6ff'])

def dither(I, W, H):
    y, x = np.mgrid[0:H, 0:W]
    return I > B[y % 4, x % 4] + 0.03
def compose(W, H, layers):
    img = np.zeros((H, W, 3), np.uint8); img[:] = NAVY
    for I, ink in layers:
        img[dither(np.clip(I, 0, 1), W, H)] = ink
    return img
def line(I, x0, y0, x1, y1, v=1.0, w=1):
    n = int(max(abs(x1-x0), abs(y1-y0))*2) + 1
    for t in np.linspace(0, 1, n):
        x, y = int(round(x0 + (x1-x0)*t)), int(round(y0 + (y1-y0)*t))
        for dx in range(-(w//2), w - w//2):
            for dy in range(-(w//2), w - w//2):
                if 0 <= y+dy < I.shape[0] and 0 <= x+dx < I.shape[1]: I[y+dy, x+dx] = max(I[y+dy, x+dx], v)
def disc(W, H, cx, cy, r):
    y, x = np.mgrid[0:H, 0:W]; return np.hypot(x-cx, y-cy)/r

# 1. neurons: two cells reaching for each other, dendrites in blue, somas warm, synapses pink
def neurons(W, H, seed=2, portrait=False):
    rng = np.random.default_rng(seed)
    den = np.zeros((H, W)); syn = np.zeros((H, W))
    def grow(x, y, ang, L, depth):
        if depth == 0 or L < 2: 
            if 0 <= int(y) < H and 0 <= int(x) < W and rng.random() < .22: syn[int(y), int(x)] = 1
            return
        x1, y1 = x + L*math.cos(ang), y + L*math.sin(ang)
        line(den, x, y, x1, y1, 1.0, 2 if depth > 4 else 1)
        for _ in range(2 if rng.random() < .8 else 3):
            grow(x1, y1, ang + rng.normal(0, .55), L*rng.uniform(.62, .8), depth-1)
    cells = [(0.475*W, 0.66*H, 3.6), (0.97*W, 0.98*H, 4.2)] if not portrait else [(0.72*W, 0.80*H, 3.8), (0.2*W, 0.97*H, 5.0)]
    soma = np.zeros((H, W)); glow = np.zeros((H, W))
    for cx, cy, a0 in cells:
        for k in range(6):
            grow(cx, cy, a0 + k*1.05 + rng.normal(0, .2), (0.10 if not portrait else 0.12)*min(W, H)*1.4, 5)
        d = disc(W, H, cx, cy, 0.035*max(W, H))
        soma = np.maximum(soma, np.clip(1.2 - d, 0, 1))
        glow = np.maximum(glow, 0.30*np.exp(-d/0.9))
    haze = np.zeros((H, W)); yy = np.mgrid[0:H, 0:W][0]; haze += 0.0
    return compose(W, H, [(haze, LAV), (glow, PEACH), (den*0.45, INK), (syn, PINK), (soma, PEACH)])

# 2. waves: ultrasound wavefronts from a transducer at the bottom edge, and a worm
def waves(W, H, seed=4, portrait=False):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:H, 0:W].astype(float)
    cx, cy = (0.62 if not portrait else 0.5)*W, H*1.02
    r = np.hypot(x - cx, y - cy); ang = np.arctan2(y - cy, x - cx)
    lam = 0.07*max(W, H)
    ring = (np.cos(2*np.pi*r/lam) > 0.93).astype(float)
    cone = np.exp(-((ang + np.pi/2)/0.55)**2)
    fade = np.exp(-r/(0.75*max(W, H)))
    if portrait: fade = fade*(r < 0.42*H)
    rings = ring*cone*(0.25 + 0.75*fade)
    alt = (np.floor(r/lam) % 3 == 0)
    focus = 0.8*np.exp(-((x - cx)**2 + (y - (H*(0.40 if not portrait else 0.66)))**2)/(2*(0.018*max(W, H))**2))
    # c. elegans: a thick sine body, tapered, crawling across the lower left
    worm = np.zeros((H, W))
    L = (0.24 if not portrait else 0.42)*W; x0 = (0.06 if not portrait else 0.08)*W; y0 = (0.64 if not portrait else 0.80)*H
    for t in np.linspace(0, 1, 900):
        wx = x0 + L*t; wy = y0 + (0.035 if not portrait else 0.02)*max(W, H)*math.sin(2*math.pi*(1.4*t + .2))
        th = (0.0055*max(W, H) if not portrait else 0.004*max(W, H))*math.sin(math.pi*min(1, t*1.05))**0.6 + 0.6
        d = disc(W, H, wx, wy, th) if False else None
        yi, xi = int(wy), int(wx); rr = int(math.ceil(th))
        for dy in range(-rr, rr+1):
            for dx in range(-rr, rr+1):
                if dx*dx + dy*dy <= th*th and 0 <= yi+dy < H and 0 <= xi+dx < W:
                    worm[yi+dy, xi+dx] = 1.0
    floor = 0*y
    return compose(W, H, [(floor, LAV), (rings*(~alt), INK), (rings*alt, MINT), (focus*0.9, PINK), (worm, PEACH)])

# 3. sf at dusk: three ridges, sutro tower on the far one, fog pouring through, porch lights
def sf(W, H, seed=7, portrait=False):
    rng = np.random.default_rng(seed)
    y, x = np.mgrid[0:H, 0:W].astype(float)
    def ridge(base, amp, freq, ph):
        if portrait: base = base + 0.16*(1 - (base - 0.55)); amp = amp*0.6
        xs = np.arange(W)/W
        return H*(base - amp*(0.6*np.sin(2*np.pi*freq*xs + ph) + 0.4*np.sin(2*np.pi*freq*2.3*xs + ph*1.7)))
    sky = 0.17*np.exp(-np.clip(ridge(0.55, .04, .8, 1)[None, :] - y, 0, None)/(0.10*H))
    layers = [(sky, PEACH)]
    tower = np.zeros((H, W)); lights = np.zeros((H, W))
    for k, (base, amp, fq, dens, ink) in enumerate([(0.58, .06, .7, .30, LAV), (0.70, .05, 1.1, .45, INK), (0.84, .04, 1.6, .0, INK)]):
        top = ridge(base, amp, fq, k*1.3 + 0.5)
        m = (y > top[None, :]).astype(float)
        edge = ((y - top[None, :]) >= 0) & ((y - top[None, :]) < 1.5)
        layers.append((m, [(14,26,58), (17,31,70), (20,37,82)][k]))
        layers.append((edge*1.0, ink))
        if k == 0:
            tx = int((0.30 if not portrait else 0.55)*W); ty = int(top[tx]); th = int(0.16*H)
            for off in (-3, 0, 3):
                line(tower, tx, ty, tx + off, ty - th, 1.0, 1)
            for f in (0.45, 0.75, 0.97):
                line(tower, tx - 4, ty - int(th*f), tx + 4, ty - int(th*f), 1.0, 1)
            lights[max(0, ty - th - 1):ty - th + 1, tx - 3:tx + 4:3] = 1
        if k == 2:
            n = int(0.004*W*H)
            for _ in range(n):
                xi = rng.integers(0, W); yi = int(top[xi] + rng.uniform(3, H - top[xi]))
                if yi < H: lights[yi, xi] = 1
    fog = np.zeros((H, W))
    fy = ridge(0.60, .02, .5, 2)[None, :]
    band = np.exp(-((y - fy)/(0.035*H))**2)*np.clip(1 - x/(0.75*W), 0, 1)
    fog = (rng.random((H, W)) < band*0.55).astype(float)
    layers += [(tower, LAV), (fog, (200, 212, 240)), (lights*(rng.random((H, W)) < .6), GOLD), (lights*(rng.random((H, W)) < .25), PINK)]
    return compose(W, H, layers)

