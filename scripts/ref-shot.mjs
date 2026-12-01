// Capture a reference page for study (pipeline/RESEARCH.md R3): one top-of-page shot plus frames down the scroll, tiled into a strip,
// so scroll-driven motion can be read as a sequence. Study material only: output stays in the project's research/ folder and never ships.
// Also takes a local .html file: the same strip of your own build, for the motion critique (pipeline/MOTION-DIRECTION.md section 7).
// usage: node scripts/ref-shot.mjs <url | file.html> [--out dir=.maverloom/research] [--name R-01] [--frames 8] [--mobile] [--text]
//   --text   also save the page's rendered text as <name>.txt (for pages whose content is the reference: a design system, a case study)
// Needs Playwright (scripts/lib/browser.mjs). One ordinary page load; no crawling.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from './lib/browser.mjs';

const argv = process.argv.slice(2);
const flag = (n, d = null) => { const i = argv.indexOf('--' + n); return i < 0 ? d : argv[i + 1]; };
const local = argv.find(a => /\.html?$/i.test(a) && !/^https?:\/\//.test(a) && existsSync(a));
const url = argv.find(a => /^https?:\/\//.test(a)) || (local && pathToFileURL(resolve(local)).href);
if (!url) { console.error('usage: node scripts/ref-shot.mjs <url | file.html> [--out dir] [--name R-01] [--frames 8] [--mobile]'); process.exit(2); }
const out = resolve(flag('out', join('.maverloom', 'research'))); mkdirSync(out, { recursive: true });
const name = flag('name', local ? basename(local).replace(/\.html?$/i, '') : new URL(url).hostname.replace(/\W+/g, '-'));
const frames = Math.max(2, Math.min(16, +flag('frames', 8)));
const mobile = argv.includes('--mobile');
const [w, h] = mobile ? [390, 844] : [1440, 900];
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
const pg = await ctx.newPage();
let status = 'ok';
try {
  const res = await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  if (res && res.status() >= 400) status = 'http ' + res.status();
  await pg.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await pg.waitForTimeout(2500);  // let intro sequences settle
} catch (e) { status = 'failed: ' + String(e).slice(0, 120); }
const meta = { url, name, status, viewport: [w, h], frames: [], title: '', fonts: [], libs: [] };
if (!status.startsWith('failed')) {
  meta.title = await pg.title();
  if (argv.includes('--text')) writeFileSync(join(out, name + '.txt'), (await pg.evaluate(() => document.body.innerText)).replace(/\n{3,}/g, '\n\n').slice(0, 200000));
  await pg.screenshot({ path: join(out, name + '_top.png') });
  const H = await pg.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
  const shots = [];
  for (let i = 0; i < frames; i++) {
    const y = Math.max(0, Math.round((H - h) * i / (frames - 1)));
    await pg.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y);
    await pg.mouse.wheel(0, 1);  // nudge scroll listeners and smooth-scroll libraries
    await pg.waitForTimeout(900);
    shots.push((await pg.screenshot({ type: 'jpeg', quality: 70 })).toString('base64'));
    meta.frames.push(y);
  }
  // what it is built with: fonts in use and animation libraries on the page (technique shortlist, RESEARCH.md)
  Object.assign(meta, await pg.evaluate(() => ({
    fonts: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '')))].slice(0, 12),
    libs: [['gsap', !!window.gsap], ['ScrollTrigger', !!window.ScrollTrigger], ['lenis', !!window.lenis || !!document.querySelector('.lenis')], ['three', !!window.THREE],
      ['locomotive', !!document.querySelector('[data-scroll-container]')], ['barba', !!window.barba], ['canvas', document.querySelectorAll('canvas').length > 0],
      ['webflow', !!window.Webflow], ['framer', !!document.querySelector('[data-framer-name]')]].filter(x => x[1]).map(x => x[0]),
  })));
  // tile the frames into one strip with a second page (no image library needed)
  const cols = Math.min(4, frames), tw = mobile ? 300 : 480;
  const strip = await ctx.newPage();
  await strip.setViewportSize({ width: cols * (tw + 8) + 8, height: 600 });
  const figs = shots.map((s, i) => '<figure style="margin:0;position:relative"><img src="data:image/jpeg;base64,' + s + '" style="width:' + tw + 'px;display:block">'
    + '<figcaption style="position:absolute;left:4px;top:4px;font:700 12px monospace;color:#fff;background:#000a;padding:2px 5px">' + (i + 1) + '/' + frames + '</figcaption></figure>').join('');
  await strip.setContent('<body style="margin:8px;background:#111;display:grid;grid-template-columns:repeat(' + cols + ',' + tw + 'px);gap:8px">' + figs + '</body>');
  await strip.waitForTimeout(300);
  await strip.screenshot({ path: join(out, name + '_scroll.jpg'), type: 'jpeg', quality: 78, fullPage: true });
}
await browser.close();
writeFileSync(join(out, name + '.json'), JSON.stringify(meta, null, 2));
console.log(status, name, meta.title ? '"' + meta.title.slice(0, 60) + '"' : '', 'libs:', meta.libs.join(',') || '-', 'fonts:', meta.fonts.slice(0, 5).join(',') || '-');
process.exit(status.startsWith('failed') ? 1 : 0);
