---
tags: [craft, slop-gates]
summary: "gates 14 to 19: default gradient, contrast for every pairing, tinted neutrals, accent footprint"
---
Up: [[craft/SLOP-GATES]]

## Color & contrast

14. **Not the default gradient.** Indigo-to-purple (or blue-to-cyan) diagonal gradients on hero sections/buttons are the single most recognizable "AI made this" signal — including a `background-clip: text` gradient headline, which no mood allows. If the locked style didn't call for a gradient, don't add one out of habit.
15. **Contrast checked for every pairing used, not just body-on-background.** Body text vs. its background hits 4.5:1 (WCAG AA), verified against the real hex values. But that's not enough: check the palette *as used*. Run `scripts/check_contrast.py --matrix ...` to get the legal-pairings set, and confirm every pairing the build actually introduced (a badge fill with its label, a disabled state, a hover, a state-carrying border) is in the text-safe or UI-safe list for its purpose. A palette color used as a fill with white text is the classic miss: it can pass body-on-background and still be illegible as a button. See `references/style-lock-format.md`'s Color contract. Purely decorative hairline borders are exempt from the 3:1 floor; a border that's the only thing conveying state is not.
16. **The contrast failures that ship most often.** Fail on any: **button text ≈ button fill** (text color and fill within ~5% lightness in OKLCH — the black-on-black bug where the model forgot the on-fill color); **a dark section left with ink-on-ink** (any panel with OKLCH lightness < 50% must also swap its text to a light color in the same rule, and nested children must inherit it); **an accent used as a text-bearing fill with no verified on-accent color**. These are the real-world failures a single body-on-bg check misses.
17. **Neutrals are tinted toward the anchor hue, not flat grey.** Pure `oklch(... 0 ...)` neutrals read as flat and disconnected from the palette. *Mood note: technical (and any deliberately monochrome/minimal build) may use zero-chroma neutrals — the Stripe/Linear school; every other mood tints neutrals toward the anchor hue.*
18. **Accent stays an accent (~≤5% of any viewport).** If the accent covers more than ~5% of a screen by area (solid fills, large accent headings, full-bleed accent bands), retreat — accent is for emphasis, not filling. *Mood note: playful may run a higher accent footprint when the color energy is the point.*
19. **Nothing contradicts the "Do not" list** in `.tastemaker/style-lock.md`, if the project has accumulated specific rejections.

> In Maverloom: WCAG AA contrast is a floor that never bends; gradient, neutral tint and accent share are looks set by the concept and the owner's profile, flagged only when reached for by reflex. The 'Do not' list in gate 19 is the project's recorded rejections. The `references/...` files, `scripts/...` and `.tastemaker/...` paths a gate cites are the upstream skill's own and are not carried here; apply the rule the gate states.

*Source: tastemaker (codeswithroh/tastemaker)*
