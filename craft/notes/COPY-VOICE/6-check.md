---
tags: [craft, copy-voice]
summary: "before the copy is called finished"
---
Up: [[craft/COPY-VOICE]]

## 6. Check

Test with tools and readers; never grade yourself. Before the page: lint the notes
(`node <skill>/scripts/copy-lint.mjs .taste-skill/copy.md`). At step 6, before the gate (which runs
the lint again):

1. **Lint:** `node <skill>/scripts/copy-lint.mjs index.html --kind <kind> --category "<what is sold>"`.
   Fix every FAIL. Fix each WARN, or keep it on purpose and say why in the report.
2. **A rival's name:** put a rival's name, or the same trade in another town, into the h1, the sub-line
   and each heading. A line that still reads true says nothing about this client: rewrite it from the
   fact sheet.
3. **Sameness across pages:** when this session built other pages, pass them all to `copy-lint.mjs`
   at once and read the first headings side by side, and the heading phrases they share. A shared
   cadence or joke is a tic: break it.
4. **Read it aloud, as the owner, at the counter, to one customer.** Cut every sentence they would
   not say out loud.
5. **Over-correction:** after the fixes, look for the habit that replaced the one you removed: "rather
   than" multiplying, every sentence a fragment, everything in pairs, comma-only rhythm, a joke deleted
   and nothing in its place. A rule that made a sentence worse is broken on purpose (Orwell's sixth
   rule holds here too).
6. **A fresh reader:** when the run can start a subagent, give it only the page's text, with no brief
   and no notes, and ask: what is this, who is it for, why this over the alternative, what does it
   cost, what would make you hesitate, and which three lines sound like any other website. Without a
   subagent, answer the same six from the hero and the headings alone, as a stranger, and write the
   answers under the voice card. Fix what it finds. Never iterate to beat an AI detector.

The report carries the voice card in one line, every claim the client must check, every assumed fact
(the notes' `Assumed:` line and the checker's `assumed` list, `COPY.md`), and the "Client must supply"
list from the notes.

> In Maverloom: the source's "step 6, before the gate" is step 9 here. Maverloom's lint counts only part of the device budget, so finish check 1 and do checks 2 to 6 by reading.

*Source: taste-skill (Leonxlnx/taste-skill)*
