---
tags: [maverloom, pipeline]
summary: "Training a profile from references"
---
# Taste training: learning an identity from a body of references


The aim is understanding, not imitation. A trained profile lets the skill answer "what would they want here?" for a brief the references never covered, and say where a project should step outside the profile.

## When to run

- `maverloom train <folder> --name <name>`, or "train on this folder": a new identity, or new references for an existing one. Fifteen references is the floor; under forty, mark every conclusion low confidence.
- After a batch of new references, or after three or more projects' worth of reactions, to refresh the profile.
- Never from one image, one site or one reaction: those go to the project's research board or to `<profile>/TASTE-MODEL.md` as a single entry.

## Where a profile lives

`~/.maverloom/profiles/<name>/`, created by `maverloom train <folder> --name <name>` from `templates/profile/`: `inspiration/` (evidence), `brand/` (what was learned), `tokens/` (values), `assets/` (a character, if there is one), plus `TASTE-PROFILE.md`, `TASTE-MODEL.md`, `PRINCIPLES.md`, `DECISIONS.md`, `FAMILIARITY.md`. The active profile is named in `~/.maverloom/config.json`. Profiles never read from or write to each other, and nothing in a profile is ever written back into the skill folder.

## Steps

| # | Step | How | Output |
|---|---|---|---|
| T1 | **Inventory.** Every file gets an ID by category; duplicates found. | `python scripts/build_inventory.py <folder> <profile>/inspiration` | `INVENTORY.csv`, contact sheets |
| T2 | **See everything.** The conductor reads every contact sheet. Videos become frame grids. | `python scripts/make_dense_frames.py <profile>/inspiration` (16 frames each) | `frames/dense/` |
| T3 | **Deep pass.** One row per reference at full resolution: what it is, composition, type roles, colour, imagery method, texture, interaction, what is distinctive, reuse scope (global, conditional, one-off), confidence. Up to four `reference-curator` workers, each on a disjoint slice. | agents | `deep/DEEP_*.tsv` |
| T4 | **Motion pass.** One row per video: what moves, trigger, motion type, order, whether text moves, intensity 1 to 5, the reusable principle. State what frames cannot show. | agents | `deep/MOTION_PASS_*.tsv` |
| T5 | **Cluster.** Count tags; name clusters by what recurs, with reference IDs. Write what the set does *not* show, and its contradictions (loud collage next to quiet product UI is two contexts, not a conflict to average). | conductor (Opus), `scripts/ref_stats.py` | `ANALYSIS.md`, `CONTRADICTIONS.md` |
| T6 | **Climb the ladder.** For each cluster: surface (what it looks like), structure (how it is built), intent (what it makes someone feel or do). Only structure and intent become principles; surface is recorded to be avoided as a default. | `pipeline/CREATIVE-ENGINE.md` A | principle list with evidence |
| T7 | **Ask the owner.** Show the clusters in plain words and ask what is wrong, what is missing and what they actively dislike. A stated like or dislike outranks any count. | chat | confirmed entries |
| T8 | **Write the profile.** One page: `TASTE-PROFILE.md` (format below). Then the supporting documents only where the evidence supports them: principles, colour, type, motion character, character rules. Every line carries a tag: CONFIRMED, OBSERVED, INFERRED, PROPOSED. | conductor | `TASTE-PROFILE.md`, `brand/` documents |
| T9 | **Values.** Sample colours from the references where possible (say which were sampled and which chosen by eye); pick faces by role, not by copying a named commercial font; write tokens; run the validators. | `validate-tokens.py`, `check-contrast.py` | `tokens/` |
| T10 | **Prove it.** Build the brand kit page and two or three small pieces in different contexts (a story page, a tool screen, a landing section). If a stranger could swap in an unrelated brand and nothing breaks, the profile is a template, not an identity. | `build_brand_kit.py <profile>`, `qa-browser.mjs` | `<profile>/brand-kit/` |
| T11 | **Keep learning.** Every reaction at a gate becomes one `<profile>/TASTE-MODEL.md` entry: the principle responded to, the evidence, confidence, scope. Re-run T5 to T8 when the entries start contradicting the profile. | feedback loop | `<profile>/TASTE-MODEL.md` |

## `TASTE-PROFILE.md` format

```
# Taste profile: <name>      trained on: <n references, date>      status: <VALIDATING/APPROVED>
## In one paragraph            who this is, in plain words
## What they reach for         6 to 10 principles (structure and intent), each with evidence IDs and confidence
## What they refuse            stated dislikes first, then observed absences (marked as weaker)
## Signature moves             the few things that make work recognisably theirs
## Favourites that travel      3 to 6 principles safe to lend to a design that is not theirs, with what must NOT travel (surface motifs)
## Dials and their usual range temperature, density, motion, play, ambition
## Where to step outside       what the profile over-represents; what a surprise should test
## Open questions
```

## Rules

- References are evidence. Nothing is traced, and no reference's artwork, characters, copy or brand assets enter a profile or a build.
- A characteristic seen in fewer than three references is a one-off unless the owner confirms it.
- Trends found by web research are never written into a profile. Only the owner's references and reactions are.
- A character the owner supplies is theirs to extend: study its construction, redraw it in new poses by the same recipe, keep new poses flagged until the owner has seen them. If a character is inspired by an existing property, new art follows the owner's sheets, never the source property.
- Say what was not seen. A profile that hides its thin spots produces confident wrong work.

Related: [[pipeline/BRAND-DIAL]]. Up: [[00-Index]]
