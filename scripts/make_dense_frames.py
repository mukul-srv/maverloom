"""Taste training T2/T4: dense motion grids for video references. 16 evenly spaced frames per video, tiled 4 x 4,
so motion can be read as a sequence. Frames cannot show easing or timing: say so in the motion pass.
usage: python scripts/make_dense_frames.py <profile>/inspiration [ID ...]      (no IDs = every video in INVENTORY.csv)
Writes <profile>/inspiration/frames/dense/<ID>.jpg. Needs: pillow; ffmpeg and ffprobe on PATH."""
import csv, os, shutil, subprocess, sys, tempfile
from PIL import Image

if len(sys.argv) < 2:
    sys.exit(__doc__)
if not (shutil.which('ffmpeg') and shutil.which('ffprobe')):
    sys.exit('ffmpeg and ffprobe are required')
BASE = os.path.abspath(sys.argv[1])
OUT = os.path.join(BASE, 'frames', 'dense')
os.makedirs(OUT, exist_ok=True)
want = set(sys.argv[2:])
tmp = tempfile.mkdtemp()
N, COLS, TW = 16, 4, 480
done = 0
for r in csv.DictReader(open(os.path.join(BASE, 'INVENTORY.csv'), encoding='utf-8')):
    if r['type'] != 'video' or (want and r['id'] not in want):
        continue
    src = r['path']
    try:
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip())
    except ValueError:
        dur = float(r['duration'] or 0)
    frames = []
    for k in range(N):
        fp = os.path.join(tmp, f"{r['id']}_{k}.jpg")
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{max(0.03, dur * (k + .5) / N):.2f}', '-i', src, '-frames:v', '1', '-vf', f'scale={TW}:-2', fp])
        if os.path.exists(fp):
            frames.append(Image.open(fp).convert('RGB'))
    if not frames:
        print('no frames', r['id'])
        continue
    h = frames[0].height
    rows = (len(frames) + COLS - 1) // COLS
    sheet = Image.new('RGB', (TW * COLS + 4 * (COLS - 1), h * rows + 4 * (rows - 1)), 'white')
    for i, f in enumerate(frames):
        sheet.paste(f, ((i % COLS) * (TW + 4), (i // COLS) * (h + 4)))
    sheet.save(os.path.join(OUT, r['id'] + '.jpg'), quality=82)
    done += 1
    print(r['id'], f'{dur:.1f}s', sheet.size)
print(done, 'grids ->', OUT)
