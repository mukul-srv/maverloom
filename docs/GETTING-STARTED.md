# Getting started

## 1. Install

```
npx maverloom install
```

or `git clone https://github.com/mukul-srv/maverloom.git`, then `node bin/maverloom.mjs install` inside it. Then `node bin/maverloom.mjs doctor` (from the checkout, or from `~/.maverloom/app` after an `npx` install).

`doctor` prints one line per requirement. The pipeline runs with only the first three lines green; each missing extra costs you something specific:

| Missing | What you lose |
|---|---|
| Python, Pillow | token validation, gate check, compare page, brand kit, training inventory |
| Playwright and a browser | screenshots, automated QA, reference capture |
| `maverloom vendor` | GSAP and Lenis in mockups (motion falls back to CSS) |
| ffmpeg | video references are skipped in training |
| A trained profile | Brand levels low, medium and high; without one every design is built at `none` |

Restart your agent after installing so it picks up the skill. On an agent other than Claude Code, link the skill into that agent's skills folder first (README, "Use it with your agent").

## 2. Start a project

In the project's folder, in your agent (where an agent has no `/` skill commands, say "use maverloom:" and the same text):

```
/maverloom  a landing page for my friend's bike repair shop
/maverloom --brand low --motion 2  a landing page for my friend's bike repair shop
```

The flags are optional. `--brand` says how much of your trained profile goes in (`none`, `low`, `medium`, `high`; see the README table). Without it, and without a default set by `maverloom brand <level>`, intake asks once.

It first reads what the project already contains and asks you about the gaps and conflicts it found. Then it asks up to four short rounds of questions, skipping whatever the project already answered. Answer with the options or in your own words; "you decide" is always fine. It then shows you a one-sentence summary of the feel and waits for your go.

## 3. Give references, or do not

It asks once for links, screenshots or a "feels like" sentence. Say "none" to skip. Then it researches on its own: award winners, open-source sites with a live page, concept shots, and sites from outside your category, more of them the more ambitious the project. It tells you in six lines what it found, including where the bar is for this kind of work.

## 4. Look at five directions

On a small plan, start with `--lean` (or run `maverloom lean on` once): you get five first screens instead of five full mockups, and only the one you pick is built out. Everything below works the same.

It writes a concept, builds five mockups, checks each one (browser QA, copy lint, and a blind critic that sees only screenshots; two correction passes at most) and opens a compare page: `.maverloom/compare.html`. Each card links to a live page. They are not ranked. Tell it what you think in plain words:

| You say | It does |
|---|---|
| "The third one. Build it." | goes to the final |
| "The third, but louder and without the illustration" | one refined mockup |
| "The layout of 2 with the playfulness of 5" | three different ways of combining them |
| "None of these. It needs to feel more hand-made" | three new directions aimed at that |
| "Just go to final with number 1" | goes to the final |

Whatever you say is recorded word for word in `.maverloom/STATE.md`. Things you say to keep are locked into every later round. Things you reject are never proposed again.

## 5. The final, then motion

It builds the approved direction with real content, every state, and a separate mobile composition. Copy is written only from facts you gave or the repo holds; anything it had to assume is marked and listed for you. When the static build looks right in the browser it writes a motion score (`.maverloom/MOTION-SCORE.md`) and builds the motion section by section. Ask for "calmer" or "more" and it moves one level and re-derives the score.

## 6. Check it on your phone

```
maverloom phone .maverloom/final
```

prints a QR code. With your phone on the same Wi-Fi, scan it, open a page, scroll it top to bottom, use what is interactive, and tap "Send report". Frame times, layout shift and errors from the real device are saved to `.maverloom/device/` and judged against a budget. `--emulate` runs the same probe in a throttled phone-sized browser when no phone is at hand; it is a proxy, and the handover says so.

## 7. What it leaves in your project

```
.maverloom/
  STATE.md          the project's memory: locked, rejected, rounds
  FACTS.md          what the project already says, quoted, and your interview answers
  DIRECTION.md      your answers and the dials they set
  RESEARCH.md       the reference board, principle cards, technique shortlist
  research/         reference screenshots (study material, never shipped)
  CONCEPT.md        premise, tension, metaphors, arc
  DIRECTIONS.md     the five briefs
  mockups/          m1..m5, later rounds r2a.., each a folder with index.html
  screenshots/      from the QA script (fixed shots per round in shots/)
  device/           reports sent from real devices
  waivers.json      findings you accepted, each with a reason
  compare.html      the side-by-side page
  GATE.md           your decision, in your words
  MOTION-SCORE.md   what moves, where, and why
  _kit/             tokens, motion kit and vendored libraries for the mockups
```

Add `.maverloom/research/`, `.maverloom/screenshots/` and `.maverloom/_kit/` to your `.gitignore`; keep the documents.

## Coming back later

Run `/maverloom` again in the same project. It reads `STATE.md` and continues from where it stopped.

## Useful things to say

- "Skip intake, use what is in the repo."
- "Go straight to final."
- "--brand high" / "--brand none" (or say "brand medium").
- "Motion level 3" / "no motion."
- "Train on this folder."
- "What did you not test?"
