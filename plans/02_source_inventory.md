# Source Inventory

## Existing Plan Files

- `plans/starpixie-portfolio-plan.md`: initial agreed direction.
- `plans/00_prework_git_state.md`: current git status before this implementation pass.
- `plans/content-truth-table.md`: safe claims and forbidden claims.
- `plans/15_pdf_source_notes.md`: extracted PDF-source notes with source-to-claim mapping.

## Reference Folder

- `reference/README.md` indexes the available references.
- Large source files are not duplicated into `reference/` to avoid unnecessary repository bloat.

## Job And Application Sources

- `pdfs/게임 플레이 프로그래머 _ 스타픽시 스튜디오.pdf`
  - StarPixie/MapleStar job posting.
  - Key requirements: MapleStory Worlds Lua gameplay, client/server/content/UI, Node.js/Redis/PostgreSQL server logic, live issue response, AI pair programming.

- `pdfs/[메이플스타] 게임 플레이 프로그래머 _ 스타픽시 스튜디오.pdf`
  - Application preview.
  - Confirms two upload slots: resume file and portfolio file.
  - Each uploaded document should stay below 50MB.

## Senior Portfolio Sources

- `pdfs/선배 포트폴리오.pdf`
  - Slide-style reference.
  - Text extraction is mostly empty, so it is visual/structure reference only.

- Notion `선배 Portfolio`
  - Main page summarizes profile, skills, project list, and links to detailed project pages.
  - Detailed pages use highlight links, project explanation, engine/tool/gameplay sections, images/GIFs, and code snippets.
  - Use structure only; do not copy wording.

## Blog/Essay Sources

- `pdfs/원하는 게임을 계속 만들기 위해 필요한 것.pdf`
  - StarPixie/Sung Juwon lecture reflection.
  - Useful for motivation: opportunity starts from completed, visible work.
  - Extracted into `tmp/source-extracts/9dcbbd9b67-source.txt`.

- `pdfs/2026 플레이엑스포 전시 운영 후기.pdf`
  - PlayXpo exhibition reflection.
  - Useful for live-user observation: first-time players need clear goals, UI, explanation, recovery paths, and stable demo flow.
  - Extracted into `tmp/source-extracts/525289545f-2026.txt`.

- `pdfs/가상과 현실이 만나는 새로운 공연 경험.pdf`
  - World IT Show reflection.
  - Useful as secondary evidence of interest in connecting familiar technologies into new user experiences.
  - Extracted into `tmp/source-extracts/58d462152a-source.txt`.

## Project Sources

### NUNBORA

- Root: `past projects/NUNBORA`
- Documents:
  - `past projects/결과보고서-NUNBORA_Frostblind.docx (3).pdf`
  - `past projects/캡스톤디자인5조_최종발표_팀 트리그리.pptx`
- Evidence index:
  - `evidence/nunbora/README-evidence.md`
- Strong portfolio angle:
  - item flow across shop, grid inventory, quickslot, storage/chest.
  - drag/drop visual correctness.
  - item ownership query across grid inventory and quickslot.
  - death drop and round transition lifecycle troubleshooting.

### Zerosugar Rune

- Root: `past projects/Zero_Sugar_Rune`
- Documents:
  - `past projects/게임소프트웨어_팀3_최종보고서.pdf`
  - `past projects/게임소프트웨어_팀3_발표자료.pptx`
  - `past projects/팀3_게임소프트웨어_최종기획안.pptx`
- Evidence index:
  - `evidence/zerosugar-rune/README-evidence.md`
- Strong portfolio angle:
  - PM and level design.
  - IInteractable-based interactions.
  - treasure chest/key/door/scene transition condition flow.
  - integration and build-stability work.

### 2D Platformer

- Root: `past projects/2D-Platformer-2025-Summer`
- Documents:
  - Project README only.
- Evidence index:
  - `evidence/2d-platformer/README-evidence.md`
- Strong portfolio angle:
  - personal learning.
  - player state/movement loop.
  - attack, hit, score, health, UI/event separation.

## Existing Profile HTML

- `profile/조현호_게임플레이_프로그래머_이력서.html`
  - Existing resume and self-introduction HTML.
  - Already aimed at StarPixie but should not be overwritten in this pass.

- `profile/조현호_게임플레이_프로그래머_포트폴리오.html`
  - Existing slide-like portfolio HTML.
  - Contains placeholders for screenshots.
  - Should be used as draft context only, not overwritten in this pass.
