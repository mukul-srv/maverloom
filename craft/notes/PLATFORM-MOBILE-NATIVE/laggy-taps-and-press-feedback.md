---
tags: [craft, platform-mobile-native]
summary: "taps feel slow or buttons respond on release"
---
Up: [[craft/PLATFORM-MOBILE-NATIVE]]

## Laggy taps and press feedback

### 5. Tap feels laggy

Two separate causes stack here.

**The 300ms click delay.** Browsers wait after a tap to see whether a second tap is coming, because double-tap zooms. Modern browsers skip the wait when the viewport is `width=device-width`, but not in every case (iOS Safari still delays on some elements). `touch-action: manipulation` tells the browser this element never double-tap-zooms, so it fires `click` immediately:

```css
button, a, [role="button"], .tappable {
  touch-action: manipulation;
}
```

**Feedback on release instead of press.** Native buttons respond the instant your finger lands. A web button that only changes on `click` responds when your finger *leaves*, which reads as lag even at 0ms. Style `:active`, and if you need JavaScript, listen to `pointerdown`, not `click`:

```css
.button {
  transition: transform 100ms var(--ease-out), background 100ms;
}
.button:active {
  transform: scale(0.97);
  background: var(--gray-4);
}
```

Keep press feedback at 100–160ms and `ease-out`. If the codebase uses the `emil-design-eng` skill's tokens, use them; don't fork a new curve.

> In Maverloom: "the `animate` skill's tokens" are the project's motion tokens (MOTION-SYSTEM.md). Press feedback does not replace the 44px target floor.

*Source: mobile-native (emilkowalski/skill)*
