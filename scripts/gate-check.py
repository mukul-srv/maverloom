"""Gate check for a project dossier. usage: python scripts/gate-check.py <dossier dir, e.g. .maverloom> [--round N] [--implementing]
Round 1: GATE.md exists, exactly five mockups mockups/m1..m5-<slug>/index.html, each with desktop and mobile screenshots
(screenshots/<mockup>_desktop*.png, _mobile*.png from qa-browser.mjs), and compare.html.
--round N (N > 1): a feedback-loop round instead: one or three mockups named r<N><letter>-<slug>, and compare-r<N>.html (pipeline/FEEDBACK-LOOP.md).
A line 'size: lean' in GATE.md (pipeline/MOCKUP-GATE.md, "Round size"): round 1 is still five (first screens); later rounds may hold one, two or three.
--implementing: also requires 'status: approved' and a non-empty 'decision:' line. The final build may not start until this passes.
Exit 1 on any failure."""
import pathlib, re, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
arg = sys.argv[1]
root = pathlib.Path(arg).resolve()
implementing = '--implementing' in sys.argv
errs = []
gate = root / 'GATE.md'
text = gate.read_text(encoding='utf-8') if gate.exists() else ''
if not gate.exists():
    errs.append('GATE.md missing')
m = re.search(r'^status:\s*(\S+)', text, re.M)
status = m.group(1) if m else ''
lean = bool(re.search(r'^size:\s*lean\b', text, re.M))
rnd = int(sys.argv[sys.argv.index('--round') + 1]) if '--round' in sys.argv else 1
pat, cmp_name = ('m[1-5]-*', 'compare.html') if rnd == 1 else (f'r{rnd}[a-c]-*', f'compare-r{rnd}.html')
mock = sorted(p for p in (root / 'mockups').glob(pat) if p.is_dir()) if (root / 'mockups').exists() else []
if rnd == 1 and len(mock) != 5:
    errs.append(f'expected 5 mockups m1..m5, found {len(mock)}')
allowed = (1, 2, 3) if lean else (1, 3)
if rnd > 1 and len(mock) not in allowed:
    errs.append(f'round {rnd}: expected {" or ".join(map(str, allowed))} mockups r{rnd}a.. , found {len(mock)}')
shots = root / 'screenshots'
for p in mock:
    if not (p / 'index.html').exists():
        errs.append(f'{p.name}: index.html missing')
    for vp in ('desktop', 'mobile'):
        if not list(shots.glob(f'{p.name}_{vp}*.png')):
            errs.append(f'{p.name}: no {vp} screenshot')
if not (root / cmp_name).exists():
    errs.append(f'{cmp_name} missing')
if implementing:
    if status != 'approved':
        errs.append(f"status is '{status or 'unset'}', implementation requires 'approved'")
    d = re.search(r'^decision:\s*(.+)', text, re.M)
    if not d or not d.group(1).strip():
        errs.append("decision: line empty (the owner's words are required)")
print(f'{root.name}: round={rnd} size={"lean" if lean else "full"} status={status or "unset"} mockups={len(mock)}', 'FAIL' if errs else 'OK')
for e in errs:
    print(' -', e)
sys.exit(1 if errs else 0)
