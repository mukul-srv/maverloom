---
tags: [craft, sections-layout]
summary: "content windows, top alignment, fill, separation, the close and footer as one, scroll tricks"
---
Up: [[craft/SECTIONS-LAYOUT]]

## One section per screen

**The judge tile.** The "shot" is the screen at scrollY = k x H (k x 900 at 1440x900, k x 844
at 390x844). Every tile shows exactly one section, the hero included. Plan the page as a list of
screens before building. `html { scroll-padding-top: 0; scroll-behavior: auto }`, so an anchor jump
lands on a tile (the fixed header covers the top of the section's padding).

**The shell.** `body` renders only `header.nav`, `main`, `footer.closing` and, on a phone,
`nav.actionbar` (plus script, style, template). No popups, newsletter modals, chat bubbles, help
pills, back-to-top squares, badges, award strips or asks in a modal; nothing else is fixed.

**The section box.** `main > section` and `footer.closing` are `height: calc(var(--h,1) * 100svh)`,
padded `--padt` above and `--padb + --bar` below; `--h` is 1 or 2. Under 640px non-hero sections use
`100lvh` and `--hm` (set it when stacking makes the content taller). `.wrap` is a section's only
in-flow child (`z-index: 1`); a layer sits beside it. Never `min-height` alone, never `dvh`, never a
third screen, never a height set by script.

```html
<section class="section" id="features" style="--h: 2"><div class="wrap"> the h2 first, then the content </div></section>
```

**Content windows** (content height c, the h2's top to the last content's bottom; one screen holds
708px at 1440x900, y 120 to 828):

| c at 1440x900 | Screens |
|---|---|
| under 360 | merge into the section above, or add the picture it lacks |
| 360 to 495 | one screen, a warning: give it its picture |
| 495 to 708 | one screen |
| 708 to 1,320 | no height fits: cut to 708, split into two sections (each 495+ with its own h2), or `.g2` |
| 1,320 to 1,608 | two screens (1,200 to 1,320 warns) |
| over 1,608 | split |

At 390 (`--padt` 96, `--padb` 48 plus the bar): one screen holds 464 to 700 - bar, two hold 1,268
to 1,544 - bar; between, use `.g2m` or cut the phone copy. Split or cut a long feature grid; never
shrink it.

**The tablet (640 to 1023; the judges hold it upright at 768x1024 and 820x1180).** There the box
grows past its screens rather than overlap, so a section a little too tall pushes every later
section off the screen grid and each tile shows one section's tail and the next one's head, cards
cut by the tile's edge (seen at 768). Stacked content c at 768x1024 (the stricter):

| c at 768x1024 | Do |
|---|---|
| up to 832 | one screen |
| 832 to 1,130 | cut to one screen: a lower `--p-h` for the group at tablet, the split's frame as `.fill` (it takes what is left), the grey line or a fourth card out |
| 1,130 to 1,856 | two screens there, `@media (min-width: 640px) and (max-width: 1023px) { #<id> { --h: 2 } }` (the one page-CSS rule on a section), no card row across the screen line at 1024 |

The system's 48px tablet gutter is right: never widen it.

- **Two screens as two groups:** `.g2` (or `.g2m`, phone only) makes the `.wrap` two rows, each at
  most 708px; row 1 holds the h2 and the first group (360 to 708), row 2 the rest (420 to 708) with
  no second h2, starting `--padt` under the second screen's top, so the second tile looks like any
  other section. A total of 708 to 780 has no legal height: add or cut up to 72px.
- **Top-aligned:** the one h2 is the first content, `--padt` (120, 96 on a phone) under the section
  top, 48 under the header in the tile, like the hero's h1. Never centre content vertically; never a
  second h2.
- **Fill** 0.55 or more; the gap to the next content is then 2 x padding at least (192px; 144 + bar
  on a phone). A short block is merged or given its picture, never centred alone in an empty screen.
  A quote, logo row, stat row or FAQ that alone holds under 495px (464 at 390) merges into the
  section above as its last element, with no heading or ground of its own. No strip sections.
- **Separation** by a full-width ground change or space only: no rules, shadows or inner hairlines
  between or inside sections, and no inset coloured box standing in for a ground. A list may close
  each row with a 1px rule inside the content edges.
- **The close and the footer are one section,** `footer.closing` (one screen; `.g2m` allowed on a
  phone): `footer.closing > .wrap` holds exactly two children, row 1 the dealt close and row 2 the
  links and the legal row. No separate closing band.
- **No scroll tricks:** no scroll-snap, scroll-jacking or smooth-scroll library. The one exception:
  the big scene (tech) and a dealt scroll moment (every kind) run inside their own
  section (`data-big-scene`, `data-moment`), which stays exactly 1H or 2H (a scene with
  `{"hold": 1}`: two screens live; its composition at rest one or two),
  except `photo-chapters`, which is (hold + 1) whole screens live (3H for three chapters, 4H for four
  or five, set by the moment; no `--h` on it) and as tall as its chapters at rest; they may pin only
  with `position: sticky` inside that box. Nothing else on any page is sticky.

> In Maverloom: fixed 100svh sections are this source's rhythm, kept as one option, and its ban on smooth-scroll libraries and pinning does not apply at Motion levels 2 and 3 (Lenis, pinned scenes). The content windows, the merge rule for short blocks and the neighbour rules transfer to any rhythm.

*Source: taste-skill (Leonxlnx/taste-skill)*
