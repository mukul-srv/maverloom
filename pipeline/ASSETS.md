---
tags: [maverloom, pipeline]
summary: "Asset discovery, licences, ledger"
---
# Assets: discovery, licences, ledger

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `ASSET-SOURCING.md`, `ILLUSTRATION-STYLES.md`, `GENERATIVE-ART.md`, `IMAGERY-ICONS-PERF.md`.

The default is autonomous discovery: the owner's own art and references are welcome but never required.


## Workflow

1. **Understand the project first.** Story brief and beats, the roles needed (backgrounds, illustrations, props, ornaments, textures, icons, photographs), theme, density, constraints. Write a one-page **asset brief**: roles, style attributes from the direction brief or the profile, licence needs, formats, budget.
2. **Look in this order:** (a) what exists locally: the profile's `assets/`, the project's `assets/third-party/`, `.maverloom/ASSETS.md`; (b) the reference archive as *style reference only*; (c) open-licence libraries and GitHub; (d) galleries and artist portfolios for direction (credit and contact, never copy); (e) image boards only as reference.
3. **Open the real thing.** View actual files at usable resolution, read the licence text, check the source page. A search snippet is not inspection.
4. **Evaluate** each candidate and record the scores:

   | Criterion | Question |
   |---|---|
   | Coherence | Fits the direction brief and, at Brand medium or high, the profile's grammar? Same hand as the other chosen assets? |
   | Quality | Resolution, clean edges, usable layers/format (SVG preferred) |
   | Suitability | Maps to a named beat (the beat rule) |
   | Licence | See gate below |
   | Attribution | Exact required wording, where it must appear |
   | Cohesion | Part of a collection of one style? Prefer one cohesive pack over many mixed sources |

5. **Adapt or compose** where needed (recolour with tokens, crop, layer, add texture) and record what changed. Do not break licence terms (no derivatives for ND).
6. **Generate original art only for genuine gaps** (hand-built SVG, generative code, a style from `craft/ILLUSTRATION-STYLES.md`; sourcing rules in `craft/ASSET-SOURCING.md`). Flag as PROPOSED and project-local.
7. **Record everything** in `.maverloom/ASSETS.md` and the project's `ATTRIBUTION.md`.

## Photographs and footage, cheapest first

A scroll-driven or layered page (`craft/SCROLLCRAFT-ASSETS.md`, `craft/SCROLLCRAFT-HERO-DEPTH.md`) needs stills and short clips. Take them from the first of these that can meet the brief, and say in the ledger which it was:

1. **The owner's own** photographs, footage, product shots and renders. Always first; grade and encode them (`runtime/scroll-craft/scripts/encode.sh`).
2. **Free stock with a licence that allows it:** Pexels, Pixabay, Coverr and Mixkit for video; Unsplash, Pexels and Openverse for stills. Read each licence page, record it, and prefer one photographer or one collection so the set reads as one shoot. Marked `data-source`, listed for replacement when it stands in for the real subject.
3. **Rendered in the page instead of filmed:** a three.js scene, a canvas or shader sequence, or layered SVG moved by scroll (`craft/THREE-*`, `craft/GENERATIVE-ART.md`). No asset to license at all, and often the more original answer.
4. **Generated on the owner's own machine** with open-source models, if they have them installed (for example ComfyUI). Free to run; needs a capable graphics card. Ask before assuming it exists.
5. **A paid generation service**, such as the kie.ai route scroll-craft's `kie.mjs` uses, or any image or video connector the owner has. Only with the owner's explicit approval for that run, their own key or account, and an estimate of the spend first.

No free hosted generator is relied on by the pipeline: the ones that exist change terms and availability too often to build on. If the owner names one, treat it as route 5 without the cost: approval first, and nothing about the project beyond the prompt is sent.

## Animations for micro-interactions

A micro-interaction is a small animated answer to something the visitor did or is waiting for: a tick when a form saves, a heart filling, a toggle, a loader, an empty state that breathes. Look for one in this order:

1. **LottieFiles first.** `node scripts/lottie-find.mjs search "<plain words>"` searches its public library (no account, no key). Pick by looking at the result's page, then `node scripts/lottie-find.mjs get <url or id> --out assets/third-party/lottiefiles --name <role>`: the file lands in its own folder with `SOURCE.json` (author, page, date, checksum) and the licence text. Free public files there are under the Lottie Simple License: use and modification are allowed, including commercially, and the notice travels with the file.
2. **Somewhere else,** when LottieFiles has nothing that fits: open-source animation sets on GitHub (`gh search repos "lottie" --sort stars`, and icon sets that ship animated versions). Read the licence of each before taking a file; the licence gate below applies unchanged. Bring the file in with `lottie-find.mjs inspect` so it gets the same checks.
3. **Build it.** A tick, a toggle or a loader is often smaller and more on-brand as CSS, an SVG stroke draw or a short GSAP timeline (`craft/MOTION-PATTERNS.md`, `craft/GSAP-PLUGINS.md` for DrawSVG and MorphSVG). Choose this whenever nothing found matches the direction's line weight and character: a mismatched stock animation is worse than none.

Every animation that is used passes these, whatever its source:

| Check | Rule |
|---|---|
| `lottie-find.mjs inspect` | verdict `ok`, or `usable with care` with the reasons written in the ledger. `reject` is final: no external references, no heavy embedded images |
| Weight | under 80 kB each; at most four per page; the player (`lottie_light.min.js`, from `maverloom vendor`) loads only on pages that use one |
| Colour and line | recoloured to the project's tokens (`lottie-find.mjs recolor --map` or `--mono`); line weight and corner style agree with the icons around it, or it is not used |
| Behaviour | plays once on its trigger; loops only for real waiting; never autoplays as decoration; under reduced motion it rests on its final frame; if the player fails, the fallback inside the element is what the visitor sees |
| Meaning | names the beat it serves in `MOTION-SCORE.md` like any other motion; a state it shows (saved, failed, on) is also carried by text or an `aria-label` |
| Record | a row in `.maverloom/ASSETS.md` and `ATTRIBUTION.md`: name, author, page, licence, what was changed |

Mark-up, with the helper `runtime/motion/maverloom-lottie.js` (copied by `maverloom kit`):

```html
<button aria-pressed="false">
  <span data-ml-lottie="assets/third-party/lottiefiles/like/like.json" data-ml-trigger="state" aria-hidden="true"><svg><!-- static fallback icon --></svg></span>
  Like
</button>
```

## Licence gate

Allowed for web use: CC0, public domain, MIT, Apache-2.0, OFL (fonts), CC-BY (with attribution), site-specific free licences that explicitly allow commercial web use (record the clause). **Rejected:** NC, ND, "personal use only", unclear, images lifted from boards or other people's portfolios, anything with trademarks/IP characters. The owner's own art is always allowed.

## Safety

Downloads are untrusted data: each in its own new folder under the project's `assets/third-party/<source>/`, never executed, SVGs scanned for scripts and external references before use, no archive extraction into the project root. Cap total size per pack; avoid bulk scraping or anything against a site's terms.

## Roles and models

`asset-scout` agent (Sonnet) does discovery, opening and evaluation and writes the ledger. `reference-researcher` (Haiku) may look up licence and version metadata only. Opus decides fit and style direction. The result is data in the ledger, not decisions: the owner approves what ships through the mockup gate.

Related: [[pipeline/RESEARCH]], [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
