---
tags: [craft, scroll-world]
summary: "source clip, ffmpeg encode for seeking, seek rules"
---
Up: [[craft/SCROLL-WORLD]]

## Mode 1: video scrub

### Generate the source clip

1. Choose one continuous 6–15 second camera move. Avoid cuts.
2. Write three materially different style studies before generating: change the dominant field, material language, lighting, and composition—not just the accent color.
3. Keep important subjects near center with usable headline space.
4. Generate a short calibration clip before the final render when paid tools are used.
5. For multi-leg journeys, start each leg from the previous leg's actual rendered last frame.
6. Keep raw masters and record provider, model, prompt, seed, duration, aspect ratio, and rights.

When the user requests Grok Imagine, use its current video interface or API, choose Video, set the requested aspect ratio, duration, and resolution, and generate the approved style studies. Prefer 16:9, 6–10 seconds, and 720p for a first landing-page pass unless the brief requires otherwise. Never substitute a procedural placeholder and call it generated footage.

Preferred prompt shape:

> Single continuous [camera move], no cuts. Travel through [world metaphor] from [opening] to [payoff]. [Exact scene sequence]. [Byte-identical style preamble]. Center-safe composition, quiet negative space for editorial copy, no text, no logos, no captions.

Do not promise seamless connectors unless the model accepts the required start frame, or both endpoints for a connector.

### Encode for scrubbing

~~~bash
ffmpeg -i source.mp4 -an \
  -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
  -g 8 -keyint_min 8 -sc_threshold 0 \
  -movflags +faststart output.mp4
~~~

- Use one codec and encode profile across every clip.
- Strip audio unless the experience explicitly includes it.
- Keep small GOPs for responsive seeking.
- Use byte-range hosting or fetch to a Blob URL before scrubbing.
- Keep the first frame as a poster until video paints.
- Map one normalized scroll value to `currentTime`; coalesce seeks in `requestAnimationFrame`.
- Reduced motion uses the poster or ordered stills with ordinary document flow.

> In Maverloom: generating footage costs money and is approved by the owner at a gate before any clip is made; the named video tool is the source's example, not a requirement.

*Source: scroll-world-storytelling (MengTo/Skills)*
