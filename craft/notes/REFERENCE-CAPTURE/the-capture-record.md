---
tags: [craft, reference-capture]
summary: "the fields to keep for each reference"
---
Up: [[craft/REFERENCE-CAPTURE]]

## The capture record

Use JSON. Include article-level metadata such as:

- `title`
- `date`
- `captureMethod`
- `itemCount`
- `motionStudyVideo`, when present
- `items`

For each item, include fields such as:

- `title`
- `creator`
- `sourceUrl`
- `pageUrl`
- `imageUrl`
- `imageFile`
- `videoFile` or `videoFallbackReason`
- `fullPageImage`
- `sectionImages` with section label, file path, source full-page image, y-start, y-end, and height when available
- `motionFrames`
- `captureType`
- `viewport`
- `why`
- `pattern`
- `interactionNotes`
- `animationNotes`

> In Maverloom: these fields become the columns of a research board row.

*Source: daily-ui-inspiration-capture (MengTo/Skills)*
