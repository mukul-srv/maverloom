"""WCAG 2.x contrast for a design-tokens.json. usage: python scripts/check-contrast.py <path/to/design-tokens.json>      exit 1 on failure
Checks every entry of contrast-pairs ({theme, fg, bg, min, use}) and every accent set:
  the label colour on the accent must reach 4.5:1; a 'ui' accent must also reach 3:1 on the default theme's page background
  (borders, large text, focus rings). A 'ground' accent is a fill with a label on it, never text or a thin line, so it has no page check.
Minimums to use in contrast-pairs: 4.5 body text, 3.0 large text and UI boundaries."""
import json, pathlib, re, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
sem = data['semantic']
themes = [k for k in sem if k != 'common']


def val(ref):
    m = re.fullmatch(r'\{([^}]+)\}', ref)
    if not m:
        return ref
    n = data
    for p in m.group(1).split('.'):
        n = n[p]
    return val(n['$value'])


def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + .05) / (lb + .05)


bad = 0
for p in data.get('contrast-pairs', []):
    s = sem[p['theme']]
    fg, bg = val(s[p['fg']]['$value']), val(s[p['bg']]['$value'])
    r = ratio(fg, bg)
    ok = r >= p['min']
    bad += not ok
    print(f"{'PASS' if ok else 'FAIL'} {p['theme']:6} {p['fg']:18} on {p['bg']:18} {r:5.2f}:1 (min {p['min']}) {fg} / {bg}  [{p.get('use', '')}]")
page_key = next((k for k in ('color-bg-page', 'color-bg') if themes and k in sem[themes[0]]), None)
page = val(sem[themes[0]][page_key]['$value']) if page_key else None
for name, s in data.get('accent-sets', {}).items():
    a, on = val(s['accent']), val(s['on'])
    checks = [('label on accent', ratio(on, a), 4.5)]
    if s['use'] == 'ui' and page:
        checks.append((f'accent on {themes[0]} page', ratio(a, page), 3.0))
    for what, r, mn in checks:
        ok = r >= mn
        bad += not ok
        print(f"{'PASS' if ok else 'FAIL'} accent {name:10} {what:22} {r:5.2f}:1 (min {mn}) [{s['use']}]")
sys.exit(1 if bad else 0)
