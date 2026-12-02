# Training a profile

A profile is what Maverloom knows about one person's or one brand's taste. Training is study that ends in documents the skill reads every time. Nothing about the model changes, and nothing leaves your machine.

## What to feed it

A folder of things you like. Fifteen items is the floor; forty or more gives conclusions worth trusting.

- Images: screenshots, saved pins, posters, your own past work (`png`, `jpg`, `webp`, `gif`).
- Videos: screen recordings of sites and interactions you like (`mp4`, `mov`, `webm`). These are how it learns your taste in motion.
- Optional sub-folders become categories and ID prefixes: `typography/`, `colour/`, `interactions/`, `web/`, `identity/`. A flat folder works too.
- A character or mascot, if you have one: put its sheets in their own sub-folder and say so.

Use references you are happy to have studied. They are evidence of what you respond to; nothing in them is copied into a design.

## Run it

```
maverloom train <folder> --name <name>
```

This creates `~/.maverloom/profiles/<name>/` from the templates, writes `inspiration/INVENTORY.csv` and contact sheets, builds 16-frame grids for the videos (if ffmpeg is installed), and makes the profile active.

Then, in your coding agent:

> Use maverloom to train my profile.

It follows `pipeline/TASTE-TRAINING.md`:

1. Looks at every contact sheet.
2. Deep pass: one row per reference at full resolution (composition, type roles, colour, imagery, texture, interaction, what is distinctive).
3. Motion pass: one row per video (what moves, the trigger, how text behaves, intensity).
4. Clusters what recurs, and writes down what the set does not show.
5. **Asks you** what it got wrong, what is missing, and what you actively dislike. What you say outranks any count.
6. Writes `TASTE-PROFILE.md` and the supporting documents, tagging every line as confirmed by you, observed in your references, inferred, or proposed.
7. Derives tokens, validates them, checks contrast, and builds a brand kit page you can open.
8. Builds two or three small proofs in different contexts and checks they could not belong to an unrelated brand.

Expect it to take a while on a large folder: it reads every file.

## What you get

```
~/.maverloom/profiles/<name>/
  TASTE-PROFILE.md     one page: what you reach for, what you refuse, signature moves, favourites that travel, and what each Brand level means for you
  TASTE-MODEL.md       one row per reaction, stored as a principle with confidence and scope
  PRINCIPLES.md        invariants and dials
  DECISIONS.md         only what you confirmed is a decision
  FAMILIARITY.md       how often each motif has been used, so the identity does not harden into a template
  brand/               COLOR, TYPE, GRAMMAR, MOTION, and CHARACTER if you have one
  tokens/              design-tokens.json and the generated tokens.css
  brand-kit/           a living reference page
  inspiration/         inventory, sheets, frame grids, deep and motion passes, analysis
```

Read `TASTE-PROFILE.md` and correct it. It is plain Markdown; your edits are the training. Look hardest at the section "At each brand level": it says which of your favourites tend to fit which kind of job at `--brand low` (the set is chosen per job, with no fixed number), which single signature move a `--brand medium` design takes, and what a `--brand high` design must always include.

## It keeps learning

Every reaction you give at a mockup gate becomes one row in `TASTE-MODEL.md`: the principle you responded to, not the artifact ("things the visitor can handle", not "use draggable photos"). When the rows start to contradict the profile, ask it to refresh the profile.

## Several profiles

```
maverloom profile            # list; * marks the active one
maverloom profile use acme   # switch
maverloom profile none       # no active profile: every design at Brand none
maverloom profile link acme D:/brands/acme    # register a profile folder kept elsewhere (a private repo, a shared drive)
maverloom brand medium       # default Brand level; `maverloom brand ask` to be asked per project
```

Profiles never read from or write to each other.

## Characters

If your references include a character you own, training writes its construction rules (silhouette, proportions, face, marks) precisely enough to redraw it in new poses, and `scripts/vectorize.py` traces flat pose art to scalable SVG. New poses are shown to you before they are relied on. If your character was inspired by an existing property, new art is drawn from your own sheets only.

## Privacy

Profiles stay in `~/.maverloom/` on your machine. This repository contains no one's references, tokens or learned taste, and the tool never writes profile data into it. Share a profile only if you choose to copy that folder yourself.
