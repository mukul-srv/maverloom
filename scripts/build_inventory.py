"""Taste training T1: inventory a folder of references and build labelled contact sheets.
usage: python scripts/build_inventory.py <references folder> <profile>/inspiration
The references folder holds images (png, jpg, jpeg, webp, gif) and videos (mp4, mov, webm), either flat or in one level of
category sub-folders (for example typography/, colour/, interactions/). Each file gets an ID: a three-letter category prefix and a
number (TYP-01). Writes INVENTORY.csv (id, category, file, path, type, md5, width, height, duration, duplicate_of) and
sheets/<category>_<n>.jpg with every reference and its ID. Videos appear as three frames.
Needs: pip install pillow; ffmpeg and ffprobe on PATH for videos (videos are skipped with a note if they are missing)."""
import csv, hashlib, math, os, re, shutil, subprocess, sys, tempfile
from PIL import Image, ImageDraw

if len(sys.argv) < 3:
    sys.exit(__doc__)
ROOT, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
SHEETS = os.path.join(OUT, 'sheets')
os.makedirs(SHEETS, exist_ok=True)
IMG, VID = {'png', 'jpg', 'jpeg', 'webp', 'gif'}, {'mp4', 'mov', 'webm', 'm4v'}
HAVE_FF = bool(shutil.which('ffmpeg') and shutil.which('ffprobe'))
tmp = tempfile.mkdtemp()

cats = {}
for entry in sorted(os.listdir(ROOT)):
    p = os.path.join(ROOT, entry)
    if os.path.isdir(p):
        cats[entry] = [os.path.join(p, f) for f in sorted(os.listdir(p)) if os.path.isfile(os.path.join(p, f))]
    elif os.path.isfile(p):
        cats.setdefault('references', []).append(p)

used = set()


def prefix(cat):
    base = re.sub(r'[^A-Za-z]', '', cat).upper() or 'REF'
    cands = [base[:3]] + [base[0] + base[i] + base[j] for i in range(1, len(base)) for j in range(i + 1, len(base))] + [f'R{n:02d}' for n in range(100)]
    for c in cands:
        c = c.ljust(3, 'X')
        if c not in used:
            used.add(c)
            return c


rows, tiles, skipped = [], {}, 0
for cat, files in cats.items():
    pfx, i = prefix(cat), 0
    for p in files:
        ext = p.rsplit('.', 1)[-1].lower()
        kind = 'image' if ext in IMG else 'video' if ext in VID else None
        if not kind or (kind == 'video' and not HAVE_FF):
            skipped += 1
            continue
        i += 1
        pid = f'{pfx}-{i:02d}'
        h = hashlib.md5(open(p, 'rb').read()).hexdigest()
        dur, w_, h_ = 0.0, '', ''
        try:
            if kind == 'video':
                dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip() or 0)
                frames = []
                for k, t in enumerate((0.1, dur * 0.5, max(dur - 0.3, 0))):
                    fp = os.path.join(tmp, f'{pid}_{k}.jpg')
                    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.2f}', '-i', p, '-frames:v', '1', '-vf', 'scale=-2:260', fp])
                    if os.path.exists(fp):
                        frames.append(Image.open(fp).convert('RGB'))
                im = Image.new('RGB', (sum(f.width for f in frames) + 4 * max(len(frames) - 1, 0) or 10, 260), 'white')
                x = 0
                for f in frames:
                    im.paste(f, (x, 0))
                    x += f.width + 4
            else:
                im = Image.open(p).convert('RGB')
                w_, h_ = im.width, im.height
        except Exception as ex:
            print('unreadable, skipped:', p, ex)
            i -= 1
            skipped += 1
            continue
        rows.append(dict(id=pid, category=cat, file=os.path.basename(p), path=p, type=kind, md5=h, width=w_, height=h_, duration=round(dur, 1)))
        im.thumbnail((620 if kind == 'video' else 300, 300))
        tiles.setdefault(cat, []).append((pid, kind, im))
if not rows:
    sys.exit('no usable references found in ' + ROOT)
first = {}
with open(os.path.join(OUT, 'INVENTORY.csv'), 'w', newline='', encoding='utf-8') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()) + ['duplicate_of'])
    w.writeheader()
    for r in rows:
        r['duplicate_of'] = first[r['md5']] if r['md5'] in first else ''
        first.setdefault(r['md5'], r['id'])
        w.writerow(r)
for cat, ts in tiles.items():
    video_heavy = sum(k == 'video' for _, k, _ in ts) > len(ts) / 2
    per, cols = (8, 3) if video_heavy else (12, 4)
    for si in range(0, len(ts), per):
        chunk = ts[si:si + per]
        cw, ch = max(t[2].width for t in chunk) + 10, 330
        sheet = Image.new('RGB', (cols * cw, math.ceil(len(chunk) / cols) * ch), 'white')
        dr = ImageDraw.Draw(sheet)
        for n, (pid, _, im) in enumerate(chunk):
            x, y = (n % cols) * cw, (n // cols) * ch
            sheet.paste(im, (x + 5, y + 22))
            dr.text((x + 5, y + 4), pid, fill='red')
        sheet.save(os.path.join(SHEETS, f"{re.sub(r'[^A-Za-z0-9]+', '_', cat)}_{si // per + 1}.jpg"), quality=82)
dups = sum(1 for r in rows if r['duplicate_of'])
print(f"{len(rows)} references in {len(tiles)} categories, {dups} duplicates, {skipped} skipped{'' if HAVE_FF else ' (ffmpeg not found: videos skipped)'} -> {OUT}")
