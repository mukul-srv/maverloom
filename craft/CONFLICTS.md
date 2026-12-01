<!-- Hand-written. Not generated. -->
# Where the sources disagree, and what applies

The craft documents carry several authors' text as written, and those authors do not always agree. This page is Maverloom's ruling for each known disagreement. It outranks the craft documents on these points and nothing else. When the profile or the project's own documents say otherwise, they outrank this page.

Found by reading every craft document end to end. A new disagreement found during a project is added here, not patched into the carried text.

## Motion

| Question | The sources say | Applies |
|---|---|---|
| Easing on an exit | most: ease-out, shorter than the entrance; one (`MOTION-SYSTEM.md`): "Exiting: ease-in" | **Ease-out for anything the visitor triggered**, 20 to 30% shorter than its entrance. Ease-in only for an element leaving the screen for good on its own (a toast timing out), and never on a tool screen |
| Bounce | one: always 0; another: 0.1 to 0.3 | **0 on controls and tool screens** (Operate mode, Motion 0 and 1). Up to 0.3 on expressive objects at Motion 2 and 3, and only after real momentum (a drag release, a throw) |
| Press scale | 0.96 in one, 0.97 in another; a table says 0.95 where its own rule says 0.9 to 0.97 | **0.97** for ordinary buttons; down to 0.95 only for large cards and tiles. One value per project, set as a token |
| CSS transitions for gestures | one says avoid them; another builds sheets on them | **Either, by case:** a gesture the finger tracks continuously is driven by script (or a spring); the release and the snap may be a CSS transition if it can be interrupted and reversed mid-flight |
| Hold-to-confirm | stated four ways in four documents | Use `MOTION-GESTURE-RULES.md` ("Hold gestures are asymmetric"): slow, linear fill on hold; fast ease-out on release. Always with a keyboard path and a visible label |
| Scroll-driven reveals | one source bans them outright; the motion sources build them | **Allowed from Motion 1**, under the pipeline's contract: the stylesheet never hides content, reveals are set by script inside `prefers-reduced-motion: no-preference`, and QA fails a reveal that never fires |
| Smooth scrolling | one source bans it; others wire Lenis | **Motion 3 only**, Lenis only, off under reduced motion and on coarse pointers |
| The smoothed playhead in the carried scroll engine | `SCROLLCRAFT-DEVICES.md` eases a scrubbed video toward the scroll position; the row above keeps smooth scrolling to Motion 3 | **Allowed from Motion 2.** It smooths a clip's playhead, not the page's scroll: the page still scrolls natively. Page-level smooth scrolling stays at Motion 3 |
| Reduced motion | `SCROLLCRAFT-TASTE.md`: "fewer and gentler, not zero"; the pipeline: a complete page with no pinning, scrub, parallax or smooth scroll | **The pipeline's floor.** Opacity fades may stay; pinned, scrubbed and parallax acts become ordinary sections in reading order |
| Scroll cues, section counters, an eyebrow over every heading | `SCROLLCRAFT.md` bans them as marks of a generated page; other sources use them | **Banned on a page built with the scroll-craft method.** Elsewhere an option, decided per direction and never the default |
| Stagger | 30 to 80 ms in product sources; 100 to 150 ms in marketing sources | Both, by mode: **30 to 80 ms in Operate and Read**, up to 150 ms in Experience and Persuade, total sequence under about 800 ms |

## Type, colour and layout

| Question | The sources say | Applies |
|---|---|---|
| Named font bans and recommendations | one source bans a face and later recommends it; another bans a list of common faces | **No face is banned or required by craft.** The type system comes from the concept and, as far as the Brand level admits, the profile. What is banned is choosing a face by default, without a reason tied to the brief |
| Banned hues (violet), "never pure black", fixed neutral percentages | house rules of single sources | **Options, not law.** Colour comes from the concept and the profile's tokens. The floor is contrast, measured |
| Display weight caps, sentence case only, no tracked capitals | house rules of one source | Options. Decided per direction |
| Breakpoints | one document gives two different sets | The project's own, if it has them. Otherwise design at 1440 and 390 as the pipeline does, check 320, and add breakpoints where the composition breaks, not at device names |
| Token names (`--primary` used by one source, forbidden by another) | conflicting naming | Maverloom's token names: semantic roles as in `templates/profile/tokens/` |
| Sections fixed at one or two viewports, splits never mirrored, no accordions, no captions | house rules of one source | Options. Section length follows content; one focal point per viewport is the rule that binds |
| "Most popular" on a pricing table | a pattern in one document, a tell in another | Only when it is true and the owner supplied the fact. Otherwise it is fabricated proof |

## Imagery and logos

| Question | The sources say | Applies |
|---|---|---|
| Real company logos | one document allows them from official sources; a sentence in another forbade press-kit downloads | **Real logos only for real relationships the owner has stated**, taken from the owner or the company's official brand resources, used unmodified, logged in the asset ledger with source and terms, with a trademark line where the brand asks for one. Never drawn look-alikes |
| Stand-in photographs | one source hides that they are stand-ins | Always marked `data-source`, listed in the handover for replacement, never presented as the real subject |
| Generating images | one source said not to add an approval step | **The owner approves before any credit or paid service is used.** |
| The default visual world | `SCROLLCRAFT-WORLDS.md`: photographic unless the brand is illustrated, and never a clay or low-poly diorama by default; the pipeline: the look comes from the concept | **The concept names the world.** The photographic default applies only when it names none. The ban on reaching for a diorama by default stands everywhere |
| Paid generation scripts | `SCROLLCRAFT-ASSETS.md` and `runtime/scroll-craft/scripts/kie.mjs` call a paid service | Covered by the row above: never run without the owner's approval and their own key. Their own photos and footage come first |

## three.js

| Question | The sources say | Applies |
|---|---|---|
| Environment light | some sections set `scene.environmentIntensity`, others set `material.envMap` per material | `scene.environment` with `scene.environmentIntensity` for the scene as a whole (current three.js); a per-material `envMap` only for a deliberate exception |
| Import maps and decoders from a CDN | most setup examples load from a remote host | Vendored locally, same release as the three.js build in use. No remote script, decoder or font |
| API lines the sources themselves mark as superseded (shadow map types, `uv2`, PMREM handling) | old and new forms both appear | The newer form, checked against the three.js version the project vendors |

## Process

| Question | The sources say | Applies |
|---|---|---|
| How many directions to propose | three in one source; the pipeline builds five | Five at the first gate, then three or one (`pipeline/FEEDBACK-LOOP.md`) |
| Scores and rankings | several sources score a design or pick a winner | Scores may be used inside one design to find its weakest part. They are never used to rank directions, and never shown to the owner as a verdict |
| How long to iterate, and whether to ask | some sources say keep going and do not ask | Two critique passes between owner decisions, then stop and show the owner (`pipeline/CRITIQUE-LOOP.md`) |
| A brief written without the owner | `SCROLLCRAFT.md` allows a self-authored brief under delegation, or when the owner cannot be reached | It may fill the method's own eight questions. It **never replaces** the owner's go on the feel sentence, the five-direction gate, or their approval before the final build |
| How builds are kept from repeating | `SCROLLCRAFT-STRUCTURE.md`: a fingerprint gate, four of six dimensions against every earlier build; the pipeline: five directions that differ on four of seven axes, and a familiarity ledger | **All three.** The axes keep the five apart, the ledger keeps the owner's motifs from wearing out, and the fingerprint gate keeps a scroll-driven page from sharing a skeleton with an earlier one |

## Upstream slips left as written

The carried text contains a few errors that belong to its authors: a ScrollTrigger example calling `Max.max`, a "do not" listed twice, a Nuxt example declaring one type twice, a table said to have eleven rows that has ten, a gate numbered twice, a count of "50 gates, six axes" over 52 gates and ten axes, a scroll conductor line whose two branches are identical. They are not corrected here, because a silent fix would be overwritten by the next sync; where one could mislead a build, the section's note says so.
