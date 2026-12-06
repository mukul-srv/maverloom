---
tags: [maverloom, pipeline]
summary: "Step 6: three, one, or final"
---
# Step 6. Feedback loop: five, then three, one, or final

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `REFINE-DIRECTION.md` (bolder, quieter, distil, delight), `VARIANTS.md`, `TASTE-MEMORY.md`.


## 1. Record first, verbatim

Before interpreting, write the reaction into `.maverloom/STATE.md` (template `templates/project/STATE.md`):

- **Rounds log:** date, what was shown, their exact words.
- **Locked:** anything they said to keep ("the fill-in-the-blank stays"). A locked item appears in every later mockup unchanged in kind.
- **Rejected:** anything they turned down, in their words. A rejected direction, motif or treatment is never proposed again in this project, in any round, renamed or not.
- **Preserved:** liked but not chosen. Kept for later rounds and other projects.
- **Open axes:** what the reaction did not settle (composition, type, palette, imagery, interaction, narrative, motion).

Then, if a profile is active, update `<profile>/TASTE-MODEL.md` by principle (which principle did they respond to?), scoped situational or project-local unless they say otherwise, and update `<profile>/FAMILIARITY.md`.

## 2. Route the reaction

| What they said | Next | Why |
|---|---|---|
| "This one. Build it." One direction, no changes of kind | **Final** (step 7) | Decision made |
| One direction, with changes ("this, but louder / with that type / less mascot") | **One** refined mockup | A single open question is answered fastest by one build |
| Elements from several ("the layers from 3, the playfulness of 5") | **Three** syntheses | A combination has more than one good composition; liking several ideas is not a brief to stack them |
| Two finalists, cannot choose | **Three**: each finalist pushed further, plus one that resolves the tension between them | Makes the trade-off visible |
| Likes none, but says what is missing | **Three** new directions aimed at the gap; rejected list grows | Enough signal to converge |
| Likes none and gives no signal | Ask one question ("what would have made you stop scrolling?"), then **three** | Do not burn a round on a guess |
| "Go straight to final" at any point | **Final**, using the best-supported direction they name. If they name none, ask which | They can always skip |
| Wants a wider look again | Another **five** (new research lane first) | Rare; costs the most |

If the reaction fits two rows, take the smaller round and say which question it answers.

**After a lean first gate** (`pipeline/MOCKUP-GATE.md`, "Round size") the owner has seen five first screens, not five pages. Whatever they pick is first **developed**: the one direction they name (two if they cannot choose between two) is built out to a full mockup, with their requested changes applied, one blind-critique pass and the bar pass, and shown again. Only a reaction to a developed mockup can route to final. Where the table says three, a lean project builds two.

## 3. What each round must be

**Three (convergence round).** Each mockup is a different *composition* of the locked items, not a recolour. The three differ from each other on at least two of the open axes and are identical on the locked ones. Each states: what it keeps (with the round-1 source), what it drops and why, its one governing world, one accent, one type system, and the role each kept idea plays at which beat. At most one may introduce a move they have not seen; none may reintroduce a rejected item.

**One (refinement round).** The chosen direction with the requested changes applied, carried further toward final fidelity: real content if it exists, the full first screen plus two more sections, and the direction's motion signature at its intended Motion level (`pipeline/MOTION-DIRECTION.md`). List every change made against their words, and anything asked for that was not done, with the reason.

**Final.** `pipeline/FINAL-BUILD.md`.

## 4. Files and checks

Round 1 lives in `mockups/m1..m5-<slug>/` with `compare.html`. Later rounds live beside it: `mockups/r<N><letter>-<slug>/` (for example `r2a-desk`, `r2b-print`, `r2c-ledger`, then `r3a-desk`), with `compare-r<N>.json` and `compare-r<N>.html`.

```
node scripts/qa-browser.mjs --dir .maverloom/mockups --out .maverloom/screenshots
python scripts/gate-check.py .maverloom --round <N>          # 1 or 3 mockups for rounds after the first (1, 2 or 3 when GATE.md says size: lean)
python scripts/build-compare.py .maverloom --round <N>
node scripts/qa-browser.mjs --dir .maverloom/mockups/<approved> --out .maverloom/evidence     # axe + 390 px + reduced motion + reflow
python scripts/check-contrast.py <tokens.json> > .maverloom/evidence/contrast.txt
node scripts/device-check.mjs .maverloom/mockups/<approved> --out .maverloom/evidence/device     # a real phone; --emulate does not count
python scripts/gate-check.py .maverloom --implementing       # only passes when GATE.md says approved AND the three evidence items exist
```

A skipped item needs a line in `GATE.md`: `waive: <qa|contrast|device> - <reason, 12+ characters>`; the owner's reason is printed in every later check. An existing app (`existing: yes`) also needs `screenshots/floor*.png`.

```
```

Present the compare page with trade-offs, unranked. Then stop and wait.

## 5. Limits

Default budget: the five, then up to two more rounds. If a third extra round would be needed, stop and say what is not converging (usually the brief, not the mockups) and ask whether to revisit `DIRECTION.md`. A change of direction after approval reopens the loop for the part that changed.

## 6. Failure modes

- **Averaging:** a "three" round that blends everything into three similar middles. Each must commit to one world.
- **Zombie:** a rejected idea returns under another name. Check the Rejected list before writing each brief.
- **Kitchen sink:** every liked element in one page.
- **Silent drop:** a locked item disappears, or a requested change is skipped without saying so.
- **Implied approval:** building the final on "looks good" about one detail. Approval is their words about the direction, recorded in `GATE.md`.

Related: [[pipeline/MOCKUP-GATE]], [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
