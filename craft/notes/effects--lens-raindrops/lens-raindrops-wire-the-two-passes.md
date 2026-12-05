---
tags: [craft, lens-raindrops]
summary: "adding drops on the glass over a WebGL scene: what to judge, the render targets and the uniforms"
---
Up: [[craft/effects/lens-raindrops]]

## Lens raindrops: wire the two passes

Start with a moving scene containing one strong contrast edge, such as a lit sign against a dark wall. A convincing bead bends that edge inside its silhouette. To judge the motion, look at a stationary bead and a runner side by side.

1. Finish rendering the 3D scene, including the lights you want refracted, to a sampleable color target. Give it clamp-to-edge sampling. Keep the HUD in a later pass or DOM layer so speed, messages and buttons stay readable.
2. Draw `drop-field.frag` (the drop field shader below) on a fullscreen triangle into a separate, linearly filtered RGBA8 target at half the scene's width and height. The red and green channels store biased signed slopes. Blue carries droplet height. Treat this field as linear data, with blending, tone mapping, color conversion and mipmaps off.
3. Draw `refract.frag` (the refraction shader below) to a different target using the scene color and field. Feed both passes a bottom-left-origin `vUv` in [0,1]. Give `uAspect` the scene's width divided by height. In the field pass, set `uFieldSize` to the actual field target size in pixels. Resize targets when viewport or render scale changes. Apply the output color transform once in the host pipeline.
4. Feed `uIntensity` (0–1) and `uPhase` (accumulated animation time) to the field. Feed `uAmount` (0–1) and `uBend` to the composite. Try 0.005 for `uBend` in viewport-height units. Both shaders use WebGL 2. In a node-material pipeline the same stages are a data render target followed by a displaced scene-color lookup.

The sample combines fine pinned beads with larger runners. Per-column timing breaks up parallel movement. Each moving bead has a round head and thinner tail extending upward. Taking differences of the scalar field produces a slope which bends the underlying image. Reversing the UV origin reverses the apparent fall; correct the coordinate convention at the pass boundary.

> In Maverloom: minimum Motion dial M3; technique WebGL 2 shader, two fullscreen passes over a rendered scene; cost moderate. It needs a scene to bend, so it sits on a Motion 3 set-piece; the page is complete without it, with a poster still for phones, reduced motion and no WebGL. The "HUD" is the page's own text and controls, which stay in the DOM above the canvas. three.js is the vendored copy.

*Source: build-lens-raindrops (MengTo/Skills)*
