# Maverloom: the complete guide

Diagrams are Mermaid (they render in Obsidian, GitHub and VS Code preview). Read top to bottom once, then use sections 5 to 8 as the working checklist.

## 1. What Maverloom is

A design orchestra for your coding agent. You are the **owner** (you decide direction). Your session is the **conductor** (plans, judges, never writes page code). **Workers** (sub-agents) build. **Scripts** check. **Craft notes** teach.

```mermaid
mindmap
  root((Maverloom))
    Pipeline
      9 steps intake to handover
      5 mockups gate
      feedback loop
      final build
      site-wide motion
    Orchestra
      think tier brand-strategist
      build tier 6 workers
      small tier 3 workers
      agent guard
    Craft
      1159 atomic notes
      GSAP three.js layout colour copy
      critique and review
    Checks
      qa-browser
      gate-check
      contrast and axe
      real-device check
    Memory
      STATE.md per project
      profile of your taste
      journal and learnings
      token log
```

## 2. What is in the box

```mermaid
flowchart LR
  subgraph HOME["Skill home: C:/maverloom, read only"]
    SK["SKILL.md<br/>conductor rules"]
    PI["pipeline/<br/>one doc per step"]
    CR["craft/<br/>maps + 1159 notes"]
    AG["agents/<br/>11 workers + policy.json"]
    SC["scripts/<br/>QA, gate, guard, run"]
    RT["runtime/<br/>motion kit, lottie, scroll"]
    TP["templates/<br/>STATE, GATE, FACTS ..."]
  end
  subgraph USER["~/.maverloom: yours"]
    CF["config.json<br/>brand, ambition, size, journalDir"]
    PR["profiles/NAME<br/>your taste"]
    VN["vendor/<br/>GSAP, Lenis"]
    SH["shelf/<br/>studied references"]
  end
  subgraph PROJ["Your project: .maverloom/"]
    ST["STATE.md<br/>locked, rejected, inbox"]
    FA["FACTS.md DIRECTION.md"]
    RS["RESEARCH.md CONCEPT.md DIRECTIONS.md"]
    GT["GATE.md + mockups/ screenshots/ evidence/"]
    MS["MOTION-SCORE.md"]
    TR["trace/ tool-calls.jsonl"]
  end
  HOME -->|"read by conductor"| PROJ
  USER -->|"brand level decides what is read"| PROJ
  PROJ -->|"close writes score + tokens"| JR["journalDir<br/>Project-Journal.md + Learnings.md"]
```

| Part | What it does |
|---|---|
| `SKILL.md` | the conductor's rules; read at every session start |
| `pipeline/*.md` | one document per step; read only when you reach that step |
| `craft/` | working knowledge; open `INDEX.md`, then one group map, then one note |
| `agents/` | 11 workers installed into Claude Code; `policy.json` = schemas + write scopes |
| `scripts/` | `qa-browser`, `gate-check`, `check-contrast`, `device-check`, `copy-lint`, `lottie-find`, `ref-shot`, `agent-guard`, `run`, `golden-run` |
| `runtime/` | motion kit (`maverloom-motion.js/css`), lottie player, scroll craft, hero effects |
| `templates/` | starting files for STATE, GATE, FACTS, CONCEPT, MOTION-SCORE, a profile |
| `bin/maverloom.mjs` | the CLI (section 9) |

## 3. One-time setup

```mermaid
flowchart TD
  A["npx maverloom install<br/>or node bin/maverloom.mjs install"] --> B["maverloom doctor<br/>what is missing?"]
  B --> C["npm i -g playwright axe-core<br/>npx playwright install chromium"]
  C --> D["maverloom vendor<br/>fetch GSAP, Lenis, lottie"]
  D --> E{"Want your taste in designs?"}
  E -->|yes| F["maverloom train folder --name you<br/>then use --brand low/medium/high"]
  E -->|no| G["use --brand none always"]
  F --> H["set defaults<br/>maverloom brand | ambition | lean"]
  G --> H
  H --> I["set journalDir in config.json<br/>private notes folder, never the repo"]
```

Without axe the evidence gate fails. Without Playwright no QA runs.

## 4. The four dials

Every project sets four dials at intake. Flags are answers, never hints. Never rely on wording like "make it impressive": say the number.

```mermaid
flowchart LR
  subgraph B["--brand: how much of YOUR taste"]
    b0["none: client work"] --- b1["low: new identity, 2 of your principles"] --- b2["medium: sibling, tokens + 1 signature move"] --- b3["high: your brand extended"]
  end
  subgraph M["--motion: how much moves"]
    m0["0 still"] --- m1["1 polished"] --- m2["2 expressive"] --- m3["3 showpiece"]
  end
  subgraph A["--ambition: how far it reaches"]
    a1["1 solid"] --- a2["2 distinct"] --- a3["3 showpiece<br/>most research"]
  end
  subgraph S["round size"]
    s1["--lean: 5 first screens, develop the pick"] --- s2["--full: 5 full mockups"]
  end
```

| Situation | Brand | Motion | Ambition | Size |
|---|---|---|---|---|
| client or someone else's product | none | 1 to 2 | 2 | lean |
| your own product, own face | low | 2 | 2 to 3 | lean |
| your sub-brand or side project | medium | 2 to 3 | 2 | full (greenfield) |
| your portfolio or showpiece | high | 3 | 3 | full |
| tool or dashboard UI | any | 1 (tool layer is capped at 1) | 1 to 2 | lean |

Size is lean automatically when the repo already ships a UI.

## 5. The ideal workflow (end to end)

```mermaid
flowchart TD
  S0["0. Prep: clean git branch, dev server NOT running, floor shots if existing app"] --> S1
  S1["1. Intake<br/>conductor reads repo, writes FACTS.md, asks only what blocks<br/>you answer: feel sentence go / no-go"] --> S2
  S2["2. Your references (optional)<br/>send links or images; dedupe"] --> S3
  S3["3. Research<br/>scouts open real award sites, write the BAR<br/>no wait"] --> S4
  S4["4. Concept<br/>brand-strategist: premise, tension, metaphor, 5 briefs"] --> S5
  S5["5. Five mockups<br/>builders + blind critics, machine checks<br/>STOP: you choose"] --> D{"Your reaction"}
  D -->|"this one, build it"| S7
  D -->|"this, with changes"| R1["one refined mockup"] --> S5
  D -->|"mix of several"| R3["three syntheses"] --> S5
  D -->|"none, here is the gap"| R4["three new directions"] --> S5
  S7["7. Final build, static first<br/>needs gate-check --implementing"] --> S8
  S8["8. Motion and effects<br/>7 layers to the Motion level"] --> S9
  S9["9. Verify and hand over<br/>QA, copy lint, device report, honest not-tested list"] --> CL
  CL["Close: maverloom close --score --outcome<br/>stops servers, totals tokens, writes journal"]
```

Who does what at each step:

```mermaid
sequenceDiagram
  participant O as You (owner)
  participant C as Conductor (your session)
  participant T as Think worker (opus)
  participant B as Build workers (sonnet)
  participant S as Scripts
  O->>C: /maverloom flags + one concrete task
  C->>O: asks only blocking questions
  O->>C: answers, feel sentence go
  C->>B: research lanes (scouts)
  B-->>C: board + the BAR
  C->>T: concept + 5 briefs (once)
  T-->>C: DIRECTIONS.md
  C->>B: build mockups (max 3 at once)
  B-->>C: mockups
  C->>S: qa-browser, gate-check, guard audit
  S-->>C: pass / violations
  C->>O: 5 options, unranked, trade-offs
  O->>C: exact reaction (what, where, why)
  C->>C: record words in STATE.md first
  C->>B: final build, then motion
  C->>S: evidence + gate --implementing
  C->>O: handover + what was NOT tested
```

### Existing app vs new project

```mermaid
flowchart TD
  Q{"Does the repo already ship a UI?"}
  Q -->|yes, existing app| E1["size = lean automatically<br/>GATE.md: existing: yes"]
  E1 --> E2["capture current app to screenshots/floor*.png<br/>every critic gets them as the floor"]
  E2 --> E3{"Current app rated 8/10 or more by you?"}
  E3 -->|yes| E4["ONE deep direction built in the real app"]
  E3 -->|no| E5["5 first screens, develop the pick"]
  Q -->|no, skeleton or new| N1["full flow; ask for first screens before full mockups<br/>kill a wrong direction early"]
```

## 6. The orchestra: tiers and the guard

```mermaid
flowchart TD
  CO["CONDUCTOR (your session)<br/>plans, judges, records, never writes page code"]
  CO --> TH["THINK tier: opus<br/>brand-strategist<br/>concept, 5 briefs, triage. Once per phase"]
  CO --> BU["BUILD tier: sonnet<br/>visual-systems-designer, motion-specialist,<br/>design-systems-engineer, inspiration-scout,<br/>blind-critic, asset-scout, reference-curator"]
  CO --> SM["SMALL tier: haiku<br/>task-runner, qa-synthesizer, reference-researcher<br/>run scripts, dedupe, check links"]
```

Wrap every worker run (max three at once):

```mermaid
sequenceDiagram
  participant C as Conductor
  participant G as agent-guard
  participant W as Worker
  C->>G: snapshot (hash all project files)
  C->>W: brief + ONE craft note path
  W-->>C: result
  C->>G: diff agent --revert
  G-->>C: out-of-scope file changes undone
  C->>G: audit agent
  G-->>C: schema + scope check, LOOP / NO-REPORT, tokens
  alt LOOP or NO-REPORT
    C->>W: spawn a FRESH worker, same brief + changed-file list. Never nudge.
  end
```

Rules of thumb: think tier once per phase, not per file. Chores go to small workers. A one-line fix is still a build task; batch small fixes. Dev servers only through `maverloom serve`.

## 7. Feedback, critique and approval

### How your reaction is routed

```mermaid
flowchart LR
  R["Your words"] --> REC["1. Record verbatim in STATE.md<br/>Locked / Rejected / Preserved / Open axes"]
  REC --> RT{"Route"}
  RT --> F1["Build it: final"]
  RT --> F2["Changes: one mockup"]
  RT --> F3["Mix: three syntheses"]
  RT --> F4["None: three new, rejected list grows"]
```

Locked items appear in every later round. Rejected items never return, renamed or not. A request closes only with a screenshot that proves it.

### Critics

```mermaid
flowchart TD
  M["Mockup"] --> MC["Machine checks: qa-browser<br/>desktop, 390, reduced motion, 320, no-JS, axe"]
  MC --> C1["Blind critic pass 1<br/>sees shots + rubric + FLOOR shots only"]
  C1 -->|"no gaps found"| RR["rejected: rerun with 'list the 3 weakest regions'"]
  C1 -->|"gaps"| FX["builder fixes"]
  FX --> C2["Blind critic pass 2 (max 2)"]
  C2 --> YOU["You see it"]
  YOU -->|"your verdict beats the critics"| CAL["write a Calibration line:<br/>earlier readers were too lenient about X"]
```

### The approval gate (evidence)

```mermaid
flowchart TD
  A["status: approved + your words on decision: line"] --> E1
  E1{"evidence/qa-report.json<br/>axe ran on every page, 390 px pass, no issues"} -->|ok or waived| E2
  E2{"evidence/contrast.txt<br/>no FAIL"} -->|ok or waived| E3
  E3{"evidence/device/*.json<br/>REAL device, verdict PASS, emulated does not count"} -->|ok or waived| E4
  E4{"existing app?<br/>screenshots/floor*.png"} --> GO["gate-check --implementing passes<br/>final build may start"]
```

Skipping an item is allowed only with `waive: <qa|contrast|device> - <reason of 12+ characters>` in `GATE.md`. The reason is printed at every later check, so a skip is a recorded decision, never silent.

## 8. Motion, in one picture

```mermaid
flowchart LR
  L1["L1 Load"] --> L2["L2 Travel"] --> L3["L3 Scroll"] --> L4["L4 Type"] --> L5["L5 Touch"] --> L6["L6 Ambient"] --> L7["L7 Set-piece<br/>the one moment people retell"]
```

| Motion level | Means |
|---|---|
| 0 still | hover, focus, press only |
| 1 polished | hero entrance under 800 ms, reveal once, line reveals |
| 2 expressive | authored hero timeline, page transitions, 1 or 2 pinned scenes, split text |
| 3 showpiece | preloader to intro, full transition system, smooth scroll, camera or horizontal travel, kinetic type, cursor system |

Raising the level adds layers; it never means animate more at once. One focal motion per viewport. Always: complete page under reduced motion and without JavaScript; parallax off on mobile; no hover-only content. A persistent element (character, line, object, light) through the page makes layers read as one piece. The plan lives in `MOTION-SCORE.md`.

## 9. Command cheat sheet

| I want to | Run |
|---|---|
| start any design job | `/maverloom --brand none --motion 2 --ambition 2 <one concrete task>` |
| check install | `maverloom doctor` |
| train on my references | `maverloom train <folder> --name <you>` |
| set defaults | `maverloom brand\|ambition\|lean ...` |
| change worker models | `maverloom models think=opus build=sonnet small=haiku` |
| test on a real phone | `maverloom phone <folder>` (scan QR, scroll, tap Send report) |
| find a micro-animation | `maverloom lottie search "<plain words>"` |
| start a dev server the run owns | `maverloom serve npm run dev` |
| QA pages | `node scripts/qa-browser.mjs --dir .maverloom/mockups --out .maverloom/screenshots` |
| gate before build | `python scripts/gate-check.py .maverloom --implementing` |
| guard a worker | `agent-guard.mjs snapshot` then `diff <agent> --revert` then `audit <agent>` |
| end the run | `maverloom close --project <Name> --score 0-10 --outcome "..."` |

## 10. Every tip, grouped

**Briefing (the biggest lever)**
1. Start with one concrete task, not "redesign everything".
2. Name the failing element and the target: "hero is empty; the room must be visible by 0.5 s". Not "6/10", not "make it luxury".
3. Give 2 or 3 failing things per round, not 10.
4. Send references early (step 2) and say what to take from each (principle, not copy).
5. State hard constraints once, in your words; they become Locked and carry forward.
6. If a direction is wrong after the first look, stop the round (that is correct, it saves tokens); then say why.
7. Say "keep" as loudly as "change": Locked items are protected.

**Dials and setup**
8. Set all four dials by number every time.
9. Existing app you rate 8/10 or more: one deep direction in the real app; skip five mockups.
10. Greenfield: use first screens before full mockups.
11. Use `--brand none` for client work so your taste neither shapes nor learns from it.
12. Train a profile only from your own references; trends found online never count as your taste.

**Quality**
13. Never approve on chat reaction alone; run the evidence gate.
14. Run a real-device pass at least once per project (emulation is only a proxy).
15. Test Safari and Firefox before calling it done, or write the waiver.
16. Ask for the "not tested" list at handover; it is part of the deliverable.
17. Copy lint every page: no invented numbers, logos or testimonials.
18. Contrast, focus, 44 px targets, reduced motion and no-JS are a floor, not options.

**Tokens and speed**
19. One craft note per worker brief; never "read all of craft".
20. Think tier once per phase.
21. Max three workers at once.
22. Read the `close:` line token totals after every run; cut what dominates.
23. One task per session; `/clear` between projects.
24. Do not switch model or MCP servers mid-task (breaks the prompt cache).

**Workers and safety**
25. Wrap every worker with snapshot, diff `--revert`, audit.
26. `LOOP` or `NO-REPORT` means replace the worker; never nudge.
27. Verify from screenshots, not from the worker's report.
28. One builder per disjoint folder; one heavy job at a time.
29. Start dev servers only with `maverloom serve`, so `close` can stop them.

**Assets and rights**
30. Use asset-scout for imagery and animations; it records licence and source in the ledger.
31. Never swap an approved asset for a plainer one silently.
32. Check numbers shown in art against the real data.
33. Paid generation or paid plans need your approval first.

**Motion**
34. Decide each of the 7 layers, including leaving one empty on purpose.
35. Library choice: smallest stack that reaches the level; vendor locally with `maverloom vendor`.
36. Prefer CSS and View Transitions at levels 1 to 2; GSAP and three.js only where the level needs them.
37. Test reduced motion before you test the motion.

**Memory and learning**
38. Close every run with `maverloom close`; a run without it is not closed.
39. Distil 1 to 3 lessons into `Learnings.md` after closing; each needs evidence.
40. Keep the journal private; never put your name, taste or assets in the public repo.
41. Resume work from `STATE.md`: it is the score, read it at every session start.

## 11. When something goes wrong

| Symptom | Fix |
|---|---|
| mockups all look generic | richer builder briefs with real content; look-gate a still render before building the web page |
| critics pass everything | give them floor shots; write a Calibration line from your verdict |
| a worker loops or returns nothing | guard prints REPLACE: spawn fresh with same brief |
| a worker touched the wrong files | `diff --revert` already undid them; fix the scope in `agents/policy.json` |
| dev server holds a lock | you started it outside `maverloom serve`; stop it by PID, use `serve` next time |
| gate refuses approval | read the missing evidence item; produce it or write a reasoned waiver |
| design drifts from what you approved | check Locked list in `STATE.md`; ask the conductor to diff the build against it |
| token cost too high | read `close:` totals; use lean; smaller briefs; fewer rounds |
| axe not run | `npm i -g axe-core` |

## 12. The ideal first run, copy and use

```text
1. cd <project> ; git checkout -b design/<topic>
2. /maverloom --brand none --motion 2 --ambition 2 <one concrete task + what fails today>
3. answer intake; say "go" on the feel sentence
4. send references (or "none")
5. wait for the first screens; react in exact words (what, where, why)
6. approve with your words; let the evidence gate run (device check on a real phone)
7. final build, motion, verify
8. maverloom close --project <Name> --score <n> --outcome "<shipped / open>"
9. read the close: token line and the not-tested list
```

Expected shape of a good run: few rounds, each reaction names an element, every approval has evidence or a written waiver, one journal line at the end.
