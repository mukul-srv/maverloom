---
tags: [craft, sections-system]
summary: "reset, spacing scale, skip link, language"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Base

- `*{box-sizing:border-box}`, `html,body{margin:0}` and `<meta name="viewport" content="width=device-width,
  initial-scale=1, viewport-fit=cover">` (without the reset the hero ends at 908 and `.wrap` at x 88).
- Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s-1` to `--s-10`) for every margin, gap
  and padding you write. Heading to content 48px (32 on a phone); cards 24px apart (12).
- One height per card row and per tile kind, page-wide; sections at H or 2H.
- The skip link is the first child of the header's `.wrap`, as `starter.html` has it:
  `<a class="skip-link" href="#top">Skip to content</a>` (`main id="top"`), in the page's language.
  `.skip-link` keeps it out of the layout until the first Tab, then shows it over the logo, so it
  never pushes the logo off the left line.
- `<html lang>` is the language the page is written in, from the brief, or its market when the
  brief does not say ("de" for a German page). Screen readers read in it and the headings hyphenate
  by it (`hyphens: auto` for words of 10 letters or more).

*Source: taste-skill (Leonxlnx/taste-skill)*
