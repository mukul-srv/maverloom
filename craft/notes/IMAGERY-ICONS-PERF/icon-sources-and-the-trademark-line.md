---
tags: [craft, imagery-icons-perf]
summary: "which icon sets are safe to ship, and the footer line"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## Icon sources and the trademark line

| set | source (pinned) | holds | drawings licence |
|---|---|---|---|
| `logos` | `cdn.jsdelivr.net/gh/gilbarbara/logos` at commit `d6960edc1b73` (26 Oct 2026; the repository has no tags) | about 1,500 brands in full colour: the first choice | CC0 (LICENSE.txt at the commit) |
| `si` | `simple-icons` 16.30.0 | one-colour marks painted in the brand hex: the fallback, only where no colour mark exists | CC0 |
| `file` | `@iconify-json/vscode-icons` 1.2.30 | file types in colour (pdf, markdown, zip, Word, Excel, PowerPoint): a document type, never a brand | MIT |
| `ui` | `@iconify-json/lucide` 1.2.100 | interface glyphs, one line set | ISC |

`si` is used for Google Docs, Sheets, Slides, Forms, Chat and Tasks, Calendly, Evernote, QuickBooks, Revolut and the
console and game-store marks (PlayStation, Epic Games, Riot, Battle.net, itch.io, Roblox, EA, Ubisoft, Rockstar, Valve,
CurseForge, Modrinth, GOG). Xbox and Nintendo are in no permitted set: name the console in type, never a drawn
mark; a game's store row is Steam, PlayStation and Epic Games. The Google editors are in their brand blue, green and yellow; the Microsoft Office
marks exist in no permitted source, so a Word, Excel or PowerPoint file card uses the file-type icon (`docx`, `xlsx`, `pptx`).

**theSVG (the `brands` set) was dropped.** Its package is MIT, which covers the compilation only; the licence it
records per mark is its own label, not a grant by the owner, and 37 of its Microsoft marks say "no express redistribution
licence supplied".

Every mark is still its owner's trademark: nominative use only. Name tools the product really works with, never imply
endorsement. The footer carries "Product names and logos are trademarks of their owners" and the site carries
`icons-credits.json` (file, set, source with the commit, licence, trademark flag, the brand's site).

> In Maverloom: record each icon set and its licence in the licence ledger; vendor the files locally, no CDN at runtime.

*Source: taste-skill (Leonxlnx/taste-skill)*
