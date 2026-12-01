#!/usr/bin/env python3
"""Put screenshots side by side so two things can be compared by eye: a reference and a build, or one round and the next.

  python pair-shots.py --out compare.png ref1.png build1.png [ref2.png build2.png ...] [--height 540] [--labels "reference,build"]
  python pair-shots.py --out compare.png --dirs <dirA> <dirB> [--height 540] [--labels "round 1,round 2"]

Each image is letterboxed into an equal cell (never cropped or stretched), each pair is one row, the rows are stacked,
and the two columns are labelled. With --dirs, files that have the same name in both folders are paired (for example the
folders written by qa-browser.mjs --shots --label r1 and --label r2). Needs Pillow. Exit code 2 on a usage error.
"""
import os
import sys

USAGE = __doc__.strip().split('\n\n')[1]
EXT = ('.png', '.jpg', '.jpeg', '.webp')


def fail(msg):
    sys.stderr.write('pair-shots: ' + msg + '\n\nusage:\n' + USAGE + '\n')
    sys.exit(2)


def main(argv):
    out, height, labels, dirs, files = None, 540, ['reference', 'build'], None, []
    i = 0
    while i < len(argv):
        a = argv[i]
        if a in ('--out', '--height', '--labels'):
            if i + 1 >= len(argv):
                fail(a + ' needs a value')
            v = argv[i + 1]
            if a == '--out':
                out = v
            elif a == '--height':
                if not v.isdigit() or not 120 <= int(v) <= 2160:
                    fail('--height must be a whole number from 120 to 2160')
                height = int(v)
            else:
                labels = [s.strip() for s in v.split(',')]
                if len(labels) != 2 or not all(labels):
                    fail('--labels takes two names separated by a comma')
            i += 2
        elif a == '--dirs':
            if i + 2 >= len(argv):
                fail('--dirs needs two folders')
            dirs = (argv[i + 1], argv[i + 2])
            i += 3
        elif a.startswith('--'):
            fail('unknown flag ' + a)
        else:
            files.append(a)
            i += 1
    if not out:
        fail('--out is required')
    if dirs and files:
        fail('give either --dirs or a list of image pairs, not both')
    names = []
    if dirs:
        for d in dirs:
            if not os.path.isdir(d):
                fail('no such folder: ' + d)
        common = sorted(f for f in os.listdir(dirs[0]) if f.lower().endswith(EXT) and os.path.isfile(os.path.join(dirs[1], f)))
        if not common:
            fail('the two folders share no image file names')
        pairs = [(os.path.join(dirs[0], f), os.path.join(dirs[1], f)) for f in common]
        names = [os.path.splitext(f)[0] for f in common]
    else:
        if not files or len(files) % 2:
            fail('images must come in pairs (got %d)' % len(files))
        for f in files:
            if not os.path.isfile(f):
                fail('no such image: ' + f)
        pairs = [(files[k], files[k + 1]) for k in range(0, len(files), 2)]
        names = [os.path.splitext(os.path.basename(b))[0] for _, b in pairs]
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        fail('Pillow is not installed: pip install pillow')

    opened = []
    for a, b in pairs:
        try:
            opened.append((Image.open(a).convert('RGB'), Image.open(b).convert('RGB')))
        except Exception as e:  # noqa: BLE001
            fail('cannot open %s or %s: %s' % (a, b, e))
    # the cell takes the widest aspect ratio present, so nothing is cropped
    ratio = max(im.width / im.height for pair in opened for im in pair)
    ratio = min(max(ratio, 0.4), 2.4)
    cw, ch, gap, head, side = int(round(height * ratio)), height, 12, 34, 0
    try:
        font = ImageFont.truetype('arial.ttf', 16)
    except Exception:  # noqa: BLE001
        try:
            font = ImageFont.truetype('DejaVuSans.ttf', 16)
        except Exception:  # noqa: BLE001
            font = ImageFont.load_default()
    rowh = ch + 22
    W, H = side + cw * 2 + gap * 3, head + len(opened) * (rowh + gap) + gap
    sheet = Image.new('RGB', (W, H), (24, 24, 24))
    draw = ImageDraw.Draw(sheet)
    for c, text in enumerate(labels):
        draw.text((gap + c * (cw + gap) + 4, 8), text, fill=(240, 240, 240), font=font)
    for r, pair in enumerate(opened):
        y = head + r * (rowh + gap)
        draw.text((gap + 4, y), names[r], fill=(150, 150, 150), font=font)
        for c, im in enumerate(pair):
            s = min(cw / im.width, ch / im.height)
            nw, nh = max(1, int(im.width * s)), max(1, int(im.height * s))
            cell = Image.new('RGB', (cw, ch), (48, 48, 48))
            cell.paste(im.resize((nw, nh), Image.LANCZOS), ((cw - nw) // 2, (ch - nh) // 2))
            sheet.paste(cell, (gap + c * (cw + gap), y + 22))
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    sheet.save(out)
    print('wrote %s: %d rows of %dx%d cells, %s left, %s right' % (out, len(opened), cw, ch, labels[0], labels[1]))


if __name__ == '__main__':
    main(sys.argv[1:])
