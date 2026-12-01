#!/usr/bin/env python3
"""Development only: render a Maverloom frames dump to PNG, a contact sheet and a GIF, so the installer animation can be looked at.

  MAVERLOOM_UI=frames MAVERLOOM_SEED=7 MAVERLOOM_HOME=... CLAUDE_CONFIG_DIR=... node bin/maverloom.mjs weave > frames.txt
  python scripts/dev/render-frames.py frames.txt --out out/seed7 --frames 0,60,120,-1 --sheet --gif out/seed7.gif [--light]

Reads the dump (each frame followed by a line `---frame---` or `---frame--- <delay ms>`), parses SGR colour codes (24-bit and 256-colour,
bold, dim, reset) and draws every cell at 8x16 pixels on a near-black (or, with --light, near-white) terminal background. Half blocks,
full blocks, spaces and box-drawing characters are drawn as geometry; other text uses a monospace font (Consolas, DejaVu Sans Mono or
PIL's default). Needs Python 3 and Pillow. Not shipped, not run in CI.
"""
import argparse, os, re, sys
from PIL import Image, ImageDraw, ImageFont

CW, CH = 8, 16
SEP = re.compile(r'^---frame---(?: (\d+))?\s*$')
TOKEN = re.compile(r'\x1b\[([0-9;?]*)([A-Za-z])')


def xterm256(n):
    if n < 16:
        base = [(0, 0, 0), (205, 49, 49), (13, 188, 121), (229, 229, 16), (36, 114, 200), (188, 63, 188), (17, 168, 205), (229, 229, 229),
                (102, 102, 102), (241, 76, 76), (35, 209, 139), (245, 245, 67), (59, 142, 234), (214, 112, 214), (41, 184, 219), (255, 255, 255)]
        return base[n]
    if n < 232:
        n -= 16
        lv = [0, 95, 135, 175, 215, 255]
        return (lv[n // 36], lv[(n // 6) % 6], lv[n % 6])
    g = 8 + (n - 232) * 10
    return (g, g, g)


def parse_dump(path):
    frames, cur = [], []
    with open(path, encoding='utf8', errors='replace', newline='') as f:
        text = f.read().replace('\r\n', '\n')
    for line in text.split('\n'):
        m = SEP.match(line)
        if m:
            frames.append((cur, int(m.group(1)) if m.group(1) else 33))
            cur = []
        else:
            cur.append(line)
    return frames   # anything after the last separator (the plain text printed after the animation) is not a frame


def parse_line(line, light):
    """-> list of cells (char, fg, bg, dim) with None for default colours."""
    cells, fg, bg, bold, dim = [], None, None, False, False
    i = 0
    while i < len(line):
        m = TOKEN.match(line, i)
        if m:
            i = m.end()
            if m.group(2) != 'm':
                continue
            p = [int(x) if x else 0 for x in m.group(1).split(';')] if m.group(1) else [0]
            j = 0
            while j < len(p):
                c = p[j]
                if c == 0: fg = bg = None; bold = dim = False
                elif c == 1: bold = True
                elif c == 2: dim = True
                elif c == 22: bold = dim = False
                elif c == 39: fg = None
                elif c == 49: bg = None
                elif c in (38, 48) and j + 1 < len(p):
                    if p[j + 1] == 2 and j + 4 < len(p):
                        col = (p[j + 2], p[j + 3], p[j + 4]); j += 4
                    elif p[j + 1] == 5 and j + 2 < len(p):
                        col = xterm256(p[j + 2]); j += 2
                    else:
                        col = None
                    if c == 38: fg = col
                    else: bg = col
                elif 30 <= c <= 37: fg = xterm256(c - 30)
                elif 40 <= c <= 47: bg = xterm256(c - 40)
                elif 90 <= c <= 97: fg = xterm256(c - 90 + 8)
                j += 1
            continue
        if line[i] == '\x1b':
            i += 1
            continue
        cells.append((line[i], fg, bg, dim, bold))
        i += 1
    return cells


def load_fonts():
    cands = ['C:/Windows/Fonts/consola.ttf', '/System/Library/Fonts/Menlo.ttc', '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf']
    sym = ['C:/Windows/Fonts/seguisym.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']
    def first(lst, size):
        for c in lst:
            if os.path.exists(c):
                try: return ImageFont.truetype(c, size)
                except Exception: pass
        return ImageFont.load_default()
    return first(cands, 13), first(sym, 12)


MONO, SYM = load_fonts()
BOXES = {  # char -> (left, right, up, down)
    '─': (1, 1, 0, 0), '━': (1, 1, 0, 0), '│': (0, 0, 1, 1), '╎': (0, 0, 1, 1), '╮': (1, 0, 0, 1), '┐': (1, 0, 0, 1), '╯': (1, 0, 1, 0), '┘': (1, 0, 1, 0),
    '╭': (0, 1, 0, 1), '┌': (0, 1, 0, 1), '╰': (0, 1, 1, 0), '└': (0, 1, 1, 0), '╋': (1, 1, 1, 1), '┼': (1, 1, 1, 1),
}


def blend(a, b, t):
    return tuple(int(round(a[k] + (b[k] - a[k]) * t)) for k in range(3))


def render(lines, light=False, scale=1):
    dfg, dbg = ((38, 38, 42), (250, 250, 248)) if light else ((204, 204, 204), (12, 12, 12))
    grid = [parse_line(l, light) for l in lines]
    while grid and not grid[-1]:
        grid.pop()
    cols = max([len(r) for r in grid] + [1])
    img = Image.new('RGB', (cols * CW, max(1, len(grid)) * CH), dbg)
    d = ImageDraw.Draw(img)
    for r, row in enumerate(grid):
        for c, (ch, fg, bg, dim, bold) in enumerate(row):
            x, y = c * CW, r * CH
            f = fg or dfg; b = bg or dbg
            if bg: d.rectangle([x, y, x + CW - 1, y + CH - 1], fill=b)
            if dim: f = blend(f, b, 0.5)
            if ch == ' ': continue
            if ch == '▀': d.rectangle([x, y, x + CW - 1, y + CH // 2 - 1], fill=f if fg else dfg)
            elif ch == '▄': d.rectangle([x, y + CH // 2, x + CW - 1, y + CH - 1], fill=f)
            elif ch == '█': d.rectangle([x, y, x + CW - 1, y + CH - 1], fill=f)
            elif ch in BOXES:
                l, rt, u, dn = BOXES[ch]; cx, cy = x + CW // 2, y + CH // 2
                if l: d.line([x, cy, cx, cy], fill=f)
                if rt: d.line([cx, cy, x + CW - 1, cy], fill=f)
                if u: d.line([cx, y, cx, cy], fill=f)
                if dn: d.line([cx, cy, cx, y + CH - 1], fill=f)
            elif ch == '●': d.ellipse([x + 1, y + 5, x + CW - 2, y + 11], fill=f)
            elif ch == '·': d.rectangle([x + 3, y + 7, x + 4, y + 8], fill=f)
            else:
                font = SYM if ord(ch) > 0x2000 else MONO
                d.text((x, y + 1), ch, font=font, fill=f)
    if scale != 1:
        img = img.resize((int(img.width * scale), int(img.height * scale)), Image.LANCZOS)
    return img


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('dump'); ap.add_argument('--out', default='frame', help='output prefix for PNGs')
    ap.add_argument('--frames', default='', help='comma separated frame indices (negative counts from the end), or "all"')
    ap.add_argument('--times', default='', help='comma separated times in ms; the nearest frame is rendered')
    ap.add_argument('--light', action='store_true', help='near-white terminal background')
    ap.add_argument('--sheet', nargs='?', const=12, type=int, help='contact sheet of N evenly spaced frames (default 12)')
    ap.add_argument('--cols', type=int, default=3); ap.add_argument('--tile-scale', type=float, default=0.6)
    ap.add_argument('--gif', default='', help='write an animated GIF at the recorded frame timing')
    ap.add_argument('--crop-rows', default='', help='keep only rows a:b of each frame, e.g. 0:13 for the cloth')
    a = ap.parse_args()
    frames = parse_dump(a.dump)
    if not frames: sys.exit('no frames in ' + a.dump)
    def crop(ls):
        if not a.crop_rows: return ls
        s, e = (int(v) if v else None for v in a.crop_rows.split(':')); return ls[s:e]
    cum, t = [], 0
    for _, ms in frames: cum.append(t); t += ms
    print(f'{len(frames)} frames, {t / 1000:.2f} s')
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    pick = []
    if a.frames == 'all': pick = list(range(len(frames)))
    elif a.frames: pick = [int(v) % len(frames) for v in a.frames.split(',')]
    for tm in [int(v) for v in a.times.split(',') if v]:
        pick.append(min(range(len(frames)), key=lambda i: abs(cum[i] - tm)))
    for i in pick:
        p = f'{a.out}-{i:03d}{"-light" if a.light else ""}.png'
        render(crop(frames[i][0]), a.light).save(p); print(p)
    if a.sheet:
        n = min(a.sheet, len(frames)); idx = [round(k * (len(frames) - 1) / max(1, n - 1)) for k in range(n)]
        tiles = [render(crop(frames[i][0]), a.light, a.tile_scale) for i in idx]
        tw, th = max(t.width for t in tiles), max(t.height for t in tiles)
        rows = (n + a.cols - 1) // a.cols
        bg = (250, 250, 248) if a.light else (12, 12, 12)
        sheet = Image.new('RGB', (a.cols * (tw + 6) + 6, rows * (th + 18) + 6), (60, 60, 60) if not a.light else (190, 190, 190))
        d = ImageDraw.Draw(sheet)
        for k, (i, tile) in enumerate(zip(idx, tiles)):
            ox, oy = 6 + (k % a.cols) * (tw + 6), 6 + (k // a.cols) * (th + 18)
            sheet.paste(Image.new('RGB', (tw, th), bg), (ox, oy + 12)); sheet.paste(tile, (ox, oy + 12))
            d.text((ox, oy), f'#{i}  {cum[i] / 1000:.2f}s', fill=(255, 255, 255) if not a.light else (0, 0, 0))
        p = f'{a.out}-sheet{"-light" if a.light else ""}.png'; sheet.save(p); print(p)
    if a.gif:
        imgs = [render(crop(f), a.light).convert('P', palette=Image.ADAPTIVE, colors=255) for f, _ in frames]
        imgs[0].save(a.gif, save_all=True, append_images=imgs[1:], duration=[max(20, ms) for _, ms in frames], loop=0, optimize=False)
        print(a.gif, os.path.getsize(a.gif) // 1024, 'KB')


if __name__ == '__main__':
    main()
