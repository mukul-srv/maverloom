#!/usr/bin/env node
// Run bookkeeping for the conductor.
//   run.mjs serve <command...>                                   start a dev server the run owns (detached, pid recorded)
//   run.mjs close --project <Name> --score <0-10> --outcome "<text>"   stop the run's servers, total tokens from the trace, append one line to the journal
import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync, openSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';

const argv = process.argv.slice(2), cwd = process.cwd();
const dir = join(cwd, '.maverloom', 'trace'), serversFile = join(dir, 'servers.json'), traceFile = join(dir, 'tool-calls.jsonl');
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return d; } };
const opt = k => { const i = argv.indexOf('--' + k); return i < 0 ? null : argv[i + 1]; };
const kill = pid => process.platform === 'win32' ? spawnSync('taskkill', ['/PID', String(pid), '/T', '/F']) : (() => { try { process.kill(-pid); } catch { try { process.kill(pid); } catch {} } })();

if (argv[0] === 'serve' && argv.length > 1) {
  mkdirSync(dir, { recursive: true });
  const log = openSync(join(dir, 'server.log'), 'a');
  const child = spawn(argv[1], argv.slice(2), { cwd, detached: true, stdio: ['ignore', log, log], shell: process.platform === 'win32' });
  child.unref();
  const list = readJson(serversFile, []); list.push({ pid: child.pid, cmd: argv.slice(1).join(' '), started: new Date().toISOString() });
  writeFileSync(serversFile, JSON.stringify(list, null, 2));
  console.log(`started pid ${child.pid}: ${argv.slice(1).join(' ')} (log ${join(dir, 'server.log')})`);
} else if (argv[0] === 'close') {
  const project = opt('project'), score = Number(opt('score')), outcome = opt('outcome');
  if (!project || !(score >= 0 && score <= 10) || !outcome || outcome.length < 10) { console.error('usage: run.mjs close --project <Name> --score <0-10> --outcome "<10+ chars: what shipped, what is open>"'); process.exit(2); }
  const servers = readJson(serversFile, []);
  for (const s of servers) kill(s.pid);
  writeFileSync(serversFile, '[]');
  const rows = existsSync(traceFile) ? readFileSync(traceFile, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  const since = rows.map(r => r.phase).lastIndexOf('close') + 1;
  const run = rows.slice(since), sums = run.filter(r => r.phase === 'summary');
  const sum = k => sums.reduce((a, r) => a + (r.tokens?.[k] || 0), 0);
  const replaced = sums.filter(r => r.loops?.length || r.noReport).length, viol = sums.reduce((a, r) => a + (r.violations || 0), 0) + run.filter(r => r.phase === 'diff').reduce((a, r) => a + r.violations.length, 0);
  const cfg = readJson(join(process.env.MAVERLOOM_HOME || join(homedir(), '.maverloom'), 'config.json'), {});
  const jdir = resolve(cfg.journalDir || join(homedir(), '.maverloom', 'journal'));
  mkdirSync(jdir, { recursive: true });
  const line = `close: ${new Date().toISOString().slice(0, 10)} | score ${score}/10 | ${outcome} | workers ${sums.length}, replaced ${replaced}, violations ${viol} | tokens in ${sum('in')} out ${sum('out')} cache-read ${sum('cacheRead')} cache-write ${sum('cacheWrite')} | servers stopped ${servers.length}\n`;
  appendFileSync(join(jdir, `${project}-Journal.md`), line);
  appendFileSync(traceFile, JSON.stringify({ ts: new Date().toISOString(), phase: 'close', project, score }) + '\n');
  console.log(line.trim());
} else { console.error('usage: run.mjs serve <command...> | run.mjs close --project <Name> --score <0-10> --outcome "<text>"'); process.exit(2); }
