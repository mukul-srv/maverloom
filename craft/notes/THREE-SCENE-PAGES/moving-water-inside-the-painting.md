---
tags: [craft, three-scene-pages]
summary: "you want the working shader that animates only the water of a still image"
---
Up: [[craft/THREE-SCENE-PAGES]]

## Moving water inside the painting

```js
const fragment = `#version 300 es
  precision highp float;
  in vec2 screenUv;
  out vec4 color;
  uniform sampler2D photo, mask;
  uniform vec2 span, origin;
  uniform float t, horizon, strength;
  void main() {
    vec2 uv = origin + screenUv * span;
    if (uv.y < horizon) discard;
    float wet = texture(mask, uv).r;
    if (wet < .006) discard;
    float depth = clamp((uv.y-horizon)/(1.0-horizon),0.0,1.0);
    float distanceFade = smoothstep(.008,.19,depth);
    // Perspective compresses wave spacing towards the far shore.
    vec2 plane = vec2((uv.x-.5)/(depth+.36), 1.0/(depth+.36));
    float broad = sin(15.7*plane.y + 3.5*plane.x - .82*t);
    float crossWind = sin(27.3*plane.y - 9.0*plane.x + 1.16*t + .8*broad);
    float ripple = sin(58.1*plane.y + 12.7*plane.x - 1.53*t + 1.5*crossWind);
    float fine = sin(102.3*plane.y - 16.1*plane.x + 1.87*t + 1.9*ripple);
    float swell = .48*broad + .32*crossWind + .15*ripple + .05*fine;
    float amplitude = distanceFade * (.14 + .86*depth) * strength * wet;
    vec2 bend = vec2(.00155*(.6*crossWind+.4*ripple), .0056*swell) * amplitude;
    vec3 reflected = texture(photo, clamp(uv + bend, vec2(.0003), vec2(.9997))).rgb;
    float luma = dot(reflected, vec3(.2126,.7152,.0722));
    // Modulate glints already in the image, preserving its light direction.
    float glint = smoothstep(.27,.81,luma) * (.52*ripple + .48*fine);
    reflected += amplitude * (.031*glint + .006*swell);
    color = vec4(reflected, wet);
  }`;
```

> In Maverloom: this fragment shader is the core of the source's water module, which is not carried whole; it animates only the masked water of a still image (`photo` is the painting, `mask` the water mask). The painting stays in the markup as the fallback.

*Source: painted-product-showcase (MengTo/Skills)*
