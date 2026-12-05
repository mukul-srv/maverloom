---
tags: [craft, three-scene-weather]
summary: "weather makes the frame time climb"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Re-light only when the slow values move

Relighting the scene is not free, and blizzard strength and snow depth drift continuously. Gate it:

```js
const look = blizK + snowPack;
if (Math.abs(look - lastLook) > 0.006) { lastLook = look; refreshLook(); }
```

That fires a few times a second instead of sixty, and nothing on screen can tell.

*Source: threejs-weather (MengTo/Skills)*
