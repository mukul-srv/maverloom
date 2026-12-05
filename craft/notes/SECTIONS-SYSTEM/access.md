---
tags: [craft, sections-system]
summary: "names, alt text, heading order, focus"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Access

The page works by keyboard and screen reader as it ships.

- **Every control has a name:** a link, a button, a field, a tab, a toggle; an icon-only button gets
  `aria-label` in the page's language.
- **Pictures:** a content photograph has `alt` saying what it shows; a decorative one `alt=""`;
  a drawn mock `role="img"` with an `aria-label`.
- **Headings step down one level at a time** in `main` (h1, h2, h3); a footer's column heads are
  `h3`.
- **Tab order is the reading order:** no `tabindex` above 0.
- **Focus shows at once:** the kit's ring (`:focus-visible`, 2px in `--action`, 3:1 on the
  ground) never animates; a page that removes it puts a change of the same strength in its place.
  A focused control is never hidden under the fixed header.
- **The menu button says its state:** `aria-expanded` on `.nav__toggle`, which system.js flips

*Source: taste-skill (Leonxlnx/taste-skill)*
