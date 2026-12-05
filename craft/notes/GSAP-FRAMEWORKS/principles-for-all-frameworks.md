---
tags: [craft, gsap-frameworks]
summary: "the three rules that apply everywhere"
---
Up: [[craft/GSAP-FRAMEWORKS]]

## Principles for all frameworks

- **Create** tweens and ScrollTriggers **after** the component’s DOM is available (e.g. onMounted, onMount).
- **Kill or revert** them in the **unmount** (or equivalent) cleanup so nothing runs on detached nodes and there are no leaks.
- **Scope selectors** to the component root so `.box` and similar only match elements inside that component, not the rest of the page.

*Source: gsap-frameworks (greensock/gsap-skills)*
