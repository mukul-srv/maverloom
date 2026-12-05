#!/usr/bin/env node
// Builds craft/*.md from the upstream skills, by recipe. The upstream text is carried over as written: a recipe only says which
// sections of which files go where, which lines to leave out, and which short "In Maverloom:" notes to add. Because the build is
// mechanical, an upstream update is picked up by re-running it (the scheduled workflow does that; see .github/workflows/sync.yml).
// Zero npm dependencies.
//
//   node scripts/build-craft.mjs --upstream <root> [<id>=<root> ...] [--only NAME] [--check] [--report out.json]
//
//   <root>        a folder that contains the upstream checkouts, one sub-folder per source id (as in library/sources.json)
//   <id>=<root>   a folder that is the checkout of one source (for local copies that are laid out differently)
//   --only NAME   build one recipe (craft/recipes/NAME.json); the runtime file copies (see below) are skipped
//   --check       build in memory and report; write nothing. Exit 1 if any recipe part or runtime file cannot be resolved.
//
// Runtime files (craft/recipes/_files.json): a source may ship files the craft documents rely on (an engine, a template, scripts).
// They are carried byte for byte, never edited, and kept current by the same build and the same daily sync:
//   [ { "source": "scroll-craft", "skill": "scroll-craft", "from": "engine/scrollcraft.js", "to": "runtime/scroll-craft/engine/scrollcraft.js" },
//     { "source": "scroll-craft", "repo": true, "from": "LICENSE", "to": "runtime/scroll-craft/LICENSE" } ]
//   "from" is relative to the skill folder, or to the source's root when "repo" is true. "to" must be under runtime/.
//
// Recipe format (craft/recipes/<NAME>.json):
//   { "file": "GSAP-CORE.md", "title": "GSAP core", "useAt": "step 8 (motion), step 5 (mockup motion signatures)",
//     "siblings": "ScrollTrigger: GSAP-SCROLLTRIGGER.md. Plugins: GSAP-PLUGINS.md.",          (optional)
//     "sections": [ { "title": "Tweens and defaults", "when": "writing any tween",
//         "parts": [ { "skill": "gsap-core", "source": "gsap-skills", "path": "SKILL.md",
//                      "from": "Core Tween Methods",        heading text (without #). Section runs to the next heading of the same or a
//                      "to": "Easing",                      higher level, or to the "to" heading (exclusive) when given.
//                      "occurrence": 1,                     which match of "from" when the heading repeats (default 1)
//                      "whole": false,                      true: the whole file (frontmatter removed) instead of from/to
//                      "start": "regex", "end": "regex",    alternative to from/to: first line matching start, up to (not including) end
//                      "keepHeading": false,                keep the selected heading line itself (default false: the recipe title replaces it)
//                      "drop": ["regex"],                   remove every line that matches
//                      "dropBetween": [["regex", "regex"]], remove from a line matching the first up to and including a line matching the second
//                      "replace": [["regex", "text"]],      line-level replacements (use sparingly: the text is meant to stay as written)
//                      "fence": "js" } ],                   for a source file that is code, not Markdown: wrap the selection in a code fence
//         "note": "In Maverloom: hidden start states are set by script, never in the stylesheet." } ] }       (optional)
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listDocs, writeDoc } from './lib/vault.mjs';

const HOME = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = f => argv.includes('--' + f);
const opt = f => { const i = argv.indexOf('--' + f); return i < 0 ? null : argv[i + 1]; };
const upIdx = argv.indexOf('--upstream');
const sourceRoots = new Map();        // source id -> checkout folder (for runtime files that sit outside a skill folder)
const roots = upIdx < 0 ? [] : argv.slice(upIdx + 1).filter((a, i, all) => !all.slice(0, i + 1).some(x => x.startsWith('--')));
if (!roots.length) { console.error('build-craft: --upstream <root> [<id>=<root> ...] is required'); process.exit(2); }

const SOURCES = JSON.parse(readFileSync(join(HOME, 'library', 'sources.json'), 'utf8')).sources;
const repoOf = id => (SOURCES.find(s => s.id === id) || {}).repo || id;

// ---- index every upstream skill folder: name -> [{ source, dir }] --------------------------------------------------------------
const skills = new Map();
function walk(dir, source, depth) {
  if (depth > 6) return;
  let entries; try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  if (entries.some(e => e.isFile() && e.name === 'SKILL.md')) {
    const name = basename(dir);
    if (!skills.has(name)) skills.set(name, []);
    skills.get(name).push({ source, dir });
  }
  for (const e of entries) if ((e.isDirectory() || e.isSymbolicLink()) && !['node_modules', '.git', 'assets', 'dist'].includes(e.name)) walk(join(dir, e.name), source, depth + 1);
}
for (const r of roots) {
  const m = /^([a-z0-9-]+)=(.+)$/i.exec(r);
  if (m) { sourceRoots.set(m[1], resolve(m[2])); walk(resolve(m[2]), m[1], 0); }
  else for (const e of readdirSync(resolve(r), { withFileTypes: true })) if (e.isDirectory() || e.isSymbolicLink()) { sourceRoots.set(e.name, join(resolve(r), e.name)); walk(join(resolve(r), e.name), e.name, 0); }
}
function findSkill(name, source) {
  const c = (skills.get(name) || []).filter(x => !source || x.source === source);
  if (c.length === 1) return c[0];
  if (!c.length) throw new Error(`skill not found upstream: ${source ? source + ':' : ''}${name}`);
  const bySource = [...new Set(c.map(x => x.source))];
  if (bySource.length === 1) return c.sort((a, b) => a.dir.length - b.dir.length)[0];     // same source, nested copies: take the shallowest
  throw new Error(`skill name "${name}" exists in several sources (${bySource.join(', ')}): add "source" to the recipe part`);
}

// ---- text helpers ---------------------------------------------------------------------------------------------------------------
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B00}-\u{2BFF}]/gu;
// Do and don't marks carry meaning, so they become words before the remaining emoji are removed.
const marks = t => t.replace(/[\u2705\u2714\u2611]\uFE0F?/gu, 'Yes:').replace(/[\u274C\u2716\u2717\u{1F6AB}]\uFE0F?/gu, 'No:').replace(/\u26A0\uFE0F?/gu, 'Warning:');
const stripFrontmatter = t => t.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
function headings(lines) {            // [{ i, level, text }] ignoring fenced code
  const out = []; let fence = null;
  lines.forEach((l, i) => {
    const f = /^\s*(```+|~~~+)/.exec(l);
    if (f) { if (!fence) fence = f[1][0]; else if (f[1][0] === fence) fence = null; return; }
    if (fence) return;
    const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l);
    if (h) out.push({ i, level: h[1].length, text: h[2].trim() });
  });
  return out;
}
const norm = s => s.replace(EMOJI, '').replace(/[`*_]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
function select(text, part) {
  let lines = stripFrontmatter(text).split(/\r?\n/);
  if (part.whole) { /* everything */ }
  else if (part.start) {
    const a = lines.findIndex(l => new RegExp(part.start).test(l));
    if (a < 0) throw new Error(`start pattern not found: ${part.start}`);
    let b = part.end ? lines.findIndex((l, i) => i > a && new RegExp(part.end).test(l)) : -1;
    lines = lines.slice(a, b < 0 ? lines.length : b);
  } else {
    if (!part.from) throw new Error('a part needs "from", "start" or "whole"');
    const hs = headings(lines), want = norm(part.from.replace(/^#+\s*/, ''));
    const hits = hs.filter(h => norm(h.text) === want);
    const h = hits[(part.occurrence || 1) - 1];
    if (!h) throw new Error(`heading not found: "${part.from}"${hits.length ? ' (occurrence ' + part.occurrence + ')' : ''}`);
    let end = lines.length;
    if (part.to) {
      const t = hs.find(x => x.i > h.i && norm(x.text) === norm(part.to.replace(/^#+\s*/, '')));
      if (!t) throw new Error(`"to" heading not found after "${part.from}": "${part.to}"`);
      end = t.i;
    } else { const n = hs.find(x => x.i > h.i && x.level <= h.level); if (n) end = n.i; }
    lines = lines.slice(part.keepHeading ? h.i : h.i + 1, end);
  }
  for (const [a, b] of part.dropBetween || []) {
    const ra = new RegExp(a), rb = new RegExp(b), out = []; let skip = false;
    for (const l of lines) { if (!skip && ra.test(l)) { skip = true; if (rb.test(l) && a !== b) skip = false; continue; } if (skip) { if (rb.test(l)) skip = false; continue; } out.push(l); }
    lines = out;
  }
  for (const d of part.drop || []) { const r = new RegExp(d); lines = lines.filter(l => !r.test(l)); }
  for (const [a, b] of part.replace || []) { const r = new RegExp(a, 'g'); lines = lines.map(l => l.replace(r, b)); }
  // re-level: the shallowest heading in the selection becomes ### (the recipe's section title is ##)
  const hs = part.fence ? [] : headings(lines);
  if (hs.length) { const shift = 3 - Math.min(...hs.map(h => h.level)); if (shift) for (const h of hs) lines[h.i] = '#'.repeat(Math.max(3, Math.min(6, h.level + shift))) + ' ' + h.text; }
  const body = marks(lines.join('\n')).replace(EMOJI, '').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  if (!body) throw new Error('selection is empty after edits');
  return part.fence ? '```' + part.fence + '\n' + body + '\n```' : body;
}
const anchor = t => t.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');

// ---- build ----------------------------------------------------------------------------------------------------------------------
const recipeDir = join(HOME, 'craft', 'recipes');
const only = opt('only');
const recipes = readdirSync(recipeDir).filter(f => f.endsWith('.json') && !f.startsWith('_') && (!only || f === only + '.json')).sort();
const report = { built: [], failed: [], used: {}, unrouted: [], files: [] };
for (const rf of recipes) {
  let r; try { r = JSON.parse(readFileSync(join(recipeDir, rf), 'utf8')); } catch (e) { report.failed.push({ recipe: rf, errors: ['invalid JSON: ' + e.message] }); continue; }
  const errors = [], out = [];
  out.push(`<!-- Generated by scripts/build-craft.mjs from craft/recipes/${rf}. Edit the recipe, not this file. -->`, `# ${r.title}`, '',
    `Use at: ${r.useAt}. Read the section you need, not the whole file.${r.siblings ? ' ' + r.siblings : ''}`, '', '## Contents', '',
    ...r.sections.map(s => `- [${s.title}](#${anchor(s.title)})${s.when ? ': ' + s.when : ''}`), '');
  for (const s of r.sections) {
    const bodies = [], srcs = [];
    for (const p of s.parts) {
      try {
        const sk = findSkill(p.skill, p.source), file = join(sk.dir, p.path || 'SKILL.md');
        if (!existsSync(file)) throw new Error('file not found: ' + (p.path || 'SKILL.md'));
        bodies.push(select(readFileSync(file, 'utf8'), p));
        const label = `${p.skill} (${repoOf(sk.source)})`; if (!srcs.includes(label)) srcs.push(label);
        (report.used[sk.source + ':' + p.skill] ||= []).push(r.file);
      } catch (e) { errors.push(`${s.title} <- ${p.source ? p.source + ':' : ''}${p.skill}/${p.path || 'SKILL.md'}: ${e.message}`); }
    }
    out.push(`## ${s.title}`, '', bodies.join('\n\n'), '');
    if (s.note) out.push(`> ${s.note.startsWith('In Maverloom:') ? s.note : 'In Maverloom: ' + s.note}`, '');
    out.push(`*Source: ${srcs.join('; ')}*`, '');
  }
  if (errors.length) { report.failed.push({ recipe: rf, file: r.file, errors }); continue; }       // a broken recipe leaves its craft file as it was
  const text = out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n', dest = join(HOME, 'craft', r.file);
  const changed = writeDoc(join(HOME, 'craft'), r.file, text, flag('check'));
  report.built.push({ file: r.file, lines: text.split('\n').length, changed });
}

// runtime files carried byte for byte (recipes/_files.json). Skipped with --only.
const filesList = join(recipeDir, '_files.json');
if (!only && existsSync(filesList)) {
  let list = []; try { list = JSON.parse(readFileSync(filesList, 'utf8')); } catch (e) { report.failed.push({ recipe: '_files.json', errors: ['invalid JSON: ' + e.message] }); }
  for (const f of list) {
    try {
      const to = String(f.to || '').split('\\').join('/');
      if (!/^runtime\/[^.]/.test(to) || to.split('/').includes('..')) throw new Error('"to" must be a path under runtime/: ' + f.to);
      const base = f.repo ? sourceRoots.get(f.source) : findSkill(f.skill, f.source).dir;
      if (!base) throw new Error('source not found upstream: ' + f.source);
      const from = join(base, f.from || ''), dest = join(HOME, to);
      if (!existsSync(from)) throw new Error('file not found upstream: ' + f.from);
      const bytes = readFileSync(from), changed = !existsSync(dest) || !bytes.equals(readFileSync(dest));
      if (!flag('check') && changed) { mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, bytes); }
      report.files.push({ file: to, bytes: bytes.length, changed });
    } catch (e) { report.failed.push({ recipe: '_files.json', errors: [`${f.to || '?'}: ${e.message}`] }); }
  }
}

// upstream skills that no recipe uses and that are not listed as deliberately left out
if (!only) {
  const ignoredFile = join(recipeDir, '_ignored.json');
  const ignored = existsSync(ignoredFile) ? JSON.parse(readFileSync(ignoredFile, 'utf8')) : {};
  for (const [name, list] of skills) for (const x of list) if (!report.used[x.source + ':' + name] && !(name in ignored) && !((x.source + ':' + name) in ignored)) report.unrouted.push(x.source + ':' + name);
  report.unrouted = [...new Set(report.unrouted)].sort();
}

// craft/INDEX.md maps the groups; craft/moc/<group>.md lists one line per document (recipes/_index.json). Generated on every full build.
if (!only && existsSync(join(recipeDir, '_index.json'))) {
  const cfg = JSON.parse(readFileSync(join(recipeDir, '_index.json'), 'utf8')), craft = join(HOME, 'craft');
  const titles = new Map();
  for (const rf of recipes) { try { const r = JSON.parse(readFileSync(join(recipeDir, rf), 'utf8')); titles.set(r.file, r.title); } catch { /* reported above */ } }
  const docs = listDocs(craft);
  const titleOf = d => titles.get(d) || ((/^# (.+)$/m.exec(readFileSync(join(craft, d), 'utf8')) || [])[1] || d);
  const left = new Set(docs), GEN = '<!-- Generated by scripts/build-craft.mjs from craft/recipes/_index.json and the recipe titles. Not edited by hand. -->';
  const hub = [GEN, '# Craft index', '', cfg.intro, ''], maps = new Map();
  const emit = (title, steps, list) => {
    if (!list.length) return;
    const id = title.replace(/\(.*?\)/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 4).join('-');
    hub.push(`- [[craft/moc/${id}|${title}]]${steps ? ` (steps ${steps})` : ''}`);
    maps.set(id + '.md', [GEN, `# ${title}`, '', 'Up: [[craft/INDEX]]. Files are under `craft/`.', '', ...list.map(d => `- \`${d}\`: ${titleOf(d)}`)].join('\n') + '\n');
  };
  for (const g of cfg.groups) { const list = docs.filter(d => left.has(d) && g.match.some(m => new RegExp(m).test(d))); list.forEach(d => left.delete(d)); emit(g.title, g.steps, list); }
  emit('Other', '', [...left]);
  if (!flag('check')) {
    rmSync(join(craft, 'moc'), { recursive: true, force: true }); mkdirSync(join(craft, 'moc'), { recursive: true });
    for (const [f, text] of maps) writeFileSync(join(craft, 'moc', f), text);
    writeFileSync(join(craft, 'INDEX.md'), hub.join('\n') + '\n');
  }
}

for (const b of report.built) console.log(`${b.changed ? (flag('check') ? 'would write' : 'wrote      ') : 'unchanged  '} craft/${b.file}  (${b.lines} lines)`);
for (const f of report.files) if (f.changed) console.log(`${flag('check') ? 'would write' : 'wrote      '} ${f.file}  (${f.bytes} bytes, copied unchanged)`);
for (const f of report.failed) { console.log(`FAILED      ${f.recipe}`); for (const e of f.errors) console.log('    - ' + e); }
if (report.unrouted.length) console.log(`\n${report.unrouted.length} upstream skills are in no recipe and not in recipes/_ignored.json:\n  ` + report.unrouted.join(', '));
console.log(`\n${report.built.length} built, ${report.built.filter(b => b.changed).length} changed, ${report.failed.length} failed.`);
if (opt('report')) writeFileSync(opt('report'), JSON.stringify(report, null, 2) + '\n');
process.exit(report.failed.length ? 1 : 0);
