// Real-browser QA and screenshots for static pages or a running app.
// usage: node scripts/qa-browser.mjs --dir <folder-or-file.html> [flags]      static html; a folder = every *.html, recursive (index.html is named after its folder)
//        node scripts/qa-browser.mjs --url http://localhost:3000[,/about] [flags]
// Flags:
//   --out <dir>            where screenshots and qa-report.json go (default ./qa-screenshots)
//   --waivers <file.json>  [{ "page": "<substring of the page name>", "match": "<substring of the issue text>", "reason": "<12+ characters>" }]
//                          a waived issue moves to row.waived and no longer fails the run; more than 5 waivers or a short reason fails the run
//   --shots <file.json>    [{ "name": "hero", "page": "m1/index.html", "viewport": [1440, 900], "scrollY": 0 | "selector": "#work", "wait": 800, "reducedMotion": false }]
//                          fixed frames captured the same way every run into <out>/shots/<label>/<name>.png (compare rounds with pair-shots.py --dirs)
//   --label <name>         folder name for this run's shots (default "current")
// Each page is loaded five ways: desktop 1440, mobile 390, reduced motion, 320 px reflow (WCAG 1.4.10), JavaScript disabled;
//   and a sixth, with WebGL and WebGPU refused, when the page asked for a 3D context.
// Issues (fail the run):
//   every pass     horizontal overflow, broken images, not exactly one h1, controls without an accessible name, fonts not loaded, console errors
//   desktop        Tab stops without a visible outline; axe-core WCAG A/AA if installed; depth stage (.world > .stage > .plane) motion not increasing far to near;
//                  reveal never fired (text never visible at any scroll position); empty visual (canvas, video, svg, img of 120x80 or more that renders as one flat colour);
//                  weight: total over 3000 KiB, one image over 700 KiB, JS over 900 KiB, CSS over 250 KiB, over 110 requests, CLS over 0.25, LCP over 4 s;
//                  checker gaming (page code reads navigator.webdriver or looks for HeadlessChrome)
//   mobile         clipped or off-screen content, nested vertical scroll, text under 12 px, touch targets under 44 px (inline text links exempt), reveal never fired
//   reduced, no-JS text still hidden (pipeline/MOTION-DIRECTION.md rules 1, 2)
//   reflow 320     horizontal scroll, clipped content
//   no-WebGL       uncaught errors, hidden text, or a blank area where the 3D canvas was (a still fallback must be there)
// Warnings (printed, written to row.warnings, never fail the run):
//   desktop census more than 3 font families, 12 font sizes, 5 border radii, 3 button looks; a heading level under 1.15x the next smaller one; paragraph lines over 85 characters;
//                  weight at 60% of any limit, CLS over 0.1, 4 or more images without width and height, 4 or more below-the-fold images without loading="lazy"
//   mobile         text covered by another element (image or filled box painted over more than 30% of it)
// NOT automated (do by hand): screen reader pass, real-device frame rate and touch (scripts/device-check.mjs), browser zoom 200%.
// Opt-outs: data-scroll-ok (an intended nested scroller), data-qa-offscreen-ok (an authored horizontal strip), data-qa-hidden-ok (text hidden on purpose),
//   data-qa-flat-ok (a visual that is meant to be one flat colour), data-qa-overlap-ok (text meant to sit under another element).
// Needs Playwright: see scripts/lib/browser.mjs. Exit code 1 when any page has unwaived issues or the waiver file is invalid.
import { readdirSync, mkdirSync, writeFileSync, statSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';
import { launch, axePath as findAxe } from './lib/browser.mjs';

const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv[i + 1]; };
if (!flag('url') && !flag('dir')) { console.error('usage: node qa-browser.mjs --dir <folder-or-file.html> | --url <http://...> [--out dir] [--waivers file.json] [--shots file.json] [--label name]'); process.exit(2); }
const out = resolve(flag('out') ?? 'qa-screenshots');
mkdirSync(out, { recursive: true });
const axePath = findAxe();
const KIB = 1024;
const LIMITS = { total: 3000 * KIB, image: 700 * KIB, js: 900 * KIB, css: 250 * KIB, requests: 110, cls: 0.25, lcp: 4000 };

// --- waivers ---
let waivers = [];
const waiverErrors = [];
if (flag('waivers')) {
  try { waivers = JSON.parse(readFileSync(resolve(flag('waivers')), 'utf8')); } catch (e) { waiverErrors.push('cannot read waiver file: ' + String(e.message).slice(0, 80)); }
  if (!Array.isArray(waivers)) { waiverErrors.push('waiver file must be a JSON array'); waivers = []; }
  if (waivers.length > 5) waiverErrors.push(`${waivers.length} waivers (5 at most): fix the page instead`);
  waivers.forEach((w, i) => {
    if (!w || typeof w.match !== 'string' || !w.match.trim()) waiverErrors.push(`waiver ${i + 1}: "match" is required`);
    if (!w || typeof w.reason !== 'string' || w.reason.trim().length < 12) waiverErrors.push(`waiver ${i + 1}: reason must be at least 12 characters`);
  });
  if (waiverErrors.length) waivers = [];
}

// --- flat-colour test on a PNG buffer (8-bit RGB or RGBA, as Playwright writes them) ---
function flatness(buf) {
  let o = 8, w = 0, h = 0, bd = 0, ct = 0; const idat = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o), type = buf.toString('latin1', o + 4, o + 8), d = buf.subarray(o + 8, o + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bd = d[8]; ct = d[9]; if (d[12]) return null; }
    else if (type === 'IDAT') idat.push(d); else if (type === 'IEND') break;
    o += 12 + len;
  }
  if (bd !== 8 || (ct !== 2 && ct !== 6) || !w || !h) return null;
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = inflateSync(Buffer.concat(idat)), px = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], ro = y * (stride + 1) + 1, po = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[po + x - bpp] : 0, b = y ? px[po - stride + x] : 0, c = x >= bpp && y ? px[po - stride + x - bpp] : 0;
      let v = raw[ro + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      px[po + x] = v & 255;
    }
  }
  const counts = new Map(); let n = 0;
  const sx = Math.max(1, Math.floor(w / 160)), sy = Math.max(1, Math.floor(h / 160));
  for (let y = 0; y < h; y += sy) for (let x = 0; x < w; x += sx) { const i = y * stride + x * bpp, k = (px[i] >> 4) << 8 | (px[i + 1] >> 4) << 4 | (px[i + 2] >> 4); counts.set(k, (counts.get(k) || 0) + 1); n++; }
  const share = Math.max(...counts.values()) / n;
  return { colours: counts.size, share, flat: counts.size < 6 || share > 0.995 };
}

// --- in-page checks ---
const MOBILE_CHECKS = () => {
  const W = innerWidth, out = { clipped: [], nested: [], small: [], tap: [] };
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
  const visible = e => { const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0.05; };
  const inScroller = e => { for (let p = e.parentElement; p; p = p.parentElement) { const c = getComputedStyle(p); if (/(auto|scroll)/.test(c.overflowX) && p.scrollWidth > p.clientWidth + 1) return true; } return false; };
  const clear = v => !v || v === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(v);
  const isTarget = e => {
    if (e.matches('button,[role=button],summary,select,textarea')) return true;
    if (e.matches('input')) return !/^(hidden|checkbox|radio|range|color|file)$/.test(e.type);
    if (e.matches('a[href]')) {
      const c = getComputedStyle(e);
      if (c.display === 'inline' && e.closest('p,li,dd,blockquote,figcaption,td')) return false;      // an inline text link inside running text
      return !clear(c.backgroundColor) || parseFloat(c.borderTopWidth) > 0 || /(^|[\s_-])(btn|button|cta)([\s_-]|$)/i.test(typeof e.className === 'string' ? e.className : '');
    }
    return false;
  };
  for (const e of document.querySelectorAll('body *')) {
    if (!visible(e) || e.closest('[aria-hidden="true"],svg,[data-ml~="marquee"],[data-qa-offscreen-ok]')) continue;  // marquees and authored horizontal strips travel off-screen on purpose
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const ctl = e.matches('button,input,select,textarea,a.btn,.chip,[role=button]');
    if ((own || ctl) && (r.left < -1 || r.right > W + 1) && !inScroller(e)) out.clipped.push(sel(e));
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (own && fs < 12) out.small.push(sel(e) + ' ' + fs + 'px');
    if (isTarget(e) && (r.height < 43.5 || r.width < 43.5) && r.left >= -1 && r.right <= W + 1) out.tap.push(sel(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    const c = getComputedStyle(e);
    if (/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > 120 && !e.hasAttribute('data-scroll-ok') && e !== document.body && e !== document.documentElement) out.nested.push(sel(e));
  }
  for (const k in out) out[k] = [...new Set(out[k])].slice(0, 4);
  return out;
};
// Motion hard rules 1 and 2 (pipeline/MOTION-DIRECTION.md section 6): with reduced motion or with JS off, every piece of text must be visible.
// Skips content hidden on purpose: display:none, [hidden], aria-hidden, closed dialogs/details, tooltips, inert, visually-hidden helpers, [data-qa-hidden-ok].
// mode undefined: list what is hidden now. mode 'mark': remember every text element that is visible now (and, with overlap on, note covered text).
// mode 'never': list text that was not visible at any marked step.
const HIDDEN_TEXT = (opts) => {
  const mode = opts && opts.mode, bad = [];
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
  const clear = v => !v || v === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(v);
  const pinned = e => { for (let q = e; q && q !== document.body; q = q.parentElement) if (/fixed|sticky/.test(getComputedStyle(q).position)) return true; return false; };
  window.__mlOverlap = window.__mlOverlap || [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('[aria-hidden="true"],[hidden],[inert],dialog:not([open]),details:not([open]) > :not(summary),[role=tooltip],[data-qa-hidden-ok],svg,script,style,noscript,template')) continue;
    if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    let op = 1, none = false;
    for (let q = e; q && q !== document.documentElement; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none') none = true; op *= +c.opacity; if (/inset\((100|50)%|rect\(0/.test(c.clipPath + ' ' + c.clip)) none = true; }
    if (none) continue;
    const hidden = op < 0.05 || getComputedStyle(e).visibility === 'hidden';
    if (mode === 'mark') {
      if (!hidden) e.__mlSeen = true;
      if (opts.overlap && !hidden && !e.__mlCovered && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && !e.closest('[data-qa-overlap-ok]') && !pinned(e)) {
        let hit = 0, who = null;
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
          const t = document.elementFromPoint(r.left + r.width * (0.15 + 0.35 * i), r.top + r.height * (0.15 + 0.35 * j));
          if (!t || t === e || e.contains(t) || t.contains(e) || pinned(t)) continue;
          if (t.matches('img,video,canvas,svg,svg *,picture') || !clear(getComputedStyle(t).backgroundColor) || getComputedStyle(t).backgroundImage !== 'none') { hit++; who = t; }
        }
        if (hit >= 3) { e.__mlCovered = true; window.__mlOverlap.push(sel(e) + ' "' + e.textContent.trim().slice(0, 20) + '" under ' + sel(who.closest('svg') || who) + ' (' + Math.round(hit / 9 * 100) + '%)'); }
      }
    } else if (mode === 'never') { if (!e.__mlSeen) bad.push(sel(e) + ' "' + e.textContent.trim().slice(0, 24) + '"'); }
    else if (hidden) bad.push(sel(e) + ' "' + e.textContent.trim().slice(0, 24) + '"');
  }
  if (mode === 'mark') return [];
  return [...new Set(bad)].slice(0, 4);
};
const DEPTH_CHECK = async () => {
  const planes = [...document.querySelectorAll('.stage .plane:not(.fogband)')];
  const world = document.querySelector('.world');
  if (planes.length < 3 || !world) return null;
  const go = p => scrollTo(0, world.offsetTop + p * (world.offsetHeight - innerHeight));
  const ty = () => planes.map(e => new DOMMatrix(getComputedStyle(e).transform).f);
  go(.2); await new Promise(r => setTimeout(r, 300)); const a = ty();
  go(.8); await new Promise(r => setTimeout(r, 300)); const b = ty();
  return { n: planes.length, d: planes.map((e, i) => +Math.abs(b[i] - a[i]).toFixed(1)), sig: planes.map(e => e.innerHTML.length) };
};
// One-system census: how many different type, radius and button treatments the page really uses.
const CENSUS = () => {
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
  const fams = new Set(), sizes = new Set(), radii = new Set(), buttons = new Set(), heads = {}, long = [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('svg,script,style,noscript,template,[hidden]')) continue;
    const c = getComputedStyle(e), r = e.getBoundingClientRect();
    if (c.display === 'none' || c.visibility === 'hidden' || !r.width || !r.height) continue;
    const fs = parseFloat(c.fontSize);
    if ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
      fams.add(c.fontFamily.split(',')[0].trim().replace(/["']/g, '').toLowerCase()); sizes.add(Math.round(fs * 2) / 2);
      if (/^H[1-6]$/.test(e.tagName)) (heads[e.tagName[1]] = heads[e.tagName[1]] || []).push(fs);
    }
    const rad = parseFloat(c.borderTopLeftRadius);
    if (rad > 0) radii.add(c.borderTopLeftRadius.includes('%') || rad >= Math.min(r.width, r.height) / 2 - 0.5 ? 'pill' : Math.round(rad));
    if (e.matches('button,[role=button],input[type=submit],input[type=button],a.btn,a.button,a[class*="btn"],a[class*="cta"]')) buttons.add([c.backgroundColor, c.borderTopWidth + ' ' + c.borderTopColor, c.borderTopLeftRadius, c.fontSize].join('|'));
    if (e.tagName === 'P') {
      const lh = parseFloat(c.lineHeight) || fs * 1.2, lines = Math.round(r.height / lh), len = e.textContent.trim().replace(/\s+/g, ' ').length;
      if (lines >= 2 && len / lines > 85) long.push(sel(e) + ' ' + Math.round(len / lines) + ' per line');
    }
  }
  const med = a => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
  const lv = Object.keys(heads).sort().map(k => [k, med(heads[k])]), ladder = [];
  for (let i = 0; i + 1 < lv.length; i++) if (lv[i][1] / lv[i + 1][1] < 1.15) ladder.push(`h${lv[i][0]} ${lv[i][1]}px vs h${lv[i + 1][0]} ${lv[i + 1][1]}px`);
  return { families: [...fams], sizes: sizes.size, radii: radii.size, buttons: buttons.size, ladder, long: [...new Set(long)].slice(0, 4) };
};
const LOADING = () => {
  const imgs = [...document.images].filter(i => { const r = i.getBoundingClientRect(); return r.width > 1 && r.height > 1; });
  return {
    noDims: imgs.filter(i => !(i.hasAttribute('width') && i.hasAttribute('height'))).length,
    notLazy: imgs.filter(i => i.getBoundingClientRect().top + scrollY > innerHeight * 1.5 && i.loading !== 'lazy').length,
    families: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')))].length,
    inline: [...document.querySelectorAll('script:not([src])')].map(s => s.textContent).join('\n'),
  };
};
const VISUALS = () => {
  const out = []; let i = 0;
  for (const e of document.querySelectorAll('canvas,video,svg,img')) {
    if (e.closest('[data-qa-flat-ok],[data-ml~="qa-flat-ok"],[hidden]') || (e.tagName !== 'svg' && e.closest('svg'))) continue;
    const c = getComputedStyle(e), r = e.getBoundingClientRect();
    if (c.display === 'none' || c.visibility === 'hidden' || r.width < 120 || r.height < 80) continue;
    if (e.tagName === 'VIDEO' && !(e.poster || e.readyState >= 2)) continue;
    if (e.tagName === 'IMG' && !(e.complete && e.naturalWidth)) continue;                             // broken images are reported separately
    e.setAttribute('data-ml-qa-v', String(i));
    out.push({ i: i++, sel: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '') });
    if (i >= 16) break;
  }
  return out;
};
// Runs before any page script: notes requests for a 3D context, collects layout shift and largest paint, and (blocked mode) refuses 3D contexts.
const INIT = (blocked) => {
  const GL = /^(webgl2?|experimental-webgl|webgpu)$/;
  window.__mlGL = []; window.__mlVitals = { cls: 0, lcp: 0 };
  const wrap = proto => {
    if (!proto) return; const orig = proto.getContext;
    proto.getContext = function (type, ...rest) { if (GL.test(String(type))) { window.__mlGL.push(this); if (blocked) return null; } return orig.call(this, type, ...rest); };
  };
  wrap(HTMLCanvasElement.prototype); wrap(window.OffscreenCanvas && OffscreenCanvas.prototype);
  if (blocked) { try { Object.defineProperty(Navigator.prototype, 'gpu', { get: () => undefined, configurable: true }); } catch { /* not present */ } }
  else if (navigator.gpu && navigator.gpu.requestAdapter) { const ra = navigator.gpu.requestAdapter.bind(navigator.gpu); navigator.gpu.requestAdapter = (...a) => { window.__mlGL.push(null); return ra(...a); }; }
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__mlVitals.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch { /* unsupported */ }
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__mlVitals.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch { /* unsupported */ }
};
const GL_RECTS = () => window.__mlGL.filter(c => c && c.isConnected).map(c => {
  const r = c.getBoundingClientRect(); let fixed = false;
  for (let q = c; q && q !== document.documentElement; q = q.parentElement) if (getComputedStyle(q).position === 'fixed') fixed = true;
  return { x: r.left + scrollX, y: fixed ? r.top : r.top + scrollY, w: r.width, h: r.height, fixed };
}).filter(r => r.w >= 120 && r.h >= 80);

// Scroll the page top to bottom in steps, marking text that becomes visible; returns text that never did, and covered text when asked.
async function walkPage(pg, overlap) {
  const H = await pg.evaluate(() => document.documentElement.scrollHeight), vh = pg.viewportSize().height, step = Math.round(vh * 0.6);
  for (let y = 0; y < H; y += step) { await pg.evaluate(y => scrollTo(0, y), y); await pg.waitForTimeout(160); await pg.evaluate(HIDDEN_TEXT, { mode: 'mark', overlap }); }
  await pg.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await pg.waitForTimeout(700);
  await pg.evaluate(HIDDEN_TEXT, { mode: 'mark', overlap });
  const never = await pg.evaluate(HIDDEN_TEXT, { mode: 'never' });
  const covered = overlap ? await pg.evaluate(() => [...new Set(window.__mlOverlap)].slice(0, 4)) : [];
  return { never, covered };
}
async function flatVisuals(pg) {
  const list = await pg.evaluate(VISUALS), bad = [];
  for (const v of list) {
    try {
      const loc = pg.locator(`[data-ml-qa-v="${v.i}"]`);
      await loc.scrollIntoViewIfNeeded({ timeout: 2000 }); await pg.waitForTimeout(350);
      const f = flatness(await loc.screenshot({ timeout: 5000 }));
      if (f && f.flat) bad.push(`${v.sel} (${f.colours} colours, ${(f.share * 100).toFixed(1)}% one colour)`);
    } catch { /* not screenshotable: zero-size after scroll, detached */ }
  }
  return [...new Set(bad)].slice(0, 4);
}

const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.name === 'node_modules' || e.name.startsWith('.') ? [] : e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
const pages = [];
let root = null, base = null;
if (flag('url')) {
  base = flag('url').split(',')[0];
  for (const u of flag('url').split(',')) pages.push({ url: /^https?:/.test(u) ? u : new URL(u, base).href, name: new URL(/^https?:/.test(u) ? u : new URL(u, base).href).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home', out, mockup: true });
} else if (flag('dir')) {
  const t = resolve(flag('dir'));
  root = statSync(t).isDirectory() ? t : dirname(t);
  for (const f of statSync(t).isDirectory() ? walk(t) : [t]) pages.push({ file: f, name: basename(f, '.html') === 'index' ? basename(dirname(f)) : basename(dirname(f)) + '__' + basename(f, '.html'), out, mockup: true });
}
if (!pages.length) { console.error('no pages found'); process.exit(2); }
const browser = await launch();
const report = [];
const VENDOR = /[\\/](vendor|node_modules)[\\/]/;

for (const { file, url, name, out, mockup } of pages) {
  const row = { page: name, issues: [], warnings: [], waived: [] };
  const target = url ?? pathToFileURL(file).href;
  let glRects = [];
  const passes = [['desktop', 1440, 900, false], ['mobile', 390, 844, false], ['reduced', 1440, 900, true], ['reflow', 320, 640, false], ['nojs', 1440, 900, false], ['nowebgl', 1440, 900, false]];
  for (const [vp, w, h, reduced] of passes) {
    if (vp === 'nowebgl' && !row.webgl) continue;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? 'reduce' : 'no-preference', deviceScaleFactor: 1, javaScriptEnabled: vp !== 'nojs' });
    if (vp !== 'nojs') await ctx.addInitScript(INIT, vp === 'nowebgl');
    const pg = await ctx.newPage();
    const errs = [], reqs = [];
    pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
    pg.on('pageerror', e => errs.push(String(e)));
    if (vp === 'desktop') pg.on('requestfinished', r => reqs.push(r));
    await pg.goto(target);
    await pg.waitForTimeout(300);
    if (vp !== 'nojs') await pg.evaluate(() => document.fonts.ready);
    const natural = new Set(reqs);                  // loading every declared face below is the harness's doing, so those font files are not the page's weight
    await pg.evaluate(() => Promise.allSettled([...document.fonts].map(f => f.load())));
    const forced = new Set(reqs.filter(r => !natural.has(r) && r.resourceType() === 'font'));
    if (vp === 'nojs') {
      const ht = await pg.evaluate(HIDDEN_TEXT);
      if (ht.length) row.issues.push('no-JS: text hidden without script ' + JSON.stringify(ht));
      await pg.screenshot({ path: join(out, name + '_nojs.png') });
      await ctx.close(); continue;
    }
    if (vp === 'reflow') {
      const o = { ox: await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth), mc: (await pg.evaluate(MOBILE_CHECKS)).clipped };
      if (o.ox > 1) row.issues.push(`reflow 320px: horizontal scroll ${o.ox}px`);
      if (o.mc.length) row.issues.push('reflow 320px: clipped content ' + JSON.stringify(o.mc));
      await ctx.close(); continue;
    }
    if (vp === 'nowebgl') {
      await pg.waitForTimeout(500);
      const { never } = await walkPage(pg, false);
      if (never.length) row.issues.push('no-WebGL: text hidden when 3D is unavailable ' + JSON.stringify(never));
      if (errs.length) row.issues.push('no-WebGL: errors when 3D is unavailable ' + JSON.stringify(errs.slice(0, 2).map(e => e.slice(0, 120))));
      let blank = 0;
      for (const r of glRects) {
        await pg.evaluate(y => scrollTo(0, y), r.fixed ? 0 : Math.max(0, r.y - 40)); await pg.waitForTimeout(400);
        const sy = await pg.evaluate(() => scrollY), top = r.fixed ? r.y : r.y - sy;
        const clip = { x: Math.max(0, r.x), y: Math.max(0, top), width: Math.min(r.w, w - Math.max(0, r.x)), height: Math.min(r.h, h - Math.max(0, top)) };
        if (clip.width < 60 || clip.height < 40) continue;
        const f = flatness(await pg.screenshot({ clip }));
        if (f && f.flat) blank++;
      }
      if (blank) row.issues.push(`no-WebGL: ${blank} blank area(s) where the 3D canvas was: add a still fallback`);
      await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(200);
      await pg.screenshot({ path: join(out, name + '_nowebgl.png') });
      await ctx.close(); continue;
    }
    // layout shift and largest paint are read once the page has settled and before anything scrolls: scroll-driven motion is not load instability
    const vitals = vp === 'desktop' ? (await pg.waitForTimeout(900), await pg.evaluate(() => ({ cls: +window.__mlVitals.cls.toFixed(3), lcp: window.__mlVitals.lcp ? Math.round(window.__mlVitals.lcp) : null }))) : null;
    const hasWorld = await pg.$('.world') !== null;
    const states = reduced ? [null] : hasWorld ? (vp === 'desktop' ? [0.04, 0.36, 0.7, 0.97] : [0.04, 0.55]) : [null];
    if (mockup && !hasWorld && !reduced) states.splice(0, 1, ...(vp === 'desktop' ? [0, .35, .7, 1] : [0, .5, 1]).map(x => 'doc' + x));
    for (const p of states) {
      if (typeof p === 'string') await pg.evaluate(f => scrollTo(0, f * (document.documentElement.scrollHeight - innerHeight)), +p.slice(3));
      else if (p !== null) await pg.evaluate(p => { const w = document.querySelector('.world'); scrollTo(0, w.offsetTop + p * (w.offsetHeight - innerHeight)); }, p);
      await pg.waitForTimeout(600);
      const tag = `${name}_${vp}${p === null ? (mockup ? '' : '') : typeof p === 'string' ? '_' + p : '_p' + Math.round(p * 100)}`;
      await pg.screenshot({ path: join(out, tag + '.png') });
    }
    if (!reduced && vp === 'desktop' && !hasWorld) await pg.screenshot({ path: join(out, `${name}_${vp}_full.png`), fullPage: true });
    // checks
    const m = await pg.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - innerWidth,
      brokenImgs: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length,
      h1: document.querySelectorAll('h1').length,
      noName: [...document.querySelectorAll('button,a[href],input')].filter(e => !(e.textContent.trim() || e.getAttribute('aria-label') || (e.labels && e.labels.length))).length,
      fontsOk: [...document.fonts].every(f => f.status === 'loaded'),
    }));
    if (!reduced && vp === 'desktop' && hasWorld) {
      const dp = await pg.evaluate(DEPTH_CHECK);
      if (dp) {
        const inc = dp.d.every((v, i) => i === 0 || v > dp.d[i - 1] - 0.01);
        const uniq = new Set(dp.sig).size === dp.sig.length && dp.sig.every(s => s > 1500);
        if (!inc) row.issues.push('depth: plane motion not increasing far->near ' + JSON.stringify(dp.d));
        if (!uniq) row.issues.push('depth: planes not unique/rich ' + JSON.stringify(dp.sig));
        row.depth = dp;
      }
    }
    if (!reduced && vp === 'desktop' && !axePath) row.warnings.push('axe-core not found: WCAG rules were NOT run (npm i -g axe-core)');
    if (!reduced && vp === 'desktop' && axePath) {
      try {
        const n0 = errs.length;  // axe re-fetches css over XHR, which file:// blocks; those console errors are not page errors
        await pg.addScriptTag({ path: axePath });
        const ax = await pg.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] }));
        for (const v of ax.violations) row.issues.push(`axe ${v.impact} ${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ').slice(0, 60)}`);
        row.axe = ax.violations.length; errs.length = n0;
      } catch (e) { row.issues.push('axe failed: ' + String(e).slice(0, 80)); }
    }
    if (m.overflowX > 1) row.issues.push(`${vp}: horizontal overflow ${m.overflowX}px`);
    if (m.brokenImgs) row.issues.push(`${vp}: ${m.brokenImgs} broken images`);
    if (m.h1 !== 1) row.issues.push(`${vp}: ${m.h1} h1`);
    if (m.noName) row.issues.push(`${vp}: ${m.noName} controls without accessible name`);
    if (!m.fontsOk) row.issues.push(`${vp}: fonts not loaded`);
    if (reduced) {  // walk the page so on-enter fades have fired, then nothing may still be hidden
      const H = await pg.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 700) { await pg.evaluate(y => scrollTo(0, y), y); await pg.waitForTimeout(120); }
      await pg.waitForTimeout(500);
      const ht = await pg.evaluate(HIDDEN_TEXT);
      if (ht.length) row.issues.push('reduced: text still hidden after scrolling the page ' + JSON.stringify(ht));
      await pg.evaluate(() => scrollTo(0, 0));
    } else {        // normal motion: every piece of text must become visible at some scroll position
      const { never, covered } = await walkPage(pg, vp === 'mobile');
      if (never.length) row.issues.push(`${vp}: reveal never fired ` + JSON.stringify(never));
      if (covered.length) row.warnings.push('mobile: text covered by another element ' + JSON.stringify(covered));
    }
    if (!reduced && vp === 'desktop') {
      const gl = await pg.evaluate(() => window.__mlGL ? window.__mlGL.length : 0);
      if (gl) { row.webgl = gl; glRects = await pg.evaluate(GL_RECTS); }
      const fv = await flatVisuals(pg);
      if (fv.length) row.issues.push('desktop: empty visual ' + JSON.stringify(fv));
      // one-system census
      const cs = await pg.evaluate(CENSUS);
      row.census = { families: cs.families.length, sizes: cs.sizes, radii: cs.radii, buttons: cs.buttons };
      if (cs.families.length > 3) row.warnings.push(`census: ${cs.families.length} font families in use (${cs.families.slice(0, 5).join(', ')})`);
      if (cs.sizes > 12) row.warnings.push(`census: ${cs.sizes} distinct font sizes`);
      if (cs.radii > 5) row.warnings.push(`census: ${cs.radii} distinct border radii`);
      if (cs.buttons > 3) row.warnings.push(`census: ${cs.buttons} distinct button looks`);
      if (cs.ladder.length) row.warnings.push('census: heading steps under 1.15x ' + JSON.stringify(cs.ladder));
      if (cs.long.length) row.warnings.push('census: paragraph lines over 85 characters ' + JSON.stringify(cs.long));
      // weight and loading
      const ld = await pg.evaluate(LOADING);
      const wt = { total: 0, images: 0, largestImage: 0, js: 0, css: 0, fontFiles: 0, fontFamilies: ld.families, requests: 0, imagesWithoutDimensions: ld.noDims, belowFoldNotLazy: ld.notLazy, cls: vitals.cls, lcp: vitals.lcp };
      let code = ld.inline;
      for (const r of reqs) {
        const u = r.url(); if (u.startsWith('data:') || u.startsWith('blob:') || forced.has(r)) continue;
        let size = 0, body = null; const type = r.resourceType();
        try {
          if (u.startsWith('file:')) { const p = fileURLToPath(u.split(/[?#]/)[0]); size = statSync(p).size; if (type === 'script' && !VENDOR.test(p)) body = readFileSync(p, 'utf8'); }
          else {
            const resp = await r.response(); if (!resp) continue;
            try { size = (await r.sizes()).responseBodySize; } catch { size = 0; }
            const same = new URL(u).origin === new URL(target).origin;
            if (size <= 0 || (type === 'script' && same && !VENDOR.test(u))) { const b = await resp.body(); if (size <= 0) size = b.length; if (type === 'script' && same && !VENDOR.test(u)) body = b.toString('utf8'); }
          }
        } catch { /* a request whose body is gone: counted, size unknown */ }
        wt.requests++; wt.total += size;
        if (type === 'image' || /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(u.split(/[?#]/)[0])) { wt.images += size; wt.largestImage = Math.max(wt.largestImage, size); }
        else if (type === 'script') wt.js += size; else if (type === 'stylesheet') wt.css += size; else if (type === 'font') wt.fontFiles++;
        if (body) code += '\n' + body;
      }
      const k = b => Math.round(b / KIB);
      row.weight = { ...wt, totalKiB: k(wt.total), imagesKiB: k(wt.images), largestImageKiB: k(wt.largestImage), jsKiB: k(wt.js), cssKiB: k(wt.css) };
      for (const [label, val, lim, unit] of [['total transfer', wt.total, LIMITS.total, 'KiB'], ['largest image', wt.largestImage, LIMITS.image, 'KiB'], ['JavaScript', wt.js, LIMITS.js, 'KiB'], ['CSS', wt.css, LIMITS.css, 'KiB'], ['requests', wt.requests, LIMITS.requests, ''], ['LCP', wt.lcp ?? 0, LIMITS.lcp, 'ms']]) {
        const show = unit === 'KiB' ? `${k(val)} KiB (limit ${k(lim)})` : `${val}${unit} (limit ${lim}${unit})`;
        if (val > lim) row.issues.push(`weight: ${label} ${show}`); else if (val > lim * 0.6) row.warnings.push(`weight: ${label} ${show}`);
      }
      if (wt.cls > LIMITS.cls) row.issues.push(`weight: layout shift ${wt.cls} (limit ${LIMITS.cls})`); else if (wt.cls > 0.1) row.warnings.push(`weight: layout shift ${wt.cls} (aim for under 0.1)`);
      if (wt.imagesWithoutDimensions >= 4) row.warnings.push(`weight: ${wt.imagesWithoutDimensions} images without width and height attributes`);
      if (wt.belowFoldNotLazy >= 4) row.warnings.push(`weight: ${wt.belowFoldNotLazy} below-the-fold images without loading="lazy"`);
      if (wt.fontFiles > 6) row.warnings.push(`weight: ${wt.fontFiles} font files`);
      if (/navigator\s*(\.\s*webdriver|\[\s*['"]webdriver['"]\s*\])|HeadlessChrome/.test(code)) row.issues.push('checker gaming: page code reads navigator.webdriver or looks for HeadlessChrome');
      await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(150);
    }
    if (errs.length) row.issues.push(`${vp}: console errors ${JSON.stringify(errs.slice(0, 3))}`);
    if (vp === 'desktop') {  // keyboard: tab through, every stop must show a visible focus indicator
      let bad = 0, stops = 0;
      for (let i = 0; i < 14; i++) {
        await pg.keyboard.press('Tab');
        const r = await pg.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; const c = getComputedStyle(e); return { tag: e.tagName, ow: parseFloat(c.outlineWidth), os: c.outlineStyle, vis: e.matches(':focus-visible') }; });
        if (r) { stops++; if (!(r.os !== 'none' && r.ow >= 2)) bad++; }
      }
      row.tabStops = stops;
      if (bad) row.issues.push(`desktop: ${bad} tab stops without a visible outline`);
    }
    if (!reduced && vp === 'mobile') {
      await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(150);
      const mc = await pg.evaluate(MOBILE_CHECKS);
      if (mc.clipped.length) row.issues.push('mobile: clipped/off-screen content ' + JSON.stringify(mc.clipped));
      if (mc.nested.length) row.issues.push('mobile: nested vertical scroll ' + JSON.stringify(mc.nested));
      if (mc.small.length) row.issues.push('mobile: text under 12px ' + JSON.stringify(mc.small));
      if (mc.tap.length) row.issues.push('mobile: touch targets under 44px ' + JSON.stringify(mc.tap));
    }
    await ctx.close();
  }
  // waivers
  if (waivers.length) {
    const keep = [];
    for (const issue of row.issues) {
      const wv = waivers.find(x => (!x.page || name.includes(x.page)) && issue.includes(x.match));
      if (wv) row.waived.push({ issue, reason: wv.reason }); else keep.push(issue);
    }
    row.issues = keep;
  }
  report.push(row);
  console.log(row.issues.length ? 'ISSUES' : 'ok    ', name, row.tabStops ?? '', row.issues.join(' | '));
  if (row.warnings.length) console.log('  warn ', row.warnings.join(' | '));
  for (const x of row.waived) console.log('  waived', x.issue, ' (reason: ' + x.reason + ')');
}

// --- fixed shots ---
const shotErrors = [];
if (flag('shots')) {
  let shots = [];
  try { shots = JSON.parse(readFileSync(resolve(flag('shots')), 'utf8')); if (!Array.isArray(shots)) throw new Error('must be a JSON array'); } catch (e) { shotErrors.push('cannot read shots file: ' + String(e.message).slice(0, 80)); shots = []; }
  const dir = join(out, 'shots', (flag('label') ?? 'current').replace(/[^\w.-]+/g, '-'));
  if (shots.length) mkdirSync(dir, { recursive: true });
  for (const s of shots) {
    if (!s || !s.name || !s.page) { shotErrors.push('shot without "name" or "page"'); continue; }
    let href;
    if (/^https?:/.test(s.page)) href = s.page; else if (base) href = new URL(s.page, base).href;
    else { const f = resolve(root, s.page); if (!existsSync(f)) { shotErrors.push(`shot ${s.name}: no such page ${s.page}`); continue; } href = pathToFileURL(f).href; }
    const [w, h] = Array.isArray(s.viewport) && s.viewport.length === 2 ? s.viewport : [1440, 900];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: s.reducedMotion ? 'reduce' : 'no-preference' });
    const pg = await ctx.newPage();
    try {
      await pg.goto(href); await pg.waitForTimeout(300);
      await pg.evaluate(() => Promise.allSettled([...document.fonts].map(f => f.load())));
      if (s.selector) { const ok = await pg.evaluate(q => { const e = document.querySelector(q); if (!e) return false; e.scrollIntoView({ block: 'start', behavior: 'instant' }); return true; }, s.selector); if (!ok) shotErrors.push(`shot ${s.name}: selector ${s.selector} not found`); }
      else await pg.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), +s.scrollY || 0);
      await pg.waitForTimeout(Number.isFinite(+s.wait) ? +s.wait : 800);
      const p = join(dir, String(s.name).replace(/[^\w.-]+/g, '-') + '.png');
      await pg.screenshot({ path: p }); console.log('shot  ', p);
    } catch (e) { shotErrors.push(`shot ${s.name}: ${String(e.message).slice(0, 80)}`); }
    await ctx.close();
  }
}
await browser.close();
for (const e of waiverErrors) console.log('WAIVERS INVALID:', e);
for (const e of shotErrors) console.log('SHOTS:', e);
writeFileSync(join(out, 'qa-report.json'), JSON.stringify({ results: report, waiverErrors, shotErrors }, null, 2));
process.exit(report.some(r => r.issues.length) || waiverErrors.length ? 1 : 0);
