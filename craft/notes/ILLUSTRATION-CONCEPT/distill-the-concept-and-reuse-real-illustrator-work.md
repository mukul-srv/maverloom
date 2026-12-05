---
tags: [craft, illustration-concept]
summary: "before choosing what to draw, and why hand-drawn path data is avoided"
---
Up: [[craft/ILLUSTRATION-CONCEPT]]

## Distill the concept and reuse real illustrator work

Produce **one** beautiful, on-brand illustration for a concept by matching it to a real unDraw illustration and recoloring it to the brand — never by hand-drawing. unDraw's figures are dozens of hand-placed bezier anchors from a professional illustrator; freehand-generating path coordinates produces crude pictograms, not art. The quality lives in the real path data, so this skill reuses it: match → recolor → (compose, if needed) → deliver. The output is genuinely illustrator-grade because it *is* the illustrator's work, just made on-brand.

### Step 1 — Distill the concept

Reduce the input to one sentence — "this is fundamentally about ___" — plus a few keywords. If the content genuinely holds two ideas, that's two illustrations, not one crowded brief.

### Step 2 — Match to the best illustration in the library

Read `~/.ideagram/undraw/index.md` (run `scripts/build_library_index.py` first if it doesn't exist or the library changed). Match the concept's keywords against each entry's keyword list — prefer a match on the *scene*, not just a loose word overlap: a dashboard/analytics concept wants an illustration with a screen or chart; a teamwork concept wants one with multiple figures. If several are close, pick the one whose scene most literally embodies the concept (see the worked example below). If nothing in the library is a real fit, say so and either ask the user to grab a closer one from undraw.co or fall back (Step 5) — don't force a bad match.

**Worked example:** "an AI creative director composing a whole design system from one prompt" → not literally "AI" or "design system" in any filename, but `mobile-site-builder` (a person actively laying out screen components) is the closest *scene* match — the visual metaphor matters more than exact keyword overlap.

### A whole illustration is a SCENE, not a floating figure

This is the biggest thing the old primitive approach got wrong. A real unDraw illustration is layered:
1. **Background** — a large light panel, a big screen, a window, or an abstract shape (`#e6e6e6` / faint accent), often the biggest element.
2. **Midground** — the device/object the scene is about (a phone, monitor, chart), carrying the accent.
3. **Figure(s)** — often *smaller* than you'd expect, positioned relative to the background element, interacting with it.
4. **Decorative bits** — a plant, floating dots, small shapes, a ground shadow.

A figure alone on white reads as unfinished. The background + midground are what make it a designed illustration. When composing, always build the scene, not just the person.

### The two reliable operations (and one fragile one)

**Reliable — transplant a whole component into a new scene.** A whole figure group, or a whole background/device group, lifts cleanly:
1. Find the component's `<g transform="translate(...)">` in the source.
2. Extract it with brace-matching (`<g>`…`</g>` depth counting), keeping any parent `transform` that positions it.
3. Drop it into a fresh `<svg>`, wrapping in a `<g transform="translate()/scale()">` to place and size it. Measure the real bounds with the browser's `getBBox()` on the group rather than guessing the viewBox — nested transforms make eyeballing wrong.
4. Recolor to brand.

**Fragile — recombining sub-parts** (grafting an arm from figure A onto torso B). Each sub-part is drawn in its own coordinate space, angle, and shading direction, so they don't cleanly connect and it looks like a Frankenstein. Avoid unless you're prepared to hand-fix the join. Reuse whole figures instead.

### Honesty

Say what actually happened: which illustration was matched and why, whether it was recolored, and if you fell back to generated primitives because there was no library, say that plainly and note the quality gap rather than presenting it as equal. Respect the sourcing model — reuse real unDraw art from the user's local library for their own sites; never redistribute unDraw's files into a public repo.

> In Maverloom: the local unDraw library (`~/.ideagram/`), its index script and 'Step 5' (the upstream fallback to generated primitives) are the upstream skill's own kit and are not bundled; the method that carries over is one sentence per concept, a match on the scene rather than the word, whole components reused rather than limbs recombined, and saying plainly which path produced the image. Third-party illustration files are used only under their licence and never redistributed in a public repository.

*Source: ideagram (codeswithroh/tastemaker)*
