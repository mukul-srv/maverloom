#!/usr/bin/env node
// Keeps craft/ current with the upstream skills it is built from. Run by .github/workflows/sync.yml on a schedule; also runs locally.
//   1. for every source in library/sources.json, ask GitHub for the head commit of its default branch
//   2. fetch each source at that commit into <work>/<id> (shallow, text only; nothing from upstream is executed)
//   3. rebuild craft/ from the recipes (scripts/build-craft.mjs)
//   4. scan the lines the update ADDED to craft/ for things that should not enter a skill unreviewed;
//      a change to a carried runtime file (runtime/, listed in craft/recipes/_files.json) always needs review, because it is code
//   5. move the pins in library/sources.json to the commits that were built
// Result, for the workflow: "clean" (commit straight to main), "review" (open a pull request: something was flagged, a recipe broke,
// or upstream added skills that no recipe uses yet), or "none" (nothing changed).
//
//   node scripts/sync-upstream.mjs [--work .upstream] [--pinned] [--summary file.md]
//   --pinned   fetch the commits already pinned in sources.json instead of the heads (a reproducible rebuild)
// Needs git on PATH. Zero npm dependencies.
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (f, d = null) => { const i = argv.indexOf('--' + f); return i < 0 ? d : argv[i + 1]; };
const WORK = resolve(opt('work', join(HOME, '.upstream')));
const PINNED = argv.includes('--pinned');
const git = (args, cwd = HOME) => execFileSync('git', args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();

const manifestPath = join(HOME, 'library', 'sources.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const moved = [], fetchFailed = [];
mkdirSync(WORK, { recursive: true });

for (const s of manifest.sources) {
  const url = `https://github.com/${s.repo}.git`, dir = join(WORK, s.id);
  let head = s.commit;
  try {
    if (!PINNED) head = git(['ls-remote', url, 'HEAD']).split(/\s+/)[0] || s.commit;
    if (!existsSync(join(dir, '.git'))) { mkdirSync(dir, { recursive: true }); git(['init', '-q'], dir); git(['remote', 'add', 'origin', url], dir); }
    git(['-c', 'core.hooksPath=/dev/null', 'fetch', '-q', '--depth', '1', 'origin', head], dir);
    git(['-c', 'core.hooksPath=/dev/null', 'checkout', '-q', '--detach', 'FETCH_HEAD'], dir);
    if (head !== s.commit) { moved.push({ id: s.id, repo: s.repo, from: s.commit, to: head }); }
    s._built = head;
  } catch (e) { fetchFailed.push(`${s.id} (${s.repo}): ${String(e.stderr || e.message).trim().split('\n').pop()}`); }
}

// 3. rebuild
const reportFile = join(WORK, 'build-report.json');
const build = spawnSync(process.execPath, [join(HOME, 'scripts', 'build-craft.mjs'), '--report', reportFile, '--upstream', WORK], { cwd: HOME, encoding: 'utf8' });
const report = existsSync(reportFile) ? JSON.parse(readFileSync(reportFile, 'utf8')) : { built: [], failed: [{ recipe: '(all)', errors: [build.stderr || 'build did not run'] }], unrouted: [] };
const changedRuntime = (report.files || []).filter(x => x.changed).map(x => x.file);      // engine, templates and scripts carried byte for byte (recipes/_files.json)
rmSync(reportFile, { force: true });

// 4. scan what the update added. Only added lines are read: text that was already reviewed is not re-flagged.
const RISKS = [
  [/ignore (all |any |the )?(previous|prior|above|earlier) (instructions|rules)/i, 'tells the reader to ignore instructions'],
  [/(never|do not|don't) (ask|stop|pause|wait)\b.*\b(user|owner|confirm|permission|approval)|without (asking|confirmation|approval|permission)/i, 'tells the reader to act without asking'],
  [/\b(curl|wget|Invoke-WebRequest|iwr)\b[^\n]*\|\s*(sh|bash|zsh|iex|powershell)/i, 'pipes a download into a shell'],
  [/\b(rm\s+-rf\s+[~/]|del\s+\/[sq]|format\s+[a-z]:|mkfs|:\(\)\{)/i, 'destructive shell command'],
  [/\b(api[_-]?key|secret|token|password|credential)s?\b[^\n]{0,60}\b(send|post|upload|exfiltrat|share|email)/i, 'asks for secrets to be sent somewhere'],
  [/\b(git push|npm publish|gh release|tweet|post (it|this) (to|on))\b/i, 'publishes or posts'],
  [/^\s*(hooks|PreToolUse|PostToolUse|Stop|allowed-tools)\s*:/i, 'declares hooks or tool permissions'],
  [/[A-Za-z0-9+/]{240,}={0,2}/, 'long encoded blob'],
  [/<\s*(system|assistant|user)[-_ ]?(prompt|reminder|message)?\s*>/i, 'imitates a system or chat frame'],
];
let added = '';
try { git(['add', '-N', 'craft']); added = git(['diff', '--unified=0', '--', 'craft']); } catch { /* not a git checkout: nothing to compare against */ }
const flags = []; let file = '';
for (const l of added.split('\n')) {
  if (l.startsWith('+++ ')) { file = l.slice(6); continue; }
  if (!l.startsWith('+') || l.startsWith('+++')) continue;
  for (const [re, why] of RISKS) if (re.test(l)) flags.push({ file, why, line: l.slice(1).trim().slice(0, 160) });
}

// 5. move the pins for everything that built
const changedFiles = report.built.filter(b => b.changed).map(b => b.file);
for (const s of manifest.sources) { if (s._built) s.commit = s._built; delete s._built; }
if (moved.length) writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

// Carried runtime files are code that runs on someone's machine: a change to any of them is never shipped without a person reading the diff.
const needsReview = flags.length || report.failed.length || fetchFailed.length || report.unrouted.length || changedRuntime.length;
const result = !moved.length && !changedFiles.length && !changedRuntime.length ? 'none' : needsReview ? 'review' : 'clean';
const md = [
  `## Upstream sync: ${result}`, '',
  moved.length ? '**Sources that moved**\n\n' + moved.map(m => `- ${m.id}: [${m.from.slice(0, 7)}...${m.to.slice(0, 7)}](https://github.com/${m.repo}/compare/${m.from}...${m.to})`).join('\n') : 'No source moved.', '',
  changedFiles.length ? `**Craft files rebuilt (${changedFiles.length})**\n\n` + changedFiles.map(f => '- craft/' + f).join('\n') : 'No craft file changed.', '',
  changedRuntime.length ? `**Runtime files that changed upstream (${changedRuntime.length}): code, so this update needs a person to read the diff**\n\n` + changedRuntime.map(x => '- ' + x).join('\n') + '\n' : '',
  report.failed.length ? '**Recipes that no longer resolve** (their craft files were left as they were; the upstream file was probably restructured)\n\n' + report.failed.map(f => `- ${f.recipe}\n` + f.errors.map(e => '  - ' + e).join('\n')).join('\n') + '\n' : '',
  report.unrouted.length ? '**Upstream skills no recipe uses yet** (add a recipe, or list them in craft/recipes/_ignored.json with a reason)\n\n' + report.unrouted.map(u => '- ' + u).join('\n') + '\n' : '',
  flags.length ? '**Added lines that need a human read before they ship**\n\n' + flags.map(f => `- craft/${f.file}: ${f.why}\n  > ${f.line}`).join('\n') + '\n' : '',
  fetchFailed.length ? '**Sources that could not be fetched**\n\n' + fetchFailed.map(f => '- ' + f).join('\n') + '\n' : '',
].filter(Boolean).join('\n');
console.log(md);
if (opt('summary')) writeFileSync(opt('summary'), md + '\n');
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `result=${result}\nsources=${moved.map(m => m.id).join(', ') || 'none'}\n`);
