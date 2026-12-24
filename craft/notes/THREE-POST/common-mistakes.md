---
tags: [craft, three-post]
summary: "chains that render wrong colours or sizes, wrong pass signatures, setEffects misuse (RenderPipeline mistakes are in THREE-WEBGPU-SCENE.md)"
---
Up: [[craft/THREE-POST]]

## Common Mistakes

- `composer.addPass(new ShaderPass(GammaCorrectionShader))` → `composer.addPass(new OutputPass())`: GammaCorrectionShader was removed in r188; OutputPass applies renderer tone mapping, exposure and output color space and ends every chain; only passes that need sRGB input, such as FXAAPass, follow it.
- `composer.addPass(new SSAOPass(scene, camera, width, height))` → `scenePass.contextNode = builtinAOContext(ao(depthNode, normalNode, camera).getTextureNode().sample(screenUV).r)`: SSAOPass, SAOPass and GTAOPass were removed in r188, and SSRPass with them; the TSL replacements run under WebGPURenderer, and WebGLRenderer needs a baked aoMap or the n8ao package.
- `composer.addPass(new TAARenderPass(scene, camera))` → `composer.addPass(new SSAARenderPass(scene, camera))`: TAARenderPass was removed in r188; under WebGPURenderer the TSL traa() is the temporal option.
- `new ShaderPass(FXAAShader)` → `new FXAAPass()`: FXAAPass sets its own resolution uniform from the composer size (pixel ratio included); a hand-set value is wrong on HiDPI screens.
- `new FilmPass(0.35, 0.5, 648, false)` → `new FilmPass(0.35, false)`: the signature is (intensity, grayscale); the scanline arguments do not exist.
- `new HalftonePass(width, height, params)` → `new HalftonePass(params)`: the width and height arguments were removed in r175; options go in the single params object.
- `new SMAAPass(width, height)` → `new SMAAPass()`: the size arguments were removed in r175; the composer sizes the pass.

*Source: threejs-postprocessing (CloudAI-X/threejs-skills)*
