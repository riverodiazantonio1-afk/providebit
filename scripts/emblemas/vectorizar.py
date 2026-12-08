# Vectoriza un emblema generado (PNG) en una silueta SVG.
# Uso: python3 vectorizar.py origen.png destino.svg mono|vasija|sinaro
# Requiere: pip install vtracer pillow numpy scipy
import sys, re, vtracer
from PIL import Image, ImageFilter
import numpy as np
src, out, mode = sys.argv[1], sys.argv[2], sys.argv[3]  # mode: mono | vasija
im = Image.open(src).convert('RGB').filter(ImageFilter.MedianFilter(3))
a = np.asarray(im).astype(int)
bg = np.median(np.concatenate([a[:20].reshape(-1,3), a[-20:].reshape(-1,3)]), axis=0)
d = np.sqrt(((a - bg) ** 2).sum(-1))
fig = d > 60
if mode == 'sinaro':
    # quita el aro de espinas: la componente conexa con la caja más grande
    from scipy import ndimage
    lab, n = ndimage.label(fig)
    sl = ndimage.find_objects(lab)
    areas = [(s_[0].stop - s_[0].start) * (s_[1].stop - s_[1].start) for s_ in sl]
    big = int(np.argmax(areas)) + 1
    fig = fig & (lab != big)
    mode = 'mono'
def trace(mask, color):
    m = Image.fromarray(np.where(mask, 0, 255).astype('uint8')).convert('RGB')
    m = m.resize((m.width * 2, m.height * 2), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
    m = m.point(lambda v: 255 if v > 128 else 0)
    tmp = out + '.tmp.png'; m.save(tmp)
    o = out + '.tmp.svg'
    vtracer.Config(clustering='binary', mode='spline', filter_speckle=24, corner_threshold=90, length_threshold=10.0, splice_threshold=60, path_precision=1).convert_file(tmp, o)
    s = open(o).read()
    paths = re.findall(r'<path[^>]*/>', s)
    res = []
    for p in paths:
        p = re.sub(r'fill="[^"]*"', '', p)
        res.append(p.replace('<path', f'<path fill="{color}"'))
    return res, m.width, m.height
if mode == 'mono':
    paths, W, H = trace(fig, 'currentColor')
else:
    # vasija: separa oro (amarillo claro) de barro (marrón)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    gold = fig & (g > 150) & (r > 180)
    clay = fig & ~gold
    p1, W, H = trace(clay, 'currentColor')
    p2, _, _ = trace(gold, 'var(--emblem-accent, #B8913F)')
    paths = p1 + p2
# recorta al contenido
ys, xs = np.where(fig)
pad = 30
x0, y0 = max(xs.min() * 2 - pad, 0), max(ys.min() * 2 - pad, 0)
x1, y1 = xs.max() * 2 + pad, ys.max() * 2 + pad
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {y0} {x1-x0} {y1-y0}">' + ''.join(paths) + '</svg>'
open(out, 'w').write(svg)
print(out, len(svg) // 1024, 'KB', len(paths), 'paths')
import os
for f in (out + '.tmp.png', out + '.tmp.svg'):
    os.path.exists(f) and os.remove(f)
