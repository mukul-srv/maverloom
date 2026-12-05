---
tags: [craft, pointer-hover]
summary: "print marks appear beneath the pointer on an illustration"
---
Up: [[craft/effects/pointer-hover]]

## Dither and ASCII ink hover

Intersect a small repeating ink plate with a soft pointer-centred aperture. The plate stays fixed while the aperture moves across it. The stable registration makes the marks read as print already present in the picture.

### Make the plate

Use a transparent tile with two scales of clustered dither and a sparse alphabet such as . : + / =. Preserve empty areas and vary mark density. For a different identity, create a matching monochrome print texture.

### Separate the two masks

Wrap the painting in a positioned element. Cover it with a pointer-events:none pseudo-element or aria-hidden layer. Use the tile as mask-image one and a radial-gradient as mask-image two. Repeat only the tile and set mask-composite: intersect. Folvra starts with a 164 × 107 CSS-pixel ellipse, opaque around 8%, partially transparent around 42%, fading by its outside edge.

### Aim and tint

Read the pointer against the current bounding rect. Write x and y percentages on the wrapper and reuse one animation frame for changing coordinates. Use sand on dark paint and umber on light paper. Keep the base paint visible. If strokes crawl across the image, stop moving the tile offset with the cursor.

### Give the scan an end

Run one diagonal inspection pass on entry or explicit activation and settle to a steady ink reveal. Around 1.3–1.55 seconds fits this scale. Clear the hover state on exit or cancellation. Use a real toggle to expose a fixed comparison on touch or keyboard. Under reduced motion show the steady plate. For reflections that follow the surface angle, see ../THREE-SCENE-LIGHTING-PAINTED.md.

> In Maverloom: minimum Motion dial M1; technique CSS intersecting masks plus one pointer script; cost cheap. The plate texture and the sand and umber tints belong to the source project (Folvra); make a matching monochrome tile for this one.

*Source: dither-ascii-ink-hover (MengTo/Skills)*
