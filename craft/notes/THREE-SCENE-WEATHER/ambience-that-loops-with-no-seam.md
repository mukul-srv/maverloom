---
tags: [craft, three-scene-weather]
summary: "adding weather sound"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Ambience that loops with no seam

Generated audio never loops cleanly. Fold the tail back over the head with an equal-power cross-fade and throw the overlap away — the clip then ends where it starts:

```python
for i in range(f):
    t = i / f
    out[i] = a[i] * sin(t * pi / 2) + a[n - f + i] * cos(t * pi / 2)
```

Fading the clip in and out instead means it dips to silence every lap, which everyone hears and nobody mentions.

Give weather its own gain bus, separate from music, and run the blizzard as a **second layer swelling over the base bed** rather than a cross-fade to a different clip — a hard swap in the middle of a storm is obvious.

> In Maverloom: sound starts only on a user gesture and has a visible mute control.

*Source: threejs-weather (MengTo/Skills)*
