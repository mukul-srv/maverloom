---
tags: [craft, platform-mobile-native]
summary: "a hover state stays on after a tap, or a grey or blue flash appears on tap"
---
Up: [[craft/PLATFORM-MOBILE-NATIVE]]

## Sticky hover and the tap highlight flash

### 1. Hover state stuck after tap

Touch has no hover, so browsers fake one: the first tap on an element applies `:hover` and leaves it there until the user taps somewhere else. A button that scales up on hover stays scaled up after being tapped. Gate every hover style behind a capability query.

```css
@media (hover: hover) and (pointer: fine) {
  .button:hover {
    background: var(--gray-3);
    transform: scale(1.02);
  }
}
```

Both conditions matter. `(hover: hover)` means the primary input can hover. `(pointer: fine)` means it's precise, like a mouse — it rules out touchscreens that claim hover with a coarse pointer (some Android devices). In Tailwind v4 the `hover:` variant already compiles to `@media (hover: hover)`; in v3 set `future.hoverOnlyWhenSupported`.

Touch users still need press feedback. Give it to them through `:active` (see §5), which works on every input type.

### 2. Gray/blue flash on tap

iOS Safari and Android Chrome paint a translucent highlight over any tapped element that has a click handler. It's the single loudest "this is a website" signal, and it fights whatever press feedback you designed.

```css
.card {
  -webkit-tap-highlight-color: transparent;
}
.card:active {
  background: var(--gray-4);
}
```

The two belong together: the flash is the only feedback the browser gives, so only remove it from something that has its own `:active` state. The property is inherited, so on `html` it silences every link and button in the app. That's right for a new app where every control gets a pressed state, and wrong as a side effect of fixing one card.

*Source: mobile-native (emilkowalski/skill)*
