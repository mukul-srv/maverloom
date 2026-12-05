// The craft reference as an Obsidian vault: a large document becomes a small map of its sections (same file name, so every
// reference to it still resolves) plus one note per section. Used by build-craft.mjs and check-craft.mjs.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const MIN_BYTES = 8000, MIN_SECTIONS = 3;      // below this a second read costs more than it saves
// One flat folder per document: craft/EFFECTS.md and craft/effects/ would collide on a case-insensitive disk.
export const noteDir = rel => 'notes/' + rel.replace(/\.md$/, '').replace(/\//g, '--');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'section';

// Every document of the reference: not the section notes, the maps in moc/, the recipes, INDEX or NOTICE.
export function listDocs(craft) {
  const all = readdirSync(craft, { recursive: true }).map(p => String(p).replace(/\\/g, '/'))
    .filter(p => p.endsWith('.md') && !/^(recipes|moc|notes)\/|^_|^(INDEX|NOTICE)\.md$/.test(p));
  return all.sort();
}

// text of a document -> { main, notes: [{ path, text }] }. rel is the path under craft/, e.g. "GSAP-CORE.md".
export function splitDoc(rel, text) {
  const lines = text.split('\n'), heads = []; let fence = null;
  lines.forEach((l, i) => {
    const f = /^\s*(```+|~~~+)/.exec(l);
    if (f) { if (!fence) fence = f[1]; else if (f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; return; }
    if (!fence && /^## /.test(l)) heads.push(i);
  });
  const body = heads.filter(i => lines[i] !== '## Contents');
  if (Buffer.byteLength(text) < MIN_BYTES || body.length < MIN_SECTIONS) return { main: text, notes: [] };

  const base = rel.replace(/\.md$/, ''), name = base.split('/').pop().toLowerCase(), when = new Map();
  for (const m of text.slice(0, text.indexOf('\n' + lines[body[0]] + '\n')).matchAll(/^- \[(.+?)\]\(#[^)]*\)(?::\s*(.+))?$/gm)) when.set(m[1], m[2] || '');
  const used = new Set(), notes = [], links = [];
  body.forEach((at, n) => {
    const title = lines[at].slice(3).trim();
    let s = slug(title); for (let k = 2; used.has(s); k++) s = `${slug(title)}-${k}`; used.add(s);
    const section = lines.slice(at, body[n + 1] ?? lines.length).join('\n').trimEnd();
    const w = when.get(title) || '';
    notes.push({ path: `${noteDir(rel)}/${s}.md`, text: `---\ntags: [craft, ${name}]\nsummary: ${JSON.stringify(w || title)}\n---\nUp: [[craft/${base}]]\n\n${section}\n` });
    links.push(`- [[craft/${noteDir(rel)}/${s}|${title.replace(/[[\]|]/g, '')}]] (${Math.max(1, Math.round(section.length / 4000))}k)${w ? ': ' + w : ''}`);
  });
  const head = lines.slice(0, heads[0]).join('\n').replace('Read the section you need, not the whole file.', `Read only the note you need: \`craft/<link>.md\`.`).trimEnd();
  return { main: `${head}\n\n## Contents\n\n${links.join('\n')}\n`, notes };
}

// Write a document and its section notes under craft/. Returns true when anything differs from disk.
export function writeDoc(craft, rel, text, dry = false) {
  const { main, notes } = splitDoc(rel, text), dir = join(craft, noteDir(rel));
  const files = [{ path: rel, text: main }, ...notes];
  const old = existsSync(dir) ? readdirSync(dir).map(f => `${noteDir(rel)}/${f}`) : [];
  const changed = files.some(f => !existsSync(join(craft, f.path)) || readFileSync(join(craft, f.path), 'utf8') !== f.text) || old.some(p => !notes.some(n => n.path === p));
  if (changed && !dry) {
    rmSync(dir, { recursive: true, force: true });
    for (const f of files) { mkdirSync(dirname(join(craft, f.path)), { recursive: true }); writeFileSync(join(craft, f.path), f.text); }
  }
  return changed;
}
