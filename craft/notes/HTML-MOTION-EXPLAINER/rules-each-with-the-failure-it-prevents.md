---
tags: [craft, html-motion-explainer]
summary: "while writing scenes"
---
Up: [[craft/HTML-MOTION-EXPLAINER]]

## Rules, each with the failure it prevents

- **Every claim comes from Explainer.md.** Helpers on the source films found "one button" (three presses), "one click" (two), "your own address" (the free plan's is random), "pull the frame wider" (shape chips): each sounded fine and each was false. Check every claim on screen and in the voice against the product, and report what it contradicts rather than papering over it.
- **The first frame is the cover.** Grids, feeds and Fil's edit node all show a film's first frame. At `t = 0` the hook's headline and its best picture are already drawn, with no entrance. A hook that opens on an empty frame opens on nothing.
- **The hook is something no screen recording could show.** Result first, then how. In the source films it's a set piece that fills the frame; here it's the frame itself taken apart into its layers.
- **Something changes on nearly every phrase, on its word.** That's what "engaging" came to mean. Calm camera: eased moves, never chasing. Hold on a result long enough to read it.
- **Times come from words, always by name.** Draft 1 of any film timed by reading speed lands every beat early or late. `T.clock`, never `35.63`.
- **A scene names no colour and no font.** Fixed values belong in a look. If you need a value only one look wants, add a variable. Otherwise the second look shows you everything you hard-coded.
- **Two looks must differ in composition, not only colour.** Blind judges called the first pass of this film's looks reskins: same layouts, other fonts. Move the headline (`--x-head-at`), redraw the windows, treat the pictures differently. Then they scored them apart.
- **Never a wireframe.** Grey bars standing in for "your site" read as an unfinished film, and they did to both judges. Show a real page from the first frame, and ring what's being named.
- **Keep the end moving, and make the address big.** A name held for 7 seconds with a faint address under it is dead air at the one moment that matters. Land things on the words after the name.
- **Scenes lay out from regions, not coordinates.** `--pic-x`, `--pic-w` and container units, so 9:16 and the camera's corner just work. A position measured in one shape is wrong in the other three.
- **Nothing scaled above 1 under 3D.** Chromium rasterises anything under `perspective`, `preserve-3d` or a 3D matrix at its layout size and stretches the bitmap, so `scale(1.7)` on a card goes soft however large the file and whatever the device scale. Lay it out at the size it's drawn and push it back in Z. The hooks are where this shows first.
- **Pictures are never enlarged past their real pixels.** At a 2× render a picture reads 2.0 at most. Show it smaller, or use a bigger real file. Never CSS sharpening, an upscale, or a blur over a picture.
- **Highlights fit what they mark.** `ring()`: a 1.5 px line by `outline` and `outline-offset`, with 4 to 6 px of even clear space. Never a band, and text never touches the line. A fill behind a word hugs it, with about 0.14 em at the sides. It must never be clipped by a window.
- **Real logos and real pictures only.** Copy them from the person's own files. Never draw or approximate a company's mark, and never use lorem or stand-ins. Where there's no picture, draw the thing in HTML: a window, a chart, type.
- **Real words in any UI you draw.** Copy every label, menu item and number from the product. One invented word ("Processing…") and someone who uses it stops believing the rest. Anything you had to write for the film, say so in your report.
- **Pointers land on real targets.** `pointer()` aims at selectors, measured as drawn. Arrive 0.3 to 0.6 s before a click, press 0.15 s. A hard-coded point misses in the next look.
- **Headlines never overlap.** A headline's leave plus 0.22 s is at or before the next one's start.
- **About one sound a second.** On presses, arrivals you can see and the hook's beats, at measured sync points, never more than two in 150 ms, with quiet stretches under the voice. Fewer and better.
- **Spend nothing without the price and a typed yes.** `max_credits: 0` first, every time, however small the run. A voice is about 7 a minute. Everything else in this skill is free, including all of the rendering and the whole edit.
- **Post nothing.** The film is finished when it's exported and checked. Publishing it is the person's step: any post is saved paused and goes out only on their typed yes.

> In Maverloom: 'Fil' is the upstream author's own product, used as the worked example, and `max_credits: 0` is its price check: any paid run needs the owner's yes to a stated price. Nothing is posted, scheduled or saved as a pending post; publishing is the owner's own step.

*Source: html-explainer-video (MengTo/Skills)*
