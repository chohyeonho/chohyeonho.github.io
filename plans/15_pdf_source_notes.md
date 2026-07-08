# PDF Source Notes

Date: 2026-07-08

Purpose: summarize evidence extracted from local PDF sources so portfolio and resume wording can stay grounded.

## Extraction Artifacts

Generated with `tools/extract-pdf-text.py` under `tmp/source-extracts/`.

| Extract | Source |
|---|---|
| `tmp/source-extracts/52e907d17a-source.txt` | `pdfs/게임 플레이 프로그래머 _ 스타픽시 스튜디오.pdf` |
| `tmp/source-extracts/96c2752adb-source.txt` | `pdfs/[메이플스타] 게임 플레이 프로그래머 _ 스타픽시 스튜디오.pdf` |
| `tmp/source-extracts/525289545f-2026.txt` | `pdfs/2026 플레이엑스포 전시 운영 후기.pdf` |
| `tmp/source-extracts/9dcbbd9b67-source.txt` | `pdfs/원하는 게임을 계속 만들기 위해 필요한 것.pdf` |
| `tmp/source-extracts/58d462152a-source.txt` | `pdfs/가상과 현실이 만나는 새로운 공연 경험.pdf` |
| `tmp/source-extracts/5e2af4b271-NUNBORA_Frostblind.docx-3.txt` | `past projects/결과보고서-NUNBORA_Frostblind.docx (3).pdf` |
| `tmp/source-extracts/9cc586d78a-3.txt` | `past projects/게임소프트웨어_팀3_최종보고서.pdf` |

`pdfplumber` emitted repeated FontBBox warnings for some PDFs, but text files were still generated. Treat extracted text as content evidence, not layout evidence.

## StarPixie Job Criteria

Evidence:

- `52e907d17a-source.txt:12-14`: MapleStory Worlds/Lua, client/server/tool boundaries, global live service responsibility.
- `52e907d17a-source.txt:26-29`: in-game client/server gameplay, content/UI, Node.js/Redis/PostgreSQL, live issue response, AI pair programming.
- `52e907d17a-source.txt:36-47`: completed project experience, boundary-crossing problem solving, AI tool use, Unity/Roblox/MSW, Lua/dynamic language, server stack, live service, automation, MapleStory IP understanding.
- `96c2752adb-source.txt:21-25`: application preview confirms lecture-based application path and PDF upload slots under 50MB.

Portfolio implication:

- Use Unity/C#/Photon/UI evidence as transferable gameplay/client-content evidence.
- Keep Lua/MSW, Node.js/Redis/PostgreSQL, and professional live-operation response as learning or onboarding targets unless the user later provides direct evidence.
- Emphasize completed project, boundary-crossing ownership, and AI-assisted workflow without implying AI replaces final judgment.

## PlayXpo Reflection

Evidence:

- `525289545f-2026.txt:73-92`: what is obvious to developers was not obvious to first-time players; observing behavior mattered as much as verbal feedback.
- `525289545f-2026.txt:98-104`: after exhibition operation, repeated player problems were organized, goal guidance/UI/tutorial text were adjusted, and the revised build was shown again the next day.
- `525289545f-2026.txt:167-183`: players start from visible information and short guidance; developer-only testing cannot replace first-time player reactions; PlayXpo became the first field where NUNBORA began changing into a game users could understand and enjoy.

Portfolio implication:

- This supports "user observation and feedback-loop sensitivity", not professional live-service incident response.
- Best use: closing page, cover letter, and NUNBORA verification/result sections.

## Sung Juwon Lecture Reflection

Evidence:

- `9dcbbd9b67-source.txt:28-42`: opportunity begins from completed, visible work.
- `9dcbbd9b67-source.txt:53-66`: MapleStar read an existing demand area rather than inventing demand from nothing.
- `9dcbbd9b67-source.txt:119-125`: lesson is not just which game to choose, but connecting a completed product to opportunity, business, overseas expansion, and organizational growth.

Portfolio implication:

- Motivation should focus on "finish, show, learn from users, connect to the next opportunity."
- Avoid wording that implies personal connection, insider access, or commercial live-service experience.

## World IT Show Reflection

Evidence:

- `58d462152a-source.txt:91-103`: changing the player's or audience's position and relationship can create a new experience.
- `58d462152a-source.txt:146-161`: users remember the experience and coherence more than technology names; features must connect toward what the audience should feel.
- `58d462152a-source.txt:182-190`: new content does not always begin from entirely new technology.

Portfolio implication:

- This is secondary motivation evidence. Use only if the final resume needs a broader content-design angle.

## NUNBORA Report

Evidence:

- `5e2af4b271-NUNBORA_Frostblind.docx-3.txt:145-149`: user section includes MVC grid inventory/quickslot, network loot, shop/inventory integration.
- `5e2af4b271-NUNBORA_Frostblind.docx-3.txt:887-893`: Model/View/Controller responsibilities, drag/drop, rotation, stack merge, swap, split, quickslot interaction.
- `5e2af4b271-NUNBORA_Frostblind.docx-3.txt:896-913`: loot/chest flow and duplicate/loss prevention when moving items between player inventory and chest.
- `5e2af4b271-NUNBORA_Frostblind.docx-3.txt:917-921`: shop buy/sell with inventory placement UX and dynamic sell list.
- `5e2af4b271-NUNBORA_Frostblind.docx-3.txt:925-937`: scalability, multiplayer stability, and organic connection between inventory, quickslot, loot, and shop are listed as result criteria.

Portfolio implication:

- It is safe to claim ownership of inventory/quickslot/shop/loot integration within the team project.
- Use "report criteria" as support, but keep stronger production phrases softened for a student/team project context.

## Zerosugar Rune Report

Evidence:

- `9cc586d78a-3.txt:50-66`: user role: planning, level design, PM, stage-based scope choice, ProBuilder map production, Notion/Scrum, GitHub integration and conflict resolution.
- `9cc586d78a-3.txt:170-176`: map design problem was handled by prototyping directly in Unity/ProBuilder and iterating through playtests.
- `9cc586d78a-3.txt:218-224`: Notion sprint management, GitHub weekly integration, and final build with tutorial/dungeon/boss stages.

Portfolio implication:

- Zerosugar should emphasize PM/integration, scope control, level flow, and interaction/transition scripts.
- Avoid claiming ownership of all combat/AI/UI systems.
