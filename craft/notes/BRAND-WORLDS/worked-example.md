---
tags: [craft, brand-worlds]
summary: "the shared visual spine, one brand prompt and the closer-V2 instruction"
---
Up: [[craft/BRAND-WORLDS]]

## Worked example

### Shared visual spine

Apply these constants to all five prompts:

```text
Asset type: 16:9 landscape brand campaign key visual.
Similarity target: approximately 70% adjacent to the primary reference's high-level visual grammar.
Style/medium: saturated vintage editorial photomontage printed like a 1970s woven tapestry; pronounced coarse halftone across the full frame; tactile analog color separation.
Composition: lush layered foreground, expressive people in the middle distance, tall organic forms and a bright sky opening behind.
Palette relationship: deep black-green shadows, cobalt blue, burnt orange, warm cream, and turquoise accents.
Typography: large white rounded geometric monospaced display wordmark across the central band; original letterforms; render the requested name exactly once.
Originality constraints: create new people, poses, clothing, objects, motif arrangement, spatial path, and wordmark design. Do not recreate the reference layout, brand, slogans, or identifiable composition.
```

### MOSSWEFT

```text
Primary request: Create an original identity image for "MOSSWEFT".
Brand meaning: A regenerative materials laboratory growing textiles from mycelium, moss, and agricultural waste.
Scene/backdrop: A theatrical biomaterial garden made from woven moss mounds, flax blossoms, mycelium forms, clipped living structures, and draped natural fibers.
Subject: Three contemporary material artists in sculptural woven clothing exchange and stretch large fiber ribbons.
Signature motif: Living textile arches growing directly from the garden.
Text (verbatim): "MOSSWEFT" — M-O-S-S-W-E-F-T.
Avoid: Generic fashion posing, literal laboratory equipment, or copied flower arrangements.
```

### Closer-V2 iteration

Use this when V1 is too far from the reference:

```text
Input images: Image 1 is the primary visual-language reference; Image 2 is the current brand concept.
Primary request: Move Image 2 from a broadly inspired direction to approximately 70% adjacency with Image 1's high-level visual grammar.
Keep unchanged: exact brand name, brand meaning, core subject, and output aspect ratio.
Move closer in: scene density, depth layering, print or tapestry texture, palette relationships, theatrical human presence, and wordmark scale and placement logic.
Keep original: people, poses, clothing, motifs, spatial arrangement, exact colors, letterforms, and all source marks.
Constraints: render the brand name exactly once; no extra text; no watermark; save as V2 without overwriting V1.
```

Before accepting the result, confirm that at least four signature elements differ from the source and that the five brands still differ from one another in meaning, ritual, environment, and motif.

> In Maverloom: the upstream example set has five brands, of which one is carried; its tapestry medium, palette and wordmark style belong to that example, and the look comes from the project concept.

*Source: generate-reference-inspired-brand-worlds (MengTo/Skills)*
