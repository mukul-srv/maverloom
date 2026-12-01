// Terminal experience for the Maverloom installer. Zero dependencies, no network, no telemetry.
//
// The install is a band of cloth: each real step is one row, a shuttle weaves it, and the finished cloth is also the legend.
// The character is the maverick thread (Mav in the code, never named on screen): the one thread that does not follow the pattern.
//   1. One warp thread, at a column that changes per run, arrives late and stays accent-coloured; accent is reserved for the stray.
//   2. Row one is woven by the book. On every later row the weft goes the other way where it meets the stray, drawn as a distinct
//      mark that shifts one or two columns per row, so the finished cloth carries a diagonal through an otherwise regular weave.
//   3. At most one small act per row (overshoot the selvedge, back up to look, double speed), each under 350 ms, chosen per run.
//   4. Dry lower-case asides tied to what really happened replace themselves with the legend; it ends parked outside the cloth.
//   5. Never delays real work (each step finishes first), never speaks in plain mode, never makes a claim the software cannot back.
//   6. MAVERLOOM_CALM=1 keeps the weave and the stray but drops the asides, acts, herd arrival and parking: cloth without voice.
//
// Output modes, chosen once:
//   plain   not a TTY, CI, NO_COLOR, TERM=dumb or --plain: no escape codes, no animation, the exact legacy lines.
//   fancy   a colour TTY: animated, 24-bit / 256 / bold-dim by what the terminal says it supports.
//   frames  MAVERLOOM_UI=frames: renders as an 80-column truecolor TTY and writes each frame followed by `---frame---`, never
//           moving the cursor or sleeping. MAVERLOOM_SEED=<n> fixes the random choices (otherwise seeded from the clock).
// Other switches: MAVERLOOM_ASCII=1 (ASCII glyphs; also automatic on a bare Windows console), MAVERLOOM_COLUMNS=<n> (width override).
// The cursor is hidden only while drawing and is always restored: normal exit, thrown error, SIGINT. No alternate screen.
import { homedir } from 'node:os';

const env = process.env;
const FRAMES = env.MAVERLOOM_UI === 'frames';
const flag = v => !!v && v !== '0' && v !== 'false';
const PLAIN = process.argv.includes('--plain') || (!FRAMES && (!process.stdout.isTTY || flag(env.CI) || !!env.NO_COLOR || env.TERM === 'dumb'));
const CALM = flag(env.MAVERLOOM_CALM);
const COLS = Math.max(20, parseInt(env.MAVERLOOM_COLUMNS, 10) || (FRAMES ? 80 : process.stdout.columns || 80));
const ASCII = env.MAVERLOOM_ASCII === '1' || (process.platform === 'win32' && !env.WT_SESSION && !env.TERM_PROGRAM && !env.TERM);
const DEPTH = FRAMES || /truecolor|24bit/i.test(env.COLORTERM || '') || env.WT_SESSION ? 24
  : /256color/.test(env.TERM || '') || env.TERM_PROGRAM || process.platform === 'win32' ? 8 : 0;

let seed = (parseInt(env.MAVERLOOM_SEED, 10) || Date.now()) >>> 0;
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

async function loom(count, { intro = false } = {}) {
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

const check = { open: 0, required: 0 };
const ui = {
  plain: PLAIN,
  say,
  loom: async (count, o) => (PLAIN ? { row: async (p, run) => { const res = run(); if (res && res.plain) console.log(res.plain); }, end: async () => {} } : loom(count, o)),
  // The closing block of an install: the one thing to do next, the last thing the shuttle says, then three quiet follow-ups.
  next({ settled } = {}) {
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
