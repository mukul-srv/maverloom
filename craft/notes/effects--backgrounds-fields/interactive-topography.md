---
tags: [craft, backgrounds-fields]
summary: "thin elevation contours, a history map, a raised relief and a press-triggered particle wave"
---
Up: [[craft/effects/backgrounds-fields]]

## Interactive topography

Saltmere uses contours in two ways. The history map locates years along a route. Field Access shows the landform in relief and sends a disturbance across the background on press. Build both from one reproducible height field.

### Draw the land once

- Define a height function over map coordinates. Combine a few broad ridges, inlets and valleys before adding fine displacement. Sample a regular grid and cache it. When working with measured elevations, preserve the units and state the actual interval. Use illustrative labels for generated terrain.
- For a vector or Canvas implementation, intersect each triangle of the grid with equal elevation levels. Linearly interpolate each crossing along its edge. Triangulating every cell consistently avoids ambiguous four-edge saddle cases. Batch segments by elevation and keep the lines continuous across adjacent faces.
- For a GPU implementation, compute `level = elevation/interval`, `d = abs(fract(level + 0.5) - 0.5)`. Use screen-space derivatives such as `fwidth(level)` to antialias the stroke. Start near 0.5–0.7 CSS pixels for minor contours and 0.9–1.1 for every fifth index contour. Calibrate at both 1× and 2× pixel density.

### History

Use a plan view. Keep routes, stations and year labels distinguishable from the minor contours. Drive the selected station, label emphasis and any descriptive copy from one index. Within a soft pointer radius, brighten existing lines or raise the field slightly, easing the effect back on exit. Provide keyboard-operable year buttons. Keep data labels aligned when the camera, aspect ratio or selection changes.

### Field Access

Project the same grid into a raised relief. Shade slopes with a low raking light and draw isolines from the same heights used for the mesh. Keep a quieter contour field visible across the surrounding section. If a callout sits over the map, let its links and controls receive normal input.

On a primary press, capture the origin in normalized section coordinates. Set the maximum radius to the distance to the farthest corner. Over roughly 1.5 seconds advance a wavefront past that corner. Each seeded background grain uses its distance from the origin to determine arrival time. Give it a short outward impulse at the crest and a smaller recoil immediately behind it. Fade the wake, clear the overlay, and settle at the original positions. A new press can restart the wave at its own origin. Cache the static map so a pulse only redraws the moving layer.

### Review

Test a press near a corner, selection by keyboard, an empty hover, resizing, and a second press during the wave. In reduced motion keep the map and year selection available with the pulse disabled. Contrast the lines at mobile and desktop sizes.

> In Maverloom: minimum Motion dial none for static contour lines, M1 for hover highlights, M3 for the relief view and press wave; technique SVG or canvas 2D lines, or a WebGL shader; cost cheap when cached, heavy for the shaded relief. Saltmere is the source's demo site.

*Source: interactive-topography (MengTo/Skills)*
