---
tags: [craft, originality-and-slop]
summary: "what to inspect in the rendered output, the source and the repository history"
---
Up: [[craft/ORIGINALITY-AND-SLOP]]

## Inventory the site and its history

Inspect:

- rendered text, metadata, navigation, calls to action, legal copy, and hidden accessible labels
- brand names, wordmarks, logos, icons, people, companies, URLs, and product/interface data
- prices, metrics, dates, counts, percentages, package names, and repeated proof claims
- every rendered image, background, texture, screenshot, font, logo, icon, audio file, and downloadable asset
- every video, poster, frame sequence, shot order, transition, duration, and playback treatment
- layout hierarchy, section order, distinctive compositions, typography behavior, motion grammar, shaders, cursor effects, and interaction sequences
- current source, built output when available, asset provenance, and repository history

Do not trust filenames as proof of originality. Inspect the bytes, visible result, and history. Search renamed, deleted, and replaced files with `git log`, `git show`, `git log -S`, and `git log --all --name-status`.

*Source: audit-reference-originality (MengTo/Skills)*
