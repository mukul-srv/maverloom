---
tags: [craft, verify-and-iterate]
summary: "any task with a visible result, and before any report that claims a visual change works"
---
Up: [[craft/VERIFY-AND-ITERATE]]

## Progress screenshots

Describing a change is not showing it. **A screenshot mentioned but not sent doesn't count.**

### Rules

1. **Send, don't describe.** Use the host's file-sending tool (`SendUserFile`, or an inline image in the report) so the picture is in front of the user. A path in a sentence is not enough.
2. **Unasked, and as you go.** Send a picture after each meaningful pass, so the user can redirect early:
   - the first working version;
   - each big fix;
   - each round of a scoring loop.

   Don't hold them all for the final report. Don't flood them either: one small batch per pass, not every save.
3. **Start, key moment, result.** For any change with a before and after, capture all three with the same framing: the state before, the interaction (hovering, aiming, mid-animation, the panel opening), and the outcome. For fixes, show the bug, then the fix.
4. **Real renders only.** Capture the actual page, game or app, not a mockup or an idea of it. Set up the state with a review fixture, a URL flag or a debug hook, rather than describing it.
5. **Look at every image before sending.** Things that mean recapture:
   - stray toasts or hover pins;
   - half-loaded art or missing fonts;
   - the wrong scene, or stale numbers.

   If the picture doesn't show what the caption claims, it isn't evidence.
6. **Caption what it proves.** One line per picture: what changed and what it verifies. For example, "Before: the hint reads 'out of range'. After: '90% hit · 5 damage'."
7. **Label honestly.** Say "headless browser capture" or "browser viewport". A 390×844 viewport is a phone-sized browser check, not a device test. Scripted or staged moments are named as staged.
8. **Same framing for comparisons.** Use the same viewport, camera and state for before and after. Put them side by side with `compare.py`.

### In the final report

- The screenshots go inline, each with its caption, after the summary of what changed.
- Say which were headless captures, and which viewport a phone check used.
- If something couldn't be captured, say so and why. Don't substitute a description.

> In Maverloom: screenshots come from a real browser and, at step 9, a real phone; a 390x844 viewport is labelled as a browser check. A picture per pass lets the owner redirect early; it does not replace the owner gate. `SendUserFile` is one host's file-sending tool and `compare.py` is the upstream skill's side-by-side script: use whatever the session has to put the image in front of the owner (capture settings: VERIFY-TEMPLATES.md).

*Source: workflow-progress-screenshots (MengTo/Skills)*
