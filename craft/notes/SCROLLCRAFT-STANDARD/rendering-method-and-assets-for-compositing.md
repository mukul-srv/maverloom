---
tags: [craft, scrollcraft-standard]
summary: "choosing photographic or 3D rendering for the subject; generating and inspecting assets"
---
Up: [[craft/SCROLLCRAFT-STANDARD]]

## Rendering method and assets for compositing

### 3. Choose the rendering method for the subject

- Use HTML/CSS and genuine alpha imagery for photographic planes, botanicals,
  liquid arcs, foreground framing, and architecture with a transparent opening.
- Use a real 3D renderer when rotation, material response, changing shadows,
  or a useful lighting control materially improves the experience. Glaido's
  voice sculpture, Herkules' architectural mark, FORME's lamp, and Afterhours'
  record used this route. A generic primitive is not a substitute for modeling
  the actual object or brand mark accurately.
- Choose video for authored footage or a shot that needs it, not as a default
  replacement for independently moving planes.

Keep the shared engine unchanged for page-specific behavior. Write the bespoke
choreography in page-local code. A shared progress/pointer utility is fine;
generating all pages from one content configuration is not structural variety.

For custom progress, distinguish pinned travel from a natural-flow hero. Dividing
by `elementHeight - viewportHeight` when the two are equal causes a one-pixel
scene jump. Map natural-flow motion across an intentional visible interval.
Pause offscreen/hidden rendering, cap pixel density, and avoid permanent
`preserveDrawingBuffer` on WebGL. Enable it only for an explicit poster capture.

### 4. Generate assets for compositing, then inspect the result

Use the authorized provider, including Kie.ai when requested. Specify the full
subject, camera, consistent light direction, clear silhouette, and generous
safe margins. A label, wheel, flower, or handle cropped by the generated frame
cannot be repaired by moving the image in CSS. Regenerate incomplete subjects.

Retain originals. Prepare optimized delivery files with real alpha, inspect
their edges over light and dark backgrounds, and inspect actual browser
compositing. A solid magenta plate requires keying and spill removal; it is not
already transparent. Verify spokes, petals, and fine edges after extraction.
Do not judge an alpha image solely by a previewer's exposed RGB backing color.

Group physically connected elements such as a bicycle and its ground shadow.
Keep the room's window opening aligned with the landscape behind it throughout
the transition. Prevent duplicate subjects and visible matte seams.

For WebGL, render exact desktop and phone posters from the final scene. Test
with WebGL unavailable. An unrelated stock picture or blank canvas is not an
acceptable fallback. Preserve complete reading and navigation without motion.

> In Maverloom: kie.ai is a paid outside service. `kie.mjs` is never run without the owner's explicit approval and their own key; their own photos and footage are the first route, and a generated asset is listed in the handover.

*Source: scroll-craft (nateherkai/scroll-craft)*
