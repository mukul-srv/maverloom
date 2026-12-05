---
tags: [craft, three-scene-water-ocean-reference]
summary: "you want the working wave table, derivative sum and fragment shader"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Ocean reference code: spectrum, Gerstner sum and surface shader

```js
// [wavelength m, amplitude m, heading offset deg, steepness Q]
// Wavelengths step by ~0.63, amplitude ≈ L/100 → L/155, headings alternate around the wind.
// Sum of Q is 0.77: keep it under 1 or the crests fold through themselves.
export const WAVE_SPECTRUM = [
  [78, 0.8, 0, 0.17],
  [47, 0.52, 23, 0.15],
  [31, 0.3, -17, 0.13],
  [19, 0.18, 38, 0.11],
  [12.3, 0.105, -31, 0.08],
  [7.7, 0.06, 12, 0.06],
  [4.9, 0.034, -49, 0.04],
  [3.1, 0.02, 64, 0.03],
];
```

```js
const gerstnerGLSL = (count) => /* glsl */ `
#define NW ${count}
uniform vec4 uWaveDir[NW];   // dx, dz, k, A
uniform vec4 uWaveQ[NW];     // QA, L
uniform float uWavePhase[NW];
uniform float uAmp, uSteep, uFootprint;

// A wave shorter than ~2-5x the sampling footprint cannot be represented; fade it out.
vec3 gerstner(vec2 p, float footprint, out vec3 dPdx, out vec3 dPdz, out float crest){
  footprint *= uFootprint;
  vec3 d = vec3(0.0);
  dPdx = vec3(1.0, 0.0, 0.0);
  dPdz = vec3(0.0, 0.0, 1.0);
  crest = 0.0;
  for (int i = 0; i < NW; i++){
    vec4 w = uWaveDir[i];
    float L = uWaveQ[i].y;
    float fade = 1.0 - smoothstep(L * 0.18, L * 0.5, footprint);
    if (fade <= 0.0) continue;
    float A = w.w * fade * uAmp;
    float QA = uWaveQ[i].x * fade * uSteep;
    float th = w.z * dot(w.xy, p) + uWavePhase[i];
    float s = sin(th), c = cos(th);
    d.y += A * s;
    d.x += QA * w.x * c;
    d.z += QA * w.y * c;
    float kA = w.z * A, kQA = w.z * QA;
    dPdx.x -= kQA * w.x * w.x * s;
    dPdx.y += kA * w.x * c;
    dPdx.z -= kQA * w.x * w.y * s;
    dPdz.x -= kQA * w.x * w.y * s;
    dPdz.y += kA * w.y * c;
    dPdz.z -= kQA * w.y * w.y * s;
    crest += kQA * s;
  }
  return d;
}
`;
```

```js
const fragmentShader = GERSTNER + declareSun + hazeGLSL + HULL + /* glsl */ `
  uniform sampler2D uDetail, uRefl, uWake;
  uniform samplerCube uSkyCube;
  uniform vec2 uDetOffA, uDetOffB, uFoamOff, uFoamOff2, uWakeCenter;
  uniform float uWakeSpan, uTime, uFogK, uPixelNormals;
  uniform mat4 uReflMat;
  uniform vec3 uSunColor, uAmbient, uDeep, uSSS, uFoamCol;
  varying vec3 vWorld;
  varying vec2 vBase;
  varying float vHeight;
  varying vec3 vVertexNormal;
  void main(){
    vec3 P = vWorld;
    vec3 toCam = cameraPosition - P;
    float dist = length(toCam);
    vec3 V = toCam / dist;
    // per-pixel footprint in world metres
    vec2 fw2 = fwidth(vBase);
    float foot = max(fw2.x + fw2.y, 1e-3);
    vec3 dPdx, dPdz; float crest;
    vec3 disp = gerstner(vBase, foot * 2.0, dPdx, dPdz, crest);
    vec3 N = normalize(cross(dPdz, dPdx));
    if (uPixelNormals < 0.5) N = normalize(vVertexNormal);
    float J = dPdx.x * dPdz.z - dPdx.z * dPdz.x; // Jacobian: < 1 where the surface bunches into a crest

    vec4 wk = vec4(0.0);

    // detail normals: two scrolling octaves, faded with distance
    vec2 dA = texture2D(uDetail, vBase / 19.0 + uDetOffA).xy * 2.0 - 1.0;
    vec2 dB = texture2D(uDetail, vec2(vBase.y, -vBase.x) / 7.3 + uDetOffB).xy * 2.0 - 1.0;
    float calm = 1.0 - 0.6 * wk.b;
    float dStr = (0.4 * exp(-dist / 500.0) + 0.08) * calm;
    vec2 dn = (dA * 0.65 + vec2(-dB.y, dB.x) * 0.45) * dStr;
    vec3 Nd = normalize(N + vec3(dn.x, 0.0, dn.y));

    vec3 L = uSunDir;
    float NdV = max(dot(Nd, V), 0.0);
    float F = 0.02 + 0.98 * pow(clamp(1.0 - NdV, 0.0, 1.0), 5.0); // Schlick, water F0 = 0.02
    vec3 R = reflect(-V, Nd);
    R.y = abs(R.y) + 0.002;
    vec3 skyR = textureCube(uSkyCube, R).rgb;

    // planar reflection of the ship and islands, nudged by the surface normal
    vec4 rc = uReflMat * vec4(vBase.x, 0.0, vBase.y, 1.0);
    vec2 ruv = rc.xy / rc.w + Nd.xz * vec2(0.06, 0.03) * clamp(30.0 / dist, 0.2, 1.0);
    vec4 refl = texture2D(uRefl, ruv);
    vec3 reflection = mix(skyR * vec3(0.82, 0.9, 1.0), refl.rgb, refl.a * 0.9);

    // water body: deep colour + sun-lit subsurface through the wave crests
    vec2 lh = normalize(L.xz);
    float toward = pow(max(dot(-V.xz / max(length(V.xz), 1e-4), lh), 0.0), 2.0);
    float hgt = smoothstep(-0.6, 1.0, vHeight);
    float face = clamp(1.0 - N.y, 0.0, 1.0);
    float sss = (0.25 + 0.75 * toward) * hgt * (0.35 + face * 4.0);
    vec3 body = uDeep * (1.0 + uAmbient * 2.0) + uSSS * sss * (0.4 + 0.6 * max(dot(N, L), 0.0) + toward * 0.6);
    body += uSSS * 0.08 * wk.g; // aerated wake water is lighter
    vec3 col = mix(body, reflection, F);

    // sun glitter: a broad sheen plus sharp HDR sparkles for the bloom to catch
    float rl = max(dot(R, L), 0.0);
    float sheen = pow(rl, 90.0) * 1.2 + pow(rl, 12.0) * 0.06;
    float sp = pow(rl, 1400.0) * 40.0;
    vec3 spec = uSunColor * (sheen + sp) * mix(1.0, 0.4, wk.g);

    // foam mask
    float hullFoam = 0.0;
    float crestFoam = smoothstep(0.6, 0.28, J) * smoothstep(0.2, 0.75, vHeight + 0.3);
    vec4 ft = texture2D(uDetail, vBase / 9.0 + uFoamOff);
    vec4 ft2 = texture2D(uDetail, vBase / 3.3 + uFoamOff2);
    float pattern = ft.b * 0.72 + ft2.b * 0.28;
    float wash = wk.g;
    float mask = clamp(max(max(crestFoam * 0.7, hullFoam), max(wk.r * 0.7, wash * 0.92)), 0.0, 1.0);
    // threshold the lattice by the mask: foam breaks into lace instead of fading to grey
    float foam = smoothstep(1.0 - mask, 1.0 - mask + 0.2, pattern * 0.88 + mask * 0.22);
    foam *= smoothstep(1600.0, 250.0, dist);
    // milky aerated water under and around the foam
    float aer = clamp(wash * 0.9 + hullFoam * 0.55 + wk.r * 0.35 + crestFoam * 0.2, 0.0, 1.0) * smoothstep(0.0, 0.7, ft.a + 0.25);
    vec3 milky = uSSS * 0.9 + uAmbient * 0.28 + skyR * 0.06;
    col = mix(col, milky, aer * 0.42);
    float NL = max(dot(N, L), 0.0);
    vec3 foamLit = uFoamCol * (uAmbient * 1.25 + uSunColor * (0.2 + 0.8 * NL) * 0.5) * (0.78 + 0.22 * pattern);
    col = mix(col, foamLit, foam);
    col += spec * (1.0 - foam);

    // aerial perspective into the same haze the sky draws at the horizon
    float fog = 1.0 - exp(-dist * uFogK);
    fog = pow(clamp(fog, 0.0, 1.0), 1.6);
    vec3 hz = oceanHaze(normalize(vec3(-V.x, 0.0, -V.z)));
    col = mix(col, hz, fog);
    gl_FragColor = vec4(col, 1.0);
  }`;
```

> In Maverloom: excerpts only; the hull-foam block and the wake-sampling block are left out of the fragment shader here (their constants are in the sections above).

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
