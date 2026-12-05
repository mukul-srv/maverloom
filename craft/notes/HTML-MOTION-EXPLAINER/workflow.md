---
tags: [craft, html-motion-explainer]
summary: "from the fact sheet to the rendered scenes"
---
Up: [[craft/HTML-MOTION-EXPLAINER]]

## Workflow

Ask at most one question before starting, and only if the thing to explain is missing. Say the defaults you took.

1. **Write Explainer.md**: what it is, the one idea someone should leave believing, who it's for, every fact the film may state with where it comes from, and the ask. Read the product's own site, docs or source for those facts. A film can only say what's on this list.
2. **Set the look** (`HTML-MOTION-LOOKS-SOUND.md`): `scripts/read-look.mjs <their site> --name brand` measures it into `brand.css` and `brand.md`; or they name a style and you write the block. Compare it with their page by eye. Collect their real logo and real pictures now, sized for where they'll be drawn.
3. **Write the script** (the format section below): hook, benefit, quick tutorial, try it. About 2.6 words a second, so 140 to 155 words a minute. Write for the ear. Under each line, say what the picture does and the word it lands on.
4. **Build on a free clock.** `scripts/words.py --draft script.txt --out words` times the script from its letters and punctuation, for nothing. Scenes on it are timed by name, so the real voice replaces it without changing a scene.
5. **Build the scenes** on `scripts/explainer.js` and `explainer.css`, one `<section class="x-scene">` each, about 4 to 8 s long. The first frame is the cover. Only variables and regions, no fixed colour or size that belongs to one look or one shape. Look at stills as you go: `scripts/render.mjs film.html --stills 0,3,8,16 --out stills`. At least three rounds, in at least two looks: a scene that only works in one look isn't finished.
6. **Check.** `scripts/check-film.mjs film.html` in every look, shape and camera setting you'll render: enlarged pictures, soft 3D, two headlines at once, words at the edge or under the camera, a frame that differs between runs.
7. **Show the price, then make the voice.** In Fil, an audio node on `eleven-v4` with `max_credits: 0` gives the price. Wait for the person's typed yes, then run it. For their own cloned ElevenLabs voice, what worked best: `eleven-v4` with no tag, run-on text, numbers as words. Captions with `look: { max_words: 1 }` give word times (about 1 a minute); `get_video` with `captions: "list"`, saved, goes through `scripts/words.py --voice voice.mp3`. Read the words against the script before going on: names and numbers above all.
8. **Place the sound.** `window.SFX` lists the cues, and `scripts/sfx.mjs film.html` gives each its take, sync point and level (`HTML-MOTION-LOOKS-SOUND.md`).
9. **Preview it.** `scripts/preview.mjs film.html --voice voice.mp3 --music bed.mp3 --sfx sfx.json --out preview.mp4`: the whole film at 1×, 30 fps, with captions and sound at −14 LUFS, and a contact sheet. Judge it here: a change costs a minute.
10. **Render.** `scripts/render.mjs film.html --scene all --fps 60 --scale 2 --out final` writes one MP4 per scene. Run it niced and in the background; it takes minutes per scene.
11. **Export and verify** the file, not the timeline. Then score it with blind judges and fix what they both name (the Checks section below).

> In Maverloom: the `scripts/...` files, the Fil editor, its audio node and the ElevenLabs voice named are the upstream author's tools and services, not carried here. A paid voice or music run happens only on the owner's typed yes after seeing the price; a silent or captioned piece needs neither. Rendering is Playwright calling __frame(t) and screenshotting each frame into ffmpeg (60 fps at 2x for a final, 30 fps at 1x for a draft; H.264 yuv420p). Nothing is posted.

*Source: html-explainer-video (MengTo/Skills)*
