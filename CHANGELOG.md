# Changelog

## 0.3.1

- **`--ambition 1|2|3`** is a flag with a saved default (`maverloom ambition`), asked once with a recommendation when unset, and never inferred from the wording of a request. What each level does is a table in `pipeline/INTAKE.md` and the README.
- **Connectors scoped to one worker.** `maverloom mcp add <name> <url>` attaches a remote MCP server to the research scout only: connected while it runs, absent from every other session.
- **Refero Styles** is read in a real browser, one style page at a time, with the page text saved (`ref-shot.mjs --text`). No crawling.
- **Imagery without paying**: the assets step lists the routes in order (the owner's own, free stock with a licence, rendered in the page, generated locally, and only then a paid service with approval).
- An animated installer (a shuttle weaving a band of cloth as each step completes), with a plain fallback for pipes, CI and `NO_COLOR`.
- The installer's character: the maverick thread. One warp thread arrives late, the weave goes the other way wherever it meets that thread, and the diagonal it leaves is the pattern. The shuttle overshoots, pauses or hurries, differently each run, and comments drily on what it really found. `MAVERLOOM_CALM=1` turns the voice off; `MAVERLOOM_SEED` fixes a run.
- **The installer weaves a Jacquard tapestry**: a full-width true-colour cloth drawn with half-block pixels, with punch cards, a shuttle, the wordmark as raised jacquard, a seeded colourway and border per install, the maverick thread leaving the cloth, and a ripple of wind. `maverloom weave` replays it. Falls back to 256 colours, then the small band, then plain lines. `scripts/dev/render-frames.py` renders the frames to images and a GIF.
- npm publishing workflow, issue templates, README flags table.


## 0.3.0

### Added

- **Lean round** (`--lean`, `maverloom lean on|off`) for small plans: research at a smaller quota, the five directions built as first screens with machine checks only, the chosen one developed in full with one critique pass, later critique loops at one pass. The five-direction rule and the owner's choice are unchanged.
- **Research with exposure.** Three passes (a small-tier candidate sweep, build-tier opening and capture, teardowns of the strongest) with quotas that scale with the Ambition dial: up to 60 candidates, 30 opened, 8 studied, with minimum counts of award winners, open-source sites with a live page, concept shots and out-of-category work. Sources now spell out how to use Awwwards, FWA, CSS Design Awards, GitHub topics and Dribbble. Research ends with a written **bar**, and the board records its counts against the quota.
- **The bar test and the bar pass.** Each brief states how it clears the bar; at Ambition 2 or 3 a blind critic reads the build beside a bar reference and lists gaps in level of craft (never style, never a score).
- **Reference shelf** in `~/.maverloom/shelf/`: what earlier projects opened and studied, reused by later ones.
- **scroll-craft** carried: twelve `SCROLLCRAFT*.md` craft documents (method, page grammars, signature move, fingerprint gate, feeling curve and peak, device kit, layered hero, worlds, worldflight, assets, verification) and its engine, template and scripts unchanged in `runtime/scroll-craft/`. Rulings added to `craft/CONFLICTS.md`.
- Builder: `craft/recipes/_files.json` carries runtime files byte for byte. The daily sync sends any change to one through a pull request.
- `ref-shot.mjs` takes a local page, so the motion critique has a scroll strip of the build.

### Changed

- **Steps 7 to 9 revised.** The gate check must pass before the final build; who writes the brief, who builds and who runs checks is stated by tier; the static build is shown before motion; the verification commands have an order; the motion score carries a feeling curve and a peak at Motion 2 or 3; stale references to separately installed skills removed.
- `design-systems-engineer` and `qa-synthesizer` had a 14-turn limit that stopped real jobs; raised.
- Refero's style library is listed as a source with its limits: its `robots.txt` asks AI agents to stay out, so it is used through its own connector or what the owner pastes, never fetched.

### Tested, and not

- Tested: the lean command and gate check in a sandbox; every step 9 command on a fixture build (QA, copy lint, emulated device, scroll strips at both widths, bar pairing); the full craft build and its check; scroll-craft's preflight script from `runtime/`.
- Not tested: a complete project through steps 7 to 9 with an owner's approval; a lean round on a real project; the research quotas on a real project; scroll-craft's engine in a build made by this pipeline; a real phone.

## 0.2.1

Found and fixed by the first complete project runs and by reading every craft document end to end.

### Fixed

- **Agents.** `brand-strategist` could not write its own documents (no Write tool); the mockup builder and motion agents stopped at a 30-turn limit before finishing. Both corrected.
- **Craft, read in full.** All craft documents were read first line to last and repaired through their recipes: leftover machinery from the sources' own kits (scripts, slash commands, checker ids, state folders, other products' tools) dropped or noted; broken ends, dead references and duplicated sections fixed; code excerpts fenced properly, one function that had been cut mid-way restored; instructions to keep going, to skip approval, or to spend generation credits without asking removed; every loop carries the two-pass limit; every prescribed look is marked as an example.
- **Builder** no longer deletes the do and don't marks along with other emoji; they become "Yes:" and "No:".
- **QA** now warns when axe-core is missing instead of silently skipping the accessibility rules.
- **Sync** review path tested on GitHub. Where a repository does not let Actions open pull requests, the branch is pushed and the fallback issue links it.

### Added

- `craft/CONFLICTS.md`: rulings for the places where the upstream authors contradict each other (exit easing, bounce, press scale, scroll reveals, font and colour bans, logos, environment lighting, how long to iterate).
- Four more upstream skills carried: lens raindrops, point-cloud scan, retrofuturistic worlds, native mobile conventions. Nothing is parked as a candidate.
- Motion choreography and gesture rules as their own documents.
- Project interview and fact sheet at intake; the Brand question shows a recommended level with what each level would mean for the project; profile principles are fitted to the job instead of capped at two.

### Added after the first owner review

- **Model tiers, explicit and configurable.** think (opus by default) only plans and never writes page code; build (sonnet) implements; small (haiku) runs checks and chores, with a new `task-runner` agent. `maverloom models think=... build=... small=...` changes them.
- Critique loop: the critic first says what each screen is for and what it would press first; at Ambition 3 it names the one moment worth retelling. The loop's limits are stated: passing it is not evidence that a design is good.

### Still not tested

- `device-check` with a real phone.
- Nothing further on the sync: both its paths have run on GitHub (auto-commit, and a pull request for an update that needs review).
- Safari and Firefox.

## 0.2.0

### Changed

- **Nothing else is installed.** The pipeline no longer loads about 230 third-party skills. Their working text is carried in `craft/` (about 200 documents, read a section at a time) under their authors' licences (`craft/NOTICE.md`). An install is one skill and ten agents.
- **Brand level replaces the two voices.** `--brand none|low|medium|high` sets how much of a trained profile a design uses. It is never inferred from wording; without a flag, a project setting or a saved default, intake asks once. The contract for each level, part by part, is `pipeline/BRAND-DIAL.md`. `maverloom kit` uses profile tokens only at medium or high.
- `maverloom library` now only fetches the upstream sources for maintainers; `--link` restores the old behaviour.

### Added

- **Craft built from recipes.** `craft/recipes/*.json` select upstream sections by heading; `scripts/build-craft.mjs` builds the documents and `craft/INDEX.md`; `scripts/check-craft.mjs` checks consistency in CI.
- **Automatic upstream sync.** `.github/workflows/sync.yml` runs daily: fetch the head of every source, rebuild, scan the added lines, commit a clean update to `main`, or open a pull request when a recipe breaks, a new upstream skill appears, or an added line needs a human read.
- **Critique loop** (`pipeline/CRITIQUE-LOOP.md`) and the `blind-critic` agent: fresh-context readers that see only screenshots and list gaps; at most two passes between owner decisions; no scores, no ranking.
- **QA:** reveals that never fire, blank visuals, a no-WebGL pass, 44px touch targets, text covered on phones, a one-system census, page weight and loading budgets, headless-sniffing detection, waivers with reasons, fixed shots per round.
- `scripts/copy-lint.mjs` (placeholder residue, vague actions, unmarked proof, filler budgets), `scripts/pair-shots.py` (reference beside build, round beside round), `scripts/device-check.mjs` and `maverloom phone` (serve pages to a real phone by QR code and record frame times; `--emulate` for a throttled proxy).
- Final-build rules: fact sheet before copy, nothing invented, first-screen contract, action discipline, stand-in ledger, bounded fix rounds, a fixed handover order.
- `STATE.md`: feedback inbox with proof-to-close, decisions made without asking, calibration, critique passes, "Not checked".
- **Project interview.** Intake reads what the project already says into `.maverloom/FACTS.md` and asks about its gaps and conflicts before the direction questions.
- **Recommended Brand level.** When the level has to be asked, the question lists the recommended level first with its reason and describes each option in the project's own terms.
- **Principles fitted to the job.** No fixed count: every profile principle is tested against the brief and kept only with a named job and place.
- CLI: `brand`, `phone`, `update`, `profile link`; `install` run through `npx` keeps a durable copy in `~/.maverloom/app`.

### Tested

On Windows 11, Node 24, Python 3.12: all 198 recipes build with no failures against the upstream repositories fetched from GitHub at their current heads; `check-craft` passes; a full `sync-upstream` run (one source had moved, four recipes had drifted and were repaired); an `npx`-style install into a sandboxed home; each new QA check against a purpose-built failing page and three real pages; the copy lint against failing and clean fixtures; the QR encoder against a reference encoder for five inputs; the device check in emulation.

### Not yet tested

- The scheduled workflow on GitHub itself (it has run locally, not yet on a runner), including its pull-request path.
- `device-check` with a real phone.
- A complete project through all nine steps on this version.
- Every craft document was assembled by an agent and checked by build and by scan; they have not all been read end to end by a person. Some carried sections still mention their source's own kit names or scripts; the section notes say so.
- Three upstream skills added after the craft documents were written are listed as candidates in `craft/recipes/_ignored.json`.
- macOS and Linux beyond what CI runs; Safari and Firefox.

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
