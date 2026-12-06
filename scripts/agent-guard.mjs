#!/usr/bin/env node
// Claude Code hook: validates tool args, enforces per-agent write scope, traces every call.
// Usage: agent-guard.mjs snapshot  (before spawning a worker) then diff <agent>  (after it returns; catches Bash writes)
//        agent-guard.mjs audit <agent> <transcript.jsonl>  (after a worker returns; costs the worker no tokens)
//        agent-guard.mjs pre|post  (optional live Claude Code hook, JSON on stdin) · --selftest
import { readFileSync, appendFileSync, mkdirSync, writeFileSync, rmSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { dirname, resolve, relative, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const here = dirname(fileURLToPath(import.meta.url));
const policyPath = process.env.MAVERLOOM_POLICY || join(here, '..', 'agents', 'policy.json');

// shortcut: JSON Schema subset (type, required, properties, enum, min/maxLength, pattern, items, minimum); upgrade to ajv if schemas grow.
export function validate(v, s, at = 'args') {
  const t = s.type;
  const kind = Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v;
  if (t && kind !== t) return `${at}: expected ${t}, got ${kind}`;
  if (s.enum && !s.enum.includes(v)) return `${at}: not in enum`;
  if (kind === 'string') {
    if (s.minLength != null && v.length < s.minLength) return `${at}: shorter than ${s.minLength}`;
    if (s.maxLength != null && v.length > s.maxLength) return `${at}: longer than ${s.maxLength}`;
    if (s.pattern && !new RegExp(s.pattern).test(v)) return `${at}: does not match ${s.pattern}`;
  }
  if (kind === 'number' && s.minimum != null && v < s.minimum) return `${at}: below ${s.minimum}`;
  if (kind === 'array' && s.items) for (let i = 0; i < v.length; i++) { const e = validate(v[i], s.items, `${at}[${i}]`); if (e) return e; }
  if (kind === 'object') {
    for (const r of s.required || []) if (!(r in v)) return `${at}: missing ${r}`;
    for (const [k, sub] of Object.entries(s.properties || {})) if (k in v) { const e = validate(v[k], sub, `${at}.${k}`); if (e) return e; }
    if (s.additionalProperties === false) for (const k of Object.keys(v)) if (!(k in (s.properties || {}))) return `${at}: unexpected ${k}`;
  }
  return null;
}

const globRe = g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*\//g, '\0').replace(/\*\*/g, '\x01').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]').replace(/\0/g, '(?:.*/)?').replace(/\x01/g, '.*') + '$');

export function inScope(file, cwd, globs) {
  const rel = relative(cwd, resolve(cwd, file)).replace(/\\/g, '/');
  if (rel.startsWith('..') || isAbsolute(rel)) return false;
  return globs.some(g => globRe(g).test(rel));
}

export function check(input, policy, cwd) {
  const { tool_name: tool, tool_input: args = {}, agent_type: agent } = input;
  const schema = policy.tools[tool];
  const err = schema && validate(args, schema);
  if (err) return `schema: ${tool} ${err}`;
  const scope = agent && policy.agents[agent];
  if (scope && (tool === 'Write' || tool === 'Edit' || tool === 'NotebookEdit')) {
    const f = args.file_path || args.notebook_path;
    if (!f || !inScope(f, cwd, scope.write)) return `scope: ${agent} may not write ${f} (allowed: ${scope.write.join(', ') || 'none'})`;
  }
  return null;
}

// shortcut: regex redaction catches common key/token shapes only; unknown secret formats still reach the trace.
const SECRET = /(sk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|Bearer\s+[A-Za-z0-9._~+/-]{12,}|(?:api[_-]?key|token|secret|passw(?:or)?d)\s*[=:]\s*\S+)/gi;
const clip = (o, n = 500) => JSON.parse(JSON.stringify(o ?? null, (_, x) => typeof x === 'string' ? (x.length > n ? x.slice(0, n) + `…[${x.length}]` : x).replace(SECRET, '[redacted]') : x));

function trace(policy, cwd, rec) {
  const p = resolve(cwd, policy.trace);
  mkdirSync(dirname(p), { recursive: true });
  appendFileSync(p, JSON.stringify({ ts: new Date().toISOString(), ...rec }) + '\n');
}

function selftest() {
  const pol = JSON.parse(readFileSync(policyPath, 'utf8'));
  const cwd = resolve('/proj');
  const c = (tool_name, tool_input, agent_type) => check({ tool_name, tool_input, agent_type }, pol, cwd);
  assert.match(c('Read', {}, 'blind-critic'), /missing file_path/);
  assert.match(c('Bash', { command: 5 }), /expected string/);
  assert.equal(c('Read', { file_path: 'a' }, 'blind-critic'), null);
  assert.equal(c('Write', { file_path: '.maverloom/research/a.md', content: 'x' }, 'inspiration-scout'), null);
  assert.match(c('Write', { file_path: 'src/a.js', content: 'x' }, 'inspiration-scout'), /scope/);
  assert.match(c('Write', { file_path: '.maverloom/../src/a.js', content: 'x' }, 'inspiration-scout'), /scope/);
  assert.match(c('Edit', { file_path: '/etc/x', old_string: 'a', new_string: 'b' }, 'task-runner'), /scope/);
  assert.match(c('Write', { file_path: 'a', content: 'x' }, 'reference-researcher'), /scope/);
  assert.equal(c('Write', { file_path: 'a', content: 'x' }), null); // main session unscoped
  const tmp = join(process.env.TMPDIR || process.env.TEMP || '.', `ag-${process.pid}.jsonl`);
  writeFileSync(tmp, JSON.stringify({ message: { content: [{ type: 'tool_use', id: 't1', name: 'Write', input: { file_path: 'src/a.js', content: 'x' } }] } }) + '\n');
  const out = spawnSync(process.execPath, [fileURLToPath(import.meta.url), 'audit', 'blind-critic', tmp], { env: { ...process.env } });
  assert.equal(out.status, 1);
  const run = (...a) => spawnSync(process.execPath, [fileURLToPath(import.meta.url), ...a]);
  assert.equal(run('audit', 'typo-agent', tmp).status, 2);
  const call = i => JSON.stringify({ message: { id: 'm' + i, role: 'assistant', usage: { input_tokens: 5, output_tokens: 7 }, content: [{ type: 'tool_use', id: 'c' + i, name: 'Read', input: { file_path: 'a' } }] } });
  writeFileSync(tmp, [1, 2, 3].map(call).join('\n') + '\n');
  const lp = run('audit', 'blind-critic', tmp);
  assert.equal(lp.status, 1);
  assert.match(String(lp.stdout), /LOOP[\s\S]*NO-REPORT[\s\S]*tokens in 15 out 21/);
  rmSync(tmp);
  run('snapshot');
  writeFileSync('stray.txt', 'x'); // simulates a Bash write outside scope
  const d = run('diff', 'inspiration-scout');
  rmSync('stray.txt'); rmSync('.maverloom', { recursive: true, force: true });
  assert.equal(d.status, 1);
  writeFileSync('s2.txt', 'x'); run('snapshot'); writeFileSync('s2.txt', 'y'); // same size, new content
  assert.equal(run('diff', 'inspiration-scout').status, 1);
  writeFileSync('s3.txt', 'x'); run('snapshot'); writeFileSync('s4.txt', 'x');
  run('diff', 'inspiration-scout', '--revert');
  assert.equal(spawnSync(process.execPath, ['-e', "process.exit(require('fs').existsSync('s4.txt')?1:0)"]).status, 0); // created file removed
  rmSync('s2.txt'); rmSync('s3.txt', { force: true });
  assert.equal(clip({ c: 'curl -H "Bearer abcdefghijklmnop1234"' }).c, 'curl -H "[redacted]"');
  rmSync('.maverloom', { recursive: true, force: true });
  assert.match(String(d.stdout), /changed stray\.txt \(created\)/);
  console.log('agent-guard selftest ok');
}

const SKIP = new Set(['.git', 'node_modules', '.maverloom/trace']);
// shortcut: files over 5 MB compare by size+mtime only; hash them too if big assets matter.
function snap(cwd, dir = '', out = {}) {
  for (const e of readdirSync(join(cwd, dir), { withFileTypes: true })) {
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (SKIP.has(rel) || SKIP.has(e.name)) continue;
    if (e.isDirectory()) snap(cwd, rel, out);
    else { const st = statSync(join(cwd, rel)); out[rel] = st.size > 5e6 ? `${st.size}:${st.mtimeMs}` : createHash('sha1').update(readFileSync(join(cwd, rel))).digest('hex'); }
  }
  return out;
}
const snapFile = (policy, cwd) => resolve(cwd, dirname(policy.trace), '.snapshot.json');

function diff(agent, revert) {
  const policy = JSON.parse(readFileSync(policyPath, 'utf8')), cwd = process.cwd();
  const scope = policy.agents[agent];
  if (!scope) { console.error(`agent-guard: unknown agent ${agent}`); process.exit(2); }
  const before = JSON.parse(readFileSync(snapFile(policy, cwd), 'utf8')), after = snap(cwd);
  const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(f => before[f] !== after[f]);
  const bad = changed.filter(f => !inScope(f, cwd, scope.write));
  for (const f of bad) console.log(`VIOLATION scope: ${agent} changed ${f} (${f in after ? (f in before ? 'modified' : 'created') : 'deleted'})`);
  const reverted = [];
  if (revert) for (const f of bad) {
    const r = f in before && !spawnSync('git', ['checkout', '--', f], { cwd }).status; // tracked: restore
    if (r) reverted.push(f);
    else if (!(f in before)) { rmSync(join(cwd, f), { force: true }); reverted.push(f); } // created: delete
    else console.log(`NOT REVERTED ${f} (untracked, no copy)`);
  }
  trace(policy, cwd, { phase: 'diff', agent, changed, violations: bad, reverted });
  console.log(`agent-guard diff: ${agent}, ${changed.length} files changed, ${bad.length} violations`);
  process.exit(bad.length ? 1 : 0);
}

// Claude Code keeps subagent transcripts under ~/.claude/projects/<cwd, non-alphanumerics → '-'>/**/agent-*.jsonl (layout not verified here).
function latestTranscript(cwd) {
  const root = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'projects', cwd.replace(/[^A-Za-z0-9]/g, '-'));
  let best;
  const walk = d => { for (const e of readdirSync(d, { withFileTypes: true })) { const f = join(d, e.name); if (e.isDirectory()) walk(f); else if (/^agent-.*\.jsonl$/.test(e.name) && (!best || statSync(f).mtimeMs > best.t)) best = { f, t: statSync(f).mtimeMs }; } };
  try { walk(root); } catch {}
  return best?.f;
}

function audit(agent, file) {
  const policy = JSON.parse(readFileSync(policyPath, 'utf8')), cwd = process.cwd();
  if (!policy.agents[agent]) { console.error(`agent-guard: unknown agent ${agent}`); process.exit(2); } // a typo would otherwise pass as unscoped
  file ||= latestTranscript(cwd);
  if (!file) { console.error('agent-guard: no transcript given and none found; pass the path'); process.exit(2); }
  const rows = readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const results = new Map();
  for (const r of rows) for (const b of r.message?.content || []) if (b.type === 'tool_result') results.set(b.tool_use_id, b);
  let bad = 0, n = 0;
  for (const r of rows) for (const b of r.message?.content || []) {
    if (b.type !== 'tool_use') continue;
    n++;
    const reason = check({ tool_name: b.name, tool_input: b.input, agent_type: agent }, policy, cwd), res = results.get(b.id);
    if (reason) { bad++; console.log(`VIOLATION ${reason}`); }
    trace(policy, cwd, { phase: 'audit', ts_call: r.timestamp, agent, tool: b.name, id: b.id, args: clip(b.input), decision: reason ? 'violation' : 'ok', reason: reason || undefined, error: res?.is_error || undefined });
  }
  // Worker health: a loop = the same call 3+ times; no report = the last assistant message has no text. Both mean: replace with a fresh worker.
  const seen = new Map();
  for (const r of rows) for (const b of r.message?.content || []) if (b.type === 'tool_use') { const k = b.name + JSON.stringify(b.input); seen.set(k, (seen.get(k) || 0) + 1); }
  const loops = [...seen].filter(([, c]) => c >= 3).map(([k, c]) => `${k.slice(0, 80)} x${c}`);
  const last = [...rows].reverse().find(r => r.message?.role === 'assistant');
  const noReport = !last || !(last.message.content || []).some(b => b.type === 'text' && b.text?.trim());
  const byMsg = new Map();
  for (const r of rows) if (r.message?.role === 'assistant' && r.message.usage) byMsg.set(r.message.id || r.uuid, r.message.usage);
  const tok = { in: 0, out: 0, cacheRead: 0, cacheWrite: 0 };
  for (const u of byMsg.values()) { tok.in += u.input_tokens || 0; tok.out += u.output_tokens || 0; tok.cacheRead += u.cache_read_input_tokens || 0; tok.cacheWrite += u.cache_creation_input_tokens || 0; }
  for (const l of loops) console.log(`LOOP ${l}`);
  if (noReport) console.log('NO-REPORT worker ended without a final text message');
  const replace = loops.length > 0 || noReport;
  if (replace) console.log('REPLACE spawn a fresh worker with the same brief plus the changed-file list; do not nudge this one');
  trace(policy, cwd, { phase: 'summary', agent, calls: n, violations: bad, loops, noReport, tokens: tok });
  console.log(`agent-guard audit: ${agent}, ${n} calls, ${bad} violations, tokens in ${tok.in} out ${tok.out} cache-read ${tok.cacheRead} cache-write ${tok.cacheWrite} → ${policy.trace}`);
  process.exit(bad || replace ? 1 : 0);
}

if (process.argv[2] === '--selftest') selftest();
else if (process.argv[2] === 'snapshot') {
  const policy = JSON.parse(readFileSync(policyPath, 'utf8')), cwd = process.cwd();
  mkdirSync(dirname(snapFile(policy, cwd)), { recursive: true });
  writeFileSync(snapFile(policy, cwd), JSON.stringify(snap(cwd)));
} else if (process.argv[2] === 'diff') diff(process.argv[3], process.argv.includes('--revert'));
else if (process.argv[2] === 'audit') audit(process.argv[3], process.argv[4]);
else if (['pre', 'post'].includes(process.argv[2])) {
  const phase = process.argv[2];
  let input = {}, policy;
  try { input = JSON.parse(readFileSync(0, 'utf8')); policy = JSON.parse(readFileSync(policyPath, 'utf8')); }
  catch (e) { console.error(`agent-guard: cannot read input/policy: ${e.message}`); process.exit(2); } // fail closed
  const cwd = input.cwd || process.cwd();
  const base = { phase, session: input.session_id, agent: input.agent_type, agent_id: input.agent_id, tool: input.tool_name, id: input.tool_use_id, args: clip(input.tool_input) };
  if (phase === 'pre') {
    const deny = check(input, policy, cwd);
    trace(policy, cwd, { ...base, decision: deny ? 'deny' : 'allow', reason: deny || undefined });
    if (deny) { console.error(`agent-guard: ${deny}`); process.exit(2); }
  } else {
    const r = input.tool_response;
    trace(policy, cwd, { ...base, result: clip(r, 300), error: r && typeof r === 'object' ? (r.is_error || r.error || undefined) : undefined });
  }
}
