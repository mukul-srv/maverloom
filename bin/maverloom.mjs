#!/usr/bin/env node
// Maverloom CLI. Zero npm dependencies. Node 18+.
//   maverloom install [--project] [--all]   link the skill and copy the agents into Claude Code (--project: this repo only; --all: also vendor + library)
//   maverloom vendor                        fetch GSAP and Lenis into ~/.maverloom/vendor (needs npm and tar)
//   maverloom library [--include-optional]  fetch the pinned upstream skills and link them (needs git)
//   maverloom train <folder> --name <name>  create a profile from your references and prepare it for training
//   maverloom profile [list | use <name>]   show or switch the active profile
//   maverloom kit <dossier dir>             copy the motion kit, vendored libraries and profile tokens into <dossier>/_kit
//   maverloom doctor                        check what is installed and what is missing
//   maverloom uninstall                     remove the links and agents this tool created (profiles are kept)
import { execFileSync, execSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, readlinkSync, rmSync, symlinkSync, unlinkSync, writeFileSync, rmdirSync } from 'node:fs';
import { homedir, platform, tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = resolve(dirname(fileURLToPath(import.meta.url)), '..');           // the skill home (this repository)
const USER = process.env.MAVERLOOM_HOME || join(homedir(), '.maverloom');        // profiles, vendor, library, config
const CONFIG = join(USER, 'config.json');
const argv = process.argv.slice(2);
const cmd = argv[0];
const has = f => argv.includes('--' + f);
const opt = (f, d = null) => { const i = argv.indexOf('--' + f); return i < 0 ? d : argv[i + 1]; };
const log = (...a) => console.log(...a);
const AGENTS = () => readdirSync(join(HOME, 'agents')).filter(f => f.endsWith('.md'));

const readConfig = () => (existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, 'utf8')) : {});
const writeConfig = patch => { mkdirSync(USER, { recursive: true }); const c = { ...readConfig(), ...patch, home: HOME }; writeFileSync(CONFIG, JSON.stringify(c, null, 2) + '\n'); return c; };
const claudeDirs = () => {
  if (has('project')) return [join(process.cwd(), '.claude')];
  if (process.env.CLAUDE_CONFIG_DIR) return [process.env.CLAUDE_CONFIG_DIR];
  return [join(homedir(), '.claude')];
};
const which = bin => { try { execSync((platform() === 'win32' ? 'where ' : 'command -v ') + bin, { stdio: 'ignore' }); return true; } catch { return false; } };
const run = (bin, args, o = {}) => execFileSync(bin, args, { stdio: 'inherit', ...o });
const isLink = p => { try { return lstatSync(p).isSymbolicLink(); } catch { return false; } };
const linkTarget = p => { try { return resolve(dirname(p), readlinkSync(p)); } catch { return null; } };
const exists = p => { try { lstatSync(p); return true; } catch { return false; } };
const OURS = t => t && (t === HOME || t.startsWith(USER) || t.startsWith(HOME));

// Link `target` at `link`. Never replaces something that is not ours. Falls back to a copy where links are not permitted.
function link(link_, target) {
  if (exists(link_)) {
    if (isLink(link_) && OURS(linkTarget(link_))) { try { unlinkSync(link_); } catch { rmdirSync(link_); } }
    else return 'kept';                                                           // someone else's skill with the same name
  }
  mkdirSync(dirname(link_), { recursive: true });
  try { symlinkSync(target, link_, platform() === 'win32' ? 'junction' : 'dir'); return 'linked'; }
  catch { cpSync(target, link_, { recursive: true }); return 'copied'; }
}

function install() {
  writeConfig({});
  for (const c of claudeDirs()) {
    const r = link(join(c, 'skills', 'maverloom'), HOME);
    mkdirSync(join(c, 'agents'), { recursive: true });
    for (const a of AGENTS()) cpSync(join(HOME, 'agents', a), join(c, 'agents', a));
    log(`skill ${r}: ${join(c, 'skills', 'maverloom')}\nagents: ${AGENTS().length} copied to ${join(c, 'agents')}`);
  }
  if (has('all')) { vendor(); library(); }
  log(`\nDone. In Claude Code, run /maverloom (restart the session if it was open).\nNext: maverloom doctor   |   maverloom vendor   |   maverloom library   |   maverloom train <folder> --name <you>`);
}

function vendor() {
  if (!which('npm') || !which('tar')) throw new Error('vendor needs npm and tar on PATH');
  const tmp = join(tmpdir(), 'maverloom-vendor-' + Date.now());
  mkdirSync(tmp, { recursive: true });
  execSync('npm pack gsap lenis --silent', { cwd: tmp, stdio: ['ignore', 'ignore', 'inherit'] });   // fixed command string: npm is a .cmd shim on Windows
  const out = join(USER, 'vendor');
  const versions = {};
  for (const tgz of readdirSync(tmp).filter(f => f.endsWith('.tgz'))) {
    const name = tgz.startsWith('gsap') ? 'gsap' : 'lenis';
    const x = join(tmp, 'x-' + name);
    mkdirSync(x, { recursive: true });
    run('tar', ['-xzf', tgz, '-C', 'x-' + name], { cwd: tmp });
    const dist = join(x, 'package', 'dist');
    mkdirSync(join(out, name), { recursive: true });
    const keep = name === 'gsap' ? f => /^(gsap|ScrollTrigger|SplitText|Flip|DrawSVGPlugin|MorphSVGPlugin|MotionPathPlugin|Draggable|InertiaPlugin|Observer|CustomEase|ScrambleTextPlugin)\.min\.js$/.test(f) : f => /^lenis\.(min\.js|css)$/.test(f);
    for (const f of readdirSync(dist).filter(keep)) cpSync(join(dist, f), join(out, name, f));
    const pkg = JSON.parse(readFileSync(join(x, 'package', 'package.json'), 'utf8'));
    versions[name] = { version: pkg.version, license: pkg.license };
  }
  writeFileSync(join(out, 'VENDOR.json'), JSON.stringify({ fetched: new Date().toISOString().slice(0, 10), ...versions }, null, 2) + '\n');
  rmSync(tmp, { recursive: true, force: true });
  log('vendor:', Object.entries(versions).map(([k, v]) => `${k} ${v.version} (${v.license})`).join(', '), '->', out);
}

const skillName = dir => { const m = readFileSync(join(dir, 'SKILL.md'), 'utf8').match(/^name:\s*["']?([A-Za-z0-9._-]+)/m); return m ? m[1] : basename(dir); };
function findSkills(dir, depth = 0, out = []) {
  if (!existsSync(dir) || depth > 3) return out;
  if (existsSync(join(dir, 'SKILL.md'))) { out.push(dir); return out; }
  for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory() && !['node_modules', '.git'].includes(e.name)) findSkills(join(dir, e.name), depth + 1, out);
  return out;
}

function library() {
  if (!which('git')) throw new Error('library needs git on PATH');
  const { sources } = JSON.parse(readFileSync(join(HOME, 'library', 'sources.json'), 'utf8'));
  const lib = join(USER, 'library');
  mkdirSync(lib, { recursive: true });
  let linked = 0, kept = 0;
  for (const s of sources) {
    if (s.optional && !has('include-optional')) { log(`skip   ${s.id} (optional: ${s.why.split('Optional because ')[1] || 'see sources.json'})`); continue; }
    const dir = join(lib, s.id);
    const q = { cwd: dir, stdio: 'ignore' };
    try {
      if (!existsSync(join(dir, '.git'))) { mkdirSync(dir, { recursive: true }); execFileSync('git', ['init', '-q'], q); execFileSync('git', ['remote', 'add', 'origin', `https://github.com/${s.repo}.git`], q); }
      execFileSync('git', ['fetch', '-q', '--depth', '1', 'origin', s.commit], q);
      execFileSync('git', ['checkout', '-q', '--detach', 'FETCH_HEAD'], q);
    } catch (e) { log(`FAILED ${s.id}: could not fetch ${s.repo}@${s.commit.slice(0, 7)}`); continue; }
    let n = 0;
    for (const p of s.paths) for (const d of findSkills(join(dir, p))) {
      if ((s.skip || []).includes(basename(d))) continue;
      let name; try { name = skillName(d); } catch { continue; }
      for (const c of claudeDirs()) { const r = link(join(c, 'skills', name), d); r === 'kept' ? kept++ : (linked++, n++); }
    }
    log(`ok     ${s.id}  ${s.repo}@${s.commit.slice(0, 7)}  ${s.license}  ${n} skills`);
  }
  writeConfig({ library: new Date().toISOString().slice(0, 10) });
  log(`\n${linked} skills linked, ${kept} names left alone because another skill already uses them.\nRules that bind them: ${join(HOME, 'library', 'INDEX.md')}`);
}

const profileDir = name => join(USER, 'profiles', name);
function train() {
  const folder = argv[1] && !argv[1].startsWith('--') ? resolve(argv[1]) : null;
  const name = opt('name');
  if (!folder || !existsSync(folder) || !name || !/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error('usage: maverloom train <folder of references> --name <lowercase-name>');
  const p = profileDir(name);
  if (!existsSync(p)) { cpSync(join(HOME, 'templates', 'profile'), p, { recursive: true }); log('profile created:', p); } else log('profile exists, adding to it:', p);
  const py = which('python') ? 'python' : which('python3') ? 'python3' : null;
  if (py) {
    try { run(py, [join(HOME, 'scripts', 'build_inventory.py'), folder, join(p, 'inspiration')]); if (which('ffmpeg')) run(py, [join(HOME, 'scripts', 'make_dense_frames.py'), join(p, 'inspiration')]); }
    catch { log('inventory step failed: run `maverloom doctor`, fix what it reports, then run this command again'); }
  } else log('python not found: inventory skipped. Install Python 3 and Pillow, then run this command again.');
  writeConfig({ activeProfile: name });
  log(`\nActive profile: ${name}\nNow open Claude Code and say:  "Use maverloom to train my profile on the references in ${folder}"\nIt will study every reference, ask what it got wrong, and write ${join(p, 'TASTE-PROFILE.md')}.`);
}

function profile() {
  const c = readConfig(), dir = join(USER, 'profiles');
  const names = existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name) : [];
  if (argv[1] === 'use') { if (!names.includes(argv[2])) throw new Error('no such profile: ' + argv[2]); writeConfig({ activeProfile: argv[2] }); return log('active profile:', argv[2]); }
  if (argv[1] === 'none') { writeConfig({ activeProfile: null }); return log('no active profile: general voice only'); }
  log(names.length ? names.map(n => (n === c.activeProfile ? '* ' : '  ') + n).join('\n') : 'no profiles yet. Create one: maverloom train <folder> --name <name>');
}

function kit() {
  const dossier = resolve(argv[1] || '.maverloom'), out = join(dossier, '_kit'), c = readConfig();
  mkdirSync(out, { recursive: true });
  cpSync(join(HOME, 'runtime', 'motion'), join(out, 'motion'), { recursive: true });
  const v = join(USER, 'vendor');
  if (existsSync(v)) cpSync(v, join(out, 'vendor'), { recursive: true }); else log('note: no vendored libraries yet. Run: maverloom vendor');
  const tok = c.activeProfile && existsSync(join(profileDir(c.activeProfile), 'tokens', 'tokens.css')) ? join(profileDir(c.activeProfile), 'tokens') : join(HOME, 'templates', 'profile', 'tokens');
  cpSync(join(tok, 'tokens.css'), join(out, 'tokens.css'));
  log(`kit -> ${out}\n  tokens.css (${tok.startsWith(HOME) ? 'starter tokens' : 'profile ' + c.activeProfile}), motion/maverloom-motion.{js,css}${existsSync(v) ? ', vendor/gsap, vendor/lenis' : ''}`);
}

function doctor() {
  const c = readConfig(), ok = (b, yes, no) => log(`${b ? ' ok  ' : ' --  '} ${b ? yes : no}`);
  const ver = bin => { try { return execSync(bin + ' --version', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim().split('\n')[0]; } catch { return null; } };
  const py = which('python') ? 'python' : which('python3') ? 'python3' : null;
  const pymod = m => { try { execSync(`${py} -c "import ${m}"`, { stdio: 'ignore' }); return true; } catch { return false; } };
  log('Maverloom', JSON.parse(readFileSync(join(HOME, 'package.json'), 'utf8')).version, '\n skill home:', HOME, '\n user home: ', USER, '\n');
  ok(+process.versions.node.split('.')[0] >= 18, 'node ' + process.versions.node, 'node 18 or newer is required');
  for (const d of claudeDirs()) ok(exists(join(d, 'skills', 'maverloom')), 'skill installed in ' + d, 'skill not installed in ' + d + ': run `maverloom install`');
  ok(existsSync(CONFIG), 'config ' + CONFIG, 'no config yet: run `maverloom install`');
  ok(!!py, ver(py || 'python') || 'python', 'python 3 not found (token, gate, compare and training scripts need it)');
  if (py) { ok(pymod('PIL'), 'pillow', 'pip install pillow   (training, brand kit)'); ok(pymod('vtracer'), 'vtracer', 'pip install vtracer   (optional: vectorize.py)'); }
  ok(which('ffmpeg') && which('ffprobe'), 'ffmpeg and ffprobe', 'ffmpeg not found (optional: video references are skipped in training)');
  ok(which('git'), ver('git'), 'git not found (needed for `maverloom library`)');
  let pw = false; try { execSync('node -e "import(\'' + join(HOME, 'scripts', 'lib', 'browser.mjs').replace(/\\/g, '/').replace(/^([A-Za-z]):/, 'file:///$1:') + '\').then(m=>m.launch()).then(b=>b.close())"', { stdio: 'ignore', timeout: 60000 }); pw = true; } catch { /* reported below */ }
  ok(pw, 'playwright and a browser (QA and reference capture)', 'no usable Playwright browser: npm i -g playwright && npx playwright install chromium');
  ok(existsSync(join(USER, 'vendor', 'gsap', 'gsap.min.js')), 'vendored GSAP and Lenis', 'no vendored libraries: run `maverloom vendor`');
  ok(existsSync(join(USER, 'library')), 'upstream skill library fetched' + (c.library ? ' on ' + c.library : ''), 'no upstream skills: run `maverloom library` (the pipeline runs without them, with less specialist help)');
  ok(!!c.activeProfile, 'active profile: ' + c.activeProfile, 'no trained profile: general voice only. Train one: maverloom train <folder> --name <name>');
}

function uninstall() {
  for (const c of claudeDirs()) {
    const skills = join(c, 'skills');
    let n = 0;
    if (existsSync(skills)) for (const e of readdirSync(skills)) { const p = join(skills, e); if (isLink(p) && OURS(linkTarget(p))) { try { unlinkSync(p); } catch { rmdirSync(p); } n++; } }
    for (const a of AGENTS()) { const p = join(c, 'agents', a); if (existsSync(p) && readFileSync(p, 'utf8') === readFileSync(join(HOME, 'agents', a), 'utf8')) rmSync(p); }
    log(`removed ${n} skill links and the unmodified agents from ${c}`);
  }
  log(`Profiles, vendor and library are kept in ${USER}. Delete that folder to remove them.`);
}

const commands = { install, vendor, library, train, profile, kit, doctor, uninstall };
if (!commands[cmd]) { log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 11).map(l => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(cmd ? 2 : 0); }
try { commands[cmd](); } catch (e) { console.error('maverloom:', e.message); process.exit(1); }
