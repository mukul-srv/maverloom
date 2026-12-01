// The tapestry renderer for the Maverloom installer. Zero dependencies, pure computation: no terminal I/O happens here.
//
// A pixel buffer W x H of RGB, painted from a timeline and turned into terminal rows of half blocks (each cell is a "▀" whose
// foreground is the upper pixel and whose background is the lower one, so a cell holds two square pixels).
//
// Layers, bottom to top:
//   1. weave      every pixel is the crossing of a warp and a weft thread: a twill (ground), a satin (figure) or a plain weave
//                 (edges) decides which thread is on top, and that modulates brightness; per-thread tint noise and a vignette
//                 toward the selvedges finish the cloth.
//   2. pattern    selvedge stripes, a seeded border motif mirrored top and bottom, and the word MAVERLOOM in a 5x7 face woven
//                 as figure with a one-pixel under-shadow. One seeded colourway per run (ground, body, highlight, accent).
//   3. timeline   warping (threads fall in a wave), weaving (a shuttle with a fading tail crosses row by row), the maverick
//                 (the accent thread comes loose, crosses the pattern and leaves), wind (one ripple through the finished cloth).
// The maverick is the only accent-coloured thread. After it leaves, its column stays as a fine dark line.

// ---- small maths -------------------------------------------------------------------------------------------------------------
export const mulberry = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const easeIO = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeO = t => 1 - Math.pow(1 - t, 3);
const easeI = t => t * t;

// ---- colourways: dyed wool and silk, hand tuned. accent sits clearly outside each colourway ------------------------------------
export const COLOURWAYS = [
  { name: 'indigo and madder',  ground: [28, 36, 92],  body: [158, 58, 52],  high: [236, 210, 162], accent: [48, 214, 178] },
  { name: 'moss and saffron',   ground: [30, 52, 36],  body: [84, 112, 58],  high: [240, 178, 46],  accent: [236, 84, 120] },
  { name: 'charcoal and bone',  ground: [34, 34, 40],  body: [92, 92, 100],  high: [236, 228, 206], accent: [236, 66, 38] },
  { name: 'plum and brass',     ground: [58, 24, 62],  body: [118, 50, 108], high: [226, 182, 78],  accent: [64, 214, 188] },
  { name: 'teal and copper',    ground: [16, 62, 70],  body: [40, 112, 112], high: [232, 134, 74],  accent: [236, 230, 92] },
  { name: 'oxblood and oat',    ground: [70, 20, 28],  body: [126, 40, 46],  high: [230, 214, 178], accent: [72, 176, 240] },
  { name: 'woad and ochre',     ground: [20, 28, 56],  body: [52, 80, 132],  high: [224, 170, 62],  accent: [244, 98, 76] },
];

// The same colourways for 256 colours, picked by hand from the cube (r, g, b coordinates 0..5). Each role has two real palette colours
// (the weave picks one), so the cloth keeps a two tone twill instead of noise. shadow: the wordmark's under-shadow.
const cb = (r, g, b) => 16 + 36 * r + 6 * g + b;
const G = i => 232 + i;                                                           // grey ramp: 8 + 10 i
[
  { ground: [cb(0, 0, 1), cb(0, 0, 2)], border: [cb(1, 0, 0), cb(2, 0, 0)], body: [cb(3, 1, 1), cb(3, 2, 2)], high: [cb(4, 4, 3), cb(5, 4, 3)], shadow: cb(0, 0, 0), accent: cb(0, 4, 3) },
  { ground: [cb(0, 1, 0), cb(0, 2, 0)], border: [cb(1, 1, 0), cb(2, 2, 0)], body: [cb(1, 2, 1), cb(2, 3, 1)], high: [cb(5, 3, 0), cb(5, 4, 0)], shadow: cb(0, 0, 0), accent: cb(5, 1, 2) },
  { ground: [G(2), G(4)], border: [G(6), G(8)], body: [G(11), G(13)], high: [cb(4, 4, 3), cb(5, 5, 4)], shadow: cb(0, 0, 0), accent: cb(5, 1, 0) },
  { ground: [cb(1, 0, 1), cb(2, 0, 2)], border: [cb(2, 0, 2), cb(2, 1, 2)], body: [cb(3, 2, 3), cb(3, 3, 3)], high: [cb(4, 3, 1), cb(5, 3, 1)], shadow: cb(0, 0, 0), accent: cb(0, 4, 3) },
  { ground: [cb(0, 1, 1), cb(0, 2, 2)], border: [cb(0, 2, 2), cb(0, 3, 3)], body: [cb(1, 3, 3), cb(2, 3, 3)], high: [cb(4, 2, 1), cb(5, 2, 1)], shadow: cb(0, 0, 0), accent: cb(5, 5, 1) },
  { ground: [cb(1, 0, 0), cb(2, 0, 0)], border: [cb(2, 0, 0), cb(3, 0, 0)], body: [cb(3, 1, 1), cb(3, 2, 2)], high: [cb(4, 4, 3), cb(5, 4, 3)], shadow: cb(0, 0, 0), accent: cb(0, 3, 5) },
  { ground: [cb(0, 0, 1), cb(0, 0, 2)], border: [cb(1, 1, 2), cb(1, 2, 3)], body: [cb(2, 2, 3), cb(2, 3, 4)], high: [cb(4, 3, 0), cb(5, 3, 0)], shadow: cb(0, 0, 0), accent: cb(5, 1, 1) },
].forEach((c, i) => { COLOURWAYS[i].c256 = c; });
const LOOM = [10, 10, 13];                                                       // the dark behind unwoven warp

// ---- the face: 5x7, nine glyphs. L is four wide so the word fits a 56 pixel cloth between two selvedges --------------------------
const FONT = {
  M: ['X...X', 'XX.XX', 'X.X.X', 'X...X', 'X...X', 'X...X', 'X...X'],
  A: ['.XXX.', 'X...X', 'X...X', 'XXXXX', 'X...X', 'X...X', 'X...X'],
  V: ['X...X', 'X...X', 'X...X', 'X...X', 'X...X', '.X.X.', '..X..'],
  E: ['XXXXX', 'X....', 'X....', 'XXXX.', 'X....', 'X....', 'XXXXX'],
  R: ['XXXX.', 'X...X', 'X...X', 'XXXX.', 'X.X..', 'X..X.', 'X...X'],
  L: ['X...', 'X...', 'X...', 'X...', 'X...', 'X...', 'XXXX'],
  O: ['.XXX.', 'X...X', 'X...X', 'X...X', 'X...X', 'X...X', '.XXX.'],
};
const WORD = 'MAVERLOOM';

// ---- border motifs: a small generative family. Columns are indexed outward from the centre line, so every border is mirrored ------
const MOTIFS3 = {
  diamond: ['.X..', 'X.X.', '.X..'],
  lozenge: ['.X..', 'XXX.', '.X..'],
  chevron: ['X..', '.X.', 'X..'],
  cross:   ['.X...', 'XXX..', '.X...'],
  zigzag:  ['X...', '.X.X', '..X.'],
  meander: ['XXX..X', '..X..X', '..XXXX'],
};
const MOTIFS2 = {
  diamond: ['.X..', 'X.X.'],
  lozenge: ['.XX.', 'X..X'],
  chevron: ['X..', '.X.'],
  cross:   ['.X..', 'XXX.'],
  zigzag:  ['X...', '.XXX'],
  meander: ['XX.X', 'X..X'],
};

// ---- weaves: which thread is on top at (x, y) ---------------------------------------------------------------------------------
const WEAVES = { twill: (x, y) => ((x + y) & 3) < 2, plain: (x, y) => ((x + y) & 1) === 0, satin: (x, y) => (x + 2 * y) % 5 === 0 };

// ---- timelines (ms). One per kind of show -------------------------------------------------------------------------------------
export const PLANS = {
  full:  { warp: { spread: 480, fall: 260, mav: 560 }, cards: { start: 600, dur: 500 }, weave: { start: 1000, dur: 3000 }, mav: { start: 4200, dur: 1200 }, wind: { start: 5400, dur: 700 }, total: 6100 },
  short: { warp: { spread: 170, fall: 120, mav: 200 }, cards: null,                      weave: { start: 300, dur: 1000 },  mav: { start: 1350, dur: 600 },  wind: null,                             total: 1950 },
  calm:  { warp: null,                                 cards: null,                      weave: { start: 0, dur: 900, wipe: true }, mav: null,                  wind: null,                             total: 1000 },
};

// ---- colour quantisation ------------------------------------------------------------------------------------------------------
const CUBE = [0, 95, 135, 175, 215, 255];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function to256(r, g, b) {
  const ci = v => (v < 48 ? 0 : v < 115 ? 1 : Math.min(5, Math.floor((v - 35) / 40)));
  const ri = ci(r), gi = ci(g), bi = ci(b);
  const cr = CUBE[ri], cg = CUBE[gi], cb = CUBE[bi];
  const gj = clamp(Math.round(((r + g + b) / 3 - 8) / 10), 0, 23), gv = 8 + gj * 10;
  const dc = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2, dg = (r - gv) ** 2 + (g - gv) ** 2 + (b - gv) ** 2;
  return dg < dc ? 232 + gj : 16 + 36 * ri + 6 * gi + bi;
}
// 256 colours: the cube's first step above black is 95, so a deep indigo or oxblood cannot be held faithfully by quantising pixel by pixel.
// Instead every role colour (ground, body, highlight, ...) gets a three rung ladder of real palette colours (a shade darker, itself, a
// shade lighter), chosen once by CIE Lab with a preference for keeping the hue, and the weave picks a rung. The texture survives as a
// two or three tone twill rather than as noise. Memoised.
const PAL = [];
for (let i = 16; i < 256; i++) { const n = i - 16; PAL.push(i < 232 ? [CUBE[Math.floor(n / 36)], CUBE[Math.floor(n / 6) % 6], CUBE[n % 6], i] : [8 + (i - 232) * 10, 8 + (i - 232) * 10, 8 + (i - 232) * 10, i]); }
const lab = (r, g, b) => {
  const f = v => { v /= 255; return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047, Y = 0.2126 * R + 0.7152 * G + 0.0722 * B, Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const h = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * h(Y) - 16, 500 * (h(X) - h(Y)), 200 * (h(Y) - h(Z))];
};
PAL.forEach(p => { p.lab = lab(p[0], p[1], p[2]); });
const nearestLab = (r, g, b, skip = -1) => {
  const l = lab(r, g, b); let best = 1e12, bi = 0;
  for (let i = 0; i < PAL.length; i++) {
    if (PAL[i][3] === skip) continue;
    const q = PAL[i].lab, d = (l[0] - q[0]) ** 2 + 2.4 * ((l[1] - q[1]) ** 2 + (l[2] - q[2]) ** 2);
    if (d < best) { best = d; bi = i; }
  }
  return PAL[bi];
};
const LADDERS = new Map();
export function ladder(c) {
  const key = c.map(Math.round).join(',');
  let v = LADDERS.get(key);
  if (v) return v;
  const k = [0.8, 1, 1.2];
  v = k.map(f => nearestLab(clamp(c[0] * f, 0, 255), clamp(c[1] * f, 0, 255), clamp(c[2] * f, 0, 255)));
  for (let i = 1; i < 3; i++) if (v[i][3] === v[i - 1][3]) v[i] = nearestLab(clamp(c[0] * k[i] * (1 + 0.12 * (i === 2 ? 1 : -1)), 0, 255), clamp(c[1] * k[i] * (1 + 0.12), 0, 255), clamp(c[2] * k[i] * (1 + 0.12), 0, 255), v[i - 1][3]);
  LADDERS.set(key, v);
  return v;
}
const NMEMO = new Map();
export function dither256(r, g, b) {                                              // for overlays only: nearest by Lab, hue preferred
  const key = ((r >> 1) << 16) | ((g >> 1) << 8) | (b >> 1);
  let v = NMEMO.get(key);
  if (v !== undefined) return v;
  v = nearestLab(r, g, b)[3];
  if (NMEMO.size > 60000) NMEMO.clear();
  NMEMO.set(key, v);
  return v;
}

export class Cloth {
  // kind: 'full' | 'short' | 'calm'. depth: 24 or 8 (256 colours).
  constructor({ W, H, seed, kind = 'full', depth = 24 }) {
    this.W = W; this.H = H; this.kind = kind; this.depth = depth; this.seed = seed >>> 0;
    this.plan = PLANS[kind];
    const rd = mulberry(this.seed ^ 0x5eed1e55);
    this.cw = COLOURWAYS[Math.floor(rd() * COLOURWAYS.length)];
    this.no = (Math.imul(this.seed ^ (this.seed >>> 15), 0x2c1b3c6d) >>> 16).toString(16).padStart(4, '0');
    this.gain = 1;                                          // weave contrast, raised where colours are coarse
    this.buf = new Uint8ClampedArray(W * H * 3);
    this.tmp = new Uint8ClampedArray(W * H * 3);
    this.fin = new Float32Array(W * H * 3);                                      // the finished cloth
    this.up = new Uint8Array(W * H);                                              // 1 where the warp thread is on top: the cards
    this.fig = new Uint8Array(W * H);
    this.colN = Array.from({ length: W }, () => rd() * 2 - 1);
    this.rowN = Array.from({ length: H }, () => rd() * 2 - 1);
    this.irr = Array.from({ length: W }, () => rd());
    this.lay = this._layout(rd);
    this._bake(rd);
    this._schedule(rd);
    this._path(rd);
    this.Lout = 100;                                                              // px-equivalent length outside the cloth (set by the caller)
  }

  // ---- geometry ---------------------------------------------------------------------------------------------------------------
  _layout(rd) {
    const { W, H } = this;
    const tall = H >= 22;
    const gap = W >= 72 ? 2 : 1;
    const widths = [...WORD].map(ch => FONT[ch][0].length);
    const wmW = widths.reduce((a, b) => a + b, 0) + gap * (WORD.length - 1);
    const x0 = Math.floor((W - wmW) / 2), y0 = tall ? 7 : 4;
    const starts = []; let x = x0;
    for (const w of widths) { starts.push(x); x += w + gap; }
    const families = Object.keys(MOTIFS3);
    const family = families[Math.floor(rd() * families.length)];
    const tile = (tall ? MOTIFS3 : MOTIFS2)[family];
    return { tall, gap, widths, wmW, x0, y0, starts, family, tile, zone: tall ? 5 : 4, mh: tall ? 3 : 2, motifOn: rd() < 0.6 ? 'high' : 'body', ruleOn: rd() < 0.5 ? 'high' : 'body', lattice: rd() < 0.8, pad: Math.floor(rd() * 2) };
  }

  _bake(rd) {
    const { W, H, lay, cw, fin, up, fig } = this;
    const c6 = cw.c256, idx = this.depth !== 24;
    // figure map
    for (let i = 0; i < WORD.length; i++) {
      const g = FONT[WORD[i]];
      for (let gy = 0; gy < 7; gy++) for (let gx = 0; gx < g[gy].length; gx++) if (g[gy][gx] === 'X') {
        const px = lay.starts[i] + gx, py = lay.y0 + gy;
        if (px >= 2 && px < W - 2) fig[py * W + px] = 1;
      }
    }
    // the maverick: a warp thread in a gap between two letters on the left half, so the diagonal has room to cross the pattern
    const gapCols = [];
    for (let i = 0; i <= 4; i++) { const gx = lay.starts[i] + lay.widths[i]; if (W - gx >= 22) gapCols.push(gx); }
    this.mx = gapCols[Math.floor(rd() * gapCols.length)];
    const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
    const sc = (c, f) => [c[0] * f, c[1] * f, c[2] * f];
    const motifCol = lay.motifOn === 'high' ? cw.high : mix3(cw.body, cw.high, 0.35);
    const ruleCol = lay.ruleOn === 'high' ? sc(cw.high, 0.85) : sc(cw.body, 1.05);
    const pal = n => { const q = PAL[n - 16]; return [q[0], q[1], q[2]]; };
    const tileW = lay.tile[0].length;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, ry = Math.min(y, H - 1 - y);
      let col = cw.ground, wv = 'twill', kindOf = 'field', pair = c6 && c6.ground;
      if (x < 2 || x >= W - 2) { wv = 'plain'; kindOf = 'selvedge'; col = (x === 0 || x === W - 1) ? sc(cw.body, 1.0) : sc(cw.high, 0.88); pair = c6 && ((x === 0 || x === W - 1) ? c6.body : c6.high); }
      else if (ry < lay.zone) {
        kindOf = 'border';
        col = sc(cw.body, 0.5); pair = c6 && c6.border;
        if (ry === 0) { wv = 'plain'; col = ruleCol; pair = c6 && (lay.ruleOn === 'high' ? c6.high : c6.body); }
        else if (ry === lay.zone - 1) { wv = 'plain'; col = sc(ruleCol, 0.8); pair = c6 && (lay.ruleOn === 'high' ? c6.high : c6.body); }
        else {
          const my = ry - 1, c = Math.floor(Math.abs(x + 0.5 - W / 2)) + lay.pad;
          const col0 = ((c % tileW) + tileW) % tileW;
          if (lay.tile[my][col0] === 'X') { col = motifCol; wv = 'satin'; pair = c6 && (lay.motifOn === 'high' ? c6.high : c6.body); }
          else { col = sc(cw.ground, 0.92); pair = c6 && c6.ground; }
        }
      } else if (y >= lay.y0 && y < lay.y0 + 8) {
        kindOf = 'band';
        if (fig[i]) { col = cw.high; wv = 'satin'; kindOf = 'figure'; pair = c6 && c6.high; }
        else if (x > 0 && y > 0 && fig[(y - 1) * W + (x - 1)]) { col = sc(cw.ground, 0.38); kindOf = 'shadow'; pair = c6 && [c6.shadow, c6.shadow]; }
        else if (lay.lattice && (((x & 3) === 0 && (y & 3) === 0) || ((x & 3) === 2 && (y & 3) === 2))) { col = mix3(cw.ground, cw.body, 0.28); pair = c6 && [c6.ground[1], c6.ground[1]]; }
      }
      const wu = WEAVES[wv](x, y);
      if (x === this.mx && kindOf !== 'selvedge') {                              // the stray: accent where it is on top, half on top otherwise
        col = wu ? cw.accent : mix3(col, cw.accent, 0.3);
        if (c6 && wu) pair = [c6.accent, c6.accent];
      }
      up[i] = wu ? 1 : 0;
      const amp = wv === 'satin' ? (wu ? 0.12 : -0.03) : (wu ? 0.095 : -0.09);
      const tint = wu ? this.colN[x] : this.rowN[y];
      const noise = (rd() - 0.5) * 0.025;
      let f = 1 + amp + tint * 0.06 + noise;
      if (kindOf === 'figure') f *= 1 + 0.045 * Math.sin(y * 1.9 + this.colN[0] * 3);   // silk: a slow sheen across the rows
      const u = (x + 0.5) / W * 2 - 1, v = (y + 0.5) / H * 2 - 1;
      f *= 1 - 0.22 * Math.pow(Math.abs(u), 3) - 0.07 * Math.pow(Math.abs(v), 3);
      f *= 1.04 - 0.05 * (u + v) * 0.5;                                          // a faint sheen: light from the upper left
      if (idx) {                                                                  // 256 colours: two real palette colours per role, the weave picks one
        const q = pal(pair[f >= (wv === 'satin' ? 0.97 : 0.985) ? 1 : 0]);
        fin[i * 3] = q[0]; fin[i * 3 + 1] = q[1]; fin[i * 3 + 2] = q[2];
      } else { fin[i * 3] = col[0] * f * (1 + tint * 0.02); fin[i * 3 + 1] = col[1] * f; fin[i * 3 + 2] = col[2] * f * (1 - tint * 0.02); }
    }
    // unwoven warp: dim, slightly irregular threads on the loom's dark
    this.warp = [];
    for (let x = 0; x < W; x++) {
      const k = (0.30 + 0.20 * this.irr[x]) * (x & 1 ? 0.78 : 1);
      if (idx) this.warp.push(x === this.mx ? pal(c6.accent) : pal(k > 0.33 ? c6.border[0] : 236));
      else this.warp.push(x === this.mx ? [cw.accent[0] * (0.55 + 0.25 * this.irr[x]), cw.accent[1] * (0.55 + 0.25 * this.irr[x]), cw.accent[2] * (0.55 + 0.25 * this.irr[x])] : [cw.body[0] * k + LOOM[0], cw.body[1] * k + LOOM[1], cw.body[2] * k + LOOM[2]]);
    }
  }

  // ---- schedule: warping delays, row passes, beat times ---------------------------------------------------------------------------
  _schedule(rd) {
    const { W, H, plan } = this;
    this.ts = Array.from({ length: W }, (_, x) => (plan.warp ? (x / W) * plan.warp.spread + rd() * plan.warp.spread * 0.12 : -99999));
    if (plan.warp) this.ts[this.mx] = plan.warp.mav;
    this.fall = plan.warp ? plan.warp.fall : 1;
    const wv = plan.weave, wipe = !!wv.wipe;
    this.order = Array.from({ length: H }, (_, k) => H - 1 - k);                  // the cloth rises from the bottom
    this.passOf = new Array(H);
    this.order.forEach((y, k) => { this.passOf[y] = k; });
    const w = Array.from({ length: H }, (_, k) => (wipe ? 1 : 1 + 1.5 * Math.exp(-k / 3.3)));
    const sum = w.reduce((a, b) => a + b, 0);
    this.rowStart = []; this.rowDur = []; this.tc = [];
    let t = wv.start;
    this.tail = 8;
    for (let k = 0; k < H; k++) {
      const d = (w[k] / sum) * wv.dur;
      this.rowStart.push(t); this.rowDur.push(d);
      this.tc.push(wipe ? t : t + d * W / (W + this.tail + 1));
      t += d;
    }
    this.weaveEnd = wv.start + wv.dur;
  }

  // ---- the maverick's path, in pixel space (a pixel (x, y) spans [x, x+1) x [y, y+1)) -----------------------------------------------
  _path(rd) {
    const { W, H, lay, mx } = this;
    if (!this.plan.mav) { this.pts = null; return; }
    const bx = mx + 0.5, by = lay.y0 + 0.5 + Math.floor(rd() * 3);
    const slope = 0.2 + rd() * 0.12;
    let re = Math.round((by + slope * (W - bx) - 1) / 2);
    re = clamp(re, Math.ceil((by + 4 - 1) / 2), Math.floor((H - 3 - 1) / 2));
    const ey = 2 * re + 1;
    this.exitRow = re;                                                            // cell row (within the cloth) where the thread leaves
    const dx = W - bx, dy = ey - by, len = Math.hypot(dx, dy), d = [dx / len, dy / len];
    this.d = d; this.theta = Math.acos(d[1]); this.B = [bx, by];
    const rad = 3;
    const a1 = [bx, by - rad], a2 = [bx + d[0] * rad, by + d[1] * rad];
    const pts = [], push = (x, y) => pts.push([x, y]);
    for (let y = 0; y < a1[1]; y += 0.35) push(bx, y);
    for (let i = 0; i <= 12; i++) { const t = i / 12; push((1 - t) * (1 - t) * a1[0] + 2 * t * (1 - t) * bx + t * t * a2[0], (1 - t) * (1 - t) * a1[1] + 2 * t * (1 - t) * by + t * t * a2[1]); }
    const lastLen = Math.hypot(W - a2[0], ey - a2[1]);
    for (let s = 0.35; s < lastLen; s += 0.35) push(a2[0] + d[0] * s, a2[1] + d[1] * s);
    push(W, ey);
    this.pts = pts;
    this.cum = [0];
    for (let i = 1; i < pts.length; i++) this.cum.push(this.cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    this.sExit = this.cum[this.cum.length - 1];
    // the bend, as arc length along the path (the middle of the curve)
    this.sB = this.cum[Math.floor(a1[1] / 0.35) + 6];
    this.M = pts[Math.floor(a1[1] / 0.35) + 6];
    this.Ll = H - this.M[1];                                                       // length of the thread below the bend
    this.sH0 = this.sB + this.Ll;
  }

  // The maverick's state at time t: null before it starts.
  mavState(t) {
    const m = this.plan.mav;
    if (!m || !this.pts) return null;
    const tau = (t - m.start) / m.dur;
    if (tau < 0) return null;
    const T = Math.min(1, tau);
    const hing = easeIO(clamp((T - 0.04) / 0.18, 0, 1));
    const phi = hing * this.theta;
    const total = this.sExit + this.Lout;
    const run = easeIO(clamp((T - 0.2) / 0.72, 0, 1));
    const D = this.sH0 + run * (total - this.sH0);                                // head distance along the whole route
    const sTail = easeIO(clamp((T - 0.36) / 0.52, 0, 1)) * this.sExit;
    const glow = T < 0.9 ? 1 : 1 - (T - 0.9) / 0.1;
    return { T, phi, D, sTail, glow, wobble: T < 0.08 ? T / 0.08 : 0, out: Math.max(0, D - this.sExit), done: tau >= 1 };
  }

  // ---- painting -----------------------------------------------------------------------------------------------------------------
  // Fill this.buf for time t (ms). o.stop: the weave has failed, no shuttle. Returns info for the caller.
  render(t, o = {}) {
    const { W, H, buf, fin, plan } = this;
    const wnd = plan.wind, windOn = wnd && t >= wnd.start && t < wnd.start + wnd.dur;
    const out = windOn ? this.tmp : buf;
    const ms = this.mavState(t);
    let beat = false;
    if (!o.stop) for (let k = 0; k < H; k++) if (t >= this.tc[k] && t < this.tc[k] + 34 && !plan.weave.wipe) { beat = true; break; }
    const bf = beat ? 1.03 : 1;
    const cw = this.cw, mx = this.mx;
    // per-column warp state
    const colF = this._cf || (this._cf = new Float32Array(W)), colY = this._cy || (this._cy = new Float32Array(W));
    for (let x = 0; x < W; x++) {
      const tau = t - this.ts[x];
      if (tau < 0) { colY[x] = -1; colF[x] = 0; continue; }
      const q = Math.min(1, tau / this.fall);
      colY[x] = easeIO(q) * H;
      const a = tau - this.fall;
      colF[x] = a < 0 ? 1 : 1 + 0.5 * Math.exp(-a / 110) * Math.cos(a / 35);
    }
    for (let y = 0; y < H; y++) {
      const k = this.passOf[y], rs = this.rowStart[k], rdu = this.rowDur[k];
      const wipe = plan.weave.wipe, dir = (k & 1) ? -1 : 1;
      const state = t < rs ? 0 : (wipe ? 2 : t >= rs + rdu ? 2 : 1);
      const p = state === 1 ? (t - rs) / rdu : 0;
      const span = W + this.tail + 1;
      const xh = dir > 0 ? -1 + p * span : W - p * span;
      const fade = wipe && t < rs + 140 ? clamp((t - rs) / 140, 0, 1) : 1;
      for (let x = 0; x < W; x++) {
        const i = y * W + x, j = i * 3;
        let r, g, b;
        const woven = state === 2 || (state === 1 && (dir > 0 ? x <= xh : x >= xh));
        // unwoven: warp thread or the loom's dark
        let ur = LOOM[0], ug = LOOM[1], ub = LOOM[2];
        if (colY[x] >= 0 && y < colY[x] + 1) {
          const w = this.warp[x], f = colF[x] * (y >= colY[x] - 1 && colY[x] < H ? 1.7 : 1);
          ur = Math.min(255, w[0] * f); ug = Math.min(255, w[1] * f); ub = Math.min(255, w[2] * f);
        }
        if (woven) {
          r = fin[j] * bf; g = fin[j + 1] * bf; b = fin[j + 2] * bf;
          if (fade < 1) { r = mix(ur, r, fade); g = mix(ug, g, fade); b = mix(ub, b, fade); }
        } else { r = ur; g = ug; b = ub; }
        // the stray's column: a fine dark line once the thread has left
        if (x === mx && ms) {
          let gone = false;
          if (y + 0.5 > this.M[1]) gone = (y + 0.5 - this.M[1]) * Math.sin(ms.phi) > 0.9;
          else gone = ms.sTail > y + 0.5;
          if (gone) { r *= 0.2; g *= 0.2; b *= 0.2; }
        }
        // the shuttle
        if (state === 1 && !o.stop) {
          const dd = dir > 0 ? xh - x : x - xh;
          if (dd >= 0 && dd < this.tail) { const s = Math.pow(1 - dd / this.tail, 1.3), sc = this.shuttle; r = mix(r, sc[0], s); g = mix(g, sc[1], s); b = mix(b, sc[2], s); }
        }
        out[j] = r; out[j + 1] = g; out[j + 2] = b;
      }
    }
    // soft glow beside the shuttle, on the rows above and below
    if (!o.stop && !plan.weave.wipe) for (let k = 0; k < H; k++) {
      const rs = this.rowStart[k], rdu = this.rowDur[k];
      if (t < rs || t >= rs + rdu) continue;
      const dir = (k & 1) ? -1 : 1, p = (t - rs) / rdu, xh = dir > 0 ? -1 + p * (W + this.tail + 1) : W - p * (W + this.tail + 1), y = this.order[k], sc = this.shuttle;
      for (const yy of [y - 1, y + 1]) if (yy >= 0 && yy < H) for (let d = 0; d < 3; d++) {
        const x = Math.round(xh - dir * d); if (x < 0 || x >= W) continue;
        const j = (yy * W + x) * 3, s = 0.24 * (1 - d / 3);
        out[j] = mix(out[j], sc[0], s); out[j + 1] = mix(out[j + 1], sc[1], s); out[j + 2] = mix(out[j + 2], sc[2], s);
      }
    }
    // the thread itself: a bright line with a soft one-pixel glow
    if (ms) this._thread(out, ms);
    // wind: one ripple left to right, a travelling brightness and a vertical displacement of up to one pixel (whole pixels, so the weave stays crisp)
    if (windOn) {
      const tau = (t - wnd.start) / wnd.dur, xw = -18 + tau * (W + 36);
      for (let x = 0; x < W; x++) {
        const d = x - xw, env = Math.exp(-(d / 17) * (d / 17)), ph = Math.sin(d * 0.21);
        const dy = Math.round(1.15 * env * ph), br = 1 + 0.14 * env * ph;
        for (let y = 0; y < H; y++) {
          const sy = clamp(y - dy, 0, H - 1), j = (y * W + x) * 3, s0 = (sy * W + x) * 3;
          buf[j] = out[s0] * br; buf[j + 1] = out[s0 + 1] * br; buf[j + 2] = out[s0 + 2] * br;
        }
      }
    }
    return { ms };
  }

  get shuttle() { const h = this.cw.high; return this._sh || (this._sh = [mix(h[0], 255, 0.8), mix(h[1], 255, 0.8), mix(h[2], 255, 0.75)]); }

  // Draw the thread between tail and head (arc length) over the pixel buffer: coverage is the maximum over the samples, so the line
  // stays one pixel thin however densely it is sampled, with a soft glow one pixel out.
  _thread(buf, ms) {
    const { W, H, pts, cum, cw } = this;
    const acc = cw.accent, core = [mix(acc[0], 255, 0.22), mix(acc[1], 255, 0.22), mix(acc[2], 255, 0.22)];
    const cov = this._cov || (this._cov = new Float32Array(W * H)), glw = this._glw || (this._glw = new Float32Array(W * H));
    cov.fill(0); glw.fill(0);
    const splat = (px, py) => {
      const x0 = Math.max(0, Math.floor(px - 2)), x1 = Math.min(W - 1, Math.floor(px + 2)), y0 = Math.max(0, Math.floor(py - 2)), y1 = Math.min(H - 1, Math.floor(py + 2));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const d = Math.hypot(x + 0.5 - px, y + 0.5 - py), i = y * W + x;
        const cv = clamp(1 - (d - 0.28) / 0.62, 0, 1), gl = 0.3 * clamp(1 - d / 2.0, 0, 1);
        if (cv > cov[i]) cov[i] = cv;
        if (gl > glw[i]) glw[i] = gl;
      }
    };
    const hing = ms.T < 0.22;
    const lo = hing ? 0 : ms.sTail, hi = hing ? this.sB : Math.min(ms.D, this.sExit);
    for (let i = 0; i < pts.length; i++) {
      if (cum[i] < lo || cum[i] > hi) continue;
      let [px, py] = pts[i];
      if (ms.wobble && py > this.M[1] - 4 && py < this.M[1] + 5) px += Math.sin(py * 3.1 + ms.T * 90) * 0.7 * ms.wobble;
      splat(px, py);
    }
    if (hing) {                                                                    // the lower part swings out about the bend
      const v = [Math.sin(ms.phi), Math.cos(ms.phi)];
      for (let u = 0; u <= this.Ll; u += 0.35) splat(this.M[0] + v[0] * u, this.M[1] + v[1] * u);
    }
    const g = ms.glow;
    for (let i = 0; i < W * H; i++) {
      const c = cov[i] * g, gl = glw[i] * g;
      if (c <= 0 && gl <= 0) continue;
      const j = i * 3;
      buf[j] += acc[0] * gl; buf[j + 1] += acc[1] * gl; buf[j + 2] += acc[2] * gl;      // (the clamped buffer saturates)
      if (c > 0) { buf[j] = mix(buf[j], core[0], c); buf[j + 1] = mix(buf[j + 1], core[1], c); buf[j + 2] = mix(buf[j + 2], core[2], c); }
    }
  }

  // ---- terminal rows -------------------------------------------------------------------------------------------------------------
  // The pixel buffer as H/2 strings of half blocks, each starting with `indent` spaces. One SGR sequence only where a colour changes.
  rows(indent) {
    const { W, H, buf, depth } = this;
    const pad = ' '.repeat(indent), res = [];
    const px = (x, y) => {
      const j = (y * W + x) * 3;
      const r = clamp(Math.round(buf[j]), 0, 255), g = clamp(Math.round(buf[j + 1]), 0, 255), b = clamp(Math.round(buf[j + 2]), 0, 255);
      if (depth === 24) return (r << 16) | (g << 8) | b;
      return dither256(r, g, b);
    };
    const fg = c => (depth === 24 ? `38;2;${c >> 16};${(c >> 8) & 255};${c & 255}` : `38;5;${c}`);
    const bg = c => (depth === 24 ? `48;2;${c >> 16};${(c >> 8) & 255};${c & 255}` : `48;5;${c}`);
    for (let r = 0; r < H / 2; r++) {
      let s = pad, cf = -1, cb = -1;
      for (let x = 0; x < W; x++) {
        const top = px(x, 2 * r), bot = px(x, 2 * r + 1);
        if (top === bot) { if (cb !== top) { s += `\x1b[${bg(top)}m`; cb = top; } s += ' '; continue; }
        const nf = cf !== top, nb = cb !== bot;
        if (nf || nb) s += `\x1b[${nf ? fg(top) : ''}${nf && nb ? ';' : ''}${nb ? bg(bot) : ''}m`;
        cf = top; cb = bot; s += '▀';
      }
      res.push(s + '\x1b[0m');
    }
    return res;
  }

  // The weave draft of one pixel row as bits (1: warp up): what the punch cards say.
  bits(y) { const a = new Array(this.W); for (let x = 0; x < this.W; x++) a[x] = this.up[y * this.W + x]; return a; }
  // The pixel row the shuttle will weave next at time t, or -1 when none is left.
  nextRow(t) { for (let k = 0; k < this.H; k++) if (t < this.rowStart[k] + this.rowDur[k] * 0.9) return this.order[k]; return -1; }
}
