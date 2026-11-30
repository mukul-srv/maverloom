"""Trace flat artwork (a character sheet cut into poses, stamps, marks, logos you own) to scalable SVG.
usage: python scripts/vectorize.py <folder of PNGs> <out folder> [--up 4] [--ink "#14161c"]
For each <name>.png: the shape is the image's alpha channel (or, without alpha, everything darker than mid-grey).
If <name>-cut.png exists (a white-on-black mask of cut-outs such as eyes or teeth), it becomes a second layer on top, filled with
var(--color-highlight) so the cut-outs take the page's highlight colour. Print grain is removed on purpose (blur, then threshold) so
the result scales; add texture at page level instead. Writes <name>.svg, index.json and contact.svg.
Only trace art you own or are licensed to use. Needs: pip install pillow vtracer"""
import json, pathlib, re, sys, tempfile
from PIL import Image, ImageFilter

try:
    import vtracer
except ImportError:
    sys.exit('pip install vtracer pillow')
if len(sys.argv) < 3:
    sys.exit(__doc__)
SRC, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
opt = lambda n, d: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
UP, INK = int(opt('--up', 4)), opt('--ink', '#14161c')
OUT.mkdir(parents=True, exist_ok=True)
tmp = pathlib.Path(tempfile.mkdtemp())


def trace(mask):
    """mask: L image, white = shape. Returns [(path data, translate)] in upscaled pixels."""
    big = mask.resize((mask.width * UP, mask.height * UP), Image.LANCZOS).filter(ImageFilter.GaussianBlur(UP * 1.1))
    bw = big.point(lambda v: 0 if v > 128 else 255).convert('RGB')
    pad = Image.new('RGB', (bw.width + 8, bw.height + 8), 'white')
    pad.paste(bw, (4, 4))
    a, b = tmp / 'in.png', tmp / 'out.svg'
    pad.save(a)
    vtracer.convert_file(str(a), str(b), vtracer.Config(clustering='binary', mode='spline', filter_speckle=UP * 6, corner_threshold=70, length_threshold=6.0, splice_threshold=45, path_precision=1))
    out = []
    for d, attrs in re.findall(r'<path d="([^"]+)"([^>]*)>', b.read_text(encoding='utf-8')):
        if re.search(r'fill="#(fff|ffffff)"', attrs, re.I):
            continue
        m = re.search(r'translate\(([^)]+)\)', attrs)
        out.append((d, m.group(1) if m else '0,0'))
    return out


def shape_mask(path):
    im = Image.open(path)
    if im.mode in ('RGBA', 'LA') and im.getchannel('A').getextrema()[0] < 255:
        return im.getchannel('A')
    return im.convert('L').point(lambda v: 255 if v < 128 else 0)


index, cells = [], []
for p in sorted(SRC.glob('*.png')):
    if p.stem.endswith('-cut'):
        continue
    body = shape_mask(p)
    W, H = body.width * UP + 8, body.height * UP + 8
    layer = lambda paths, cls, fill: ''.join(f'<path class="{cls}" fill="{fill}" transform="translate({tr})" d="{d}"/>' for d, tr in paths)
    inner = layer(trace(body), 'shape', f'var(--shape-ink, {INK})')
    cut = p.with_name(p.stem + '-cut.png')
    if cut.exists():
        inner += layer(trace(Image.open(cut).convert('L')), 'cut', 'var(--color-highlight, #c6f432)')
    label = p.stem.replace('-', ' ')
    (OUT / f'{p.stem}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{label}"><title>{label}</title>{inner}</svg>\n', encoding='utf-8')
    index.append({'id': p.stem, 'w': W, 'h': H, 'cut': cut.exists()})
    cells.append((p.stem, W, H, inner))
if not cells:
    sys.exit('no PNG files in ' + str(SRC))
(OUT / 'index.json').write_text(json.dumps(index, indent=1), encoding='utf-8')
cols, cw, ch = min(6, len(cells)), 420, 400
rows = -(-len(cells) // cols)
sheet = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {cols * cw} {rows * ch}"><rect width="100%" height="100%" fill="#f6f4ee"/>'
for i, (name, W, H, inner) in enumerate(cells):
    s = min((cw - 40) / W, (ch - 70) / H)
    x, y = (i % cols) * cw + (cw - W * s) / 2, (i // cols) * ch + 20 + (ch - 70 - H * s)
    sheet += f'<g transform="translate({x:.1f},{y:.1f}) scale({s:.4f})">{inner}</g><text x="{(i % cols) * cw + cw / 2}" y="{(i // cols) * ch + ch - 18}" text-anchor="middle" font-family="monospace" font-size="20" fill="#14161c">{name}</text>'
(OUT / 'contact.svg').write_text(sheet + '</svg>\n', encoding='utf-8')
print(f'{len(cells)} traced -> {OUT}  (open contact.svg to check them)')
