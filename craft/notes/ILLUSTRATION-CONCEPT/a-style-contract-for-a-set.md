---
tags: [craft, illustration-concept]
summary: "making several illustrations read as one system"
---
Up: [[craft/ILLUSTRATION-CONCEPT]]

## A style contract for a set

Every illustration this skill produces follows the same visual grammar, on purpose — a set of illustrations that all follow one grammar reads as one system (shareable, brandable); a set that each improvise their own style reads as clip art.

### Color: exactly two, always

- **One base/outline color** — near-black, used for figures, outlines, and structural elements. Default: `#262631`.
- **One accent color** — used for the single "pop" element per illustration (the thing the concept is actually about: the shield's face, the bulb's glass, the chart's highlighted bar). Default: `#6C5CE7`, but this is the one thing a caller should expect to customize per brand.
- **Never a third color, never a gradient.** If a scene seems to need a third color, that's a sign the composition is trying to depict too much at once — simplify the scene instead of expanding the palette. This constraint is what makes recoloring reliable (`scripts/recolor_svg.py` assumes exactly this two-color convention) and what makes the output actually look like one coherent family rather than assorted clip art.

### Shape language

- Flat fills only. No shadows, no bevels, no gradients, no photorealistic rendering.
- Rounded corners on human-made objects (devices, furniture, signage) — sharp corners read as colder/more technical than the friendly, approachable register this style targets.
- Circles and capsule shapes for anything organic (heads, limbs) — this is what keeps figures reading as simple/abstract rather than attempting (and failing at) realistic anatomy.
- Generous negative space. A cluttered illustration with 6 objects competing for attention explains nothing; a spare one with 2 objects and a clear focal point explains instantly.

### Composition

- **One concept, one scene.** Resist the urge to depict every aspect of the input content — pick the single idea that explains it fastest and build the whole illustration around that (see the concept to metaphor lookup above for how to choose it).
- **One clear focal point.** The accent color should land on the thing that matters most in the scene, not be spread evenly across several elements — if everything is accented, nothing is.
- **Default to including a human figure, not a bare object.** This is the single biggest thing that makes unDraw-style illustration read as "explaining an idea to a person" rather than "a stock icon" — almost every unDraw illustration has a character *doing something* with the concept, not just the concept floating alone. So the default composition is a figure (usually `figure-pointing.svg`, gesturing toward the prop as if presenting or explaining it) plus the prop that carries the actual concept — not the prop by itself. Reach for a bare, figure-less prop only when the illustration is meant to work as a small standalone icon (e.g. inline next to a heading) rather than as a scene — that's the exception, not the starting point.
- Canvas: build on a `400 400` viewBox per primitive; when composing a scene from multiple primitives, lay them out with simple `transform="translate(x y)"` groups rather than editing each primitive's internal coordinates — this keeps primitives reusable and each new composition low-risk.
- **Mirroring is a legitimate composition tool, not just translation.** Most figures/props are symmetric, so two copies placed side by side read as identical twins, not as "facing each other" or "moving in a direction." Wrap a copy in `<g transform="translate(x y) scale(-1,1) translate(-w 0)">` (mirror around its own width `w`) when a scene needs orientation or facing — e.g. two figures flanking a shared object read more intentionally when mirrored toward it.
- **When a concept needs to distinguish multiple actors of the same kind** (two different people's cursors, two competing options), don't reach for a third color — that breaks the two-color rule this whole system depends on. Vary fill-vs-outline instead: one instance solid-filled in the base color, the other outlined in the base color with an accent fill. This preserves the two-color contract while still making two things visually distinct.

### What this style is not

Be upfront about this rather than overclaiming: this produces clean, simple, geometric flat illustration — closer to a flat icon-illustration hybrid than to unDraw's own more detailed, organically-posed artwork. It's a legitimate, widely-used register (plenty of real products ship exactly this level of simplicity) and it composes and recolors reliably, which is the actual point — but it is not a pixel-for-pixel match to any specific illustrator's hand-drawn style, and shouldn't be presented as one.

This is the style contract for **generating** original illustrations with an image model — the path that lifts ideagram past "recolor what's in the library" to "create a beautiful, on-brand illustration for any concept." Every generated image obeys this DNA so a set of them reads as one designed system, not assorted stock art.

The aesthetic target is *modern editorial flat illustration* — the register of unDraw, Storyset, and top SaaS marketing sites: clean, confident, characterful, a little bit art-directed. Not corporate clip art, not AI-slop.

### One sentence

Clean modern flat-vector illustration on a calm background: proportioned, characterful people or a single strong metaphor object, one confident brand accent against a restrained neutral palette, generous whitespace, one clear focal point — the kind of image a tasteful design studio would ship on a product's landing page.

### Must

- **One idea per image.** Depict a single concept, action, or metaphor — not a busy montage. If the brief has two ideas, that's two images.
- **One clear focal point**, carried by the brand accent. The eye should land in one place first.
- **A real scene, not a floating object.** Ground the subject: a surface, a soft background shape, a subtle shadow, a suggested environment. (See the structure, metaphor and scene section — this is the thing amateur output most often misses.)
- **Generous whitespace / calm negative space** — the subject occupies ~50–65% of the frame; the rest breathes.
- **Proportioned characters** when people are used: natural ~7–8 head proportions, relaxed poses, simple faces. People should look designed, not deformed.
- **Cohesive palette:** a restrained set of neutrals + skin tones + exactly one **brand accent** color (passed in per request). The accent is the only saturated color and it lands on the focal point.
- **Consistent light, flat rendering:** soft flat shapes, gentle long shadows or a single soft drop shadow at most — depth through layering and one subtle shade, not heavy 3D.

### Palette model

- **Neutrals:** off-white/very-light background, mid-grey and charcoal for structure and line, near-black sparingly.
- **Skin/organic:** natural muted skin tones (never one flat silhouette for a person).
- **Accent:** ONE brand color (the request's hex). It is the loudest thing in the frame and marks the focal point. Optionally one *tint/shade* of it for a secondary surface — never a second unrelated hue.
- Restraint beats variety. If a third color feels needed, the scene is trying to say too much — simplify.

### Absolutely never (the anti-slop list)

These are the tells that make generated illustration look cheap or generic — forbid them explicitly in every prompt:

- No rainbow/multi-hue palettes; no indigo→purple or blue→cyan default gradients.
- No glossy 3D, no bevels, no drop-shadow-everywhere, no glassmorphism, no neon glow.
- No busy or textured backgrounds, no photo-collage, no realistic photography mixed in.
- No corporate clip-art, no generic "diverse team high-fiving," no stock-vector stiffness.
- No cute children's-book or mascot-poster cartooniness (unless the brand is explicitly playful).
- No dense infographic / PowerPoint / flowchart-with-every-node-labeled look.
- No text baked into the image unless a label is essential (and then ≤3 short words).
- No deformed hands/faces — prefer simple, confident features over ambitious detail that breaks.

### Aesthetic direction

Confident, tasteful, a little bit clever. Clean but not sterile; simple but not empty; characterful but not busy. It should feel *art-directed by someone with taste*, not auto-generated. When in doubt: fewer elements, more whitespace, one strong idea, one accent.

> In Maverloom: this section joins two upstream contracts: the first (to 'What this style is not') is for scenes composed from flat two-colour primitives, the second (from 'This is the style contract for generating') is for generated images. Their flat register, default hex values and single saturated accent are one example of a contract. The grammar (palette size, shape language, figure style) is set by the project's concept and the owner's profile; what carries over is that a set has one grammar, one idea per image and one focal point.

*Source: ideagram (codeswithroh/tastemaker)*
