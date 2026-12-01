# Contributing

Issues and pull requests are welcome. A few rules keep the system honest.

## Before you open a pull request

```
npm run check                      # syntax, starter tokens, contrast
node bin/maverloom.mjs doctor
```

If you changed a script, run it. If you changed the motion kit or the brand kit builder, build a brand kit and run `scripts/qa-browser.mjs` on it; it must pass, including the reduced-motion and no-JS checks.

## What belongs here

- The method: pipeline documents, scripts, templates, agents, the motion kit.
- Nothing personal: no one's references, profile, tokens, mockups or project dossiers. Examples in documents are invented.
- Nothing bundled: no third-party skill, library, font or image. Add a pinned entry to `library/sources.json` or fetch at setup instead.

## Writing pipeline documents

- One document per step. Say what to read, what to produce, and when the step ends.
- State rules as things to do, with the reason. A rule nobody can check is a wish.
- Keep `SKILL.md` short; detail goes in `pipeline/`.
- Agent `description` fields must not contain `: ` (it breaks the YAML frontmatter).

## Adding an upstream skill source

1. Read the licence. Permissive only.
2. Scan the commit you intend to pin for `hooks:` in frontmatter, scripts, network calls, and instructions that grant autonomy (run unattended, never ask, push, publish).
3. Add the entry with the full commit hash, the folders to scan and any skills to skip. Mark it `optional` if it runs code on its own or is written to run unattended.
4. Add a row to the trigger map in `library/INDEX.md`.

## The floor

Changes may not weaken the accessibility floor or the checks that enforce it: AA contrast, visible focus, keyboard parity, a complete page under reduced motion and without JavaScript.

## The craft reference

Files in `craft/` are generated. To change one, edit its recipe in `craft/recipes/` and rebuild (`library/INDEX.md` has the commands). Do not edit generated files by hand: the next sync overwrites them. To leave an upstream skill out, add it to `craft/recipes/_ignored.json` with the reason. The carried text stays as its authors wrote it; what Maverloom needs to say differently goes in a recipe's `note`.
