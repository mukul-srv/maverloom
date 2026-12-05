---
tags: [craft, three-scene-weather]
summary: "adding strikes and thunder"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Lightning is its own light

Do not modify the time-of-day state to flash. Add a light nobody else touches, so a strike can flash over whatever the sky happens to be doing:

```js
const bolt = new THREE.DirectionalLight(0xe8eeff, 0);
```

One strike is several flashes — a leader and two or three return strokes — each an exponential decay:

```js
function strike() {
  const near = Math.random();                    // 0 distant … 1 close
  const s = 0.42 + near * 0.58;
  pulses = [{ t: 0, a: s }];
  let tt = 0;
  for (let i = 0, n = 1 + (Math.random() * 2.6 | 0); i < n; i++) {
    tt += 0.05 + Math.random() * 0.14;
    pulses.push({ t: tt, a: s * (0.30 + Math.random() * 0.65) });
  }
  setTimeout(() => sfx(near > 0.5 ? 'thunder_near' : 'thunder_far',
                      { gain: 0.30 + near * 0.60 }),
             (0.32 + (1 - near) * 2.7) * 1000);  // sound arrives late
}
function step(dt) {
  let v = 0;
  for (const p of pulses) if (age >= p.t) v += p.a * Math.exp(-(age - p.t) / 0.085);
  bolt.intensity = v * 3.2;
  skyMat.color.setScalar(1 + v * 0.80);          // multiplies the sky map
  flashEl.style.opacity = (v * 0.15).toFixed(3);
}
```

Two details do most of the work. **Thunder is delayed by distance and quieter the longer it takes** — that single correlation is what makes a strike feel far away. And the **DOM flash belongs under the type, not over it**: a full-screen white overlay above your typography washes the page out, so put it directly above the canvas and keep it under about 0.18 opacity.

Reposition the light on every strike. A flash that always comes from the same side stops reading after the second one.

> In Maverloom: under reduced motion leave the lightning flash out, and never flash more than three times in a second.

*Source: threejs-weather (MengTo/Skills)*
