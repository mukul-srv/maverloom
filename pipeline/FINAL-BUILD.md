# Steps 7 and 9. Final build and verification


## 7. Build the approved direction, static first

1. Where: the real repo if one exists (D1), otherwise `.maverloom/final/`. Read the repo's real content and data; no placeholder survives into a final when real content exists.
2. Composition statement at the top of `.maverloom/CONCEPT.md` (or a short `final/NOTES.md`): one governing world or material, one accent, one type system, the role of each kept idea and the beat where it sits, what was dropped. This is the TM-15 check; a final that cannot state it in six lines is a kitchen sink.
3. Tokens: start from `<profile>/tokens/tokens.css`. Project hues, faces and dials go in a project token layer (`final/project-tokens.css` or the repo's theme file), never as edits to the shared tokens. General voice: use the token *structure* (semantic names, scales, motion tokens) with the project's own values.
4. Structure every screen and state: default, hover, focus, active, disabled, loading, empty, error; long and short content (`break-ui`). Mobile is its own composition (`pipeline/MOBILE-RECOMPOSITION.md`).
5. Assets: `asset-scout` for anything not original; licences in `.maverloom/ASSETS.md`; attribution in the project's `ATTRIBUTION.md`.
6. Look at it in a browser at 1440 and 390 px. Fix what is wrong before any motion work. Critique once with `impeccable` (critique) or `library/skills/jakub-krehel/better-interface`, not both.

## 8. Motion and effects pass

`pipeline/MOTION-DIRECTION.md`: write `MOTION-SCORE.md`, build the first viewport and the set-piece, roll out section by section, review, cut what earned no beat. The Motion level comes from `DIRECTION.md`; the tool layer stays at 1.

## 9. Verify, then hand over

```
node scripts/qa-browser.mjs --dir .maverloom/final --out .maverloom/final/screenshots     # or --url <dev server>
python scripts/validate-tokens.py
python scripts/check-contrast.py
```

Read the screenshots: desktop, mobile, reduced motion. Then the checks no script does: keyboard-only pass through every pinned scene, a real phone for frame rate and touch, 200% zoom, a screen reader on the main path. Say which of these were done and which were not.

Definition of done:

- [ ] Matches the approved direction; every Locked item in `STATE.md` is present, no Rejected item is.
- [ ] Real content, or every placeholder marked.
- [ ] All states designed; mobile recomposed.
- [ ] `MOTION-SCORE.md` exists and every animated section names its beat; reduced-motion and no-JS states are complete pages.
- [ ] QA scripts pass; manual checks reported honestly.
- [ ] Adaptation record for every deviation from the profile (`<profile>/PRINCIPLES.md`, a "mine" voice only), project-local by default.
- [ ] `STATE.md` updated: phase, files, skills used.

Then show the owner. Changes they ask for are recorded in `STATE.md` and applied; a change of direction reopens the feedback loop for that part.
