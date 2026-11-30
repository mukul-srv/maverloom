"""Build the compare page for a gate round from <dossier>/compare.json (or compare-rN.json) and <dossier>/screenshots/.
usage: python scripts/build-compare.py <dossier dir, e.g. .maverloom> [--round N]      (run after qa-browser.mjs)
Unranked by design: the page shows trade-offs, the owner chooses. Self-contained: no external CSS, fonts or scripts.
compare.json: {"title", "intro", "mockups": [{"folder", "title", "premise", "axes", "tests", "cost", "risk",
               "label" (optional, e.g. OUTSIDE-ENVELOPE), "status" (optional: NEW | REFINED | CARRIED)}]}"""
import html, json, pathlib, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
ROOT = pathlib.Path(sys.argv[1]).resolve()
RND = int(sys.argv[sys.argv.index('--round') + 1]) if '--round' in sys.argv else 1
STEM = 'compare' if RND == 1 else f'compare-r{RND}'
spec = json.loads((ROOT / f'{STEM}.json').read_text(encoding='utf-8'))
SH = ROOT / 'screenshots'
e = html.escape


def pick(name, vp):
    files = [f for f in sorted(SH.glob(f'{name}_{vp}*.png')) if not any(x in f.name for x in ('reduced', 'full', 'nojs'))]
    return files[len(files) // 2 - (1 if len(files) > 2 else 0)].name if files else None


cards = ''
for m in spec['mockups']:
    n, t = m['folder'], m['title']
    d, mo = pick(n, 'desktop'), pick(n, 'mobile')
    badges = ''.join(f'<span class="badge">{e(x)}</span>' for x in (m.get('label'), m.get('status')) if x)
    shot = f'<a href="mockups/{n}/index.html"><img class="d" src="screenshots/{d}" alt="{e(t)}, desktop"></a>' if d else '<p>No screenshot yet. Run qa-browser.mjs.</p>'
    mob = f'<img class="m" src="screenshots/{mo}" alt="{e(t)}, mobile">' if mo else ''
    cards += f'''<article class="card"><h2>{e(t)} {badges}</h2><p class="lead">{e(m['premise'])}</p>
<div class="shots">{shot}{mob}</div>
<dl><dt>Axes</dt><dd>{e(m['axes'])}</dd><dt>Tests</dt><dd>{e(m['tests'])}</dd><dt>Build cost</dt><dd>{e(str(m['cost']))}</dd><dt>Main risk</dt><dd>{e(m['risk'])}</dd></dl>
<p><a class="btn" href="mockups/{n}/index.html">Open live mockup</a></p></article>'''

page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(spec['title'])}</title>
<style>
*{{box-sizing:border-box}}body{{margin:0;background:#f6f4ee;color:#14161c;font:400 1rem/1.55 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:32px clamp(16px,4vw,48px) 80px}}
h1{{font:700 clamp(1.8rem,4vw,2.8rem)/1.05 Georgia,serif;margin:0 0 .4em}}h2{{font:700 1.3rem/1.2 Georgia,serif;margin:0 0 .4em}}
.note{{max-width:70ch}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:28px;margin-top:28px}}
.card{{background:#fff;border:2px solid #14161c;border-radius:14px;padding:20px}}.lead{{margin:0 0 12px}}
.badge{{display:inline-block;font:700 .72rem system-ui,sans-serif;letter-spacing:.05em;border:2px solid #14161c;border-radius:999px;padding:2px 8px;margin-left:6px;vertical-align:middle;background:#c6f432}}
.shots{{display:grid;grid-template-columns:3fr 1fr;gap:12px;align-items:start}}.shots img{{width:100%;height:auto;border:2px solid #14161c;border-radius:8px;display:block}}
dl{{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:.92rem}}dt{{font-weight:700}}dd{{margin:0}}
.btn{{display:inline-block;font-weight:700;padding:10px 18px;min-height:44px;border:2px solid #14161c;border-radius:10px;background:#1f4fd8;color:#fff;text-decoration:none}}
:focus-visible{{outline:3px solid #1f4fd8;outline-offset:3px}}
</style></head><body><main>
<h1>{e(spec['title'])}</h1>
<p class="note">{e(spec['intro'])} Deliberately unranked. Reply with: <strong>select</strong> one, <strong>combine</strong> named elements, <strong>reject all</strong>, <strong>go to final</strong>, or ask for <strong>another round</strong>.</p>
<div class="grid">{cards}</div></main></body></html>'''
(ROOT / f'{STEM}.html').write_text(page, encoding='utf-8')
print('wrote', ROOT / f'{STEM}.html')
