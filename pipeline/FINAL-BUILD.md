---
tags: [maverloom, pipeline]
summary: "Steps 7 and 9: build, verify, hand over"
---
# Steps 7 and 9. Final build and verification

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): for a scroll-driven page `SCROLLCRAFT.md` (the method) and `SCROLLCRAFT-VERIFY.md`; `COPY.md` and `COPY-INTERFACE.md`, `SECTIONS-AND-CARDS.md`, `INTERFACE-DETAILS.md`, `ONBOARDING-AND-EMPTY-STATES.md`, `ACCESSIBILITY.md`, `BREAK-AND-EDGE-CASES.md`, `HARDEN.md`, `IMAGERY-ICONS-PERF.md` (weight budgets), `AUDIT-AND-POLISH.md`.

## Before step 7

- `python scripts/gate-check.py .maverloom --implementing` passes: `GATE.md` says `status: approved` with the owner's words on the `decision:` line. On a lean project the approved direction is a developed mockup, not a first screen.
- **Who does what** (`pipeline/ref/WORKERS.md`). The conductor writes `.maverloom/FINAL-BRIEF.md`: the composition statement (item 2), the screen and state list, the fact sheet (item 3), every Locked and Rejected item from `STATE.md`, the bar references for this direction, and the craft files to read. Build-tier workers (`visual-systems-designer`) build from that brief, one worker per group of screens, at most three at once; a worker never widens its own scope. Small-tier workers run the checks and return the failing lines. The conductor reads the screenshots and decides; it does not write page code when the session is on the think-tier model.
- Steps 7, 8 and 9 each end with a line in `STATE.md` (`phase:` and what was done), so a session that runs out of room resumes at the right step.

## 7. Build the approved direction, static first

1. **Where:** the real repo if one exists (D1), otherwise `.maverloom/final/`. Read the repo's real content and data; no placeholder survives into a final when real content exists.
2. **Composition statement** at the top of `.maverloom/CONCEPT.md` (or a short `final/NOTES.md`): one governing world or material, one accent, one type system, the role of each kept idea and the beat where it sits, what was dropped. A final that cannot state this in six lines is a kitchen sink.
3. **Fact sheet before copy.** List the facts the owner gave or the repo holds (names, prices, dates, numbers, proof). Copy is written only from that sheet (`craft/COPY.md`). Nothing is invented: no reviews, statistics, client logos or testimonials. A fact you had to assume carries `data-assumed` on its element and is listed in the handover.
4. **Tokens:** at Brand medium or high start from `<profile>/tokens/tokens.css`; project hues, faces and dials go in a project token layer (`final/project-tokens.css` or the repo's theme file), never as edits to the profile. At Brand none or low use the token structure (semantic names, scales, motion tokens) with the project's own values (`pipeline/BRAND-DIAL.md`).
5. **Structure every screen and state:** default, hover, focus, active, disabled, loading, empty, error; long and short content (`craft/BREAK-AND-EDGE-CASES.md`). Mobile is its own composition (`pipeline/MOBILE-RECOMPOSITION.md`).
6. **First screen contract.** The main heading says what this is and who it is for in plain words; one hard fact is visible (a number, a place, a price or a date); the primary action is above the fold at every width; the hero still fits when the heading is one line longer.
7. **Actions.** At most two in the hero. Labels are a verb and its object. The primary action is worded identically wherever it appears.
8. **Assets:** `asset-scout` for anything not original; licences in `.maverloom/ASSETS.md`; attribution in the project's `ATTRIBUTION.md`. Every image carries `data-source`. A stand-in image is listed in the handover for replacement, never passed off as the real subject.
9. **Look at it in a browser** at 1440 and 390 px. Fix what is wrong before any motion work. Then run the critique loop per screen (`pipeline/CRITIQUE-LOOP.md`): two passes at most (lean: one), and at Ambition 2 or 3 the bar pass on the first screen.
10. **Show the owner the static build** before motion, in one message with the 1440 and 390 shots. Motion never rescues a layout they have not accepted. If they are away, record that it was not shown and continue; it is then the first item of the handover.

## 8. Motion and effects pass

`pipeline/MOTION-DIRECTION.md`: write `MOTION-SCORE.md`, build the first viewport and the set-piece, roll out section by section, review, cut what earned no beat. The Motion level comes from `DIRECTION.md`; the tool layer stays at 1. At Motion 0 this step is the state set only (hover, focus, press) and the score is three lines.

## 9. Verify, then hand over

```
node   scripts/qa-browser.mjs --dir .maverloom/final --out .maverloom/final/screenshots [--waivers .maverloom/waivers.json]    # or --url <dev server>
node   scripts/copy-lint.mjs .maverloom/final
node   scripts/device-check.mjs .maverloom/final --emulate        # throttled phone-sized run: a proxy
node   scripts/device-check.mjs .maverloom/final                  # the real thing: prints a QR code for the owner's phone
python scripts/validate-tokens.py <tokens file>
python scripts/check-contrast.py  <tokens file>
node   scripts/ref-shot.mjs .maverloom/final/index.html --out .maverloom/final/screenshots/strips --name home [--mobile]     # scroll strip of your own page, for reading the motion as a sequence
python scripts/pair-shots.py --out .maverloom/final/screenshots/bar-home.png <bar reference> <final hero shot>              # the build beside the bar
```

Run them in this order: QA and copy lint (fix), tokens and contrast, emulated device, strips and the bar pairing, then the real device. A small-tier worker (`task-runner`) runs each command and returns the failing lines; fixes go to a build-tier worker in one batch per round.

- **Fix rounds are bounded:** three rounds of run, fix, re-run. What still fails after the third is either fixed by a change of design, or waived.
- **Waivers:** one entry per finding in `.maverloom/waivers.json` (`page`, `match`, a reason of a full sentence). More than five means the design has a problem, not the checker. Waivers are listed in the handover. Never hide something from a check, and never edit a check to pass.
- **Real device.** Ask the owner to scan the code from `device-check.mjs`, scroll each page once and tap "Send report". Read the saved reports (`.maverloom/device/`). Until a device report exists, the handover says "not run on a real device", whatever the emulation showed.
- **Checks no script does:** a keyboard-only pass through every pinned scene, 200% zoom, a screen reader on the main path. Say which were done.

Read the screenshots: desktop, mobile, reduced motion, no JavaScript.

Definition of done:

- [ ] `gate-check.py --implementing` passed before the build began.
- [ ] Matches the approved direction; every Locked item in `STATE.md` is present, no Rejected item is.
- [ ] Real content, or every placeholder marked; assumed facts and stand-in images listed.
- [ ] All states designed; mobile recomposed; first screen contract met.
- [ ] `MOTION-SCORE.md` exists and every animated section names its beat; reduced-motion and no-JS states are complete pages.
- [ ] QA, copy lint and device emulation pass, or each remaining finding has a waiver.
- [ ] The first screen was set beside a bar reference (`pipeline/RESEARCH.md` R4); the gaps in level that remain are listed.
- [ ] A real-device report exists, or its absence is stated.
- [ ] Every item in the `STATE.md` feedback inbox is closed with a shot that proves it, or listed as open.
- [ ] Adaptation record for every deviation from the profile (`<profile>/PRINCIPLES.md`, Brand medium or high only), project-local by default.
- [ ] Journal closed and `Learnings.md` updated (`pipeline/JOURNAL.md`).
- [ ] `STATE.md` updated: phase, files, critique passes, "Not checked".

## The handover

One message, in this order: what was built and where; what the owner should look at first; assumed facts; stand-in assets; waivers; known gaps from the critique loop and the bar pass; what was not checked (real device, keyboard pass, zoom, screen reader: each named). Every number carries the command that produced it, or the word "judged".

Then show the owner. Changes they ask for go into the feedback inbox in `STATE.md` and are applied; a change of direction reopens the feedback loop for that part.

Related: [[pipeline/MOTION-DIRECTION]], [[pipeline/MOBILE-RECOMPOSITION]], [[pipeline/ANTI-PATTERNS]]. Up: [[00-Index]]
