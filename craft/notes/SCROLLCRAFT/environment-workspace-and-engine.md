---
tags: [craft, scrollcraft]
summary: "before the first build that uses the carried engine: the preflight, where builds and the fingerprint registry live, and the rule that the engine is never edited"
---
Up: [[craft/SCROLLCRAFT]]

## Environment, workspace and engine

### Bootstrap

Environment, not a stage of the work. Do it once the interview is answered and
before Step 1.

**Run the preflight rather than checking by hand.** It knows the failure modes
that otherwise surface later as misleading errors, chiefly a stripped ffmpeg
that reports a missing filter as a syntax error in your command:

```bash
node runtime/scroll-craft/scripts/doctor.mjs
```

It reports node, a full ffmpeg build, playwright and Chrome, the API key, and
the resolved workspace. Required failures exit non-zero. Say plainly which items
are missing rather than working around them silently.

#### The workspace

Builds and the fingerprint registry live in one directory, and **it is resolved,
never assumed**:

```bash
node runtime/scroll-craft/scripts/workspace.mjs --ensure     # prints it, creates it, seeds the registry
```

Resolution order, first hit wins:

1. `SCROLLCRAFT_HOME`
2. the nearest `.scrollcraft.json` walking up from the cwd, `{ "workspace": "..." }`
3. `<project root>/scrollcraft`, where the project root is the nearest ancestor
   holding a `.git`

So a build folder is `<workspace>/builds/<name>/` and the registry is
`<workspace>/FINGERPRINTS.md`. The registry starts **empty**: the gate exists to
stop you repeating yourself, so your first build has nothing to clear.

If you already keep builds somewhere else, drop a `.scrollcraft.json` at your
project root pointing at it and nothing moves.

#### The rest

1. `KIE_AI_API_KEY`, **only if you are generating assets.** A build from the
   user's own photos and footage needs no key and no spend, and that is a
   first-class route, not a fallback. Confirm balance with
   `node runtime/scroll-craft/scripts/kie.mjs probe`. A still costs cents and a 5s clip costs
   more; a six-act page with two clips is a small spend, not a large one.
2. A brand kit if one exists (colours, logo, type, existing product shots). If
   the brand has a folder in this repo, read it before generating anything, and
   obey its hard rules. A brand that forbids invented numbers means no stat
   counters, however good they look.

Copy `runtime/scroll-craft/engine/scrollcraft.js` and `runtime/scroll-craft/engine/scrollcraft.css` into the build folder.
Never edit the engine per-project; it is the mechanism. Theme it with tokens and
write your own markup.

> In Maverloom: the page is built in the project (`.maverloom/mockups/` or the repo), not in a scroll-craft workspace. Set `SCROLLCRAFT_HOME` to `~/.maverloom/scroll-craft` so the fingerprint registry is one file per machine across projects. kie.ai is a paid outside service. `kie.mjs` is never run without the owner's explicit approval and their own key; their own photos and footage are the first route, and a generated asset is listed in the handover.

*Source: scroll-craft (nateherkai/scroll-craft)*
