---
tags: [craft, three-scene-material-paper]
summary: "you want the tear-line generator and the patched material"
---
Up: [[craft/THREE-SCENE-MATERIAL-PAPER]]

## Paper reference code: torn edge and the sheet material

```js
function tearLine(n, A, rf, seed){
  const y = new Float32Array(n);
  let s = 0, v = 0, m = 0, q = 0;
  for (let i = 0; i < n; i++){
    s += -s*0.08 + (rf() - 0.5)*0.40;
    if (rf() < 0.006) s += (rf() - 0.5)*4.0;
    v += s*0.5; v -= v*0.02;
    y[i] = v; m += v; q += v*v;
  }
  m /= n; const sd = Math.sqrt(Math.max(1e-6, q/n - m*m));
  for (let i = 0; i < n; i++){
    y[i] = A*(0.14*(y[i] - m)/sd + 1.7*(fbmJ(i/320, seed, 2) - 0.5) + 0.55*(fbmJ(i/64, seed + 3, 2) - 0.5)
              + 0.16*(fbmJ(i/9, seed + 7, 2) - 0.5)) + (rf() - 0.5)*0.45;
  }
  return y;
}
```

```js
function paperMat(layer){
  const m = new THREE.MeshPhysicalMaterial({color:0xffffff, roughness:0.93, metalness:0, side:THREE.DoubleSide,
    sheen:0.5, sheenRoughness:0.55, sheenColor:new THREE.Color(0xfff3dc), specularIntensity:0.4,
    bumpMap:dummyTex, bumpScale:1, alphaToCoverage:true});   /* coverage, not a cut: a fibre at 40% alpha lands as 1–2 of 4 MSAA samples */
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, SU, {uLayer:{value:layer}});
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vSUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSUv = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vSUv;
        uniform sampler2D tFB, tFD, tMB, tMD, uOut; uniform vec4 uWin; uniform float uWinOn, uHeight, uBack, uTr, uAge, uLayer;
        uniform vec3 uTint, uEdgeTone; uniform vec2 uHs, uAlb;
        ${NOISE}
        float winW(vec2 uv){ vec2 w = (uv - uWin.xy)/uWin.zw; return uWinOn*smoothstep(0.0, 0.06, min(min(w.x, w.y), min(1.0 - w.x, 1.0 - w.y))); }
        vec4 sampF(vec2 uv){ vec2 w = clamp((uv - uWin.xy)/uWin.zw, 0.0, 1.0);
          return mix(texture2D(tFB, uv), texture2D(tFD, w), winW(uv)); }
        vec4 sampM(vec2 uv){ vec2 w = clamp((uv - uWin.xy)/uWin.zw, 0.0, 1.0);
          return mix(texture2D(tMB, uv), texture2D(tMD, w), winW(uv)); }`)
      .replace('#include <bumpmap_pars_fragment>', `
        /* height in world units, so slope = dh/dx and the relief does not depend on how far away you stand */
        vec2 dHdxy_fwd(){
          vec2 dx = dFdx(vSUv), dy = dFdy(vSUv);
          float H0 = sampF(vSUv).x;
          return uHeight*vec2(sampF(vSUv + dx).x - H0, sampF(vSUv + dy).x - H0);
        }
        vec3 perturbNormalArb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection){
          vec3 sX = dFdx(surf_pos), sY = dFdy(surf_pos);
          vec3 R1 = cross(sY, surf_norm), R2 = cross(surf_norm, sX);
          float fDet = dot(sX, R1)*faceDirection;
          vec3 vGrad = sign(fDet)*(dHdxy.x*R1 + dHdxy.y*R2);
          return normalize(abs(fDet)*surf_norm - vGrad);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 pQ = (vSUv - 0.5)*2.0*uHs;
        vec4 pF = sampF(vSUv);
        vec4 pM = sampM(vSUv);
        float pInk = uLayer > 0.5 ? 0.0 : smoothstep(0.62, 0.85, pM.b + pF.b*0.40 + (0.5 - pF.g)*0.50 + (gnoise(pQ*210.0) - 0.5)*0.16)*smoothstep(0.03, 0.16, pM.b);
        float eD = smoothstep(0.55, 1.0, pM.a);
        float toast = (1.0 - eD)*smoothstep(0.12, 0.45, pM.a)*uAge*(0.55 + 0.9*fbm(pQ*9.0, 3));
        float fox = smoothstep(0.80, 0.90, fbm(pQ*13.0 + 3.0, 3))*uAge*0.6*(0.25 + 0.75*(1.0 - eD));
        float pd = 0.92 + (pF.g - 0.5)*uAlb.x + pF.b*uAlb.y + pM.r*0.05;
        vec3 alb = uTint*pd;
        alb = mix(alb, vec3(0.30, 0.22, 0.14)*uTint*2.2, clamp(pF.a*0.7, 0.0, 0.8));        /* bark flecks */
        alb = mix(alb, alb*vec3(0.62, 0.42, 0.24), clamp(toast, 0.0, 1.0)*0.9);           /* toasted edge */
        alb = mix(alb, alb*vec3(0.68, 0.50, 0.30), clamp(fox, 0.0, 1.0));                  /* foxing */
        alb = mix(alb, vec3(0.012, 0.010, 0.009), pInk*0.97);
        if (uLayer > 0.5) alb = uTint*uEdgeTone*(0.9 + 0.2*pF.b);
        diffuseColor.rgb = alb;
        /* Lit through, not on (washiMat, BACKLIT): sky everywhere, the sun where nothing stands in front of it.
           The middle sees the most of both; thick patches of the formation and the fibre bundles hold the light
           back, thin ones let it through. */
        vec4 pA = texture2D(uOut, vSUv, 1.4);
        vec2 hs = uHs; vec2 kk = pQ/hs; kk.y += 0.18;
        float bowl = exp(-dot(kk, kk)*0.85);
        float pEdge = smoothstep(0.0, 0.32, min(hs.x - abs(pQ.x), hs.y - abs(pQ.y)));
        vec3 sky = vec3(0.44, 0.49, 0.56)*(0.85 + 0.15*pQ.y/hs.y)*(0.30 + 0.70*pA.r);
        vec3 sunC = mix(vec3(1.0, 0.46, 0.18), vec3(1.0, 0.68, 0.40), bowl)*1.9;
        vec3 pL = (sky*(0.65 + 0.35*bowl) + sunC*pA.g*(0.25 + 0.95*bowl))*(0.55 + 0.45*pEdge);
        float ptr = 0.74 + (0.5 - pF.g)*0.85 + (0.5 - fbm(pQ*1.1 + 7.0, 3))*0.45 - pF.b*0.22 - pF.a*0.45;
        ptr = max(0.0, ptr*uTr + pM.r*0.45*uTr) * (1.0 - pInk*0.93);
        vec3 pBack = pL*ptr*mix(vec3(1.0), uTint, 0.35)*uBack*(uLayer > 0.5 ? 0.7 : 1.0);
      `)
      .replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\n        diffuseColor.a *= smoothstep(0.04, 0.55, pM.g);')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + (0.5 - pF.x)*0.28 - pInk*0.30, 0.3, 1.0);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n        totalEmissiveRadiance += pBack;');
  };
  m.customProgramCacheKey = () => 'paper' + layer;
  return m;
}
```

> In Maverloom: the source ships this as a longer reference file; these excerpts are its core, not the whole module.

*Source: 3d-paper-material (MengTo/Skills)*
