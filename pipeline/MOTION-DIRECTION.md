---
tags: [maverloom, pipeline]
summary: "Step 8: Motion dial, score, stack, effects, hard rules"
---
# Step 8. Motion direction: site-wide choreography and effects


## 1. What "site-wide" means: seven layers

A site with great motion has a decision in every layer, including the decision to leave a layer empty.

| Layer | Question it answers | Typical means |
|---|---|---|
| L1 Load | How does the site arrive? | preloader or intro sequence, hero entrance timeline, font-ready reveal |
| L2 Travel | How do you move between pages and sections? | page transitions (View Transitions, overlay wipes), section change as an event (colour room swap, curtain, stacked cards), anchored nav |
| L3 Scroll | What does scrolling do besides move the page? | staggered reveals, pinned scenes with scrub, parallax planes, horizontal travel, progress-linked colour or camera |
| L4 Type | How does display type behave? | split by line, word or character; mask reveals; scroll-scrubbed word reveal; marquee; scramble; variable-font axes |
| L5 Touch | What answers the pointer, finger and keyboard? | hover and press states, magnetic targets, custom cursor, drag and throw, shared-element morphs, tilt |
| L6 Ambient | What moves when nobody does anything? | grain, line boil, drifting planes, shader or particle field, idle loops, cursor light |
| L7 Set-piece | What is the one moment people describe to someone else? | a single authored sequence that only this project could have |

One persistent element carried through the page (a character, a line, an object, a light) is the cheapest way to make the layers read as one piece.

## 2. The Motion dial

Set in intake (C2). The tool layer is capped at 1.

| Level | Name | L1 | L2 | L3 | L4 | L5 | L6 | L7 |
|---|---|---|---|---|---|---|---|---|
| 0 | Still | none | none | none | none | hover, focus, press | none | composition only |
| 1 | Polished | hero entrance under 800 ms | in-page anchors | reveal on enter, once | line reveal on headings | full state set, shared-element morphs | at most one, subtle | one interaction detail |
| 2 | Expressive | authored hero timeline | page or section transitions | reveals plus one or two pinned or scrubbed scenes, parallax if the depth test passes | split-text reveals, a marquee or scrubbed line, display type may travel | magnetic or cursor treatment, drag where it means something | one or two | one authored sequence |
| 3 | Showpiece | preloader into intro sequence | full page-transition system | smooth scroll, several pinned scenes, horizontal or camera travel | kinetic type as a lead actor | custom cursor system, physics, sound-free delight | shader, particle or WebGL field | one or two, WebGL or 3D allowed |

Raising the level adds layers. It never means "animate more things at once": one focal motion per viewport still holds.

## 3. The motion score: `.maverloom/MOTION-SCORE.md`

Written by the think tier (the conductor, or one `brand-strategist` call given the static build's screenshots and `CONCEPT.md`) after the static structure of the final is approved in the browser, before any motion code. Built by `motion-specialist` (build tier) from the score; the score is not edited by the builder. A mockup carries a short version (hero plus its set-piece).

```
# Motion score: <project>      Motion level: <0-3>      Ease family: <soft/snap/punch>
Persistent element: <what travels through the page, or none>
Set-piece: <L7, one or two sentences: what happens, why only this project>
Feeling curve (Motion 2 or 3): <one line per section: the feeling, then what on screen causes it; no two neighbours the same>
Peak: <the one moment, as the sentence a visitor would say to someone else; which section; it gets the most scroll room>   (method: craft/SCROLLCRAFT-FEEL.md)
Stack: <section 4 choice and why>

## Tokens (from <profile>/tokens/tokens.css, overrides listed)
ease-enter / ease-move / ease-exit, durations, stagger, distance

## Global
Load sequence: <order, total time, skip on repeat visit?>
Travel: <page and section transitions>
Scroll engine: <native | Lenis>   Cursor: <none | treatment>   Ambient: <what, where, cost>

## Per section
| Section | Beat (what the visitor should feel or learn) | Entrance | Scroll behaviour | Type | Touch | Ambient | Mobile version | Reduced-motion state | Risk |

## Budget
Scenes pinned: <n>   WebGL contexts: <0/1>   JS added: <kb>   Heaviest section: <which, why>
```

A row with no beat gets no motion. That is the beat rule applied to time.

## 4. Stack: pick the smallest that reaches the level

| Need | Use | Notes |
|---|---|---|
| States, simple reveals | CSS transitions, `@starting-style`, IntersectionObserver | Level 0 and 1 need nothing else |
| Scroll-linked progress without a library | CSS scroll-driven animations (`animation-timeline: view()` / `scroll()`) | Check browser support for the audience; keep a static fallback |
| Page and shared-element transitions | View Transitions API | Same-document and cross-document; falls back to an instant swap |
| Timelines, stagger, reference and scrub, split text, FLIP, SVG draw and morph, drag with inertia | **GSAP** with ScrollTrigger, SplitText, Flip, DrawSVG, MorphSVG, Draggable, Inertia, Observer, CustomEase | Every plugin is free, including commercial use. Read the `craft/GSAP-*` file for the job before writing GSAP code; do not write it from memory |
| Smooth scroll | **Lenis**, driven from the GSAP ticker with ScrollTrigger updated on its scroll event | Level 3 only, or level 2 when a pinned scene needs it. Native scroll stays the fallback and the reduced-motion state |
| React components | `gsap-react` (`useGSAP`), or Motion for layout and gesture animation already in the repo | Do not add a second animation library to a repo that has one |
| 3D, shaders, particles, post-processing | three.js (plain or React Three Fiber) | One canvas, one context, lazy-loaded, paused offscreen. Read the `craft/THREE-*` file for the topic |
| Vector character animation from a designer's file | Rive or Lottie | Only when the asset exists |
| Small ready-made animations for micro-interactions (a tick, a like, a toggle, a loader) | Lottie, with the light player vendored by `maverloom vendor` and the helper `runtime/motion/maverloom-lottie.js` | Found with `scripts/lottie-find.mjs` (LottieFiles first), checked, recoloured to tokens. Rules: `pipeline/ASSETS.md`, "Animations for micro-interactions". Build it in CSS or SVG instead when nothing found fits the direction |

Vendor libraries locally: `maverloom kit` copies GSAP and Lenis into `.maverloom/_kit/vendor/` for mockups; a real repo uses its package manager. No remote script tags in shipped pages.

## 5. Effects catalogue and which craft file to read

Read the one craft file the effect needs, when you need it, and only the section for the job (`craft/INDEX.md` lists every file; a large file is a map to one note per section). The craft files carry the tested upstream text; do not write these techniques from memory.

| Effect | Layer | Tool | Read in `craft/` |
|---|---|---|---|
| Whether and how anything should animate; easing and duration choice | all | any | `MOTION-CRAFT.md`, `MOTION-SYSTEM.md` |
| Enter and exit, interruption, springs | L1, L5 | CSS, GSAP | `MOTION-ENTER-EXIT.md`, `MOTION-PATTERNS.md` |
| Several elements moving as one (hero entrance, list stagger, view swap) | L1, L3 | GSAP timeline | `GSAP-TIMELINE.md`, `MOTION-PATTERNS.md` |
| Tweens, stagger, `matchMedia` for responsive and reduced motion | all | GSAP | `GSAP-CORE.md`, `GSAP-UTILS.md` |
| Reveal on scroll, scrub, pin, snap, horizontal sections | L3 | ScrollTrigger | `GSAP-SCROLLTRIGGER.md`, `SCROLL-RECIPES.md`, `REVEAL-RECIPES.md` |
| Smooth scroll wired to pinned scenes | L3 | Lenis + GSAP | `GSAP-SMOOTH-SCROLL.md` |
| Scroll-told story with chapters, a world you travel through | L3, L7 | GSAP, optional three.js | `SCROLL-WORLD.md`, `THREE-SCROLL-WORLDS.md`, `THREE-SCROLL-CONDUCTOR.md` |
| A scroll-driven page as a whole: page grammar, device per beat, signature move, feeling curve and peak | L3, L7 | the carried scroll engine (`runtime/scroll-craft/`), or GSAP | `SCROLLCRAFT.md`, `SCROLLCRAFT-STRUCTURE.md`, `SCROLLCRAFT-FEEL.md`, `SCROLLCRAFT-DEVICES.md` |
| Layered hero: background, subject, foreground and atmosphere as separate planes | L1, L3 | CSS transforms, cut-out assets | `SCROLLCRAFT-HERO-DEPTH.md` |
| **Every hero, required at Motion 1-3:** the effects ladder (grainy gradient, prism, 3D parallax, background text, 3D bend, brush stroke, clouds, god rays), three effects stacked smallest first | L1, L7 | the carried kit (`runtime/hero-effects/`), WebGL2 | `HERO-EFFECTS.md` (+ `SCROLLCRAFT-HERO-DEPTH.md` when the hero is scroll-driven) |
| One continuous world the scroll flies through; video scrubbed by scroll | L3, L7 | video, the carried scroll engine | `SCROLLCRAFT-WORLDFLIGHT.md`, `SCROLLCRAFT-ASSETS.md` (encoding for scrubbing) |
| Multi-plane parallax (only after the depth test) | L3 | transforms from one scroll value | `pipeline/CREATIVE-ENGINE.md` G, `SCROLL-RECIPES.md` |
| Split-text line, word and character reveals; scramble | L4 | SplitText, ScrambleText | `GSAP-PLUGINS.md`, `TYPE-RECIPES.md`, `TYPE-RECIPES-MASKED.md` |
| Word-by-word reveal tied to scroll; scrubbed image or frame sequence; one object handed between sections | L3, L4, L7 | ScrollTrigger scrub, canvas, Flip | `SCROLL-RECIPES-SCRUBBED.md` |
| Marquee and looping strips | L4 | CSS or GSAP | `TYPE-RECIPES.md` |
| Shared-element morph, pill to card, layout change, page and view transitions | L2, L5 | Flip, View Transitions | `GSAP-PLUGINS.md`, `MOTION-LAYOUT.md`, `MOTION-TRANSITIONS.md` |
| Ink draw-on, path travel, shape morph | L3, L4 | DrawSVG, MotionPath, MorphSVG | `GSAP-PLUGINS.md`, `GSAP-PLUGINS-MORE.md` |
| Drag, throw, swipe, sheets | L5 | Draggable + Inertia, pointer events | `MOTION-GESTURES.md`, `GSAP-PLUGINS-MORE.md` |
| Micro-interaction feedback: saved, liked, toggled, loading, empty | L5 | CSS or SVG first; a Lottie file when one fits | `MOTION-PATTERNS.md`, `INTERFACE-DETAILS.md`; sourcing in `pipeline/ASSETS.md` |
| Hover reveals, image trails, magnetic and pointer effects | L5 | CSS, GSAP quickTo | `HOVER-REVEAL.md`, `POINTER-RECIPES.md`, `effects/pointer-hover.md`, `effects/pointer-trails.md` |
| Shader cursor trail, ripples | L5, L6 | WebGL | `effects/pointer-shader-trail.md`, `effects/pointer-shader-ripples.md` |
| Particles, ambient fields, dissolve | L6 | canvas or three.js | `effects/particles-ambient.md`, `effects/globe-particles.md` |
| Backgrounds: grids, dither, atmosphere, lasers, topography | L6 | canvas, shader | `effects/backgrounds-fields.md`, `effects/backgrounds-lasers.md` |
| Borders, masks, shadows, glass, progressive blur, lit states | L5, L6 | CSS | `effects/css-borders.md`, `effects/css-surface.md`, `effects/glass.md`, `effects/progressive-blur.md`, `effects/state-beam.md`, `effects/state-metal-border.md`, `effects/state-status-orb.md` |
| Page transition or loader with a material (paper, burn, wipe) | L2 | View Transitions, canvas | `effects/transitions-loaders.md` |
| Any other named effect | | | `EFFECTS.md` (the index: what the visitor sees, cost, minimum Motion level) |
| 3D object in a page, pointer orbit, inspect, tours | L3, L7 | three.js | `THREE-IN-PAGES.md`, `THREE-ORBIT-INSPECT-TOUR.md`, `THREE-CAMERA-LENS-LIGHT.md` |
| Scans, wireframe-to-solid and construction reveals; point-cloud scan and model handoff | L7 | three.js | `THREE-SCANS-AND-REVEALS.md`, `THREE-SCENE-POINT-CLOUD-SCAN.md` |
| three.js setup, geometry, materials, lighting, textures, loading | L7 | three.js | `THREE-SETUP.md` and the `THREE-*` file for the topic |
| Materials, water, sky, weather, landscapes | L7 | three.js | the `THREE-SCENE-*` files |
| A district or street built from a reference view along a measured route (retrofuturistic) | L7 | three.js | `THREE-SCENE-WORLD-RETROFUTURISTIC.md` |
| Raindrops on the lens that refract a rendered scene | L6, L7 | WebGL 2 shader | `effects/lens-raindrops.md` |
| Custom shaders, post-processing | L6, L7 | GLSL or TSL | `THREE-SHADERS.md`, `THREE-SHADER-PATTERNS.md`, `THREE-POST.md`, `THREE-POST-EFFECTS.md` |
| React Three Fiber scenes | L7 | R3F | `THREE-R3F.md`, `THREE-R3F-DREI.md` |
| Generative texture or pattern | L6 | p5 or canvas | `GENERATIVE-ART.md` |
| Frame drops, jank | all | DevTools trace | `MOTION-PERFORMANCE.md`, `MOTION-OFFSCREEN.md`, `GSAP-PERFORMANCE.md`, `THREE-PERFORMANCE.md` |
| Review of the finished motion; what to cut | all | browser | `MOTION-REVIEW.md`, `MOTION-AUDIT.md`, then `MOTION-REMOVE.md` for anything that earned no beat |
| Naming an effect seen in a reference | research | | `MOTION-VOCABULARY.md` |
| React, Vue, Svelte lifecycle and cleanup | build | GSAP | `GSAP-REACT.md`, `GSAP-FRAMEWORKS.md` |
| Native mobile | all | Reanimated | `MOTION-EXPO.md`, `MOTION-EXPO-RECIPES.md` |

## 6. Hard rules (these hold at every level)

1. **Reduced motion is a complete page (the accessibility floor).** Under `prefers-reduced-motion: reduce`: no pinning, no scrub, no parallax, no smooth scroll, no autoplaying loops; all content visible in order; opacity fades are allowed. Build it with `gsap.matchMedia()` or a CSS media query from the first line, and screenshot it.
2. **No JS, slow JS, failed WebGL:** content is in the HTML and visible. Hidden-until-animated states are applied by script, never by the stylesheet alone.
3. **Reading text holds still while it is read.** Display type may move, split, scrub and travel. Body copy may enter, then it stays put; it is never scrubbed at a different rate from the page, and never sits on a moving ground without a panel that keeps contrast (contrast rule).
4. **Scroll stays the visitor's.** Smoothing and pinning are allowed; taking over direction or distance without a visible cause, trapping focus, or breaking keyboard, anchor and browser find-in-page is not. Every pinned scene has a keyboard path and a finite length.
5. **Controls are reachable.** A link or button inside a pinned or scrubbed scene must be focusable and visible when focused, in DOM order, at every scroll position where it can be reached; otherwise it lives after the scene.
6. **Frame budget.** Animate transform and opacity; no layout properties in a scrub. One scroll listener or ticker. Pause everything offscreen and when the tab is hidden. Target 60 fps on a mid-range phone; if a section cannot hold it, cut ambient first, then planes, then the effect.
7. **Mobile is a different score.** Coarse pointer or small screen: drop cursor effects, halve pinned-scene length, replace WebGL set-pieces with a composed still or a lighter variant, keep touch targets 44 px. Hover effects sit behind `(hover: hover) and (pointer: fine)`.
8. **Loading is not a show.** A preloader holds for real loading only, under about 1.5 s on a fast connection, is skippable or skipped on repeat visits, and never blocks the largest paint behind a timer. No layout shift when motion initialises: wait for `document.fonts.ready` before splitting text, and refresh ScrollTrigger after images settle.
9. **Clean up.** `gsap.context()` or `useGSAP()` with revert on unmount; kill ScrollTriggers and Lenis on route change; one WebGL context.
10. **Tool layer stays fast.** Keyboard-triggered and high-frequency actions do not animate; UI transitions stay under about 300 ms; no bounce on controls (`craft/MOTION-CRAFT.md`).

## 7. Order of work

1. Static final is approved in the browser. Motion never rescues a weak layout.
2. Write the score (section 3). Read the craft files the score names (section 5).
3. Build the first viewport and the set-piece. **Every hero then gets the effects ladder (`craft/HERO-EFFECTS.md`), at Motion 1, 2 and 3; it is not optional.** Pick three effects from its tree, build them with `runtime/hero-effects/kit/`, and pass its step 5 checks (state 0 whole, each step visible at 390 px, effects stack, `autoplay PASS`). A hero for which the tree yields fewer than three effects that pass rule 2 of that document records the shortfall and the reason in `MOTION-SCORE.md`; it never lays an effect over a finished photograph or the type to reach three. Motion 0 plays no ladder. The hard rules below still win: reduced motion opens on the final state with nothing moving, and frame budget (rule 6) cuts effects, last added first, before the page drops frames. Mockups keep the short version (hero plus its set-piece). Look at it in the browser at desktop and 390 px, and under reduced motion.
4. Roll out section by section in page order; after each, check the frame rate in the heaviest moment.
5. Review: `craft/MOTION-REVIEW.md` on the whole page; capture a scroll strip of each page at both widths (`node scripts/ref-shot.mjs <page.html> --out .maverloom/final/screenshots/strips --name <page> [--mobile]`) and give the strips to one blind critic (`pipeline/CRITIQUE-LOOP.md`); for a scroll-driven page also do the feel check (`craft/SCROLLCRAFT-FEEL.md`): one word per section for what was felt, compared with the score's feeling curve. Then cut what earned no beat. A strip shows order and state, not easing or timing: say so in the handover.
6. QA: `node scripts/qa-browser.mjs` (desktop, mobile, reduced motion, no JavaScript, no WebGL, stuck reveals, focus, overflow, axe), `node scripts/device-check.mjs <folder> --emulate`, then the real phone: `node scripts/device-check.mjs <folder>` prints a QR code; the owner scrolls each page and sends the report.
7. Show the owner the result. Motion feedback is recorded in `STATE.md` like any other reaction; "calmer" or "more" moves the dial one step and the score is re-derived, not patched.

Related: [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
