#!/usr/bin/env node
// Golden-run smoke test: builds a tiny dossier in a temp folder and drives the gate scripts against it.
// Browser QA runs only when Playwright is found (CI installs it); otherwise that step is reported as skipped.
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const d = mkdtempSync(join(tmpdir(), 'ml-golden-'));
const py = process.platform === 'win32' ? 'python' : 'python3';
const run = (cmd, args, cwd = d) => spawnSync(cmd, args, { cwd, encoding: 'utf8' });
const gate = (...a) => run(py, [join(root, 'scripts', 'gate-check.py'), join(d, '.maverloom'), ...a]);
const page = n => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n}</title><style>body{font:18px/1.5 system-ui;margin:2rem;color:#111;background:#fff}a:focus-visible{outline:2px solid #000}</style></head><body><main><h1>${n}</h1><p>Golden fixture page.</p><a href="#a" style="display:inline-block;min-height:44px;min-width:44px">Link</a></main></body></html>`;
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==', 'base64');
const M = join(d, '.maverloom');
try {
  for (let i = 1; i <= 5; i++) {
    const n = `m${i}-x${i}`;
    mkdirSync(join(M, 'mockups', n), { recursive: true }); writeFileSync(join(M, 'mockups', n, 'index.html'), page(n));
    mkdirSync(join(M, 'screenshots'), { recursive: true });
    for (const vp of ['desktop', 'mobile']) writeFileSync(join(M, 'screenshots', `${n}_${vp}.png`), png);
  }
  writeFileSync(join(M, 'compare.html'), page('compare'));
  writeFileSync(join(M, 'GATE.md'), 'status: presented\n');
  assert.equal(gate().status, 0, 'presented gate passes');
  assert.equal(gate('--implementing').status, 1, 'unapproved is refused');

  writeFileSync(join(M, 'GATE.md'), 'status: approved\ndecision: "go with the second one"\n');
  const noEv = gate('--implementing');
  assert.equal(noEv.status, 1, 'approved without evidence is refused');
  assert.match(noEv.stdout, /evidence qa[\s\S]*evidence contrast[\s\S]*evidence device/);

  writeFileSync(join(M, 'GATE.md'), 'status: approved\ndecision: "go with the second one"\nwaive: qa - checked by hand in the browser\nwaive: contrast - checked by hand in the browser\nwaive: device - no phone at hand today\n');
  assert.equal(gate('--implementing').status, 0, 'waivers with reasons pass');

  writeFileSync(join(M, 'GATE.md'), 'status: approved\ndecision: "go"\nexisting: yes\nwaive: qa - checked by hand\nwaive: contrast - checked by hand\nwaive: device - no phone at hand\n');
  assert.match(gate('--implementing').stdout, /floor/, 'existing app needs floor shots');

  mkdirSync(join(M, 'evidence', 'device'), { recursive: true });
  writeFileSync(join(M, 'evidence', 'contrast.txt'), 'PASS ok\n');
  writeFileSync(join(M, 'evidence', 'device', 'a.json'), JSON.stringify({ source: 'emulated 390x844', verdict: 'PASS' }));
  writeFileSync(join(M, 'GATE.md'), 'status: approved\ndecision: "go"\n');
  assert.match(gate('--implementing').stdout, /evidence device/, 'emulated device report does not count');
  writeFileSync(join(M, 'evidence', 'device', 'a.json'), JSON.stringify({ source: 'device 10.0.0.5', verdict: 'PASS' }));
  writeFileSync(join(M, 'evidence', 'qa-report.json'), JSON.stringify({ results: [{ page: 'm1', issues: [], axe: 0 }] }));
  assert.equal(gate('--implementing').status, 0, 'full evidence passes');

  const g = run(process.execPath, [join(root, 'scripts', 'agent-guard.mjs'), '--selftest'], mkdtempSync(join(tmpdir(), 'ml-guard-'))); // the selftest cleans .maverloom in its cwd
  assert.equal(g.status, 0, 'guard selftest');

  const qa = run(process.execPath, [join(root, 'scripts', 'qa-browser.mjs'), '--dir', join(M, 'mockups', 'm1-x1'), '--out', join(d, 'qa')]);
  if (/Playwright not found|browser/i.test(qa.stderr + qa.stdout) && qa.status !== 0 && /not found|No browser|Executable/i.test(qa.stderr + qa.stdout)) console.log('golden-run: browser QA skipped (no Playwright)');
  else assert.equal(qa.status, 0, 'qa-browser passes the fixture page:\n' + qa.stdout + qa.stderr);
  console.log('golden-run ok');
} finally { rmSync(d, { recursive: true, force: true }); }
