---
tags: [craft, scrollcraft-taste]
summary: "motion rules for the page, the states every control needs, and the browser chrome around it"
---
Up: [[craft/SCROLLCRAFT-TASTE]]

## Motion, states and browser surfaces

### Motion

The scroll devices are the page's motion. Everything else is small and fast.

- `transform` and `opacity` only for anything continuous. `clip-path` is the
  sanctioned third for wipes. Never animate width, height, margin, padding, top
  or left, and never `transition: all`.
- **Never `ease-in` on UI.** It delays the moment the eye is already on.
  `ease-out` at 200ms feels faster than `ease-in` at 200ms.
- Built-in CSS easings are too weak. Use `--sc-ease-out`
  (`cubic-bezier(0.23, 1, 0.32, 1)`).
- **UI transitions under 300ms.** Hover 120-180ms, buttons 100-160ms. Scroll
  devices are exempt: they are paced by the hand, not by a duration.
- **Never `scale(0)`.** Enter from `scale(0.95)` + `opacity: 0`. Nothing in the
  real world appears from nothing.
- Press feedback on anything pressable: `scale(0.97)` or `translateY(1px)`.
- Stagger group entrances 30 to 80ms. Longer feels slow.
- Gate hover motion to `(hover: hover) and (pointer: fine)`; touch fires false
  hovers on tap.
- Reduced motion means **fewer and gentler, not zero**. Keep the opacity that
  carries comprehension, drop every position change.

---

### States and content

- Every interactive element gets hover, focus-visible, active and disabled.
  A page with only the resting state is half-built.
- **Focus-visible must be visible.** Themed to the accent, with offset.
- **Button text fits on one line at desktop.** A wrapped CTA is broken. Primary
  CTA labels are one to three words.
- **One label per intent.** "Get in touch" in the nav and "Let's talk" in the
  footer are the same button with two names. Pick one and use it everywhere.
- **Check button contrast.** White text on a light button, or a ghost button on
  a photo with no scrim, fails.
- Real copy, not lorem. Real names, not "John Doe". Real numbers or no numbers.
- **No invented statistics.** Fake precision (`4.1×`, `92%`, `48k`) is a legal
  and credibility liability, not a design element.

---

### Browser surfaces

The parts you did not draw still carry the design, and this is the cheapest
signal that a page was built rather than assembled. It is also the step that
gets skipped most reliably. `scrollcraft.css` themes all of these; if you fork
it, keep them:

selection colour, caret colour, focus ring, scrollbar, underline offset and
thickness, tabular numerals in anything that counts or tabulates.

---

> In Maverloom: under reduced motion the pipeline's floor applies: no pinning, scrub, parallax or smooth scroll; opacity fades are allowed.

*Source: scroll-craft (nateherkai/scroll-craft)*
