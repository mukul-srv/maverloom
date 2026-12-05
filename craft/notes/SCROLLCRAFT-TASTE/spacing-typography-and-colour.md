---
tags: [craft, scrollcraft-taste]
summary: "setting the spacing scale, type roles and colour roles of a scroll-driven page"
---
Up: [[craft/SCROLLCRAFT-TASTE]]

## Spacing, typography and colour

Read this before writing markup, not after. Build without announcing the
checklist.

Everything here is a check on the **rendered result**, not on intention. "I used
a spacing scale" is not evidence; a computed value is.

---

### Spacing

Rhythm comes from the contrast between tight and generous, never from one value
repeated until everything weighs the same. If you can't point at which intervals
are the tight ones and which are the breaks, the page has no rhythm.

- Use the 4px-base scale (`--sc-1` … `--sc-11`). A 4-base gives the useful
  middle steps an 8-only scale misses.
- **More space above a heading than below it.** The gap belongs to the boundary
  between sections, not to the heading-and-body pair. Getting this backwards is
  the single most common spacing error, and it makes a page read as a list.
- Section padding is fluid (`--sc-section`). A phone should not inherit desktop
  air; 8rem of padding on a 375px screen is a scroll tax.
- Group by proximity before reaching for a container. If you added a border to
  show two things are related, the spacing was wrong first.
- Gutters scale with viewport (`--sc-gutter`). Full-bleed media goes edge to
  edge; text never does.

**Optical, not mathematical.** Equal computed padding around a shape with
uneven visual weight looks wrong. Correct against the render, not the number.

---

### Typography

- **Two families maximum.** Display carries voice, text carries prose. A third
  is a costume.
- **Tracking tightens as size grows.** A face set at 6rem with default tracking
  reads loose and amateur. The ramp handles this: `--sc-track-tight` on display,
  `--sc-track-normal` on body. This is optical correction, not decoration.
- **Body measure 45 to 75ch.** `--sc-measure` is 62ch. A full-width paragraph on
  a 1600px monitor is unreadable regardless of font size.
- **Line height inverse to measure.** Wider lines need more leading. Display at
  0.94 to 1.06, body at 1.6.
- **Light text on dark needs compensation on three axes**: slightly more line
  height, a touch more tracking, one step more weight. Dark-mode type set with
  light-mode metrics looks thin and blurry, and this is why.
- `text-wrap: balance` on headings, `pretty` on body. Free, and it removes the
  orphan word that makes a headline look accidental.
- Display max ~6rem outside a genuine hero moment. Bigger is not more confident.
- **Step the hero down one rung below ~700px.** `--sc-t-4xl` floors at 3.4rem,
  which is a *desktop* floor: at 390px it wraps a normal hero headline to six
  lines. `--sc-t-2xl` on the hero inside a phone media query fixes it. The
  portrait crop of the image is covered in SCROLLCRAFT-ASSETS.md; this is the portrait crop
  of the type, and it is missed more often.

**Font choice.** Inter is discouraged as a default: it is the most-used face in
AI-generated pages and it reads as a non-decision. Reach first for Geist,
Archivo, Outfit, Satoshi, Cabinet Grotesk, or the brand's own face. Inter is
correct when the brand asks for neutral, or when accessibility is the brief.

**Serif is not a synonym for premium.** "It feels editorial" is not a reason.
Use one only when the brand names it, or when the work is genuinely editorial,
luxury, or heritage and you can say why *this* serif fits *this* brand.

**Emphasis inside a headline** uses italic or bold of the same family. Dropping
a serif word into a sans headline for visual interest is amateur.

---

### Colour

- **Six roles, one accent.** Canvas, surface, ink, ink-soft, accent, accent-ink.
  The accent owns a region or a role; scattered tiny accents are confetti.
- **Lock the accent for the whole page.** A warm-grey site does not grow a blue
  CTA in section seven. **The one exception is a page that hard-cuts between
  light and dark grounds**, which physically cannot clear 4.5:1 on both with a
  single stop. That page carries a two-stop accent: one hue, two lightnesses,
  keyed to the ground family, redefined per section alongside the ink. Still one
  accent per ground, and still one hue for the page. Two different hues is not
  what this licenses.
- **Secondary text is tinted, never flat gray.** Derive it from the foreground
  or surface hue. `#888` on a warm dark ground looks dirty.
- **No pure black.** `#000` has no air in it. Off-black at minimum.
- Contrast, measured on the render: body ≥4.5:1, large text ≥3:1, controls and
  focus indicators ≥3:1.
- Drift keeps the whole page in one theme family. See SCROLLCRAFT-DEVICES.md §10.

**Redefining `--sc-ink` on a subtree does not re-ink the text under it.**
`color` is inherited as a *computed value*, so text whose `color` already
resolved on `<body>` keeps the body's ink no matter what the section redefines
the token to. Every page that inverts a ground mid-page hits this, and it fails
silently: an inverted section renders bone type on concrete at 1.15:1 while the
harness correctly classifies the line as light-on-dark and grades it in the
wrong direction. The fix is one declaration on the same subtree:

```css
.section--light { --sc-ink: #14110C; --sc-ink-soft: #4A443A; color: var(--sc-ink); }
```

Restate `color` wherever you restate the token. The same applies to any other
inherited property you drive from a token on a subtree.

**The premium-consumer palette trap.** Warm cream background, brass or clay
accent, espresso near-black text is the default reach for every artisan, food,
wellness and craft brief, and it makes every such brand look identical. Do not
default to it. Rotate: cold silver and chrome; deep forest with bone and amber;
true off-black with warm tan; cobalt against a single neutral; olive with brick.
Use cream-and-brass only when the brand names those colours.

**The AI-purple trap.** Violet-to-blue gradients, neon glow, glowing buttons.
Not unless the brand asks.

---

> In Maverloom: the palette, fonts and world come from the concept and, as far as the Brand level admits, the profile. Values shown here are examples.

*Source: scroll-craft (nateherkai/scroll-craft)*
