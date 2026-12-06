---
tags: [maverloom, pipeline]
summary: "Design journal and learnings: the loop that improves each run from past runs"
---
# The journal and the learnings loop

The journal is for the model, not the owner: write it dense, as `key: value` lines and short ids, no prose, no narrative, no explaining to a human; every line must save a later read. Every run writes a journal; every run starts by reading what past journals taught. Works at every Brand level, branded or not.

## Where it lives

`journalDir` in `~/.maverloom/config.json`: the owner's private notes folder (an Obsidian vault is fine). Default `~/.maverloom/journal/`. Never in this repo, never in a project's `.maverloom/`. Contents:

- `00-Index.md`: one line per run and per note below.
- `Learnings.md`: the distilled lessons, under 2.5 KB, one per line as `id|tag|scope|rule|src` (tag P process, C craft, T taste; scope all, existing, mascot, motion, landing, app; src = run ids, `xN` = confirmed in N runs). The only file read at intake.
- Scale rule: when `Learnings.md` passes 2.5 KB after merging, split it: `learnings/<scope>.md` per scope, and `Learnings.md` becomes a lookup `scope|file|apply-when` plus the `all` lessons. Intake then reads the lookup and only the scope files the project type needs. Other notes (path maps, choice ledgers) use the same shape: lookup table first, detail files behind it.
- `<Project>-Journal.md`: one per run. Steps, each choice with its reason, owner words verbatim, rejected items, agents, skills and tools used, cost (rounds lost and why), final outcome.

## Read (intake, step 1)

Read `<journalDir>/Learnings.md` only, before the interview. Apply each lesson that fits this project type and mark it in `FACTS.md` under "Lessons applied". Open a run journal only when a lesson links it and the job needs the detail. Missing file or folder: skip, say so in one line.

Brand gate: lessons tagged `P` and `C` apply at every level, including `none`. Lessons tagged `T` are owner preferences: read them only when Brand is not `none`, and at `low` only as far as the profile rule for that level allows.

## Write (as you go, and at close)

- At each owner gate, append to the run journal before building the next round: their words verbatim, the choice made, why.
- At approval of the design or the final build, distill: for each thing that cost a round, was rejected, or the owner praised, add or sharpen one line in `Learnings.md` in the format above.
- Merge duplicates, drop lessons a later run contradicted, keep the file under 2.5 KB (oldest weak lesson goes first). A lesson needs evidence from at least one run; a lesson confirmed in two runs is marked `(x2)`.
- `T` lessons never replace the profile rules: Brand `none` writes none; otherwise only the owner's own reactions update the profile (`pipeline/TASTE-TRAINING.md`), and the lesson links there.
- A lesson with no owner name, taste or asset in it, useful to anyone, may also go to the skill's own generic notes.

## Close

Every run ends with `maverloom close --project <Name> --score <0-10> --outcome "..."` (`pipeline/ref/WORKERS.md`, "Closing a run"): one `close:` line with the score, outcome, workers, replacements, violations and tokens. Distill lessons into `Learnings.md` after it.

## Check before handover

- [ ] Run journal is current to the last gate.
- [ ] `Learnings.md` updated at close, still under 2.5 KB, each line has evidence.
- [ ] Every lesson read at intake was applied or marked not relevant.

Related: [[pipeline/INTAKE]], [[pipeline/FEEDBACK-LOOP]], [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
