---
tags: [craft, scrollcraft]
summary: "steps 5 and 7: generating or preparing assets, then writing the real HTML on the engine and theming it by tokens"
---
Up: [[craft/SCROLLCRAFT]]

## Assets and building the page

### Step 3: Generate the assets

Full pipeline, prompt scaffolds and model notes: SCROLLCRAFT-ASSETS.md.

Short version:

```bash
node runtime/scroll-craft/scripts/kie.mjs still "<style preamble>\n\n<scene>" out/01-hero.png --ar 16:9 [--ref brand-can.png]
node runtime/scroll-craft/scripts/kie.mjs shot  "<camera move>" out/01-hero.png out/01.mp4 --dur 5
bash  runtime/scroll-craft/scripts/encode.sh out/01.mp4 assets/01.mp4
bash  runtime/scroll-craft/scripts/encode.sh out/01.mp4 assets/01-m.mp4 mobile
```

Four things that decide whether this looks premium or generated:

- **One style preamble, reused verbatim in every prompt.** This is what makes
  six separate images look like one shoot. Write it once, never paraphrase it.
- **Look at every asset before you use it.** Read the PNG. Generation is cheap
  and rerolling is cheaper than shipping a bad frame.
- **Encode for scrubbing, not playback.** `encode.sh` sets a dense GOP because
  seeking walks from the previous keyframe. A normal web encode plays perfectly
  and scrubs like mud.
- **Layer the hero.** Cut the scene into planes that scroll at slightly
  different rates, with the product parked between the mid and foreground
  planes. Depth from differential movement is the cheapest premium signal on
  the page. The recipe and its traps are under `parallax` in
  SCROLLCRAFT-DEVICES.md.

### Step 4: Build the page

Write real HTML. Real `<h1>`, real `<p>`, real links, real reading order. The
engine reads `data-sc-*` attributes off your markup and drives it; it never
generates DOM. A runtime that builds the page from a config object is exactly
why every site built on one looks the same.

Start from `runtime/scroll-craft/references/template.html`. The device patterns are in
SCROLLCRAFT-DEVICES.md; the spacing, type, depth and
colour rules are in SCROLLCRAFT-TASTE.md. Read SCROLLCRAFT-TASTE.md
before writing markup, not after, and build without announcing the checklist.

Theme by overriding tokens, six values and two fonts:

```css
:root {
  --sc-canvas: #0A0806;  --sc-surface: #16110E;
  --sc-ink:    #F5EBDD;  --sc-ink-soft: #A2968A;
  --sc-accent: #FF5A3D;  --sc-accent-ink: #15110F;
  --sc-font-display: "Archivo", system-ui, sans-serif;
  --sc-font-text:    "Geist", system-ui, sans-serif;
}
```

> In Maverloom: kie.ai is a paid outside service. `kie.mjs` is never run without the owner's explicit approval and their own key; their own photos and footage are the first route, and a generated asset is listed in the handover. the palette, fonts and world come from the concept and, as far as the Brand level admits, the profile. Values shown here are examples.

*Source: scroll-craft (nateherkai/scroll-craft)*
