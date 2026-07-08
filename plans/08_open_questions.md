# Open Questions

These questions should not block the 1st implementation pass. Continue with placeholders and safe wording.

## Personal/Resume

- Confirm final phone number formatting: current truth table uses `010-9342-1306`.
- Confirm whether `roborobot17@gmail.com` or the application-preview spaced address should be treated as final. Current truth table uses `roborobot17@gmail.com`.
- Confirm whether "2026년 7월부터 풀타임 가능" and "입사 확정 시 휴학 예정" should both appear in final PDF.

## Assets

- Need curated screenshots/GIFs listed in `plans/07_asset_manifest.md`.
- Need final profile photo for resume PDF if the existing `profile/img-000.jpg` is not present or not intended for final use.
- Need confirmation whether PlayXpo booth photos can be included publicly.

## Public Links

- Confirm final deployed GitHub Pages domain for `/portfolio/` links.
- Confirm final Steam, itch.io, GitHub, YouTube links to include.

## Content Scope

- Confirm how much self-introduction/essay should remain in resume PDF versus portfolio PDF.
- Confirm whether Zerosugar PM/level-design work should be emphasized as much as implementation work or kept secondary.
- Confirm whether World IT Show reflection should be used in final application or omitted to keep the story focused.

## Build/Release

- Confirm whether final PDF conversion should be image-only or hybrid text/image with clickable annotations.
- Confirm whether generated PDFs should be committed later or kept as local output artifacts only.
- Current local shell does not have `ruby`, `bundle`, or `jekyll` available on PATH. Confirm whether to install Ruby/Bundler locally, use WSL, or rely on GitHub Pages/GitHub Actions for the next web build verification.
- Playwright packages are available through the Codex bundled Node runtime, but the Chromium browser executable is not installed at the expected local path. Existing local Chrome worked for standalone HTML-to-PDF render checks and static web preview screenshots; confirm whether to install Playwright browsers or keep using local Chrome/Edge for future visual QA.
- Confirm whether `profile/` should remain excluded from the Jekyll public site while keeping the HTML drafts as local PDF sources.
