# How Maverloom is put together

## Three places

| Place | Holds | Who writes it |
|---|---|---|
| **Skill home** (this repository, linked into `~/.claude/skills/maverloom`) | the conductor `SKILL.md`, the pipeline documents, scripts, templates, the motion kit, agent definitions, the library manifest | maintainers. Never a project or a profile |
| **User home** (`~/.maverloom/`, or `MAVERLOOM_HOME`) | `config.json` (skill home path, active profile), `profiles/`, `vendor/` (GSAP, Lenis), `library/` (cloned upstream skills) | the CLI and training |
| **Project dossier** (`<project>/.maverloom/`) | `STATE.md`, direction, research, concept, mockups, gate record, motion score | the conductor during a project |

The split is what makes the system exportable: the method is public, a taste profile is personal, a project's decisions belong to the project.

## The conductor

`SKILL.md` is deliberately short. It holds the pipeline table, the two voices, the rules that apply at every step and the routing table. Each step's detail lives in one document under `pipeline/`, read only when that step is reached, so the context spent on any one turn stays small.

```
intake -> references -> research -> concept -> five mockups -> feedback loop -> final build -> motion -> verify
                                                   ^                |
                                                   +-- three / one --+
```

State is a file, not memory: `.maverloom/STATE.md` records the phase, what is locked, what is rejected and every round's verbatim reaction. A new session reads it and resumes.

## Three kinds of helper

- **Worker agents** (`agents/`): narrow jobs run in parallel with their own context, such as one research lane, one mockup build, or one slice of a training pass. The conductor writes the brief and reads the summary.
- **Specialist skills** (the library): other authors' open-source skills for GSAP, three.js, motion review, critique, accessibility and many single effects. `library/sources.json` pins each source to a commit; `maverloom library` clones them outside this repository and links them. `library/INDEX.md` holds the rules that bind them: the owner, the project state and the gate always outrank a specialist.
- **Scripts** (`scripts/`): everything that can be checked mechanically is. The gate check refuses a final build without a recorded approval. The QA script loads each page five ways and fails on hidden text under reduced motion or with JavaScript off.

## Tokens

`design-tokens.json` has raw `primitive` values and `semantic` roles: a `common` block plus one block per theme with identical keys. `accent-sets` are per-project accents, each marked `ui` (may be a border, large text or focus ring) or `ground` (a fill with a label on it, never text). `ease-families` remap the two main easing roles. `validate-tokens.py` checks the structure and generates `tokens.css` with `[data-theme]`, `[data-accent]` and `[data-ease]` selectors; `check-contrast.py` measures every declared pair and every accent set.

A project never edits a profile's tokens. It adds its own layer on top.

## Motion kit

`runtime/motion/maverloom-motion.js` reads `data-ml` attributes and the motion tokens and builds GSAP animations. Its contract: the stylesheet never hides content. Every hidden-until-animated state is set by script inside a `prefers-reduced-motion: no-preference` media query, so a visitor with reduced motion, no JavaScript or a failed script gets the complete page. Authored scenes use `ML.scene(el, timeline => ...)`, pinned on wide screens and unpinned at half length on small ones.

`maverloom kit .maverloom` copies the kit, the vendored libraries and the active profile's `tokens.css` next to a project's mockups so each mockup is a self-contained static page.

## Design decisions worth knowing

- **Unranked comparison.** The conductor chooses the size of the next round; the owner chooses the direction. An agent that ranks its own work converges on its own habits.
- **Principles, not artifacts.** Taste is stored as transferable principles with confidence and scope. "Liked the draggable photos" becomes "things the visitor can handle", which can inform a design with no photos in it.
- **A surprise budget.** At least one of every five directions sits outside the owner's taste envelope, labelled as such, so a profile widens over time instead of narrowing.
- **Familiarity ledger.** Motif use is counted across projects; a motif used three times needs a reason to appear again.
- **Nothing bundled.** No third-party skill, library, font or image is stored in this repository. They are fetched from their sources at pinned versions under their own licences.

## Extending

- A new pipeline step: one document in `pipeline/`, one row in the `SKILL.md` table.
- A new worker: one file in `agents/`, one row in the workers table. Keep the `description` free of `: ` so the frontmatter stays valid YAML.
- A new upstream source: one entry in `library/sources.json` with a full commit hash, after scanning it for hooks, scripts and instructions that grant autonomy; one row in the trigger map.
- A new QA check: `scripts/qa-browser.mjs`, with an opt-out attribute if it can produce false positives.
