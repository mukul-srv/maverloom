---
tags: [craft, sections-system]
summary: "the bar, its words, the phone sheet and the phone action bar"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Nav

- `header.nav`: `position: fixed`, full width, `--nav` tall, opaque ground, a 1px hairline under it
  from the first paint, `z-index: 10`, the same at every scroll depth: no blur, transparency,
  shrink, hide, shadow, colour flip or floating pill, and nothing else on the page is sticky. Its
  `.wrap` is the page's: the logo on the left line, the main button ending on the right one.
- The dealt type is a class (`SECTIONS-AND-CARDS.md`): `nav` (nav-mega, nav-cards), `nav nav--centre`,
  `nav nav--split`; `nav--tone` puts the bar on the inverse ground (tech).
- The logo: the client's SVG; else the dealt mark and the name at 20px in the display face
  (each kind deals from its own list in `SECTIONS-AND-CARDS.md`: `<span class="mark"
  data-mark="arc|ring|stack|dots|petal|leaf">`, `<span class="mark mark--initial">K</span>`, or the
  name alone for `wordmark`). The footer repeats it.
- Four to six plain one-word nouns (a place: Menu, Rooms, Workshop, Visit, About) at
  15px/500 that never wrap, each with its own anchor; a second action as a plain word only when the client has one
  (Sign in for an app with accounts, Gift cards for a shop that sells them); the main action as the
  one button. One word opens a full-width flat panel on hover after 150ms (link columns and a
  picture card, or picture cards; a place: its photographs with the name and the price from); a click
  on the word goes to its section. On other the panel has no shadow, only its ground and a 1px line.
  The current page: `aria-current="page"` on one word at most, a 2px bar under it.
- 640 to 1023: the bar keeps the primary button beside the 44x44 menu button, never a bar of only
  the logo and the menu. The menu button takes the secondary button's look.
- Under 640: the menu opens a full-screen sheet (56px rows, closes on any tap; a place adds the
  street and the week's hours at its foot). `nav.actionbar` (required on a place, optional
  elsewhere) is fixed at the foot, on the ground with a 1px top hairline: one 342x48 main action or
  two 165x48 buttons; `--bar` is then its height. It never covers a label or link. With the bar
  the nav's button moves into the sheet (system.css). system.js shows the bar only once the hero's
  main button has scrolled off the top, and hides it again while that button, or a link or button
  that does what one of the bar's does (the same address or the same words, such as the close's
  booking button or the footer's directions), is on the screen: one screen never shows an action
  twice. Hidden, it is off the screen and inert, so nothing in it takes the focus;
  it never hides while the focus is in it. The hero does not pad for it then. Without script the
  bar is simply always at the foot and every section, the hero too, pads for it, so it covers
  nothing. Write it as the starter does, a child of `body` after the footer.

> In Maverloom: a bar that never blurs, shrinks or hides, and nothing else sticky, is house style, one option.

*Source: taste-skill (Leonxlnx/taste-skill)*
