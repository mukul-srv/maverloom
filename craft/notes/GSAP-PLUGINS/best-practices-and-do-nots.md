---
tags: [craft, gsap-plugins]
summary: "review list"
---
Up: [[craft/GSAP-PLUGINS]]

## Best practices and do-nots

### Best practices

- Yes: Register every plugin used with **gsap.registerPlugin()** before first use.
- Yes: Use **Flip.getState()** → DOM change → **Flip.from()** for layout transitions; use **Draggable** + **InertiaPlugin** for drag with momentum.
- Yes: Revert plugin instances (e.g. `SplitTextInstance.revert()`) when components unmount or elements are removed.

### Do Not

- No: Use a plugin in a tween or API without registering it first (**gsap.registerPlugin()**).
- No: Ship GSDevTools or development-only plugins to production.

*Source: gsap-plugins (greensock/gsap-skills)*
