"""Gate check for a project dossier. usage: python scripts/gate-check.py <dossier dir, e.g. .maverloom> [--round N] [--implementing]
Round 1: GATE.md exists, exactly five mockups mockups/m1..m5-<slug>/index.html, each with desktop and mobile screenshots
(screenshots/<mockup>_desktop*.png, _mobile*.png from qa-browser.mjs), and compare.html.
--round N (N > 1): a feedback-loop round instead: one or three mockups named r<N><letter>-<slug>, and compare-r<N>.html (pipeline/FEEDBACK-LOOP.md).
A line 'size: lean' in GATE.md (pipeline/MOCKUP-GATE.md, "Round size"): round 1 is still five (first screens); later rounds may hold one, two or three.
--implementing: also requires 'status: approved', a non-empty 'decision:' line, and evidence for the approved direction in <dossier>/evidence/:
  qa-report.json (qa-browser.mjs --out evidence: axe ran on every page, 390 px pass included, no unwaived issue), contrast.txt (check-contrast.py output, no FAIL),
  device/*.json (device-check.mjs reports from a real device, verdict PASS; emulated reports do not count). An item may be skipped only by a GATE.md line
  'waive: <qa|contrast|device> - <reason of 12+ characters>'; waivers are printed. Existing apps ('existing: yes' in GATE.md) also need screenshots/floor*.png (current-app shots the critics use as the floor).
The final build may not start until this passes.
Exit 1 on any failure."""
import json, pathlib, re, sys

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
if implementing:
    waived = {m.group(1): m.group(2).strip() for m in re.finditer(r'^waive:\s*(qa|contrast|device)\s*[-:]\s*(.+)$', text, re.M)}
    ev = root / 'evidence'
    def need(key, ok, msg):
        if ok:
            return
        if key in waived and len(waived[key]) >= 12:
            print(f' ! waived {key}: {waived[key]}')
        else:
            errs.append(f'evidence {key}: {msg}')
    def qa_ok():
        try:
            rows = json.loads((ev / 'qa-report.json').read_text(encoding='utf-8'))['results']
        except Exception:
            return False
        return bool(rows) and all(r.get('axe') is not None and not r.get('issues') for r in rows)
    def device_ok():
        reps = [json.loads(f.read_text(encoding='utf-8')) for f in (ev / 'device').glob('*.json')] if (ev / 'device').exists() else []
        reps = [r for r in reps if str(r.get('source', '')).startswith('device')]
        return bool(reps) and all(r.get('verdict') == 'PASS' for r in reps)
    need('qa', qa_ok(), 'evidence/qa-report.json missing, axe did not run on every page, or issues remain (run qa-browser.mjs --out evidence; install axe-core)')
    need('contrast', (ev / 'contrast.txt').exists() and 'FAIL' not in (ev / 'contrast.txt').read_text(encoding='utf-8'), 'evidence/contrast.txt missing or has FAIL')
    need('device', device_ok(), 'no passing real-device report in evidence/device/ (device-check.mjs; emulated does not count)')
    if re.search(r'^existing:\s*yes', text, re.M) and not list(shots.glob('floor*.png')):
        errs.append('existing app: no screenshots/floor*.png (current-app shots are the critics floor)')
print(f'{root.name}: round={rnd} size={"lean" if lean else "full"} status={status or "unset"} mockups={len(mock)}', 'FAIL' if errs else 'OK')
for e in errs:
    print(' -', e)
sys.exit(1 if errs else 0)
