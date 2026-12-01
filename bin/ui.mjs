// Terminal experience for the Maverloom installer. Zero dependencies, no network, no telemetry.
//
// Design: the name is a loom, so the install is drawn as a band of cloth. Every real step (link the skill, copy the agents, ...)
// is one row. A shuttle crosses the row, easing out as it arrives, and leaves a weft thread that goes over and under the warp
// (plain weave: the pattern is offset by one on each row). Rows alternate direction. When a row is finished its label and result
// are printed beside it, so the finished cloth is also the legend. Nothing waits on a timer: the real work for a step runs first,
// then the row is drawn (about 220 to 320 ms each).
//
// Output modes, chosen once:
//   plain   not a TTY, CI, NO_COLOR, TERM=dumb or --plain: no escape codes, no animation, the exact legacy lines.
//   fancy   a colour TTY: animated, one accent colour, 24-bit / 256 / bold-dim by what the terminal says it supports.
//   frames  MAVERLOOM_UI=frames: renders as an 80-column truecolor TTY but writes each frame followed by `---frame---` and never
//           moves the cursor or sleeps. For inspecting the animation without a terminal.
// Other switches: MAVERLOOM_ASCII=1 (ASCII glyphs; also automatic on a bare Windows console), MAVERLOOM_COLUMNS=<n> (width override).
// The cursor is hidden only while drawing and is always restored: normal exit, thrown error, SIGINT. No alternate screen.
import { homedir } from 'node:os';

const env = process.env;
const FRAMES = env.MAVERLOOM_UI === 'frames';
const flag = v => !!v && v !== '0' && v !== 'false';
const PLAIN = process.argv.includes('--plain') || (!FRAMES && (!process.stdout.isTTY || flag(env.CI) || !!env.NO_COLOR || env.TERM === 'dumb'));
const COLS = Math.max(20, parseInt(env.MAVERLOOM_COLUMNS, 10) || (FRAMES ? 80 : process.stdout.columns || 80));
const ASCII = env.MAVERLOOM_ASCII === '1' || (process.platform === 'win32' && !env.WT_SESSION && !env.TERM_PROGRAM && !env.TERM);
const DEPTH = FRAMES || /truecolor|24bit/i.test(env.COLORTERM || '') || env.WT_SESSION ? 24
  : /256color/.test(env.TERM || '') || env.TERM_PROGRAM || process.platform === 'win32' ? 8 : 0;

// One warm ochre accent (shuttle, newest weft) that holds up on dark and light backgrounds, a muted tone for settled rows,
// and one colour each for success and error that are used for nothing else.
const COLOR = { accent: [[190, 122, 36], 172], tone: [[143, 122, 94], 101], ok: [[46, 139, 87], 29], err: [[208, 52, 78], 161] };
const sgr = (kind, bold) => {
  if (kind === 'faint') return '2';
  if (kind === 'bold') return '1';
  const [rgb, c256] = COLOR[kind];
  const col = DEPTH === 24 ? `38;2;${rgb.join(';')}` : DEPTH === 8 ? `38;5;${c256}` : null;
  if (col) return (bold ? '1;' : '') + col;
  return kind === 'tone' ? '2' : '1';                                             // no colour: bold or dim only
};
const paint = (kind, s, bold) => `\x1b[${sgr(kind, bold)}m${s}\x1b[0m`;

const G = ASCII
  ? { warp: '|', weft: '-', rest: ':', shR: '>', shL: '<', thread: '-', head: '>', ok: 'ok', no: '--', ell: '...' }
  : { warp: '│', weft: '━', rest: '╎', shR: '◆', shL: '◆', thread: '─', head: '◆', ok: '✓', no: '✗', ell: '…' };

const out = s => process.stdout.write(s);
const sleep = ms => (FRAMES ? Promise.resolve() : new Promise(r => setTimeout(r, ms)));
const ease = t => 1 - Math.pow(1 - t, 3);                                         // ease-out: decelerates into the end, never bounces
const norm = p => String(p).replace(/\\/g, '/');
const home = norm(homedir());
const tilde = s => { s = norm(s); return s.toLowerCase().startsWith(home.toLowerCase()) ? '~' + s.slice(home.length) : s; };
const fit = (s, n) => (n <= 0 ? '' : s.length <= n ? s : n <= G.ell.length ? s.slice(-n) : G.ell + s.slice(-(n - G.ell.length)));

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
// A block of lines painted in place: the first call prints it, later calls move up and overwrite. Lines are kept narrower than the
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
const LABEL = 17;
function loom(count) {
  const side = COLS >= 76;                                                         // legend beside the cloth, else under it
  const W = side ? Math.max(24, Math.min(44, COLS - 52)) : Math.max(12, Math.min(44, COLS - 4));
  const legendW = side ? COLS - 1 - 2 - W - 2 : COLS - 3;
  const rows = Array.from({ length: count }, () => ({ state: 'empty', dir: 1, x: 0, label: '', detail: '' }));
  const paintBlock = screen();
  let next = 0, latest = -1, ended = false;

  const clothLine = (r, k) => {
    const live = r.state === 'weaving' || r.state === 'error';
    const hot = k === latest && r.state !== 'empty' ? 'accent' : 'tone';
    const cells = [];
    for (let c = 0; c < W; c++) {
      if (live && c === r.x) cells.push([r.state === 'error' ? 'err' : 'accent', r.dir > 0 ? G.shR : G.shL, true]);
      else if (r.state === 'done' || (live && (r.dir > 0 ? c < r.x : c > r.x))) cells.push([hot, (c + k) % 2 === 0 ? G.weft : G.warp]);   // over, under, offset by row
      else cells.push(['faint', G.rest]);
    }
    let s = '', i = 0;
    while (i < cells.length) {
      let j = i, t = '';
      while (j < cells.length && cells[j][0] === cells[i][0] && cells[j][2] === cells[i][2]) t += cells[j++][1];
      s += paint(cells[i][0], t, cells[i][2]);
      i = j;
    }
    return s;
  };
  const legend = (r, room) => {
    const mark = r.state === 'error' ? paint('err', G.no) : paint('ok', G.ok);
    const mw = G.ok.length;
    const label = fit(r.label, Math.max(4, room - 3 - 1));
    const pad = Math.max(label.length + 1, LABEL);
    const detail = fit(tilde(r.detail || ''), room - 3 - pad);
    return mark + ' '.repeat(Math.max(1, 3 - mw)) + label + ' '.repeat(pad - label.length) + (detail ? paint('faint', detail) : '');
  };
  const draw = () => paintBlock(rows.map((r, k) => '  ' + clothLine(r, k) + (side && (r.state === 'done' || r.state === 'error') ? '  ' + legend(r, legendW) : '')));
  const place = (r, p) => { const x = Math.round(p * (W - 1)); r.x = r.dir > 0 ? x : W - 1 - x; };
  async function sweep(r, to, dur) {
    if (FRAMES) { for (let s = 1; s <= 10; s++) { place(r, ease(s / 10) * to); draw(); } return; }
    const t0 = performance.now();
    for (;;) {
      const t = Math.min(1, (performance.now() - t0) / dur);
      place(r, ease(t) * to); draw();
      if (t >= 1) return;
      await sleep(16);
    }
  }
  const finish = () => {
    if (ended) return;
    ended = true;
    if (!side) for (const r of rows) if (r.state === 'done' || r.state === 'error') out('  ' + legend(r, legendW) + '\n');
    restore();
  };
  hideCursor();
  draw();
  return {
    // Run one real step, then weave its row. `run` returns { label, detail, plain } (plain: the legacy line, or null for none).
    async row(pending, run) {
      const k = next++, r = rows[k];
      let res, err = null;
      try { res = run(); } catch (e) { err = e; }
      if (ui.plain) { if (err) throw err; if (res && res.plain) console.log(res.plain); return; }
      latest = k; r.state = 'weaving'; r.dir = k % 2 === 0 ? 1 : -1;
      await sweep(r, err ? 0.35 : 1, 220 + ((k * 37) % 101) * 1);
      if (err) { r.state = 'error'; r.label = pending; r.detail = 'failed'; draw(); finish(); throw err; }
      r.state = 'done'; r.label = res.label; r.detail = res.detail || '';
      draw();
    },
    end: finish,
  };
}

// ---- opening: the wordmark pulled through, then the tagline ------------------------------------------------------------------
async function intro() {
  if (PLAIN) return;
  hideCursor();
  const letters = 'maverloom'.split(''), tag = fit('a trainable design system for Claude Code', COLS - 5);
  const draw = screen();
  out('\n');
  for (let k = 0; k <= letters.length; k++) {
    const word = paint('bold', letters.slice(0, k).join(' '));
    const thread = k < letters.length ? ' ' + paint('accent', G.thread.repeat(3) + G.head, true) : '';
    draw(['  ' + word + thread, '']);
    await sleep(26 + k * 5);
  }
  await sleep(60);
  draw(['  ' + paint('bold', letters.join(' ')), '  ' + paint('faint', tag)]);
  await sleep(120);
  out('\n');
  restore();
}

const ui = {
  plain: PLAIN,
  intro,
  loom: count => (PLAIN ? { row: (p, run) => ui.plainRow(run), end() {} } : loom(count)),
  plainRow(run) { const res = run(); if (res && res.plain) console.log(res.plain); },
  // The closing block of an install: the one thing to do next, then three quiet follow-ups.
  next({ settled } = {}) {
    const pad = '        ';
    if (settled) out('  ' + paint('faint', 'settled in ' + tilde(settled)) + '\n');
    out('\n  ' + paint('faint', 'next') + '  ' + paint('bold', '/maverloom') + ' in Claude Code ' + paint('faint', '(restart the session if it was open)') + '\n\n');
    for (const f of ['maverloom doctor', 'maverloom vendor', 'maverloom train <folder> --name <you>']) out(pad + paint('faint', f) + '\n');
  },
  // doctor: the same marks and colours as the cloth legend, without animation.
  header(version, homeDir, userDir) {
    if (PLAIN) return console.log('Maverloom', version, '\n skill home:', homeDir, '\n user home: ', userDir, '\n');
    const W = Math.min(44, COLS - 4);
    const strip = Array.from({ length: W }, (_, c) => (c % 2 === 0 ? G.weft : G.warp)).join('');
    out('\n  ' + paint('bold', 'maverloom'.split('').join(' ')) + '  ' + paint('faint', version) + '\n  ' + paint('tone', strip) + '\n\n');
    out('  ' + paint('faint', 'skill home') + '  ' + homeDir + '\n  ' + paint('faint', 'user home ') + '  ' + userDir + '\n\n');
  },
  check(good, yes, no) {
    const text = good ? yes : no;
    if (PLAIN) return console.log(`${good ? ' ok  ' : ' --  '} ${text}`);
    out('  ' + paint(good ? 'ok' : 'err', (good ? G.ok : G.no).padEnd(2)) + ' ' + text + '\n');
  },
  detail(text) { console.log(PLAIN ? '       ' + text : '     ' + paint('faint', text)); },
};

export { ui };
