---
tags: [craft, onboarding-and-empty-states]
summary: "building tooltips, tours and seen-state storage; what to avoid; checking that onboarding works"
---
Up: [[craft/ONBOARDING-AND-EMPTY-STATES]]

## Implementation patterns and verification

### Implementation Patterns

#### Technical approaches:

**Tooltip libraries**: Floating UI, Tippy.js
**Tour libraries**: Driver.js, React Joyride (both MIT)
**Modal patterns**: Focus trap, backdrop, ESC to close
**Progress tracking**: LocalStorage for "seen" states
**Analytics**: Track completion, drop-off points

**Storage patterns**:
```javascript
// Namespace keys by account id + onboarding version, so a shared browser
// doesn't let one account's progress hide onboarding for another.
localStorage.setItem('onboarding-completed:v1:' + userId, 'true');
localStorage.setItem('feature-tooltip-seen-reports:v1:' + userId, 'true');
```

Show onboarding once: track completion and respect dismissals.

**Avoid**:
- Force users through long onboarding before they can use product
- Patronize users with obvious explanations
- Show same tooltip repeatedly (respect dismissals)
- Block all UI during tour (let users explore)
- Create separate tutorial mode disconnected from real product
- Overwhelm with information upfront (progressive disclosure!)
- Hide "Skip" or make it hard to find
- Forget about returning users (don't show initial onboarding again)

### Verify Onboarding Quality

Test with real users:

- **Time to completion**: Can users complete onboarding quickly?
- **Comprehension**: Do users understand after completing?
- **Action**: Do users take desired next step?
- **Skip rate**: Are too many users skipping? (Maybe it's too long or not valuable)
- **Completion rate**: Are users completing? (If low, simplify)
- **Time to value**: How long until users get first value?

When users hit the aha moment fast and don't drop off, hand off to `/skill:impeccable polish` for the final pass.

> In Maverloom: any tooltip or tour library is vendored locally, never loaded from a CDN, and adding one is the owner's decision.

*Source: impeccable (pbakaus/impeccable)*
