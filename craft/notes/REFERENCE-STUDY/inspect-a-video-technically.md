---
tags: [craft, reference-study]
summary: "duration, frame rate, frames at timeline beats"
---
Up: [[craft/REFERENCE-STUDY]]

## Inspect a video technically

2. **Inspect the video technically.**
   - For local files, run `ffprobe` for duration, dimensions, frame rate, codec, and size.
   - Extract representative frames with `ffmpeg`, favoring timeline beats over uniform thumbnails.
   - Suggested quick pass:
     ```bash
     ffprobe -v error -show_entries format=duration,size:stream=width,height,r_frame_rate -of json "$VIDEO"
     mkdir -p /tmp/video-frames
     ffmpeg -y -i "$VIDEO" -vf fps=1 /tmp/video-frames/frame-%03d.jpg
     ```
   - For long or scroll-heavy videos, also extract start/middle/end and visible transition moments.

```text
0–4s: quiet editorial hero
4–10s: title splits while the image scales
10–16s: three cards pin and stack
16–20s: footer is uncovered by the final card
```

> In Maverloom: the closing block is an example of the timeline observations to write down for a video.

*Source: video-to-superprompt (MengTo/Skills)*
