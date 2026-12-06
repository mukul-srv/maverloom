#!/usr/bin/env node
// lottie-find: find, vet, recolour and preview small Lottie animations from LottieFiles for micro-interactions
// (a success tick, a like, a toggle, a loader, an empty state). Zero npm dependencies. Node 18+ (built-in fetch).
//
//   node scripts/lottie-find.mjs search "<words>" [--limit 12] [--json]
//       Searches the public LottieFiles GraphQL endpoint (no key). One compact row per result: index, id, name, author, page URL,
//       downloads, file size when known. --json prints the raw nodes. Exit 1 with a message when offline or the API changed.
//   node scripts/lottie-find.mjs get <page url | json url | id> --out <project>/assets/third-party/lottiefiles [--name success-tick] [--force]
//       Downloads one animation into its own new folder <out>/<name>/: <name>.json, SOURCE.json (name, author as given by the API,
//       page URL, JSON URL, licence, licence URL, date, sha256, inspect summary) and LICENSE.txt (the licence text, verbatim).
//       Refuses to overwrite an existing folder without --force. Refuses a file that inspect rejects (override: --keep-rejected).
//   node scripts/lottie-find.mjs inspect <file.json> [--json]
//       Validates that the file is Lottie and reports size, dimensions, frame rate, duration, layers, flags and the colour palette.
//       Exit 0 ok or usable with care, 2 reject, 1 not a Lottie file.
//   node scripts/lottie-find.mjs recolor <file.json> --map "#old=#new,#old2=#new2" [--out file.json]   (or --mono "#hex")
//       Rewrites colours only (fills, strokes, gradient stops, solid layers). Default output: <file>.recolor.json beside the input;
//       pass --out with the input path to change a file in place.
//   node scripts/lottie-find.mjs preview <file.json> [--out preview.html] [--player <path to lottie_light.min.js>]
//       Writes one self-contained test page (animation inlined, no remote scripts) that loads the vendored light player.
//
// Licence. Free public animations are under the Lottie Simple License (https://lottiefiles.com/page/license, Copyright (c) 2021
// Design Barn Inc.): free to use and modify, including commercially, provided the licence terms travel with any distribution of the
// files, and not for building a competing service. `get` writes the exact licence text (LICENSE_TEXT below) beside every download.
// Keep that folder with the file when you ship it.
//
// Safety rules. Network: only the LottieFiles GraphQL endpoint and https asset URLs on *.lottiefiles.com (checked on every redirect
// hop); requests carry generic search words and the User-Agent "maverloom-lottie-find", nothing about this machine or any project.
// Downloads are untrusted data: capped at 1.5 MB, parsed as JSON only, never executed and never eval'd. Lottie expressions are
// JavaScript for the full player; inspect flags them, and the vendored light player ignores them.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
process.stdout.on('error', e => { if (e.code !== 'EPIPE') throw e; process.exit(0); }); // a reader like grep -q closes the pipe early

const ENDPOINT = 'https://graphql.lottiefiles.com/2022-08';
const UA = 'maverloom-lottie-find';
const MAX_BYTES = 1.5 * 1024 * 1024;
const LICENSE_NAME = 'Lottie Simple License';
const LICENSE_URL = 'https://lottiefiles.com/page/license';
// Exact text of the licence as published at LICENSE_URL on 2026-12-01 (title line, copyright line, and the three paragraphs).
const LICENSE_TEXT = [
  "Lottie Simple License (FL 9.13.21)",
  "Copyright © 2021 Design Barn Inc.",
  "Permission is hereby granted, free of charge, to any person obtaining a copy of the public animation files available for download at the LottieFiles site (“Files”) to download, reproduce, modify, publish, distribute, publicly display, and publicly digitally perform such Files, including for commercial purposes, provided that any display, publication, performance, or distribution of Files must contain (and be subject to) the same terms and conditions of this license. Modifications to Files are deemed derivative works and must also be expressly distributed under the same terms and conditions of this license. You may not purport to impose any additional or different terms or conditions on, or apply any technical measures that restrict exercise of, the rights granted under this license. This license does not include the right to collect or compile Files from LottieFiles to replicate or develop a similar or competing service.",
  "Use of Files without attributing the creator(s) of the Files is permitted under this license, though attribution is strongly encouraged. If attributions are included, such attributions should be visible to the end user.",
  "FILES ARE PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. EXCEPT TO THE EXTENT REQUIRED BY APPLICABLE LAW, IN NO EVENT WILL THE CREATOR(S) OF FILES OR DESIGN BARN, INC. BE LIABLE ON ANY LEGAL THEORY FOR ANY SPECIAL, INCIDENTAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES ARISING OUT OF THIS LICENSE OR THE USE OF SUCH FILES.",
].join('\n');

class Fail extends Error { constructor(msg, code = 1) { super(msg); this.code = code; } }
const out = s => process.stdout.write(s + '\n');

// ---------- args ----------
const VALUE_FLAGS = new Set(['limit', 'out', 'name', 'map', 'mono', 'player']);
function parseArgs(list) {
  const pos = [], flags = {};
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (a.startsWith('--')) { const k = a.slice(2); if (VALUE_FLAGS.has(k)) { flags[k] = list[++i]; if (flags[k] === undefined) throw new Fail(`--${k} needs a value`); } else flags[k] = true; }
    else pos.push(a);
  }
  return { pos, flags };
}

// ---------- network ----------
const hostOk = u => { try { const x = new URL(u); return x.protocol === 'https:' && (x.hostname === 'lottiefiles.com' || x.hostname.endsWith('.lottiefiles.com')); } catch { return false; } };
const offline = e => new Fail(`could not reach LottieFiles (${e.cause?.code || e.name || 'network error'}). Check the connection and try again.`);

async function gql(query, variables) {
  let res;
  try {
    res = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': UA, accept: 'application/json' }, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(20000) });
  } catch (e) { throw offline(e); }
  if (!res.ok) throw new Fail(`LottieFiles API answered HTTP ${res.status}. It may be down or have changed.`);
  let body;
  try { body = await res.json(); } catch { throw new Fail('LottieFiles API returned something that is not JSON. The API may have changed.'); }
  if (body.errors?.length) throw new Fail('LottieFiles API rejected the query: ' + body.errors.map(e => e.message).join('; ').slice(0, 300) + '. The API shape may have changed.');
  if (!body.data) throw new Fail('LottieFiles API returned no data. The API shape may have changed.');
  return body.data;
}

// Fields are checked by introspection before use; a missing optional field is dropped, not fatal.
let fieldCache = null;
async function nodeSelection() {
  if (fieldCache) return fieldCache;
  const names = async type => { try { const d = await gql(`{ __type(name:"${type}"){ fields{ name } } }`); return new Set((d.__type?.fields || []).map(f => f.name)); } catch (e) { if (e instanceof Fail && /reach|HTTP/.test(e.message)) throw e; return new Set(); } };
  const have = await names('PublicAnimation');
  const want = ['id', 'name', 'slug', 'url', 'jsonUrl', 'lottieFileSize', 'downloads', 'likesCount', 'frameRate', 'bgColor'];
  const core = ['id', 'name', 'url', 'jsonUrl'];
  const pick = have.size ? want.filter(f => have.has(f)) : core;
  for (const c of core) if (!pick.includes(c)) throw new Fail(`LottieFiles API no longer exposes the field "${c}" on public animations. The API shape changed; update scripts/lottie-find.mjs.`);
  let sel = pick.join(' ');
  if (have.has('createdBy')) {
    const u = await names('User');
    const sub = ['username', 'firstName'].filter(f => u.has(f));
    if (sub.length) sel += ` createdBy{ ${sub.join(' ')} }`;
  }
  return (fieldCache = sel);
}

async function searchAnimations(q, n) {
  const words = String(q).replace(/[^\p{L}\p{N} _'-]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (!words) throw new Fail('give a few plain search words, for example: search "success check"');
  const sel = await nodeSelection();
  const d = await gql(`query($q:String!,$n:Int){ searchPublicAnimations(query:$q, first:$n){ totalCount edges{ node{ ${sel} } } } }`, { q: words, n });
  const conn = d.searchPublicAnimations;
  if (!conn || !Array.isArray(conn.edges)) throw new Fail('LottieFiles search returned an unexpected shape. The API may have changed.');
  return { total: conn.totalCount, nodes: conn.edges.map(e => e.node).filter(Boolean) };
}

async function byId(id) {
  const sel = await nodeSelection();
  const d = await gql(`query($id:Int!){ publicAnimation(id:$id){ ${sel} } }`, { id: Number(id) });
  return d.publicAnimation || null;
}

async function download(url) {
  let cur = url;
  for (let hop = 0; hop < 4; hop++) {
    if (!hostOk(cur)) throw new Fail(`refusing to download from ${cur}: only https://*.lottiefiles.com is allowed`);
    let res;
    try { res = await fetch(cur, { headers: { 'user-agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(30000) }); } catch (e) { throw offline(e); }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) { cur = new URL(res.headers.get('location'), cur).href; continue; }
    if (!res.ok) throw new Fail(`download failed: HTTP ${res.status} for ${cur}`);
    const len = Number(res.headers.get('content-length') || 0);
    if (len > MAX_BYTES) throw new Fail(`refusing a ${(len / 1024).toFixed(0)} kB file: the limit is 1.5 MB`);
    const chunks = []; let total = 0;
    for await (const c of res.body) { total += c.length; if (total > MAX_BYTES) throw new Fail('refusing a download over 1.5 MB'); chunks.push(c); }
    return Buffer.concat(chunks);
  }
  throw new Fail('too many redirects');
}

// ---------- lottie helpers ----------
const TYPE_NAMES = { 0: 'precomp', 1: 'solid', 2: 'image', 3: 'null', 4: 'shape', 5: 'text', 6: 'audio', 13: 'camera' };
const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0')).join('');
const parseHex = s => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(s || '').trim());
  if (!m) throw new Fail(`not a hex colour: "${s}" (use #rgb or #rrggbb)`);
  let h = m[1]; if (h.length === 3) h = [...h].map(c => c + c).join('');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
};
const isNum = v => typeof v === 'number' && Number.isFinite(v);

function isLottie(j) {
  return j && typeof j === 'object' && !Array.isArray(j) && ['v', 'fr', 'ip', 'op', 'w', 'h'].every(k => k in j) && isNum(j.fr) && isNum(j.ip) && isNum(j.op) && isNum(j.w) && isNum(j.h) && Array.isArray(j.layers);
}

// Every colour slot in the file as { arr, i }: the rgb triple lives at arr[i], arr[i+1], arr[i+2]. Solid-layer colours (sc) are { obj, key }.
function colourRefs(j) {
  const refs = [];
  const addProp = prop => {
    if (!prop || typeof prop !== 'object') return;
    const k = prop.k;
    if (Array.isArray(k) && k.length && typeof k[0] === 'object' && k[0] !== null && !Array.isArray(k[0])) {
      for (const kf of k) for (const a of [kf.s, kf.e]) if (Array.isArray(a) && a.length >= 3 && a.slice(0, 3).every(isNum)) refs.push({ arr: a, i: 0 });
    } else if (Array.isArray(k) && k.length >= 3 && k.slice(0, 3).every(isNum)) refs.push({ arr: k, i: 0 });
  };
  const addGradient = (g, count) => {
    const stopsOf = (arr) => { for (let s = 0; s < count && s * 4 + 3 < arr.length; s++) refs.push({ arr, i: s * 4 + 1 }); };
    const k = g?.k?.k;
    if (Array.isArray(k) && k.length && typeof k[0] === 'object' && k[0] !== null) { for (const kf of k) for (const a of [kf.s, kf.e]) if (Array.isArray(a)) stopsOf(a); }
    else if (Array.isArray(k)) stopsOf(k);
  };
  const walk = o => {
    if (Array.isArray(o)) { for (const x of o) walk(x); return; }
    if (!o || typeof o !== 'object') return;
    if ((o.ty === 'fl' || o.ty === 'st') && o.c) addProp(o.c);
    else if ((o.ty === 'gf' || o.ty === 'gs') && o.g && isNum(o.g.p)) addGradient(o.g, o.g.p);
    if (o.ty === 1 && typeof o.sc === 'string' && /^#[0-9a-f]{6}$/i.test(o.sc)) refs.push({ obj: o, key: 'sc' });
    for (const k of Object.keys(o)) { const v = o[k]; if (v && typeof v === 'object') walk(v); }
  };
  walk(j);
  return refs;
}
const refRgb = r => (r.obj ? parseHex(r.obj[r.key]) : [r.arr[r.i], r.arr[r.i + 1], r.arr[r.i + 2]]);
const refSet = (r, rgb) => { if (r.obj) r.obj[r.key] = hex(...rgb); else { r.arr[r.i] = +rgb[0].toFixed(6); r.arr[r.i + 1] = +rgb[1].toFixed(6); r.arr[r.i + 2] = +rgb[2].toFixed(6); } };

function analyze(j, bytes) {
  const layersAll = [];
  const collect = ls => { for (const l of ls || []) layersAll.push(l); };
  collect(j.layers);
  for (const a of j.assets || []) collect(a.layers);
  const types = {};
  for (const l of layersAll) { const n = TYPE_NAMES[l.ty] || 'type ' + l.ty; types[n] = (types[n] || 0) + 1; }

  let expressions = 0, urls = 0, effects = 0, mattes = 0, threeD = 0, blend = 0, textLayers = 0;
  const walk = o => {
    if (Array.isArray(o)) { for (const x of o) walk(x); return; }
    if (!o || typeof o !== 'object') { if (typeof o === 'string' && /https?:\/\//i.test(o)) urls++; return; }
    if ('k' in o && typeof o.x === 'string' && o.x.trim()) expressions++;
    for (const k of Object.keys(o)) walk(o[k]);
  };
  walk(j);
  for (const l of layersAll) {
    if (Array.isArray(l.ef) && l.ef.length) effects += l.ef.length;
    if (l.tt || l.td) mattes++;
    if (l.ddd === 1) threeD++;
    if (l.bm) blend++;
    if (l.ty === 5) textLayers++;
  }
  let rasterCount = 0, rasterBytes = 0, rasterRefs = 0;
  for (const a of j.assets || []) {
    if (a.layers || a.p === undefined) continue;
    rasterCount++;
    if (typeof a.p === 'string' && a.p.startsWith('data:')) rasterBytes += Math.round((a.p.length - a.p.indexOf(',') - 1) * 0.75);
    else rasterRefs++;
  }
  const fonts = (j.fonts?.list || []).length;

  const counts = new Map();
  for (const r of colourRefs(j)) { const h = hex(...refRgb(r)); counts.set(h, (counts.get(h) || 0) + 1); }
  const palette = [...counts].map(([h, n]) => ({ hex: h, uses: n })).sort((a, b) => b.uses - a.uses || a.hex.localeCompare(b.hex));

  const duration = (j.op - j.ip) / (j.fr || 1);
  const kB = bytes / 1000;
  const flags = [];
  if (expressions) flags.push(`has expressions (${expressions}): use only with the light player, which ignores them, or reject`);
  if (rasterCount) flags.push(`embedded raster images: ${rasterCount} (${(rasterBytes / 1000).toFixed(1)} kB embedded${rasterRefs ? `, ${rasterRefs} by file reference` : ''})`);
  if (urls) flags.push(`external references: ${urls} http(s) URL${urls > 1 ? 's' : ''} in the file`);
  if (textLayers || fonts) flags.push(`text layers needing fonts: ${textLayers} layer${textLayers === 1 ? '' : 's'}, ${fonts} font${fonts === 1 ? '' : 's'}`);
  if (effects) flags.push(`layer effects: ${effects} (the SVG light renderer may not draw them)`);
  if (mattes) flags.push(`track mattes: ${mattes} layer${mattes > 1 ? 's' : ''} (SVG renders them, check the result)`);
  if (threeD) flags.push(`3D layers: ${threeD} (not supported by the SVG renderer)`);
  if (blend) flags.push(`blend modes: ${blend} layer${blend > 1 ? 's' : ''} (the SVG renderer may ignore them)`);

  const reject = [], care = [];
  if (urls) reject.push('external references');
  if (rasterBytes > 200 * 1000) reject.push(`embedded rasters over 200 kB (${(rasterBytes / 1000).toFixed(0)} kB)`);
  if (kB >= 80) care.push(`${kB.toFixed(1)} kB (80 kB or more)`);
  if (rasterCount) care.push('raster images');
  if (expressions) care.push('expressions');
  if (duration >= 3) care.push(`duration ${duration.toFixed(2)} s (3 s or more)`);
  if (textLayers || fonts) care.push('text needing fonts');
  if (effects || threeD) care.push('effects or 3D the light renderer may not draw');
  const verdict = reject.length ? 'reject' : care.length ? 'care' : 'ok';
  const verdictLine = reject.length ? `reject: ${reject.join('; ')}` : care.length ? `usable with care: ${care.join('; ')}` : 'ok for a micro-interaction';
  return {
    name: j.nm || null, sizeKB: +kB.toFixed(1), width: j.w, height: j.h, frameRate: j.fr, frames: j.op - j.ip, durationSeconds: +duration.toFixed(2),
    layers: j.layers.length, layersIncludingPrecomps: layersAll.length, layerTypes: types,
    expressions, rasterImages: rasterCount, rasterBytes, externalReferences: urls, textLayers, fonts, effects, mattes, threeD, blendModes: blend,
    flags, palette, verdict, verdictLine,
  };
}

function printInspect(a, file) {
  out(`${file ? file + '\n' : ''}  size        ${a.sizeKB} kB`);
  out(`  dimensions  ${a.width} x ${a.height}`);
  out(`  frame rate  ${a.frameRate} fps`);
  out(`  duration    ${a.durationSeconds} s (${a.frames} frames)`);
  out(`  layers      ${a.layers} (${a.layersIncludingPrecomps} including precomps): ${Object.entries(a.layerTypes).map(([k, v]) => `${v} ${k}`).join(', ') || 'none'}`);
  out(`  flags       ${a.flags.length ? '' : 'none'}`);
  for (const f of a.flags) out(`    - ${f}`);
  out(`  palette     ${a.palette.length ? a.palette.map(p => `${p.hex} x${p.uses}`).join('  ') : 'no solid colours found'}`);
  out(`  verdict     ${a.verdictLine}`);
}
const exitFor = a => (a.verdict === 'reject' ? 2 : 0);

function readLottieFile(file) {
  if (!file) throw new Fail('give the path of a Lottie .json file');
  if (!existsSync(file)) throw new Fail(`no such file: ${file}`);
  const buf = readFileSync(file);
  let j;
  try { j = JSON.parse(buf.toString('utf8')); } catch { throw new Fail(`${file} is not valid JSON (a .lottie zip file is not supported: use the JSON version)`); }
  if (!isLottie(j)) throw new Fail(`${file} is not a Lottie file (needs v, fr, ip, op, w, h and a layers array)`);
  return { j, bytes: buf.length };
}

const slug = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

// ---------- commands ----------
async function cmdSearch({ pos, flags }) {
  const q = pos.join(' ');
  const n = Math.max(1, Math.min(50, parseInt(flags.limit, 10) || 12));
  const { total, nodes } = await searchAnimations(q, n);
  if (flags.json) { out(JSON.stringify(nodes, null, 2)); return 0; }
  if (!nodes.length) { out(`no results for "${q}". Try other plain words (for example the object and the action).`); return 0; }
  out(`${nodes.length} of ${total ?? '?'} results for "${q}"`);
  nodes.forEach((x, i) => {
    const who = x.createdBy ? (x.createdBy.firstName || x.createdBy.username || '?') : 'unknown';
    const size = isNum(x.lottieFileSize) ? (x.lottieFileSize / 1000).toFixed(1) + ' kB' : 'size unknown';
    out(`${String(i + 1).padStart(2)}. [${x.id}] ${String(x.name || '').trim() || '(unnamed)'} | by ${who} | ${x.url} | ${x.downloads ?? '?'} downloads | ${size}`);
  });
  return 0;
}

async function resolveTarget(arg) {
  if (/^\d+$/.test(arg)) {
    const node = await byId(arg);
    if (!node) throw new Fail(`no public animation with id ${arg}`);
    return node;
  }
  let u;
  try { u = new URL(arg); } catch { throw new Fail('give a lottiefiles.com animation page URL, a JSON URL on *.lottiefiles.com, or a numeric id from a search'); }
  if (!hostOk(u.href)) throw new Fail('only https://lottiefiles.com and *.lottiefiles.com URLs are accepted');
  if (/\.json$/i.test(u.pathname)) return { jsonUrl: u.href };
  if (/\.lottie$/i.test(u.pathname)) throw new Fail('a .lottie (dotLottie) file is not supported: use the JSON URL (search --json shows jsonUrl)');
  const m = /\/animations\/(.+)$/.exec(u.pathname);
  if (!m) throw new Fail('that URL is neither an /animations/ page nor a .json asset');
  const parts = m[1].replace(/\/$/, '').split('-');
  const page = u.origin + u.pathname.replace(/\/$/, '');
  const hash = parts[parts.length - 1];
  if (/^[A-Za-z0-9]{6,16}$/.test(hash)) {
    try {
      const sel = await nodeSelection();
      const d = await gql(`query($h:String!){ publicAnimationByHash(hash:$h){ ${sel} } }`, { h: hash });
      if (d.publicAnimationByHash && String(d.publicAnimationByHash.url || '').replace(/\/$/, '') === page) return d.publicAnimationByHash;
    } catch (e) { if (!(e instanceof Fail) || /reach/.test(e.message)) throw e; }
  }
  const words = parts.slice(0, -1).join(' ') || parts.join(' ');
  const { nodes } = await searchAnimations(words, 30);
  const hit = nodes.find(n => String(n.url || '').replace(/\/$/, '') === page);
  if (!hit) throw new Fail(`could not find that page through search ("${words}"). Pass its JSON URL instead (search --json shows jsonUrl).`);
  return hit;
}

async function cmdGet({ pos, flags }) {
  if (!pos[0] || !flags.out) throw new Fail('usage: get <animation url | json url | id> --out <dir> [--name success-tick] [--force]');
  const node = await resolveTarget(pos[0]);
  if (!node.jsonUrl) throw new Fail('this animation has no JSON URL (it may be dotLottie only)');
  const name = slug(flags.name || node.name || basename(new URL(node.jsonUrl).pathname, '.json'));
  if (!name) throw new Fail('could not make a folder name: pass --name');
  const dir = resolve(flags.out, name);
  if (existsSync(dir) && !flags.force) throw new Fail(`${dir} already exists. Pick another --name or pass --force to overwrite it.`);
  const buf = await download(node.jsonUrl);
  let j;
  try { j = JSON.parse(buf.toString('utf8')); } catch { throw new Fail('the download is not JSON'); }
  if (!isLottie(j)) throw new Fail('the download is not a Lottie file');
  const a = analyze(j, buf.length);
  printInspect(a, node.jsonUrl);
  if (a.verdict === 'reject' && !flags['keep-rejected']) { out('not saved (rejected). Pass --keep-rejected to save it anyway.'); return 2; }
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, name + '.json'), buf);
  const fetched = new Date().toISOString().slice(0, 10);
  const source = {
    name: node.name ? String(node.name).trim() : null,
    author: node.createdBy || null,
    pageUrl: node.url || null,
    jsonUrl: node.jsonUrl,
    licence: LICENSE_NAME, licenceUrl: LICENSE_URL,
    fetched, sha256: createHash('sha256').update(buf).digest('hex'),
    inspect: a,
  };
  writeFileSync(join(dir, 'SOURCE.json'), JSON.stringify(source, null, 2) + '\n');
  writeFileSync(join(dir, 'LICENSE.txt'), `${LICENSE_TEXT}\n\n---\nThis licence text applies to the animation file "${name}.json" in this folder (details in SOURCE.json). It was retrieved from ${LICENSE_URL} and must stay with the file when it is distributed.\n`);
  out(`saved ${dir}${sep}  (${name}.json, SOURCE.json, LICENSE.txt)`);
  return exitFor(a);
}

async function cmdInspect({ pos, flags }) {
  const { j, bytes } = readLottieFile(pos[0]);
  const a = analyze(j, bytes);
  if (flags.json) out(JSON.stringify(a, null, 2)); else printInspect(a, pos[0]);
  return exitFor(a);
}

async function cmdRecolor({ pos, flags }) {
  const { j } = readLottieFile(pos[0]);
  if (!flags.map && !flags.mono) throw new Fail('give --map "#old=#new,#old2=#new2" or --mono "#hex"');
  const refs = colourRefs(j);
  const TOL = 0.012;
  const close = (a, b) => a.every((v, i) => Math.abs(v - b[i]) <= TOL);
  const report = [];
  if (flags.mono) {
    const to = parseHex(flags.mono);
    for (const r of refs) refSet(r, to);
    report.push(`all colours -> ${hex(...to)}: ${refs.length} value${refs.length === 1 ? '' : 's'} set`);
  } else {
    const maps = String(flags.map).split(',').map(s => s.trim()).filter(Boolean).map(p => {
      const [a, b] = p.split('=');
      if (!a || !b) throw new Fail(`bad mapping "${p}": use #old=#new`);
      return { label: `${a.trim()} -> ${b.trim()}`, from: parseHex(a), to: parseHex(b), n: 0 };
    });
    const plan = refs.map(r => { const rgb = refRgb(r); return { r, m: maps.find(m => close(rgb, m.from)) }; });   // decided on the original values, so mappings never chain
    for (const { r, m } of plan) if (m) { refSet(r, m.to); m.n++; }
    for (const m of maps) report.push(m.n ? `${m.label}: ${m.n} value${m.n === 1 ? '' : 's'} changed` : `${m.label}: matched nothing`);
  }
  const target = flags.out ? resolve(flags.out) : resolve(pos[0]).replace(/(\.json)?$/i, '.recolor.json');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, JSON.stringify(j));
  for (const l of report) out(l);
  out(`wrote ${target}`);
  return 0;
}

function playerUrlFor(htmlDir, flagPlayer) {
  const home = process.env.MAVERLOOM_HOME || join(homedir(), '.maverloom');
  const p = resolve(flagPlayer || join(home, 'vendor', 'lottie', 'lottie_light.min.js'));
  if (!existsSync(p)) return null;
  const rel = relative(htmlDir, p);
  return !rel || isAbsolute(rel) ? pathToFileURL(p).href : rel.split(sep).join('/');
}

async function cmdPreview({ pos, flags }) {
  const { j } = readLottieFile(pos[0]);
  const target = resolve(flags.out || resolve(pos[0]).replace(/(\.json)?$/i, '.preview.html'));
  mkdirSync(dirname(target), { recursive: true });
  const player = playerUrlFor(dirname(target), flags.player);
  const data = JSON.stringify(j).split('<').join(String.fromCharCode(92) + 'u003c');
  const title = String(j.nm || basename(pos[0])).replace(/[<>&"]/g, '');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lottie preview: ${title}</title>
<style>
body{margin:0;font:14px/1.4 system-ui,sans-serif;background:#f4f4f2;color:#1a1a1a}
header{padding:16px 20px;display:flex;gap:8px;flex-wrap:wrap;align-items:center}
h1{font-size:15px;margin:0 12px 0 0}
button{font:inherit;padding:6px 12px;border:1px solid #888;background:#fff;color:#111;border-radius:6px;cursor:pointer}
.msg{margin:0 20px;padding:10px 12px;background:#fff3cd;border:1px solid #d6b656;border-radius:6px;display:none}
.row{display:grid;grid-template-columns:1fr 1fr}
.panel{padding:24px 20px;display:flex;gap:28px;align-items:center;justify-content:center;flex-wrap:wrap}
.light{background:#fff}.dark{background:#161616;color:#eee}
.cell{text-align:center;font-size:12px}.cell div{margin:0 auto 6px}
</style></head><body>
<header><h1>${title}</h1>
<button id="once">Play once</button><button id="loop">Loop</button><button id="still">Reduced motion (static last frame)</button><button id="stop">Stop</button></header>
<p class="msg" id="msg"></p>
<div class="row"><div class="panel light" id="light"></div><div class="panel dark" id="dark"></div></div>
<script type="application/json" id="data">${data}</script>
${player ? `<script src="${player}" onerror="document.getElementById('msg').style.display='block';document.getElementById('msg').textContent='The player file could not be loaded from ${player.replace(/'/g, '')}. Run: maverloom vendor'"></script>` : ''}
<script>
(function(){
var msg=document.getElementById('msg');
if(!window.lottie){msg.style.display='block';msg.textContent='The Lottie player is not available. Run: maverloom vendor (it installs lottie_light.min.js into ~/.maverloom/vendor/lottie), then regenerate this page.';return;}
var data=JSON.parse(document.getElementById('data').textContent),anims=[];
[48,96,192].forEach(function(px){['light','dark'].forEach(function(t){
  var cell=document.createElement('div');cell.className='cell';
  var box=document.createElement('div');box.style.width=box.style.height=px+'px';
  cell.appendChild(box);cell.appendChild(document.createTextNode(px+' px'));document.getElementById(t).appendChild(cell);
  anims.push(lottie.loadAnimation({container:box,renderer:'svg',loop:false,autoplay:false,animationData:JSON.parse(JSON.stringify(data))}));
});});
function each(f){anims.forEach(f)}
document.getElementById('once').onclick=function(){each(function(a){a.loop=false;a.goToAndPlay(0,true)})};
document.getElementById('loop').onclick=function(){each(function(a){a.loop=true;a.goToAndPlay(0,true)})};
document.getElementById('still').onclick=function(){each(function(a){a.loop=false;a.goToAndStop(Math.max(0,a.totalFrames-1),true)})};
document.getElementById('stop').onclick=function(){each(function(a){a.stop()})};
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){document.getElementById('still').click();}
})();
</script></body></html>
`;
  writeFileSync(target, html);
  out(`wrote ${target}`);
  out(player ? `player: ${player}` : 'player not found: the page will say so. Run: maverloom vendor, then preview again.');
  return 0;
}

const HELP = `lottie-find: search, vet, recolour and preview LottieFiles animations for micro-interactions

  node scripts/lottie-find.mjs search "<words>" [--limit 12] [--json]
  node scripts/lottie-find.mjs get <page url | json url | id> --out <dir> [--name success-tick] [--force] [--keep-rejected]
  node scripts/lottie-find.mjs inspect <file.json> [--json]
  node scripts/lottie-find.mjs recolor <file.json> --map "#old=#new,#old2=#new2" [--out file.json]
  node scripts/lottie-find.mjs recolor <file.json> --mono "#hex" [--out file.json]
  node scripts/lottie-find.mjs preview <file.json> [--out preview.html] [--player <lottie_light.min.js>]

Exit codes: 0 ok (or usable with care), 1 error or not a Lottie file, 2 rejected.
Only generic search words are sent to LottieFiles. Downloads go to <out>/<name>/ with SOURCE.json and LICENSE.txt (${LICENSE_NAME}, ${LICENSE_URL}).`;

const commands = { search: cmdSearch, get: cmdGet, inspect: cmdInspect, recolor: cmdRecolor, preview: cmdPreview };
const [cmd, ...rest] = process.argv.slice(2);
if (!cmd || cmd === '--help' || cmd === '-h' || cmd === 'help') { out(HELP); process.exit(cmd ? 0 : 1); }
if (!commands[cmd]) { console.error(`lottie-find: unknown command "${cmd}"\n\n${HELP}`); process.exit(1); }
try {
  const a = parseArgs(rest);
  if (a.flags.help) { out(HELP); process.exit(0); }
  process.exitCode = await commands[cmd](a);
} catch (e) {
  console.error('lottie-find: ' + (e instanceof Fail ? e.message : 'unexpected error: ' + (e && e.message)));
  process.exit(e instanceof Fail ? e.code : 1);
}
