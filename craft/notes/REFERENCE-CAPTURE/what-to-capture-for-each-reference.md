---
tags: [craft, reference-capture]
summary: "the still, the video, the full page, the crops, the motion frames"
---
Up: [[craft/REFERENCE-CAPTURE]]

## What to capture for each reference

For each reference:

1. Save one representative still image locally.
2. Capture a short local video of the actual landing page or preview when possible.
3. Include slow scroll, visible hover or click states when obvious, sticky nav behavior, reveal animation, parallax, marquee loops, carousels, cursor effects, and responsive or scroll-driven changes.
4. Whenever capture tooling scrolls to a viewport or section before taking a screenshot or motion frame, wait 2 seconds before capturing so reveal animations, lazy media, sticky state changes, and scroll-triggered transitions have time to finish.
5. Save one full landing-page scroll screenshot as a single tall image when the browser can render it. It should run from the first pixel of the hero to the final pixel of the footer.
6. Cut section-by-section screenshots from that full-page image. The crops must be contiguous and lossless relative to the full image: no missing pixels between sections, no arbitrary viewport-only substitutes, and no overlap unless a sticky element makes overlap unavoidable.
7. Save as many section images as the page has meaningful sections. At minimum include the hero, each major middle section in page order, and the footer. Label unclear middle sections as `section-02`, `section-03`, etc., while preserving exact visual order.
8. Extract at least 4 motion progression frames when video succeeds: opening hero, hover or settled state, scroll transition, and lower or later section.
9. If live capture is blocked, broken, login-gated, or low quality, save the best local fallback asset and document the fallback reason.

Keep all media inside the dated article folder. Use subfolders such as `motion-frames/` when helpful.

> In Maverloom: 'the dated article folder' is the project's private reference folder. Captured third-party media is never committed to a public repository or shipped.

*Source: daily-ui-inspiration-capture (MengTo/Skills)*
