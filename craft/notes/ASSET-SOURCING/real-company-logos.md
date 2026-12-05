---
tags: [craft, asset-sourcing]
summary: "a logo row, integrations grid, customer proof or partner list"
---
Up: [[craft/ASSET-SOURCING]]

## Real company logos

### Use When
- A design needs recognizable brand marks without embedding custom SVG files or rendering company names as plain text.
- Logo rows, integrations grids, customer proof, partner lists, and tool badges need consistent icon treatment.

### Workflow
1. Use Iconify Simple Icons as the default source for brand logos.
2. Render each logo in a 64x64 visual box, then scale the inner SVG to the composition density.
3. Keep logos monochrome by default; use brand color only when the surrounding design needs recognition more than restraint.
4. Align logos to a shared baseline or center grid so rows feel intentional.
5. Add accessible labels when logos are interactive or communicate important proof.

### Guardrails
- Do not use typed company names as a replacement for logos unless no icon exists.
- Do not mix filled, outline, emoji, bitmap, and wordmark styles in one row.
- Do not hotlink random logo assets from search results.

> In Maverloom: a company's logo appears only where the relationship is real and the owner has confirmed it; nothing is invented. Icons are vendored as local SVG, and every asset used is logged with its source and licence in the project's asset ledger (`.maverloom/ASSETS.md`), and any stand-in is disclosed as a stand-in.

*Source: company-logos (MengTo/Skills)*
