---
tags: [craft, generative-art]
summary: "building the page that lets the owner explore seeds and parameters"
---
Up: [[craft/GENERATIVE-ART]]

## The explorer: what is fixed and what is variable

**FIXED (always include exactly as shown):**
- Layout structure (header, sidebar, main canvas area)
- Anthropic branding (UI colors, fonts, gradients)
- Seed section in sidebar:
  - Seed display
  - Previous/Next buttons
  - Random button
  - Jump to seed input + Go button
- Actions section in sidebar:
  - Regenerate button
  - Reset button

**VARIABLE (customize for each artwork):**
- The entire p5.js algorithm (setup/draw/classes)
- The parameters object (define what the art needs)
- The Parameters section in sidebar:
  - Number of parameter controls
  - Parameter names
  - Min/max/step values for sliders
  - Control types (sliders, inputs, etc.)
- Colors section (optional):
  - Some art needs color pickers
  - Some art might use fixed colors
  - Some art might be monochrome (no color controls needed)
  - Decide based on the art's needs

**Every artwork should have unique parameters and algorithm!** The fixed parts provide consistent UX - everything else expresses the unique vision.

> In Maverloom: the upstream starter file for the explorer is not carried here, so 'exactly as shown' means the structure listed (seed section, parameters, optional colours, actions). The source's Anthropic brand colours and fonts are an example look; the explorer takes the project's tokens.

*Source: algorithmic-art (anthropics/skills)*
