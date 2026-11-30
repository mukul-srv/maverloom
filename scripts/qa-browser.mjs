// Real-browser QA and screenshots for static pages or a running app.
// usage: node scripts/qa-browser.mjs --dir <folder-or-file.html> [--out dir]      static html; a folder = every *.html, recursive (index.html is named after its folder)
//        node scripts/qa-browser.mjs --url http://localhost:3000[,/about] [--out dir]
// Each page is loaded five ways: desktop 1440, mobile 390, reduced motion, 320 px reflow (WCAG 1.4.10), and JavaScript disabled.
// Checks: horizontal overflow, broken images, one h1, accessible names, fonts loaded, console errors, visible focus on Tab, mobile clipping,
//   nested scroll, text under 12 px, controls under 40 px, text still hidden under reduced motion or without JS (pipeline/MOTION-DIRECTION.md rules 1, 2),
//   axe-core WCAG A/AA if installed, and for pages with a depth stage (.world > .stage > .plane) that plane motion increases from far to near.
// NOT automated (do by hand): screen reader pass, real-device frame rate and touch, browser zoom 200%.
// Opt-outs: data-scroll-ok (an intended nested scroller), data-qa-offscreen-ok (an authored horizontal strip), data-qa-hidden-ok (text hidden on purpose).
// Needs Playwright: see scripts/lib/browser.mjs. Default --out is ./qa-screenshots. Exit code 1 when any page has issues.
import { readdirSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, axePath as findAxe } from './lib/browser.mjs';

const argv = process.argv.slice(2);
const flag = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv[i + 1]; };
if (!flag('url') && !flag('dir')) { console.error('usage: node qa-browser.mjs --dir <folder-or-file.html> | --url <http://...> [--out dir]'); process.exit(2); }
const out = resolve(flag('out') ?? 'qa-screenshots');
mkdirSync(out, { recursive: true });
const axePath = findAxe();

// --- objective checks (pipeline/CREATIVE-ENGINE.md G depth checklist, pipeline/MOBILE-RECOMPOSITION.md) ---
const MOBILE_CHECKS = () => {
  const W = innerWidth, out = { clipped: [], nested: [], small: [], tap: [] };
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
  const visible = e => { const c = getComputedStyle(e); return c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0.05; };
  const inScroller = e => { for (let p = e.parentElement; p; p = p.parentElement) { const c = getComputedStyle(p); if (/(auto|scroll)/.test(c.overflowX) && p.scrollWidth > p.clientWidth + 1) return true; } return false; };
  for (const e of document.querySelectorAll('body *')) {
    if (!visible(e) || e.closest('[aria-hidden="true"],svg,[data-om~="marquee"],[data-qa-offscreen-ok]')) continue;  // marquees and authored horizontal strips travel off-screen on purpose
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const ctl = e.matches('button,input,select,textarea,a.btn,.chip,[role=button]');
    if ((own || ctl) && (r.left < -1 || r.right > W + 1) && !inScroller(e)) out.clipped.push(sel(e));
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (own && fs < 12) out.small.push(sel(e) + ' ' + fs + 'px');
    if (ctl && r.height < 40 && r.left >= -1 && r.right <= W + 1) out.tap.push(sel(e) + ' ' + Math.round(r.height) + 'px');
    const c = getComputedStyle(e);
    if (/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2 && e.clientHeight > 120 && !e.hasAttribute('data-scroll-ok') && e !== document.body && e !== document.documentElement) out.nested.push(sel(e));
  }
  for (const k in out) out[k] = [...new Set(out[k])].slice(0, 4);
  return out;
};
// Motion hard rules 1 and 2 (pipeline/MOTION-DIRECTION.md section 6): with reduced motion or with JS off, every piece of text must be visible.
// Skips content hidden on purpose: display:none, [hidden], aria-hidden, closed dialogs/details, tooltips, inert, visually-hidden helpers, [data-qa-hidden-ok].
const HIDDEN_TEXT = () => {
  const bad = [];
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('[aria-hidden="true"],[hidden],[inert],dialog:not([open]),details:not([open]) > :not(summary),[role=tooltip],[data-qa-hidden-ok],svg,script,style,noscript,template')) continue;
    if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    let op = 1, none = false;
    for (let q = e; q && q !== document.documentElement; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none') none = true; op *= +c.opacity; if (/inset\((100|50)%|rect\(0/.test(c.clipPath + ' ' + c.clip)) none = true; }
    if (none) continue;
    if (op < 0.05 || getComputedStyle(e).visibility === 'hidden') bad.push(sel(e) + ' "' + e.textContent.trim().slice(0, 24) + '"');
  }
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

const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.name === 'node_modules' || e.name.startsWith('.') ? [] : e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
const pages = [];
if (flag('url')) {
  const base = flag('url').split(',')[0];
  for (const u of flag('url').split(',')) pages.push({ url: /^https?:/.test(u) ? u : new URL(u, base).href, name: new URL(/^https?:/.test(u) ? u : new URL(u, base).href).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home', out, mockup: true });
} else if (flag('dir')) {
  const t = resolve(flag('dir'));
  for (const f of statSync(t).isDirectory() ? walk(t) : [t]) pages.push({ file: f, name: basename(f, '.html') === 'index' ? basename(dirname(f)) : basename(f, '.html'), out, mockup: true });
}
if (!pages.length) { console.error('no pages found'); process.exit(2); }
const browser = await launch();
const report = [];

for (const { file, url, name, out, mockup } of pages) {
  const row = { page: name, issues: [] };
  for (const [vp, w, h, reduced] of [['desktop', 1440, 900, false], ['mobile', 390, 844, false], ['reduced', 1440, 900, true], ['reflow', 320, 640, false], ['nojs', 1440, 900, false]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? 'reduce' : 'no-preference', deviceScaleFactor: 1, javaScriptEnabled: vp !== 'nojs' });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto(url ?? pathToFileURL(file).href);
    await pg.waitForTimeout(300);
    await pg.evaluate(() => Promise.allSettled([...document.fonts].map(f => f.load())));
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
      const mc = await pg.evaluate(MOBILE_CHECKS);
      if (mc.clipped.length) row.issues.push('mobile: clipped/off-screen content ' + JSON.stringify(mc.clipped));
      if (mc.nested.length) row.issues.push('mobile: nested vertical scroll ' + JSON.stringify(mc.nested));
      if (mc.small.length) row.issues.push('mobile: text under 12px ' + JSON.stringify(mc.small));
      if (mc.tap.length) row.issues.push('mobile: controls under 40px tall ' + JSON.stringify(mc.tap));
    }
    await ctx.close();
  }
  report.push(row);
  console.log(row.issues.length ? 'ISSUES' : 'ok    ', name, row.tabStops ?? '', row.issues.join(' | '));
}
await browser.close();
writeFileSync(join(out, 'qa-report.json'), JSON.stringify({ results: report }, null, 2));
process.exit(report.some(r => r.issues.length) ? 1 : 0);
