"""Build a living brand kit page from a profile's tokens: colour, accent sets with measured contrast, type, space, components with
their states, and the motion scale with live demos from the motion kit.
usage: python scripts/build_brand_kit.py <profile dir | path/to/design-tokens.json> [--title "Name"]
Writes <profile>/brand-kit/index.html, self-contained: tokens and the motion kit are inlined; GSAP and Lenis are copied from
~/.maverloom/vendor into brand-kit/vendor when present (run `maverloom vendor`), otherwise the page is simply static.
Check it: node scripts/qa-browser.mjs --dir <profile>/brand-kit --out <profile>/brand-kit/screenshots"""
import html, json, os, pathlib, re, shutil, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
HOME = pathlib.Path(__file__).resolve().parent.parent
arg = pathlib.Path(sys.argv[1]).resolve()
TOK = arg if arg.suffix == '.json' else arg / 'tokens' / 'design-tokens.json'
PROFILE = TOK.parent.parent
TITLE = sys.argv[sys.argv.index('--title') + 1] if '--title' in sys.argv else PROFILE.name
D = json.loads(TOK.read_text(encoding='utf-8'))
P, S = D['primitive'], D['semantic']
THEMES = [k for k in S if k != 'common']
css_path = TOK.with_name('tokens.css')
if not css_path.exists():
    sys.exit(f'{css_path} missing: run  python scripts/validate-tokens.py {TOK} --write')
e = html.escape


def val(v):
    m = re.fullmatch(r'\{([^}]+)\}', v)
    if not m:
        return v
    n = D
    for k in m.group(1).split('.'):
        n = n[k]
    return val(n['$value'])


def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + .05) / (lb + .05)


page_bg = val(S[THEMES[0]]['color-bg-page']['$value'])
on = lambda h: '#000000' if ratio('#000000', h) >= ratio('#ffffff', h) else '#ffffff'
swatches = ''.join(f'<li class="sw" style="background:{t["$value"]};color:{on(t["$value"])}"><b>{e(k)}</b><span>{t["$value"]}</span></li>' for k, t in P['color'].items())
accents = ''
for n, s in D.get('accent-sets', {}).items():
    a, o = val(s['accent']), val(s['on'])
    use = 'UI accent: borders, large text, focus' if s['use'] == 'ui' else 'Ground only: a fill with a label on it, never text or a thin line'
    accents += (f'<article class="card accent" data-accent="{e(n)}" data-ml="rise"><div class="chip-big">{e(n)}</div><button class="btn ml-press" type="button" data-set-accent="{e(n)}">Use {e(n)}</button>'
                f'<dl><dt>Label on accent</dt><dd>{ratio(o, a):.1f}:1</dd><dt>On the page</dt><dd>{ratio(a, page_bg):.1f}:1{"" if s["use"] == "ui" else " (not for text)"}</dd></dl><p class="small">{use}.</p></article>')
themes = ''.join(f'<div class="temp" data-theme="{e(t)}"><p class="eyebrow">Theme: {e(t)}</p><p class="h2">Aa Bb Cc 123</p><p>Body text on the page background. <span class="muted">Muted text beside it.</span></p></div>' for t in THEMES)
sizes = list(P.get('size', {}))
scale = ''.join(f'<li><span class="mono small">size {e(k)}</span><span style="font-size:var(--p-size-{e(k)});font-family:var(--font-{"display" if i >= len(sizes) - 4 else "text"});line-height:1">Aa</span></li>' for i, k in reversed(list(enumerate(sizes))))
table = lambda g: ''.join(f'<tr><th scope="row" class="mono">{g}.{e(k)}</th><td>{e(str(t["$value"]))}</td></tr>' for k, t in P.get(g, {}).items())
eases = ''.join(f'<li><button class="btn ghost ml-press" type="button" data-set-ease="{e(n)}">{e(n)}</button><span class="small">{e(s.get("note", ""))}</span><div class="track"><i class="runner"></i></div></li>' for n, s in D.get('ease-families', {}).items())
status = ''.join(f'<p class="status" style="--c:var(--color-{k})"><b>{k}</b> {t}</p>' for k, t in (('success', 'Saved.'), ('warning', 'Two items have no source.'), ('danger', 'That file is not an image.'), ('info', 'Shift and drag to pan.')) if f'color-{k}' in S[THEMES[0]])
fonts = ''.join(f'<div class="card" data-ml="rise"><p class="eyebrow">{e(k)}</p><p style="font-family:var(--font-{e(k)});font-size:var(--p-size-2);line-height:1.15">The quick brown fox</p><p class="small mono muted">{e(t["$value"].split(",")[0])}</p></div>' for k, t in P.get('font', {}).items())

out = PROFILE / 'brand-kit'
out.mkdir(parents=True, exist_ok=True)
vendor = pathlib.Path(os.environ.get('MAVERLOOM_HOME', pathlib.Path.home() / '.maverloom')) / 'vendor'
libs = ''
if (vendor / 'gsap' / 'gsap.min.js').exists():
    shutil.copytree(vendor, out / 'vendor', dirs_exist_ok=True)
    libs = ''.join(f'<script src="vendor/{f}"></script>' for f in ('gsap/gsap.min.js', 'gsap/ScrollTrigger.min.js', 'gsap/SplitText.min.js', 'gsap/CustomEase.min.js', 'gsap/DrawSVGPlugin.min.js', 'lenis/lenis.min.js') if (vendor / f).exists())
kit_css = (HOME / 'runtime' / 'motion' / 'maverloom-motion.css').read_text(encoding='utf-8')
kit_js = (HOME / 'runtime' / 'motion' / 'maverloom-motion.js').read_text(encoding='utf-8')
toggle = f'<button class="chip" type="button" id="theme" aria-pressed="false">{e(THEMES[1])}</button>' if len(THEMES) > 1 else ''
first_accent = next(iter(D.get('accent-sets', {})), '')
first_ease = next(iter(D.get('ease-families', {})), '')

page = f'''<!doctype html>
<html lang="en" data-theme="{e(THEMES[0])}"{f' data-accent="{e(first_accent)}"' if first_accent else ''}{f' data-ease="{e(first_ease)}"' if first_ease else ''}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(TITLE)} brand kit</title>
<style>
{css_path.read_text(encoding='utf-8')}
{kit_css}
*,*::before,*::after{{box-sizing:border-box}}
body{{margin:0;background:var(--color-bg-page);color:var(--color-text);font:400 var(--p-size-0)/var(--leading-body,1.55) var(--font-text);overflow-x:clip}}
h1,h2,h3,p,ul,ol,dl,dd{{margin:0}} ul,ol{{padding:0;list-style:none}}
:focus-visible{{outline:var(--focus-width,3px) solid var(--color-focus);outline-offset:var(--focus-offset,3px)}}
.wrap{{max-width:var(--p-layout-page-max,1240px);margin:0 auto;padding:0 clamp(16px,4vw,48px)}}
section{{padding:var(--p-space-9,112px) 0;border-top:var(--line-weight,2px) solid var(--color-line);background:var(--color-bg-page)}}
.mono{{font-family:var(--font-mono,monospace)}} .small{{font-size:var(--p-size--1,.85rem)}} .muted{{color:var(--color-text-muted)}}
.eyebrow{{font:700 var(--p-size--1,.85rem)/1.2 var(--font-mono,monospace);letter-spacing:.06em;text-transform:uppercase;margin-bottom:16px}}
.poster{{font:700 var(--p-size-6,8rem)/.9 var(--font-display);letter-spacing:-.01em}} .h2{{font:700 var(--p-size-3,2.4rem)/1.05 var(--font-display);margin-bottom:24px}}
.lead{{font-size:var(--p-size-1,1.3rem);line-height:1.45;max-width:46ch}} p{{max-width:var(--p-layout-measure,62ch)}}
.grid{{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}}
.card{{background:var(--color-bg-surface);border:var(--line-weight,2px) solid var(--color-line);border-radius:var(--radius-surface,16px);padding:24px}}
.btn{{display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;font:700 var(--p-size-0)/1 var(--font-text);color:var(--color-on-accent);background:var(--color-accent);border:var(--line-weight,2px) solid var(--color-line);border-radius:var(--radius-control,10px);cursor:pointer}}
.btn.ghost{{background:var(--color-bg-surface);color:var(--color-text)}} .btn[disabled]{{opacity:var(--p-opacity-disabled,.4);cursor:not-allowed}}
.chip{{display:inline-flex;align-items:center;min-height:44px;padding:6px 14px;border:2px solid var(--color-line);border-radius:999px;background:var(--color-bg-surface);font:600 var(--p-size--1,.85rem)/1 var(--font-text);color:var(--color-text);cursor:pointer}}
.chip[aria-pressed="true"]{{background:var(--color-text);color:var(--color-bg-page)}}
.field{{display:grid;gap:6px;max-width:340px}} .field input{{min-height:44px;padding:8px 12px;font:inherit;color:var(--color-text);background:var(--color-bg-surface);border:var(--line-weight,2px) solid var(--color-line);border-radius:var(--p-radius-s,6px)}} .field .err{{color:var(--color-danger);font-weight:600}}
.status{{border-left:6px solid var(--c);padding:6px 12px;background:var(--color-bg-surface);margin-bottom:8px}} .status b{{color:var(--c);text-transform:capitalize;margin-right:6px}}
.sw-list{{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}} .sw{{min-height:84px;padding:10px;border:1px solid var(--color-line);border-radius:6px;display:flex;flex-direction:column;justify-content:flex-end;font-size:var(--p-size--2,.75rem)}} .sw span{{font-family:var(--font-mono,monospace)}}
.temp{{padding:32px;border:var(--line-weight,2px) solid var(--color-line);border-radius:var(--radius-surface,16px);background:var(--color-bg-page);color:var(--color-text)}} .temp .h2{{margin-bottom:8px}}
.chip-big{{font:700 var(--p-size-1,1.3rem)/1 var(--font-display);padding:18px;margin:-8px -8px 14px;background:var(--color-accent);color:var(--color-on-accent);border-radius:var(--radius-control,10px);text-transform:capitalize}}
.accent dl{{display:grid;grid-template-columns:1fr auto;gap:2px 12px;margin:14px 0 8px;font-size:var(--p-size--1,.85rem)}} .accent dt{{font-weight:600}} .accent dd{{font-family:var(--font-mono,monospace)}}
.scale li{{display:flex;align-items:baseline;justify-content:space-between;gap:16px;border-bottom:1px solid var(--color-line);padding:10px 0;overflow:hidden}}
table{{border-collapse:collapse;width:100%;font-size:var(--p-size--1,.85rem)}} th,td{{text-align:left;padding:6px 10px 6px 0;border-bottom:1px solid var(--color-line);vertical-align:top}} td{{font-family:var(--font-mono,monospace)}} caption{{text-align:left}}
.hero{{border-top:0;min-height:90svh;display:grid;align-content:center}}
.bar{{position:sticky;top:0;z-index:var(--p-z-sticky,100);background:var(--color-bg-page);border-bottom:var(--line-weight,2px) solid var(--color-line)}} .bar .wrap{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-block:8px}} .bar b{{margin-right:auto}}
.room{{background:var(--color-accent);color:var(--color-on-accent)}}
.tape{{border-block:var(--line-weight,2px) solid var(--color-line);background:var(--color-highlight,var(--color-accent));color:#14161c;font:700 var(--p-size-2,1.8rem)/1 var(--font-display);padding:12px 0}} .tape span{{padding-right:1.2em}}
.easelist li{{display:grid;grid-template-columns:110px 1fr;gap:8px 16px;align-items:center;margin-bottom:16px}} .track{{grid-column:1/-1;height:34px;border:2px solid var(--color-line);border-radius:999px;position:relative;overflow:hidden;background:var(--color-bg-sunken)}}
.runner{{position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;background:var(--color-accent);border:2px solid var(--color-line);transition:left var(--motion-enter,.7s) var(--ease-enter,ease-out)}} .go .runner{{left:calc(100% - 26px)}}
.scene{{min-height:100svh;display:grid;align-content:center;overflow:clip}} .strip{{display:flex;gap:6vw;align-items:center;white-space:nowrap;will-change:transform}}
.under{{position:relative;display:inline-block}} .under svg{{position:absolute;left:-2%;bottom:-.18em;width:104%;height:.4em;overflow:visible}}
@media (max-width:640px){{section{{padding:var(--p-space-8,72px) 0}} .easelist li{{grid-template-columns:1fr}}}}
@media (prefers-reduced-motion:reduce){{.runner{{transition:none}}}}
</style>
</head>
<body>
<a class="btn" href="#colour" style="position:absolute;left:12px;top:-80px" onfocus="this.style.top='12px'" onblur="this.style.top='-80px'">Skip to content</a>
<header class="bar"><div class="wrap"><b>{e(TITLE)}</b>{toggle}</div></header>
<main>
<section class="hero"><div class="wrap">
  <p class="eyebrow" data-ml-load="1">Brand kit · generated from design-tokens.json</p>
  <h1 class="poster" data-ml="chars" data-ml-load="2">{e(TITLE)}</h1>
  <p class="lead" data-ml-load="3" style="margin-top:24px">Every value on this page comes from the token file. Change a token, run the validator, rebuild, and the page follows.</p>
</div></section>
<div class="tape" data-ml="marquee" data-ml-speed="80"><span>Colour</span><span>Type</span><span>Space</span><span>Components</span><span>Motion</span></div>

<section id="colour"><div class="wrap">
  <p class="eyebrow">01 Colour</p><h2 class="h2" data-ml="lines">Themes, accents and measured contrast</h2>
  <div class="grid" style="margin-bottom:32px">{themes}</div>
  {f'<h3 class="eyebrow">Accent sets: one per project</h3><div class="grid">{accents}</div>' if accents else ''}
  <h3 class="eyebrow" style="margin-top:48px">Primitives</h3><ul class="sw-list">{swatches}</ul>
  {f'<h3 class="eyebrow" style="margin-top:48px">Status</h3>{status}' if status else ''}
</div></section>

<section><div class="wrap">
  <p class="eyebrow">02 Type</p><h2 class="h2" data-ml="lines">Roles first, faces second</h2>
  <div class="grid">{fonts}</div>
  <ul class="scale" style="margin-top:32px">{scale}</ul>
</div></section>

<section><div class="wrap">
  <p class="eyebrow">03 Space and layers</p><h2 class="h2" data-ml="lines">Scales</h2>
  <div class="grid"><table><caption class="eyebrow">space</caption>{table('space')}</table><table><caption class="eyebrow">radius</caption>{table('radius')}</table><table><caption class="eyebrow">layers (z)</caption>{table('z')}</table><table><caption class="eyebrow">breakpoints</caption>{table('breakpoint')}</table></div>
</div></section>

<section><div class="wrap">
  <p class="eyebrow">04 Components</p><h2 class="h2" data-ml="lines">States, not just shapes</h2>
  <div class="grid">
    <div class="card" data-ml="rise"><p class="eyebrow">buttons</p><p style="display:flex;flex-wrap:wrap;gap:12px"><button class="btn ml-press" type="button" data-ml="magnet">Primary</button><button class="btn ghost ml-press" type="button">Ghost</button><button class="btn" type="button" disabled>Disabled</button></p></div>
    <div class="card" data-ml="rise"><p class="eyebrow">chips</p><p style="display:flex;flex-wrap:wrap;gap:8px"><button class="chip" type="button" aria-pressed="true">selected</button><button class="chip" type="button" aria-pressed="false">option</button><button class="chip" type="button" aria-pressed="false">another</button></p></div>
    <div class="card" data-ml="rise"><p class="eyebrow">field with an error</p><label class="field">Email<input type="email" value="name@" aria-describedby="err" aria-invalid="true"><span class="err small" id="err">Add the part after the @.</span></label></div>
  </div>
</div></section>

<section class="room" data-ml="sheet"><div class="wrap">
  <p class="eyebrow">05 Motion</p><h2 class="poster" style="font-size:var(--p-size-5,5rem)" data-ml="words">Motion is a score, not a sprinkle.</h2>
  <p class="lead" style="margin-top:24px">The demos below use the motion kit in <span class="mono">runtime/motion/</span>. With reduced motion, or without JavaScript, this page is complete and still.</p>
</div></section>

<section><div class="wrap">
  {f'<p class="eyebrow">Ease families: one per project</p><ul class="easelist">{eases}</ul>' if eases else ''}
  <div class="grid"><table><caption class="eyebrow">duration</caption>{table('duration')}</table><table><caption class="eyebrow">stagger</caption>{table('stagger')}</table><table><caption class="eyebrow">distance</caption>{table('distance')}</table></div>
  <p class="h2" data-ml="scrub-words" style="max-width:22ch;margin-top:72px">A display line can light up word by word as you scroll. Body copy never does.</p>
  <p class="lead" style="margin-top:48px">A stroke <span class="under">draws itself on<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" data-ml="draw"><path d="M4 12 C60 2 120 20 170 9 S260 4 296 13" fill="none" stroke="var(--color-accent)" stroke-width="5" stroke-linecap="round"/></svg></span> for underlines, routes and circles.</p>
</div></section>

<section class="scene" id="scene"><div class="strip poster" id="strip" data-qa-offscreen-ok><span>Pinned.</span><span>Scrubbed.</span><span>Still yours to scroll.</span></div></section>

<section><div class="wrap"><p class="eyebrow">06 The floor</p><p class="lead">AA contrast, visible focus, keyboard parity, and a complete page under reduced motion and without JavaScript. Everything else can bend to the design.</p></div></section>
</main>
{libs}
<script>
{kit_js}
</script>
<script>
const root = document.documentElement, themes = {json.dumps(THEMES)};
const tb = document.getElementById('theme');
if (tb) tb.addEventListener('click', () => {{ const alt = root.dataset.theme !== themes[1]; root.dataset.theme = alt ? themes[1] : themes[0]; tb.setAttribute('aria-pressed', alt); }});
document.querySelectorAll('[data-set-accent]').forEach(b => b.addEventListener('click', () => (root.dataset.accent = b.dataset.setAccent)));
document.querySelectorAll('[data-set-ease]').forEach(b => b.addEventListener('click', () => {{ root.dataset.ease = b.dataset.setEase; const t = b.parentElement.querySelector('.track'); t.classList.remove('go'); void t.offsetWidth; t.classList.add('go'); }}));
document.querySelectorAll('.chip[aria-pressed]:not(#theme)').forEach(c => c.addEventListener('click', () => c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true')));
if (window.ML && window.gsap) {{
  ML.scene(document.getElementById('scene'), tl => {{ const s = document.getElementById('strip'); tl.fromTo(s, {{ x: () => innerWidth * 0.6 }}, {{ x: () => -(s.scrollWidth - innerWidth * 0.4) }}); }}, {{ length: 2 }});
  ML.init({{ smooth: !!window.Lenis, cursor: true }});
}}
</script>
</body></html>
'''
(out / 'index.html').write_text(page, encoding='utf-8')
print('wrote', out / 'index.html', f'({len(page) // 1024} KB){"" if libs else "  (static: run `maverloom vendor` for live motion demos)"}')
