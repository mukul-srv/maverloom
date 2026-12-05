---
tags: [craft, layout-editorial]
summary: "a family of generated fictional marks, checked, cut from one sheet and typeset as an ordered ledger list"
---
Up: [[craft/LAYOUT-EDITORIAL]]

## Logo register

Design the family on one extraction sheet. Give each brand its own type construction and silhouette, then carry the independent transparent marks into a ledger with meaningful metadata.

### Prepare the commission

Write a list of invented names, exact capitalization, discipline and one distinct visual idea per name. Check that each name stays legible around 90px wide. Folvra used the primary wordmark and symbol in the first row, then six partners in three more rows. Treat supplied real brands as supplied artwork.

### Generate for extraction

Use the exact production prompt as a replaceable template. Request black ink on pure white, two equal columns by four equal rows, generous padding and a fixed reading order. Keep sheet labels, drawn gridlines, texture and presentation mockups out of the artwork. Folvra used Seedream 5.5 in Fil. Follow the selected provider’s normal generation and cost workflow.

### Inspect and cut

Read every name letter by letter against the manifest before cropping. Check the grid boundaries and the smallest counters. A misspelling warrants a targeted replacement of its cell. Use scripts/extract_sheet.py with the sheet and an ordered JSON list of output stems. It estimates the ink bounds per cell, preserves antialiasing as alpha, trims the white and exports independent lossless marks. Open them over both light and dark backgrounds to check the edges.

### Typeset the register

Use an ordered list. Give each row or folio an index, accessible brand name and its discipline. Size the logo by the shape of its ink, retaining its aspect ratio. Use the same optical band for most marks and let unusually thin or tall symbols breathe. Check the sequence on mobile and provide alt text for every identity. `TAILWIND-AND-LOGOS.md` (company logos) covers existing brands and icon libraries.

> In Maverloom: Example dress, not to be reused as-is: the marks and names of the source's demo brand (Folvra). The production prompt, `scripts/extract_sheet.py` and the named image provider are the source's own and are not bundled; the sheet layout, the checks and the register typesetting rules carry over. Image generation costs money, so the owner is asked before any sheet is generated; generated marks are only for fictional or owner-approved identities, never presented as real customer proof.

*Source: generate-ledger-logo-register (MengTo/Skills)*
