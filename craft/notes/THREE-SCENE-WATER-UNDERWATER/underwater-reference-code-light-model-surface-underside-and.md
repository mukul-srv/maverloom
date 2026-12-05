---
tags: [craft, three-scene-water-underwater]
summary: "you want the working GLSL"
---
Up: [[craft/THREE-SCENE-WATER-UNDERWATER]]

## Underwater reference code: light model, surface underside and the march

```js
export const LIGHT_GLSL = /* glsl */ `
uniform float uSurfaceY,uShaftScale,uShaftFloor;
uniform vec2 uCompare; // A/B switches for the two failure modes; leave at 0
// Drifting swells, domain-warped so no crest runs dead straight.
float swell(vec2 p,float t){
  p+=.62*vec2(sin(p.y*.57+t*.21),sin(p.x*.49-t*.17));
  return (sin(dot(p,vec2(.86,.51))+t*.29)
         +sin(dot(p,vec2(-.42,.91))*1.23-t*.24)
         +sin(dot(p,vec2(.13,-.99))*.87+t*.19)
         +sin(dot(p,vec2(-.97,-.24))*1.41-t*.15))*.25;
}
// Position across the sun direction: every shaft stays parallel to it.
vec2 acrossSun(vec3 p){
  vec3 ex=normalize(cross(uSunDirection,vec3(0.,1.,0.))),ey=cross(ex,uSunDirection);
  return vec2(dot(p,ex),dot(p,ey))*uShaftScale;
}
// Where the swells focus sunlight a shaft forms; it fades with depth.
float shaftFocus(vec3 p,float t){
  float depth=max((uSurfaceY-p.y)/max(uSunDirection.y,.2),0.);
  float s=swell(acrossSun(p),t);
  float focus=uCompare.x>.5?pow(1.-abs(s),4.):smoothstep(uShaftFloor,1.,s);
  return focus*focus*exp(-depth*.012);
}
// A finer, faster caustic web ripples inside each shaft.
float shaftWeb(vec3 p,float t){
  return pow(1.-abs(swell(acrossSun(p)*2.6+vec2(3.1,7.7),t*1.35)),5.);
}
float shaftLight(vec3 p,float t){return shaftFocus(p,t)*(.45+.9*shaftWeb(p,t));}
// Multiply a key light by this: fish in a shaft catch it, fish between shafts dim.
float underwaterDapple(vec3 p,float t){return .62+1.5*shaftLight(p,t);}
`;
```

```js
export const WATER_GLSL = /* glsl */ `
// Fine interfering ripples for the surface underside.
vec2 surfaceRipple(vec2 p,float t){
  vec2 a=vec2(.83,.56),b=vec2(-.51,.86),c=vec2(.11,-.99);
  return a*cos(dot(p,a)*2.1+t*.9)*.50+b*cos(dot(p,b)*2.9-t*1.1)*.34+c*cos(dot(p,c)*3.8+t*1.3)*.22
        +vec2(cos(p.y*.61+t*.3),cos(p.x*.55-t*.25))*.35;
}
// The underside of the surface: a dark mirror broken by wave facets that open
// toward the sun, and a caustic network. The same slopes bend sunRay, so the
// sun seen through the surface wobbles with the ripples.
vec3 surfaceUnderside(vec3 ray,inout vec3 sunRay){
  if(ray.y<=.015)return vec3(0.);
  float distanceToSurface=(uSurfaceY-uCameraPosition.y)/ray.y;
  vec2 s=uCameraPosition.xz+ray.xz*distanceToSurface;
  vec2 slope=surfaceRipple(s*.9,uTime);
  float detail=1.-smoothstep(.35,1.6,length(fwidth(s))*.9);
  float fog=exp(-distanceToSurface*.028);
  sunRay=normalize(ray+vec3(slope.x,0.,slope.y)*.018*detail);
  float facet=dot(slope,normalize(uSunDirection.xz+vec2(.0001)));
  vec2 w=s*1.15;
  float network=pow(1.-abs(swell(w,uTime*1.6)),8.)*.75+pow(1.-abs(swell(w*1.9+vec2(4.3,1.9),uTime*2.1)),10.)*.55;
  float glow=pow(max(dot(ray,uSunDirection),0.),5.);
  float sheet=(smoothstep(.3,1.05,facet)*.6+network)*detail+pow(1.-abs(swell(s*.33,uTime*1.4)),6.)*.3;
  return vec3(.0975,.221,.26)*sheet*fog*(.18+.82*glow)*smoothstep(.015,.10,ray.y);
}
// The marched shafts, upsampled with a small tent filter that hides the jitter.
vec3 underwaterShafts(vec2 uv,vec3 ray){
  vec2 o=uShaftTexel*.5;
  vec3 shafts=(texture2D(uShafts,uv+o).rgb+texture2D(uShafts,uv-o).rgb
              +texture2D(uShafts,uv+vec2(o.x,-o.y)).rgb+texture2D(uShafts,uv-vec2(o.x,-o.y)).rgb)*.25;
  if(uCompare.y<.5)return shafts;
  // Failure mode B: the caustic web sampled a few times at full resolution
  // instead of inside the march. It reads as a pool floor painted on the water.
  float web=0.;
  for(int i=0;i<4;i++){float t=5.+float(i*i)*3.2;web+=shaftWeb(uCameraPosition+ray*t,uTime);}
  return shafts*(.45+1.1*mix(web*.25,.28,pow(max(dot(ray,uSunDirection),0.),20.)));
}
`;
```

```js
export const SHAFT_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform vec3 uSunDirection,uCameraPosition,uShaftColor;
uniform mat4 uCameraWorld,uInverseProjection;
uniform float uTime,uShaftGain;
${LIGHT_GLSL}
void main(){
  vec4 viewRay=uInverseProjection*vec4(vUv*2.-1.,1.,1.);
  vec3 ray=normalize((uCameraWorld*vec4(viewRay.xyz,0.)).xyz);
  // Stable subpixel phase breaks up banding without frame-to-frame shimmer.
  float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  const float NEAR=4.,FAR=54.;
  float total=0.,weights=0.;
  for(int i=0;i<26;i++){
    float f=(float(i)+jitter)/26.;
    float t=NEAR+(FAR-NEAR)*f*f;
    vec3 p=uCameraPosition+ray*t;
    if(p.y>uSurfaceY)break;
    // Near samples smear least, so they carry the most weight.
    float w=exp(-t*.06)*(.08+f);
    total+=(uCompare.y>.5?shaftFocus(p,uTime):shaftLight(p,uTime))*w;
    weights+=w;
  }
  total/=max(weights,.0001);
  float mu=max(dot(ray,uSunDirection),0.);
  // Looking straight up a shaft the pattern stops meaning anything: close to
  // the sun the shafts merge into its glow instead of leaving a dark hole.
  total=mix(total,.16,pow(mu,28.));
  float phase=.7+1.1*pow(mu,5.)+.9*pow(mu,40.);
  float below=mix(.45,1.,smoothstep(-.45,.35,ray.y));
  gl_FragColor=vec4(uShaftColor*total*phase*below*uShaftGain,1.);
}
`;
```

> In Maverloom: the three GLSL exports of the source's module, each whole; its JavaScript wrapper (`createUnderwaterLight`, the render target and the full-screen vertex shader) is not carried.

*Source: 3d-underwater-god-rays (MengTo/Skills)*
