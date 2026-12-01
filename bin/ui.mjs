// Terminal experience for the Maverloom installer. Zero dependencies, no network, no telemetry.
//
// Maverloom = maverick + loom. The Jacquard loom, driven by punch cards, was the first programmable machine, so the installer
// weaves a real picture: a full-width tapestry in true colour, drawn with half blocks (two square pixels per character cell),
// in which the wordmark emerges as woven pattern and through which one thread, the maverick, refuses the pattern and leaves.
// The renderer (weave shading, pattern, font, colourways, timeline) lives in cloth.mjs; this file is the terminal side:
// output modes, the legend, the cards row, the escaped thread, the voice, and cursor safety.
//
// The show (about 6 s the first time): 1. warping, threads fall in a wave and one arrives late in an accent colour; 2. the cards,
// the bit pattern of the next row scrolls past; 3. weaving, a shuttle crosses row by row while the four real install steps are
// reported in the legend as their work completes; 4. the maverick comes loose, crosses the pattern and leaves the cloth as a single
// line that underlines the `next` block, leaving a fine dark line where it was; 5. wind, one ripple through the finished cloth.
// Later runs (config "woven": true) play a 2 second version. `maverloom weave [--seed n]` replays the full show.
// Never delays real work (each step finishes first), never speaks in plain mode, never makes a claim the software cannot back.
//
// Output modes, chosen once:
//   plain   not a TTY, CI, NO_COLOR, TERM=dumb or --plain: no escape codes, no animation, the exact legacy lines.
//   tapestry  a colour TTY at least 60 columns wide with unicode and enough rows: the cloth above, 24-bit or (nearest cube colour) 256.
//   band    anything smaller, MAVERLOOM_ASCII=1, no unicode, 16 colours: the small 28 column band of box drawing characters.
//   frames  MAVERLOOM_UI=frames: renders as an 80 column truecolor TTY and writes each frame followed by `---frame--- <ms>`, never
//           moving the cursor or sleeping (scripts/dev/render-frames.py turns a dump into PNGs, a contact sheet and a GIF).
// Environment:
//   MAVERLOOM_UI=frames     the frames dump above.
//   MAVERLOOM_SEED=<n>      fixes every random choice, and so the cloth (otherwise seeded from the clock). `weave --seed n` too.
//   MAVERLOOM_CALM=1        the tapestry appears woven in about a second: no acts, no asides, no maverick exit. (Band: cloth without voice.)
//   MAVERLOOM_COLUMNS=<n>   terminal width override.   MAVERLOOM_ROWS=<n>   terminal height override (frames mode assumes 40).
//   MAVERLOOM_ASCII=1       force the small ASCII band (also automatic on a bare Windows console).
//   MAVERLOOM_COLORS=256    force 256 colours (frames mode too); truecolor is detected from COLORTERM / WT_SESSION.
// The cursor is hidden only while drawing and is always restored: normal exit, thrown error, SIGINT. No alternate screen.
// Legacy band notes: the stray is one accent warp column; its weft goes the other way on every later row, drawn as a diagonal; at most
// one small act per row; asides are replaced by the legend; it ends parked outside the cloth.
import { homedir } from 'node:os';
import { Cloth, PLANS, to256 } from './cloth.mjs';

const env = process.env;
const FRAMES = env.MAVERLOOM_UI === 'frames';
const flag = v => !!v && v !== '0' && v !== 'false';
const PLAIN = process.argv.includes('--plain') || (!FRAMES && (!process.stdout.isTTY || flag(env.CI) || !!env.NO_COLOR || env.TERM === 'dumb'));
const CALM = flag(env.MAVERLOOM_CALM);
const COLS = Math.max(20, parseInt(env.MAVERLOOM_COLUMNS, 10) || (FRAMES ? 80 : process.stdout.columns || 80));
const ASCII = env.MAVERLOOM_ASCII === '1' || (!FRAMES && process.platform === 'win32' && !env.WT_SESSION && !env.TERM_PROGRAM && !env.TERM);
const ROWS = parseInt(env.MAVERLOOM_ROWS, 10) || (FRAMES ? 40 : process.stdout.rows || 24);
const LOCALE = env.LC_ALL || env.LC_CTYPE || env.LANG || '';
const UNICODE = process.platform === 'win32' || !LOCALE || /utf-?8/i.test(LOCALE);
const DEPTH = env.MAVERLOOM_COLORS === '256' ? 8 : FRAMES || /truecolor|24bit/i.test(env.COLORTERM || '') || env.WT_SESSION ? 24
  : /256color/.test(env.TERM || '') || env.TERM_PROGRAM || process.platform === 'win32' ? 8 : 0;

// With no seed given, each run is seeded from the clock and the system's random source, and never repeats the colourway or the border of
// the run before it (the caller hands the last cloth in and stores the new one: see lastCloth below).
let FIXED = !!parseInt(env.MAVERLOOM_SEED, 10);
let seed = (parseInt(env.MAVERLOOM_SEED, 10) || ((Date.now() ^ Math.floor(Math.random() * 0x100000000)) >>> 0) || 1) >>> 0, SEED0 = seed;
let lastCloth = null;                                                           // { colourway, border, no } of the cloth this run wove
const rng = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = a => a[Math.floor(rng() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// One warm ochre accent that holds up on dark and light backgrounds (the shuttle and the stray, nothing else), a muted tone for
// settled rows, and one colour each for success and error that are used for nothing else.
const COLOR = { accent: [[190, 122, 36], 172], tone: [[143, 122, 94], 101], ok: [[46, 139, 87], 29], err: [[208, 52, 78], 161] };
const sgr = (kind, bold) => {
  if (kind === 'faint') return '2';
  if (kind === 'bold' || kind === 'fresh') return '1';                            // fresh: the newest weft, in the terminal's own foreground
  const [rgb, c256] = COLOR[kind];
  const col = DEPTH === 24 ? `38;2;${rgb.join(';')}` : DEPTH === 8 ? `38;5;${c256}` : null;
  if (col) return (bold ? '1;' : '') + col;
  return kind === 'tone' ? '2' : '1';                                             // no colour: bold or dim only
};
const paint = (kind, s, bold) => `\x1b[${sgr(kind, bold)}m${s}\x1b[0m`;

const G = ASCII
  ? { warp: '|', weft: '-', rest: ':', go: ['>', '<'], dev: 'x', park: '>', hollow: 'o', thread: '-', head: '>', ok: 'ok', no: '--', ell: '...' }
  : { warp: '│', weft: '━', rest: '╎', go: ['◆', '◆'], dev: '╋', park: '◆', hollow: '◇', thread: '─', head: '◆', ok: '✓', no: '✗', ell: '…' };

const out = s => process.stdout.write(s);
const sleep = ms => (FRAMES ? Promise.resolve() : new Promise(r => setTimeout(r, ms)));
const ease = t => 1 - Math.pow(1 - t, 3);                                         // ease-out: decelerates into the end
const norm = p => String(p).replace(/\\/g, '/');
const home = norm(homedir());
const tilde = s => { s = norm(s); return s.toLowerCase().startsWith(home.toLowerCase()) ? '~' + s.slice(home.length) : s; };
const fit = (s, n) => (n <= 0 ? '' : s.length <= n ? s : n <= G.ell.length ? s.slice(-n) : G.ell + s.slice(-(n - G.ell.length)));
const fitHead = (s, n) => (n <= 0 ? '' : s.length <= n ? s : n <= G.ell.length ? s.slice(0, n) : s.slice(0, n - G.ell.length) + G.ell);
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const word = n => WORDS[n] || String(n);

// ---- the voice: small sets so runs differ; every line is tied to something the software really did ---------------------------
const SAY = {
  book: () => ['one row by the book.', 'row one. by the book.', 'by the book, this once.', 'the first row follows the pattern.'],
  agents: ({ n }) => [`${word(n)} hands. one of them only criticises.`, `${word(n)} agents in place. the critic never builds.`, `${word(n)} copied. none of them asked why.`, `${word(n)} agents, and a blind critic among them.`],
  again: () => ['already here. checked anyway.', 'nothing new. it looked anyway.', 'all in place. it tied the knots again.', 'second time through. same cloth.'],
  noprofile: () => ['no profile yet. unbranded. a good place to start.', 'no profile. unbranded, like the original maverick.', 'nothing trained yet. no herd to follow.', 'unbranded for now. it suits the thread.'],
  profile: () => ['it knows your taste. it will still argue with it.', 'a profile is on file. the stray is unimpressed.', 'your profile is here. it will be consulted, not obeyed.', 'taste on file. the thread goes its own way anyway.'],
  npx: () => ['settled in. nothing left in a cache.', 'moved out of the cache. it stays.', 'a durable copy now. the cache can do as it likes.', 'no longer a guest in the cache.'],
  snag: () => ['snagged.', 'a snag.', 'caught on something.'],
  stray: () => ['one thread did not read the cards.', 'one thread read nothing. it left anyway.', 'the stray ignored its card.', 'not every thread takes instructions.'],
  replay: () => ['nothing was installed. it only wanted an audience.', 'no files touched. the loom needed the practice.', 'the stray still does not care.'],
  close: () => ['five directions next. none of them the obvious one.', 'bring a brief. it will bring five.', 'your move. the brief is the hard part.', 'now give it something to design.'],
};
const say = (kind, ctx = {}) => (PLAIN || CALM ? null : pick(SAY[kind](ctx)));

// ---- cursor safety and in-place painting -------------------------------------------------------------------------------------
let hidden = false;
const restore = () => { if (hidden) { hidden = false; try { process.stdout.write('\x1b[?25h'); } catch { /* closed pipe */ } } };
function hideCursor() {
  if (hidden || FRAMES) return;
  hidden = true;
  out('\x1b[?25l');
  process.on('exit', restore);
  process.on('SIGINT', () => { restore(); process.exit(130); });
}
// A block of lines painted in place: the first call prints it, later calls move up and overwrite. Lines stay narrower than the
// terminal so nothing wraps and the cursor-up count stays true.
function screen() {
  let n = 0;
  return lines => {
    if (FRAMES) { out(lines.join('\n') + '\n---frame---\n'); return; }
    out((n ? `\x1b[${n}A\r` : '') + lines.map(l => l + '\x1b[K').join('\n') + '\n');
    n = lines.length;
  };
}

// ---- the loom ----------------------------------------------------------------------------------------------------------------
const LABEL = 17, TAG = 'a trainable design system for Claude Code';
const ACTS = ['overshoot', 'backup', 'double'];
const LETTERS = 'maverloom'.split('');

async function bandLoom(count, { intro = false } = {}) {
  const side = COLS >= 76;                                                         // legend beside the cloth, else under it
  const W = side ? Math.max(24, Math.min(44, COLS - 52)) : Math.max(12, Math.min(44, COLS - 4));
  const legendW = side ? COLS - 2 - 4 - W : COLS - 3;                             // 2 columns of margin each side of the band
  const rows = Array.from({ length: count }, () => ({ state: 'empty', dir: 1, front: 0, sx: null, sg: 'go', label: '', detail: '', aside: null }));
  const head = intro ? 3 : 0;
  const paintBlock = screen();
  let next = 0, latest = -1, ended = false, shown = W, strayIn = true, header = ['', '', ''];

  // The stray: one warp column, and where the weft deviates on each row after the first (a diagonal, one or two columns per row).
  const mav = 3 + Math.floor(rng() * Math.max(1, W - 7));
  const sign = mav < W / 2 ? 1 : -1, dev = [null];
  for (let k = 1, c = mav; k < count; k++) { dev.push(Math.max(0, Math.min(W - 1, c))); c += sign * (1 + Math.floor(rng() * 2)); }
  // Acts: two or three, each on a different row after the first, chosen per run.
  const acts = {};
  if (!CALM) { const rs = shuffle(Array.from({ length: Math.max(0, count - 1) }, (_, i) => i + 1)), as = shuffle(ACTS); for (let i = 0; i < Math.min(rs.length, rng() < 0.5 ? 2 : 3); i++) acts[rs[i]] = as[i]; }

  const cell = (r, k, c) => {                                                      // one cell of the band, c in 0..W-1
    if (c >= shown || (c === mav && !strayIn)) return [null, ' '];
    const hot = k === latest && r.state !== 'empty' ? 'fresh' : 'tone';
    const woven = r.state === 'done' || r.state === 'weaving' || r.state === 'error' ? (r.state === 'done' || (r.dir > 0 ? c < r.front : c >= W - r.front)) : false;
    if (!woven) return [c === mav ? 'accent' : 'faint', G.rest];
    if (k >= 1 && c === dev[k]) return ['accent', G.dev, true];
    return [c === mav ? 'accent' : hot, (c + k) % 2 === 0 ? G.weft : G.warp];
  };
  const clothLine = (r, k) => {
    const cells = [];
    for (let c = -2; c < W + 2; c++) {
      if (r.sx === c) cells.push([r.state === 'error' ? 'err' : 'accent', r.sg === 'hollow' ? G.hollow : r.sg === 'full' ? G.park : G.go[r.dir > 0 ? 0 : 1], true]);
      else if (c < 0 || c >= W) cells.push([null, ' ']);
      else cells.push(cell(r, k, c));
    }
    let s = '', i = 0;
    while (i < cells.length) {
      let j = i, t = '';
      while (j < cells.length && cells[j][0] === cells[i][0] && cells[j][2] === cells[i][2]) t += cells[j++][1];
      s += cells[i][0] ? paint(cells[i][0], t, cells[i][2]) : t;
      i = j;
    }
    return s;
  };
  const legend = (r, room) => {
    const mark = r.state === 'error' ? paint('err', G.no) : paint('ok', G.ok);
    const label = fit(r.label, Math.max(4, room - 3 - 1));
    const pad = Math.max(label.length + 1, LABEL);
    const detail = fit(tilde(r.detail || ''), room - 3 - pad);
    return mark + ' '.repeat(Math.max(1, 3 - G.ok.length)) + label + ' '.repeat(pad - label.length) + (detail ? paint('faint', detail) : '');
  };
  const zone = r => (r.state !== 'done' && r.state !== 'error' ? '' : r.aside ? paint('faint', fitHead(r.aside, legendW)) : legend(r, legendW));
  const draw = () => paintBlock([...header.slice(0, head), ...rows.map((r, k) => clothLine(r, k) + (side ? ' ' + zone(r) : ''))]);

  // Frames mode steps a virtual clock (30 ms per frame, no sleeping); a real terminal follows the wall clock at about 60 fps.
  async function play(total, step) {
    if (FRAMES) { for (let t = 0; ; t += 30) { step(Math.min(t, total)); draw(); if (t >= total) return; } }
    const t0 = performance.now();
    for (;;) { const t = Math.min(total, performance.now() - t0); step(t); draw(); if (t >= total) return; await sleep(16); }
  }
  const timeline = (x0, segs) => {                                                // piecewise ease-out path through waypoints
    const total = segs.reduce((a, s) => a + s[1], 0);
    return [total, t => { let x = x0; for (const [to, ms] of segs) { if (t <= ms || ms === 0) return x + (to - x) * ease(ms ? Math.max(0, t) / ms : 1); t -= ms; x = to; } return x; }];
  };

  hideCursor();
  if (intro) {
    out('\n');
    shown = 0; strayIn = !!CALM; draw();
    if (!CALM) {                                                                  // the herd: warp drops in, regular and quick; the stray comes late
      const per = Math.ceil(W / 14);
      for (let c = 0; c < W; c += per) { shown = Math.min(W, c + per); draw(); await sleep(22); }
      shown = W; draw(); await sleep(110);
      strayIn = true;
    }
    shown = W; draw(); await sleep(CALM ? 0 : 90);
    const wm = n => LETTERS.map((ch, i) => (i < n ? paint(i < 5 ? 'accent' : 'bold', ch, i < 5) : null)).filter(Boolean).join(' ');
    for (let n = 0; n <= LETTERS.length; n++) {                                  // the shuttle writes the name: maver in accent, loom in foreground
      header = ['  ' + wm(n) + (n < LETTERS.length ? ' ' + paint('accent', G.thread.repeat(3) + G.head, true) : ''), '', ''];
      draw(); await sleep(26 + n * 5);
    }
    header = ['  ' + wm(LETTERS.length), '  ' + paint('faint', fitHead(TAG, COLS - 5)), ''];
    draw(); await sleep(120);
  } else draw();

  const finish = async park => {
    if (ended) return;
    ended = true;
    if (park && !CALM && count) {                                                 // leave the cloth at the bottom right, one column outside, and blink once
      const r = rows[count - 1], x0 = r.dir > 0 ? W - 1 : 0;
      r.sx = x0; r.sg = 'go'; r.dir = 1;
      const [total, at] = timeline(x0, [[W, x0 === W - 1 ? 90 : 200]]);
      await play(total, t => { r.sx = Math.round(at(t)); });
      r.sg = 'full'; draw(); await sleep(120);
      r.sg = 'hollow'; draw(); await sleep(160);
      r.sg = 'full'; draw();
    }
    if (!side) for (const r of rows) if (r.state === 'done' || r.state === 'error') out('  ' + legend(r, legendW) + '\n');
    restore();
  };
  return {
    // Run one real step, then weave its row. `run` returns { label, detail, plain, aside } (plain: the legacy line or null).
    async row(pending, run) {
      const k = next++, r = rows[k];
      let res, err = null;
      try { res = run(); } catch (e) { err = e; }
      if (PLAIN) { if (err) throw err; if (res && res.plain) console.log(res.plain); return; }
      latest = k; r.state = 'weaving'; r.dir = k % 2 === 0 ? 1 : -1;
      const x0 = r.dir > 0 ? 0 : W - 1, end = r.dir > 0 ? W - 1 : 0, d = r.dir, dur = 220 + ((k * 37) % 101), act = acts[k];
      const mid = x0 + (end - x0) * 0.55;
      const segs = err ? [[x0 + (end - x0) * 0.35, 140]]
        : act === 'overshoot' ? [[end, dur], [end + 2 * d, 90], [end + 2 * d, 140], [end, 90]]
        : act === 'backup' ? [[mid, dur * 0.55], [mid - 2 * d, 110], [mid - 2 * d, 70], [end, dur * 0.5]]
        : act === 'double' ? [[end, dur / 2]] : [[end, dur]];
      const [total, at] = timeline(x0, segs);
      await play(total, t => { const x = Math.round(at(t)); r.sx = x; r.front = Math.max(r.front, Math.min(W, Math.max(0, d > 0 ? x : W - 1 - x))); });
      if (err) { r.state = 'error'; r.label = pending; r.detail = say('snag') || 'failed'; draw(); await finish(false); throw err; }
      r.state = 'done'; r.sx = null; r.label = res.label; r.detail = res.detail || '';
      const aside = k === 0 ? say('book') : res.aside;
      if (aside && side && !CALM) { r.aside = aside; draw(); await sleep(220); r.aside = null; }
      draw();
    },
    end: () => finish(true),
  };
}

// ---- the tapestry ------------------------------------------------------------------------------------------------------------
const vlen = s => s.replace(/\x1b\[[0-9;]*m/g, '').length;
const TAPESTRY_DEPTH = DEPTH >= 24 ? 24 : 8;
const rgbFg = c => (TAPESTRY_DEPTH === 24 ? `38;2;${c.map(Math.round).join(';')}` : `38;5;${to256(...c.map(Math.round))}`);
const legendLine = (label, detail, bad, room) => {
  const mark = bad ? paint('err', G.no) : paint('ok', G.ok);
  const lab = fit(label, Math.max(4, room - 3 - 1));
  const pad = Math.max(lab.length + 1, LABEL);
  const det = fit(tilde(detail || ''), room - 3 - pad);
  return mark + ' '.repeat(Math.max(1, 3 - G.ok.length)) + lab + ' '.repeat(pad - lab.length) + (det ? paint('faint', det) : '');
};
const tapestryRoom = count => {
  const H = ROWS >= 30 ? 22 : 16;
  return { H, lines: 1 + H / 2 + 1 + count + 6 };
};
const canTapestry = count => !PLAIN && DEPTH >= 8 && COLS >= 60 && !ASCII && UNICODE && tapestryRoom(count).lines + 5 <= ROWS;

async function tapestry(count, { woven = false, replay = false, settled = null } = {}) {
  const kind = CALM ? 'calm' : woven && !replay ? 'short' : 'full';
  const plan = PLANS[kind];
  const W = Math.min(96, COLS - 4), { H } = tapestryRoom(count);
  let cloth = new Cloth({ W, H, seed: SEED0, kind, depth: TAPESTRY_DEPTH });
  const before = arguments[1] && arguments[1].last;
  if (!FIXED && before) for (let k = 0; k < 32 && (cloth.cw.name === before.colourway || cloth.lay.family === before.border); k++) {
    SEED0 = (SEED0 + 0x9E3779B1) >>> 0; seed = SEED0;
    cloth = new Cloth({ W, H, seed: SEED0, kind, depth: TAPESTRY_DEPTH });
  }
  lastCloth = { colourway: cloth.cw.name, border: cloth.lay.family, no: cloth.no };
  const xe = 2 + W;                                                               // the column where the escaped thread runs
  const hasThread = !!plan.mav;
  // layout: one line each
  const L = {}; let n = 0;
  L.cards = n++; L.cloth = n; n += H / 2; L.gap = n++; L.leg = n; n += count;
  if (settled) L.settled = n++;
  L.blank = n++; L.next = n++;
  if (!CALM) L.aside = n++;
  if (hasThread) L.under = n++;
  L.no = n++;
  const N = n;
  // the escaped thread, outside the cloth: a cell route with a length in pixel equivalents (a cell is one pixel wide, two high)
  const route = [];
  if (hasThread) {
    const r0 = L.cloth + cloth.exitRow;
    route.push({ r: r0, c: xe, ch: '╮', cost: 1 });
    for (let r = r0 + 1; r < L.under; r++) route.push({ r, c: xe, ch: '│', cost: 2 });
    route.push({ r: L.under, c: xe, ch: '╯', cost: 2 });
    for (let c = xe - 1; c >= 2; c--) route.push({ r: L.under, c, ch: '─', cost: 1 });
    cloth.Lout = route.reduce((a, b) => a + b.cost, 0);
  }
  const strayAside = say('stray'), closing = say('close'), replayAside = replay ? say('replay') : null;
  const closeFit = closing ? '        ' + paint('faint', fitHead(closing, W - 6)) : '';
  const nextLine = replay ? '  ' + paint('faint', 'a replay.') + ' ' + paint('faint', 'nothing was installed.')
    : (['(restart the session if it was open)', '(restart if open)'].map(p => '  ' + paint('faint', 'next') + '  ' + paint('bold', '/maverloom') + ' in Claude Code ' + paint('faint', p)).find(s => vlen(s) <= W + 2));
  const asideLine = replay ? (replayAside ? '        ' + paint('faint', fitHead(replayAside, W - 6)) : '') : closeFit;
  const noLine = '  ' + paint('faint', `cloth no. ${cloth.no}. no two installs weave the same one.`);
  const ASIDE = kind === 'full' ? 800 : 0;
  const sched = k => plan.weave.start + plan.weave.dur * (kind === 'calm' ? 0.95 : (k + 1) / (count + 1));
  const tNext = hasThread ? plan.mav.start - 100 : plan.total - 100;
  const rows = Array.from({ length: count }, () => null);                          // { res, done }
  const st = { failed: null };
  const ease3 = x => 1 - Math.pow(1 - x, 3);

  const compose = t => {
    const lines = new Array(N).fill('');
    cloth.render(t, { stop: !!st.failed });
    const crow = cloth.rows(2);
    for (let i = 0; i < crow.length; i++) lines[L.cloth + i] = crow[i];
    const ms = cloth.mavState(t);
    // the cards: the weave draft of the row about to be woven, scrolling in from the right
    if (!st.failed && ms && !CALM && strayAside && ms.T > 0.03) lines[L.cards] = '  ' + paint('faint', fitHead(strayAside, W));
    else if (!st.failed && plan.cards && t >= plan.cards.start) {
      const y = cloth.nextRow(t);
      if (y >= 0) {
        const bits = cloth.bits(y), sh = Math.round((1 - ease3(Math.min(1, (t - plan.cards.start) / plan.cards.dur))) * W);
        let s = '  ' + paint('faint', 'reading the cards') + '  ';
        let d = '';
        for (let x = 19; x < W; x++) d += x - sh >= 0 && x - sh < W ? (bits[x - sh] ? '●' : '·') : ' ';
        lines[L.cards] = s + paint('faint', d);
      }
    }
    // the legend: each real step shows up as its work completes, spread across the weave; an aside first, then the checked row
    for (let k = 0; k < count; k++) {
      const r = rows[k], f = st.failed && st.failed.k === k ? st.failed : null;
      if (f) { lines[L.leg + k] = '  ' + legendLine(f.pending, f.detail, true, W); continue; }
      if (!r) continue;
      const R = Math.max(r.done, sched(k));
      if (t < R) continue;
      if (r.res.aside && ASIDE && t < R + ASIDE && !st.failed) lines[L.leg + k] = '  ' + paint('faint', fitHead(r.res.aside, W));
      else lines[L.leg + k] = '  ' + legendLine(r.res.label, r.res.detail, false, W);
    }
    // the closing block
    if (t >= tNext && !st.failed) {
      if (settled) lines[L.settled] = '  ' + paint('faint', 'settled in ' + tilde(settled));
      lines[L.next] = nextLine;
      if (L.aside != null && t >= tNext + 250) lines[L.aside] = asideLine;
    }
    if (t >= plan.total - 100 && !st.failed) lines[L.no] = noLine;
    // the thread, once it has left the cloth
    if (ms && ms.out > 0) {
      const byRow = new Map(); let acc = 0, head = -1;
      for (let i = 0; i < route.length; i++) { acc += route[i].cost; if (acc <= ms.out || i === 0) head = i; else break; }
      for (let i = 0; i <= head; i++) { const c = route[i]; if (!byRow.has(c.r)) byRow.set(c.r, []); byRow.get(c.r).push({ ...c, head: i === head && !ms.done }); }
      const col = cloth.cw.accent, hot = col.map(v => v + (255 - v) * 0.45);
      for (const [r, cells] of byRow) {
        cells.sort((a, b) => a.c - b.c);
        let s = lines[r], cur = vlen(s);
        for (const c of cells) { s += ' '.repeat(Math.max(0, c.c - cur)) + `\x1b[1;${rgbFg(c.head ? hot : col)}m${c.ch}\x1b[0m`; cur = Math.max(cur, c.c) + 1; }
        lines[r] = s;
      }
    }
    return lines;
  };

  // ---- drawing: one write per frame, rows that did not change are skipped ----------------------------------------------------------
  let prev = null;
  const draw = (lines, ms) => {
    if (FRAMES) { out(lines.join('\n') + `\n---frame--- ${ms}\n`); return; }
    let s = prev ? `\x1b[${prev.length}A\r` : '';
    for (let i = 0; i < lines.length; i++) s += prev && prev[i] === lines[i] ? '\n' : lines[i] + '\x1b[K\n';
    if (prev && lines.length < prev.length) s += '\x1b[J';
    prev = lines;
    out(s);
  };

  if (!FRAMES) { out('\n'); hideCursor(); }
  let tv = 0, last = performance.now(), closed = false, ctl = { limit: Infinity, speed: 1 }, loop = null;
  const nowT = () => (FRAMES ? 0 : tv + (performance.now() - last) * ctl.speed);
  const STEP = 33;
  const failFrame = () => {                                                        // the weave has stopped: bare warp stays, the legend ends at the failed row
    const t = Math.min(ctl.limit, plan.total), lines = compose(t).slice(0, L.leg + st.failed.k + 1);
    lines[L.cards] = '';
    draw(lines, 1500);
  };
  if (!FRAMES) {
    draw(compose(0), STEP);
    loop = (async () => {
      for (;;) {
        const now = performance.now(); tv += (now - last) * ctl.speed; last = now;
        const t = Math.min(tv, ctl.limit, plan.total);
        if (!st.failed) draw(compose(t), STEP);
        if (t >= ctl.limit || (t >= plan.total && closed)) return;
        await sleep(Math.max(1, STEP - (performance.now() - now)));
      }
    })();
  }
  const playFrames = limit => { for (let t = 0; ; t += STEP) { const tt = Math.min(t, limit); if (!st.failed) draw(compose(tt), tt >= limit ? 1500 : STEP); if (tt >= limit) return; } };

  let nextK = 0;
  return {
    // Run one real step, then report it in the legend. `run` returns { label, detail, plain, aside } (plain: the legacy line or null).
    async row(pending, run) {
      const k = nextK++;
      let res, err = null;
      try { res = run(); } catch (e) { err = e; }
      if (!err) { if (k === 0 && !CALM) res = { ...res, aside: say('book') }; rows[k] = { res, done: nowT() }; return; }
      ctl.limit = sched(k); ctl.speed = 3;                                         // the weave runs on to where this step would have been reported, then stops
      if (FRAMES) playFrames(ctl.limit); else await loop;
      st.failed = { k, pending, detail: say('snag') || 'failed' };
      failFrame();
      restore();
      throw err;
    },
    async end() {
      closed = true;
      if (FRAMES) playFrames(plan.total); else await loop;
      restore();
      tapestryDone = true;
      return kind;
    },
  };
}
let tapestryDone = false;


const check = { open: 0, required: 0 };
const ui = {
  plain: PLAIN,
  say,
  // count: real steps. { intro: true } is an install (the tapestry where the terminal allows it); { woven } plays the short show;
  // { settled } is where a durable copy was made. The returned end() resolves to the kind of show played ('full' | 'short' | 'calm') or undefined.
  loom: async (count, o = {}) => (PLAIN ? { row: async (p, run) => { const res = run(); if (res && res.plain) console.log(res.plain); }, end: async () => {} }
    : o.intro && canTapestry(count) ? tapestry(count, o) : bandLoom(count, o)),
  // `maverloom weave`: the full show, nothing installed.
  cloth: () => lastCloth,
  async weave(seedArg, last = null) {
    const n = parseInt(seedArg, 10);
    if (n) { SEED0 = n >>> 0; seed = SEED0; FIXED = true; }
    if (!canTapestry(0)) { console.log('weave needs a colour terminal at least 60 columns wide with unicode and room to draw (about 30 rows).'); return; }
    const l = await tapestry(0, { replay: true, last });
    await l.end();
  },
  // The closing block of an install: the one thing to do next, the last thing the shuttle says, then three quiet follow-ups.
  next({ settled } = {}) {
    if (tapestryDone) {                                                           // the tapestry already printed settled, next, the aside and the thread
      out('\n');
      for (const f of ['maverloom doctor', 'maverloom vendor', 'maverloom train <folder> --name <you>']) out('        ' + paint('faint', f) + '\n');
      return;
    }
    if (settled) out('  ' + paint('faint', 'settled in ' + tilde(settled)) + '\n');
    const last = say('close');
    out('\n  ' + paint('faint', 'next') + '  ' + paint('bold', '/maverloom') + ' in Claude Code ' + paint('faint', '(restart the session if it was open)') + '\n');
    out(last ? '        ' + paint('faint', fitHead(last, COLS - 10)) + '\n\n' : '\n');
    for (const f of ['maverloom doctor', 'maverloom vendor', 'maverloom train <folder> --name <you>']) out('        ' + paint('faint', f) + '\n');
  },
  // doctor: the same marks and colours as the cloth legend, without animation.
  header(version, homeDir, userDir) {
    if (PLAIN) return console.log('Maverloom', version, '\n skill home:', homeDir, '\n user home: ', userDir, '\n');
    const W = Math.min(44, COLS - 4);
    const strip = Array.from({ length: W }, (_, c) => (c % 2 === 0 ? G.weft : G.warp)).join('');
    out('\n  ' + paint('bold', 'maverloom'.split('').join(' ')) + '  ' + paint('faint', version) + '\n  ' + paint('tone', strip) + '\n\n');
    out('  ' + paint('faint', 'skill home') + '  ' + homeDir + '\n  ' + paint('faint', 'user home ') + '  ' + userDir + '\n\n');
  },
  // `required`: a missing required row is a failure (error mark); a missing optional row is only a loose end (quiet mark).
  check(good, yes, no, required = false) {
    const text = good ? yes : no;
    if (PLAIN) return console.log(`${good ? ' ok  ' : ' --  '} ${text}`);
    if (!good) check[required ? 'required' : 'open']++;
    const mark = good ? paint('ok', G.ok.padEnd(2)) : required ? paint('err', G.no.padEnd(2)) : paint('faint', (ASCII ? '--' : '-').padEnd(2));
    out('  ' + mark + ' ' + text + '\n');
  },
  detail(text) { console.log(PLAIN ? '       ' + text : '     ' + paint('faint', text)); },
  // One closing aside for doctor, from the real result.
  verdict() {
    if (PLAIN || CALM) return;
    const { open, required } = check;
    const s = !open && !required ? pick(['every thread accounted for.', 'nothing loose. nothing missing.', 'all present. nothing to mend.'])
      : required ? `${word(required)} required ${required === 1 ? 'thread is' : 'threads are'} missing. fix that first.` + (open ? ` ${word(open)} more ${open === 1 ? 'is' : 'are'} optional.` : '')
      : `${word(open)} loose ${open === 1 ? 'end' : 'ends'}. ${open === 1 ? 'optional' : open === 2 ? 'both optional' : 'all optional'}.`;
    out('\n  ' + paint('faint', fitHead(s, COLS - 3)) + '\n');
  },
};

export { ui };
