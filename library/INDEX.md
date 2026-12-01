# Upstream sources

`sources.json` lists the open-source skill repositories that `craft/` is built from, each pinned to the commit the current craft documents were built at. The daily sync (`.github/workflows/sync.yml`, `scripts/sync-upstream.mjs`) moves the pins and rebuilds.

Nothing in this list is installed into Claude Code. The pipeline reads `craft/`.

## For maintainers

```
node bin/maverloom.mjs library                                   # fetch every source at its pinned commit into ~/.maverloom/library
node scripts/build-craft.mjs --upstream ~/.maverloom/library     # rebuild craft/ and craft/INDEX.md from the recipes
node scripts/build-craft.mjs --upstream ~/.maverloom/library --check    # report only
node scripts/sync-upstream.mjs                                   # what the scheduled job does: heads, rebuild, scan, move pins
node scripts/check-craft.mjs                                     # consistency of craft/ (runs in CI, needs no upstream)
```

- A recipe (`craft/recipes/<NAME>.json`) selects upstream sections by heading. Its format is documented at the top of `scripts/build-craft.mjs`.
- A skill that is deliberately not carried is listed in `craft/recipes/_ignored.json` with the reason. A new upstream skill that is in neither a recipe nor that list turns the next sync into a pull request.
- Rules for what is carried: the authors' text as written; no instructions to act without asking, to run unattended, or to post or publish; no hooks; a source's prescribed look is kept only as a marked example; conflicts with the pipeline get an "In Maverloom:" note in the recipe.
- `maverloom library --link` also installs the fetched skills into Claude Code, for comparing behaviour. It is not needed for normal use and brings back the per-session token cost.

Licences and copyright notices for the carried text: `craft/NOTICE.md`.
