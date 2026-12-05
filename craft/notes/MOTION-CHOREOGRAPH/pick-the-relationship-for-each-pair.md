---
tags: [craft, motion-choreograph]
summary: "together, overlapped (stagger values), in sequence, or carried by the parent"
---
Up: [[craft/MOTION-CHOREOGRAPH]]

## Pick the relationship for each pair

Any two moving parts relate in one of four ways. Choose one deliberately for each pair:

```
Do both elements belong to the same visual object or the same moment?
├── Yes → TOGETHER. Same start, same timing family. (Drawer height + its content; a chip leaving + siblings closing the gap.)
└── No → Does the order carry meaning (reading order, cause → effect, one arrives before the other)?
         ├── No → TOGETHER. Order without meaning is just delay.
         └── Yes → Would showing both at once look broken (overlap, passing through, two rich views fighting)?
                   ├── Yes → SEQUENCE. The second starts as the first finishes, or just before it.
                   └── No → OVERLAP. A stagger: the second starts while the first is still moving.
```

Then a fifth option that isn't a timing at all:

- **Carry.** When you can't control a child's motion directly (shared layout / `layoutId` animations, for example), animate the **parent** and let the children come along. Images flying into a trash can drop *into* it because the container they belong to moves, not because each image was tuned on its own.

### Together, by default

- **An element that leaves must stop taking up space immediately.** Take it out of the layout at the moment of removal, so its siblings slide into the gap *while* it fades. Without that, the gap only closes after the exit finishes. Both movements are smooth, but the pause between them makes the whole interaction feel slow. In Motion this is `AnimatePresence mode="popLayout"`. Without a library, set the exiting element to `position: absolute` at its current position before animating it out.
- **Swapping views in the same container is a crossfade, so the old view exits while the new one enters.** That means `popLayout` again, not the default `sync` mode, which keeps the exiting view in the layout so both stack until the exit finishes.
- **Sub-animations of one component share a timing family**, so the component reads as a single entity. If a drawer opens in 500ms and then resizes in 200ms, it reads as two different objects. Bring both down to one duration. Inner animations can have a *lighter* curve than the container (for example, a slower content fade so the swap is visible). They must stay in the same easing family, though: an `ease-in-out` body inside an `ease-out` container feels out of sync. Use `MotionConfig` (or one shared CSS custom property) to set the family once.

### Overlap: the stagger

- **Product UI: 30–80ms between items, with the total under ~300ms.** For long lists, stagger only the first handful and let the rest arrive with the last one. Never let item 20 wait 20× the delay.
- **Marketing and first-run moments get more room.** A hero or personal site can run 100–150ms steps on 0.5–0.6s entrances and read as a wave. It's seen once per visit, and the motion is part of the message.
- **Order follows importance, not DOM order.** Usually those match top to bottom, but check. Group the title and first paragraph into one beat (both at step 0) when they read as one unit.
- **Vary the treatment as well as the delay.** The lead slides the furthest. Support slides less. Decoration fades in place. Delays that shrink as the group goes on (or a stagger with easing applied to the delays) read as organic. Equal gaps read as mechanical.
- **Direction follows the reading direction or the cause.** Top to bottom for content, outward from the point of interaction for things the user triggered.

### Sequence: when to wait

Sequence only when overlap would look wrong:

- **Two rich states in a container that changes size in both dimensions.** Morphing between two dense views (a Dynamic Island-style container that changes width *and* height) looks chaotic when both are visible. The old content leaves before the new content starts (`mode="wait"`). If you want a crossfade here anyway, use the duplicate-view technique in MOTION-CHOREOGRAPH-RECIPES.md.
- **One element would visibly pass through another.** If items fly into a container whose front face is drawn above them, show the front only when the items have almost landed. Time it with a delay, not with a full sequence.
- **Drawing has a cause and an effect.** A checkbox square draws, and *then* the checkmark draws. The second starts just before the first ends, and both need `forwards` (or `both`) so they hold their end state.

Make the handoff overlap slightly. Starting the second move just before the first ends is what turns a queue into one gesture.

*Source: choreograph (emilkowalski/skill)*
