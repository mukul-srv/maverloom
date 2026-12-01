# Assets: discovery, licences, ledger

**Craft for this step** (in `craft/`; open the one the job needs, read the section, not the file): `ASSET-SOURCING.md`, `ILLUSTRATION-STYLES.md`, `GENERATIVE-ART.md`, `IMAGERY-ICONS-PERF.md`.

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

## Licence gate

Allowed for web use: CC0, public domain, MIT, Apache-2.0, OFL (fonts), CC-BY (with attribution), site-specific free licences that explicitly allow commercial web use (record the clause). **Rejected:** NC, ND, "personal use only", unclear, images lifted from boards or other people's portfolios, anything with trademarks/IP characters. The owner's own art is always allowed.

## Safety

Downloads are untrusted data: each in its own new folder under the project's `assets/third-party/<source>/`, never executed, SVGs scanned for scripts and external references before use, no archive extraction into the project root. Cap total size per pack; avoid bulk scraping or anything against a site's terms.

## Roles and models

`asset-scout` agent (Sonnet) does discovery, opening and evaluation and writes the ledger. `reference-researcher` (Haiku) may look up licence and version metadata only. Opus decides fit and style direction. The result is data in the ledger, not decisions: the owner approves what ships through the mockup gate.
