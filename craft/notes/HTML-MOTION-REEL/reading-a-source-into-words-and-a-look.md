---
tags: [craft, html-motion-reel]
summary: "what the piece may say and how it should look"
---
Up: [[craft/HTML-MOTION-REEL]]

## Reading a source into words and a look

### Source.md: the words

- **Word for word.** Copy the source's own sentences. The script may shorten and reorder them, never change a claim.
- **Facts it may use.** List every number, name, price and claim the reel may say, each as the source says it ("$0.15 per 1M input tokens"). Nothing else gets said: no invented results, ratings or users.
- **The one idea.** What someone should leave believing, in the creator's words.
- **The hook.** The most surprising true thing in the source, sayable in the first second. Often it's in the post's first line or its video's best moment, not its headline.
- **Other people's work.** A quoted post, a linked repo, a tool someone else made: name them on screen and in the voice ("Ryan's Anatomy skill"), show their handle, never present it as the creator's own.
- **The ask.** Comment a word for the link, follow, the link in bio, or none.

### Look.md: the look

Fill each line from what was measured, then look at the frames and screens before you trust it.

- **Shape.** 9:16 for Reels, TikTok and Shorts; 4:5 or 1:1 for a feed; 16:9 for YouTube. The scenes take it as `HTMLReel.scene({ shape })`.
- **Mode, ground, ink, accent.** From the palette: the ground is the most common colour, the ink the most common far from it, the accent one vivid colour the source really uses for emphasis (a button, a highlight, a key). A measured accent can come out dull when the vivid parts are small: pick it from the frames by eye, then sample it exactly (`ffmpeg -ss 12.3 -i video.mp4 -frames:v 1 -vf crop=40:40:x:y,scale=1:1 -f rawvideo -pix_fmt rgb24 - | xxd -p`).
- **Frame.** The box's corners and backdrop for a framed demo: square and flat on the source's ground for a technical source, rounded over a blurred copy for an app. They go to frame-video as `--radius` and `--backdrop`.
- **Type, as three roles.**
  - Setup: the line that sets up. On a page, its headline or subhead face; in a video, the closest Google font to what it shows.
  - Payoff: the word that lands. Heavier, bigger, or the source's display face.
  - Labels: tags, figures, numbers, small words around a picture. Often the source's mono or small caps.
  Set them as `--reel-setup-font`, `--reel-setup-size`, `--reel-setup-weight`, `--reel-setup-case`, `--reel-setup-track`, the same for `payoff` and `label`, and `--reel-bg`, `--reel-ink`, `--reel-accent`, in the scene's own `:root` after `reel-clock.css`. A page's `font-family` that isn't on Google Fonts gets its closest one there.
- **Background.** What's behind the titles: the source's own ground, its texture or light, a blurred and dimmed frame of its video.
- **Motifs.** Shapes, frames, cards, cursors, rules, figure numbers the source uses: the scenes reuse them, so the reel feels like the source's own.
- **Motion.** How things arrive in the source: snappy and mechanical, soft and slow, springy. The scenes move the same way.

The defaults in `reel-clock.css` (a cinematic serif, a heavy condensed payoff, an orange dot) are one reel's look. Use them only when the source has no look of its own.

> In Maverloom: the source is the project's own material and the look is the project's tokens; `read-source`, `frame-video`, `HTMLReel` and `reel-clock.css` are the upstream kit. Where it says the closest Google font, use a licensed face saved with the project.

*Source: html-reel (MengTo/Skills)*
