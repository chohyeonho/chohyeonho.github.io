# 사용자용 작업 요약

작성일: 2026-07-09

## 한 줄 결론

기존 블로그/개인 페이지 느낌을 줄이고, 루트(`/`)부터 스타픽시 지원용 게임플레이 프로그래머 포트폴리오처럼 보이도록 1차 웹 포폴 골격과 PDF 초안을 만들었다. 아직 최종 제출본은 아니고, 이미지/GIF 캡처와 실제 Jekyll 빌드 확인이 남아 있다.

## 이번에 만든 것

### 웹 포트폴리오

- 루트 홈 `index.md`를 포트폴리오 홈으로 교체했다.
- `/portfolio/`도 같은 포트폴리오 홈을 보여주도록 정리했다.
- 포트폴리오 전용 레이아웃 `_layouts/portfolio.html`을 만들고, 기존 블로그 헤더/푸터 대신 포트폴리오 전용 상단 네비게이션과 푸터를 붙였다.
- 공통 홈 콘텐츠는 `_includes/portfolio-home-content.html`로 분리했다.
- 상단 네비게이션은 `_config.yml`에서 아래 흐름으로 바꿨다.
  - Portfolio
  - NUNBORA
  - Zerosugar Rune
  - 2D Platformer
  - GitHub

### 프로젝트 상세 페이지

- `portfolio/nunbora/index.md`
  - 대표 프로젝트.
  - 상점, 그리드 인벤토리, 퀵슬롯, 상자, 드래그 앤 드롭, 사망 드랍/라운드 전환 상태 생명주기, 공용 아이템 조회 API를 중심으로 구성했다.
- `portfolio/zerosugar-rune/index.md`
  - `IInteractable` 기반 상호작용, 문/열쇠/씬 전환, 레벨 구조와 협업 조정 경험을 중심으로 구성했다.
- `portfolio/2d-platformer/index.md`
  - 개인 학습 프로젝트로서 FSM, 공격 컴포넌트, 무기 데이터, 게임 루프 확장을 성장 근거로 정리했다.

### 콘텐츠 데이터

- `_data/portfolio_projects.yml`에 프로젝트 요약 데이터를 분리했다.
- 상세 페이지에는 "문제 -> 원인/제약 -> 설계 선택 -> 구현 -> 검증/결과" 흐름을 넣었다.
- 이미지/GIF는 아직 실제 파일을 걸지 않고, 깨진 링크 대신 placeholder와 필요한 캡처 목록으로 남겼다.

### 이력서/포트폴리오 PDF 초안

- 기존 `profile` HTML은 덮어쓰지 않았다.
- 새 초안으로 아래 두 파일을 만들었다.
  - `profile/draft_resume_starpixie.html`
  - `profile/draft_portfolio_starpixie.html`
- 렌더 확인용 PDF도 생성했다.
  - `tmp/pdfs/draft_resume_starpixie_render_check.pdf`
  - `tmp/pdfs/draft_portfolio_starpixie_render_check.pdf`

## 안전하게 처리한 부분

- 선배 포트폴리오는 구조만 참고하고 문장 복사는 하지 않는 방향으로 잡았다.
- Lua, Node.js, Redis, PostgreSQL, 메이플스토리 월드 실무 경험은 사실처럼 쓰지 않았다.
- 대신 Unity/C#, Photon, UI/상태 흐름, 문제 추적, 새 플랫폼 학습 의지로 연결했다.
- 원격 push, deploy, 지원서 제출은 하지 않았다.
- `git reset`, `git checkout`, `git clean` 같은 기존 변경사항을 날릴 수 있는 명령은 쓰지 않았다.

## 확인한 것

### 웹 미리보기

아래 스크립트로 정적 미리보기 HTML과 스크린샷을 만들었다.

```powershell
node tools/render-portfolio-preview.mjs
node tools/capture-portfolio-preview.mjs
```

생성된 미리보기:

- `tmp/portfolio-preview/index.html`
- `tmp/portfolio-preview/portfolio/index.html`
- `tmp/portfolio-preview/portfolio/nunbora/index.html`
- `tmp/portfolio-preview/portfolio/zerosugar-rune/index.html`
- `tmp/portfolio-preview/portfolio/2d-platformer/index.html`

Playwright 캡처 결과:

- 데스크톱/모바일 총 10장 캡처 완료.
- `tmp/portfolio-preview/visual-check.json` 기준:
  - unresolved Liquid 없음
  - broken image 없음
  - text overflow 없음

직접 확인한 대표 이미지:

- `tmp/portfolio-preview/screenshots/home-desktop.png`
- `tmp/portfolio-preview/screenshots/home-mobile.png`

### PDF 렌더 확인

렌더 확인용 PDF 크기:

- 이력서 PDF 확인본: 약 256KB, A4 2페이지
- 포트폴리오 PDF 확인본: 약 249KB, A4 7페이지

둘 다 50MB 제한에는 한참 아래다. 단, 이것들은 최종 제출본이 아니라 레이아웃 확인용 초안이다.

## 아직 못 한 것

- 로컬에 Ruby/Bundler/Jekyll이 잡혀 있지 않아서 진짜 `jekyll build`는 통과 확인을 못 했다.
- 실제 GitHub Pages 결과물도 아직 브라우저로 확인하지 않았다.
- 포트폴리오용 실제 스크린샷/GIF/영상 캡처가 아직 없다.
- PDF 문장 톤은 사람이 한 번 더 읽고 다듬어야 한다.
- 최종 PDF 파일명으로 저장하거나 제출용이라고 이름 붙이지 않았다.

## 다음에 네가 보면 되는 파일

먼저 볼 것:

- `plans/10_work_report.md`
- `plans/13_completion_audit.md`
- `plans/14_final_review_export_checklist.md`
- `plans/07_asset_manifest.md`
- `plans/12_capture_shot_list.md`

웹 포폴 확인:

- `index.md`
- `_layouts/portfolio.html`
- `_includes/portfolio-home-content.html`
- `portfolio/index.md`
- `portfolio/nunbora/index.md`
- `portfolio/zerosugar-rune/index.md`
- `portfolio/2d-platformer/index.md`

PDF 초안 확인:

- `profile/draft_resume_starpixie.html`
- `profile/draft_portfolio_starpixie.html`

렌더 확인물:

- `tmp/portfolio-preview/screenshots/`
- `tmp/pdfs/`

## 다음 작업 추천 순서

1. `tmp/portfolio-preview/screenshots/home-desktop.png`와 `home-mobile.png`를 보고 웹 첫인상이 괜찮은지 판단한다.
2. `plans/12_capture_shot_list.md`를 보고 NUNBORA 중심으로 스크린샷/GIF를 먼저 채운다.
3. Ruby/Bundler/Jekyll 환경을 잡고 `bundle exec jekyll build`를 돌린다.
4. 실제 `/`, `/portfolio/`, `/portfolio/nunbora/`를 데스크톱/모바일에서 다시 확인한다.
5. `profile/draft_resume_starpixie.html`, `profile/draft_portfolio_starpixie.html` 문장을 최종 톤으로 손본다.
6. 마지막에 PDF로 다시 뽑고, 50MB 이하인지 확인한 뒤 제출용 파일명을 붙인다.

## 현재 상태

완성본이라기보다는 "지원용 포트폴리오 웹사이트와 PDF 초안의 1차 뼈대"까지 온 상태다. 이제 남은 핵심은 실제 이미지/GIF를 채우고, Jekyll 빌드와 최종 문장 검수를 통과시키는 일이다.
