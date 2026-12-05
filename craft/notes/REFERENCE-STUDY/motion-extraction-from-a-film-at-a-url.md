---
tags: [craft, reference-study]
summary: "finding every shot in a film, picking the best 5 to 10, and what may be taken from them"
---
Up: [[craft/REFERENCE-STUDY]]

## Motion extraction from a film at a URL

Read every 1-fps sheet in `<run>/scan/sheets/` (tile k of `1fps_<start>.jpg` is second start+k) with `cuts.txt` beside them. Pick:
- **Motion graphics only**: animated type, diagrams, UI, data, particles, collages. Skip talking heads and plain footage.
- **No repeats** (the owner: "scenes should not be repeatable"): one of each kind. Two shots on the same device (a white and a dark node
  map, two particle spheres, two photo collages) means keep the stronger. Same look but a different idea (a tower and a grid) can stay.
- **5 to 10 seconds each**, bounded by real cuts. Shots under 5 s go. Soft transitions hide inside long runs: when a boundary is unclear,
  look at 0.2 s strips (`ffmpeg -ss <t> -t 2.4 -i src -vf "fps=5,scale=320:-1,tile=6x2" -frames:v 1 x.jpg`).
- **The best 5 to 10**, ranked by craft and by how well the idea carries to Fil.
Look at `overview.jpg` and every hero still: a frame mid-transition (two captions crossfading, motion blur, a word half-swapped) needs
another time.

**Stop here if they asked for screenshots first.** Ask before building: the build is hours of agents, not credits, but it's their call.

- **Style, not copy.** Look, palette, type feel, camera and motion language only. Never the source's brand, product, logo, words,
  people, photos, partner logos, claims or exact layouts. Fil's cube (verbatim from `public/favicon.svg`) is the only logo. The source
  clips are reference, never published.

### Style, not copy
This is someone else's film. Take its **look and motion language** and nothing else: <describe the grounds, palette, type feel, marks,
camera, textures, easing and density in plain words, e.g. "warm paper with hairline grid cells and + marks; one coral red; isometric
hairline objects; numbers that count; captions that fill grey to ink" / "near-black with a faint grid; white type; glowing particle
fields; slow camera glides">.

Never reuse its brand, product name, logo, words, people, photos, partner logos or exact layouts, or its claims. Every word is about Fil.
The only logo you may draw is Fil's cube, copied exactly from `<repo>/public/favicon.svg`. No other company's name or logo, no invented
brand, no faces or names (avatars become node-kind glyphs).

> In Maverloom: 'Fil' is the upstream author's product; read it as the project being designed, whose own mark is the only logo. The `<run>` paths, `cuts.txt` and `overview.jpg` are outputs of the upstream scan script, which is not carried here: make the 1-fps contact sheets and the sheet of picked stills with ffmpeg. The ranking is of shots in the reference, never of design directions. Show the owner the picks, stop, and ask before building anything from them.

*Source: url-to-motion-design (MengTo/Skills)*
