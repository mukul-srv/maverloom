// Shared browser launcher for qa-browser.mjs and ref-shot.mjs. No dependency is bundled: it finds a Playwright you already have.
// Order: PW_CORE env (a path to playwright-core) > playwright or playwright-core resolvable from the current project > a global install
// (npm i -g playwright, or @playwright/cli). Browser: CHROME env (path to an executable) > Playwright's own Chromium > any Chromium in
// the Playwright cache > installed Chrome > installed Edge.
// Setup once:  npm i -g playwright && npx playwright install chromium        Optional for accessibility checks:  npm i -g axe-core
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

let gRoot = null;
const globalRoot = () => { if (gRoot === null) { try { gRoot = execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { gRoot = ''; } } return gRoot; };

function loadPlaywright() {
  const tries = [];
  if (process.env.PW_CORE) tries.push(() => createRequire(import.meta.url)(process.env.PW_CORE));
  const local = createRequire(join(process.cwd(), 'noop.js'));
  for (const name of ['playwright', 'playwright-core']) tries.push(() => local(name));
  const g = globalRoot();
  if (g) for (const p of ['playwright', 'playwright-core', join('@playwright', 'cli', 'node_modules', 'playwright-core'), join('@playwright', 'test', 'node_modules', 'playwright-core')])
    tries.push(() => createRequire(import.meta.url)(join(g, p)));
  for (const t of tries) { try { const m = t(); if (m && m.chromium) return m; } catch { /* next */ } }
  throw new Error('Playwright not found. Run:  npm i -g playwright && npx playwright install chromium   (or set PW_CORE to a playwright-core folder)');
}

function cachedChromium() {
  const caches = [process.env.PLAYWRIGHT_BROWSERS_PATH, process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'ms-playwright'), join(homedir(), '.cache', 'ms-playwright'), join(homedir(), 'Library', 'Caches', 'ms-playwright')].filter(Boolean);
  for (const c of caches) {
    if (!existsSync(c)) continue;
    for (const d of readdirSync(c).filter(x => x.startsWith('chromium-') && !x.includes('headless')).sort().reverse()) {
      for (const rel of [['chrome-win', 'chrome.exe'], ['chrome-win64', 'chrome.exe'], ['chrome-linux', 'chrome'], ['chrome-linux64', 'chrome'], ['chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'], ['chrome-mac-arm64', 'Chromium.app', 'Contents', 'MacOS', 'Chromium']]) {
        const p = join(c, d, ...rel);
        if (existsSync(p)) return p;
      }
    }
  }
  return null;
}

export async function launch(args = ['--hide-scrollbars']) {
  const { chromium } = loadPlaywright();
  const attempts = [];
  if (process.env.CHROME) attempts.push({ executablePath: process.env.CHROME });
  attempts.push({});
  const cached = cachedChromium();
  if (cached) attempts.push({ executablePath: cached });
  attempts.push({ channel: 'chrome' }, { channel: 'msedge' });
  let last;
  for (const a of attempts) { try { return await chromium.launch({ headless: true, args, ...a }); } catch (e) { last = e; } }
  throw new Error('No browser could be launched. Run:  npx playwright install chromium   (or set CHROME to a Chrome or Chromium executable)\n' + String(last).slice(0, 200));
}

// axe-core is optional: returns the path to axe.min.js or null.
export function axePath() {
  for (const base of [join(process.cwd(), 'node_modules'), globalRoot()].filter(Boolean)) {
    const p = join(base, 'axe-core', 'axe.min.js');
    if (existsSync(p)) return p;
  }
  return null;
}
