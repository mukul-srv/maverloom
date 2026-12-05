---
tags: [craft, illustration-styles]
summary: "writing any illustration SVG"
---
Up: [[craft/ILLUSTRATION-STYLES]]

## The card file

These rules hold in every `illustration-*` style. They come from 42 hand-written SVG cards that blind judges scored against commercial illustration packs, and from the faults a designer kept catching in close-ups. Each rule names the failure it prevents.

- One self-contained `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">`. A 4:3 card, drawn at 480 wide; every number in the style specs assumes that width.
- No `<style>`, no `class`, no `<script>`, no `<image>`, no `<foreignObject>`, no external `href` or `url()`. Presentation attributes only. *Failure prevented:* a card that loses its colours when pasted into a page whose CSS also styles `.hand` or `path`, or that breaks inside a sandboxed embed.
- Pick a short id prefix per card (`dk-`, `cr2-`) and start EVERY id with it: gradients, patterns, filters, clipPaths, masks. *Failure prevented:* two inline cards on one page share `id="grain"`, and the second card silently renders with the first card's filter.
- A full-card background, when the style has one, is a square full-bleed `<rect width="480" height="360">` with no `rx`. The page's card container rounds the corners. *Failure prevented:* a double radius, with a white sliver at each corner.
- Text: `font-family="ui-sans-serif, system-ui, sans-serif"` or `ui-monospace`. Draw wordmarks and big lettering as paths. Keep words to a few; a card is not a slide.
- Write a small generator (Node or Python) when the style repeats marks: hatching, halftone dots, wobbly brush outlines, grass blades, brick clusters. Hand-place the character and the hero object. Keep generators seeded so a re-run gives the same card.

*Source: illustration-flat (MengTo/Skills)*
