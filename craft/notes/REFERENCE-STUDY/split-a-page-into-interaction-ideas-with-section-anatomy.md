---
tags: [craft, reference-study]
summary: "one reusable study note per interaction idea; what to record for every section of a landing page"
---
Up: [[craft/REFERENCE-STUDY]]

## Split a page into interaction ideas, with section anatomy

2. Decide the prompt list.
   - Split prompts by reusable interaction idea, not by implementation line count.
   - If one user bullet contains two distinct effects, split it only when that makes the article more useful.
   - Name each section by the interaction concept: for example, `Hero Particle Field That Follows The Mouse`, `Cursor Glow Hover On Cards`, or `Scroll Behavior And Section Reveal System`.

3. Write reusable prompts.
   - Keep prompts flexible enough for any brand, color system, card size, layout, or content model.
   - Focus on core idea, technology, implementation shape, interaction behavior, scroll choreography, performance, and accessibility.
   - Avoid hard-coded values unless the user explicitly asks for exact recreation. Do not lock prompts to one color, one size, one threshold, one DOM id, one card type, or one asset.
   - Prefer this structure:
     - Core idea
     - Technology
     - Implementation
     - Interaction
     - Success
   - For landing pages, expand the structure with a `Section anatomy` block. For each section, include:
     - Purpose: what the section must do in the story, trust-building, or conversion path.
     - Layout: grid, column behavior, media placement, sticky regions, card structure, CTA placement, spacing, and responsive collapse.
     - Visual details: typography, color behavior, surfaces, borders, shadows, media treatment, iconography, and density.
     - Animation: initial state, trigger, easing, duration, stagger, transform origin, opacity, blur, clip/mask, parallax depth, looping behavior, and settled state.
     - Interaction: hover, focus, tap/click, active/pressed, cursor, accordion, carousel, form, keyboard, loading, disabled, and error states.
     - Scroll interaction: reveal threshold, sticky/pinned beat, scrubbed values, parallax layers, section handoff, scroll progress, background/nav changes, and lower-section reveals.
     - Library/API: whether to use native CSS, IntersectionObserver, Web Animations API, Framer Motion/Motion One, GSAP ScrollTrigger, Lenis, Embla/Keen/Swiper, Rive/Lottie, or Three.js/WebGL.
   - Mention source-specific details only as examples or optional references, not mandatory requirements.

### Prompt Style Rules

- Make prompts portable. Say "derive colors from the page theme" instead of naming one color.
- Make sizing adaptive. Say "scale density to the layout and device" instead of naming one particle count or card size.
- Make interaction clear. Describe how it should feel, what drives it, what data is measured, and how it settles.
- Make implementation practical. Name likely APIs and libraries, but allow the project's existing stack to win.
- Include reduced-motion and performance notes for animation-heavy prompts.
- Keep screenshots as evidence for the motion idea, not as exact style specs.

### Interaction prompt pack

1. Sticky hero progression
2. Masked word reveal
3. Magnetic CTA hover
4. Pointer-reactive background

Each entry includes source evidence, timing, easing, implementation constraints, and acceptance checks.

> In Maverloom: a 'prompt' here is a study note on the research board. It describes the idea so it can be re-imagined for the project's own content, never handed to a builder as a page to reproduce.

*Source: html-to-interaction-prompts (MengTo/Skills)*
