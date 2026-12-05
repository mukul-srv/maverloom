---
tags: [craft, three-scene-material-cloth]
summary: "you want the working code for the three core pieces"
---
Up: [[craft/THREE-SCENE-MATERIAL-CLOTH]]

## Cloth reference code: weave bake, fold curve, light through the gaps

```js
function bakeWeave(f, seed){
  const r = mulberry(seed), NT = f.NT, px = NW/NT;
  const over = (A, B) => {           /* is the warp over the weft here? */
    A = (A + NT)%NT; B = (B + NT)%NT;
    if (f.weave === 'plain') return ((A + B) & 1) === 0 ? 1 : 0;
    if (f.weave === 'twill') return ((A + B)%3) < 2 ? 1 : 0;
    return ((2*A + B)%5) === 0 ? 0 : 1;      /* 5-harness satin, warp-faced */
  };
  const th = [];
  for (let i = 0; i < 2*NT; i++) th.push({w:0.80 + 0.17*r(), t:r(), s:r(), a:r()*0.34*f.slub});
  const slub = (T, u) => { const d = (u - T.s + 1.5)%1 - 0.5; return 1 + T.a*Math.exp(-d*d/0.0081); };
  const H = new Float32Array(NW*NW), N8 = new Uint8Array(NW*NW*4), I8 = new Uint8Array(NW*NW*4);
  const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a)/(b - a))); return u*u*(3 - 2*u); };
  for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++){
    const a = (x + 0.5)/px, b = (y + 0.5)/px, A = Math.floor(a), B = Math.floor(b);
    const fa = a - A - 0.5, fb = b - B - 0.5, TA = th[A], TB = th[NT + B];
    const ca = fa/(0.5*Math.min(0.98, TA.w*slub(TA, b/NT))), cb = fb/(0.5*Math.min(0.98, TB.w*slub(TB, a/NT)));
    const o0 = over(A, B);
    /* warp runs down b: rises over a crossing, dips under, blended across the cell border */
    const ow = o0 + (over(A, fb < 0 ? B - 1 : B + 1) - o0)*0.5*sm(0.05, 0.5, Math.abs(fb));
    const wf = 1 - o0, of = wf + ((1 - over(fa < 0 ? A - 1 : A + 1, B)) - wf)*0.5*sm(0.05, 0.5, Math.abs(fa));
    let hw = Math.sqrt(Math.max(0, 1 - ca*ca))*(0.30 + 0.70*ow);
    let hf = Math.sqrt(Math.max(0, 1 - cb*cb))*(0.30 + 0.70*of);
    if (f.twist){                       /* spun yarn: a slow diagonal twist along each thread */
      hw += f.twist*0.22*Math.sin(6.2832*(b*5 + fa*1.3))*Math.sqrt(Math.max(0, 1 - ca*ca));
      hf += f.twist*0.22*Math.sin(6.2832*(a*5 + fb*1.3))*Math.sqrt(Math.max(0, 1 - cb*cb));
    }
    const i = y*NW + x, top = hw >= hf;
    H[i] = Math.max(hw, hf);
    I8[i*4] = Math.round(Math.min(1, H[i])*255); I8[i*4 + 1] = Math.round((top ? TA.t : TB.t)*255);
    I8[i*4 + 2] = top ? 0 : 255; I8[i*4 + 3] = 255;
  }
  for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++){
    const i = y*NW + x;
    const gx = (H[y*NW + (x + 1)%NW] - H[y*NW + (x + NW - 1)%NW])*0.5*f.S;
    const gy = (H[((y + 1)%NW)*NW + x] - H[((y + NW - 1)%NW)*NW + x])*0.5*f.S;
    const l = Math.hypot(gx, gy, 1);
    N8[i*4] = Math.round((-gx/l*0.5 + 0.5)*255); N8[i*4 + 1] = Math.round((-gy/l*0.5 + 0.5)*255);
    N8[i*4 + 2] = Math.round((1/l*0.5 + 0.5)*255); N8[i*4 + 3] = 255;
  }
  const tex = d => { const t = new THREE.DataTexture(d, NW, NW, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = MAXANISO; const rep = 1/(NT*f.pitch); t.repeat.set(rep, rep); t.needsUpdate = true; return t; };
  return {normal:tex(N8), info:tex(I8)};
}
```

```js
function updateCloth(t, wind, full){
  const c = cur, k = 2*Math.PI/c.lam, ds = W/NU, dv = CL.cfg.dv, Hb = CL.cfg.Hb;
  const g = gust(t), pos = CL.pos, nrm = CL.nrm, nu1 = NU + 1, zf = CL.zf;
  const ww = wind*c.wind;
  for (let j = 0; j <= NV; j++){
    const v = j*dv, vn = Math.min(1, v/H);
    const av = c.amax*full*(0.55 + 0.45*smooth(0, 0.3, vn));
    for (let i = 0; i <= NU; i++){
      const s = i*ds;
      const th = k*s + c.wp*Math.sin(0.43*k*s + 1.7 + 0.8*vn) + 0.6*Math.sin(0.19*k*s + 4.0*vn) + 1.4*vn
        + ww*0.42*vn*Math.sin(1.1*t - 1.4*s + 2*vn);
      /* pleat depth wanders across the width; a second, shorter train rides on top */
      const env = 0.70 + 0.42*Math.sin(0.37*k*s + 2.1 + 1.7*vn);
      let a = av*env*(Math.sin(th) + 0.16*Math.sin(2*th + 0.8)) + 0.26*av*Math.sin(2.7*th + 3.0*vn + 0.6) + 0.12*av*Math.sin(5.4*th + 9.0*vn + 1.3);
      al[i] = a > 1.45 ? 1.45 : (a < -1.45 ? -1.45 : a);
    }
    let x = 0, z = 0, zm = 0; xs[0] = 0; zs[0] = 0;
    for (let i = 0; i < NU; i++){
      const am = 0.5*(al[i] + al[i + 1]);
      x += ds*Math.cos(am); z += ds*Math.sin(am); xs[i + 1] = x; zs[i + 1] = z; zm += z;
    }
    zm /= NU; const x0 = 0.5*x;
    const vv = vn*vn, v3 = vn*vn*vn;
    const swing = ww*0.05*Math.sin(0.55*t + 0.4)*Math.pow(vn, 1.5)*(0.5 + g);
    for (let i = 0; i <= NU; i++){
      const s = i*ds, f = zs[i] - zm;
      const bulge = ww*(0.045 + 0.10*g)*Math.sin(Math.PI*s/W)*Math.pow(vn, 1.4);
      const rip = ww*0.012*Math.sin(6.5*s - 2.4*t + 2.1*vn)*vv;
      const o = (j*nu1 + i)*3;
      pos[o] = xs[i] - x0;
      pos[o + 1] = TOP_Y - v + 0.42*f*v3;
      pos[o + 2] = f + bulge + rip + swing;
      zf[j*nu1 + i] = f;
    }
  }
  /* normals: dP/dj × dP/di */
  for (let j = 0; j <= NV; j++){
    const j0 = Math.max(0, j - 1), j1 = Math.min(NV, j + 1);
    for (let i = 0; i <= NU; i++){
      const i0 = Math.max(0, i - 1), i1 = Math.min(NU, i + 1);
      const a = (j*nu1 + i0)*3, b = (j*nu1 + i1)*3, c = (j0*nu1 + i)*3, d = (j1*nu1 + i)*3;
      const ux = pos[b] - pos[a], uy = pos[b+1] - pos[a+1], uz = pos[b+2] - pos[a+2];
      const vx = pos[d] - pos[c], vy = pos[d+1] - pos[c+1], vz = pos[d+2] - pos[c+2];
      let nx = vy*uz - vz*uy, ny = vz*ux - vx*uz, nz = vx*uy - vy*ux;
      const l = Math.hypot(nx, ny, nz) || 1; const o = (j*nu1 + i)*3;
      nrm[o] = nx/l; nrm[o+1] = ny/l; nrm[o+2] = nz/l;
      /* fold AO: valleys (behind the mean) hold darkness, crests stay open; hem gathers a little */
      CL.ao[j*nu1 + i] = 0.62 + 0.38*smooth(-0.075, 0.035, zf[j*nu1 + i])*(1 - 0.15*Math.min(1, vn_(j)));
    }
  }
  /* turned-under edges and the hem's return strip */
  const f = FAB[curFab], rc = f.rc;
  const S = CL.strips;
  const edge = (s, k, m, pi, oi, ni) => {         /* pi: edge vertex, oi: inward neighbour */
    const phi = m/M*0.94*Math.PI, sn = Math.sin(phi), cs = Math.cos(phi);
    let ox = pos[pi*3] - pos[oi*3], oy = pos[pi*3+1] - pos[oi*3+1], oz = pos[pi*3+2] - pos[oi*3+2];
    const ol = Math.hypot(ox, oy, oz) || 1; ox /= ol; oy /= ol; oz /= ol;
    const nx = nrm[ni*3], ny = nrm[ni*3+1], nz = nrm[ni*3+2];
    const i = (s.base + k*s.n2 + m)*3, r = rc*sn, dn = rc*(1 - cs);
    pos[i] = pos[pi*3] + ox*r - nx*dn; pos[i+1] = pos[pi*3+1] + oy*r - ny*dn; pos[i+2] = pos[pi*3+2] + oz*r - nz*dn;
    nrm[i] = nx*cs + ox*sn; nrm[i+1] = ny*cs + oy*sn; nrm[i+2] = nz*cs + oz*sn;
  };
  for (const s of S){
    if (s.kind === 'left') for (let k = 0; k <= NV; k++) for (let m = 0; m <= M; m++) edge(s, k, m, k*nu1, k*nu1 + 1, k*nu1);
    else if (s.kind === 'right') for (let k = 0; k <= NV; k++) for (let m = 0; m <= M; m++) edge(s, k, m, k*nu1 + NU, k*nu1 + NU - 1, k*nu1 + NU);
    else if (s.kind === 'bottom') for (let k = 0; k <= NU; k++) for (let m = 0; m <= M; m++) edge(s, k, m, NV*nu1 + k, (NV - 1)*nu1 + k, NV*nu1 + k);
    else if (s.kind === 'ret') for (let k = 0; k <= NU; k++) for (let m = 0; m <= CL.cfg.RR; m++){
      const src = (NV - m)*nu1 + k, i = (s.base + k*s.n2 + m)*3, off = 2*rc + 0.0002;
      pos[i] = pos[src*3] - nrm[src*3]*off; pos[i+1] = pos[src*3+1] - nrm[src*3+1]*off; pos[i+2] = pos[src*3+2] - nrm[src*3+2]*off;
      nrm[i] = -nrm[src*3]; nrm[i+1] = -nrm[src*3+1]; nrm[i+2] = -nrm[src*3+2];
    }
  }
  /* ao for the strips: copy from their edge row */
  for (const s of S){
    if (s.kind === 'plain') continue;
    for (let kk = 0; kk < s.n1; kk++) for (let m = 0; m < s.n2; m++){
      let src;
      if (s.kind === 'left') src = kk*nu1; else if (s.kind === 'right') src = kk*nu1 + NU;
      else src = NV*nu1 + kk;
      CL.ao[s.base + kk*s.n2 + m] = s.kind === 'ret' ? 0.55*CL.ao[src] : CL.ao[src];
    }
  }
  CL.geo.attributes.position.needsUpdate = true; CL.geo.attributes.normal.needsUpdate = true;
  CL.geo.attributes.aAO.needsUpdate = true;
  if (!CL.idxBuilt) buildIndex();
}
const vn_ = j => Math.min(1, j*CL.cfg.dv/H);
```

```js
.replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        {
          /* light through the cloth: a fold turned away from the window glows, the gaps
             between threads pass more than the thread cores, dye warms it */
          vec3 Lb = normalize((viewMatrix*vec4(uBackDir, 0.0)).xyz);
          float tr = max(0.0, -dot(normal, Lb));
          float gap = mix(1.0, 0.42, smoothstep(0.25, 0.9, wv.r)*uWeaveOn);
          float thin = 0.72 + 0.56*fbm(vCl*vec2(3.1, 2.4) + 5.0);
          vec3 tc = dye*vec3(1.7, 1.2, 0.85);
          totalEmissiveRadiance += uTrans*uBack*uBackCol*tc*pow(tr, 1.15)*gap*thin*(1.0 - 0.6*st.x*thread);
        }
      `);
```

> In Maverloom: excerpts from the source's demo page, not the whole module: the weave bake, the whole per-frame cloth update, and one link of the `fragmentShader.replace` chain inside `onBeforeCompile` (the light through the gaps).

*Source: 3d-cloth-material (MengTo/Skills)*
