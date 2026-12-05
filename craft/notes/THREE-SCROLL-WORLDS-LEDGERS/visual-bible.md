---
tags: [craft, three-scroll-worlds-ledgers]
summary: "scale, palette roles, lens, motion ranges"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Visual bible

Record real constants.

### Scale and shape

| decision | value | reason |
| --- | --- | --- |
| world units | 1 unit = 1 meter | keeps camera, fog, and lights predictable |
| human reference | 1.7 units | validates architecture and prop scale |
| bevel language | 0.5–2% of object width | prevents razor edges without toy inflation |
| curve language | squared architecture, rounded equipment | creates a controlled contrast |
| detail hierarchy | silhouette / structure / accent | prevents noise-first modeling |

### Palette

| role | value | use |
| --- | --- | --- |
| world dark | `#071014` | sky, deep structure, negative space |
| structural mid | `#263237` | stone, metal, distant forms |
| readable light | `#DCE5DD` | DOM type and focal edges |
| warm practical | `#FF8C47` | lamps, machinery, local warmth |
| story accent | `#D9362A` | chapter focus and navigation state |

Use role names, not `color1`. Define how palette roles change between chapters. A color arc can move from cold/low saturation to warm/high saturation without changing the material identity of every object.

### Lens and composition

Record:

- FOV range and preferred focal character;
- horizon height;
- dominant axis or deliberate asymmetry;
- safe copy zones at desktop, tablet, and phone;
- allowable camera roll and pointer parallax;
- whether depth of field is physical, post-processed, or absent.

### Motion

Define separate amplitudes and frequencies:

| layer | range | frequency/timing |
| --- | ---: | ---: |
| camera damping | 4.5–7.0 | exponential damping constant |
| pointer parallax | 0.1–0.5° rotation, 0.02–0.12 world units | immediate target, damped render |
| suspended dust | 0.02–0.12 units/s | seeded, non-synchronized |
| foliage sway | 1–4° | 0.08–0.25 Hz with spatial phase |
| word reveal | 40–90 ms per word | one entrance per chapter |
| foreground retirement | 650–950 ms | opacity + restrained blur |

If the art direction needs faster or quieter motion, change the table and keep the relationships.

> In Maverloom: the palette values are an example of role naming; the project's own palette fills the roles.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
