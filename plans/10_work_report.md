# Work Report

Date: 2026-07-08

## Scope

This pass implemented the 1st portfolio preparation slice:

- Planning files split under `plans/`
- Source/material inventory and truth table
- Jekyll web portfolio skeleton under `/portfolio/`
- Project content data separated into `_data/portfolio_projects.yml`
- Standalone HTML drafts for resume and portfolio PDF sources
- Build attempt and static checks

This is not a final submission package.

## Files Created

- `plans/00_prework_git_state.md`
- `plans/content-truth-table.md`
- `plans/01_master_goal.md`
- `plans/02_source_inventory.md`
- `plans/03_content_strategy.md`
- `plans/04_web_portfolio_architecture.md`
- `plans/05_resume_pdf_plan.md`
- `plans/06_portfolio_pdf_plan.md`
- `plans/07_asset_manifest.md`
- `plans/08_open_questions.md`
- `plans/09_acceptance_test.md`
- `plans/10_work_report.md`
- `plans/11_claim_ledger.md`
- `plans/12_capture_shot_list.md`
- `plans/13_completion_audit.md`
- `reference/README.md`
- `evidence/nunbora/README-evidence.md`
- `evidence/zerosugar-rune/README-evidence.md`
- `evidence/2d-platformer/README-evidence.md`
- `_layouts/portfolio.html`
- `_data/portfolio_projects.yml`
- `tools/render-portfolio-preview.mjs`
- `tools/capture-portfolio-preview.mjs`
- `portfolio/index.md`
- `portfolio/nunbora/index.md`
- `portfolio/zerosugar-rune/index.md`
- `portfolio/2d-platformer/index.md`
- `profile/draft_resume_starpixie.html`
- `profile/draft_portfolio_starpixie.html`

## Files Modified

- `_config.yml`
  - Added `Portfolio` to `navigation_header`.
  - Excluded local work-material folders from Jekyll output:
    - `plans`
    - `reference`
    - `evidence`
    - `pdfs`
    - `past projects`
    - `profile`

## Web Portfolio Implemented

- `/portfolio/`
  - Positioning: "상태 흐름과 사용성을 함께 다루는 신입 게임 플레이 프로그래머"
  - Project summary list driven by `_data/portfolio_projects.yml`
  - StarPixie connection framed without claiming Lua/MapleStory Worlds production experience

- `/portfolio/nunbora/`
  - Main representative project
  - Problem -> constraints -> design -> implementation -> verification/result structure
  - Covers shop, grid inventory, quickslot, chest, drag/drop, death-drop lifecycle, item query API

- `/portfolio/zerosugar-rune/`
  - Level design, PM, `IInteractable`, key/door/scene transition flow

- `/portfolio/2d-platformer/`
  - Personal learning project, attack component, FSM/state flow, game loop

## Draft PDF Sources

- `profile/draft_resume_starpixie.html`
  - A4 print-oriented draft resume and cover-letter source.
  - Keeps MapleStory Worlds/Lua/server stack as learning targets, not as existing career claims.

- `profile/draft_portfolio_starpixie.html`
  - A4 print-oriented portfolio draft.
  - Includes placeholders for project screenshots and GIFs.

## Commands Run

- `git status --short`
- `git diff --stat`
- `git diff --ignore-space-at-eol --stat`
- `git diff -- _config.yml`
- `Get-Content -Raw -Encoding UTF8 _data\portfolio_projects.yml`
- `Get-Content -Raw -Encoding UTF8 plans\07_asset_manifest.md`
- `Get-Content -Raw -Encoding UTF8 plans\08_open_questions.md`
- `Get-Content -Raw -Encoding UTF8 plans\09_acceptance_test.md`
- `Get-ChildItem portfolio -Recurse`
- `Get-ChildItem profile`
- `bundle exec jekyll build`
- `jekyll build`
- `ruby -v`
- `gem list jekyll`
- `rg -n "Lua 실무|Node\.js.*실무|Redis.*실무|PostgreSQL.*실무|메이플스토리 월드 출시|라이브 서비스 장애 대응|최종 제출본" portfolio _data "profile\draft_resume_starpixie.html" "profile\draft_portfolio_starpixie.html"`
- `rg -n "<img|src=" portfolio "profile\draft_resume_starpixie.html" "profile\draft_portfolio_starpixie.html"`
- `rg -n "layout: portfolio|permalink:" portfolio`
- `rg -n "font-size: .*vw|letter-spacing: -|radial-gradient|linear-gradient|border-radius: 1[0-9]px|border-radius: 2[0-9]px" _layouts\portfolio.html portfolio "profile\draft_resume_starpixie.html" "profile\draft_portfolio_starpixie.html"`

## Build Result

Jekyll build was attempted but could not run in the current shell.

- `bundle exec jekyll build` failed because `bundle` is not available on PATH.
- `jekyll build` failed because `jekyll` is not available on PATH.
- `ruby -v` and `gem list jekyll` also failed because Ruby/Gem are not available on PATH.

No dependency installation, network download, deploy, remote push, or application submission was performed.

## Static Check Result

- Portfolio pages and detail page front matter exist:
  - `portfolio/index.md`
  - `portfolio/nunbora/index.md`
  - `portfolio/zerosugar-rune/index.md`
  - `portfolio/2d-platformer/index.md`
- No broken `<img>` or `src=` references were found in the new portfolio pages or draft HTML files.
- No forbidden career-claim pattern was found in the new portfolio pages, `_data/portfolio_projects.yml`, or draft HTML files.
- No viewport-scaled font sizes, negative letter spacing, gradient hero backgrounds, or >8px card-radius patterns were found in the new portfolio layout/pages/drafts.

## Current Git State Summary

Prework state recorded:

```text
?? "past projects/"
?? pdfs/
?? plans/
```

Current visible status includes:

```text
 M _config.yml
?? _data/
?? _layouts/portfolio.html
?? evidence/
?? "past projects/"
?? pdfs/
?? plans/
?? portfolio/
?? profile/draft_portfolio_starpixie.html
?? profile/draft_resume_starpixie.html
?? reference/
?? tools/
?? tmp/
```

Tracked diff summary:

```text
_config.yml | 8 ++++++++
```

Most new work is currently untracked because the project material folders and new portfolio files were not previously in git.

## Human Follow-Up

- Install or expose a local Jekyll build environment, or verify via GitHub Pages/GitHub Actions.
- Add curated screenshots/GIFs listed in `plans/07_asset_manifest.md`.
- Confirm final phone/email, resume photo, public links, and whether `profile/` should stay excluded from the public Jekyll site.
- Review Korean wording for the resume and portfolio drafts before PDF export.
- Keep checking PDF file size against the 50MB upload limit.

## Follow-Up Pass Notes

Additional code-evidence review was performed after the initial skeleton.

### Evidence Read

- NUNBORA
  - `GridInventoryModel.cs`: confirmed `CanPlaceItem`, `PlaceItem`, `TryRemove`, `AddItemQuantity`, item anchors, and multi-cell `ItemInstance` handling.
  - `PlayerItemInventoryQuery.cs`: confirmed `CountItem`, `HasItem`, `TryConsumeItem`, `BuildItemCounts`, and `HashSet<ItemInstance>` duplicate prevention.
  - `GlobalDragDropRouter.cs`: confirmed `ProcessDrop`, `DropAllPlayerItemsAt`, `ClearAllPlayerItemsWithoutDrop`, quickslot transfer, inventory transfer, and ground drop routing.
  - `ShopController.cs`: confirmed ghost placement, purchase approval wait state, sell catalog from player item counts, buy price and sell price separation, and sell flow through `PlayerItemInventoryQuery.TryConsumeItem`.

- Zerosugar Rune
  - `IInteractable.cs`, `PlayerInteraction.cs`: confirmed `Physics.OverlapSphere`, interaction cooldown, nearest interactable selection, and support for multiple `IInteractable` components on one object.
  - `TreasureChest.cs`, `LockedDoor.cs`: confirmed enemy-gated chest unlock, key reward, door/key interaction, hint text updates, and blocker removal after opening.
  - `SceneTransitionInteraction.cs`, `KeyCondition.cs`: confirmed condition checks, input/camera lock during transition, player stat saving, stage unlock, and scene loading.

- 2D Platformer
  - `PlayerController.cs`: confirmed `Idle`, `Move`, `Jump`, `Fall` state flow, foot raycasts, finish trigger, and stomp attack path.
  - `PlayerAttack.cs`, `WeaponController.cs`, `WeaponData.cs`: confirmed animation-window damage, `Physics2D.CircleCastAll`, duplicate hit prevention, and ScriptableObject weapon data.
  - `PlayerEvents.cs`, `GameManager.cs`: confirmed event-based UI/sound hooks and stage/restart flow.

### Files Strengthened

- `portfolio/nunbora/index.md`
  - Added code-grounded highlights, grid model details, shop purchase lifecycle, common item query details, and verification bullets.
- `portfolio/zerosugar-rune/index.md`
  - Added interaction selection details, chest/key flow, input/camera lock, and scene transition verification bullets.
- `portfolio/2d-platformer/index.md`
  - Added FSM, attack-window, duplicate hit prevention, ScriptableObject weapon data, and capture guidance.
- `profile/draft_resume_starpixie.html`
  - Updated project bullets with code-level evidence while keeping claims safe.
- `profile/draft_portfolio_starpixie.html`
  - Updated PDF draft pages with code-level proof points for NUNBORA, Zerosugar Rune, and 2D Platformer.
- `evidence/*/README-evidence.md`
  - Added exact implementation notes for later claim verification.
- `plans/11_claim_ledger.md`
  - Added safe wording, evidence, use location, and avoid-list for personal positioning, StarPixie fit, and all three projects.
- `plans/12_capture_shot_list.md`
  - Added exact screenshot/GIF filenames, what each capture must show, where it will be used, and what claim it proves.
- `plans/13_completion_audit.md`
  - Added requirement-by-requirement status so the remaining gates are explicit.

### Extra Verification Attempt

- `node -v` returned `v24.14.0`.
- Bundled runtime paths were found through `load_workspace_dependencies`.
- `require('playwright')` succeeded after adding the pnpm node module path to `NODE_PATH`.
- Browser screenshot generation failed because the expected Chromium executable was not installed:
  - `C:\Users\robor\AppData\Local\ms-playwright\chromium_headless_shell-1228\chrome-headless-shell-win64\chrome-headless-shell.exe`
- No browser download was performed.

## Second Follow-Up Pass Notes

This pass focused on traceability, capture planning, and Notion-like navigation.

### Files Added

- `plans/11_claim_ledger.md`
  - Maps each important claim to safe wording, evidence, intended use location, and overclaiming risks.
- `plans/12_capture_shot_list.md`
  - Defines exact screenshot/GIF filenames, what each capture should show, where it will be used, and what claim it proves.
- `plans/13_completion_audit.md`
  - Tracks completion against the original goal without redefining the goal around the current partial state.
- `plans/14_final_review_export_checklist.md`
  - Defines final browser QA, PDF export settings, final filename rules, and pre-submission stop checks.

### Files Updated

- `_layouts/portfolio.html`
  - Added quick-link/toc styling for detail pages.
- `portfolio/nunbora/index.md`
- `portfolio/zerosugar-rune/index.md`
- `portfolio/2d-platformer/index.md`
  - Added Notion-like quick links to jump to highlights, problem, design, implementation, verification, and evidence sections.
  - Added section ids and corrected the `#evidence` anchor to point to the Evidence Files block.
- `plans/07_asset_manifest.md`
  - Linked to the detailed capture shot list.
- `plans/09_acceptance_test.md`
  - Added claim ledger, capture shot list, and completion audit to the required artifacts/checks.
- `profile/draft_resume_starpixie.html`
  - Added page footers and extra bottom padding for PDF export clarity.
- `profile/draft_portfolio_starpixie.html`
  - Cleaned code-block indentation for PDF readability.

### Second Follow-Up Verification

- Required new plan files exist:
  - `plans/11_claim_ledger.md`
  - `plans/12_capture_shot_list.md`
  - `plans/13_completion_audit.md`
- Detail pages now contain `portfolio-toc` quick links.
- Each detail page now has an `id="evidence"` attached to the Evidence Files block.
- No broken `<img>` or `src=` references were found in:
  - `portfolio/`
  - `profile/draft_resume_starpixie.html`
  - `profile/draft_portfolio_starpixie.html`
- No forbidden career-claim pattern was found in the actual output files:
  - `portfolio/`
  - `_data/`
  - `evidence/`
  - `profile/draft_resume_starpixie.html`
  - `profile/draft_portfolio_starpixie.html`
- Note: running the forbidden-claim pattern against `plans/11_claim_ledger.md` intentionally finds the avoid-list examples. That is expected and is not an output-file violation.
- Full YAML parsing was not available because neither system Python nor bundled Python has `yaml` installed, and bundled Node did not expose `yaml` or `js-yaml`. A text-structure check confirmed the expected three project ids, detail paths, evidence sections, and asset sections in `_data/portfolio_projects.yml`.

## Third Follow-Up Pass Notes

This pass focused on PDF export readiness and final review flow.

### Files Added

- `plans/14_final_review_export_checklist.md`
  - Defines final input checks, content review order, web QA, PDF source QA, recommended print settings, final file naming, and pre-submission stop checks.

### Files Updated

- `profile/draft_resume_starpixie.html`
  - Added page footers to distinguish resume and cover-letter source pages.
  - Increased bottom padding to reduce footer overlap risk during PDF export.
- `profile/draft_portfolio_starpixie.html`
  - Cleaned code-block indentation in Zerosugar Rune and 2D Platformer sections.
- `plans/09_acceptance_test.md`
  - Added `plans/14_final_review_export_checklist.md` to required artifacts and reporting checks.
- `plans/13_completion_audit.md`
  - Added the final review/export checklist as a remaining completion gate.

### Third Follow-Up Verification

- Required review/export files exist:
  - `plans/14_final_review_export_checklist.md`
  - `plans/11_claim_ledger.md`
  - `plans/12_capture_shot_list.md`
  - `plans/13_completion_audit.md`
  - `profile/draft_resume_starpixie.html`
  - `profile/draft_portfolio_starpixie.html`
- No missing quick-link anchor targets were found in:
  - `portfolio/nunbora/index.md`
  - `portfolio/zerosugar-rune/index.md`
  - `portfolio/2d-platformer/index.md`
- No broken `<img>` or `src=` references were found in the new portfolio pages or draft HTML files.
- No forbidden career-claim pattern was found in the actual output files.
- A Python quick-link test failed twice because of PowerShell quoting issues; the final PowerShell `[regex]` anchor test succeeded.

## Fourth Follow-Up Pass Notes

This pass focused on draft PDF render verification for the standalone HTML sources.

### Render Tools Used

- Existing local Chrome:
  - `C:\Program Files\Google\Chrome\Application\chrome.exe`
- Poppler tools from the Codex primary runtime:
  - `pdfinfo.exe`
  - `pdftoppm.exe`

No browser download, dependency installation, deploy, remote push, or application submission was performed.

### Draft PDFs Generated For Verification Only

These files are render-check artifacts, not final submission PDFs:

- `tmp/pdfs/draft_resume_starpixie_render_check.pdf`
  - Pages: 2
  - Size: 275,274 bytes
  - A4 page size confirmed by `pdfinfo`
- `tmp/pdfs/draft_portfolio_starpixie_render_check.pdf`
  - Pages: 7
  - Size: 281,841 bytes
  - A4 page size confirmed by `pdfinfo`

Both draft render-check PDFs are far below the 50MB upload limit, but final PDF export must be repeated after human review and final captures are added.

### Visual QA Performed

- Rendered PDF pages to PNGs under `tmp/pdfs/rendered/`.
- Inspected:
  - `resume-1.png`
  - `resume-2.png`
  - `portfolio-1.png`
  - `portfolio-2.png`
  - `portfolio-4.png`
  - `portfolio-7.png`
- Resume initially rendered as 3 pages, then `profile/draft_resume_starpixie.html` was compressed to 2 pages.
- Portfolio page 4 had an awkward title wrap; `profile/draft_portfolio_starpixie.html` now uses `.title-tight` for that long page title.

### Fourth Follow-Up Verification

- `profile/draft_resume_starpixie.html` renders to a 2-page A4 draft PDF without observed overlap in the inspected pages.
- `profile/draft_portfolio_starpixie.html` renders to a 7-page A4 draft PDF without observed overlap in the inspected pages.
- No final PDF filenames were used.
- Jekyll web rendering remains unverified because the local shell still lacks Ruby/Bundler/Jekyll.

## Final Sanity Check

After the fourth follow-up updates, these checks were rerun:

- Forbidden career-claim pattern check against actual output files:
  - `portfolio/`
  - `_data/`
  - `evidence/`
  - `profile/draft_resume_starpixie.html`
  - `profile/draft_portfolio_starpixie.html`
  - Result: no matches.
- Broken media reference check:
  - `rg -n "<img|src=" portfolio "profile\draft_resume_starpixie.html" "profile\draft_portfolio_starpixie.html"`
  - Result: no matches.
- PDF render-check metadata:
  - Resume: 2 pages, A4, 275,274 bytes.
  - Portfolio: 7 pages, A4, 281,841 bytes.
- `git diff --stat` for tracked files still shows only `_config.yml` as a tracked modification. Most generated work is untracked.

`tmp/pdfs/` contains local render-check artifacts and PNGs used for verification. They should be treated as intermediate proof files, not as final deliverables.

## Fifth Follow-Up Pass Notes

This pass focused on web portfolio visual verification without installing Ruby/Jekyll.

### Files Added

- `tools/render-portfolio-preview.mjs`
  - Generates static local preview HTML from:
    - `_layouts/portfolio.html`
    - `_data/portfolio_projects.yml`
    - `portfolio/index.md`
    - the three portfolio detail pages
  - Handles only the Liquid/YAML subset used by the current portfolio pages.
  - Writes preview files under `tmp/portfolio-preview/`.
- `tools/capture-portfolio-preview.mjs`
  - Uses Playwright with the existing local Chrome executable.
  - Captures desktop and mobile full-page screenshots for each preview page.
  - Writes `tmp/portfolio-preview/visual-check.json`.

These scripts are verification helpers. They do not replace a real Jekyll build.

### Commands Run

- `node tools/render-portfolio-preview.mjs`
- `node tools/capture-portfolio-preview.mjs`
- `rg -n -F "{{" tmp\portfolio-preview`
- `rg -n -F "{%" tmp\portfolio-preview`
- `rg -n "<img|src=" tmp\portfolio-preview`
- `rg -n "font-size: .*vw|letter-spacing: -|radial-gradient|linear-gradient|border-radius: 1[0-9]px|border-radius: 2[0-9]px" _layouts\portfolio.html portfolio "profile\draft_resume_starpixie.html" "profile\draft_portfolio_starpixie.html" tools\render-portfolio-preview.mjs`

### Preview Artifacts Generated

- `tmp/portfolio-preview/portfolio/index.html`
- `tmp/portfolio-preview/portfolio/nunbora/index.html`
- `tmp/portfolio-preview/portfolio/zerosugar-rune/index.html`
- `tmp/portfolio-preview/portfolio/2d-platformer/index.html`
- `tmp/portfolio-preview/visual-check.json`
- `tmp/portfolio-preview/screenshots/portfolio-desktop.png`
- `tmp/portfolio-preview/screenshots/portfolio-mobile.png`
- `tmp/portfolio-preview/screenshots/nunbora-desktop.png`
- `tmp/portfolio-preview/screenshots/nunbora-mobile.png`
- `tmp/portfolio-preview/screenshots/zerosugar-rune-desktop.png`
- `tmp/portfolio-preview/screenshots/zerosugar-rune-mobile.png`
- `tmp/portfolio-preview/screenshots/2d-platformer-desktop.png`
- `tmp/portfolio-preview/screenshots/2d-platformer-mobile.png`

### Fifth Follow-Up Verification

- Static preview generation completed for all 4 web portfolio pages.
- Playwright captured 8 screenshots:
  - 4 pages at desktop width.
  - 4 pages at mobile width.
- `visual-check.json` reported for every captured page:
  - `unresolvedLiquid: false`
  - `brokenImages: 0`
  - `textOverflow: []`
  - body text present.
- Final rerun after documentation updates also found:
  - no forbidden career-claim pattern in actual output files or preview HTML
  - no `<img>` or `src=` references in actual output files or preview HTML
  - no unresolved `{{` or `{%` Liquid tags in `tmp/portfolio-preview`
  - no viewport font sizing, negative letter spacing, gradient backgrounds, or oversized card radius matches in the checked portfolio/profile/tool files
- Manual inspection was performed for:
  - `portfolio-desktop.png`
  - `nunbora-desktop.png`
  - `nunbora-mobile.png`
- Observed result:
  - Main portfolio page reads cleanly on desktop.
  - NUNBORA detail page keeps the problem -> constraint -> design -> implementation -> verification flow.
  - Mobile NUNBORA page has no observed overlap; the header links wrap but remain readable.
  - Evidence file paths in the right/mobile evidence list wrap densely, but do not overflow.

### Remaining Web Caveat

This is stronger than source-only inspection, but it is still not a real Jekyll build. The final web gate remains:

- install or expose Ruby/Bundler/Jekyll
- run `bundle exec jekyll build`
- inspect the actual generated GitHub Pages output

## Sixth Follow-Up Pass Notes

This pass changed the website direction from "portfolio section inside an old personal/blog site" to "portfolio-first website."

### Files Added Or Updated

- `index.md`
  - Replaced the old short About Me home page with the portfolio home.
- `_includes/portfolio-home-content.html`
  - Shared portfolio-home content used by both `/` and `/portfolio/`.
- `portfolio/index.md`
  - Now delegates to the shared portfolio-home include.
- `_config.yml`
  - Updated site metadata to Korean portfolio metadata.
  - Changed timezone to `Asia/Seoul`.
  - Replaced blog/category/search navigation with portfolio project navigation:
    - `/`
    - `/portfolio/nunbora/`
    - `/portfolio/zerosugar-rune/`
    - `/portfolio/2d-platformer/`
    - GitHub
- `tools/render-portfolio-preview.mjs`
  - Now expands `portfolio-home-content.html`.
  - Now renders the root home page preview.
- `tools/capture-portfolio-preview.mjs`
  - Now captures the root home page preview.

### Sixth Follow-Up Verification

- `node tools/render-portfolio-preview.mjs`
  - Generated 5 preview pages:
    - `/`
    - `/portfolio/`
    - `/portfolio/nunbora/`
    - `/portfolio/zerosugar-rune/`
    - `/portfolio/2d-platformer/`
- `node tools/capture-portfolio-preview.mjs`
  - Captured 10 screenshots:
    - 5 pages at desktop width.
    - 5 pages at mobile width.
- `tmp/portfolio-preview/visual-check.json` reports for every captured page:
  - `unresolvedLiquid: false`
  - `brokenImages: 0`
  - `textOverflow: []`
- Final rerun after aligning the preview navigation with the new portfolio navigation still captured 10 screenshots with no unresolved Liquid, broken images, or text overflow.
- Manual inspection was performed for:
  - `home-desktop.png`
  - `home-mobile.png`
- Observed result:
  - The root page now reads as a portfolio home, not the old personal/About Me page.
  - Desktop and mobile home layouts show no observed overlap.
  - The project navigation and "representative project" calls to action are visible.

### Remaining Web Caveat

The site still needs a true Jekyll build once Ruby/Bundler/Jekyll is available locally or through CI.

## Seventh Follow-Up Pass Notes

This pass made the portfolio pages visually independent from the old blog/theme chrome.

### Files Updated

- `_layouts/portfolio.html`
  - Removed the old `site-header.html` include.
  - Removed the old `site-footer.html` include.
  - Added a portfolio-native sticky header, project navigation, and footer.
  - Added portfolio-specific body typography so the portfolio pages do not rely on the blog theme's visual identity.
- `tools/render-portfolio-preview.mjs`
  - Updated the preview shell to match the new portfolio-native header/footer.

### Seventh Follow-Up Verification

- `node tools/render-portfolio-preview.mjs`
  - Generated 5 preview pages.
- `node tools/capture-portfolio-preview.mjs`
  - Captured 10 screenshots.
- `tmp/portfolio-preview/visual-check.json` reports for every captured page:
  - `unresolvedLiquid: false`
  - `brokenImages: 0`
  - `textOverflow: []`
- Manual inspection was performed for:
  - `home-desktop.png`
  - `home-mobile.png`
- Observed result:
  - The root page now reads as a standalone portfolio site, not a blog theme with a portfolio section.
  - Desktop and mobile navigation are visible and do not overlap the hero or project cards.
  - The footer shows portfolio contact information instead of the old generic site footer.

### Remaining Web Caveat

True Jekyll build verification is still pending until Ruby/Bundler/Jekyll is available.
