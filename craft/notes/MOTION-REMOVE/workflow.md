---
tags: [craft, motion-remove]
summary: "the order of work"
---
Up: [[craft/MOTION-REMOVE]]

## Workflow

1. **Recon.** Identify the stack, motion libraries, where motion lives (global CSS, tokens, Tailwind config, component props), and the product's personality — a crisp dashboard keeps less than a playful consumer app. Build a frequency map of the animated surfaces.
2. **Sweep** the hunt list. Done when every hunt class has either yielded candidates with `file:line` evidence or been explicitly cleared.
3. **Gate** every candidate through the tree. Record the deciding branch.
4. **Check hazards** for each Delete and Reduce. Done when each one lists the hazards that applied, or "none".
5. **Edit.** Apply the deletions and reductions, then the cleanup.
6. **Verify.** Run the type checker and tests if the project has them. Grep for every removed keyframe, class, and variant name to confirm nothing still references it.
7. **Report** in the format below.

> In Maverloom: show the owner the gate verdicts before step 5 when a removal changes motion the owner approved.

*Source: remove-animations (emilkowalski/skill)*
