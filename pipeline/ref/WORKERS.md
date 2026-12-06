---
tags: [maverloom, workers]
summary: "Model tiers and which worker does what"
---
Up: [[00-Index]]

## Models: who thinks, who builds, who fetches

Three tiers, so the largest model is spent only where it changes the outcome. This is a rule, not a preference.

| Tier | Default | Does | Never does |
|---|---|---|---|
| **think** | opus | the concept, the five briefs, principle selection, triage of critique, rulings on conflicts, deciding the round size | writing or editing HTML, CSS, JavaScript, shaders, tokens or any page code; running checks; fixing QA findings |
| **build** | sonnet | mockups, the final build, motion, tokens and components, research lanes, reference study, blind critique | choosing the direction; rewriting a brief it was given |
| **small** | haiku | running a script and reporting it, screenshots, file moves and renames, checking paths and links, licence and version lookups, deduplicating findings, summaries | anything that needs design judgement or page code |

- **Every implementation task goes to a build worker.** If this session itself is running on the think-tier model, you (the conductor) do not write page code either: you write the brief and hand it to `visual-systems-designer` or `motion-specialist`. A one-line fix is still a build task; batch small fixes into one hand-off.
- **Every chore goes to a small worker** (`task-runner`, `reference-researcher`, `qa-synthesizer`): do not spend a build or think turn on running `qa-browser.mjs` and reading its output when a small worker can run it and return the failing lines.
- **Use the think tier once per phase, not per file:** one `brand-strategist` call writes the concept and all five briefs; one call triages a round's critiques. Give it documents to read, not screenshots to describe.
- Workers are spawned with their own agent type, never as a general agent that inherits this session's model.
- The owner can change the tiers: `maverloom models think=<model> build=<model> small=<model>` (stored in `~/.maverloom/config.json`, applied to the installed agents), or `maverloom models reset`. On a small plan, `maverloom models think=sonnet` runs the whole pipeline without the largest model. Follow whatever is configured; do not upgrade a worker's model on your own.

## Workers

`agents/`, installed by `maverloom install`; at most three at once. Give each worker the path of the one craft file it needs.

| Agent | Tier | Use |
|---|---|---|
| brand-strategist | think | step 4: principle cards, concept, the five briefs, distinctness check; triage of a round's critique |
| inspiration-scout | build | step 3: one or two research lanes each: opens the live pages, captures, writes board rows and teardowns |
| visual-systems-designer | build | steps 5 to 7: builds a mockup or screen to its brief |
| blind-critic | build | steps 5 to 8: reads the shots of one design with no context and lists gaps |
| motion-specialist | build | step 8: builds and reviews motion against `MOTION-SCORE.md` |
| asset-scout | build | assets with licences, `.maverloom/ASSETS.md` |
| design-systems-engineer | build | tokens, components, validation scripts |
| reference-curator | build | taste training: deep pass and motion pass over references |
| reference-researcher | small | step 3: the candidate sweep (winners lists, GitHub and shot searches); repo, licence and version metadata |
| qa-synthesizer | small | dedupe and triage review findings |
| task-runner | small | run a script and report it, capture shots, move files, check links |

## Audit after each worker

Before spawning a worker the conductor runs `node scripts/agent-guard.mjs snapshot`; when it returns, `diff <agent> --revert` and `audit <agent> [worker transcript.jsonl]` (shell calls only, nothing added to the worker's prompt). `diff` compares project files before and after, so it also catches Bash writes. `audit` checks every tool call against `agents/policy.json` (argument schema, write scope), appends the calls to `.maverloom/trace/tool-calls.jsonl`, and totals the worker's tokens. Exit 1 = violation (`--revert` already undid file damage): tell the owner.

`audit` also prints `LOOP` (the same call three or more times) or `NO-REPORT` (the worker ended without a final message) followed by `REPLACE`: spawn a fresh worker with the same brief and the changed-file list; never nudge the old one. Dev servers are started with `maverloom serve <command>` so the run owns them; a server started any other way is the conductor's to stop. Details: `docs/AGENT-GUARD.md`.

## Closing a run

`maverloom close --project <Name> --score <0-10> --outcome "<what shipped, what is open>"` (owner's score, in their words if given): stops the servers `serve` started, totals tokens, worker replacements and violations since the last close from the trace, and appends one `close:` line to `<journalDir>/<Name>-Journal.md`. Run it at every run end and section end; a run without it is not closed.
