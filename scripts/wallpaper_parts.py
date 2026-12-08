# textbook neurons, dithered: a pyramidal cell, a pseudo-unipolar (sensory) cell,
# a bipolar cell and a motor neuron, plus a sparse field of far-off cells.
import numpy as np, math
from PIL import Image
B = np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0
hx = lambda h: tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
NAVY = hx('#0b1530'); INK = hx('#7f97d0'); DIM = hx('#3d5087'); PEACH = hx('#ffb38a'); PINK = hx('#ff8fb8'); MINT = hx('#7fe0c0'); LAV = hx('#b9a6ff'); GOLD = hx('#ffd27a')

class Canvas:
    def __init__(s, W, H, seed):
        s.W, s.H = W, H; s.rng = np.random.default_rng(seed)
        s.img = np.zeros((H, W, 3), np.uint8); s.img[:] = NAVY
        s.y, s.x = np.mgrid[0:H, 0:W].astype(float)
    def dot(s, x, y, r, c):
        xi, yi, R = int(round(x)), int(round(y)), int(math.ceil(r))
        for dy in range(-R, R+1):
            for dx in range(-R, R+1):
                if dx*dx + dy*dy <= r*r + 0.3 and 0 <= yi+dy < s.H and 0 <= xi+dx < s.W: s.img[yi+dy, xi+dx] = c
    def stroke(s, pts, w0, w1, c):
        # polyline with tapering width
        segs = list(zip(pts[:-1], pts[1:])); total = sum(math.dist(a, b) for a, b in segs) or 1; run = 0
        for a, b in segs:
            L = math.dist(a, b); n = max(1, int(L*2))
            for k in range(n + 1):
                t = k/n; d = (run + L*t)/total
                s.dot(a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t, max(0.45, (w0 + (w1-w0)*d)/2), c)
            run += L
    def field(s, I, c):
        on = np.clip(I, 0, 1) > B[s.y.astype(int) % 4, s.x.astype(int) % 4] + 0.03
        s.img[on] = c

def curve(rng, x, y, ang, L, steps=8, wob=0.18):
    pts = [(x, y)]
    for _ in range(steps):
        ang += rng.normal(0, wob); x += L/steps*math.cos(ang); y += L/steps*math.sin(ang); pts.append((x, y))
    return pts, ang

def dendrite(cv, x, y, ang, L, w, depth, spines=0.0, tips=True):
    pts, a = curve(cv.rng, x, y, ang, L)
    cv.stroke(pts, w, max(0.9, w*0.6), INK)
    if spines:
        for px, py in pts[1:]:
            if cv.rng.random() < spines: cv.dot(px + cv.rng.normal(0, 1.2), py + cv.rng.normal(0, 1.2), 0.5, PINK)
    ex, ey = pts[-1]
    if depth == 0:
        if tips and cv.rng.random() < .35: cv.dot(ex, ey, 0.5, PINK)
        return
    for da in (-0.45, 0.45):
        dendrite(cv, ex, ey, a + da + cv.rng.normal(0, .15), L*0.68, max(1.0, w*0.65), depth-1, spines, tips)

def axon(cv, x, y, ang, L, myelin=True, terminals=3):
    pts, a = curve(cv.rng, x, y, ang, L, steps=14, wob=0.08)
    cv.stroke(pts, 1.2, 1.2, INK)
    if myelin:
        # sheaths with gaps (nodes of ranvier) along the middle stretch
        for i in range(3, len(pts) - 3, 2):
            cv.stroke([pts[i], pts[i+1]], 3.4, 3.4, MINT)
    ex, ey = pts[-1]
    for k in range(terminals):
        ta = a + (k - (terminals-1)/2)*0.5
        tp, _ = curve(cv.rng, ex, ey, ta, L*0.16, steps=4, wob=0.2)
        cv.stroke(tp, 1, 1, INK); cv.dot(*tp[-1], 1.6, PINK)

def soma_round(cv, x, y, r):
    cv.field(0.32*np.exp(-np.hypot(cv.x-x, cv.y-y)/(r*1.6)), PEACH)   # glow
    cv.dot(x, y, r, PEACH); cv.dot(x - r*0.25, y - r*0.2, r*0.42, NAVY); cv.dot(x - r*0.25, y - r*0.2, r*0.16, GOLD)  # nucleus + nucleolus

def soma_pyramid(cv, x, y, r):
    cv.field(0.32*np.exp(-np.hypot(cv.x-x, cv.y-y)/(r*1.7)), PEACH)
    m = (cv.y <= y + r*0.7) & (cv.y >= y - r*1.5) & (np.abs(cv.x - x) <= (cv.y - (y - r*1.5))/(r*2.2)*r*1.15)
    cv.img[m] = PEACH
    cv.dot(x, y - r*0.05, r*0.42, NAVY); cv.dot(x, y - r*0.05, r*0.16, GOLD)

def pyramidal(cv, x, y, r, up):
    # apical dendrite up with oblique branches and a tuft, basal dendrites around the base, axon down
    pts, a = curve(cv.rng, x, y - r*1.4, -math.pi/2, up, steps=12, wob=0.05)
    cv.stroke(pts, 2.6, 1.3, INK)
    for i in (4, 7, 9):
        px, py = pts[i]
        for side in (-1, 1):
            if cv.rng.random() < .8: dendrite(cv, px, py, -math.pi/2 + side*(1.0 + cv.rng.normal(0, .15)), up*0.16, 1.2, 1, spines=.25)
    for side in (-1, 0, 1): dendrite(cv, *pts[-1], -math.pi/2 + side*0.55, up*0.14, 1.3, 2, spines=.2)
    for k in range(5): dendrite(cv, x + (k-2)*r*0.4, y + r*0.5, math.pi/2 + (k-2)*0.62, r*3.2, 1.8, 2, spines=.15)
    soma_pyramid(cv, x, y, r)
    axon(cv, x + r*0.2, y + r*0.8, math.pi/2 + 0.25, up*0.55)

def pseudo_unipolar(cv, x, y, r, L, flip=1):
    # sensory neuron: round soma on a short stem, one process that splits into a T
    stem, _ = curve(cv.rng, x, y + r, math.pi/2, r*2.6, steps=5, wob=0.25)
    cv.stroke(stem, 1.6, 1.4, INK); tx, ty = stem[-1]
    for d in (-1, 1):
        branch, _ = curve(cv.rng, tx, ty, (math.pi if d < 0 else 0) + flip*0.05, L, steps=16, wob=0.06)
        cv.stroke(branch, 1.3, 1.1, INK)
        for i in range(2, len(branch) - 3, 3): cv.stroke([branch[i], branch[i+1]], 3.2, 3.2, MINT)
        ex, ey = branch[-1]
        for k in range(3):
            tp, _ = curve(cv.rng, ex, ey, (math.pi if d < 0 else 0) + (k-1)*0.6, L*0.12, steps=3, wob=.2); cv.stroke(tp, 1, 1, INK)
            cv.dot(*tp[-1], 1.4, PINK if d > 0 else LAV)
    soma_round(cv, x, y, r)

def bipolar(cv, x, y, r, L, ang):
    for d in (-1, 1):
        a = ang if d > 0 else ang + math.pi
        dendrite(cv, x + d*r*math.cos(ang), y + d*r*math.sin(ang), a, L, 1.8, 2, tips=True)
    soma_round(cv, x, y, r*0.85)

def multipolar(cv, x, y, r, L, axang=math.pi/2 - 0.3):
    for k in range(6): dendrite(cv, x, y, k*1.05 + cv.rng.normal(0, .2), L, 2.0, 3, spines=.1)
    soma_round(cv, x, y, r)
    axon(cv, x + r*math.cos(axang), y + r*math.sin(axang), axang, L*2.2, terminals=2)

def far_cells(cv, n, avoid=()):
    # a sparse field of distant cells: tiny dim bodies with a stub or two, some single dots
    for _ in range(n):
        x, y = cv.rng.uniform(0, cv.W), cv.rng.uniform(0, cv.H)
        if any(x0 <= x <= x1 and y0 <= y <= y1 for x0, y0, x1, y1 in avoid): continue
        kind = cv.rng.random()
        if kind < .7: cv.dot(x, y, 0.5, DIM)
        elif kind < .9:
            for k in range(cv.rng.integers(2, 4)):
                p, _ = curve(cv.rng, x, y, cv.rng.uniform(0, 2*math.pi), cv.rng.uniform(3, 7), steps=3, wob=.3); cv.stroke(p, 1, 1, DIM)
            cv.dot(x, y, 1.1, (120, 88, 92))
        else: cv.dot(x, y, 0.5, (150, 110, 140))

def desk(W=480, H=300):
    cv = Canvas(W, H, 11)
    far_cells(cv, 190, avoid=[(0, 0.08*H, 0.30*W, 0.58*H)])
    pyramidal(cv, 0.375*W, 0.80*H, 6, 0.58*H)
    pseudo_unipolar(cv, 0.80*W, 0.835*H, 5, 0.13*W)
    bipolar(cv, 0.95*W, 0.42*H, 4, 0.07*H, math.pi/2 + 0.2)
    multipolar(cv, 0.11*W, 0.715*H, 4.5, 0.032*W, axang=0.12)
    bipolar(cv, 0.40*W, 0.05*H, 3.5, 0.04*W, 0.1)
    return cv.img

def phone(W=200, H=430):
    cv = Canvas(W, H, 5)
    far_cells(cv, 170, avoid=[(0.08*W, 0.06*H, 0.94*W, 0.34*H)])
    pyramidal(cv, 0.68*W, 0.83*H, 6, 0.30*H)
    pseudo_unipolar(cv, 0.24*W, 0.70*H, 5, 0.20*W)
    bipolar(cv, 0.12*W, 0.42*H, 3.5, 0.04*H, math.pi/2 + 0.3)
    multipolar(cv, 0.9*W, 0.40*H, 4.5, 0.08*W)
    return cv.img

