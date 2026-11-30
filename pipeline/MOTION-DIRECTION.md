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

Written by the conductor (Opus) after the static structure of the final is approved in the browser, before any motion code. A mockup carries a short version (hero plus its set-piece).

```
# Motion score: <project>      Motion level: <0-3>      Ease family: <soft/snap/punch>
Persistent element: <what travels through the page, or none>
Set-piece: <L7, one or two sentences: what happens, why only this project>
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
| Timelines, stagger, reference and scrub, split text, FLIP, SVG draw and morph, drag with inertia | **GSAP** with ScrollTrigger, SplitText, Flip, DrawSVG, MorphSVG, Draggable, Inertia, Observer, CustomEase | Every plugin is free, including commercial use. Load the `gsap-*` skills before writing GSAP code; do not write it from memory |
| Smooth scroll | **Lenis**, driven from the GSAP ticker with ScrollTrigger updated on its scroll event | Level 3 only, or level 2 when a pinned scene needs it. Native scroll stays the fallback and the reduced-motion state |
| React components | `gsap-react` (`useGSAP`), or Motion for layout and gesture animation already in the repo | Do not add a second animation library to a repo that has one |
| 3D, shaders, particles, post-processing | three.js (plain or React Three Fiber) | One canvas, one context, lazy-loaded, paused offscreen. Load the `threejs-*` library skill for the topic |
| Vector character animation from a designer's file | Rive or Lottie | Only when the asset exists |

Vendor libraries locally: `maverloom kit` copies GSAP and Lenis into `.maverloom/_kit/vendor/` for mockups; a real repo uses its package manager. No remote script tags in shipped pages.

## 5. Effects catalogue and which skill to load

Load the one skill the effect needs, when you need it. Skills are invoked by name once `maverloom library` has fetched them, or read by path under `~/.maverloom/library/` (sources and rules: `library/INDEX.md`).

| Effect | Layer | Tool | Skill |
|---|---|---|---|
| Whether and how anything should animate; easing and duration choice | all | any | `animate`, `emil-design-eng` |
| Several elements moving as one (hero entrance, list stagger, view swap) | L1, L3 | CSS or GSAP timeline | `choreograph` (if installed), `gsap-timeline` |
| Tweens, stagger, `matchMedia` for responsive and reduced motion | all | GSAP | `gsap-core` |
| Reveal on scroll, reference, scrub, snap, horizontal sections | L3 | ScrollTrigger | `gsap-scrolltrigger`; method: `meng-to/web-design/animation-on-scroll`, `horizontal-scroll-scenes`, `gsap-scrolltrigger-storytelling` |
| Smooth scroll wired to pinned scenes | L3 | Lenis + GSAP | `meng-to/web-design/cinematic-gsap-lenis-motion-system` |
| Scroll-told story with chapters, a world you travel through | L3, L7 | GSAP, optional three.js | `meng-to/web-design/scroll-world-storytelling`, `cinematic-scroll-storytelling`, `build-threejs-scroll-worlds` |
| Multi-plane parallax (only after the depth test) | L3 | transforms from one scroll value | `pipeline/CREATIVE-ENGINE.md` G; `meng-to/3d/endless-riding-parallax` |
| Split-text line, word and character reveals; scramble | L4 | SplitText, ScrambleText | `gsap-plugins` |
| Word-by-word reveal tied to scroll | L4 | ScrollTrigger scrub | `meng-to/web-design/scroll-scrubbed-word-reveal` |
| Marquee and looping strips | L4 | CSS or GSAP | `meng-to/web-design/marquee-loop` |
| Shared-element morph, pill to card, layout change | L5 | Flip, View Transitions | `gsap-plugins` (Flip), `animate` |
| One object handed from section to section | L3, L7 | ScrollTrigger + Flip | `meng-to/web-design/scroll-scrubbed-object-handoff` |
| Scrubbed image or frame sequence | L3 | canvas + ScrollTrigger | `meng-to/web-design/scroll-scrubbed-visual-sequence` |
| Ink draw-on, path travel, shape morph | L3, L4 | DrawSVG, MotionPath, MorphSVG | `gsap-plugins` |
| Drag, throw, swipe, sheets | L5 | Draggable + Inertia, pointer events | `gestures` (if installed), `gsap-plugins`, `apple-design` |
| Hover reveals, image trails | L5 | CSS, GSAP quickTo | `meng-to/web-design/reveal-hover-effect` |
| Custom cursor, shader cursor trail, ripples | L5, L6 | GSAP quickTo, WebGL | `meng-to/web-design/add-shader-cursor-trail`, `shaders-cursor-ripples` |
| Particles, ambient fields, dissolve | L6 | canvas or three.js | `meng-to/web-design/ambient-section-particles`, `build-interactive-particle-trail`, `meng-to/3d/hover-particle-dissolve` |
| Dither, ASCII, halftone transitions | L2, L6 | canvas, shader | `meng-to/web-design/dither-ascii-ink-hover`, `dither-background` |
| Page transition with a material (paper, burn, wipe) | L2 | View Transitions, canvas | `meng-to/web-design/paper-cinder-transition` |
| 3D object, camera path, scroll dolly | L3, L7 | three.js | `threejs-skills/threejs-fundamentals`, `threejs-animation`, `threejs-interaction`; `meng-to/3d/scroll-fisheye-dolly-zoom`, `control-camera-lenses` |
| Custom shaders, post-processing | L6, L7 | GLSL or TSL | `threejs-skills/threejs-shaders`, `threejs-postprocessing` |
| React Three Fiber scenes | L7 | R3F | `threejs-skills/threejs-react-three-fiber` |
| Generative texture or pattern | L6 | p5 or canvas | `algorithmic-art` |
| Ambitious one-off effect | L7 | any | `impeccable` (`overdrive`), `meng-to/web-design/build-awwwards-quality-sites` |
| Frame drops, jank | all | DevTools trace | `animation-performance`, `gsap-performance`, `threejs-skills/threejs-performance`, `meng-to/codex/optimize-web-animations` |
| Review of the finished motion | all | browser | `review-animations`, then `remove-animations` for anything that earned no beat |
| Naming an effect seen in a reference | research | | `animation-vocabulary` |
| React, Vue, Svelte lifecycle and cleanup | build | GSAP | `gsap-react`, `gsap-frameworks` |
| Native mobile | all | Reanimated | `animate-expo` |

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
10. **Tool layer stays fast.** Keyboard-triggered and high-frequency actions do not animate; UI transitions stay under about 300 ms; no bounce on controls (`emil-design-eng`).

## 7. Order of work

1. Static final is approved in the browser. Motion never rescues a weak layout.
2. Write the score (section 3). Load the skills the score names (section 5).
3. Build the first viewport and the set-piece. Look at it in the browser at desktop and 390 px, and under reduced motion.
4. Roll out section by section in page order; after each, check the frame rate in the heaviest moment.
5. Review: `review-animations` on the whole page, then cut what earned no beat.
6. QA: `node scripts/qa-browser.mjs` (desktop, mobile, reduced motion, focus, overflow, axe), plus a manual pass on a real phone, which the script cannot do.
7. Show the owner the result. Motion feedback is recorded in `STATE.md` like any other reaction; "calmer" or "more" moves the dial one step and the score is re-derived, not patched.
