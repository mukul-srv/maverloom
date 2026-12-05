---
tags: [craft, three-scene-material-metal]
summary: "you want the working environment builder and the roughness layers"
---
Up: [[craft/THREE-SCENE-MATERIAL-METAL]]

## Metal reference code: card environment and finish layers

```js
function buildEnvironment(){
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0.045,0.050,0.060);
  const cards = [];
  function card(w,h,position,radiance){
    const geo = new THREE.PlaneGeometry(w,h);
    const mat = new THREE.MeshBasicMaterial({
      color:new THREE.Color(...radiance), side:THREE.DoubleSide, toneMapped:false,
    });
    const mesh = new THREE.Mesh(geo,mat);
    mesh.position.set(...position); mesh.lookAt(0,0,0);
    studio.add(mesh); cards.push(mesh);
  }
  const windowFrame=new THREE.Group();
  windowFrame.position.set(-5.0,4.2,4.8);windowFrame.lookAt(0,0,0);
  for(let row=0;row<3;row++)for(let col=0;col<4;col++){
    const geo=new THREE.PlaneGeometry(1.08,1.20);   /* KIBORI: 1.24 x 1.38. Wider mullions so the bars survive a 256px cube and roughness .09 */
    const mat=new THREE.MeshBasicMaterial({color:new THREE.Color(3.8,3.55,3.05),side:THREE.DoubleSide,toneMapped:false});
    const pane=new THREE.Mesh(geo,mat);pane.position.set((col-1.5)*1.30,(row-1)*1.47,0);
    windowFrame.add(pane);cards.push(pane);
  }
  studio.add(windowFrame);
  card(3.0,5.4,[6.0,1.6,2.0],[0.52,0.68,0.90]);
  card(2.0,4.6,[2.5,2.2,-5.5],[1.50,1.22,0.88]);
  card(7.5,2.2,[0,6.0,0],[0.52,0.55,0.60]);
  card(9.0,9.0,[0,-4.0,0],[0.18,0.12,0.07]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio,0.006,0.1,40);   /* KIBORI sigma 0.025 smeared the mullions away */
  pmrem.dispose();
  for(const mesh of cards){ mesh.geometry.dispose(); mesh.material.dispose(); }
  return target.texture;
}
```

```js
function metalMat(kind, opts){
  const room = false, edge = opts.edge ? 1 : 0;
  const key = kind + edge;
  if (cache.has(key)) return cache.get(key);
  const f = FINISH[kind];
  const Cls = kind === 'brushed' ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = steelMat(0xffffff, f.rough, Cls, 0.05);
  m.userData.env = f.env;
  m.envMap = studioEnv;                               /* r163+: envMapIntensity is ignored without material.envMap */
  m.envMapIntensity = f.env;
  m.envMapRotation = envRot;
  if (kind === 'brushed'){ m.anisotropy = 0.85; m.anisotropyRotation = 0; }
  m.customProgramCacheKey = () => 'metal-' + key;
  const base = m.onBeforeCompile;
  m.onBeforeCompile = sh => {
    base(sh);
    sh.uniforms.uPatCol = patCol;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uPatCol;
        /* height-field bump from screen derivatives (KIBORI irBump) */
        vec3 mtBump(vec3 p, vec3 n, float h, float k){
          vec3 dx = dFdx(p), dy = dFdy(p), r1 = cross(dy, n), r2 = cross(n, dx);
          float det = dot(dx, r1);
          return normalize(abs(det)*n - k*sign(det)*(dFdx(h)*r1 + dFdy(h)*r2)); }`)
      .replace('roughnessFactor = stRough;', `roughnessFactor = stRough;
        float dev = stRough - roughness;                                  /* KIBORI's forge/polish/lamination spread */
        float fw = max(length(dFdx(vStP)),length(dFdy(vStP)));             /* pixel footprint in object units */
        float edgeK = ${edge.toFixed(1)}*smoothstep(0.03,0.30,1.0 - max(max(abs(vStN.x),abs(vStN.y)),abs(vStN.z)));
        /* fingerprints: broad low-frequency smears that rough up the mirror a little */
        float smear = smoothstep(0.52,0.78,fbm(vStP.xy*vec2(11.0,9.0)+vStP.z*7.0+3.0,3));
        /* micro-scratches at two angles, lost below their pixel footprint */
        vec2 s1 = vec2(vStP.x*0.83+vStP.y*0.56, vStP.z*0.9-vStP.y*0.4+vStP.x*0.2);
        vec2 s2 = vec2(vStP.x*0.30-vStP.y*0.95, vStP.z*0.8+vStP.x*0.6);
        float sc1 = smoothstep(0.80,0.93,gnoise(vec2(s1.x*640.0, s1.y*7.0)));
        float sc2 = smoothstep(0.82,0.94,gnoise(vec2(s2.x*900.0, s2.y*11.0)));
        float scr = max(sc1,sc2)*(1.0-smoothstep(0.2,0.8,fw*640.0));
        /* micro grain: 0.4 mm cells along the grinding direction, only resolved when a pixel is smaller than a cell */
        float mg = mix(0.5, gnoise(vec2((vStP.y+vStP.z*0.7)*2600.0, vStP.x*160.0)), 1.0-smoothstep(0.15,0.7,fw*2600.0));
        ${kind === 'polished' ? `
        roughnessFactor = clamp(${f.rough.toFixed(3)} + dev*0.30 + smear*0.11 + scr*0.24 + (mg-0.5)*0.05, 0.045, 0.6);` : ''}
        ${kind === 'brushed' ? `
        /* long streaks along x: high frequency across the grain, near-zero along it */
        float bw = 1.0 - smoothstep(0.2,0.8,fw*520.0);
        float st1 = mix(0.5, gnoise(vec2((vStP.y+vStP.z)*520.0, vStP.x*5.0)), bw);
        float st2 = mix(0.5, gnoise(vec2((vStP.y*0.7-vStP.z)*1500.0, vStP.x*9.0+4.0)), 1.0-smoothstep(0.2,0.8,fw*1500.0));
        roughnessFactor = clamp(${f.rough.toFixed(3)} + dev*0.30 + (st1-0.5)*0.18 + (st2-0.5)*0.10 + smear*0.07 + scr*0.16 + (mg-0.5)*0.10 - edgeK*0.08, 0.10, 0.75);` : ''}
        ${kind === 'aged' ? `
        /* patina blooms in the crevices and flat faces and is worn off the bevels by handling */
        float patBig = smoothstep(0.38,0.66,fbm(vStP.xy*vec2(4.0,3.5)+vStP.zy*2.0+1.3,3));
        float patFine = smoothstep(0.52,0.70,fbm(vStP.xy*vec2(70.0,55.0)+vStP.zy*30.0+7.1,5));
        float patDust = mix(1.0, smoothstep(0.30,0.72,gnoise(vStP.zy*vec2(900.0,700.0)+vStP.x*300.0)), 1.0-smoothstep(0.2,0.8,fw*900.0));
        float pat = patBig*patFine*patDust;
        float pit = fbm(vStP.zy*vec2(120.0,90.0)+vStP.x*60.0,3);
        pat = clamp(pat*(1.0-edgeK*0.92)*1.15 + smear*0.06*(1.0-edgeK), 0.0, 1.0);
        diffuseColor.rgb *= mix(1.0, 0.66, pat*0.6);                       /* metal darkens, colour comes from the tint below */
        diffuseColor.rgb = mix(diffuseColor.rgb, uPatCol*(0.75+pit*0.5), pat*0.85);
        roughnessFactor = clamp(${f.rough.toFixed(3)} + dev*1.3 + pat*0.42 + smear*0.08 + scr*0.22 + (mg-0.5)*0.14 - edgeK*0.26, 0.10, 0.95);
        float agedH = (pit-0.5)*0.00006*pat + (fbm(vStP.zy*vec2(380.0,300.0),2)-0.5)*0.000012;
        float agedPat = pat;` : ''}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        ${kind === 'aged' ? 'metalnessFactor = 1.0 - agedPat*0.72;' : ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${kind === 'aged' ? 'normal = mtBump(-vViewPosition, normal, agedH, 0.9);' : ''}`);
  };
  cache.set(key, m);
  return m;
}
```

> In Maverloom: excerpts from the source's demo page, not the whole module. `steelMat`, `FINISH`, `cache`, `studioEnv`, `envRot`, `patCol` and the `fbm` and `gnoise` GLSL are defined elsewhere in that page.

*Source: 3d-metal-material (MengTo/Skills)*
