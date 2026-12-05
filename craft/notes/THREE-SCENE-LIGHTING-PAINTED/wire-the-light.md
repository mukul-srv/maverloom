---
tags: [craft, three-scene-lighting-painted]
summary: "connecting the pointer to the shader and compositing over the painting"
---
Up: [[craft/THREE-SCENE-LIGHTING-PAINTED]]

## Wire the light

Copy the three modules from assets into a project with Three.js. Set the stage to the whole interaction area. Give each paint image a positioned wrapper of its own, with the image displayed as a block that fills it. Keep any rotation, scale or scroll transform on that wrapper so the overlay and its coordinate probes follow together. For a cropped portrait, crop the wrapper around a proportionally sized image so the four textures use identical image coordinates.

```js
import { createPaintLighting } from "./paint-light.js";

const lighting = createPaintLighting(stage, [
  { image: steelImage, normal: steelNormal, depth: steelDepth, roughness: steelRoughness, metal: 1 },
  { image: clothImage, normal: clothNormal, depth: clothDepth, roughness: clothRoughness, metal: 0 }
]);
// Optional keyboard, touch or fixed-camera inspection pose, with x and y in [-1, 1].
lighting.setLight(-0.65, 0.35);
// On teardown, call lighting.dispose().
```

Reference the fragment shader when porting to another renderer and the studio light when tuning the finish. The Folvra starting values are:

- Map the horizontal and inverted vertical pointer coordinates to `[-1, 1]` **once per stage**. Aim the key along `normalize(vec3(1.15*x, .48+.85*y, .9))`. Project the diagonal reflection band in stage coordinates so it crosses adjacent layers continuously.
- Decode paint through sRGB once, read all three data textures as linear values, and normalize the sampled normal. Use the depth to offset only interior samples by up to 4.2 CSS pixels. Anchor transparent boundaries and sample five points towards the light for shallow self-shadowing.
- Use reflected view direction for steel, a broad studio reflector and a warm bounce. Let roughness broaden the specular lobe. Attenuate reflection in dark tarnished recesses to preserve the separation between plates. Use `metal: 0` for skin and cloth. A mixed object benefits from an authored material mask.
- Composite the **signed colour difference** over the original painting. This can darken one side of a joint as the other side catches light. A low-resolution replacement blurs brushwork, and an additive-only pass makes the whole hand brighter.
- Reuse one renderer for visible layers. The included controller redraws on input or resize, caps its buffer at 1.25× DPR and 1280 × 960 per layer, and releases GPU resources on disposal. Call `refresh()` if an external animation moves layers beneath a stationary light. Touch and reduced-motion views keep the painted composition, with an optional explicit direction control.

> In Maverloom: `paint-light.js` and its `createPaintLighting` controller are the source's modules and are not carried; the import shows the interface to build. The studio light and the fragment shader follow in the next section. Folvra is the source's demo.

*Source: relight-painted-surfaces (MengTo/Skills)*
