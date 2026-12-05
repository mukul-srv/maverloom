---
tags: [craft, scrollcraft-taste]
summary: "keeping text readable over photographs and video; shadows and layering; cards"
---
Up: [[craft/SCROLLCRAFT-TASTE]]

## Text over media, depth and cards

### Text over media

"No full-frame overlay" is the rule. Here is what to do instead, because the
rule on its own sends people to a slightly weaker full-frame overlay.

There are three shapes, and which one is right depends only on where the copy is:

1. **A corner** of density, sized to the copy block. `.sc-scrim--lead` /
   `.sc-scrim--trail`. Right when the copy is anchored to a corner on a wide
   screen. An edge gradient has to darken a whole band across the frame to cover
   one corner; a corner gradient puts the density where the text is and leaves
   the photograph alone.
2. **A band**, `.sc-scrim--band`, transparent above roughly 58%. Right whenever
   the copy spans the full width of the frame, which is what *both* corner
   anchors become below 860px. The engine already switches `.sc-scrim--trail` to
   a band there for exactly that reason.
3. **A column** of density under a text column, on an act where the copy holds
   one side of a full-bleed image. Leaves the other half of the frame untouched.

**`width` and `height` attributes are presentational hints, and they come in
pairs.** The reference template ships every `<img>` with both, correctly, because
they reserve the aspect ratio and stop the page reflowing as media arrives. The
trap is that overriding only one of them in CSS leaves the other resolving to the
attribute's raw pixel value, so `width: 100%` on a 1920x1080 image inside a
narrow column renders it 1080px tall and pushes everything under it off the fold.
It looks like a layout bug three elements away from its cause. **Override both or
neither**, usually `width: 100%; height: auto`, or an explicit height plus
`object-fit: cover` when the frame's shape is the design.

And the positive case behind all three: when a photographic ground sits behind a
text column, **mask the image away from the text** rather than laying anything
over it. A `mask-image` or a clip that ends where the column begins gives the
type a clean ground and gives the photograph its full contrast back, and it is
better than any scrim.

**A scrim must not be a child of the text it protects.** The verification pass
hides the copy element and everything inside it to photograph the frame
underneath, so a `::before` on the copy block is hidden too and the scrim is
never measured. Put it in a sibling element. See SCROLLCRAFT-VERIFY.md.

Then measure it. A scrim tuned by eye is routinely 9:1 where 4.5:1 was needed,
which is a photograph thrown away for nothing, or 2.8:1 on the one frame the
clip brightens under the copy. Both are invisible until the harness reports the
number.

---

### Depth

Depth is the axis that separates a premium page from a styled document, and it
is not one property. Five tools, used together:

1. **Shadow with offset and blur.** Real raised things cast light downward.
   A zero-offset coloured halo is decoration, not depth. Tint the shadow to the
   canvas hue; pure black shadows on a coloured ground look like dirt.
2. **Edge light.** A 1px top highlight (`--sc-edge`) sells a raised surface
   better than any amount of blur, because real lips catch light.
3. **Scale and blur as distance.** Things further away are smaller, softer, and
   lower contrast. Parallax without those reads as sliding, not depth.
4. **Overlap.** One element crossing another's boundary establishes more depth
   than any shadow. Free, and underused.
5. **Grain.** A flat dark ground bands on real displays. `.sc-grain` at 4-5%
   opacity is the difference between "a dark page" and "a lit room".

Three elevation steps (`--sc-e1/2/3`) and no more. If everything is elevated,
nothing is.

---

### Cards

Cards are the lazy container. Before using one, ask what it is doing that
proximity, a hairline, or space could not.

- **Never a grid of identical icon + heading + text cards as the page
  structure.** It is the most recognisable AI-page tell there is.
- **Never nest cards.**
- **Never three equal columns of feature cards.** Use an asymmetric grid, a
  two-column zigzag (max two in a row), a rail, or plain type on space.
- If a multi-cell grid has an empty trailing cell, the grid was planned wrong.
  Reshape it; do not paste a blank tile.
- Pick one corner-radius scale and hold it across the page. Pill buttons on a
  square-card page is broken, not eclectic.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
