#!/usr/bin/env node
// Copy lint: reads the words a visitor would see and reports residue, vague actions, unsupported proof and overused rhetorical habits.
// usage: node copy-lint.mjs <file.html | file.md | folder> [--json] [--extra words.json]
//   folder      every .html and .md below it (node_modules, vendor, _kit and dot folders are skipped); budgets apply per page
//   --json      machine-readable report on stdout
//   --extra     { "filler": [...], "vague": [...], "standins": [...], "placeholders": [...] } appended to the lists below (a profile's own words)
// FAIL  placeholder residue; template stand-in names; more than one h1 or an h1 over 12 words; a button or link whose whole label is a vague verb;
//       proof with no source (ratings, "trusted by N+", "N% faster", "#1", a quoted testimonial with a name) unless the element or an ancestor
//       carries data-assumed or data-source; any budgeted habit at more than double its budget plus one.
// WARN  over budget, per page: filler and self-praise words 0, contrast frames ("not X but Y", "more than just") 1, three-part headings 1,
//       two-fragment headings 1, exclamation marks 1, dashes as punctuation 0 (never fails); paragraphs over 70 words; card and list bodies over
//       30 words; more than two actions in the first section; the main action worded differently in the navigation, the first section and the close.
// INFO  total words, words per section, every element marked data-assumed (list these in the handoff).
// Exit code 1 on any FAIL, 2 on a usage error. No dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve, extname, relative } from 'node:path';

// ---- word lists (plain arrays so they are easy to extend) -----------------------------------------------------------------------
const FILLER = ['seamless', 'seamlessly', 'elevate', 'unleash', 'unlock', 'cutting-edge', 'game-changing', 'game changer', 'revolutionise', 'revolutionize', 'revolutionary',
  'effortless', 'effortlessly', 'robust', 'leverage', 'delve', 'tapestry', 'supercharge', 'empower', 'world-class', 'best-in-class', 'next-generation', 'next-gen',
  'state-of-the-art', 'innovative', 'synergy', 'holistic', 'bespoke', 'curated', 'reimagine', 'reimagined', 'transformative', 'unparalleled', 'unrivalled', 'unrivaled',
  'stunning', 'blazing fast', 'lightning fast', 'frictionless', 'turnkey', 'disruptive', 'passionate', 'journey', 'testament', 'realm', 'harness', 'streamline',
  'take it to the next level', 'in today\'s fast-paced world', 'look no further', 'one-stop shop'];
const VAGUE = ['learn more', 'read more', 'discover', 'discover more', 'explore', 'explore more', 'click here', 'get started', 'submit', 'more', 'here', 'see more', 'find out more', 'continue', 'go'];
const STANDINS = ['john doe', 'jane doe', 'john smith', 'jane smith', 'acme', 'acme inc', 'acme corp', 'foobar', 'foo bar', 'foo', 'baz', 'lorem', 'example company', 'your company', 'company name', 'your name', 'brand name'];
const PLACEHOLDERS = ['lorem ipsum', 'dolor sit amet', 'your text here', 'text goes here', 'placeholder text', '[placeholder]', 'insert text', 'coming soon text', 'headline goes here', 'tk tk'];
const BUDGET = { filler: 0, contrast: 1, triad: 1, fragments: 1, exclaim: 1, dash: 0 };
const LIMIT = { h1Words: 12, paragraph: 70, card: 30, firstSectionActions: 2 };

const argv = process.argv.slice(2);
const opt = f => { const i = argv.indexOf('--' + f); return i < 0 ? null : argv[i + 1]; };
const JSON_OUT = argv.includes('--json');
const target = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--extra');
if (!target || !existsSync(resolve(target))) { console.error('usage: node copy-lint.mjs <file.html | file.md | folder> [--json] [--extra words.json]'); process.exit(2); }
if (opt('extra')) {
  try { const x = JSON.parse(readFileSync(resolve(opt('extra')), 'utf8')); for (const [k, list] of [['filler', FILLER], ['vague', VAGUE], ['standins', STANDINS], ['placeholders', PLACEHOLDERS]]) if (Array.isArray(x[k])) list.push(...x[k].map(s => String(s).toLowerCase())); }
  catch (e) { console.error('copy-lint: cannot read --extra file: ' + e.message); process.exit(2); }
}

// ---- a small HTML reader: enough structure to know each text's element, ancestors and line ---------------------------------------
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'head', 'iframe', 'code', 'pre']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', rsquo: '\u2019', lsquo: '\u2018', ldquo: '\u201c', rdquo: '\u201d', copy: '\u00a9', middot: '\u00b7', times: '\u00d7', rarr: '\u2192', larr: '\u2190' };
const decode = s => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));
function parseHtml(src) {
  const root = { tag: 'root', attrs: {}, children: [], parent: null, line: 1 };
  let cur = root, i = 0, line = 1;
  const adv = to => { for (; i < to; i++) if (src.charCodeAt(i) === 10) line++; };
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt < 0) { cur.children.push({ text: decode(src.slice(i)), line }); break; }
    if (lt > i) { cur.children.push({ text: decode(src.slice(i, lt)), line }); adv(lt); }
    if (src.startsWith('<!--', i)) { const e = src.indexOf('-->', i + 4); adv(e < 0 ? src.length : e + 3); continue; }
    const m = /^<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/.exec(src.slice(i, i + 20000));
    if (!m) { adv(i + 1); continue; }
    const tag = m[2].toLowerCase(), startLine = line;
    adv(i + m[0].length);
    if (m[1]) { for (let n = cur; n !== root; n = n.parent) if (n.tag === tag) { cur = n.parent; break; } continue; }
    const attrs = {};
    for (const a of m[3].matchAll(/([^\s=/"']+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g)) attrs[a[1].toLowerCase()] = a[2] == null ? '' : decode(a[2].replace(/^["']|["']$/g, ''));
    const node = { tag, attrs, children: [], parent: cur, line: startLine };
    cur.children.push(node);
    if (SKIP.has(tag)) { const close = src.toLowerCase().indexOf('</' + tag, i); adv(close < 0 ? src.length : src.indexOf('>', close) + 1); continue; }
    if (!VOID.has(tag) && !/\/\s*$/.test(m[3])) cur = node;
  }
  return root;
}
// Markdown becomes the same tree: headings, paragraphs, list items, links.
function parseMd(src) {
  const root = { tag: 'root', attrs: {}, children: [], parent: null, line: 1 };
  let section = root, para = null, fence = false;
  const add = (tag, text, line, parent = section) => {
    const n = { tag, attrs: {}, children: [], parent, line }; parent.children.push(n);
    let last = 0;
    for (const l of text.matchAll(/\[([^\]]+)\]\([^)]*\)/g)) { if (l.index > last) n.children.push({ text: text.slice(last, l.index), line }); n.children.push({ tag: 'a', attrs: { href: '#' }, children: [{ text: l[1], line }], parent: n, line }); last = l.index + l[0].length; }
    if (last < text.length) n.children.push({ text: text.slice(last).replace(/[*_`]+/g, ''), line });
    return n;
  };
  src.split(/\r?\n/).forEach((raw, idx) => {
    const line = idx + 1, t = raw.trim();
    if (/^(```|~~~)/.test(t)) { fence = !fence; para = null; return; }
    if (fence) return;
    if (/^---+$/.test(t) && line === 1) return;
    const h = /^(#{1,6})\s+(.*)$/.exec(t);
    if (h) { if (h[1].length <= 2) { section = { tag: 'section', attrs: {}, children: [], parent: root, line }; root.children.push(section); } add('h' + h[1].length, h[2], line); para = null; return; }
    const li = /^([-*+]|\d+[.)])\s+(.*)$/.exec(t);
    if (li) { add('li', li[2], line); para = null; return; }
    if (!t || /^[|>]/.test(t) && !t.replace(/[|\-:\s>]/g, '')) { para = null; return; }
    if (para) para.children.push({ text: ' ' + t.replace(/[*_`]+/g, ''), line }); else para = add(/^>/.test(t) ? 'blockquote' : 'p', t.replace(/^>\s*/, ''), line);
  });
  return root;
}

// ---- lint one document -----------------------------------------------------------------------------------------------------------
const words = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'\u2019-]*/gu) || []);
const norm = s => s.replace(/\s+/g, ' ').trim();
const BLOCK = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'button', 'a', 'summary', 'label', 'blockquote', 'figcaption', 'td', 'th', 'dt', 'dd', 'q', 'cite', 'legend', 'caption']);
const SECTIONING = new Set(['section', 'header', 'footer', 'nav', 'article', 'aside', 'main']);
function lint(src, kind) {
  const root = kind === 'md' ? parseMd(src) : parseHtml(src);
  const fails = [], warns = [], blocks = [], assumed = [], sections = [];
  const hiddenEl = n => 'hidden' in n.attrs || n.attrs['aria-hidden'] === 'true' || /display\s*:\s*none|visibility\s*:\s*hidden/.test(n.attrs.style || '');
  const textOf = n => n.text != null ? n.text : SKIP.has(n.tag) || hiddenEl(n) ? '' : n.children.map(textOf).join(n.tag === 'br' ? ' ' : '');
  const up = (n, test) => { for (let p = n; p && p !== root; p = p.parent) if (test(p)) return p; return null; };
  const selOf = n => n.tag + (n.attrs.id ? '#' + n.attrs.id : '') + (n.attrs.class ? '.' + n.attrs.class.trim().split(/\s+/)[0] : '');
  const sourced = n => !!up(n, p => 'data-assumed' in p.attrs || 'data-source' in p.attrs);
  const sectionOf = n => up(n.parent || n, p => SECTIONING.has(p.tag) && p.tag !== 'main') || root;
  const isAction = n => n.tag === 'button' || n.attrs.role === 'button' || (n.tag === 'input' && /^(submit|button)$/.test(n.attrs.type || '')) || (n.tag === 'a' && /(^|[\s_-])(btn|button|cta)([\s_-]|$)/i.test(n.attrs.class || ''));
  (function walk(n, inBlock) {
    if (n.text != null) return;
    if (SKIP.has(n.tag) || hiddenEl(n)) return;
    if ('data-assumed' in n.attrs) assumed.push({ line: n.line, where: selOf(n), text: norm(textOf(n)).slice(0, 80), note: n.attrs['data-assumed'] });
    if (n.tag === 'input' && /^(submit|button)$/.test(n.attrs.type || '') && n.attrs.value) blocks.push({ node: n, tag: 'button', text: norm(n.attrs.value), line: n.line });
    const block = BLOCK.has(n.tag);
    if (block) { const t = norm(textOf(n)); if (t) blocks.push({ node: n, tag: n.tag, text: t, line: n.line }); }
    else if (!inBlock && n !== root) { const t = norm(n.children.filter(c => c.text != null).map(c => c.text).join(' ')); if (words(t).length) blocks.push({ node: n, tag: n.tag, text: t, line: n.line, loose: true }); }
    for (const c of n.children) walk(c, inBlock || block);
  })(root, false);

  const seen = new Set();
  const add = (list, rule, b, msg, text) => { const key = rule + '|' + msg + '|' + (text ?? b.text); if (seen.has(key)) return; seen.add(key); list.push({ rule, line: b.line, where: selOf(b.node), text: (text ?? b.text).slice(0, 90), message: msg }); };
  const count = { filler: [], contrast: [], triad: [], fragments: [], exclaim: [], dash: [] };
  const has = (text, phrase) => new RegExp('(^|[^\\p{L}\\p{N}])' + phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]+') + '($|[^\\p{L}\\p{N}])', 'iu').test(text);

  // leaf-most blocks only, so a sentence is judged once even when a list item wraps a paragraph
  const leaf = blocks.filter(b => !blocks.some(o => o !== b && up(o.node.parent, p => p === b.node) && !['a', 'button', 'q', 'cite'].includes(o.tag)));
  for (const b of leaf) {
    const t = b.text, low = t.toLowerCase();
    for (const p of PLACEHOLDERS) if (low.includes(p)) add(fails, 'placeholder', b, `placeholder text "${p}"`);
    if (/\b(TODO|FIXME|TBD|XXX)\b/.test(t)) add(fails, 'placeholder', b, 'unfinished marker left in the copy');
    for (const s of STANDINS) if (has(t, s)) add(fails, 'stand-in', b, `template stand-in "${s}"`);
    for (const f of FILLER) if (has(t, f)) count.filler.push({ b, text: f });
    const frames = t.match(/\bnot (?:just |only |merely |simply )?[^.,;!?]{1,40}?[,;]? but\b|\bmore than (?:just )?(?:a|an|another)\b|\b(?:isn['\u2019]t|is not|aren['\u2019]t|are not|wasn['\u2019]t|doesn['\u2019]t) just\b|\bnot just\b|\brather than\b|\binstead of\b/gi);
    if (frames) for (const f of frames) count.contrast.push({ b, text: f });
    for (const d of t.match(/\s[\u2014\u2013]\s|\p{L}\u2014\p{L}|\s--\s/gu) || []) count.dash.push({ b, text: d.trim() });
    for (let k = 0; k < (t.match(/!/g) || []).length; k++) count.exclaim.push({ b, text: t });
    if (/^h[1-6]$/.test(b.tag)) {
      const parts = t.split(/[.!?]+(?:\s+|$)/).map(s => s.trim()).filter(Boolean), short = parts.every(p => words(p).length <= 3);
      if (/[.!?]\s+\S/.test(t) && parts.length === 2 && short) count.fragments.push({ b, text: t });
      if ((parts.length === 3 && short && /[.!?]\s+\S/.test(t)) || /^[^,]{2,30},\s*[^,]{2,30},?\s*(?:and|&)\s+[^,]{2,30}[.!]?$/i.test(t)) count.triad.push({ b, text: t });
    }
    if (b.tag === 'p' && words(t).length > LIMIT.paragraph) add(warns, 'long-paragraph', b, `${words(t).length} words in one paragraph (${LIMIT.paragraph} at most)`);
    const card = b.tag === 'li' || (b.tag === 'p' && up(b.node, p => /(^|[\s_-])card/i.test(p.attrs.class || '')));
    if (card && words(t).length > LIMIT.card) add(warns, 'long-card', b, `${words(t).length} words in a card or list item (${LIMIT.card} at most)`);
    // proof with no source
    if (!sourced(b.node)) {
      const proof = [[/[\u2605\u2b50]{3,}|\b[1-5](?:\.\d)?\s*(?:\/\s*5|out of 5|stars?\b)/i, 'a rating'], [/\b(?:trusted|loved|used|chosen) by\s+(?:over\s+|more than\s+)?[\d,.]+\s*(?:k|m|million|thousand)?\+?/i, 'a "trusted by" count'],
        [/\b\d{1,4}(?:\.\d+)?\s?(?:%|x)\s+(?:faster|slower|more|better|less|fewer|higher|lower|cheaper|increase|growth|boost|reduction)\b/i, 'a performance claim'], [/#\s?1\b|\bnumber one\b|\bno\.\s?1\b/i, 'a "number one" claim']];
      for (const [re, what] of proof) if (re.test(t)) add(fails, 'unsourced-proof', b, `${what} with no data-source or data-assumed`);
      const quoted = /^[\u201c"\u00ab].{20,}/.test(t) || b.tag === 'blockquote' || b.tag === 'q';
      if (quoted) {
        const fig = up(b.node.parent, p => p.tag === 'figure' || p.tag === 'blockquote' || /testimonial|quote|review/i.test(p.attrs.class || '')) || b.node.parent;
        const around = norm(textOf(fig || b.node));
        if (/[\u201d"\u00bb]?\s*[\u2014\u2013-]\s*\p{Lu}\p{L}+(?:\s+\p{Lu}[\p{L}.]*)+/u.test(around) || (fig && (function f(n) { return n.text == null && (n.tag === 'cite' || n.tag === 'figcaption' || n.children.some(f)); })(fig)))
          add(fails, 'unsourced-proof', b, 'a quoted testimonial with a name and no data-source or data-assumed');
      }
    }
  }
  // actions and headings
  for (const b of blocks.filter(b => b.tag === 'a' || b.tag === 'button' || b.node.attrs.role === 'button')) {
    const label = b.text.toLowerCase().replace(/[\s\u2192\u203a\u00bb>.!]+$/g, '').trim();
    if (VAGUE.includes(label)) add(fails, 'vague-action', b, `the label "${b.text}" does not say what happens: use a verb and its object`);
  }
  const h1 = blocks.filter(b => b.tag === 'h1');
  if (h1.length > 1) for (const b of h1.slice(1)) add(fails, 'h1', b, `${h1.length} h1 headings on the page (one at most)`);
  // Numbers and one-letter units ("8.80 m x 5.80 m") are data, not words: a heading that states a measurement is not long.
  const prose = t => words(t).filter(w => (w.match(/\p{L}/gu) || []).length > 1);
  for (const b of h1) if (prose(b.text).length > LIMIT.h1Words) add(fails, 'h1', b, `h1 has ${prose(b.text).length} words (${LIMIT.h1Words} at most)`);
  const actions = blocks.filter(b => isAction(b.node));
  const hero = h1[0] ? sectionOf(h1[0].node) : null;
  if (hero && hero !== root) {
    const inHero = actions.filter(a => up(a.node, p => p === hero));
    if (inHero.length > LIMIT.firstSectionActions) add(warns, 'first-section-actions', inHero[0], `${inHero.length} actions in the first section (${LIMIT.firstSectionActions} at most): ${inHero.map(a => a.text).join(' / ')}`);
    if (inHero.length) {
      const main = inHero[0].text.toLowerCase(), same = list => !list.length || list.some(a => a.text.toLowerCase() === main);
      const navActs = actions.filter(a => !up(a.node, p => p === hero) && up(a.node, p => p.tag === 'nav' || p.tag === 'header'));
      const secs = []; (function find(n) { if (n.text != null) return; if (n.tag === 'section' || n.tag === 'footer') secs.push(n); n.children.forEach(find); })(root);
      const lastSec = secs.filter(s => s.tag === 'section' && s !== hero).pop();
      const closeActs = lastSec ? actions.filter(a => up(a.node, p => p === lastSec)) : [];
      if (!same(navActs)) add(warns, 'action-wording', navActs[0], `the main action is "${inHero[0].text}" in the first section but "${navActs[0].text}" in the navigation`);
      if (!same(closeActs)) add(warns, 'action-wording', closeActs[0], `the main action is "${inHero[0].text}" in the first section but "${closeActs[0].text}" in the closing section`);
    }
  }
  // budgets: WARN over budget; FAIL above double the budget plus one (dashes never fail)
  const NAMES = { filler: 'filler or self-praise words', contrast: 'contrast frames ("not X but Y", "more than just", "rather than")', triad: 'three-part headings', fragments: 'two-fragment headings', exclaim: 'exclamation marks', dash: 'dashes used as punctuation' };
  for (const k of Object.keys(count)) {
    const n = count[k].length, b = BUDGET[k];
    if (n <= b) continue;
    const list = k !== 'dash' && n > 2 * b + 1 ? fails : warns, shown = [...new Set(count[k].map(x => x.text))].slice(0, 6).join(' | ');
    list.push({ rule: 'budget-' + k, line: count[k][0].b.line, where: selOf(count[k][0].b.node), text: shown.slice(0, 160), message: `${n} ${NAMES[k]} on the page (budget ${b})` });
  }
  // info
  const total = words(norm(textOf(root))).length;
  (function sec(n) { if (n.text != null) return; if ((n.tag === 'section' || n.tag === 'header' || n.tag === 'footer') && !hiddenEl(n)) { const head = blocks.find(b => /^h[1-6]$/.test(b.tag) && up(b.node, p => p === n)); sections.push({ section: selOf(n), heading: head ? head.text.slice(0, 50) : '', words: words(norm(textOf(n))).length, line: n.line }); } n.children.forEach(sec); })(root);
  return { fails, warns, info: { words: total, sections, assumed } };
}

// ---- run -------------------------------------------------------------------------------------------------------------------------
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.name.startsWith('.') || ['node_modules', 'vendor', '_kit'].includes(e.name) ? [] : e.isDirectory() ? walk(join(d, e.name)) : /\.(html?|md)$/i.test(e.name) ? [join(d, e.name)] : []);
const t = resolve(target), files = statSync(t).isDirectory() ? walk(t) : [t];
if (!files.length) { console.error('copy-lint: no .html or .md files found'); process.exit(2); }
const results = files.map(f => ({ file: statSync(t).isDirectory() ? relative(t, f) : f, ...lint(readFileSync(f, 'utf8'), /\.md$/i.test(extname(f)) ? 'md' : 'html') }));
const failed = results.some(r => r.fails.length);
if (JSON_OUT) console.log(JSON.stringify({ files: results }, null, 2));
else for (const r of results) {
  console.log(`${r.fails.length ? 'FAIL' : r.warns.length ? 'WARN' : 'ok  '}  ${r.file}  ${r.info.words} words, ${r.fails.length} fail, ${r.warns.length} warn`);
  for (const [tag, list] of [['FAIL', r.fails], ['WARN', r.warns]]) for (const x of list) console.log(`  ${tag}  line ${x.line}  ${x.where}  ${x.message}${x.message.includes(x.text) ? '' : '  "' + x.text + '"'}`);
  if (r.info.assumed.length) console.log('  INFO  assumed facts to list in the handoff: ' + r.info.assumed.map(a => `line ${a.line} "${a.text}"`).join('; '));
  if (r.info.sections.length) console.log('  INFO  words per section: ' + r.info.sections.map(s => `${s.heading || s.section} ${s.words}`).join(', '));
}
process.exit(failed ? 1 : 0);
