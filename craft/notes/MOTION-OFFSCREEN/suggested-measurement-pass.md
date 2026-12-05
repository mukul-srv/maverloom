---
tags: [craft, motion-offscreen]
summary: "top, mid, footer and mobile sampling"
---
Up: [[craft/MOTION-OFFSCREEN]]

## Suggested measurement pass

```js
await tab.playwright.evaluate(() => window.scrollTo(0, 0), undefined, { timeoutMs: 5000 });
await tab.playwright.waitForTimeout(500);
var topProfile = await profileAnimationPage(tab, "top");

await tab.playwright.evaluate(() => window.scrollTo(0, Math.floor(document.documentElement.scrollHeight * 0.42)), undefined, { timeoutMs: 5000 });
await tab.playwright.waitForTimeout(500);
var midProfile = await profileAnimationPage(tab, "mid");

await tab.playwright.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight - window.innerHeight - 12), undefined, { timeoutMs: 5000 });
await tab.playwright.waitForTimeout(500);
var footerProfile = await profileAnimationPage(tab, "footer");

var viewport = await browser.capabilities.get("viewport");
await viewport.set({ width: 390, height: 844 });
await tab.playwright.evaluate(() => window.scrollTo(0, 0), undefined, { timeoutMs: 5000 });
await tab.playwright.waitForTimeout(500);
var mobileTopProfile = await profileAnimationPage(tab, "mobile-top");
await viewport.reset();
```

Pass criteria for a targeted page optimization: every sampled state reports `offscreenRunningCount: 0`, and any canvas/WebGL `data-animation-active` marker or equivalent runtime signal is inactive when offscreen.

> In Maverloom: `tab.playwright.*`, `tab.goto` and `browser.capabilities` are the source's browser wrapper; use the equivalent calls of the pipeline's browser tool.

*Source: optimize-web-animations (MengTo/Skills)*
