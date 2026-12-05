---
tags: [craft, three-scroll-worlds-ledgers]
summary: "one row per authored state"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Chapter ledger

Use one row per authored state.

| field | requirement |
| --- | --- |
| `id` | stable slug for anchors, URLs, debugging, and analytics |
| `beat` | what the visitor understands here |
| `landmark` | the dominant spatial subject |
| `change` | how this frame differs from the previous one beyond copy |
| `scrollWeight` | relative dwell in viewport heights |
| `camera` | position, target, FOV, responsive override |
| `occlusion` | doorway, fog bank, foreground, darkness, or terrain used at the seam |
| `worldState` | light, fog, grade, particles, material/animation weights |
| `focus` | visible and interactable named objects |
| `copy` | eyebrow, heading, body, proof, action |
| `foreground` | optional fixed alpha or camera-relative near-plane elements |
| `assets` | required asset group and prefetch point |
| `fallback` | poster or meaningful still frame |

Example:

```js
{
  id: "reactor",
  beat: "The archive is powered by a physical memory core.",
  landmark: "reactor-vault",
  change: "The camera passes through the archive door and descends below grade.",
  scrollWeight: 1.6,
  camera: {
    p: [5.4, 2.2, -18],
    t: [0.8, 1.4, -28],
    fov: 42,
    mobile: { p: [6.2, 3.8, -14], t: [0, 2.0, -28], fov: 50 }
  },
  occlusion: "door-frame + steam-volume",
  worldState: { key: 0.55, core: 1.0, fog: 0.024, dust: 0.18 },
  focus: ["core", "coolant-gauge"],
  interactions: ["inspect-core", "open-gauge-note"],
  assets: ["reactor-shell", "machinery-atlas", "steam-sprites"]
}
```

Reject a chapter when its landmark, change, and camera composition cannot be named.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
