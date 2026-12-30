---
tags: [craft, sections-library-nav-proof]
summary: "before using any recipe in the library"
---
Up: [[craft/SECTIONS-LIBRARY-NAV-PROOF]]

## What every recipe assumes

- **Frame.** `system.css` at 1440: `.wrap` 1280 at x 80, gutter 24, h1 84,
  h2 56; at 390: 342 at x 24. Every section is as tall as its content, its h2 first, `--padt` over
  it and `--padb` under its last block (`SECTIONS-LAYOUT.md` section 2); the "At 1440" sizes below are what
  the content takes, never a screen to fill. Never add a number the system lacks; a missing value
  becomes a token.
- **Splits.** Align the top edges. Keep text first in the markup and at phone width, including the mirrored composition.
- **Cards.** For a quiet page use these roles with the panel placements in `CARDS.md`. Keep repeated features, services, steps, posts and people open. A picture may sit above the title and sentence. Put plans with a price and action, goods, rooms and documents in a flat `.card--boxed` or `.card--plan` when the whole item needs a boundary. Use 16px corners, a visible 1px edge or a tint, and no resting shadow. Padding and gaps are 24px on desktop and 20px on phones. Separate ordinary lists with space. Keep hairlines for tables, definitions, fields and the top of the footer.
- **Grounds in frames (tech).** The page has one effect and one card group's still grounds.
  Where a recipe below says "the card ground", it means that group's dealt id
  with its own seed per panel; "the effect" means the page's one effect, only in the hero or the one
  `[data-visual]` frame. Every other frame takes the lit ground plain (`.frame--lit`), a flat
  `--g-alt` panel, a photograph or a diagram. Product, service and place use flat grounds.
- **Fragments** are pasted from `assets/ui/<name>/fragment.html` into their slot and rewritten:
  every name, number, subject, app and logo becomes the client's.
  They sit in a `.stage` at their true size (`meta.json` `size`,
  `fluid`), never scaled, at the place the recipe names (else `meta.json`'s `place`). A `.fit` slot
  takes only a fragment whose minimum width fits it (`CARDS.md`): 324 in a 2x2 card at 1024, 256 in
  a span-4 card. The edge rule (every edge 24px clear, or cut by 24px or more with a fade) holds at
  1440, 1280, 1024 and 768; move `--ax`/`--ay` until it does. On the phone cards.css places each
  fragment 16px in, its top at `--ay-sm` (24px unless set).
- **Motion.** A UI fragment holds its finished picture. A looping group has a pause button. See `motion.md` for timings.
- **Classes.** Use the kit markup below. Put a composed section's scoped layout rules in the page's `own-css` block (`compose.md`).
- **Pictures.** Use the ladder in `IMAGERY-ICONS-PERF.md`. A project, room or product may carry one fact line under house rule 1 in `COPY.md`.
- **Names** in the examples (Ferrow, Rotaro, Kestrow, Ledgewick, Clausewise, Fenn, Halden...) are
  invented to show the form. Copy how they are written, never the words. Proof, quotes, customers
  and figures come only from the brief (`COPY.md`).
- **Logo, buttons, links.** `.nav__logo` holds the client's SVG, else the dealt mark and the name
  (the same in the footer). Buttons take the dealt look from `<html data-buttons>`; the nav's main
  action is `.btn.btn--primary` at the one button height (`SECTIONS-SYSTEM.md` Nav). Nav words, buttons and footer links go to `#ids`, the logo
  to `#top`, Contact to `#contact`; Privacy and Imprint to pages you write, or left out.

> In Maverloom: the frame numbers, the never-mirrored split and the kit's fragments and classes are the source's system: read the numbers as proportions and the fragments as descriptions of real product UI.

*Source: taste-skill (Leonxlnx/taste-skill)*
