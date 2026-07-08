# Web Portfolio Architecture

## Routes

- `/`
  - 사이트 첫 화면.
  - 기존 자기소개/블로그형 홈을 포트폴리오 메인으로 교체한다.
  - `/portfolio/`와 같은 핵심 포트폴리오 콘텐츠를 공유한다.

- `/portfolio/`
  - 포트폴리오 메인 alias.
  - 자기소개, 스타픽시 지원 맥락, 프로젝트 요약, 상세 페이지 링크를 제공한다.

- `/portfolio/nunbora/`
  - 대표 프로젝트 상세.
  - 인벤토리/상점/퀵슬롯/상자/드래그 앤 드롭/아이템 조회/사망 드랍 생명주기 중심.

- `/portfolio/zerosugar-rune/`
  - 레벨 디자인, 상호작용, 문/열쇠 조건, 씬 전환, PM/통합 경험 중심.

- `/portfolio/2d-platformer/`
  - 개인 학습, 공격 컴포넌트, 플레이어/적 구조, 매니저 분리, 성장 경험 중심.

## Data Shape

프로젝트 정보는 `_data/portfolio_projects.yml`에 둔다.

각 프로젝트는 다음 필드를 가진다.

- `id`
- `title`
- `period`
- `team`
- `role`
- `stack`
- `summary`
- `highlights`
- `links`
- `evidence`
- `needed_assets`

페이지 본문은 Markdown으로 작성하고, 반복 요약 데이터는 YAML에서 참조한다.

## Layout Strategy

- 기존 Jekyll theme와 충돌하지 않도록 `portfolio` 전용 layout을 추가한다.
- `portfolio` layout은 기존 Alembic `site-header`/`site-footer`를 사용하지 않고, 포트폴리오 전용 header/nav/footer를 직접 렌더한다.
- 카드 안에 카드를 중첩하지 않고, 섹션은 넓은 band와 constrained inner content로 구성한다.
- 이미지가 없는 곳은 `.portfolio-placeholder` 컴포넌트로 명확히 표시한다.

## Navigation

`_config.yml`의 `navigation_header`는 블로그/카테고리 중심이 아니라 포트폴리오 프로젝트 중심으로 둔다.

```yml
- title: Portfolio
  url: /
- title: NUNBORA
  url: /portfolio/nunbora/
- title: Zerosugar Rune
  url: /portfolio/zerosugar-rune/
- title: 2D Platformer
  url: /portfolio/2d-platformer/
- title: GitHub
  url: https://github.com/chohyeonho
```

## Visual Direction

- 게임 포트폴리오답게 프로젝트명과 담당 기능을 첫 화면에서 바로 보이게 한다.
- SaaS식 포트폴리오처럼 지나치게 조용한 표만 나열하지 않고, 게임 화면이 들어갈 자리와 코드 근거가 함께 보이게 구성한다.
- 현재 이미지가 없으면 필요한 캡처명을 placeholder와 asset manifest에 남긴다.

## Local Preview QA

로컬에 Ruby/Bundler/Jekyll이 없을 때는 다음 보조 스크립트로 중간 렌더 검증을 수행한다.

```powershell
$env:NODE_PATH = 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules;C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\.pnpm\node_modules'
& 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tools\render-portfolio-preview.mjs
& 'C:\Users\robor\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' tools\capture-portfolio-preview.mjs
```

- 출력 위치: `tmp/portfolio-preview/`
- 스크린샷 위치: `tmp/portfolio-preview/screenshots/`
- 자동 검사 결과: `tmp/portfolio-preview/visual-check.json`

주의: 이 방식은 현재 페이지에서 쓰는 Liquid/YAML 패턴만 처리하는 정적 프리뷰다. 최종 검증은 여전히 실제 `bundle exec jekyll build` 결과로 해야 한다.
