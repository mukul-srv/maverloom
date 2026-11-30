# Changelog

## 0.1.0

First public version.

- Conductor skill with a nine-step pipeline: intake, references, research, concept, five-mockup gate, feedback loop (three, one or final), final build, site-wide motion, verification.
- Two voices: a trained profile ("mine") and a per-project identity with borrowed favourites ("general").
- Taste training from a folder of references: inventory, contact sheets, video frame grids, deep and motion passes, profile documents, tokens, brand kit.
- Nine worker agents.
- Scripts: browser QA (five viewports, reduced-motion and no-JS hidden-text checks, axe, depth check), reference capture, gate check with rounds, compare page, token validator and CSS generator, contrast checker, brand kit builder, vectoriser.
- Motion kit on GSAP with a no-hidden-content contract.
- Neutral starter tokens: light and dark themes, five contrast-tested accent sets, three ease families.
- CLI: install, vendor, library, train, profile, kit, doctor, uninstall. No dependencies.
- Library manifest: eleven upstream sources pinned by commit, two of them optional.

### Tested

On Windows 11 with Node 24 and Python 3.12, in a sandboxed home folder: install, doctor, vendor (GSAP 3.15.1, Lenis 1.3.29), library (nine sources, 233 skills linked), train on a small sample folder, token validation and contrast (27 checks pass), brand kit build, browser QA on the brand kit and on five sample mockups, compare page, gate check in presented and implementing modes.

### Not yet tested

- macOS and Linux. Paths, links and the browser launcher are written for them but have not been run.
- A complete project through all nine steps using this repository's generic documents. The pipeline was developed and exercised in a private workspace before being generalised.
- Taste training on a second real body of references.
- Motion on real devices, Safari and Firefox: only headless Chromium.
- `install --project`, `uninstall`, and `library --include-optional`.
- Upstream skills beyond the GSAP set were scanned for hooks and scripts, not read in full. Some upstream skills have frontmatter that Claude Code may not load.
