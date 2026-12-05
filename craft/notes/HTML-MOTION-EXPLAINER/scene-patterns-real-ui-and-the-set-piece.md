---
tags: [craft, html-motion-explainer]
summary: "choosing how each scene is drawn"
---
Up: [[craft/HTML-MOTION-EXPLAINER]]

## Scene patterns, real UI and the set piece

### The scene patterns

Each is a section of HTML plus a `draw(t, $, f)`.

| pattern | when | how it adapts |
| --- | --- | --- |
| **Layers apart** (`hook`) | "How is this made?" A frame taken apart in 3D | Each layer laid out at the frame's size and pushed back, so it stays sharp and fills any shape when it comes flat |
| **Cards landing** (`give`) | A list said aloud, one card on each word | A grid: 3 across, or 3 rows on 9:16 |
| **Panels** (`makes`) | Several things that make one thing | The same grid, panels filling as each is named |
| **Looks side by side** (`look`) | "Yours, not ours" | Strips, each carrying its own `data-look`; each word comes in by its own look's motion |
| **A window with typing** (`step1`) | The person's action | `typed()` from `t`, a caret from `blink(t)`, a press on its word |
| **A real page, read** (`step2`) | Where something comes from | A real page from the first frame, rings on what's named, values read from the page's real variables. Never a wireframe: it reads as a placeholder |
| **Karaoke with a ruler** (`step3`) | Timing, order, anything along a line | Real data on a real axis, a playhead from `t` |
| **Lanes filling** (`step4`) | Parts coming together | Each block placed from real lengths |
| **A switch** (`camera`) | On or off, before and after | Two real layouts from `frameOf()`, eased between |
| **End card** (`end`) | The name and the address | `fit()` so the longest line holds. Things keep landing on the words after the name, and the address is big: it's the only next step |

### Drawing someone's real UI

A demo in a scene is redrawn in HTML from their screenshots, never a screenshot playing as the demo. Use the method in `HTML-MOTION-PIECES.md` for a whole window. Copy every label, menu item and number from the source with grep, never from memory. Where a screenshot and the live product differ, the live product wins. Crop a real picture only for what HTML can't draw: a thumbnail, a photo.

Put the window under a view (`view(el, t, stops)`) and move it, rather than animating the UI inside it. Keep buttons clear of the camera's corner if the camera's on. Hide any cursor the demo draws if you draw your own, or you get two pointers.

### The set piece

A hook's first frame is its best frame, and from there it's something no screen recording could show. Ideas that held up: a stack of real results fanned in 3D that collapses into the one that matters; one post as six platforms' cards; a clock at 3:07 AM with the work arriving while nobody's there. It's specific to the thing. A generic particle field is not a set piece.

*Source: html-explainer-video (MengTo/Skills)*
