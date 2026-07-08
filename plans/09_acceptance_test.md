# Acceptance Test

## Required Files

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
- `plans/14_final_review_export_checklist.md`
- `plans/15_pdf_source_notes.md`
- `index.md`
- `_includes/portfolio-home-content.html`
- `portfolio/index.md`
- `portfolio/nunbora/index.md`
- `portfolio/zerosugar-rune/index.md`
- `portfolio/2d-platformer/index.md`
- `_data/portfolio_projects.yml`
- `profile/draft_resume_starpixie.html`
- `profile/draft_portfolio_starpixie.html`
- `tools/render-portfolio-preview.mjs`
- `tools/capture-portfolio-preview.mjs`

## Functional Checks

- Header navigation includes `Portfolio`.
- Portfolio pages use the portfolio-native header/footer instead of the old blog/theme header as the primary chrome.
- `/` renders as the portfolio home, not the old short About Me page.
- `/portfolio/` renders.
- `/portfolio/nunbora/` renders.
- `/portfolio/zerosugar-rune/` renders.
- `/portfolio/2d-platformer/` renders.
- Missing images appear as placeholders, not broken links.
- Jekyll build or the best available local build command is attempted.
- If PDF render checks are run, draft artifacts are clearly marked as verification outputs, not final submission PDFs.
- If Jekyll is unavailable, static preview generation and screenshot capture can be used as an intermediate QA step, but not as final Jekyll proof.

## Content Checks

- No claim of Lua work experience.
- No claim of Node.js/Redis/PostgreSQL work experience.
- No claim of MapleStory Worlds launch/production experience.
- Senior portfolio wording is not copied.
- NUNBORA is presented as the representative project.
- Zerosugar Rune and 2D Platformer are framed with evidence-appropriate scope.
- Any important claim in the drafts can be traced through `plans/11_claim_ledger.md`.
- PDF-derived motivation and project-report claims can be traced through `plans/15_pdf_source_notes.md`.
- Any missing image/GIF placeholder can be traced through `plans/12_capture_shot_list.md`.
- Final review/export steps are documented in `plans/14_final_review_export_checklist.md`.

## Reporting Checks

- `plans/10_work_report.md` lists changed files.
- `plans/10_work_report.md` lists commands run.
- `plans/10_work_report.md` lists build result and failures if any.
- `plans/08_open_questions.md` lists decisions or facts that still need human confirmation.
- `plans/13_completion_audit.md` explains which gates remain unverified.
- `plans/14_final_review_export_checklist.md` states the browser/PDF QA order and stop checks.
- `plans/10_work_report.md` records any generated draft PDF artifacts and their file sizes.
- `plans/10_work_report.md` records any generated web preview screenshots and the visual-check result.
