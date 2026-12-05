---
tags: [craft, scroll-world]
summary: "story config and what every runtime needs"
---
Up: [[craft/SCROLL-WORLD]]

## Shared page contract

Keep content separate from renderer code:

~~~js
const story = {
  title: "The journey",
  cta: { label: "Begin", href: "#begin" },
  sections: [
    {
      id: "hook",
      eyebrow: "01 / Premise",
      title: "A destination, not a route.",
      body: "Define arrival clearly and let the system find the path.",
      evidence: null,
      scroll: 1.4
    }
  ]
};
~~~

Every runtime needs:

- A pinned or sticky visual stage.
- One scroll conductor and config-driven chapters.
- Native reversible scrolling and keyboard focus.
- Local easing without changing scene endpoints.
- Work that stops when settled, unless ambient motion is visibly required.
- Lazy loading for heavy current and next assets.
- Semantic headings, one real CTA, and visible focus.
- A reduced-motion version with ordinary document flow.

*Source: scroll-world-storytelling (MengTo/Skills)*
