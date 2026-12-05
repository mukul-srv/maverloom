---
tags: [craft, sections-library-content]
summary: "slots for the client's trailer, key art, screenshots, CAD renders"
---
Up: [[craft/SECTIONS-LIBRARY-CONTENT]]

## client-slots

**Job and use.** The client's own trailer, key art, in-engine screenshots, CAD renders, exploded
model or motion video, when the brief says the client has them (`SECTIONS-AND-CARDS.md` (Plan in screens)): each
gets a frame that reads finished now and takes the client's file later with one line changed. Tech
pages (software, gaming, hardware); a product page's CAD frame too. The stand-in is a photograph
kept from a live search (`IMAGERY-ICONS-PERF.md`: the game's setting, the product's kind
in use), or a product-render still of the client's own spec when the brief asks for 3D; never mood
stock, a drawing or an empty or grey frame; nothing on the page says it is a stand-in, and the
report lists it.

**The comment.** Every slot opens with one comment the client's team can search for:
`<!-- CLIENT FILE trailer: assets/client/trailer.mp4 (1920x1080, H.264, the 60 s trailer) and
assets/client/trailer.jpg (its poster); stand-in poster: <spec>-<view>.webp -->`. The report lists
each slot: its name, file, ratio and stand-in.

**Trailer or motion video frame.** Its own section after the hero (or the world's section), the
h2 above it, the frame across the wrap: `figure.frame.frame--photo.fit-screen` (page CSS `--ratio: 56.25%`; at 16:9 the frame across
the wrap is about 700px tall at 1440x900, taller than one screen with its heading, so `fit-screen` (`layout.css`: the height one
screen leaves under the heading, 720px at most, `auto` under 1024px so a tablet and a phone keep 16:9) or a `max-height` on the
frame keeps the section one screen; the contained poster then sits letterboxed on the dark ground)
holding `<video class="frame__img" playsinline preload="none" poster="<the stand-in still>">`, the
poster a stand-in photograph that already reads as the film's first frame (a game: the widest
photograph of its setting; hardware: the same kind of machine at work). The play control is real or absent, never
dead. With the file: `controls`, `preload="metadata"`, `<source src="assets/client/trailer.mp4"
type="video/mp4">`, the client's poster. Without it: no `<source>` and no `controls` (a missing
file or a dead control bar is a broken frame); a photograph poster covers the frame. A render
still (only when the brief asks for 3D) is transparent, so the video
also takes `.slot__poster` and page CSS `.frame > .frame__img.slot__poster { object-fit: contain }`
(the kit's `cover` crops the still to a fragment of the product), the frame the world's or the
page's dark ground, its stills made on that ground (a light-ground still keeps a pale floor patch on dark). The play control is `<a
class="ly-play" href="<the trailer's page the brief gives: the store page>"
aria-label="Watch the trailer">` with its `.ly-play__disc`;
with no such page,
no control: the poster stands as the section's still until the file lands. With its file, a
motion video on tech may play muted and looped instead (`autoplay muted loop`), with its pause
button, the poster alone under reduced motion and on a phone; never with sound.

**Screenshot strip.** The world shown as the game is played: three to five frames framed like
captures, 16:9, the same size (a `trio` or a row of four on the `.wrap`; a phone: one column), square
corners or the page radius, no device chrome, no shadow, no caption. With the files: each
`<img class="frame__img">` in `figure.frame.frame--photo`. Without them: each frame holds one
stand-in photograph of the game's setting from a live search (`SECTIONS-PLANS.md`, Gaming; `IMAGERY-ICONS-PERF.md`,
Live search), one grade across the strip, no two of one place or one series, cropped 16:9 with
`object-fit: cover`.
As the "what
you do" cards it is three to five open cards, each a verb over its capture.

**CAD or render frame.** The client's CAD render of the whole product: the product section's
split frame (`frame--split`) or a `bleed`, the render on a light flat ground, square corners. Its
stand-in is a stand-in photograph of the product's kind no other section uses (a render view only
when the brief asks for 3D), and it counts as one of the object's three sections. **Exploded
frame:** the parts section's picture, the client's exploded model, else close-up photographs of the
parts (`SECTIONS-PLANS.md`, Product).

**Key art.** The hero's picture (the `photo` hero's photograph, the `film` hero's poster, or the
`product` stage) and the world's band: the stand-in photograph of the setting there (a render only
when the brief asks for 3D), the comment naming `assets/client/key-art.jpg`.

**Mistakes.** A slot the brief names and the page leaves out; an empty, grey or black frame; a
play button that does nothing; a `<source>` pointing at a file that is not there; a caption saying
the file is coming; one stand-in photograph in every slot.

> In Maverloom: every stand-in in a slot is disclosed in the handover and recorded in the licence ledger.

*Source: taste-skill (Leonxlnx/taste-skill)*
