# light-mode wallpapers: the same neuron pictures, recolored pixel by pixel onto
# paper. run from the repo root after wallpaper_neurons.py.
import numpy as np
from PIL import Image

MAP = {  # night color -> day color
    (11, 21, 48): (244, 240, 230),     # navy -> paper
    (127, 151, 208): (120, 140, 196),  # dendrites: a slightly deeper blue
    (169, 193, 240): (150, 172, 222),  # myelin
    (255, 179, 138): (236, 140, 96),   # somas: deeper peach
    (255, 143, 184): (226, 100, 150),  # synapses
    (185, 166, 255): (150, 128, 226),
    (61, 80, 135): (196, 200, 214),    # far dots
    (150, 110, 140): (210, 176, 190),
}
for name in ('neurons-desk', 'neurons-phone'):
    a = np.array(Image.open(f'public/wall/{name}.png').convert('RGB'))
    out = a.copy()
    for src, dst in MAP.items():
        out[(a == src).all(-1)] = dst
    left = ~np.isin(a.reshape(-1, 3).view([('', a.dtype)] * 3), np.array(list(MAP.keys()), dtype=a.dtype).view([('', a.dtype)] * 3)).reshape(a.shape[:2])
    # anything not in the map: invert its lightness toward paper so it stays faint
    out[left] = (255 - (255 - a[left]) * 0.35).astype(np.uint8)
    Image.fromarray(out).save(f'public/wall/{name}-light.png')
    print(name, 'unmapped px:', int(left.sum()))
