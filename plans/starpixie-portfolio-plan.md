# 스타픽시 메이플스타 지원용 이력서/포트폴리오 제작 계획

## Summary

- 최종 제출물은 `이력서 PDF`와 `포트폴리오 PDF` 2개로 만든다.
- 원본은 HTML로 작성하고, 완성 후 이미지 기반 PDF로 변환하되 포트폴리오 PDF의 웹 상세 페이지 링크는 PDF 주석 링크로 보존한다.
- Notion은 편집 대상이 아니라 선배 포폴의 구성 참고용으로만 사용한다.
- GitHub Pages 사이트에는 상단 `Blog` 옆에 `Portfolio` 탭을 추가하고, `/portfolio/` 아래에 선배 포폴처럼 상세 웹 포트폴리오를 구축한다.

## Key Changes

- `_config.yml`의 `navigation_header`에 `Portfolio` 탭을 추가해 `/portfolio/`로 연결한다.
- 제출용 HTML은 기존 `profile/조현호_게임플레이_프로그래머_이력서.html`, `profile/조현호_게임플레이_프로그래머_포트폴리오.html`을 기준으로 재작성한다.
- 상세 웹 포폴은 `portfolio/` 아래에 만든다.
  - `/portfolio/`: 메인 포트폴리오, 자기소개, 핵심 프로젝트 요약, 스타픽시 지원 동기
  - `/portfolio/nunbora/`: NUNBORA 상세
  - `/portfolio/zerosugar-rune/`: Zerosugar Rune 상세
  - `/portfolio/2d-platformer/`: 개인 프로젝트 상세
- 공통 자산은 `portfolio/assets/`와 `profile/assets/`에 정리하고, PDF용 HTML과 웹 상세 페이지가 같은 이미지/GIF/코드 근거를 공유하게 한다.

## Content Strategy

- 스타픽시 공고의 핵심 요구를 기준으로 포트폴리오 메시지를 재정렬한다.
  - 메이플스토리 월드/Lua는 아직 직접 경험이 부족하므로 "새 플랫폼을 빠르게 학습해 결과로 연결하는 사람"으로 포지셔닝한다.
  - Unity/C#/Photon 경험은 "클라이언트 게임플레이, UI, 상태 관리, 네트워크 상태 불일치 해결" 근거로 사용한다.
  - AI 도구 경험은 공고의 AI 페어 프로그래밍 요구와 연결하되, "최종 판단과 검증은 직접 책임"한다는 톤으로 쓴다.
  - PlayXpo 전시 후기와 스타픽시 강연 글은 "실제 유저 반응, 라이브 서비스 감각, 지원 동기" 근거로 활용한다.
- 선배 포폴에서 참고할 형식:
  - 메인 페이지에서 프로젝트를 빠르게 훑게 하고, 자세한 기술 설명은 상세 페이지로 보낸다.
  - 각 상세 페이지는 `문제 -> 원인/제약 -> 설계 선택 -> 구현 -> 검증/결과` 흐름으로 쓴다.
  - 코드 조각, 다이어그램, GIF/스크린샷, 트러블슈팅 사례를 함께 배치한다.
- 포트폴리오 PDF는 10~14페이지 정도로 압축하고, 상세 설명은 웹 포폴 링크로 넘긴다.

## Build And PDF Plan

- HTML은 로딩이 느려도 괜찮게 고해상도 이미지와 풍부한 시각 자료를 사용한다.
- PDF 변환은 Playwright로 HTML을 렌더링한 뒤 각 페이지를 고해상도 이미지로 캡처하고, `reportlab`으로 이미지 기반 PDF를 조립한다.
- 포트폴리오 PDF 안의 "자세히 보기" 링크는 DOM에서 좌표를 수집한 뒤 PDF에 링크 annotation을 덧씌워 클릭 가능하게 만든다.
- 웹 포폴은 Jekyll 사이트 안에서 동작하게 만들고, 필요하면 별도 `portfolio` 전용 레이아웃/CSS를 추가해 기존 블로그 테마와 충돌하지 않게 한다.

## Needed Materials Before Implementation

- NUNBORA, Zerosugar Rune, 2D Platformer 코드 저장소 또는 핵심 코드 파일.
- 프로젝트별 스크린샷, GIF, 플레이 영상 링크, Steam/itch/GitHub 링크.
- 각 프로젝트에서 실제로 맡은 범위와 팀 규모/기간이 맞는지 확인할 수 있는 메모.
- 스타픽시 지원서에 넣을 최신 연락처, 입사 가능일, 학력 상태.
- PDF에 넣어도 되는 공개 가능 코드/이미지 범위.

## Test Plan

- Jekyll 빌드로 `/portfolio/` 라우트와 상단 메뉴가 정상 동작하는지 확인한다.
- 데스크톱/모바일 브라우저 스크린샷으로 웹 포폴 레이아웃, 이미지 로딩, 링크 이동을 확인한다.
- 제출용 HTML은 PDF 변환 전후로 페이지 잘림, 글자 겹침, 이미지 깨짐, 링크 좌표를 검증한다.
- 생성된 PDF는 Poppler로 PNG 렌더링해 전 페이지 시각 검수하고, `pypdf`로 링크 annotation 존재 여부를 확인한다.

## Assumptions

- 노션에는 새 포폴을 만들지 않는다.
- 현재 `pdfs/`의 스타픽시 공고 PDF와 지원서 미리보기 PDF를 기준으로 지원 방향을 잡는다.
- 거짓으로 보일 수 있는 Lua/Node/Redis/PostgreSQL 경험은 만들지 않고, 부족한 부분은 학습 속도와 인접 경험으로 보완한다.
- 상세 웹 포폴은 선배 Notion의 구조를 참고하되, 결과물은 GitHub Pages 리포지토리 안의 정적 웹페이지로 구현한다.
