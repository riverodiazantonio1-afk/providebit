# Regenera public/emblemas/*.svg a partir de design/emblemas/seleccion.json.
#
# Uso:
#   git fetch origin emblemas-generados
#   git archive FETCH_HEAD design/emblemas | tar -x -C /tmp/emb
#   python3 scripts/emblemas/generar.py /tmp/emb/design/emblemas
#
# Cada entrada de seleccion.json es  nombre: [archivo_generado, modo].
#   mono            silueta de un solo color
#   sinaro          quita la pieza más grande (un aro que rodea el motivo)
#   recorte-circulo borra lo que queda fuera de un círculo central antes de vectorizar
#   vasija          dos colores: barro y oro
#   svg (manual)    dibujado a mano; no se regenera
import json, os, re, subprocess, sys, tempfile
from PIL import Image, ImageDraw

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORIGEN = sys.argv[1]
SALIDA = os.path.join(RAIZ, 'public', 'emblemas')
VEC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vectorizar.py')
sel = json.load(open(os.path.join(RAIZ, 'design', 'emblemas', 'seleccion.json')))

for nombre, (src, modo) in sel.items():
    if modo == 'svg':
        continue
    destino = os.path.join(SALIDA, nombre + '.svg')
    png = os.path.join(ORIGEN, src + '.png')
    if modo == 'recorte-circulo':
        im = Image.open(png).convert('RGB')
        fondo = im.getpixel((20, 20))
        mascara = Image.new('L', im.size, 0)
        ImageDraw.Draw(mascara).ellipse((157, 155, 867, 865), fill=255)
        limpio = Image.new('RGB', im.size, fondo)
        limpio.paste(im, mask=mascara)
        png = tempfile.mktemp(suffix='.png')
        limpio.save(png)
        modo = 'mono'
    subprocess.run([sys.executable, VEC, png, destino, modo], check=True)
    s = open(destino).read()
    s = re.sub(r'(\d+)\.(\d+)', lambda m: str(round(float(m.group(0)), 1)).rstrip('0').rstrip('.'), s)
    if nombre == 'vasija':
        s = s.replace('fill="currentColor"', 'fill="#8B5E40"').replace('fill="var(--emblem-accent, #B8913F)"', 'fill="#B8913F"')
    else:
        s = s.replace('fill="currentColor"', '').replace('<svg ', '<svg fill="#000" ', 1)
    open(destino, 'w').write(s)
    print(nombre, len(s) // 1024, 'KB')
