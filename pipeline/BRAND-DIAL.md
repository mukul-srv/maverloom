# The Brand dial

How much of the active profile goes into a design. Four levels, set explicitly. It is never guessed from the wording of a request.

## Setting it

| Where | How | Wins over |
|---|---|---|
| The request | `/maverloom --brand high  a portfolio for ...` (also accepted in words: "brand high", "brand: none") | everything below |
| The project | `brand:` in `.maverloom/STATE.md`, written the first time it is set | the default |
| The default | `maverloom brand <level>` writes `defaultBrand` to `~/.maverloom/config.json` | asking |
| Not set anywhere | intake asks once (question C1), showing the four rows of "What you get" below | |

No profile trained: the level is `none` and nothing is asked.

Phrases such as "my style" or "make it feel like me" do **not** set the level. If one appears and no level is set, ask C1; do not infer.

Other flags read the same way: `--motion 0|1|2|3` (`pipeline/MOTION-DIRECTION.md` section 2), `--profile <name>` (use that profile for this project).

## What you get

| | **none** | **low** | **medium** | **high** |
|---|---|---|---|---|
| In one line | A design that owes the profile nothing | A new identity for this project that thinks the way the owner thinks | A sibling of the owner's brand: same family, different person | The owner's brand, extended to something it has not done before |
| Someone who knows the owner's work would say | "I could not tell whose this is" | "Not their look, but I can see why they like it" | "This is related to theirs" | "This is theirs", with the logo covered |

## What each level reads from the profile

| Profile file | none | low | medium | high |
|---|---|---|---|---|
| `TASTE-PROFILE.md`: "What they refuse" | no | yes | yes | yes |
| `TASTE-PROFILE.md`: "Favourites that travel" | no | yes | yes | yes |
| `TASTE-PROFILE.md`: the rest, and "At each brand level" | no | no | yes | yes |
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
| **Signature moves** | none | none of the moves themselves; exactly two "favourites that travel", restated in the project's language and named in `CONCEPT.md` | exactly one per page, at the one beat where it earns its place | they are the structure of the page; at least two, each with a role |
| **Imagery, texture, illustration** | the project's | the project's | the profile's line and texture habits, applied to the project's own subject matter | the profile's world |
| **Character** (if the profile has one) | never | never | absent unless asked; then one cameo in the whole site | present, at the presence set by intake C4 |
| **Motion** | from the concept and the Motion dial | from the concept and the Motion dial | the profile's ease family and small habits (hover, press, reveal); set-pieces are the project's | the profile's motion habits and set-piece vocabulary |
| **The refuse list** | general anti-patterns only | applied | applied | applied |
| **Research** (step 3) | web only | web only | web first; the profile's references supply up to half of the principle cards | the profile's references first; the web is searched for technique, and for what the profile has not done yet |
| **The five mockups** | five different identities | five different identities; each brief says where the two favourites live | five members of one family: shared tokens and type, different composition, signature and motion | five extensions: each contains one move with no row in `FAMILIARITY.md` |
| **The outside-envelope direction** (surprise budget) | by Ambition, measured against the research board | by Ambition, measured against the research board | one of the five is built at `low` and labelled | one of the five is built at `medium` and labelled |
| **Check before showing** | swap test (`ANTI-PATTERNS.md`) | swap test, and none of the profile's surface is present | covers test: hide the signature move; the page must still stand as a design | covers test: hide the logo and the character; it must still be recognisable, and must not be a replay of a past project |
| **What it writes back** | nothing. The profile is neither read nor written | reactions at the gate, as rows in `TASTE-MODEL.md` | reactions, and the signature used in `FAMILIARITY.md` | reactions, and every motif used in `FAMILIARITY.md` |

`none` is the right level for client work whose reactions are the client's, not the owner's.

## Per-profile detail

The table above is the contract. A trained profile makes it concrete in its own `TASTE-PROFILE.md`, section "At each brand level": which two favourites `low` lends, which single signature `medium` usually takes, and what `high` must always include. Training writes that section; the owner corrects it.

## Changing the level on a running project

It is a change of direction, not a tweak. Record the request in `STATE.md`, say in two lines what will be added and removed, then:

- before the gate is approved: re-derive `DIRECTION.md` and rebuild the briefs (step 4);
- after approval: confirm with the owner first, because locked items may no longer hold.

## Record

`STATE.md`: `brand: none | low | medium | high` and `brand_source: flag | project | default | asked`. `DIRECTION.md`: the same level, the favourites lent or the signature chosen.
