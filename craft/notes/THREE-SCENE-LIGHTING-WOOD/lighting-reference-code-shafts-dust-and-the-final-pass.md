---
tags: [craft, three-scene-lighting-wood]
summary: "you want the working shaft plane, dust points and tone-map pass"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lighting reference code: shafts, dust and the final pass

```js
function shaftMaterial(gain){
  return new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0}, uGain:{value:gain}, uFade:{value:0.22}},
    vertexShader:`varying vec2 vUv; varying float vY; void main(){ vUv=uv; vY=(modelMatrix*vec4(position,1.0)).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: NOISE + `
      varying vec2 vUv; varying float vY; uniform float uTime, uGain, uFade;
      void main(){
        /* clamp before pow: a hair-negative edge coordinate makes this NaN, and NaN through additive blending is a black wedge */
        float across = clamp(abs(vUv.x-0.5)*2.0, 0.0, 1.0);
        float a = pow(max(0.0, 1.0-across), 2.2) * smoothstep(0.0,uFade,vUv.y) * smoothstep(1.0,0.42,vUv.y);   /* Kibori fades the foot over 0.30; here the beam has to reach the bench, so 0.22 */
        a *= 0.55 + 0.45*clamp(fbm(vec2(vUv.x*3.5, vUv.y*1.4 - uTime*0.02), 3), 0.0, 1.0);
        /* fade out toward the bench: where a shaft plane cuts a solid it draws a hard wedge, so the beam dies above the tallest timber */
        a *= smoothstep(0.02, 0.34, vY);
        gl_FragColor = vec4(vec3(1.0,0.82,0.56)*max(a,0.0)*uGain, 1.0);
      }`,
    transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, depthTest:true, side:THREE.DoubleSide});
}
```

```js
const dustMat = new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0}, uPx:{value:1}, uO:{value:shaftAxes.map(s=>s.o)}, uD:{value:DOWN.clone()}, uGain:{value:1}},
  vertexShader:`
    attribute vec2 aux; varying float vI; uniform float uTime, uPx, uGain; uniform vec3 uO[5]; uniform vec3 uD;
    void main(){
      vec3 p = position;
      p.y = mod(p.y + 0.1 + uTime*0.014, 2.6) - 0.1;
      p.y += sin(uTime*0.16 + aux.y)*0.06;
      p.x += cos(uTime*0.11 + aux.y*1.7)*0.10;
      vec4 mv = modelViewMatrix*vec4(p,1.0);
      float d = -mv.z;
      /* soft bokeh, not specks: near motes bigger and fainter, far ones smaller and a touch brighter */
      float sz = aux.x*(17.0/max(0.6,d));
      vI = (0.30 + 0.25*sin(uTime*0.35 + aux.y)) * smoothstep(10.0,2.0,d) * clamp(3.2/max(sz,1.0), 0.35, 1.2);
      /* dust shows only where the light gathers: distance to the nearest beam axis */
      float g = 0.0;
      for(int i=0;i<5;i++){ vec3 q=p-uO[i]; float t=dot(q,uD); vec3 perp=q-uD*t; g=max(g, exp(-dot(perp,perp)*9.0)*smoothstep(-0.2,0.6,t)*smoothstep(4.2,2.6,t)); }
      vI *= 0.05 + 0.95*g;
      vI *= smoothstep(1.6, 3.6, sz);          /* nothing smaller than a soft dot: a 2 px speck reads as a star */
      gl_PointSize = clamp(sz*uPx, 3.4*uPx, 46.0*uPx);
      gl_Position = projectionMatrix*mv;
      vI *= uGain;
    }`,
  fragmentShader:`
    varying float vI;
    void main(){
      float r = length(gl_PointCoord-0.5);
      float a = exp(-r*r*14.0)*(1.0-smoothstep(0.36,0.5,r));
      gl_FragColor = vec4(vec3(1.0,0.84,0.62)*a*vI*3.2, 1.0);   /* daylight through the window: warm, not fire-orange */
    }`,
  transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, depthTest:true});
```

```js
const finalMat = new THREE.ShaderMaterial({
  uniforms:{uTex:{value:null}, uTime:{value:0}, uRes:{value:new THREE.Vector2(1,1)}, uSharp:{value:0.10}, uGrade:{value:1}},
  vertexShader: QUAD_VS,
  fragmentShader: NOISE + `
    varying vec2 vUv; uniform sampler2D uTex; uniform float uTime, uSharp, uGrade; uniform vec2 uRes;
    vec3 aces(vec3 x){ const float a=2.51,b=0.03,c=2.43,d=0.59,e=0.14; return clamp((x*(a*x+b))/(x*(c*x+d)+e), 0.0, 1.0); }
    vec3 lin2srgb(vec3 c){ return mix(c*12.92, 1.055*pow(max(c,vec3(1e-5)),vec3(1.0/2.4))-0.055, step(0.0031308,c)); }
    void main(){
      vec2 px = 1.0/uRes, d = vUv-0.5;
      vec3 col = texture2D(uTex, vUv).rgb;
      /* small unsharp mask before tone mapping: most of what reads as "sharper" once MSAA has taken the jaggies out */
      vec3 blur = (texture2D(uTex,vUv+vec2(px.x,0.0)).rgb+texture2D(uTex,vUv-vec2(px.x,0.0)).rgb+texture2D(uTex,vUv+vec2(0.0,px.y)).rgb+texture2D(uTex,vUv-vec2(0.0,px.y)).rgb)*0.25;
      col += (col-blur)*uSharp;
      float v = 1.0 - smoothstep(0.46, 1.20, length(d*vec2(1.02,1.0))*1.24);
      col *= mix(1.0, 0.42+0.58*v, uGrade);
      col = mix(min(max(col,0.0),vec3(1.0)), aces(max(col,0.0)), uGrade);
      col = lin2srgb(col);
      float g = hash1(vUv*uRes + fract(uTime)*137.0);
      col += (g-0.5)*0.003*uGrade;                /* a 1/255 dither: breaks 8-bit banding in the dark gradients */
      gl_FragColor = vec4(col,1.0);
    }`,
  depthTest:false, depthWrite:false});
```

> In Maverloom: excerpts from the source's demo page, not the whole module. `NOISE` (the `hash1` and `fbm` GLSL), `QUAD_VS`, `shaftAxes` and `DOWN` are defined elsewhere in that page; supply your own.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
