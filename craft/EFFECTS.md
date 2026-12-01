<!-- Hand-written index. Not generated. -->
# Effects catalogue

Use at: step 5 (mockup motion signatures), step 7 (build), step 8 (motion and effects pass). Read the section you need, not the whole file.
This is the index. Each effect's full recipe (the upstream skill's steps, code, numbers and fallbacks) is in one small file under `effects/`; open only the file the table names.

## Contents
- [Choosing an effect](#choosing-an-effect): how many effects a page and a viewport may carry, and the test an effect must pass
- [Rules common to all effects](#rules-common-to-all-effects): pausing off-screen, DPR caps, coarse pointers, reduced motion, still fallbacks, contrast of text over effects
- [Index](#index): one row per effect, with its file, minimum Motion dial, technique and cost

## Choosing an effect

In Maverloom: an effect is used only when it serves a named beat of the concept (it shows what the section is about, marks a state, or carries a transition). If removing it loses nothing but decoration, leave it out. The Motion dial sets the ceiling: static CSS treatments need no dial, hover and focus responses need M0, state accents and hover reveals M1, canvas 2D ambience M2, and anything WebGL, WebGPU, shader-driven or cursor-following M3. Below a row's dial, ship that effect's still fallback.

The limits come from the sources:

- "Use one dominant animated beam per viewport. Several simultaneous beams flatten hierarchy and increase paint work." "Do not combine a full beam with another animated gradient border, large pulsing shadow, and moving background." (beam-glow-states)
- "Multiple WebGL canvases on one page → GPU load. Keep to 1–2 effects/page." (vantajs)
- "Too many scenes on one page → WebGL context limits + memory. Prefer <10 scenes/page; WebGL context max ~16." (unicorn-studio)
- "Reserve the animated border for active, selected, focused, hovered, or primary surfaces. Do not put it around every control." (liquid-metal-border)
- "Apply to one hierarchy level at a time: primary card, active tab, selected plan, or hero panel." (css-border-gradient)
- "Build particles as a bounded atmosphere layer, not as a page-wide screensaver. Keep the content primary and stop work when the effect cannot be seen." (ambient-section-particles)

In Maverloom: read these together as at most one animated effect per viewport and at most two live WebGL canvases per page; static CSS treatments do not count toward the limit but stay on one hierarchy level.

*Source: beam-glow-states, vantajs, unicorn-studio, liquid-metal-border, css-border-gradient, ambient-section-particles (meng-to skills library)*

## Rules common to all effects

Each rule is the best-stated upstream version; the same rule recurs in most of the recipe files.

**Pausing off-screen.** "Use IntersectionObserver to start only when the section is visible. Cancel animation frames when it exits or `document.hidden` becomes true. Resume from the current simulation state instead of spawning a second loop. On teardown, disconnect observers, remove resize and pointer listeners, cancel the frame, and release renderer resources." (ambient-section-particles) "Pause on `document.hidden` and when the section leaves the viewport (`IntersectionObserver`). Reset `lastTime` on resume so the first frame after does not integrate the whole pause. Clamp `dt` to about 1/30 s so a stall does not teleport the field." (falling-leaves)
In Maverloom: the full-screen background recipes (dither, laser, globe particles) loop for as long as the page is open; add this pausing to them.

**DPR caps and sizing.** "Cap device pixel ratio at 2. Size from a `ResizeObserver` on the root element, not from a one-shot measurement at script time. A page laid out later leaves the canvas 0×0 forever, because the resize event it was waiting for has already fired. Guard the build against a zero viewport." (falling-leaves) Full-screen fragment work is capped lower in its sources: `maxDpr` 1.5 for the dither background and the laser, 1.6 for globe particles, "Render at DPR up to **1.5**" for the loader. "Performance: increase `cellSize` or cap `maxDpr` before simplifying the field." (dither-background)

**Coarse pointers and touch.** "Gate on `matchMedia('(hover: none)')`. On touch there is no hover position to follow; park the emitter or drive it from `pointermove` during a drag only, or a stationary emitter grows a permanent plume." "Nothing may depend on the pointer alone. Give the emitter a keyboard path so the effect is complete and operable without a mouse." (pointer-trail-emitter) "Keep a visible keyboard focus outline, skip the decorative layers for touch and forced colors, and remove transition time for reduced motion." (gradient-border-flashlight)

**Reduced motion.** "Under `prefers-reduced-motion: reduce`, render one still, well-composed frame and do not animate. Do not simply hide the leaves; the composition was designed with them in it. Redraw that still when a control changes so the controls still do something." (falling-leaves) "Under `prefers-reduced-motion: reduce`, render a sparse static arrangement or remove the layer." (ambient-section-particles)
In Maverloom: any hidden-until-animated state is set by script inside `prefers-reduced-motion: no-preference`, never by a stylesheet.

**Still fallbacks.** "Keep the original image or dark background as the complete fallback. Hide the layer for reduced motion, reduced transparency, coarse/no-hover pointers, and forced colors." (add-shader-cursor-trail) "Do not hide the fallback until the shader calls `onReady`; a failed WebGPU initialization must leave the page legible and complete." (shaders-cursor-ripples) "Keep a static CSS border or focus outline as the fallback. WebGL decoration must never carry essential state by itself." (liquid-metal-border) "Mobile/older GPU issues: provide a fallback background color/image; consider disabling on small screens." (vantajs)
In Maverloom: with JavaScript off or a failed script the page is complete and readable.

**Text over effects.** "Never sacrifice text contrast." (add-shader-cursor-trail) "Control opacity and contrast so motion never crosses the legibility threshold." "Reserve a quiet content zone or lower density behind long text and controls." (ambient-section-particles) "Content readability wins over bloom, haze, or cinematic drama." (webgl-laser) "Let one main bright mass define the composition; avoid even full-screen brightness." (dither-background)
In Maverloom: WCAG AA contrast holds at the effect's brightest frame; decorative layers are `aria-hidden` and `pointer-events: none`, and focus stays visible.

**Colour.** "Use the design's primary color or strongest accent color for the halo and atmospheric tint instead of hardcoding blue, while keeping the brightest beam core near white." (corner-lasers)
In Maverloom: every palette, font and brand named inside a recipe is one example look; colour comes from the project's tokens. Libraries are vendored locally, so CDN script tags in a recipe mean "load the vendored copy".

*Source: ambient-section-particles, falling-leaves, dither-background, pointer-trail-emitter, gradient-border-flashlight, add-shader-cursor-trail, shaders-cursor-ripples, liquid-metal-border, vantajs, webgl-laser, corner-lasers (meng-to skills library)*

## Index

| Effect | File (section) | What the visitor sees | Min dial | Technique | Cost |
|---|---|---|---|---|---|
| Gradient border | `effects/css-borders.md` (Gradient border) | a thin lit gradient edge on a card, panel or button | none | CSS | cheap |
| Diagonal-cut corners | `effects/css-borders.md` (Diagonal-cut corners) | chamfered, clipped corners on buttons, cards and shells | none | CSS | cheap |
| Edge fade mask | `effects/css-surface.md` (Edge fade with an alpha mask) | a strip or image dissolving at its edges | none | CSS | cheap |
| Progressive blur | `effects/progressive-blur.md` | a blur that deepens toward the top or bottom of the viewport | none | CSS | moderate to heavy |
| Layered shadows | `effects/css-surface.md` (Layered shadows) | soft neutral elevation in three strengths | none | CSS | cheap |
| Container lines | `effects/css-surface.md` (Container guide lines and corner squares) | vertical guide lines at the container edges with small corner squares | none | CSS | cheap |
| Glass controls rim | `effects/glass.md` (Glass controls with a travelling rim) | a gradient travelling round a pill or card edge on hover or focus | M0 | CSS | cheap |
| Segmented dock | `effects/glass.md` (Segmented navigation dock) | a compact icon-and-label nav dock with one pale selected segment | M0 | CSS | cheap |
| Border flashlight | `effects/pointer-hover.md` (Gradient border flashlight) | one light that brightens cards and the nearest part of their borders, across gutters | M1 | CSS + pointer script | cheap |
| Dither and ASCII ink hover | `effects/pointer-hover.md` (Dither and ASCII ink hover) | print dots and ASCII marks appearing under the pointer on an illustration | M1 | CSS masks + pointer script | cheap |
| Beam glow states | `effects/state-beam.md` | a travelling or breathing edge glow for loading, selected and focus states | M1 | library (border-beam, React) | cheap to moderate |
| Thinking orb | `effects/state-status-orb.md` | a small animated dot orb showing AI activity | M1 | library (thinking-orbs, React, canvas 2D) | cheap |
| Ambient section particles | `effects/particles-ambient.md` (Ambient section particles) | petals, snow, sparks or fragments drifting inside one section | M2 | canvas 2D | cheap to moderate |
| Falling leaves, 2D | `effects/particles-ambient.md` (Falling leaves) | leaves that tumble edge-on, slip sideways and cross in front of the type | M2 | canvas 2D | cheap |
| Falling leaves, 3D | `effects/particles-ambient.md` (Falling leaves) | the same leaves inside a 3D scene, recycled ahead of the camera | M3 | WebGL (instanced quads) | moderate |
| Dither background | `effects/backgrounds-fields.md` (Dither background) | a monochrome field of large square pixels with a visible Bayer pattern | M2 | canvas 2D | moderate |
| Atmosphere background | `effects/backgrounds-fields.md` (Atmosphere background) | slow vertical curtains of light with a glow in one corner | M2 | canvas 2D (or WebGL shader, M3) | moderate |
| Gooey blobs | `effects/backgrounds-fields.md` (Gooey blob system) | shapes that fuse and separate like liquid | M2 | SVG filter | moderate to heavy |
| Topographic contours | `effects/backgrounds-fields.md` (Interactive topography) | thin elevation lines, a year map, a raised relief and a press-triggered wave | none; hover M1; relief and wave M3 | SVG or canvas 2D, WebGL shader | cheap to heavy |
| Perspective grid | `effects/backgrounds-fields.md` (Background grid, WebGL) | a grid floor receding to the horizon with dust and gentle parallax | M3 | WebGL (three.js) | moderate |
| Laser beam | `effects/backgrounds-lasers.md` (WebGL laser) | one thin white-hot vertical beam with a tinted halo and smoke | M3 | WebGL shader | heavy |
| Corner lasers | `effects/backgrounds-lasers.md` (Corner lasers) | two or three beams meeting at a bright emitter in a corner | M3 | WebGL shader | heavy |
| Pointer trail | `effects/pointer-trails.md` (Pointer trail emitter) | motes laid along the pointer path at constant spacing, coasting and fading | M3 | canvas 2D, or WebGL points | moderate |
| Surface particle trail | `effects/pointer-trails.md` (Interactive particle trail on a 3D surface) | grains lifted off a 3D surface by the pointer, plus a button burst | M3 | WebGL shader | moderate |
| Pollen trail | `effects/pointer-trails.md` (Sparse pollen trail) | a sparse, short-lived airborne trail | M3 | canvas 2D or WebGL points | cheap |
| Shader cursor trail | `effects/pointer-shader-trail.md` | a white twinkling halftone trail behind a hero | M3 | library (shaders, WebGPU) | heavy |
| Image cursor ripples | `effects/pointer-shader-ripples.md` | an image rippling like water under the pointer | M3 | library (shaders, WebGPU) | heavy |
| Hover particle dissolve | `effects/pointer-hover.md` (Hover particle dissolve) | a 3D object shedding grains where the pointer brushes it | M3 | WebGL shader | heavy |
| Liquid metal border | `effects/state-metal-border.md` | an animated metallic ring on one primary or selected control | M3 | library (metal-fx, React, WebGL) | moderate |
| Refractive glass panel | `effects/glass.md` (Refractive liquid glass panel) | a draggable panel bending the scene through its rim | M3 | WebGL shader | heavy |
| Glass press wave | `effects/glass.md` (Glass button press wave) | a glass button denting under the finger, then releasing a ripple | M3 | WebGL shader | moderate |
| Lens raindrops | `effects/lens-raindrops.md` | pinned beads and running drops on the screen that bend the 3D scene behind them | M3 | WebGL 2 shader (two passes over a rendered scene) | moderate |
| Globe particles | `effects/globe-particles.md` | a luminous particle sphere with a tilted orbital ring | M3 | WebGL shader (three.js) | moderate |
| cobe globe | `effects/embed-libraries.md` (cobe globe) | a small dotted spinning globe with markers | M3 | library (cobe) | moderate |
| Globe.GL | `effects/embed-libraries.md` (Globe.GL) | a data globe with points, arcs, polygons or labels | M3 | library (globe.gl) | heavy |
| Vanta background | `effects/embed-libraries.md` (Vanta.js backgrounds) | a stock animated WebGL background (waves, fog, net, birds) | M3 | library (Vanta + three.js) | heavy |
| Unicorn Studio scene | `effects/embed-libraries.md` (Unicorn Studio scenes) | a designer-authored layered WebGL scene | M3 | library (Unicorn Studio SDK) | heavy |
| Matter.js physics | `effects/embed-libraries.md` (Matter.js physics) | objects that fall, stack and can be dragged | M3 | library (Matter.js, canvas 2D) | moderate |
| Fire-paper loader | `effects/transitions-loaders.md` (Fire-paper loader) | a burning ring that keeps moving while the page builds, then hands off | M3 | WebGL shader in a Worker | heavy |
| Paper cinder transition | `effects/transitions-loaders.md` (Paper cinder transition) | a ragged ember line that chars one scene and reveals the next | M3 | WebGL shader | heavy |
| Windborne particles and clouds | `effects/particles-ambient.md` (Windborne particles under a 3D sky) | pollen, seeds or rain streaming past under moving 3D clouds | M3 | WebGL shader | heavy |
| Endless riding parallax | `effects/particles-ambient.md` (Endless riding landscape) | near ground rushing past while a far landmark barely moves, looping | M3 | WebGL (three.js) | moderate to heavy |
| Perching butterfly | `effects/particles-ambient.md` (Perching butterfly) | a butterfly that flies, lands on a real surface and leaves when approached | M3 | WebGL (three.js) | cheap in a scene |
| Fog of war | `effects/fog-of-war.md`, `effects/fog-of-war-2.md` | a soft player-centred visibility mask that respects walls | M3 | WebGL shader | moderate |

The dial, technique and cost columns are Maverloom's classification of each source; the border-beam, metal-fx, thinking-orbs and shaders recipes are React or framework packages and apply only to such builds.
