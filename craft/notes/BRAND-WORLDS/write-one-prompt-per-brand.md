---
tags: [craft, brand-worlds]
summary: "the prompt spine"
---
Up: [[craft/BRAND-WORLDS]]

## Write one prompt per brand

Use one image-generation call per distinct brand. Do not request five different concepts as variants of one prompt.

Use this prompt spine:

```text
Use case: style-transfer
Asset type: 16:9 landscape brand campaign key visual
Primary request: Create an original identity image for "<NAME>" at approximately <DIAL>% similarity to Image 1's high-level visual grammar.
Input images: Image 1 is the primary visual-language reference; Image 2 is the current concept/content anchor when present.
Brand meaning: <specific meaning and promise>
Scene/backdrop: <new world tied to that meaning>
Subject: <new people, action, and brand ritual>
Style/medium: <reference-adjacent medium and tactile surface>
Composition/framing: <shared composition logic with a materially new arrangement>
Color palette: <relationship to the reference, not exact color sampling>
Text (verbatim): "<NAME>"
Typography: <shared scale/placement logic with original letterforms>; render exactly once.
Constraints: preserve the requested similarity range and brand meaning; original scene; no extra text; no watermark.
Avoid: exact source poses, objects, layout, motif arrangement, marks, slogans, and letterforms.
```

For an unusual name, spell it once in the prompt, for example `M-O-S-S-W-E-F-T`, then require the normal wordmark exactly once.

> In Maverloom: every image-generation call spends credits; tell the owner how many images the set needs and generate only after the owner agrees.

*Source: generate-reference-inspired-brand-worlds (MengTo/Skills)*
