---
tags: [craft, sections-library-content]
summary: "slots for the client's trailer, key art, screenshots, CAD renders"
---
Up: [[craft/SECTIONS-LIBRARY-CONTENT]]

## client-slots

**Job and use.** The client's own trailer, key art, in-engine screenshots, CAD renders, exploded
model or motion video, when the brief says the client has them (`SECTIONS-AND-CARDS.md` (Plan in screens)): each
gets a frame that reads finished now and takes the client's file later with one line changed. Tech
pages (software, gaming, hardware) and a product's CAD frame use this recipe. Fill the frame with the client's file, or a built view of the same subject. See `IMAGERY-ICONS-PERF.md` for stand-ins. Record the replacement in the report.

**The comment.** Every slot opens with one comment the client's team can search for:
`<!-- CLIENT FILE trailer: assets/client/trailer.mp4 (1920x1080, H.264, the 60 s trailer) and
assets/client/trailer.jpg (its poster); stand-in poster: <spec>-<view>.webp -->`. The report lists
each slot: its name, file, ratio and stand-in.

**Trailer or motion video frame.** Its own section after the hero (or the world's section), the
h2 above it, the frame across the wrap: `figure.frame.frame--photo.fit-screen` (page CSS `--ratio: 56.25%`; at 16:9 the frame across
the wrap is about 720px tall at 1440x900, so `fit-screen` (`layout.css`: about a screen with its heading, 720px at most, `auto`
under 1024px so a tablet and a phone keep 16:9) keeps the frame and its heading on one screen; the contained poster then sits
letterboxed on the dark ground)
holding `<video class="frame__img" playsinline preload="none" poster="<the stand-in still>">`, the
poster showing the subject of the film. Only show a play control when the film is available.
dead. With the file: `controls`, `preload="metadata"`, `<source src="assets/client/trailer.mp4"
type="video/mp4">`, the client's poster. Without it: no `<source>` and no `controls` (a missing
file or a dead control bar is a broken frame). A built poster can fill the frame. For a transparent render poster, use `object-fit: contain` on the `.frame__img` and generate it on the frame's ground (`make-posters.mjs --grounds dark`). The play control is `<a
class="ly-play" href="<the trailer's page the brief gives: the store page>"
aria-label="Watch the trailer">` with its `.ly-play__disc`;
with no such page,
no control: the poster stands as the section's still until the file lands. With its file, a
motion video on tech may play muted and looped instead (`autoplay muted loop`), with its pause
button, the poster alone under reduced motion and on a phone; never with sound.

**Screenshot strip.** Use three to five supplied game frames at 16:9, each showing a distinct action. Put `<img class="frame__img">` in `figure.frame.frame--photo`. If captures are missing, draw the actions in the game's visual style. Keep the stills complete, labelled in the file comments and legible in one column on a phone.

**CAD or render frame.** Show the client's CAD view in the product's split frame (`frame--split`) or across the section. Without it, build a dimension or exploded drawing of the same parts. Use dimensions the brief supports.

**Key art.** Fill the dealt hero with the game's own art or its built world. Record the expected client file in the slot comment.

**Mistakes.** A slot the brief names and the page leaves out; an empty, grey or black frame; a
play button that does nothing; a `<source>` pointing at a file that is not there; a caption saying
the file is coming; one stand-in photograph in every slot.

> In Maverloom: every stand-in in a slot is disclosed in the handover and recorded in the licence ledger.

*Source: taste-skill (Leonxlnx/taste-skill)*
