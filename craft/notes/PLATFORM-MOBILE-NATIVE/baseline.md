---
tags: [craft, platform-mobile-native]
summary: "starting a mobile-facing page or app: the meta tags and CSS to ship before the first component"
---
Up: [[craft/PLATFORM-MOBILE-NATIVE]]

## Baseline

When starting a mobile-facing app, this is the floor. Ship it before the first component:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a" />
```

```css
html {
  -webkit-tap-highlight-color: transparent;
  -webkit-text-size-adjust: 100%; /* no font inflation in landscape */
  overscroll-behavior: none;
}

input, textarea, select {
  font-size: 16px;
}

button, a, [role="button"] {
  touch-action: manipulation;
}

button, [role="button"] {
  user-select: none;
  -webkit-user-select: none;
}

@media (hover: hover) and (pointer: fine) {
  /* all :hover rules live here */
}
```

`interactive-widget=resizes-content` makes the software keyboard shrink the layout viewport on Android Chrome, so `100dvh` and bottom-pinned inputs react to it. Drop `overscroll-behavior: none` from `html` if the app is a scrolling document where pull-to-refresh is welcome.

> In Maverloom: on a scrolling marketing page leave `overscroll-behavior: none` off the root, as the last line says; hover styles gated here still need a visible focus state for keyboards.

*Source: mobile-native (emilkowalski/skill)*
