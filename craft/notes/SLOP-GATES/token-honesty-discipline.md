---
tags: [craft, slop-gates]
summary: "gates 48 to 51: named tokens only, no visible attribution, honest fallbacks, redundant captions"
---
Up: [[craft/SLOP-GATES]]

## Token & honesty discipline

48. **No mid-render token improvisation.** Every color and every `font-family` in the artifact references a named token (`var(--color-accent)`, `font-family: var(--font-display)`). An inline hex / `oklch()` / `rgb()` value, or a `font-family: "Some Font"` that bypasses the token block, means the model picked the palette then freestyled past it. Lift the value into the token block as a named variable, or replace it with an existing token.
49. **No attribution hindrance anywhere on the page.** No "Photo by …," no "Icons by …," no visible credit line. The default sources (Openverse CC0 photos, ideagram illustrations, Iconify icons) are attribution-free by license — a *visible* credit means an attribution-requiring source slipped in; swap it. Voluntary source credits belong in a code comment (the `CREDITS` block `fetch_photos.py` writes), never rendered as page text.
50. **Honest about fallbacks.** If asset generation fell back to curated icons + code-native visuals because no image-gen tool was available, that's stated plainly, not implied to be custom-generated.
51. **No caption that just narrates what the visual already shows.** Before writing a caption under a proof visual, check whether the visual already labels itself (tags, headers, on-image text). If it does, a caption restating the same fact in prose is redundant chrome, not clarification — cut it rather than trim it. This is a stricter case of the show-don't-tell rule (item set above), applied specifically to captions: the failure isn't just "worded defensively," it's that a caption exists at all where the visual already speaks for itself. When a caption genuinely adds information the visual can't carry, state it directly and stop — never as a defense of its own authenticity ("this is the real X, not a mockup," "genuinely Y, not staged"). Real, confirmed instance: a compare-slider hero visual already tagged "no skill" / "tastemaker" on the image itself did not need "Same prompt, both times" underneath it — the user flagged the caption twice, first for the defensive wording, then for existing at all, before the fix was to delete it, not further edit it.

> In Maverloom: gate 49 is an upstream house rule and its default sources (Openverse, ideagram, Iconify, `fetch_photos.py`) are the upstream skill's own. Here every asset's source, licence and attribution go in the asset ledger, and a credit that a licence requires is shown.

*Source: tastemaker (codeswithroh/tastemaker)*
