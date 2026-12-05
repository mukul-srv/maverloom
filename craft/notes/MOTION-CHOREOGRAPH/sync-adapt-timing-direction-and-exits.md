---
tags: [craft, motion-choreograph]
summary: "tying secondary motion to the lead, scaling duration by distance, forward and back, exits"
---
Up: [[craft/MOTION-CHOREOGRAPH]]

## Sync, adapt timing, direction and exits

### Step 3 — Sync Secondary Motion to the Moment That Matters

Each supporting animation hooks onto a specific moment of the lead: its start, its impact, or its settle. It doesn't get a delay that happens to look about right.

- **Sync to the cause, not to the trigger that came before it.** In a hover-then-click interaction, the background pulses *on the click*, together with the press, not on hover. Each secondary effect lands on the event it belongs to.
- **Land the accents with the lead.** Motion lines or sparkles around an icon should complete as the main shape finishes its move: a short, punchy burst in the last ~20% of the timeline (`times: [0.7, 0.9]`), with the most important line starting first and the others ~40ms behind.
- **A repeat action skips the buildup.** Once the hover state is in place, a click plays immediately, with no delay on the background and the morph starting earlier in its timeline. Keep the internal proportions the same and move the whole thing earlier.

### Step 4 — Adapt Timing to What Changed

Fixed timing is wrong when the size of the change varies:

- **Scale the duration by distance.** When a container resizes between views, a big jump needs the full fade. A tiny jump with the same fade looks like a flicker. Derive the duration from the delta and clamp it (`clamp(0.15s, Δheight / 500, 0.27s)`). See MOTION-CHOREOGRAPH-RECIPES.md.
- **Scale the bounce by size.** Smaller elements need more bounce to read as alive. A large view with the same bounce takes longer to settle and looks faster or heavier than the rest. Tune the bounce per state.
- **When there's a small, finite number of states, hardcode the values per transition.** A dozen hand-tuned transitions beat a clever formula you can't fine-tune. Reach for a formula only when there are too many states to tune by hand.

### Step 5 — Direction and Exits

- **Direction follows the user's mental model.** Forward moves content to the left (new content enters from the right). Back moves it to the right. If Next and Back slide the same way, the motion contradicts the action. Content switching between sibling menus enters from the side of the trigger the user came from.
- **Exits read state when they start, so pass the direction through `custom`** on both `AnimatePresence` and the child. Otherwise the leaving element animates with the old direction.
- **Exits are simultaneous, shorter and simpler.** Don't reverse-stagger items out when something closes. The user has already decided to leave, so everything goes at once.
- **An exit matches its entry.** Something that slid in from the right leaves toward the right on close. It doesn't just fade.

*Source: choreograph (emilkowalski/skill)*
