---
tags: [craft, motion-review]
summary: "detection to fix table with exact values, and severity ladder"
---
Up: [[craft/MOTION-REVIEW]]

## Before you finish

| Detection | Fix |
| --- | --- |
| `transition-all` or `transition: all` | Name the changing properties |
| `animation:` set on `:hover`, `.open` or another toggled class | A transition on the same properties |
| `active:scale-95`, `scale-90` or `whileTap` below `0.96`, in a project with no single press value | `0.96` |
| `:active` scale with no `:disabled` exclusion | `:not(:disabled):active`, or `enabled:active:` on an element that is never a link |
| `bounce:` set to anything but `0` | `bounce: 0` |
| A spring on a transition that changes only color or opacity | `ease-out` with a duration |
| A modal or panel entering from a `scale` of `0.95` or below | Raise it toward `0.98` |
| A popup anchored to a trigger with no `transform-origin`, or `origin-center` | The library's origin variable |
| An exit with the same duration and distance as its enter | `150ms` and a fixed `12px` |
| `opacity: 0` in a base rule that only an `animation` reveals | Hidden state in the `from` keyframe, `animation-fill-mode: both` |
| `translate`, `filter`, `motion.*`, `m.*` or a `scale` other than the press with no `prefers-reduced-motion`, `motion-safe:`, `MotionConfig` or global guard | Gate it and cross-fade opacity under reduced motion |
| A `motion.*` or `m.*` element whose only guard is a stylesheet reset | `MotionConfig reducedMotion="user"` |
| `filter` animated by Motion with `MotionConfig reducedMotion` as its only guard | Branch on `useReducedMotion()` |
| Color transitions plus a theme toggle with no `disableTransitionOnChange` or override | The theme-switch suppression recipe |
| `will-change: all`, or `will-change` on an element that never animates | Name the animated property or delete it |
| One `layoutId` on unrelated elements, such as list rows or two tab groups | An id for each pair, built from the item's key |
| `initial` or `exit` props on a `layoutId` element | Remove them, and keep `AnimatePresence` only where the origin stays mounted |
| A child of `AnimatePresence` that swaps for another with no `key` | Key it by the state |
| `height: "auto"` animated on a container whose children swap | The measured height |
| A measuring `ref` on the element whose height animates | An inner wrapper |
| A snapping drag with `dragMomentum` left on | `dragMomentum={false}` |
| `layoutId` or `drag` under `LazyMotion features={domAnimation}` | `domMax` |

### Reporting

**Verification.** Without a browser, read every animated state from the code with its properties, durations, easings and origin. With one, walk each state, reverse it mid-flight and replay it slowed as the Slow motion section describes. Report every check you could not run as `Not verified`.

**Severity.** `HIGH` breaks an interaction, as a keyframe toggle that cannot reverse or a drag that lands between snap points does. Two of INTERFACE-REVIEW.md's escalation triggers land here and are `HIGH` on sight. One is motion that ignores `prefers-reduced-motion`, and the other is a state change carried by motion alone. `MEDIUM` is motion that gets in the way or visibly glitches, such as an animated high-frequency interaction, a snapping height or content that pops mid-transition. `LOW` is an isolated value that misses an exact rule or sits far from its starting point. Blur left running under the reduced-motion preference is `LOW` too.

**Format.** Group findings under the principle each violates, ordered by severity, one row per root cause listing every location it appears in:

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |

`Location` is `path/to/file:line`. `Why` names the principle and the user impact.

End with `Block` when any `HIGH` remains, `Approve` otherwise, leaving the rest in the table as work to do. Never `Approve` coverage you did not inspect. With nothing to report, state "No actionable motion findings" and report verification.

*Source: better-motion (jakubkrehel/skills)*
