---
tags: [craft, sections-system]
summary: "title, description, share tags, icon"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Head

Every page's `<head>` holds, as `starter.html` has it:

- `<title>` "Name: what it is for whom or where" and a `meta description` of one sentence; never
  the same words.
- `og:title`, `og:description`, `og:type` and `og:image`, with `twitter:card`
  `summary_large_image`. The picture is a still of the page's own hero: copy the hero's tile
  beside the page as `share.jpg`.
- `link rel="icon"`: the client's logo, else the dealt mark as `favicon.svg` (the mark's 24x24 path
  from `system.css` `.mark[data-mark]`, filled with `--p-ink`; for `initial` the letter on a
  rounded square in `--p-ink`).
- `meta name="theme-color"`: the page ground.
- `link rel="canonical"` only with the client's domain; until then it stays a comment and the
  report lists it.

*Source: taste-skill (Leonxlnx/taste-skill)*
