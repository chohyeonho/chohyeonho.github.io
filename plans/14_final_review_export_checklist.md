# Final Review And Export Checklist

Status: future checklist. Do not treat current drafts as final submitted files.

## Inputs Needed Before Final Export

- Confirm final contact details:
  - email: `roborobot17@gmail.com`
  - phone: `010-9342-1306`
  - GitHub Pages URL
  - GitHub / Steam / itch.io / YouTube links
- Confirm whether to include a profile photo in the resume PDF.
- Add or intentionally skip captures from `plans/12_capture_shot_list.md`.
- Confirm whether PlayXpo booth photos can be used publicly.
- Confirm whether `profile/` remains excluded from the public Jekyll build.

## Content Review Order

1. Open `plans/11_claim_ledger.md`.
2. Review `profile/draft_resume_starpixie.html`.
3. Review `profile/draft_portfolio_starpixie.html`.
4. Review `/portfolio/` and the three detail pages.
5. For every strong sentence, check whether the claim exists in the claim ledger.
6. If a sentence feels stronger than the evidence, soften it before export.
7. Keep MapleStory Worlds/Lua/server-stack language as learning/onboarding language, not existing work experience.

## Web Portfolio QA

Run this after a Jekyll environment exists:

```powershell
bundle exec jekyll build
bundle exec jekyll serve
```

Then inspect:

- `http://127.0.0.1:4000/portfolio/`
- `http://127.0.0.1:4000/portfolio/nunbora/`
- `http://127.0.0.1:4000/portfolio/zerosugar-rune/`
- `http://127.0.0.1:4000/portfolio/2d-platformer/`

Check desktop and mobile widths:

- Navigation shows `Portfolio`.
- Quick links scroll to the intended sections.
- Placeholder blocks are visible where captures are missing.
- No broken image icon appears.
- Project pages read as problem -> constraint -> design -> implementation -> verification.
- Evidence file list is visible on each detail page.

Intermediate local preview QA can be rerun before Jekyll is available:

```powershell
$env:NODE_PATH = 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules;C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\.pnpm\node_modules'
& 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tools\render-portfolio-preview.mjs
& 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tools\capture-portfolio-preview.mjs
```

This intermediate check should not replace the final Jekyll build.

## PDF Source QA

Current draft render-check artifacts exist under `tmp/pdfs/`, but they are not final submission PDFs.

Open locally in a browser:

- `profile/draft_resume_starpixie.html`
- `profile/draft_portfolio_starpixie.html`

Check:

- Every A4 page starts at the top of a new page in print preview.
- Text does not overlap footers.
- Placeholder boxes do not cover text.
- Code blocks fit inside their pages.
- Korean line breaks look natural enough for review.
- Links are readable and final.
- No final PDF filename says "final" until human review is complete.

## PDF Export Settings

Recommended browser print settings:

- Destination: Save to PDF
- Paper: A4
- Margins: None
- Scale: 100%
- Background graphics: On
- Headers and footers: Off

After export:

- Resume PDF under 50MB.
- Portfolio PDF under 50MB.
- Open both PDFs and inspect all pages manually.
- Confirm text is selectable where possible.
- Confirm images/GIF alternatives are readable if GIFs become still frames.

## Final File Naming

Use only after review:

- `조현호_스타픽시_메이플스타_이력서.pdf`
- `조현호_스타픽시_메이플스타_포트폴리오.pdf`

Do not use these names for current drafts.

## Pre-Submission Stop Check

Before any submission:

- No claim of Lua practical work experience.
- No claim of Node.js/Redis/PostgreSQL practical work experience.
- No claim of MapleStory Worlds launch/production experience.
- No claim of live-service incident-response professional experience.
- No senior portfolio wording copied.
- No private/private-team-only information exposed.
- File sizes meet upload limits.
- Human has reviewed the final PDF visually.
