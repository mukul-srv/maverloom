---
tags: [craft, reference-capture]
summary: "screenshots per interaction, cutting the full page into sections, recording a live page"
---
Up: [[craft/REFERENCE-CAPTURE]]

## Evidence for each interaction, section crops and scroll video

1. Capture screenshots for each prompt.
   - For live websites, capture the first viewport plus later scroll states from the website itself. Do not reuse a marketplace cover image as the motion-frame source.
   - After every scroll to a capture position, wait 2 seconds before taking the screenshot or frame so lazy-loaded media, reveal animations, sticky state changes, and scroll-triggered transitions can settle.
   - For live websites, capture one full-page scroll screenshot as a single tall image, then crop it section by section. The full-page image is the source of truth for section crops.
   - Cut the page into as many section images as the landing page actually has, including the hero, each middle section, and the footer. Keep crop boundaries exact and contiguous so no pixel rows are skipped between adjacent sections.
   - Record `fullPageImage` plus `sectionImages` metadata when creating a manifest. For each section image, include the section label, file path, source full-page image, y-start, y-end, and height when available.
   - For general single-reference prompt packs, capture at least one screenshot per prompt showing the specific section where the interaction happens.
   - Actuate the interaction before capture when needed: move the pointer for cursor effects, hover cards, scroll into pinned sections, or wait for canvas/particle motion.
   - Save images inside the target article folder with descriptive filenames such as `reference-01-hero-particles.png`.
   - Insert each screenshot immediately below its matching prompt heading.

2. Capture videos when requested.
   - Record one short local MP4 per inspiration or interaction when the user asks for video, motion study, or daily inspiration capture.
   - For Framer/live websites, record a slow scroll through the actual `pageUrl`: first viewport, section reveals, sticky navigation, parallax, marquee/carousel loops, hover states when obvious, and lower-page content.
   - Do not create a Ken Burns pan, zoom, or slideshow from the cover image and present it as website motion.
   - Embed the video directly in the article with a local relative path.
   - Extract representative frames from the video so the article can be scanned without playing it.
   - If live video is blocked, document the attempted URL and reason. For Framer/live websites, replace the candidate when possible instead of silently falling back to a cover image.

> In Maverloom: a 'prompt' is a study note on one interaction idea (REFERENCE-STUDY.md) and 'the article' is the study write-up for the research board; keep every image and video in the project's private reference folder. Capture runs on the owner's request, not daily.

*Source: html-to-interaction-prompts (MengTo/Skills)*
