---
tags: [craft, reference-taste]
summary: "what to extract from references, the implementation foundation, and what to do with no references"
---
Up: [[craft/REFERENCE-TASTE]]

## Turn references into a direction

Do not copy a reference composition. Extract:

- A color/material strategy.
- A type and hierarchy strategy.
- A layout grammar.
- A motion grammar.
- An asset grammar.
- A list of tells to avoid.

Then write the direction contract into `.tastemaker/style-lock.md` and the build stamp. The contract should be recognizable even if all copy is removed.

### Pick the implementation foundation

Use official systems when the brief clearly lives inside one:

| Brief reads as | Reach for |
|---|---|
| Microsoft or enterprise productivity | Fluent UI |
| Google or Android-adjacent product | Material 3 |
| IBM or enterprise analytics | Carbon |
| Shopify admin surface | Polaris |
| GitHub/dev community | Primer |
| UK public service | GOV.UK Frontend |
| US public service | USWDS |
| Accessible custom React app | Radix primitives or shadcn/ui, adapted away from defaults |

One system per project. Check the repo's dependency files before importing anything. If the package is missing, either install it or use the existing stack and record the reason.

When the brief is an aesthetic rather than a system, build with the project's stack and state what is inspiration versus official design-system use. Glass, bento, editorial, brutalist, kinetic, and dark-tech directions are aesthetic lanes, not packages.

### If no user references exist

You still need a quality bar. **Search current sources — this is the default path when tools allow it, not the option to skip.** Use the reference board lanes above. When search or fetch is genuinely not available this session, derive the board from the product's world and mark it as inferred. This keeps the work grounded without blocking the build — but grounded-via-search is the intended common case in a tool-enabled session, and inferred should be the exception you can point to a reason for, not the default outcome.

> In Maverloom: the direction contract goes into the direction's brief; `.tastemaker/style-lock.md` and the build stamp are the upstream skill's own. A missing package is added only after the owner agrees, and libraries are vendored locally.

*Source: tastemaker (codeswithroh/tastemaker)*
