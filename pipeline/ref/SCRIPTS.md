---
tags: [maverloom, scripts]
summary: "Every script command"
---
Up: [[00-Index]]

## Scripts (run from the project, by absolute path into the skill home)

```
node   scripts/ref-shot.mjs <url or local .html> --out .maverloom/research --name R-01 [--mobile] [--text]   # --text also saves the page's rendered text; top shot, scroll strip, fonts and libraries: a reference, or your own build for the motion critique
node   scripts/qa-browser.mjs --dir .maverloom/mockups --out .maverloom/screenshots [--shots f.json --label r1-c1] [--waivers f.json]   # or --url
node   scripts/copy-lint.mjs <file or folder>                               # placeholder residue, vague actions, invented proof, filler budgets
node   scripts/device-check.mjs <folder> [--emulate]                        # real phone by QR code; --emulate is a throttled proxy
node   scripts/lottie-find.mjs search "success check" | get <url> --out assets/third-party/lottiefiles | inspect | recolor | preview     # animations for micro-interactions, LottieFiles first
python scripts/pair-shots.py --out pair.png ref.png build.png               # reference beside build, or two rounds beside each other (--dirs)
python scripts/gate-check.py .maverloom [--round N] [--implementing]        # reads size: lean from GATE.md
python scripts/build-compare.py .maverloom [--round N]
python scripts/validate-tokens.py <profile>/tokens/design-tokens.json --write
python scripts/check-contrast.py  <profile>/tokens/design-tokens.json
python scripts/build_brand_kit.py <profile>
python scripts/build_inventory.py <references folder> <profile>/inspiration    # training
python scripts/make_dense_frames.py <profile>/inspiration                      # training: 16-frame grids for videos
python scripts/vectorize.py <png folder> <out folder>                          # trace flat artwork or a character to SVG
node   bin/maverloom.mjs kit .maverloom        # motion kit, vendored GSAP and Lenis, and tokens (profile tokens only at Brand medium or high)
```
