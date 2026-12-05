---
tags: [craft, colour-usage-and-tokens]
summary: "a first oklch accent and tinted-neutral ramp is needed before real palette work"
---
Up: [[craft/COLOUR-USAGE-AND-TOKENS]]

## An oklch starting system

Use oklch to define a harmonious color system:

```css
:root {
  /* oklch-based color system */
  --primary-h: 250;  /* hue */
  --primary: oklch(0.55 0.25 var(--primary-h));
  --primary-light: oklch(0.75 0.15 var(--primary-h));
  --primary-dark: oklch(0.35 0.2 var(--primary-h));

  /* Neutrals */
  --gray-50: oklch(0.98 0.002 250);
  --gray-100: oklch(0.96 0.004 250);
  --gray-200: oklch(0.92 0.006 250);
  --gray-300: oklch(0.87 0.008 250);
  --gray-400: oklch(0.71 0.01 250);
  --gray-500: oklch(0.55 0.014 250);
  --gray-600: oklch(0.45 0.014 250);
  --gray-700: oklch(0.37 0.014 250);
  --gray-800: oklch(0.27 0.014 250);
  --gray-900: oklch(0.21 0.014 250);
}
```

> In Maverloom: the hue and values are an example, and the `--primary` names do not follow the naming rules in Token naming above; check any ramp against the properties in `COLOUR-PALETTES.md`.

*Source: web-design-engineer (ConardLi/garden-skills)*
