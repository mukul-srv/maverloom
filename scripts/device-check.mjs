#!/usr/bin/env node
// Real-device motion check. Serves a folder on your local network, shows a QR code, and measures how the pages actually run on the
// phone (or any device) that opens them: frame times while you scroll and tap, layout shift, sideways overflow, script errors.
// Each visit is saved as JSON and judged against a frame budget. Zero npm dependencies.
//
//   node device-check.mjs <folder> [--out <dir>] [--port 4173]      serve, print the QR code, wait for devices (Ctrl+C to stop)
//   node device-check.mjs <folder> --emulate [--cpu 4]              no phone at hand: a throttled phone-sized Chromium runs the same probe
//                                                                   (a proxy only; it does not replace a real device)
// On the phone: same Wi-Fi, scan the code, open a page, scroll it top to bottom, use what is interactive, then tap "Send report".
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { extname, join, relative, resolve, sep } from 'node:path';

const argv = process.argv.slice(2);
const opt = (f, d = null) => { const i = argv.indexOf('--' + f); return i < 0 ? d : argv[i + 1]; };
const ROOT = resolve(argv[0] && !argv[0].startsWith('--') ? argv[0] : '.');
const OUT = resolve(opt('out', join(ROOT, '..', 'device')));
const PORT = +opt('port', 4173);
const EMULATE = argv.includes('--emulate');
if (!existsSync(ROOT)) { console.error('device-check: no such folder: ' + ROOT); process.exit(2); }

// ---- budget -------------------------------------------------------------------------------------------------------------------
// A frame is "slow" when it takes more than 1.5 refresh intervals, "dropped badly" above 50 ms.
const BUDGET = { slowPct: 10, badPct: 2, cls: 0.1, tapMs: 100 };
function judge(r) {
  const f = [];
  if (r.frames < 120) f.push(`only ${r.frames} frames recorded: scroll the whole page before sending`);
  if (r.slowPct > BUDGET.slowPct) f.push(`${r.slowPct}% of frames slow (budget ${BUDGET.slowPct}%)`);
  if (r.badPct > BUDGET.badPct) f.push(`${r.badPct}% of frames over 50 ms (budget ${BUDGET.badPct}%)`);
  if (r.cls != null && r.cls > BUDGET.cls) f.push(`layout shift ${r.cls} (budget ${BUDGET.cls})`);
  if (r.overflowX > 1) f.push(`sideways overflow ${r.overflowX}px`);
  if (r.tapP95 != null && r.tapP95 > BUDGET.tapMs) f.push(`touch to next frame ${r.tapP95} ms at p95 (budget ${BUDGET.tapMs})`);
  if (r.errors && r.errors.length) f.push(`${r.errors.length} script errors: ${r.errors[0]}`);
  if (r.depthPct < 90) f.push(`scrolled only ${r.depthPct}% of the page`);
  return f;
}

// ---- the probe injected into every HTML page ----------------------------------------------------------------------------------
const PROBE = `<script>(function(){
if(window.__mlProbe)return;window.__mlProbe=1;
var d=[],taps=[],errs=[],cls=null,last=0,maxY=0,pending=0,worst=[];
addEventListener('error',function(e){errs.push(String(e.message).slice(0,120))});
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(!e.hadRecentInput)cls=(cls||0)+e.value})}).observe({type:'layout-shift',buffered:true});cls=0}catch(e){}
addEventListener('touchstart',function(){pending=performance.now()},{passive:true});
addEventListener('pointerdown',function(){if(!pending)pending=performance.now()},{passive:true});
function tick(t){if(last){var dt=t-last;if(dt<1000){d.push(dt);if(dt>50)worst.push({y:Math.round(scrollY),ms:Math.round(dt)})}}last=t;
 if(pending){taps.push(t-pending);pending=0}
 if(scrollY>maxY)maxY=scrollY;requestAnimationFrame(tick)}
requestAnimationFrame(tick);
function q(a,p){if(!a.length)return null;var s=a.slice().sort(function(x,y){return x-y});return s[Math.min(s.length-1,Math.floor(s.length*p))]}
function report(){var s=d.slice().sort(function(x,y){return x-y}),iv=s.length?s[Math.floor(s.length*.25)]:16.7;
 iv=iv<9.5?8.33:iv<12.5?11.1:16.7;var slow=0,bad=0;d.forEach(function(x){if(x>iv*1.5)slow++;if(x>50)bad++});
 var de=document.documentElement,h=Math.max(1,de.scrollHeight-innerHeight);
 return{page:location.pathname,ua:navigator.userAgent,w:innerWidth,h:innerHeight,dpr:devicePixelRatio,
  reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,coarse:matchMedia('(pointer: coarse)').matches,
  cores:navigator.hardwareConcurrency||null,memory:navigator.deviceMemory||null,
  frames:d.length,hz:Math.round(1000/iv),p50:+(q(d,.5)||0).toFixed(1),p95:+(q(d,.95)||0).toFixed(1),max:+(q(d,1)||0).toFixed(0),
  slowPct:d.length?+(slow/d.length*100).toFixed(1):0,badPct:d.length?+(bad/d.length*100).toFixed(1):0,
  worst:worst.sort(function(a,b){return b.ms-a.ms}).slice(0,8),
  cls:cls==null?null:+cls.toFixed(3),overflowX:Math.max(0,de.scrollWidth-innerWidth),
  depthPct:de.scrollHeight<=innerHeight+2?100:Math.min(100,Math.round(maxY/h*100)),
  taps:taps.length,tapP95:taps.length?Math.round(q(taps,.95)):null,errors:errs.slice(0,5)}}
window.__mlReport=report;
function send(){var b=JSON.stringify(report());try{navigator.sendBeacon('/__ml/report',b)}catch(e){fetch('/__ml/report',{method:'POST',body:b,keepalive:true})}}
window.__mlSend=send;
if(!/[?&]mlquiet/.test(location.search)){addEventListener('DOMContentLoaded',function(){
 var b=document.createElement('button');b.type='button';
 b.style.cssText='position:fixed;z-index:2147483647;right:8px;bottom:8px;font:600 12px/1 system-ui,sans-serif;padding:10px 12px;border-radius:999px;border:0;background:#111;color:#fff;opacity:.85';
 b.textContent='Send report';document.body.appendChild(b);
 setInterval(function(){var r=report();if(b.dataset.sent!=='1')b.textContent=Math.round(1000/Math.max(r.p50,1))+' fps  '+r.depthPct+'%  Send'},1000);
 b.addEventListener('click',function(e){e.stopPropagation();send();b.dataset.sent='1';b.textContent='Sent. Thank you';setTimeout(function(){b.dataset.sent=''},2500)})})}
})();</script>`;

// ---- QR code (byte mode, error correction L, versions 1 to 5) -----------------------------------------------------------------
function qr(text) {
  const bytes = [...Buffer.from(text, 'utf8')];
  const DATA = [0, 19, 34, 55, 80, 108], ECC = [0, 7, 10, 15, 20, 26];
  let v = 1; while (v <= 5 && bytes.length > DATA[v] - 2) v++;
  if (v > 5) return null;
  const n = 17 + 4 * v, bits = [];
  const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  push(4, 4); push(bytes.length, 8); bytes.forEach(b => push(b, 8));
  push(0, Math.min(4, DATA[v] * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (let pad = 0xec; data.length < DATA[v]; pad ^= 0xec ^ 0x11) data.push(pad);
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const deg = ECC[v], gen = new Array(deg).fill(0); gen[deg - 1] = 1;
  for (let i = 0, root = 1; i < deg; i++) { for (let j = 0; j < deg; j++) { gen[j] = mul(gen[j], root); if (j + 1 < deg) gen[j] ^= gen[j + 1]; } root = mul(root, 2); }
  const rem = new Array(deg).fill(0);
  for (const b of data) { const f = b ^ rem.shift(); rem.push(0); gen.forEach((g, i) => { rem[i] ^= mul(g, f); }); }
  const all = data.concat(rem);
  const m = Array.from({ length: n }, () => new Array(n).fill(false)), fn = Array.from({ length: n }, () => new Array(n).fill(false));
  const set = (x, y, on) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = on; fn[y][x] = true; } };
  const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); } };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  finder(3, 3); finder(n - 4, 3); finder(3, n - 4);
  if (v >= 2) { const c = n - 7; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(c + dx, c + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }
  const format = mask => {
    const d = (1 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412, bit = i => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    set(8, n - 8, true);
  };
  format(0);
  let i = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) {
      const x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert;
      if (!fn[y][x] && i < all.length * 8) { m[y][x] = ((all[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
    }
  }
  const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0, (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0];
  const apply = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y][x] && MASKS[k](x, y)) m[y][x] = !m[y][x]; };
  const penalty = () => { let p = 0, dark = 0;
    for (let y = 0; y < n; y++) { let rx = 1, ry = 1; for (let x = 0; x < n; x++) { if (m[y][x]) dark++; if (x) { rx = m[y][x] === m[y][x - 1] ? rx + 1 : 1; if (rx === 5) p += 3; else if (rx > 5) p++; ry = m[x][y] === m[x - 1][y] ? ry + 1 : 1; if (ry === 5) p += 3; else if (ry > 5) p++; }
      if (x && y && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x] && m[y][x] === m[y - 1][x - 1]) p += 3; } }
    return p + Math.floor(Math.abs(dark * 20 / (n * n) - 10)) * 10; };
  let best = 0, bestP = Infinity;
  for (let k = 0; k < 8; k++) { apply(k); format(k); const p = penalty(); if (p < bestP) { bestP = p; best = k; } apply(k); }
  apply(best); format(best);
  return m;
}
function qrText(matrix) {            // light modules are printed as blocks, so it reads correctly on a dark terminal
  const q = 2, n = matrix.length, at = (x, y) => x >= 0 && y >= 0 && x < n && y < n && matrix[y][x];
  let out = '';
  for (let y = -q; y < n + q; y += 2) { out += '  '; for (let x = -q; x < n + q; x++) { const t = !at(x, y), b = !at(x, y + 1); out += t && b ? '█' : t ? '▀' : b ? '▄' : ' '; } out += '\n'; }
  return out;
}
export { qr };

// ---- server -------------------------------------------------------------------------------------------------------------------
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.wasm': 'application/wasm', '.ico': 'image/x-icon', '.txt': 'text/plain' };
function pages(dir, depth = 0, out = []) {
  if (depth > 3) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules' || e.name === '_kit') continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) pages(p, depth + 1, out); else if (e.name.endsWith('.html')) out.push('/' + relative(ROOT, p).split(sep).join('/'));
  }
  return out;
}
const reports = [];
function saveReport(r, source) {
  mkdirSync(OUT, { recursive: true });
  r.received = new Date().toISOString(); r.source = source; r.findings = judge(r); r.verdict = r.findings.length ? 'FAIL' : 'PASS';
  const dev = (/iPhone|iPad|Android [\d.]+; [^)]+|Macintosh|Windows|Linux/.exec(r.ua) || ['device'])[0].replace(/[^A-Za-z0-9]+/g, '-').slice(0, 30);
  const name = `${r.received.replace(/[:.]/g, '-').slice(0, 19)}_${dev}_${r.page.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'index'}.json`;
  writeFileSync(join(OUT, name), JSON.stringify(r, null, 2) + '\n');
  reports.push(r);
  console.log(`${r.verdict}  ${r.page}  ${r.w}x${r.h}@${r.dpr}  ${r.hz}Hz  p50 ${r.p50}ms p95 ${r.p95}ms  slow ${r.slowPct}%  over50ms ${r.badPct}%  cls ${r.cls ?? 'n/a'}  ${source}${r.reducedMotion ? '  [reduced motion ON]' : ''}`);
  for (const f of r.findings) console.log('      - ' + f);
  if (r.worst.length && r.verdict === 'FAIL') console.log('      worst frames at scroll y: ' + r.worst.map(w => `${w.y}px (${w.ms}ms)`).join(', '));
  console.log('      saved ' + join(OUT, name));
}
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/__ml/report' && req.method === 'POST') {
    let body = ''; req.on('data', c => { body += c; if (body.length > 1e5) req.destroy(); });
    req.on('end', () => { try { saveReport(JSON.parse(body), EMULATE ? 'emulated' : 'device ' + req.socket.remoteAddress); } catch { /* ignore malformed */ } res.writeHead(204).end(); });
    return;
  }
  if (url.pathname === '/__ml/' || url.pathname === '/__ml') {
    const list = pages(ROOT).sort().map(p => `<li><a href="${p}">${p}</a></li>`).join('');
    res.writeHead(200, { 'content-type': TYPES['.html'] });
    return res.end(`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><title>Device check</title><body style="font:16px/1.5 system-ui;padding:20px;max-width:40rem"><h1 style="font-size:20px">Device check</h1><p>Open a page, scroll it top to bottom, use what is interactive, then tap <b>Send report</b>.</p><ul style="padding-left:1.2em;line-height:2.4">${list}</ul>`);
  }
  let p = resolve(join(ROOT, decodeURIComponent(url.pathname)));
  if (p !== ROOT && !p.startsWith(ROOT + sep)) return res.writeHead(403).end();
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { if (url.pathname === '/') return res.writeHead(302, { location: '/__ml/' }).end(); return res.writeHead(404).end('not found'); }
  const type = TYPES[extname(p).toLowerCase()] || 'application/octet-stream';
  let body = readFileSync(p);
  if (type.startsWith('text/html')) { const s = body.toString('utf8'); body = Buffer.from(/<\/body>/i.test(s) ? s.replace(/<\/body>/i, PROBE + '</body>') : s + PROBE); }
  res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' }).end(body);
});

const lanIps = () => Object.values(networkInterfaces()).flat().filter(i => i && i.family === 'IPv4' && !i.internal).map(i => i.address);

async function emulate() {
  const { launch } = await import('./lib/browser.mjs');
  const cpu = +opt('cpu', 4), browser = await launch();
  for (const page of pages(ROOT).sort()) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    const pg = await ctx.newPage();
    try { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu }); } catch { /* not Chromium */ }
    await pg.goto(`http://127.0.0.1:${PORT}${page}?mlquiet`, { waitUntil: 'load' });
    await pg.waitForTimeout(1200);
    const h = await pg.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (let y = 0; y <= h; y += 90) { await pg.mouse.wheel(0, 90); await pg.waitForTimeout(40); }
    await pg.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await pg.waitForTimeout(600);
    const r = await pg.evaluate(() => window.__mlReport());
    saveReport(r, `emulated 390x844, CPU ${cpu}x slower`);
    await ctx.close();
  }
  await browser.close();
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) {
  server.listen(PORT, EMULATE ? '127.0.0.1' : '0.0.0.0', async () => {
    if (EMULATE) {
      try { await emulate(); } catch (e) { console.error('device-check: ' + e.message); process.exitCode = 1; }
      server.close();
      const fails = reports.filter(r => r.verdict === 'FAIL').length;
      console.log(`\n${reports.length} pages, ${fails} over budget. Emulation is a proxy: it does not replace a run on a real phone.`);
      if (fails) process.exitCode = 1;
      return;
    }
    const ips = lanIps();
    if (!ips.length) console.log('No network address found. Connect this computer to Wi-Fi and run again.');
    for (const ip of ips) {
      const u = `http://${ip}:${PORT}/__ml/`, m = qr(u);
      console.log(`\n${u}\n`); if (m) console.log(qrText(m));
    }
    console.log(`Serving ${ROOT}\nReports are saved to ${OUT}\nPhone and computer must be on the same Wi-Fi. If the page does not open, allow Node through the firewall for private networks.\nCtrl+C to stop.\n`);
  });
  process.on('SIGINT', () => {
    const fails = reports.filter(r => r.verdict === 'FAIL').length;
    console.log(`\n${reports.length} reports received, ${fails} over budget.` + (reports.length ? '' : ' No device sent a report, so nothing was verified.'));
    process.exit(fails ? 1 : 0);
  });
}
