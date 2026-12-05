---
tags: [craft, scrollcraft]
summary: "step 9, and before any scroll-driven mockup is shown: the harness runs, what to read on the contact sheet, the feel check, and what a green run does not cover"
---
Up: [[craft/SCROLLCRAFT]]

## Verify by scrolling it

### Step 5: Verify by scrolling it

Apply the final-source and deployment checks in
SCROLLCRAFT-STANDARD.md §7.
Use safe headless automation with native pointer lock/capture disabled in every
context. Inspect actual pixels, phone compositions, and intermediate states;
test useful controls, downloads, and form outcomes in the final package.

Not optional, and not "it should work." A scroll page has no single state:
every position is a different frame, and the failures live between the two you
happened to look at. Full procedure: SCROLLCRAFT-VERIFY.md.

```bash
cd <build project> && npm i playwright-core     # once
node runtime/scroll-craft/scripts/serve.mjs --root . --port 4500 &
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/shots
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/mobile --width 390 --height 844
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/reduced --reduced-motion
```

The harness walks each act at six positions, waits for the scrub video to
actually settle, and reports **dead scroll**, **cues that never reach full
opacity**, and **contrast measured on the composited page at the brightest
frame under each line**. It writes a contact sheet.

Then do the part the harness cannot: **read `sheet.png`.** It proves a clip
advances; it cannot tell you the composition is good, the motion is smooth, or
the page means anything. Also tab through for focus order.

**Then run the feel check** (SCROLLCRAFT-FEEL.md §6). Scroll
the page cold, write one word per act for what you felt, and only then open
BRIEF.md and diff it against the intended curve. Where they disagree the page is
wrong, not the brief. Confirm on the sheet that the peak is the largest visual
change and holds the most scroll room, and that the last screen resolves instead
of fading to nothing.

**And say what a green run does not cover: a real phone.** Headless Chrome
cannot reproduce an iPhone's video decoder, autoplay policy, Low Power Mode,
or touch scrolling; a build once shipped four green rounds while the hero clip
sat frozen on the actual device. Mobile is a first-class target throughout,
not a pass at the end: portrait phone clips, touch-tuned lerp, grown tap
targets are all authored (see SCROLLCRAFT-ASSETS.md and SCROLLCRAFT-VERIFY.md). When any mobile defect
is reported, deploy `runtime/scroll-craft/references/device-diag.html` beside the site on the
**first** round and let the device answer, rather than theorising from a
machine that cannot reproduce the failure. The full iOS clip-lifecycle notes
live in SCROLLCRAFT-VERIFY.md, "The phone is a different machine". To open the page on a
phone over Wi-Fi, start the server with `--lan` (by default it binds to this
machine only), and stop it when you are done: `--lan` makes everything under
`--root` readable by anyone on that network.

Fix what you found and shoot it again. Report what you actually verified and
what you did not.

> In Maverloom: run these beside the pipeline's own checks (`qa-browser.mjs`, `copy-lint.mjs`, `device-check.mjs`), not instead of them. The LAN warning applies to `device-check.mjs` as well.

*Source: scroll-craft (nateherkai/scroll-craft)*
