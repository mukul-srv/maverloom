#!/usr/bin/env python3
"""Development only: draw the README charts as hand-written SVG into media/.

  python scripts/dev/make-charts.py               # writes media/{pipeline,ambition,brand,tiers,lean,craft,sync}.svg
  python scripts/dev/make-charts.py --png out/    # also renders each to PNG with Chrome headless, for looking at them
  python scripts/dev/make-charts.py --check       # only recompute the craft counts and say whether docs/data/readme-charts.json agrees

Every number and label comes from docs/data/readme-charts.json, whose blocks each name the file they were taken from (source). The one block
that is computed, the document count per craft group, is recomputed here from craft/recipes/_index.json against the files in craft/ (the same
sequential matching scripts/build-craft.mjs uses for craft/INDEX.md) and written back to the JSON, so the file always shows what was drawn.
Standard library plus Pillow (only to measure text so that nothing overflows). No external fonts, scripts or images in the SVG.

Look: the cloth of the installer. A deep indigo ground, madder red for the body, bone for the highlight, one accent (the cloth's own
teal thread) used only for the thing to look at, thin woven-thread rules. No gradients, no shadows, no 3D.
"""
import json, os, re, subprocess, sys
from PIL import ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DATA = os.path.join(ROOT, 'docs', 'data', 'readme-charts.json')
OUT = os.path.join(ROOT, 'media')

GROUND, RAISED, RULE = '#1c2038', '#272c50', '#454d82'
INK, MUTE = '#f1e3c4', '#b9bdda'
MAD, MAD2, MAD3 = '#b8504a', '#dc7a58', '#f0b98a'      # one hue ramp, dark to light (checked with the dataviz validator, --ordinal)
ACC = '#30d6b2'                                          # the cloth's own accent thread: only for what to notice
FONT = "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"
W = 1200
M = 56


# ---- text measuring (Pillow) so wrapping and fitting are computed, not guessed ---------------------------------------------------------------
def _font(bold, size):
    names = (['C:/Windows/Fonts/segoeuib.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold
             else ['C:/Windows/Fonts/segoeui.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'])
    for n in names:
        if os.path.exists(n): return ImageFont.truetype(n, size)
    return ImageFont.load_default()
_cache = {}
def tw(s, size, bold=False):
    k = (bold, size)
    if k not in _cache: _cache[k] = _font(bold, size)
    return _cache[k].getlength(s) * 1.06           # a little room for the other system fonts

def wrap(s, size, maxw, bold=False):
    lines, cur = [], ''
    for word in s.split(' '):
        t = (cur + ' ' + word).strip()
        if tw(t, size, bold) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = word
    if cur: lines.append(cur)
    return lines


# ---- a tiny SVG writer ----------------------------------------------------------------------------------------------------------------------
def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

class Svg:
    def __init__(self, title, desc):
        self.title, self.desc, self.b = title, desc, []
    def add(self, s): self.b.append(s)
    def rect(self, x, y, w, h, fill, r=0, stroke=None, sw=1):
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '') + '/>')
    def text(self, x, y, s, size=20, fill=INK, bold=False, anchor='start'):
        self.add(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}"' + (' font-weight="700"' if bold else '') + (f' text-anchor="{anchor}"' if anchor != 'start' else '') + f'>{esc(s)}</text>')
    def lines(self, x, y, ls, size, fill=MUTE, bold=False, anchor='start', lh=None):
        lh = lh or round(size * 1.28)
        for i, l in enumerate(ls): self.text(x, y + i * lh, l, size, fill, bold, anchor)
        return y + len(ls) * lh
    def line(self, x1, y1, x2, y2, stroke=RULE, sw=2, dash=None):
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{sw}"' + (f' stroke-dasharray="{dash}"' if dash else '') + ' stroke-linecap="round"/>')
    def circle(self, x, y, r, fill='none', stroke=None, sw=2):
        self.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="{sw}"' if stroke else '') + '/>')
    def path(self, d, fill='none', stroke=None, sw=2):
        self.add(f'<path d="{d}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round"' if stroke else '') + '/>')
    def arrow(self, x1, y1, x2, y2, stroke=MAD3, sw=3, dash=None, head=11):
        """A thread with an arrowhead at (x2, y2). Straight lines only (horizontal or vertical)."""
        dx, dy = (x2 > x1) - (x2 < x1), (y2 > y1) - (y2 < y1)
        self.line(x1, y1, x2 - dx * head * 0.6, y2 - dy * head * 0.6, stroke, sw, dash)
        px, py = -dy, dx
        self.path(f'M{x2:.1f},{y2:.1f} L{x2 - dx * head + px * head * .55:.1f},{y2 - dy * head + py * head * .55:.1f} L{x2 - dx * head - px * head * .55:.1f},{y2 - dy * head - py * head * .55:.1f}Z', fill=stroke)
    def bar_r(self, x, y, w, h, fill, r=4):
        """Horizontal bar, square at the baseline (left), rounded at the data end (right)."""
        r = min(r, w / 2)
        self.path(f'M{x:.1f},{y:.1f} H{x + w - r:.1f} Q{x + w:.1f},{y:.1f} {x + w:.1f},{y + r:.1f} V{y + h - r:.1f} Q{x + w:.1f},{y + h:.1f} {x + w - r:.1f},{y + h:.1f} H{x:.1f}Z', fill=fill)
    def gate_h(self, cx, cy, h=62):   # the owner's stop: an accent bar across the thread
        self.rect(cx - 5, cy - h / 2, 10, h, ACC, 3)
    def gate_v(self, cx, cy, w=62):
        self.rect(cx - w / 2, cy - 5, w, 10, ACC, 3)
    def head(self, subtitle, width=W - 2 * M):
        self.text(M, 84, self.title_short, 40, INK, True)
        y = self.lines(M, 124, wrap(subtitle, 23, width), 23, MUTE)
        self.rule(y - 8)
        return y + 30
    def rule(self, y):                 # a thin woven-thread rule: a dashed madder thread over a dashed bone thread, offset like a twill
        self.line(M, y, W - M, y, MAD, 2, '10 8')
        self.line(M + 9, y + 6, W - M, y + 6, MAD3, 2, '10 8')
    def foot(self, y, source):
        self.text(M, y, 'source: ' + source, 18, '#8f95bd')
        self.text(W - M, y, 'maverloom', 18, '#8f95bd', anchor='end')
    def render(self, h):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" role="img" aria-labelledby="t d">\n'
                f'<title id="t">{esc(self.title)}</title>\n<desc id="d">{esc(self.desc)}</desc>\n'
                f'<rect x="1" y="1" width="{W - 2}" height="{h - 2}" rx="28" fill="{GROUND}" stroke="{RULE}" stroke-width="2"/>\n'
                f'<g font-family="{FONT}">\n' + '\n'.join(self.b) + '\n</g>\n</svg>\n')

def new(title, short, desc):
    s = Svg(title, desc); s.title_short = short; return s


# ---- a. pipeline ----------------------------------------------------------------------------------------------------------------------------
def pipeline(d):
    steps, waits = d['steps'], d['waits']
    s = new('The nine steps of the Maverloom pipeline',
            'Nine steps, and two places it waits for you',
            'The pipeline as a thread of nine blocks: ' + '; '.join(f"{x['n']} {x['name']} makes {x['makes']}" for x in steps) +
            '. It stops and waits for the owner twice: ' + ' and '.join(w['text'] + f" (after step {w['after']})" for w in waits) +
            f". From step {d['loop']['from']} a feedback loop returns to step {d['loop']['to']} ({d['loop']['text']}), and on to step {d['loop']['then']} once the owner approves.")
    y0 = s.head('Left to right along the top, then back along the second row. Each step reads its own document and leaves files behind.')
    bw, gap, x0, pad = 160, 48, 56, 14
    X = lambda col: x0 + col * (bw + gap)
    # block height from the longest text
    def content(st):
        return wrap(st['name'], 22, bw - 2 * pad, True), wrap(st['makes'], 19, bw - 2 * pad)
    bh = 16 + 44 + 8 + max(len(content(t)[0]) for t in steps) * 28 + 20 + max(len(content(t)[1]) for t in steps) * 25 + 18
    row1, row2 = y0 + 60, y0 + 60 + bh + 150
    pos = {}
    for i, st in enumerate(steps):
        col, y = (i, row1) if i < 5 else (4 - (i - 5), row2)
        pos[st['n']] = (X(col), y)
    for st in steps:
        x, y = pos[st['n']]
        s.rect(x, y, bw, bh, RAISED, 10)
        s.rect(x, y, bw, 7, MAD, 3)
        s.text(x + pad, y + 56, str(st['n']), 40, INK, True)
        nm, mk = content(st)
        yy = s.lines(x + pad, y + 92, nm, 22, INK, True, lh=28)
        s.line(x + pad, yy - 12, x + bw - pad, yy - 12, RULE, 2)
        s.lines(x + pad, yy + 14, mk, 19, MUTE, lh=25)
    ty = lambda y: y + 52
    # threads
    for n in (1, 2, 3, 4):
        s.arrow(pos[n][0] + bw + 4, ty(row1), pos[n + 1][0] - 4, ty(row1))
    for n in (6, 7, 8):
        s.arrow(pos[n][0] - 4, ty(row2), pos[n + 1][0] + bw + 4, ty(row2))
    # gate after step 1, label above
    gx = pos[1][0] + bw + gap / 2
    s.gate_h(gx, ty(row1), 64)
    s.line(gx, row1 - 38, gx, row1 + 18, ACC, 2)
    s.text(M, row1 - 48, waits[0]['text'], 21, ACC, True)
    # down from 5 to 6 (with the gate), loop back up
    cx = pos[5][0] + bw / 2
    dx, ux = cx + 34, cx - 34
    ya, yb = row1 + bh, row2
    s.arrow(dx, ya + 3, dx, yb - 3, MAD3, 3)
    s.gate_v(dx, (ya + yb) / 2, 44)
    s.arrow(ux, yb - 3, ux, ya + 3, MAD3, 3, '7 6')
    # labels: the gate's to the right of the down thread, the loop's to the left of the up thread
    wl = ['waits for', 'your choice']
    s.lines(dx + 32, (ya + yb) / 2 - 2, wl, 20, ACC, True, lh=25)
    lt = d['loop']
    ll = wrap(f"feedback: {lt['text']}, then on to {lt['then']}", 21, 250)
    s.lines(ux - 22, (ya + yb) / 2 - 20, ll, 21, INK, False, 'end', lh=26)
    # key, in the free cell of the second row
    kx, ky = X(0), row2 + 18
    s.gate_h(kx + 8, ky + 6, 28); s.text(kx + 28, ky + 13, 'waits for you', 20, INK)
    s.arrow(kx, ky + 62, kx + 40, ky + 62, MAD3, 3); s.text(kx + 52, ky + 69, 'next step', 20, INK)
    s.arrow(kx, ky + 112, kx + 40, ky + 112, MAD3, 3, '7 6'); s.text(kx + 52, ky + 119, 'feedback loop', 20, INK)
    h = row2 + bh + 64
    s.foot(h - 24, 'SKILL.md, The pipeline')
    return s.render(h)


# ---- b. ambition ----------------------------------------------------------------------------------------------------------------------------
def ambition(d):
    L = d['levels']
    s = new('Research before any design, by Ambition level',
            'Research grows with Ambition',
            'Grouped bars of the minimum research before any design, for the lean round and Ambition 1, 2 and 3: ' +
            '; '.join(f"{l['name']}: {l['listed']} sites listed, {l['opened']} opened (of which {l['award']} award winners), {l['studied']} studied" for l in L) + '. Each level also states its aim.')
    y = s.head('Sites listed, opened in a real browser and studied in depth before any design starts. The award winners are part of those opened.')
    bx, scale, bh, step = 232, 11.6, 24, 34
    cols = [('listed', MAD, 'listed'), ('opened', MAD2, 'opened'), ('studied', MAD3, 'studied')]
    for lv in L:
        y += 26
        s.text(M, y, lv['name'], 28, INK, True)
        s.text(M + tw(lv['name'], 28, True) + 18, y, lv['aim'], 21, MUTE)
        y += 22
        for key, col, lab in cols:
            v = lv[key]
            s.text(bx - 14, y + 19, lab, 21, MUTE, anchor='end')
            s.bar_r(bx, y, v * scale, bh, col)
            if key == 'opened':
                s.rect(bx, y, lv['award'] * scale, bh, ACC)               # square at the baseline, inside the bar
                tx = bx + v * scale + 12
                s.text(tx, y + 19, str(v), 21, INK, True)
                tx += tw(str(v), 21, True) + 22
                s.rect(tx, y + 5, 14, 14, ACC, 2)
                s.text(tx + 22, y + 19, f"{lv['award']} award winners", 21, MUTE)
            else:
                s.text(bx + v * scale + 12, y + 19, str(v), 21, INK, True)
            y += step
        y += 22
    s.rule(y - 8)
    s.foot(y + 28, 'pipeline/RESEARCH.md R3; pipeline/INTAKE.md; pipeline/MOCKUP-GATE.md')
    return s.render(y + 52)


# ---- c. brand -------------------------------------------------------------------------------------------------------------------------------
def brand(d):
    lv, parts = d['levels'], d['parts']
    s = new('What each Brand level takes from a trained profile',
            'Brand: how much of you goes in',
            'A matrix of six parts of a trained profile against the four Brand levels. ' + ' '.join(
                f"{p['name']}: " + ', '.join(f"{lv[i]['id']} {['no', 'yes', 'in part'][c[0]]}" + (f" ({c[1]})" if c[1] else '') for i, c in enumerate(p['cells'])) + '.' for p in parts))
    y = s.head('Set per project with --brand. Each level reads more of the profile; the look of it joins at medium.')
    lx, cw = M, 197
    cx = lambda i: M + 316 + cw * i + cw / 2
    for i, l in enumerate(lv):
        s.text(cx(i), y + 30, l['id'], 28, INK, True, 'middle')
        s.text(cx(i), y + 58, l['tag'], 20, MUTE, anchor='middle')
    y += 84
    rh = 98
    top = y
    for k, p in enumerate(parts):
        s.line(M, y, W - M, y, RULE, 1)
        s.text(M, y + 40, p['name'], 24, INK, True)
        for i, (m, q) in enumerate(p['cells']):
            mx, my = cx(i), y + 34
            if m == 1: s.circle(mx, my, 16, INK)
            elif m == 0: s.circle(mx, my, 16, 'none', '#7d84b3', 2.5)
            else:
                s.circle(mx, my, 16, 'none', INK, 2.5)
                s.path(f'M{mx:.1f},{my - 16} A16,16 0 0 0 {mx:.1f},{my + 16}Z', INK)
            if q: s.lines(mx, y + 74, wrap(q, 19, cw - 12), 19, MUTE, anchor='middle', lh=22)
        y += rh
    s.line(M, y, W - M, y, RULE, 1)
    gx = M + 316 + cw * 2
    s.line(gx, top - 6, gx, y + 6, ACC, 3, '8 6')
    s.text(gx - 16, y + 40, 'how you think', 22, MUTE, anchor='end')
    s.text(gx + 16, y + 40, 'your look joins here', 22, ACC, True)
    y += 64
    s.foot(y + 12, 'pipeline/BRAND-DIAL.md')
    return s.render(y + 36)


# ---- d. tiers -------------------------------------------------------------------------------------------------------------------------------
def tiers(d):
    T = d['tiers']
    n = sum(len(t['workers']) for t in T)
    col = {'think': ACC, 'build': MAD, 'small': MAD3}
    s = new('Three model tiers and the eleven workers',
            'The largest model only thinks',
            f'Eleven workers in three tiers. ' + ' '.join(f"{t['id']} ({t['model']}): {', '.join(t['workers'])}. Does {t['does']}. Never {t['never']}." for t in T))
    y = s.head('Eleven workers. One is on the largest model, and it never writes page code.')
    # strip: one cell per worker
    sw_ = W - 2 * M; cell = (sw_ - (n - 1) * 5) / n
    x = M
    for t in T:
        w = cell * len(t['workers']) + 5 * (len(t['workers']) - 1)
        s.text(x, y + 22, f"{t['model']} {len(t['workers'])}", 22, INK, True)
        for k in range(len(t['workers'])):
            s.rect(x + k * (cell + 5), y + 36, cell, 20, col[t['id']], 3)
        x += w + 5 + 5
    y += 96
    cw = (sw_ - 2 * 28) / 3
    ctop = y
    longest = max(len(t['workers']) for t in T)
    for i, t in enumerate(T):
        x = M + i * (cw + 28)
        s.rect(x, y, cw, 8, col[t['id']], 3)
        s.text(x, y + 46, t['id'], 30, INK, True)
        s.text(x + tw(t['id'], 30, True) + 14, y + 46, t['model'], 22, MUTE)
        s.text(x, y + 82, 'does', 21, INK, True)
        s.lines(x + 66, y + 82, wrap(t['does'], 21, cw - 66), 21, MUTE, lh=27)
        for k, wk in enumerate(t['workers']):
            yb = y + 166 + k * 36
            s.circle(x + 8, yb - 7, 6, col[t['id']])
            s.text(x + 26, yb, wk, 21, INK)
    y = ctop + 166 + longest * 36 + 24
    for i, t in enumerate(T):
        x = M + i * (cw + 28)
        s.line(x, y - 14, x + cw, y - 14, RULE, 1)
        s.text(x, y + 14, 'never', 21, INK, True)
        s.lines(x + 66, y + 14, wrap(t['never'], 21, cw - 66), 21, MUTE, lh=27)
    y += 110
    s.rule(y - 20)
    s.foot(y + 14, 'SKILL.md, Models and Workers; agents/*.md')
    return s.render(y + 38)


# ---- e. lean --------------------------------------------------------------------------------------------------------------------------------
def page_icon(s, x, y, full):
    """A small page: full = a whole mockup (header, hero, sections), first screen = the first viewport only."""
    w = 78; h = 108 if full else 56
    s.rect(x, y, w, h, RAISED, 6, '#7d84b3', 2)
    s.rect(x + 8, y + 8, w - 16, 7, MAD3, 2)
    s.rect(x + 8, y + 22, w - 16, 20, MAD, 3)
    if full:
        for k in range(3): s.rect(x + 8, y + 50 + k * 17, w - 16, 10, '#454d82', 2)
    return w, h

def check_mark(s, cx, cy):       # machine checks: a tick in a ring
    s.circle(cx, cy, 13, 'none', MUTE, 2)
    s.path(f'M{cx - 6},{cy} L{cx - 1.5},{cy + 5} L{cx + 7},{cy - 5}', stroke=MUTE, sw=2.5)

def eye_mark(s, cx, cy):         # a blind critic reads it: an eye, in the accent
    s.path(f'M{cx - 14},{cy} Q{cx},{cy - 13} {cx + 14},{cy} Q{cx},{cy + 13} {cx - 14},{cy}Z', stroke=ACC, sw=2.5)
    s.circle(cx, cy, 4, ACC)

def lean(d):
    f, l = d['full'], d['lean']
    s = new('A full round and a lean round, side by side',
            'What is built before you choose',
            f"Full round: {f['built']}, each with {f['checked']}; then you choose; after that {f['after']}. "
            f"Lean round: {l['built']}, each with {l['checked']} and no critic yet; then you choose; after that {l['after']}. No costs were measured, so none are drawn.")
    y = s.head('Five directions are always shown and you always choose. Lean builds less of them first and the critic reads only what you pick.')
    ax0, ax1, bx = 250, 752, 790
    s.text(ax0, y + 18, 'before you choose', 22, MUTE, True)
    s.text(bx + 22, y + 18, 'after you choose', 22, MUTE, True)
    y += 40
    rows = [('Full round', True, f), ('Lean round', False, l)]
    for name, full, spec in rows:
        ph = 274 if full else 226
        s.rect(M, y, W - 2 * M, ph, RAISED, 14)
        s.text(M + 24, y + 52, name, 30, INK, True)
        iy = y + 36
        for k in range(5):
            ix = ax0 + k * 100
            w, h = page_icon(s, ix, iy, full)
            my = iy + h + 28
            check_mark(s, ix + 22, my)
            if full: eye_mark(s, ix + 58, my)
        cap = ('five full mockups. Each gets browser checks, copy lint, then a blind critic.' if full else 'five first screens. Each gets browser checks and copy lint, no critic yet.')
        s.lines(ax0, y + (222 if full else 172), wrap(cap, 20, ax1 - ax0 - 20), 20, MUTE, lh=25)
        # the owner's choice
        s.line(ax1 + 18, y + 20, ax1 + 18, y + ph - 20, INK, 3, '3 8')
        # after
        if full:
            s.lines(bx + 22, y + 84, wrap(spec['after'], 26, 320, True), 26, INK, True, lh=34)
        else:
            page_icon(s, bx + 22, y + 36, True); eye_mark(s, bx + 22 + 39, y + 36 + 108 + 28)
            s.lines(bx + 124, y + 66, wrap('the one you pick, built out in full', 23, 216, True), 23, INK, True, lh=30)
            s.lines(bx + 124, y + 168, wrap('then read by a critic', 20, 216), 20, MUTE)
        y += ph + 22
    # key
    kx = M + 4
    check_mark(s, kx + 14, y + 10); s.text(kx + 38, y + 17, 'machine checks', 21, INK)
    eye_mark(s, kx + 260, y + 10); s.text(kx + 286, y + 17, 'a blind critic reads it', 21, INK)
    y += 54
    s.foot(y, 'pipeline/MOCKUP-GATE.md, Round size. No cost numbers: none were measured')
    return s.render(y + 24)


# ---- f. craft -------------------------------------------------------------------------------------------------------------------------------
def craft_counts():
    cfg = json.load(open(os.path.join(ROOT, 'craft', 'recipes', '_index.json'), encoding='utf8'))
    base = os.path.join(ROOT, 'craft')
    docs = []
    for dp, dn, fn in os.walk(base):
        for f in fn:
            p = os.path.relpath(os.path.join(dp, f), base).replace('\\', '/')
            if p.endswith('.md') and not p.startswith('recipes/') and not p.startswith('_') and p not in ('INDEX.md', 'NOTICE.md'): docs.append(p)
    docs.sort(); left = set(docs); out = []
    for g in cfg['groups']:
        got = [x for x in docs if x in left and any(re.search(m, x) for m in g['match'])]
        left -= set(got); out.append({'title': g['title'], 'count': len(got)})
    if left: out.append({'title': 'Other', 'count': len(left)})
    return out, len(docs)

def craft(d, sources):
    groups, total = d['groups'], d['total']
    short = d['short']
    rows = sorted(({'name': short.get(g['title'], g['title']), 'n': g['count']} for g in groups if g['count']), key=lambda r: (-r['n'], r['name']))
    s = new('What is inside craft/',
            f'{total} craft documents',
            f'{total} documents in craft/ by group: ' + ', '.join(f"{r['name']} {r['n']}" for r in rows) +
            f'. They are built from {len(sources)} upstream skill repositories: ' + ', '.join(x['id'] for x in sources) + '.')
    y = s.head(f'{total} documents, opened one section at a time, grouped as craft/INDEX.md groups them. Each is built from upstream text by a recipe.')
    lx, bx, scale, bh = 300, 316, 12.2, 26
    mx = max(r['n'] for r in rows)
    y += 8
    for r in rows:
        s.text(bx - 16, y + 20, r['name'], 21, INK, anchor='end')
        s.bar_r(bx, y, r['n'] * scale, bh, MAD)
        s.text(bx + r['n'] * scale + 12, y + 20, str(r['n']), 21, INK, True)
        y += 36
    y += 14
    s.rule(y)
    y += 52
    s.text(M, y, f'built from {len(sources)} upstream skills', 26, INK, True)
    y += 24
    per = 4; cw = (W - 2 * M - (per - 1) * 12) / per
    for i, so in enumerate(sources):
        x = M + (i % per) * (cw + 12); yy = y + (i // per) * 80
        s.rect(x, yy, cw, 68, RAISED, 8); s.rect(x, yy, 6, 68, MAD2, 3)
        s.text(x + 18, yy + 29, so['id'], 20, INK, True)
        s.text(x + 18, yy + 54, so['license'], 19, MUTE)
    y += 80 * ((len(sources) + per - 1) // per) + 14
    s.foot(y + 10, 'craft/recipes/_index.json and craft/; library/sources.json')
    return s.render(y + 36)


# ---- g. sync --------------------------------------------------------------------------------------------------------------------------------
def sync(d, n_sources):
    st, oc = d['steps'], d['outcomes']
    s = new('The daily upstream sync',
            'The upstream sync, every day',
            f"Every day at 03:17 UTC a scheduled job: " + '; '.join(f"{x['name']} ({x['what']})" for x in st) + '. Then one of three outcomes: ' +
            '; '.join(f"{o['name']}: {o['what']}" + (f" ({o['why']})" if o.get('why') else '') for o in oc) + '.')
    y = s.head(f"{d['schedule'][0].upper() + d['schedule'][1:]}, a scheduled job checks the upstream skills that craft/ is built from. It never merges what a person should read first.")
    bw, gap, pad = 245, 36, 18
    y += 20
    bh = 176
    for i, x_ in enumerate(st):
        x = M + i * (bw + gap)
        s.rect(x, y, bw, bh, RAISED, 10); s.rect(x, y, bw, 7, MAD, 3)
        s.text(x + pad, y + 52, str(i + 1), 32, INK, True)
        s.text(x + pad + 32, y + 52, x_['name'], 22, INK, True)
        what = x_['what'].replace('12 sources', f'{n_sources} sources')
        s.lines(x + pad, y + 92, wrap(what, 20, bw - 2 * pad), 20, MUTE, lh=25)
        if i < len(st) - 1: s.arrow(x + bw + 4, y + 40, x + bw + gap - 4, y + 40)
    # fork
    ex = M + 3 * (bw + gap) + bw / 2
    by = y + bh
    ow = (W - 2 * M - 2 * 28) / 3
    oy = by + 150
    cxs = [M + i * (ow + 28) + ow / 2 for i in range(3)]
    mid = by + 56
    s.line(ex, by + 4, ex, mid, MAD3, 3)
    s.line(cxs[0], mid, cxs[2], mid, MAD3, 3)
    labels = ['nothing moved', 'no flags', '']
    for i, cx in enumerate(cxs):
        s.arrow(cx, mid, cx, oy - 3, ACC if oc[i]['id'] == 'review' else MAD3, 3)
    for i, (o, cx) in enumerate(zip(oc, cxs)):
        x = cx - ow / 2
        rev = o['id'] == 'review'
        lw = tw(labels[i], 20)
        if rev: s.lines(cx + 14, mid + 36, ['flagged, or', 'runtime changed'], 20, ACC, True, lh=24)
        else: s.text(cx + 16, mid + 38, labels[i], 20, MUTE)
        oh = 250 if rev else 150
        s.rect(x, oy, ow, oh, RAISED, 10, ACC if rev else None, 3)
        s.rect(x, oy, ow, 7, ACC if rev else (MAD3 if o['id'] == 'clean' else RULE), 3)
        s.text(x + pad, oy + 54, o['name'], 28, INK, True)
        yy = s.lines(x + pad, oy + 92, wrap(o['what'], 21, ow - 2 * pad), 21, INK, lh=27)
        if rev: s.lines(x + pad, yy + 8, wrap(o['why'], 20, ow - 2 * pad), 20, MUTE, lh=25)
    y = oy + 250 + 40
    s.foot(y, 'scripts/sync-upstream.mjs, .github/workflows/sync.yml')
    return s.render(y + 24)


# ---- run --------------------------------------------------------------------------------------------------------------------------------------
def main():
    data = json.load(open(DATA, encoding='utf8'))
    groups, total = craft_counts()
    sources = json.load(open(os.path.join(ROOT, 'library', 'sources.json'), encoding='utf8'))['sources']
    data['craft']['groups'], data['craft']['total'] = groups, total
    data['craft']['sources'] = [{'id': x['id'], 'repo': x['repo'], 'license': x['license']} for x in sources]
    text = json.dumps(data, indent=2, ensure_ascii=False) + '\n'
    old = open(DATA, encoding='utf8').read()
    if '--check' in sys.argv:
        print(f'craft: {total} documents in {len(groups)} groups;', 'JSON agrees' if text == old else 'JSON out of date: run without --check'); return
    open(DATA, 'w', encoding='utf8', newline='\n').write(text)
    os.makedirs(OUT, exist_ok=True)
    charts = {
        'pipeline': lambda: pipeline(data['pipeline']), 'ambition': lambda: ambition(data['ambition']), 'brand': lambda: brand(data['brand']),
        'tiers': lambda: tiers(data['tiers']), 'lean': lambda: lean(data['lean']), 'craft': lambda: craft(data['craft'], data['craft']['sources']),
        'sync': lambda: sync(data['sync'], len(sources)),
    }
    for name, fn in charts.items():
        p = os.path.join(OUT, name + '.svg')
        open(p, 'w', encoding='utf8', newline='\n').write(fn())
        print(os.path.relpath(p, ROOT), os.path.getsize(p) // 1024 or 1, 'KB')
    if '--png' in sys.argv:
        out = os.path.abspath(sys.argv[sys.argv.index('--png') + 1]); os.makedirs(out, exist_ok=True)
        chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
        for name in charts:
            svg = os.path.join(OUT, name + '.svg'); h = int(re.search(r'viewBox="0 0 \d+ (\d+)"', open(svg, encoding='utf8').read()).group(1))
            for bg, tag in (('transparent', ''), ):
                subprocess.run([chrome, '--headless=new', '--disable-gpu', f'--screenshot={os.path.join(out, name)}.png', f'--window-size={W},{h}',
                                '--default-background-color=00000000', '--hide-scrollbars', 'file:///' + svg.replace('\\', '/')], capture_output=True, timeout=60)
            print('png', name)

if __name__ == '__main__':
    main()
