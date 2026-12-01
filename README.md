# Maverloom

[![check](https://github.com/mukul-srv/maverloom/actions/workflows/check.yml/badge.svg)](https://github.com/mukul-srv/maverloom/actions/workflows/check.yml) [![upstream sync](https://github.com/mukul-srv/maverloom/actions/workflows/sync.yml/badge.svg)](https://github.com/mukul-srv/maverloom/actions/workflows/sync.yml) [![licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

A trainable design system for [Claude Code](https://claude.com/claude-code). One skill runs a full design pipeline, carries its own craft reference for every discipline it needs, and learns your taste from your own references.

```
/maverloom  design a portfolio for a ceramics studio
```

1. **Reads the project and interviews you.** It reads what the repo and its documents already say into a fact sheet, asks you about the gaps and conflicts it found, then a short set of direction questions (how it should feel, how much motion).
2. **Takes references** from you. Optional: "none" is a complete answer.
3. **Researches** inspiration on the web: award galleries, image boards, technique demos, GitHub. Every reference is read for structure and intent, never copied.
4. **Writes a concept** before choosing any colour, font or effect.
5. **Builds five mockups** you can open in a browser, each a genuinely different direction with its motion working. Each is checked by machine and read by a blind critic before you see it. Shown side by side, unranked.
6. **Listens.** From your reaction it builds three more, one more, or goes to the final. What you lock stays; what you reject never comes back.
7. **Builds the final**, static first, every state, mobile recomposed rather than shrunk, copy written only from facts you gave.
8. **Adds motion site-wide** as one score across seven layers: load, travel, scroll, type, touch, ambient and a set-piece (GSAP, ScrollTrigger, Lenis, three.js).
9. **Verifies** in a real browser (including reduced motion, no JavaScript and no WebGL) and on your real phone, and tells you what it did not test.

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

## Install

Needs Node 18+ and git. Python 3 is needed for the token, gate and training scripts.

```
npx --yes github:mukul-srv/maverloom install
```

or, to keep a checkout you can update with `git pull`:

```
git clone https://github.com/mukul-srv/maverloom.git
cd maverloom
node bin/maverloom.mjs install
```

The installer has a character of its own. Maverloom is maverick plus loom, so it is the one thread that will not follow the pattern: it arrives late, weaves the first row by the book, then goes its own way through every row after, and the diagonal it leaves is the pattern. It has a few dry things to say about what it found, different each run.

```
  m a v e r l o o m
  a trainable design system for Claude Code

  ━│━│━│━│━│━│━│━│━│━│━│━│━│━│  ✓  skill linked     ~/.claude/skills/maverloom
  │━│━│━│━│━│━│━│━╋━│━│━│━│━│━  ✓  11 agents copied ~/.claude/agents
  ━│━│━│━│━│━│━│━╋━│━│━│━│━│━│  ✓  craft reference  220 documents
  │━│━│━│━│━│━│╋│━│━│━│━│━│━│━◆ ✓  profile          none yet
        five directions next. none of them the obvious one.

  next  /maverloom in Claude Code
```

Plain lines when piped, in CI, or with `NO_COLOR` or `--plain`. `MAVERLOOM_CALM=1` keeps the weave and drops the voice.

Either way it links one skill and copies eleven worker agents into `~/.claude`. Everything the pipeline needs to know about typography, colour, layout, copy, GSAP, scroll effects, three.js and review is already inside it, in `craft/`. No other skills are installed. Then:

```
maverloom doctor                      # what is installed and what is missing
maverloom vendor                      # GSAP and Lenis from npm, for mockups
pip install pillow vtracer            # training, brand kit, vectoriser
npm i -g playwright axe-core && npx playwright install chromium     # browser QA and reference capture
```

(`maverloom` is `node bin/maverloom.mjs` until you add `bin/` to your PATH or run `npm link`.) Restart Claude Code after installing.

## Train it on your taste

Point it at a folder of things you like (saved pins, screenshots, past work, screen recordings):

```
maverloom train ~/Pictures/inspiration --name me
```

then tell Claude Code: *"Use maverloom to train my profile."* It inventories every reference, studies each one (videos frame by frame), clusters what recurs, asks you what it got wrong and what you dislike, and writes a profile: a one-page taste summary, principles, colour, type and motion notes, and a token file. The profile lives in `~/.maverloom/profiles/` on your machine and is never written into this repository.

## How much of you goes into a design: `--brand`

Once you have a profile, every project has a Brand level. You set it; it is never guessed from how you phrase a request.

```
/maverloom --brand medium  a landing page for my friend's bike shop
```

| Level | What you get | It reads from your profile | It will not use |
|---|---|---|---|
| `none` | A design that owes your profile nothing. Right for client work | nothing, and writes nothing back | anything of yours |
| `low` | A new identity for the project that thinks the way you do | your "refuse" list and your principles: as many as the job can use, each given a named job and restated in the project's own language | your colours, fonts, art, signature moves, character |
| `medium` | A sibling of your brand: same family, different person | your tokens, type and easing; exactly one signature move per page | your other signature moves; your character, unless you ask |
| `high` | Your brand, extended to something it has not done before | everything, including your character and motion set-pieces | a replay of a past project: each design must carry one new move |

The full contract, part by part (tokens, colour, type, imagery, motion, research, how the five mockups differ, what is checked, what is written back), is [`pipeline/BRAND-DIAL.md`](pipeline/BRAND-DIAL.md). Set a default with `maverloom brand medium`; without one, it asks once per project, with the level it recommends for that project listed first and each option described in that project's terms. `--motion 0|1|2|3` works the same way for motion.

## What it costs to run: three model tiers

The largest model is used only for thinking. By default:

| Tier | Model | Does |
|---|---|---|
| think | Opus | the concept, the five briefs, triage. Never writes page code |
| build | Sonnet | mockups, the final build, motion, research, critique |
| small | Haiku | running checks, screenshots, file chores, lookups, summaries |

```
maverloom models                      # show the tiers and which workers are on each
maverloom models think=sonnet         # for example: run everything without the largest model
maverloom models reset
```

The tiers are written into the installed worker agents, so they hold whatever model your own session is on.

## How far it reaches: `--ambition`

| | 1 Solid | 2 Distinct | 3 Showpiece |
|---|---|---|---|
| Aim | clear, correct, well finished | not mistakable for another site of its kind | a visitor describes one moment of it to someone else |
| Research before any design | 30 sites listed, 12 opened, 4 studied | 45 listed, 20 opened, 6 studied | 60 listed, 30 opened (10 award winners), 8 studied |
| Directions outside your usual taste | one of five | one of five | two of five |
| Each direction must carry | one thing left out | plus a move found nowhere in the research | plus a named set-piece and its one moment |
| Measured against the best | the brief says how it clears the bar | a critic reads the build beside an award-level site | the same, and "nothing memorable" is the first gap |
| Motion | as you chose | as you chose | at least 2 |

Higher costs more: more research and more authored work. A tool or internal product is usually 1, most sites 2, your own showpiece or a launch 3. If you set nothing, it asks once and says which it recommends and why.

## On a small plan: `--lean`

A full round builds five complete mockups and has each one read by a critic before you see it. That is the expensive part. `--lean` spends less before you have chosen and the same after:

| | Full | Lean |
|---|---|---|
| Research | sized by how ambitious the project is (up to 60 sites listed, 30 opened, 8 studied) | 20 listed, 8 opened, 3 studied |
| Concept and five briefs | written | written, unchanged |
| What you see first | five browsable mockups | five first screens (the first viewport and one defining moment each, at desktop and phone width, motion working) |
| Checked before you see them | browser QA, copy lint, a blind critic (up to two passes each) | browser QA and copy lint |
| After you pick | three more, one more, or the final | the one you pick is built out in full and read by a critic, then the same |

```
/maverloom --lean  a booking site for a climbing gym
maverloom lean on            # make it the default
maverloom models think=sonnet   # and, for the smallest spend, run without the largest model
```

Five directions are still shown before anything is built for real, and you still choose.

## It looks widely before it judges

Research is sized by the project's ambition and ends with a written bar: what the best current work of this kind does, and what the ordinary version looks like. It lists candidates from award winners (Awwwards, FWA, CSS Design Awards), open-source sites on GitHub that have a live page, concept shots (Dribbble, Behance) and design systems of real products (Refero Styles); opens and captures the strongest in a real browser; and writes a teardown of the best few. Every direction has to say how it clears that bar, and a build is set beside a bar reference before it is called strong. What was studied is kept on a shelf in `~/.maverloom/shelf/`, so the next project starts with that exposure.

## Connectors without the cost

A connector (MCP server) registered for all of Claude Code takes up room in every session. Maverloom attaches one to its research worker only, so it is connected while that worker runs and absent everywhere else:

```
maverloom mcp add refero <the URL from your account>     # then: maverloom mcp list | maverloom mcp remove refero
```

## It keeps itself current

The craft reference is built from open-source skills by other authors (credits below), with their text carried over as written. A scheduled job checks those repositories every day. When one changes, it rebuilds the affected craft files from recipes and commits the result here. An update that adds something a person should read first (a new upstream skill, a restructured file, a line that tells an agent to act without asking) is opened as a pull request instead of being merged.

To get the latest: `maverloom update` in a git checkout, or run the `npx` line again.

## What is in the box

| Folder | What |
|---|---|
| `SKILL.md` | the conductor: pipeline, flags, rules, workers |
| `pipeline/` | one document per step: intake, research, creative engine, mockup gate, critique loop, feedback loop, final build, motion direction; plus the Brand dial, mobile recomposition, assets, anti-patterns and taste training |
| `craft/` | the working reference, about 220 documents, opened one section at a time: typography, colour, layout skeletons, page patterns, copy, interface detail, accessibility, illustration styles, motion craft and review, GSAP, scroll and type recipes, effects, three.js. `craft/INDEX.md` is the map; `craft/recipes/` says which upstream text each document is built from |
| `runtime/scroll-craft/` | the scroll engine, page template, diagnostic page and scripts of the scroll-craft skill, carried unchanged for scroll-driven pages (`craft/SCROLLCRAFT*.md`) |
| `agents/` | eleven workers: inspiration scout, brand strategist, visual systems designer, blind critic, motion specialist, asset scout, design systems engineer, reference curator, reference researcher, QA synthesizer, task runner |
| `scripts/` | browser QA, copy lint, real-device check, shot pairing, reference capture, gate check, compare page, token validator, contrast checker, brand kit builder, reference inventory, video frame grids, vectoriser, and the craft builder and upstream sync |
| `runtime/motion/` | an attribute-driven GSAP motion kit |
| `templates/` | project dossier and profile templates, and neutral starter tokens |
| `bin/maverloom.mjs` | the installer and helper CLI, no dependencies |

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

Version 0.2.1. Built and tested on Windows with Claude Code; CI runs the installer and checks on Linux, macOS and Windows. See [CHANGELOG.md](CHANGELOG.md) for what is known to be untested.

## Credits

The craft reference carries text from these projects, under their licences (full notices: [`craft/NOTICE.md`](craft/NOTICE.md)): GreenSock `gsap-skills`, CloudAI-X `threejs-skills`, Emil Kowalski's skills, Paul Bakaus's `impeccable`, Meng To's `Skills`, Jakub Krehel's `skills`, ConardLi's `web-design-engineer`, codeswithroh's `tastemaker`, Leonxlnx's `taste-skill` and `cook`, and Anthropic's `algorithmic-art`. GSAP and Lenis are fetched from npm under their own licences.

## Licence

MIT for Maverloom's own files. Text in `craft/` remains under the licence of the project it came from.
