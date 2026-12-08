<!-- Hand-written. Not generated. -->
# Notices for the craft reference

The documents in `craft/` are built from the open-source projects listed here. Their text is carried over as written, apart from selection and small omissions described by the recipes in `craft/recipes/`. Each section of each document names the skill and repository it came from. That text remains under the licence of its source; Maverloom's own files (everything outside the carried sections, and all "In Maverloom:" notes) are under the MIT licence in the repository root.

The commit each source was built at is recorded in `library/sources.json`.

| Source | Repository | Licence | Copyright |
|---|---|---|---|
| gsap-skills | https://github.com/greensock/gsap-skills | MIT | Copyright (c) 2026 GreenSock |
| threejs-skills | https://github.com/CloudAI-X/threejs-skills | MIT | Copyright (c) 2026 CloudAI-X |
| emil-kowalski | https://github.com/emilkowalski/skill | MIT | Copyright (c) 2026 Emil Kowalski |
| impeccable | https://github.com/pbakaus/impeccable | Apache-2.0 | Copyright 2025 Paul Bakaus |
| meng-to | https://github.com/MengTo/Skills | MIT | Copyright (c) 2026 Meng To |
| jakub-krehel | https://github.com/jakubkrehel/skills | MIT | Copyright (c) 2026 Jakub Krehel |
| web-design-engineer | https://github.com/ConardLi/garden-skills | MIT | Copyright (c) 2026 (as stated in its licence file; author ConardLi) |
| tastemaker | https://github.com/codeswithroh/tastemaker | MIT | Copyright (c) 2026 codeswithroh |
| taste-skill | https://github.com/Leonxlnx/taste-skill | MIT | Copyright (c) 2026 Leonxlnx |
| cook | https://github.com/Leonxlnx/cook | MIT | Copyright (c) 2026 Leon Lin |
| scroll-craft | https://github.com/nateherkai/scroll-craft | MIT | Copyright (c) 2026 Nate Herk |
| charles-skills | https://github.com/LemonFace0309/charles-skills | MIT | Copyright (c) 2026 Charles Liu |
| algorithmic-art | https://github.com/anthropics/skills | Apache-2.0 | Copyright 2026 Anthropic, PBC |

## Changes made to the carried text

For the Apache-2.0 sources (impeccable, algorithmic-art), and as a courtesy for the others, this is what was changed:

- Sections were selected from the source files and arranged under new headings; heading levels were adjusted to fit.
- Frontmatter, tool-specific commands, demo links and some lines were left out. The exact omissions are the `drop`, `dropBetween` and `replace` entries of each recipe.
- Links between source files were repointed to the corresponding craft documents.
- Emoji were removed.
- "In Maverloom:" notes were added below some sections. They are Maverloom's, not the source's.

## Files carried unchanged

scroll-craft's documents rely on its engine, page template, diagnostic page and scripts. Those files are carried byte for byte, with the source's licence file, in `runtime/scroll-craft/` (the list is `craft/recipes/_files.json`). They are not edited; an upstream change to any of them reaches this repository only through a reviewed pull request. Its twelve documents are carried in the `SCROLLCRAFT*.md` craft files, changed only as described above.

## Rules restated from a source

The Lenis rules in the "In Maverloom:" note of `GSAP-SMOOTH-SCROLL.md` are restated, not copied, from the `lenis` skill by Darkroom Engineering (https://github.com/darkroomengineering/lenis, MIT).

## Third-party material inside a source

impeccable's own NOTICE states that its `reference/ios.md` and `reference/android.md` are distilled from ehmo's `platform-design-skills` (https://github.com/ehmo/platform-design-skills, MIT). Text from those two files is carried in `PLATFORM-CONVENTIONS.md`.

## MIT License (applies to each MIT source above, with its own copyright line)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Apache License 2.0

The Apache-2.0 sources are licensed under the Apache License, Version 2.0. You may obtain a copy of the licence at https://www.apache.org/licenses/LICENSE-2.0. Unless required by applicable law or agreed to in writing, software distributed under the licence is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
