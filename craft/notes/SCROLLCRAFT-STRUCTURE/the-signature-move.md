---
tags: [craft, scrollcraft-structure]
summary: "inventing the one bespoke interaction that lives on this site alone: what counts and what does not"
---
Up: [[craft/SCROLLCRAFT-STRUCTURE]]

## The signature move

### 3. The signature move

Every build must invent **one bespoke interaction that exists on that site
alone**. Not in the device kit, not in any prior build, not a parameter change.
Coded in the page, with `data-sc-*` attributes of your own naming or plain
inline JS reading `--sc-p`. The engine stays untouched, always.

This is the thing that makes a page memorable after the visitor closes the tab,
and it is the only part of a build that cannot be arrived at by following rules.

#### What counts

- **Scroll-as-playhead over a persistent trace rail.** A thin horizontal trace
  fixed at the bottom edge, present the whole page, drawing a real waveform or
  route or timeline. Scroll position is the playhead. Passing an act stamps a
  marker on the trace that stays. By the footer the trace is a complete record
  of what the visitor just went through, and it doubles as navigation.
- **A wordmark the pointer can pull apart.** The letters follow the cursor with
  different masses, separate under a drag, and settle back into perfect lockup
  when released. Only on the hero, only once, and the settle has to be exact.
- **A line drawing that builds itself.** An SVG technical illustration whose
  `stroke-dashoffset` is driven from `--sc-p`, so scrolling literally draws the
  object, then the dimension lines arrive, then the callouts. Pairs with the
  technical-drawing world in SCROLLCRAFT-WORLDS.md.
- **A running receipt.** A small fixed panel that accumulates a line every time
  the visitor passes a claim, with real numbers, so the close arrives with a
  totalled ledger of the argument they just read. Only works with real figures,
  which is the check on it.
- **One control that regrades the whole page.** A time-of-day handle, a
  temperature, a load level: one input, and every image, ground and accent on
  the page shifts together. It has to affect everything at once or it is a
  widget.

#### What does not count

- A recoloured spotlight. A spotlight at a different radius. Two spotlights.
- `data-sc-tilt="9"` instead of `6`. Any parameter change to any kit device.
- A different easing curve on kinetic lines.
- Five cards in the rail instead of three, or the rail scrolling the other way.
- A third `scrub` act. More of a device is not a new device.
- Something the engine already does, given a project-specific class name.

The test: **describe the move to someone who has seen the other builds. If they
cannot tell it apart from something the kit already does, it is not a signature
move.** Reaching for a kit parameter here is the same failure as reaching for
the filmic default in §2, one level down.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
