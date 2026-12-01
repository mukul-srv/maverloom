#!/usr/bin/env python3
"""Development only: build the README's moving and woven pictures into media/.

  python scripts/dev/make-readme-art.py            # all three
  python scripts/dev/make-readme-art.py banner     # media/banner.gif and media/banner.png
  python scripts/dev/make-readme-art.py installer  # media/installer.gif
  python scripts/dev/make-readme-art.py colourways # media/colourways.png (the seven colourways, one seed each, found by scanning seeds)

Runs bin/maverloom.mjs in frames mode (MAVERLOOM_UI=frames) and renders the dump with scripts/dev/render-frames.py. Every run of the CLI
gets MAVERLOOM_HOME and CLAUDE_CONFIG_DIR pointing into a throwaway folder, so the real ~/.maverloom and ~/.claude are never read or written.
Paths shown in the installer's legend are rewritten to ~/.claude/..., and a frame that still contains a drive letter, "Users" or "AppData"
stops the build. Needs Python 3, Pillow and Node. Not shipped, not run in CI.
"""
import importlib.util, json, os, re, shutil, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MEDIA = os.path.join(ROOT, 'media')
spec = importlib.util.spec_from_file_location('rf', os.path.join(ROOT, 'scripts', 'dev', 'render-frames.py'))
rf = importlib.util.module_from_spec(spec); spec.loader.exec_module(rf)

SANDBOX = tempfile.mkdtemp(prefix='mlart-')
NAMES = ['indigo and madder', 'moss and saffron', 'charcoal and bone', 'plum and brass', 'teal and copper', 'oxblood and oat', 'woad and ochre']
CARD = (28, 32, 56)      # #1c2038, the ground of the charts


def run_ui(cmd, seed, cols, rows=40, calm=False):
    """Run the CLI in the throwaway sandbox, return (frames, config)."""
    home, claude = os.path.join(SANDBOX, 'h'), os.path.join(SANDBOX, 'c')
    for d in (home, claude):
        shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    env = dict(os.environ, MAVERLOOM_HOME=home, CLAUDE_CONFIG_DIR=claude, MAVERLOOM_UI='frames', MAVERLOOM_SEED=str(seed),
               MAVERLOOM_COLUMNS=str(cols), MAVERLOOM_ROWS=str(rows))
    env.pop('MAVERLOOM_CALM', None)
    if calm: env['MAVERLOOM_CALM'] = '1'
    out = subprocess.run(['node', os.path.join(ROOT, 'bin', 'maverloom.mjs'), cmd], env=env, capture_output=True, check=True, cwd=ROOT).stdout.decode('utf8')
    cfg = json.load(open(os.path.join(home, 'config.json')))
    path = os.path.join(SANDBOX, 'dump.txt')
    open(path, 'w', encoding='utf8', newline='').write(scrub(out))
    return rf.parse_dump(path), cfg


def scrub(text):
    """Show the sandbox path as ~/.claude and refuse to go on if anything personal is left."""
    def fix(line):
        m = re.search(r'~/[^\s\x1b]*?/c/(skills/maverloom|agents)', line)
        if not m: return line
        new = '~/.claude/' + m.group(1)
        return line[:m.start()] + new + ' ' * (m.end() - m.start() - len(new)) + line[m.end():]
    text = '\n'.join(fix(l) for l in text.split('\n'))
    plain = re.sub(r'\x1b\[[0-9;?]*[A-Za-z]', '', text)
    for bad in (r'[A-Za-z]:[\\/]', r'Users', r'AppData', r'mlart', r'Temp'):
        if re.search(bad, plain): sys.exit('refusing: frames contain ' + bad)
    return text


def cloth_rows(lines, cols):
    """First and one-past-last row of the cloth in a finished frame: rows made mostly of half blocks."""
    rows = [i for i, l in enumerate(lines) if len(re.findall('[▀▄█]', l)) > cols * 0.5]
    return rows[0], rows[-1] + 1


def global_palette(imgs, colours):
    n = len(imgs); pick = [imgs[round(k * (n - 1) / 11)] for k in range(12)]
    w, h = pick[0].size
    sheet = Image.new('RGB', (w, h * len(pick)))
    for k, im in enumerate(pick): sheet.paste(im, (0, k * h))
    return sheet.quantize(colors=colours, method=Image.MEDIANCUT, dither=Image.NONE)


def save_gif(path, frames, delays, colours, hold_last):
    """frames: RGB images, delays in ms. Quantise to one shared palette, merge identical neighbours, hold the last frame."""
    pal = global_palette(frames, colours)
    q = [f.quantize(palette=pal, dither=Image.NONE) for f in frames]
    out, dl = [], []
    for im, d in zip(q, delays):
        if out and im.tobytes() == out[-1].tobytes(): dl[-1] += d
        else: out.append(im); dl.append(d)
    dl[-1] += hold_last
    out[0].save(path, save_all=True, append_images=out[1:], duration=dl, loop=0, optimize=True, disposal=1)
    print(os.path.relpath(path, ROOT), len(out), 'frames', os.path.getsize(path) // 1024, 'KB')


def resample(frames, fps, skip_blank=True, pad=None):
    """Pick the frame in force at each tick of 1/fps seconds. Returns lists of line-lists."""
    cum, t = [], 0
    for _, ms in frames: cum.append(t); t += ms
    ticks, i = [], 0
    for k in range(int(t * fps / 1000) + 1):
        tm = k * 1000 / fps
        while i + 1 < len(frames) and cum[i + 1] <= tm: i += 1
        ticks.append(frames[i][0])
    return ticks


def trim(img, cols):
    """Two character cells of margin on each side are not cloth. Frames are padded to the full width first, since render() drops empty trailing cells."""
    full = Image.new('RGB', (max(img.width, cols * rf.CW), img.height), (12, 12, 12)); full.paste(img, (0, 0))
    return full.crop((2 * rf.CW, 0, (cols - 2) * rf.CW, img.height))


def fit(img, size):
    if img.size == size: return img
    c = Image.new('RGB', size, (12, 12, 12)); c.paste(img, (0, 0)); return c


def find_seeds():
    found = {}
    for s in range(1, 200):
        _, cfg = run_ui('weave', s, 80, calm=True)
        name = {n.replace(' ', ''): n for n in NAMES}[cfg['lastCloth']['colourway'].replace(' ', '')]
        found.setdefault(name, s)
        if len(found) == 7: break
    if len(found) < 7: sys.exit('seeds not found for ' + str(set(NAMES) - set(found)))
    return found


def banner(seeds):
    cols, seed = 96, seeds['indigo and madder']
    frames, _ = run_ui('weave', seed, cols)
    a, b = cloth_rows(frames[-1][0], cols)
    crop = lambda ls: ls[a:b]
    first = next(i for i, (ls, _) in enumerate(frames) if any(re.search('[▀▄█]', l) for l in crop(ls)))
    ticks = resample(frames[first:], 15)
    imgs = [trim(rf.render(crop(ls)), cols) for ls in ticks]
    size = (max(i.width for i in imgs), max(i.height for i in imgs))
    imgs = [fit(i, size) for i in imgs]
    os.makedirs(MEDIA, exist_ok=True)
    imgs[-1].save(os.path.join(MEDIA, 'banner.png'), optimize=True)
    save_gif(os.path.join(MEDIA, 'banner.gif'), imgs, [67] * len(imgs), 96, 2500)
    print('banner seed', seed, 'rows', a, b)


def installer(seeds):
    cols, seed = 80, seeds['moss and saffron']
    frames, _ = run_ui('install', seed, cols, rows=36)
    last = frames[-1][0]
    ticks = resample(frames, 12)
    imgs = [rf.render(ls) for ls in ticks]
    size = (max(i.width for i in imgs), max(i.height for i in imgs))
    imgs = [fit(i, size) for i in imgs]
    os.makedirs(MEDIA, exist_ok=True)
    save_gif(os.path.join(MEDIA, 'installer.gif'), imgs, [83] * len(imgs), 64, 2500)
    print('installer seed', seed)


def colourways(seeds):
    cols, cw, gap, pad = 80, 608, 28, 40
    try: font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 26); small = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 22)
    except Exception: font = small = ImageFont.load_default()
    tiles = []
    for n in NAMES:
        frames, _ = run_ui('weave', seeds[n], cols, calm=False)
        a, b = cloth_rows(frames[-1][0], cols)
        tiles.append(trim(rf.render(frames[-1][0][a:b]), cols))
    th = tiles[0].height; cell_h = th + 52
    W = pad * 2 + 2 * cw + gap
    H = pad * 2 + 4 * cell_h + 3 * gap
    img = Image.new('RGB', (W, H), CARD); d = ImageDraw.Draw(img)
    for k in range(8):
        x = pad + (k % 2) * (cw + gap); y = pad + (k // 2) * (cell_h + gap)
        if k < 7:
            img.paste(tiles[k].resize((cw, th)) if tiles[k].width != cw else tiles[k], (x, y))
            d.text((x, y + th + 12), NAMES[k], font=font, fill=(236, 210, 162))
        else:
            d.text((x, y + 14), 'Seven colourways, a seeded border each.', font=font, fill=(236, 210, 162))
            d.text((x, y + 54), 'No two installs weave the same cloth.', font=small, fill=(190, 192, 214))
    os.makedirs(MEDIA, exist_ok=True)
    img.save(os.path.join(MEDIA, 'colourways.png'), optimize=True)
    print('colourways.png', img.size, os.path.getsize(os.path.join(MEDIA, 'colourways.png')) // 1024, 'KB', seeds)


if __name__ == '__main__':
    what = sys.argv[1:] or ['banner', 'installer', 'colourways']
    try:
        seeds = find_seeds()
        for w in what: {'banner': banner, 'installer': installer, 'colourways': colourways}[w](seeds)
    finally:
        shutil.rmtree(SANDBOX, ignore_errors=True)
