---
tags: [craft, three-scene-lighting-painted]
summary: "you want the working lighting function and the difference composite"
---
Up: [[craft/THREE-SCENE-LIGHTING-PAINTED]]

## Relight reference code: studio light and fragment shader

```js
export const paintLighting = `
  vec3 studioDirection(vec2 aim) {
    return normalize(vec3(aim.x*1.15, .48+aim.y*.85, .9));
  }
  vec3 illuminate(vec3 paint, vec3 N, vec2 aim, float plane, float roughness,
                  float metal, float visibility) {
    vec3 L=studioDirection(aim), V=normalize(vec3(aim*.17,1.));
    float ndl=max(dot(N,L),0.), nv=max(dot(N,V),0.);
    vec3 R=reflect(-V,N), H=normalize(L+V);
    float rough=clamp(max(roughness,length(fwidth(N))*.50),.085,.98);
    float nh=max(dot(N,H),0.), alignment=max(dot(R,L),0.);
    float fres=pow(1.-nv,5.);
    float tight=pow(alignment,mix(102.,5.,rough*rough));
    float broad=pow(max(dot(R,normalize(vec3(.76,.32,.47))),0.),6.);
    float bounce=pow(max(dot(R,normalize(vec3(-.54,-.62,.54))),0.),5.);
    vec3 env=vec3(.006,.005,.004)+vec3(.15,.15,.145)*broad+vec3(.20,.12,.055)*bounce;
    float brass=smoothstep(.04,.29,paint.r-paint.b);
    vec3 f0=mix(vec3(.042),mix(vec3(.56,.57,.58),vec3(.89,.72,.36),brass),metal);
    float spec=(tight*2.0+pow(nh,mix(176.,12.,rough))*.88)*(1.-rough*.88);
    vec3 light=vec3(1.,.92,.79);
    // All layers use the same stage-coordinate band, so it continues across
    // the separate pauldron plates, brass pins and foil impressions.
    float band=(plane-aim.x*.61+aim.y*.19)/(.068+.11*rough);
    float sweep=exp(-band*band);
    float foil=metal*(1.-rough)*sweep;
    vec3 col=paint*mix(.59+.79*ndl,.59+.51*ndl,metal)*mix(.68,1.,visibility);
    // Tarnished recesses in the painted plates reflect less than the raised polish.
    float polish=smoothstep(.008,.26,dot(paint,vec3(.2126,.7152,.0722)));
    float exposure=mix(.13,1.,polish)*mix(.45,1.,visibility);
    col+=f0*(env+light*spec*visibility)*(.72+.35*fres)*mix(1.,exposure,metal);
    col+=mix(vec3(.80,.51,.25),vec3(1.,.94,.77),nh)*foil*(.035+.16*nh)*exposure;
    vec3 gain=max(col-paint,0.);
    return max(vec3(0.),min(paint,col)+gain/(1.+1.3*gain));
  }
`;
```

```js
const fragmentShader = `
uniform sampler2D paintTex, normalTex, depthTex, roughTex;
uniform vec4 region, imageBox;
uniform vec2 aim;
uniform vec3 stageAxis;
uniform float metalMode;
varying vec2 vUv;
${paintLighting}
vec3 encodeColor(vec3 c) {
  return mix(12.92*c,1.055*pow(max(c,vec3(.00001)),vec3(1./2.4))-.055,step(.0031308,c));
}
void main(){
  vec2 local=region.xy+vec2(vUv.x,1.-vUv.y)*region.zw;
  vec2 uv=(local-imageBox.xy)/imageBox.zw;
  if(any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) discard;
  uv.y=1.-uv.y;
  vec4 originalPaint=texture2D(paintTex,uv);
  if(originalPaint.a<.02)discard;
  float h=texture2D(depthTex,uv).r;
  // A shallow depth card. Anchor the cut edges and shift internal paint by
  // relative depth. This also keeps skin and the pouch registered on contact.
  vec2 shifted=uv+aim*(h-.45)*min(4.2,min(imageBox.z,imageBox.w)*.007)/imageBox.zw;
  float solid=min(originalPaint.a,texture2D(paintTex,shifted).a);
  uv=mix(uv,shifted,smoothstep(.78,.99,solid));
  vec4 base=texture2D(paintTex,uv);
  vec3 N=normalize(texture2D(normalTex,uv).xyz*2.-1.);
  h=texture2D(depthTex,uv).r;
  float rough=texture2D(roughTex,uv).r;
  vec3 L=studioDirection(aim);
  vec2 stepUv=L.xy/max(.35,L.z)*min(11.,min(imageBox.z,imageBox.w)*.028)/imageBox.zw;
  float blocker=0.;
  for(int i=1;i<=5;i++){
    float t=float(i);
    float other=texture2D(depthTex,uv+stepUv*t).r;
    blocker=max(blocker,(other-h-.031*t)/(.10+.035*t));
  }
  float visibility=1.-.72*clamp(blocker,0.,1.);
  float metal=metalMode>1.5 ? 1.-smoothstep(.43,.62,rough) : metalMode;
  float plane=dot(vec3(local,1.),stageAxis);
  vec3 lit=illuminate(base.rgb,N,aim,plane,rough,metal,visibility);
  vec3 original=encodeColor(originalPaint.rgb);
  vec3 change=clamp(encodeColor(lit),0.,1.)-original;
  // Source-over decomposition. Only the difference is composited on the
  // full-resolution painting, so fine brushwork and animated water stay sharp.
  vec3 needed=max(change/max(vec3(.001),1.-original),-change/max(vec3(.001),original));
  float amount=clamp(max(needed.r,max(needed.g,needed.b)),.0001,1.);
  vec3 overlay=clamp(original+change/amount,0.,1.);
  float a=amount*originalPaint.a;
  gl_FragColor=vec4(overlay*a,a);
}
`;
```

*Source: relight-painted-surfaces (MengTo/Skills)*
