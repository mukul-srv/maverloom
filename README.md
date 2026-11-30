# Maverloom

A trainable design system for [Claude Code](https://claude.com/claude-code). One conductor skill runs a full design pipeline, calls specialist skills and worker agents at the right step, and learns your taste from your own references.

```
/maverloom  design a portfolio for a ceramics studio
```

1. **Asks** a short set of direction questions (what it is, who it is for, how it should feel, how much motion).
2. **Takes references** from you. Optional: "none" is a complete answer.
3. **Researches** inspiration on the web: award galleries, image boards, technique demos, GitHub. Every reference is read for structure and intent, never copied.
4. **Writes a concept** before choosing any colour, font or effect.
5. **Builds five mockups** you can open in a browser, each a genuinely different direction with its motion working. Shows them side by side, unranked.
6. **Listens.** From your reaction it builds three more, one more, or goes to the final. What you lock stays; what you reject never comes back.
7. **Builds the final**, static first, every state, mobile recomposed rather than shrunk.
8. **Adds motion site-wide** as one score across seven layers: load, travel, scroll, type, touch, ambient and a set-piece (GSAP, ScrollTrigger, Lenis, three.js).
9. **Verifies in a real browser**, including that the page is complete under reduced motion and with JavaScript off, and tells you what it did not test.

## Train it on your taste

Point Maverloom at a folder of things you like (saved pins, screenshots, past work, screen recordings):

```
maverloom train ~/Pictures/inspiration --name me
```

then tell Claude Code: *"Use maverloom to train my profile."* It inventories every reference, studies each one (videos frame by frame), clusters what recurs, asks you what it got wrong and what you dislike, and writes a profile: a one-page taste summary, principles, colour, type and motion notes, and a token file.

After that it designs in two voices:

- **Mine**: your identity, understood rather than replayed. It should surprise you, not hand your references back.
- **General**: a fresh identity for the project, built from references and research, with one or two of your favourite principles lent to it.

Your profile lives in `~/.maverloom/profiles/` on your machine. It is never written into this repository.

## Install

Needs Node 18+, Python 3 and git. Clone it somewhere permanent; the skill is linked from that folder, so updating is `git pull`.

```
git clone https://github.com/mukul-srv/maverloom.git
cd maverloom
node bin/maverloom.mjs install        # links the skill, copies nine worker agents into ~/.claude
node bin/maverloom.mjs doctor         # shows what is installed and what is missing
```

Recommended extras:

```
node bin/maverloom.mjs vendor         # GSAP and Lenis, fetched from npm into ~/.maverloom/vendor
node bin/maverloom.mjs library        # about 230 open-source specialist skills, fetched at pinned commits and linked
pip install pillow vtracer            # training, brand kit, vectoriser
npm i -g playwright axe-core && npx playwright install chromium     # browser QA and reference capture
```

`install --project` installs into the current repository's `.claude/` instead of your home folder. `uninstall` removes only what this tool linked. Add `bin/` to your PATH, or `npm link`, to type `maverloom` instead of `node bin/maverloom.mjs`.

## What is in the box

| Folder | What |
|---|---|
| `SKILL.md` | the conductor: pipeline, two voices, which skill plays when |
| `pipeline/` | one document per step: intake, research, creative engine, mockup gate, feedback loop, final build, motion direction; plus mobile recomposition, assets, anti-patterns and taste training |
| `agents/` | nine workers: inspiration scout, brand strategist, visual systems designer, motion specialist, asset scout, design systems engineer, reference curator, reference researcher, QA synthesizer |
| `scripts/` | browser QA, reference capture, gate check, compare page, token validator, contrast checker, brand kit builder, reference inventory, video frame grids, vectoriser |
| `runtime/motion/` | an attribute-driven GSAP motion kit: masked type reveals, staggered rises, marquee, draw-on strokes, magnetic targets, pinned scenes, optional smooth scroll and cursor |
| `templates/` | project dossier and profile templates, and neutral starter tokens (light and dark, five tested accent sets, a motion scale) |
| `library/` | the list of upstream skill sources with pinned commits, and the rules that bind them |
| `bin/maverloom.mjs` | the installer and helper CLI, no dependencies |

## Principles it holds to

- **You decide the direction.** It presents trade-offs, never a ranking.
- **Concept before aesthetics.** Premise, tension and metaphor come first.
- **Never generic, never overwhelming.** Two tests run before anything is shown: swap in an unrelated brand (if nothing breaks, it is a template), and squint (if there is no single focal point, it is clutter). Complexity is welcome when the eye can read it in order.
- **Motion needs a reason.** Every moving thing names the beat it serves, or it is cut.
- **A floor that does not bend:** AA contrast, visible focus, keyboard parity, and a complete page under reduced motion and without JavaScript. `scripts/qa-browser.mjs` fails a page that hides text in either state.
- **Honest reports.** It says what it opened, built, ran and looked at, and what it did not.

## Documentation

- [Getting started](docs/GETTING-STARTED.md): a first project, step by step
- [Training a profile](docs/TRAINING.md)
- [How it is put together](docs/ARCHITECTURE.md)
- [Skill library and its rules](library/INDEX.md)

## Status

Version 0.1.0. Built and tested on Windows with Claude Code; the installer and scripts are written to be cross-platform, but macOS and Linux have not been run yet. Motion is verified in headless Chromium, not on real devices. See [CHANGELOG.md](CHANGELOG.md) for what is known to be untested.

## Credits

Maverloom conducts other people's work. The specialist skills it can fetch belong to their authors and keep their own licences: GreenSock (`gsap-skills`), CloudAI-X (`threejs-skills`), Emil Kowalski, Paul Bakaus (`impeccable`), Meng To, Jakub Krehel, ConardLi (`web-design-engineer`), codeswithroh (`tastemaker`) and Anthropic (`algorithmic-art`). None of their files are stored here. GSAP and Lenis are fetched from npm under their own licences.

## Licence

MIT, for this repository.
