---
tags: [craft, motion-offscreen]
summary: "bounded route cycling and how to read the result"
---
Up: [[craft/MOTION-OFFSCREEN]]

## Idle and route-cycle checks

Keep route cycling bounded. Three cycles are usually enough to catch obvious DOM/canvas accumulation without turning the profiler into the workload.

```js
var auditLongSession = async (tab, homeUrl, alternateUrl) => {
  const result = { idle: [], routes: [] };
  await tab.goto(homeUrl);
  await tab.playwright.waitForLoadState({ state: "domcontentloaded", timeoutMs: 10000 }).catch(() => {});
  result.idle.push(await samplePerformancePage(tab, "idle-start", 0));
  await tab.playwright.waitForTimeout(12000);
  result.idle.push(await samplePerformancePage(tab, "idle-after-12s", 0));

  const countPage = async (label) => {
    await tab.playwright.waitForTimeout(1400);
    return tab.playwright.evaluate((sampleLabel) => ({
      label: sampleLabel,
      url: location.href,
      title: document.title,
      elements: document.querySelectorAll("*").length,
      canvases: document.querySelectorAll("canvas").length,
      images: document.images.length,
      iframes: document.querySelectorAll("iframe").length,
      animations: document.getAnimations ? document.getAnimations().length : null,
    }), label, { timeoutMs: 15000 });
  };

  for (let index = 1; index <= 3; index += 1) {
    await tab.goto(alternateUrl);
    await tab.playwright.waitForLoadState({ state: "domcontentloaded", timeoutMs: 10000 }).catch(() => {});
    result.routes.push(await countPage(`alternate-${index}`));
    await tab.goto(homeUrl);
    await tab.playwright.waitForLoadState({ state: "domcontentloaded", timeoutMs: 10000 }).catch(() => {});
    result.routes.push(await countPage(`home-${index}`));
  }
  return result;
};
```

Interpretation:

- Stable canvas/image/iframe counts after route cycles are good evidence against obvious retained visual resources.
- Small element-count changes can be normal when async content, auth state, or embeds settle; investigate monotonic growth.
- If `memory` is `null`, say the Browser runtime did not expose heap counters. Do not claim a heap leak was ruled out.
- If the Browser sandbox blocks listener/timer monkey-patching, use source audit plus observable counts instead.

> In Maverloom: `tab.playwright.*`, `tab.goto` and `browser.capabilities` are the source's browser wrapper; use the equivalent calls of the pipeline's browser tool.

*Source: optimize-web-animations (MengTo/Skills)*
