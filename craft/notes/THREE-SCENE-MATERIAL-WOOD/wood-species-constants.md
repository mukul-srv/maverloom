---
tags: [craft, three-scene-material-wood]
summary: "colours, roughness and ring frequency per species"
---
Up: [[craft/THREE-SCENE-MATERIAL-WOOD]]

## Wood species constants

| species | pale / dark | rough | grain | ringFreq | offAxis | notes |
| --- | --- | --- | --- | --- | --- | --- |
| keyaki | `#8a5f38` / `#3d2412` | 0.62 | 1.5 | 20 to 34 | 0.75 | rays 0.35, bump 0.10 |
| sugi | `#c8a579` / `#9b774d` | 0.58 | 1.8 | 8 to 30 | 2.8 | crisp latewood, tool 0.30 |
| hinoki | `#d8c096` / `#8a6b40` | 0.44 to 0.50 | 2.2 | 6 to 42 | 1.6 | close-grained, low contrast |
| kuri | `#6f4d2c` / `#2c1a0b` | 0.55 | 3.0 | 5 to 22 | 1.4 | rays 0.5, checks 0.10 |
| charred siding | `#1a1511` / `#0e0b08` | 0.97 | 0.8 | 9 | 0.55 | rays 0, checks 0.30 |

`ringFreq` is per unit of the model, so set it from real ring spacing (about 2 to 5 mm at the scale you are modelling) rather than copying a number between scenes: the workshop's 7 to 8 read as bold stripes at demo scale until raised to 20 to 42.

*Source: 3d-wood-material (MengTo/Skills)*
