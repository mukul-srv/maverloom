---
tags: [craft, scrollcraft-feel]
summary: "naming the one moment a visitor would describe to someone else, giving it room, and testing the sentence"
---
Up: [[craft/SCROLLCRAFT-FEEL]]

## The peak and the tell-someone test

### 2. The peak

People remember one peak moment and the ending. The middle compresses into a
general impression and then goes. This is the peak-end rule and it is the single
most useful thing known about how anybody experiences a sequence.

So every build engineers **one deliberate peak**. Name it in BRIEF.md as the
sentence a visitor would say to a friend:

> the screen went black and then the whole ocean lit up under me

Not "the hero is impressive". A described moment, with a before and an after.

The peak gets three things, and it gets them at the expense of other acts:

| It gets | Because |
|---|---|
| The asset budget | The best generated frames or the only real footage go here, not to act two |
| The silence before it | An act of quiet, or an empty viewport, so the change has something to be a change from |
| The most scroll room | The largest `data-sc-span` on the page, and the `data-sc-dwell` that makes the camera settle exactly on it |

**A page with three peaks has none.** Three impressive acts flatten each other,
and the visitor leaves able to say the site was nice and unable to say what
happened. If a second act is competing, demote it: shorter span, less asset,
plainer device. Something has to be the biggest thing.

**The ending must resolve.** The last feeling is the one they carry, and a page
that trails off into a footer overwrites everything the peak did. Resolution
means the page arrives somewhere and stops: the divider collapses, the world
lands at a place, the type shrinks to its quietest setting, the surface hands
over an input. The close cue holds (see the cue contract in
SCROLLCRAFT-DEVICES.md §2) so the final screen still has something on it. A
closing act that fades to an empty stage is the page apologising for existing.

---

### 3. The tell-someone test

Before building, complete this sentence:

> it's the site where ___

Then look at what filled the blank.

- "it has a scrub video" is a device name. No memory hook yet.
- "the background changes colour" is a device name wearing a description.
- "you dive to the bottom of the ocean and the pressure readout keeps climbing"
  is an experience. That is a hook.
- "you drag the letters of the logo apart and they snap back perfectly" is an
  experience. That is a hook.

The blank has to be something that happened **to the visitor**, phrased from
their side. If the sentence only makes sense to someone who has read the build
folder, it fails.

This sentence goes in BRIEF.md, and the signature move from
SCROLLCRAFT-STRUCTURE.md §3 usually lives inside it. If the signature move
and the tell-someone sentence point at different moments, one of them is
decoration. Merge them, or cut the one that is not the peak.

The test is also the fastest fingerprint check available. If the sentence would
be true of an existing build in
`<workspace>/FINGERPRINTS.md`, the page is not new yet.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
