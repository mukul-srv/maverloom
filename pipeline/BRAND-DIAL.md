---
tags: [maverloom, pipeline]
summary: "Brand none/low/medium/high: what each reads and does"
---
# The Brand dial

How much of the active profile goes into a design. Four levels, set explicitly. It is never guessed from the wording of a request.

## Setting it

| Where | How | Wins over |
|---|---|---|
| The request | `/maverloom --brand high  a portfolio for ...` (also accepted in words: "brand high", "brand: none") | everything below |
| The project | `brand:` in `.maverloom/STATE.md`, written the first time it is set | the default |
| The default | `maverloom brand <level>` writes `defaultBrand` to `~/.maverloom/config.json` | asking |
| Not set anywhere | intake asks once (question C1): four options, the recommended level first, each described for this project | |

No profile trained: the level is `none` and nothing is asked.

Phrases such as "my style" or "make it feel like me" do **not** set the level. If one appears and no level is set, ask C1; do not infer.

## The recommendation

When the level has to be asked, recommend one. The owner still chooses; a recommendation is never applied silently.

| What the project is | Recommend | Because |
|---|---|---|
| Work for a client or another organisation, whose reactions are theirs | `none` | the profile should neither shape it nor learn from it |
| A product or tool with its own audience and no need to look like the owner | `low` | it gains the owner's thinking and keeps its own face |
| A side project, sub-brand or sibling of something the owner already has | `medium` | it should feel related without being the same thing |
| The owner's own site, portfolio, or anything published under their name | `high` | it is the identity |

Evidence can move the recommendation one step, and the reason is said aloud: earlier reactions in the project's `STATE.md` (the direction they liked most was the one furthest from their identity: one step down), a row in the profile's `TASTE-MODEL.md` scoped to this kind of work, or a requirement in the project's own documents that the profile's surface would break (a calm tool for newcomers: not above `medium`).

Each of the four options is described in terms of this project: the principles that would be fitted and the job each would do, the tokens and faces, the signature move, whether the character appears.

Other flags read the same way: `--motion 0|1|2|3` (`pipeline/MOTION-DIRECTION.md` section 2), `--profile <name>` (use that profile for this project).

## What you get

| | **none** | **low** | **medium** | **high** |
|---|---|---|---|---|
| In one line | A design that owes the profile nothing | A new identity for this project, built on every principle of the owner's that the job can use | A sibling of the owner's brand: same family, different person | The owner's brand, extended to something it has not done before |
| Someone who knows the owner's work would say | "I could not tell whose this is" | "Not their look, but I can see why they like it" | "This is related to theirs" | "This is theirs", with the logo covered |

## What each level reads from the profile

| Profile file | none | low | medium | high |
|---|---|---|---|---|
| `TASTE-PROFILE.md`: "What they refuse" | no | yes | yes | yes |
| `TASTE-PROFILE.md`: "What they reach for" (principles), "Favourites that travel", "At each brand level" | no | yes | yes | yes |
| `TASTE-PROFILE.md`: the rest (signature moves, dials, where to step outside) | no | no | yes | yes |
| `PRINCIPLES.md` (invariants, dials) | no | no | yes | yes |
| `brand/COLOR.md`, `brand/TYPE.md`, `tokens/` | no | no | yes | yes |
| `brand/GRAMMAR.md` (composition, texture, imagery habits) | no | no | yes | yes |
| `brand/MOTION.md` | no | no | ease family and micro-interactions only | yes |
| `brand/CHARACTER.md` and the character's art | no | no | only if a cameo is asked for | yes |
| `FAMILIARITY.md`, `TASTE-MODEL.md`, the brand kit, `inspiration/` | no | no | `TASTE-MODEL.md` only | yes |
| Other documents listed in the profile's index | no | no | the ones the project touches | yes |

Do not read a file the level says "no" to. What is not read cannot leak in.

## What each level does, part by part

| Part | none | low | medium | high |
|---|---|---|---|---|
| **Tokens** | the project's own, from the starter set | the project's own, from the starter set | the profile's `tokens.css` as the base, plus a project layer | the profile's `tokens.css`, unchanged |
| **Colour** | from the concept and the research board | from the concept and the research board | the profile's grounds and ink; the accent is one of the profile's accent sets, or one project accent that passes `check-contrast.py` against them | the profile's palette and one of its accent sets |
| **Type** | chosen for the project | chosen for the project | the profile's type roles and faces; display treatment is the project's | the profile's faces and its display treatments |
| **Principles** ("what they reach for", "favourites that travel") | none | the fitted set (below): as many as the job can use, each restated in the project's language | the fitted set | the fitted set; the rest of the profile's principles stay available where the project justifies them |
| **Signature moves** (surface) | none | none | exactly one per page, at the one beat where it earns its place | they are the structure of the page; at least two, each with a role |
| **Imagery, texture, illustration** | the project's | the project's | the profile's line and texture habits, applied to the project's own subject matter | the profile's world |
| **Character** (if the profile has one) | never | never | absent unless asked; then one cameo in the whole site | present, at the presence set by intake C4 |
| **Motion** | from the concept and the Motion dial | from the concept and the Motion dial | the profile's ease family and small habits (hover, press, reveal); set-pieces are the project's | the profile's motion habits and set-piece vocabulary |
| **The refuse list** | general anti-patterns only | applied | applied | applied |
| **Research** (step 3) | web only | web only | web first; the profile's references supply up to half of the principle cards | the profile's references first; the web is searched for technique, and for what the profile has not done yet |
| **The five mockups** | five different identities | five different identities; each brief says where each fitted principle does its job | five members of one family: shared tokens and type, different composition, signature and motion | five extensions: each contains one move with no row in `FAMILIARITY.md` |
| **The outside-envelope direction** (surprise budget) | by Ambition, measured against the research board | by Ambition, measured against the research board | one of the five is built at `low` and labelled | one of the five is built at `medium` and labelled |
| **Check before showing** | swap test (`ANTI-PATTERNS.md`) | swap test, and none of the profile's surface is present | covers test: hide the signature move; the page must still stand as a design | covers test: hide the logo and the character; it must still be recognisable, and must not be a replay of a past project |
| **What it writes back** | nothing. The profile is neither read nor written | reactions at the gate, as rows in `TASTE-MODEL.md` | reactions, and the signature used in `FAMILIARITY.md` | reactions, and every motif used in `FAMILIARITY.md` |

`none` is the right level for client work whose reactions are the client's, not the owner's.

## Fitting principles to the job

There is no fixed number. At `low`, `medium` and `high` the conductor derives the set of the profile's principles that this job can use: as many as align with the brief and make the design better, and no more. Candidates are the rows of "What they reach for" and "Favourites that travel" in `TASTE-PROFILE.md`.

Test each candidate against the brief and the fact sheet:

1. **Does it serve something the project needs?** The primary action, the audience, the content, or a requirement the project states. Name which.
2. **Does it conflict with any of those?** A principle that fights a stated requirement is left out, or bent with the reason written down.
3. **Where does it do its job?** Keep it only with a named job at a named place in the design ("structure shown: the source of every number is visible beside it, on the measurement panel"). No place, no principle.
4. **Can it be restated in the project's own language?** At `low`, a principle that is only recognisable through the profile's surface (its palette, faces, art, character) does not travel.

Write the result in `CONCEPT.md`: every principle kept, with its job and place, and every principle left out, with the reason. A brief can honestly fit one principle, or six.

What stops this becoming a kitchen sink: principles are structure and intent, never motifs; one focal point per viewport; one governing world, one accent, one type system; each kept principle has one job; at `low` none of the profile's surface enters, however many principles do.

## Per-profile detail

The table above is the contract. A trained profile makes it concrete in its own `TASTE-PROFILE.md`, section "At each brand level": which favourites tend to fit which kind of job at `low`, which single signature `medium` usually takes, and what `high` must always include. Training writes that section; the owner corrects it.

## Changing the level on a running project

It is a change of direction, not a tweak. Record the request in `STATE.md`, say in two lines what will be added and removed, then:

- before the gate is approved: re-derive `DIRECTION.md` and rebuild the briefs (step 4);
- after approval: confirm with the owner first, because locked items may no longer hold.

## Record

`STATE.md`: `brand: none | low | medium | high` and `brand_source: flag | project | default | asked`. `DIRECTION.md`: the same level, what was recommended and why, the principles fitted, the signature chosen. `CONCEPT.md`: the fitting table.

Related: [[pipeline/INTAKE]], [[pipeline/TASTE-TRAINING]]. Up: [[00-Index]]
