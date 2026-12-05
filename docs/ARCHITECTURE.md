# How Maverloom is put together

## Three places

| Place | Holds | Who writes it |
|---|---|---|
| **Skill home** (this repository, linked into your agent's skills folder, for example `~/.claude/skills/maverloom`) | the conductor `SKILL.md`, the pipeline documents, the craft reference, scripts, templates, the motion kit, agent definitions | maintainers and the upstream sync. Never a project or a profile |
| **User home** (`~/.maverloom/`, or `MAVERLOOM_HOME`) | `config.json` (skill home path, active profile, default Brand level), `profiles/`, `vendor/` (GSAP, Lenis) | the CLI and training |
| **Project dossier** (`<project>/.maverloom/`) | `STATE.md`, direction, research, concept, mockups, gate record, motion score | the conductor during a project |

The split is what makes the system exportable: the method is public, a taste profile is personal, a project's decisions belong to the project.

## The conductor

`SKILL.md` is deliberately short. It holds the pipeline table, the flags, the rules that apply at every step and the list of workers. Each step's detail lives in one document under `pipeline/`, read only when that step is reached, so the context spent on any one turn stays small.

```
intake -> references -> research -> concept -> five mockups -> feedback loop -> final build -> motion -> verify
                                                   ^                |
                                                   +-- three / one --+
```

State is a file, not memory: `.maverloom/STATE.md` records the phase, what is locked, what is rejected and every round's verbatim reaction. A new session reads it and resumes.

## Three kinds of helper

- **Worker agents** (`agents/`): narrow jobs run in parallel with their own context, such as one research lane, one mockup build, one blind read of a set of screenshots, or one slice of a training pass. The conductor writes the brief and reads the summary.
- **The craft reference** (`craft/`): the working knowledge for each discipline, opened one section at a time. See the next section.
- **Scripts** (`scripts/`): everything that can be checked mechanically is. The gate check refuses a final build without a recorded approval. The QA script loads each page six ways (desktop, phone, 320px, reduced motion, no JavaScript, and no WebGL when the page uses it) and fails on hidden text, reveals that never fire, blank visuals and blown weight budgets. The copy lint fails placeholder residue, vague actions and unmarked proof. The device check serves the pages to a real phone and records frame times.

## The craft reference and how it stays current

Earlier versions installed about 230 third-party skills next to the conductor. Every installed skill adds its description to every agent session, and loading one brings its whole text, so most of the token cost was spent on things a given step never used. Now nothing but Maverloom is installed. The same material lives in `craft/` and is read a section at a time, at the step that needs it.

The text is not rewritten. Those skills were tuned by use, so their wording, numbers and code are carried over as written. Each craft document is defined by a **recipe** (`craft/recipes/<NAME>.json`): which sections of which upstream files it is made of (selected by heading, not line number), which lines are left out (frontmatter, a source's own kit names, instructions to act without asking), and which short "In Maverloom:" notes are added where a source and the pipeline disagree. `scripts/build-craft.mjs` builds every document, `craft/INDEX.md` and the group maps from the recipes; a large document is written as a map plus one note per section in `craft/notes/` (`scripts/lib/vault.mjs`).

Because the build is mechanical, updates are automatic:

1. `.github/workflows/sync.yml` runs daily. `scripts/sync-upstream.mjs` asks GitHub for the head commit of every source in `library/sources.json`, fetches each one (text only; nothing from upstream is executed), and rebuilds.
2. If the result is clean, it commits the rebuilt documents and the new pins to `main`.
3. If something needs a person, it pushes a branch and opens a pull request instead. That happens when a recipe no longer resolves (upstream restructured a file; its craft document is left as it was), when upstream added a skill no recipe uses, or when an added line matches a risk pattern: telling the reader to ignore instructions or act without asking, piping a download into a shell, a destructive command, publishing, hook declarations, long encoded blobs.

The scan exists because text that enters a skill is read by an agent as guidance. An upstream repository is someone else's account; a careless or hostile change there should not reach every installed copy unread.

Users get the result with `maverloom update` (a git checkout) or by running the `npx` install again.

## Research, the bar and the shelf

Research runs in three passes on three tiers: a small-tier sweep lists candidates from winners lists, GitHub and shot searches; build-tier scouts open the live pages in a real browser and capture them; the strongest get an eight-line teardown. Quotas scale with the Ambition dial. The conductor then writes "the bar" (what the best do, and what the ordinary version of this project looks like). Briefs must say how they clear it, and a blind critic reads the build beside a bar reference at Ambition 2 or 3. Opened references are appended to `~/.maverloom/shelf/<category>.md`: public work only, never the owner's taste and never project data.

## Round size

`--lean`, `size:` in a project's `STATE.md`, or `defaultSize` in the config (`maverloom lean on`). Lean builds the five directions as first screens with machine checks only and develops what the owner picks. `gate-check.py` reads `size: lean` from `GATE.md` and then accepts one, two or three mockups in later rounds.

## Carried runtime files

Some upstream skills ship code their documents rely on. `craft/recipes/_files.json` lists such files; `build-craft.mjs` copies them byte for byte into `runtime/`, and `check-craft.mjs` verifies they exist. Because they are code, the daily sync never commits a change to one straight to main: it always opens a pull request.

## Connectors

Claude Code can scope an MCP server to one subagent through `mcpServers` in the agent's frontmatter: it connects when the agent starts and disconnects when it finishes. `maverloom mcp add` stores a remote server in `~/.maverloom/config.json` and writes it into the installed copy of `inspiration-scout` only (with `mcp__<name>__*` added to its tools); `install` and `update` apply it again. The repository's own agent file never contains a connector. Not verified here: a connector that needs an interactive sign-in from inside a subagent.

## Model tiers

Each worker agent belongs to one of three tiers: think (concept, briefs, triage), build (everything that produces or reads a page) and small (script runs, file chores, lookups). The agent files carry the defaults (opus, sonnet, haiku). `maverloom models` stores an override in `~/.maverloom/config.json` and rewrites the `model:` line of the installed copies; `install` and `update` apply it again. The conductor's rules in `SKILL.md` forbid the think tier from writing page code and require implementation and chores to be handed to the lower tiers, so cost follows the kind of work and not the model the session happens to be on.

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
- **An explicit Brand level.** How much of a profile enters a design is a four-step flag with a written contract per level (`pipeline/BRAND-DIAL.md`), not an inference from phrasing. A level also limits which profile files are read: what is not read cannot leak in.
- **Bounded self-correction.** A blind critic that sees only screenshots lists gaps before the owner sees anything; two passes at most, no scores, no ranking.
- **No binaries, no code libraries.** No font, image, or library is stored here; GSAP and Lenis are fetched from npm. Upstream skill text is carried in `craft/` under its authors' licences (`craft/NOTICE.md`).

## Extending

- A new pipeline step: one document in `pipeline/`, one row in the `SKILL.md` table.
- A new worker: one file in `agents/`, one row in the workers table. Keep the `description` free of `: ` so the frontmatter stays valid YAML.
- A new upstream source: one entry in `library/sources.json` with a full commit hash and its licence, recipes for the parts worth carrying, an entry in `craft/recipes/_ignored.json` for each skill left out, and its notice in `craft/NOTICE.md`.
- A change to a craft document: edit its recipe, never the generated file; then `node scripts/build-craft.mjs --upstream <checkout root>`.
- A new QA check: `scripts/qa-browser.mjs`, with an opt-out attribute if it can produce false positives.
