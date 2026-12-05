---
tags: [craft, reference-capture]
summary: "before a capture counts as evidence"
---
Up: [[craft/REFERENCE-CAPTURE]]

## Verify a capture

After capture or repair:

- Inspect at least the page that was visibly wrong before.
- Confirm the full-page image is not mostly blank and includes lower-page content.
- Confirm section crop coordinates are contiguous and end at the full-page image height.

- every referenced still, video, and motion-frame file exists locally
- every live-website item has one full-page scroll screenshot and section crops for hero, all detected/meaningful middle sections, and footer
- section crops are derived from the full-page image, are ordered top-to-bottom, and do not miss pixel ranges between adjacent sections
- each item has a local video or a clear fallback reason
- successful video captures include at least 4 motion frames

- Use `ffprobe` to confirm MP4 files are readable, then spot-check at least one Framer video per article to make sure it visibly scrolls the real website.

*Source: stitched-full-page-capture (MengTo/Skills); daily-ui-inspiration-capture (MengTo/Skills); html-to-interaction-prompts (MengTo/Skills)*
