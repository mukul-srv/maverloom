---
tags: [craft, cards]
summary: "loops inside a card, pause buttons, hover"
---
Up: [[craft/CARDS]]

## Motion

Card loops run inside every card visual, on any kind of page that has one.
**put `data-ui-loop` on the group's one loop;
every other fragment holds its finished picture.**

- The group's loop is the one whose motion shows the point (the slider that drives the ground,
  the chat answering). `voice` always runs (held, it loses its orb), so it is its group's loop.
  `data-ui-still` holds a fragment by hand; `data-ui-cycles="2"` plays two cycles when first
  seen, then rests on the finished picture, with no button.
- Below the hero, two loops are never on one screen: a group next to a looping one holds still.
- ui.js puts a pause button on every loop when it starts to move: a solid 32px disc in the page
  colours. In `[data-ui-pause-host]`, or a `.panel`/`.frame` (a card's too, as in the hero), it
  sits 12px in from the bottom-right corner (keep that corner clear); in a `.card` with no panel it
  sits beside the card's title, at the right of the text column (the title keeps 44px clear for
  it); a fragment with no panel gets it under its
  bottom-right corner, in 44px kept free. A place that already holds a `.loop-pause` gets no
  second one. Keyboard focus in a card plays a held fragment's cycle once; only a pointer resting
  on the card repeats it (a held fragment has no button).
- Anything else that moves on its own for more than 5 s (an object, a moving ground) gets the
  same button.
- Loops start on the finished picture and never show an empty window or greyed text: the chat
  writes only its answer's last sentence again, and the voice its transcript line, each in under 0.8 s
  with no word below 72% ink (4.5:1 on white), then hold the finished text for the rest of the cycle. The files
  status line shows only the page's words (`data-reading="Reading {n} of {total}"` on the root,
  in the page's language; without it only the line's number counts). A tile the panel cuts
  hides its name, never half a word. They stop off screen and hold still under
  reduced motion (no buttons then). Nothing moves because the page scrolled.
- **Cadence and hover** (house rule 5, `SECTIONS-AND-CARDS.md`): one cycle of 2.5 to 4 s that repeats and restarts when the
  pointer or focus enters the card. A
  card whose fragments are all held plays its top fragment while the pointer stays. The card itself
  never moves by itself.
- **The page's words, never the kit's**: a fragment's script shows only text from the markup. Its
  finished picture is the markup as written (the doc's note, the slider's value, the stat's number,
  the voice transcript and timer); its other states are written beside the text they change
  (`data-done`, `data-busy`, `data-note`, `data-msg`, `data-work`) or passed as opts. A count
  keeps its words and only its figure follows ("4 of 5 on" reads "3 of 5 on").

> In Maverloom: card loops are Motion level 1 and up; the rule that nothing moves because the page scrolled is house style. A loop still starts on its finished picture, so the card is complete with reduced motion or no script. The `data-ui-*` attributes are the source kit's switches for the behaviour described.

*Source: taste-skill (Leonxlnx/taste-skill)*
