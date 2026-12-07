<p align="center">
  <img src="media/banner.gif" width="736" alt="The word MAVERLOOM woven row by row into a blue and red Jacquard cloth, with one dark thread that refuses the pattern.">
</p>

<p align="center">
  A trainable design skill for coding agents. One skill runs a full design pipeline, carries its own craft reference for every discipline it needs, and learns your taste from your own references.
</p>

<p align="center">
  Written in the open <a href="https://agentskills.io">Agent Skills</a> format: Claude Code, Codex, Cursor, Gemini CLI, OpenCode and any other agent that reads a <code>SKILL.md</code>.
</p>

<p align="center">
  <a href="https://github.com/mukul-srv/maverloom/actions/workflows/check.yml"><img src="https://github.com/mukul-srv/maverloom/actions/workflows/check.yml/badge.svg" alt="check workflow status"></a>
  <a href="https://github.com/mukul-srv/maverloom/actions/workflows/sync.yml"><img src="https://github.com/mukul-srv/maverloom/actions/workflows/sync.yml/badge.svg" alt="upstream sync workflow status"></a>
  <a href="https://www.npmjs.com/package/maverloom"><img src="https://img.shields.io/npm/v/maverloom.svg" alt="maverloom on npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-blue.svg" alt="licence: MIT"></a>
</p>

```
/maverloom  design a portfolio for a ceramics studio
```

## Install

Needs Node 18+ and git. Python 3 is needed for the token, gate and training scripts.

```
npx maverloom install
```

or install the command once and keep it: `npm install -g maverloom`, then `maverloom install`. The newest commit, ahead of the npm release: `npx --yes github:mukul-srv/maverloom install`.

Or, to keep a checkout you can update with `git pull`:

```
git clone https://github.com/mukul-srv/maverloom.git
cd maverloom
node bin/maverloom.mjs install
```

<p align="center">
  <img src="media/installer.gif" width="632" alt="The installer weaving its tapestry in a terminal, then listing the linked skill, the eleven copied agents, the craft reference and the next step.">
</p>

The installer weaves a Jacquard tapestry in your terminal while it sets up the skill and, for Claude Code, links it and copies eleven worker agents into `~/.claude` (other agents: one more line, [below](#use-it-with-your-agent)). Every install gets its own colourway, border and cloth number.

<p align="center">
  <img src="media/colourways.png" width="662" alt="Seven woven cloths with the word MAVERLOOM, one for each colourway: indigo and madder, moss and saffron, charcoal and bone, plum and brass, teal and copper, oxblood and oat, woad and ochre.">
</p>

<details>
<summary>More about the installer</summary>

The Jacquard loom ran on punch cards and was the first programmable machine, so the installer strings its warp across your terminal, reads the cards, and weaves the name into true-colour cloth, row by row. One thread, the maverick, refuses the pattern, cuts across it, and leaves the cloth to underline what to do next.

It plays in full the first time and briefly after that; `maverloom weave` replays it. Terminals without true colour get 256 colours, narrow ones a small woven band, and pipes, CI, `NO_COLOR` and `--plain` get plain lines. `MAVERLOOM_CALM=1` keeps the cloth and drops the show.

Everything the pipeline needs to know about typography, colour, layout, copy, GSAP, scroll effects, three.js and review is already inside `craft/`. No other skills are installed.

</details>

Then:

```
maverloom doctor                      # what is installed and what is missing
maverloom vendor                      # GSAP and Lenis from npm, for mockups
pip install pillow vtracer            # training, brand kit, vectoriser
npm i -g playwright axe-core && npx playwright install chromium     # browser QA and reference capture
```

(`maverloom` is `node bin/maverloom.mjs` until you add `bin/` to your PATH or run `npm link`.) Restart your agent after installing.

## Use it with your agent

Maverloom is one folder with a `SKILL.md` at its root, in the open Agent Skills format. The pipeline documents, the craft reference and every script (Node and Python) are the same whichever agent reads them.

**Claude Code:** `maverloom install` does everything. Start with `/maverloom`.

**Any other agent:** run `maverloom install` once (it puts the skill in `~/.maverloom/app` and writes the config the scripts read), then link that folder into the folder your agent reads skills from. Most agents read the shared `~/.agents/skills`:

```
# macOS, Linux
mkdir -p ~/.agents/skills && ln -s ~/.maverloom/app ~/.agents/skills/maverloom

# Windows (PowerShell)
New-Item -ItemType Directory -Force "$HOME\.agents\skills"
New-Item -ItemType Junction -Path "$HOME\.agents\skills\maverloom" -Target "$HOME\.maverloom\app"
```

From a git checkout, link the checkout instead of `~/.maverloom/app`.

| Agent | Reads skills from | Start it with |
|---|---|---|
| Claude Code | `~/.claude/skills` (linked by the installer) | `/maverloom ...` |
| Codex | `~/.agents/skills` | `$maverloom ...`, or pick it under `/skills` |
| Gemini CLI | `~/.agents/skills` or `~/.gemini/skills` | ask for it by name: "use maverloom to ..." |
| Cursor | `~/.agents/skills` or `~/.cursor/skills` | `/` in Agent chat, then pick maverloom |
| GitHub Copilot | `~/.agents/skills` or `~/.copilot/skills` | `/maverloom ...` |
| OpenCode | `~/.agents/skills` or `~/.config/opencode/skills` | `@maverloom ...` |
| Amp, Goose | `~/.agents/skills` | ask for it by name |
| Anything else | wherever it reads a `SKILL.md` folder | ask for it by name |

Paths are from each agent's documentation in December 2026; check yours if the skill does not show up. Flags work the same everywhere, because the skill reads them from your request: `use maverloom --ambition 3 --lean: a site for a climbing gym`.

What differs outside Claude Code today:

| | Claude Code | Other agents |
|---|---|---|
| The nine-step pipeline, flags, craft reference, scripts, profiles | yes | yes |
| Eleven workers running in parallel with their own context | installed as subagents | not installed. Tell the agent to do each worker's job itself, using `agents/<name>.md` as the brief; it runs in one session, slower and with more context used |
| Model tiers (`maverloom models`) | applied to the workers | your agent's own model choice applies |
| A connector attached to one worker only (`maverloom mcp`) | yes | register the connector the way your agent does |

## The pipeline

Nine steps, from reading your project to a verified build. It stops and waits for you twice: after the feel sentence, and after the mockups.

<p align="center">
  <img src="media/pipeline.svg" width="860" alt="The nine pipeline steps as blocks on a thread: read and interview, take references, research the web, write the concept, build five mockups, hear the feedback, build the final, add site motion, verify and report. It waits for you after step 1 and after step 5, and a feedback loop runs from step 6 back to step 5.">
</p>

<details>
<summary>As a table</summary>

| # | Step | What happens | Ends when |
|---|---|---|---|
| 1 | Read the project, interview, ask | It reads what the repo and its documents say into a fact sheet, asks about the gaps and conflicts, then a short set of direction questions (how it should feel, how much motion). Makes `FACTS.md`, `DIRECTION.md` | the owner's go on the feel sentence |
| 2 | References | Yours, optional: "none" is a complete answer | you send some, or say none |
| 3 | Research | Inspiration on the web: award galleries, image boards, technique demos, GitHub. Read for structure and intent, never copied. Makes `RESEARCH.md` and the bar | quota met or its shortfall stated |
| 4 | Concept | Written before any colour, font or effect. Makes `CONCEPT.md` and five briefs | the briefs pass the originality tests |
| 5 | Five mockups | Five genuinely different directions you can open in a browser, motion working, each checked by machine and read by a blind critic. Shown side by side, unranked | you decide |
| 6 | Feedback | From your reaction: three more, one more, or the final. What you lock stays; what you reject never comes back | the gate says approved in your words |
| 7 | Final build | Static first, every state, mobile recomposed rather than shrunk, copy written only from facts you gave | it looks right at 1440 and 390 |
| 8 | Motion, site-wide | One score across seven layers: load, travel, scroll, type, touch, ambient and a set-piece (GSAP, ScrollTrigger, Lenis, three.js) | reviewed; nothing moves without a beat |
| 9 | Verify | In a real browser (including reduced motion, no JavaScript and no WebGL) and on your real phone, and a list of what was not tested | definition of done met |

</details>

## Flags

Every dial is a flag you set, a saved default, or a question it asks once with its recommendation first. Nothing is guessed from how you phrase a request.

| Flag | Values | What it sets | Saved default |
|---|---|---|---|
| `--brand` | `none` `low` `medium` `high` | how much of your trained profile goes into the design | `maverloom brand medium` |
| `--ambition` | `1` `2` `3` | solid, distinct or showpiece: how much research it does and how hard the result is measured against the best current work | `maverloom ambition 3` |
| `--motion` | `0` `1` `2` `3` | still, polished, expressive or showpiece motion | asked per project |
| `--lean` / `--full` | | a lighter first round for small plans | `maverloom lean on` |
| `--profile` | a profile name | which trained profile to use | `maverloom profile use <name>` |

```
/maverloom --brand low --ambition 3 --motion 3  a launch site for a synthesizer
```

## Train it on your taste

Point it at a folder of things you like (saved pins, screenshots, past work, screen recordings):

```
maverloom train ~/Pictures/inspiration --name me
```

then tell your agent: *"Use maverloom to train my profile."* It inventories every reference, studies each one (videos frame by frame), clusters what recurs, asks you what it got wrong and what you dislike, and writes a profile: a one-page taste summary, principles, colour, type and motion notes, and a token file. The profile lives in `~/.maverloom/profiles/` on your machine and is never written into this repository.

## How much of you goes into a design: `--brand`

Once you have a profile, every project has a Brand level. You set it; it is never guessed from how you phrase a request.

```
/maverloom --brand medium  a landing page for my friend's bike shop
```

<p align="center">
  <img src="media/brand.svg" width="760" alt="A matrix of the four Brand levels. None uses nothing from your profile. Low uses your refuse list and principles. Medium adds tokens and type, one signature move per page and a cameo of the character if asked. High uses everything. Low, medium and high write reactions back to the profile.">
</p>

<details>
<summary>As a table</summary>

| Level | What you get | It reads from your profile | It will not use |
|---|---|---|---|
| `none` | A design that owes your profile nothing. Right for client work | nothing, and writes nothing back | anything of yours |
| `low` | A new identity for the project that thinks the way you do | your "refuse" list and your principles: as many as the job can use, each given a named job and restated in the project's own language | your colours, fonts, art, signature moves, character |
| `medium` | A sibling of your brand: same family, different person | your tokens, type and easing; exactly one signature move per page | your other signature moves; your character, unless you ask |
| `high` | Your brand, extended to something it has not done before | everything, including your character and motion set-pieces | a replay of a past project: each design must carry one new move |

</details>

The full contract, part by part, is [`pipeline/BRAND-DIAL.md`](pipeline/BRAND-DIAL.md). Set a default with `maverloom brand medium`; without one, it asks once per project, with the level it recommends for that project listed first and each option described in that project's terms. `--motion 0|1|2|3` works the same way for motion.

## How far it reaches: `--ambition`

A tool or internal product is usually 1, most sites 2, your own showpiece or a launch 3. Higher costs more: more research and more authored work. If you set nothing, it asks once and says which it recommends and why.

<p align="center">
  <img src="media/ambition.svg" width="760" alt="Bars of research done before any design, for the lean round and Ambition 1, 2 and 3. Sites listed: 20, 30, 45, 60. Opened: 8, 12, 20, 30, of which award winners 3, 3, 6, 10. Studied in depth: 3, 4, 6, 8.">
</p>

<details>
<summary>As a table</summary>

| | 1 Solid | 2 Distinct | 3 Showpiece |
|---|---|---|---|
| Aim | clear, correct, well finished | not mistakable for another site of its kind | a visitor describes one moment of it to someone else |
| Research before any design | 30 sites listed, 12 opened, 4 studied | 45 listed, 20 opened, 6 studied | 60 listed, 30 opened (10 award winners), 8 studied |
| Directions outside your usual taste | one of five | one of five | two of five |
| Each direction must carry | one thing left out | plus a move found nowhere in the research | plus a named set-piece and its one moment |
| Measured against the best | the brief says how it clears the bar | a critic reads the build beside an award-level site | the same, and "nothing memorable" is the first gap |
| Motion | as you chose | as you chose | at least 2 |

The lean round researches 20 listed, 8 opened (3 award winners), 3 studied.

</details>

## On a small plan: `--lean`

A full round builds five complete mockups and has each one read by a critic before you see it. That is the expensive part. `--lean` spends less before you have chosen and the same after. Five directions are still shown before anything is built for real, and you still choose.

<p align="center">
  <img src="media/lean.svg" width="760" alt="Full round: five full mockups, each with machine checks and a blind critic, then you choose, then three more, one more, or the final. Lean round: five first screens, each with machine checks only, then you choose, then the one you pick is built out in full and read by a critic.">
</p>

```
/maverloom --lean  a booking site for a climbing gym
maverloom lean on            # make it the default
maverloom models think=sonnet   # and, for the smallest spend, run without the largest model
```

<details>
<summary>As a table</summary>

| | Full | Lean |
|---|---|---|
| Research | sized by how ambitious the project is (up to 60 sites listed, 30 opened, 8 studied) | 20 listed, 8 opened, 3 studied |
| Concept and five briefs | written | written, unchanged |
| What you see first | five browsable mockups | five first screens (the first viewport and one defining moment each, at desktop and phone width, motion working) |
| Checked before you see them | browser QA, copy lint, a blind critic (up to two passes each) | browser QA and copy lint |
| After you pick | three more, one more, or the final | the one you pick is built out in full and read by a critic, then the same |

</details>

## What it costs to run: three model tiers

The largest model is used only for thinking. The tiers are written into the installed worker agents, so they hold whatever model your own session is on.

<p align="center">
  <img src="media/tiers.svg" width="760" alt="Eleven workers in three tiers. Think, on Opus: brand-strategist, which never writes page code. Build, on Sonnet: seven workers for mockups, the final build, motion, research and critique. Small, on Haiku: three workers for checks, screenshots, file chores and lookups, which never do design judgement.">
</p>

```
maverloom models                      # show the tiers and which workers are on each
maverloom models think=sonnet         # for example: run everything without the largest model
maverloom models reset
```

<details>
<summary>As a table</summary>

| Tier | Model | Does | Workers |
|---|---|---|---|
| think | Opus | the concept, the five briefs, triage. Never writes page code | brand-strategist |
| build | Sonnet | mockups, the final build, motion, research, critique | visual-systems-designer, motion-specialist, blind-critic, inspiration-scout, design-systems-engineer, asset-scout, reference-curator |
| small | Haiku | running checks, screenshots, file chores, lookups, summaries | task-runner, reference-researcher, qa-synthesizer |

</details>

## It looks widely before it judges

Research is sized by the project's ambition and ends with a written bar: what the best current work of this kind does, and what the ordinary version looks like. It lists candidates from award winners (Awwwards, FWA, CSS Design Awards), open-source sites on GitHub that have a live page, concept shots (Dribbble, Behance) and design systems of real products (Refero Styles); opens and captures the strongest in a real browser; and writes a teardown of the best few. Every direction has to say how it clears that bar, and a build is set beside a bar reference before it is called strong. What was studied is kept on a shelf in `~/.maverloom/shelf/`, so the next project starts with that exposure.

## Small animations, found for you

For micro-interactions (a tick when something saves, a like, a toggle, a loader) it searches [LottieFiles](https://lottiefiles.com) first, then other open sources, and builds the animation itself in CSS or SVG when nothing found fits the design.

```
maverloom lottie search "success check"
maverloom lottie get <url or id> --out assets/third-party/lottiefiles --name success-tick
maverloom lottie inspect success-tick.json          # size, palette, and anything unsafe or heavy
maverloom lottie recolor success-tick.json --mono "#b6442f"
```

Every file is checked before use (no external references, no heavy embedded images, under 80 kB), recoloured to the project's colours, saved with its licence and source beside it, and played by a small vendored player. It plays once on its trigger, rests on its last frame under reduced motion, and leaves a static fallback if the player fails. Searches send only the generic words you see above.

## Connectors without the cost

A connector (MCP server) registered for a whole agent takes up room in every session. On Claude Code, Maverloom attaches one to its research worker only, so it is connected while that worker runs and absent everywhere else:

```
maverloom mcp add refero <the URL from your account>     # then: maverloom mcp list | maverloom mcp remove refero
```

## What is in the box

About 220 craft documents, opened one section at a time, built from thirteen upstream skills. `craft/INDEX.md` is the map, large documents are split into one note per section; `craft/recipes/` says which upstream text each document is built from.

<p align="center">
  <img src="media/craft.svg" width="760" alt="Bar chart of craft documents per group, led by three.js reference with 31, page and layout with 27, and three.js scenes and worlds with 23, and a strip of the twelve upstream skill repositories the documents are built from.">
</p>

<details>
<summary>As a table</summary>

| Folder | What |
|---|---|
| `SKILL.md` | the conductor: pipeline, flags, rules, workers |
| `pipeline/` | one document per step: intake, research, creative engine, mockup gate, critique loop, feedback loop, final build, motion direction; plus the Brand dial, mobile recomposition, assets, anti-patterns and taste training |
| `craft/` | the working reference: typography, colour, layout skeletons, page patterns, copy, interface detail, accessibility, illustration styles, motion craft and review, GSAP, scroll and type recipes, effects, three.js |
| `runtime/scroll-craft/` | the scroll engine, page template, diagnostic page and scripts of the scroll-craft skill, carried unchanged for scroll-driven pages (`craft/SCROLLCRAFT*.md`) |
| `runtime/hero-effects/` | the kit and scripts of the charles-hero-effects skill, carried unchanged: the stackable hero effects ladder every hero gets at Motion 1-3 (`craft/HERO-EFFECTS.md`) |
| `agents/` | eleven workers: inspiration scout, brand strategist, visual systems designer, blind critic, motion specialist, asset scout, design systems engineer, reference curator, reference researcher, QA synthesizer, task runner |
| `scripts/` | browser QA, copy lint, real-device check, shot pairing, reference capture, gate check, compare page, token validator, contrast checker, brand kit builder, reference inventory, video frame grids, vectoriser, and the craft builder and upstream sync |
| `runtime/motion/` | an attribute-driven GSAP motion kit |
| `templates/` | project dossier and profile templates, and neutral starter tokens |
| `bin/maverloom.mjs` | the installer and helper CLI, no dependencies |

</details>

## It keeps itself current

The craft reference carries the text of its upstream skills as written. A scheduled job checks those repositories every day. When one changes, it rebuilds the affected craft files from recipes and commits the result here. An update that adds something a person should read first (a new upstream skill, a restructured file, a line that tells an agent to act without asking) is opened as a pull request instead of being merged.

<p align="center">
  <img src="media/sync.svg" width="760" alt="The daily upstream sync: fetch the newest commit of each of the thirteen sources, rebuild craft from the recipes, scan the added lines, check the result. Then one of three outcomes: nothing changed, so nothing is written; clean, so it is committed to main; or flagged or runtime code changed, so a pull request is opened for a person.">
</p>

<details>
<summary>As a table</summary>

| Result | When | What happens |
|---|---|---|
| none | nothing changed upstream | nothing is written |
| clean | something changed and nothing was flagged | committed to `main` |
| review | a flagged line, a recipe that broke, a new upstream skill no recipe uses, or any change to carried runtime code | a pull request (or a branch and an issue where Actions may not open one) |

</details>

To get the latest: `maverloom update` in a git checkout, or run the `npx` line again.

## Principles it holds to

- **You decide the direction.** It presents trade-offs, never a ranking.
- **Concept before aesthetics.** Premise, tension and metaphor come first.
- **Never generic, never overwhelming.** Two tests run before anything is shown: swap in an unrelated brand (if nothing breaks, it is a template), and squint (if there is no single focal point, it is clutter).
- **It corrects itself, within a limit.** At most two passes of blind critique between your decisions. Critics list gaps; they never score or rank.
- **Nothing invented.** No fabricated reviews, numbers or logos. Assumed facts are marked and listed.
- **Motion needs a reason.** Every moving thing names the beat it serves, or it is cut.
- **A floor that does not bend:** AA contrast, visible focus, keyboard parity, 44px touch targets, and a complete page under reduced motion and without JavaScript.
- **Honest reports.** It says what it opened, built, ran and looked at, and what it did not. Until your phone has sent a report, it says motion was not run on a real device.

## Documentation

- [Getting started](docs/GETTING-STARTED.md): a first project, step by step
- [Training a profile](docs/TRAINING.md)
- [How it is put together](docs/ARCHITECTURE.md), including how the upstream sync works
- [The Brand dial](pipeline/BRAND-DIAL.md)

## Status

Version 0.3.3. Built and tested on Windows with Claude Code; on other agents the skill is readable as written but a full run has not been tested there yet. CI runs the installer and checks on Linux, macOS and Windows. See [CHANGELOG.md](CHANGELOG.md).

Tested: the lean command and gate check in a sandbox; every step 9 command on a fixture build; the full craft build and its check; scroll-craft's preflight script.

Not tested: a complete project through steps 7 to 9 with an owner's approval; a lean round on a real project; the research quotas on a real project; scroll-craft's engine in a build made by this pipeline; a real phone.

The charts and animations above are generated by `scripts/dev/make-charts.py` and `scripts/dev/make-readme-art.py` from `docs/data/readme-charts.json` and the installer itself.

## Credits

The craft reference carries text from these projects, under their licences (full notices: [`craft/NOTICE.md`](craft/NOTICE.md)): GreenSock `gsap-skills`, CloudAI-X `threejs-skills`, Emil Kowalski's skills, Paul Bakaus's `impeccable`, Meng To's `Skills`, Jakub Krehel's `skills`, ConardLi's `web-design-engineer`, codeswithroh's `tastemaker`, Leonxlnx's `taste-skill` and `cook`, and Anthropic's `algorithmic-art`. GSAP and Lenis are fetched from npm under their own licences.

## Licence

MIT for Maverloom's own files. Text in `craft/` remains under the licence of the project it came from.
