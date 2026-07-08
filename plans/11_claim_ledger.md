# Claim Ledger

Purpose: keep portfolio wording verifiable and prevent accidental overclaiming.

## Personal Positioning

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| Applicant identity | 조현호, [메이플스타] 신입 게임 플레이 프로그래머 지원 | `plans/content-truth-table.md` | Resume header, portfolio cover | Any final-submission wording before review |
| Core positioning | 상태 흐름과 사용성을 함께 다루는 신입 게임 플레이 프로그래머 | Existing resume/portfolio direction, project evidence | Web hero, PDF cover | Senior-level or live-service veteran framing |
| Availability | 2026년 7월부터 풀타임 가능 | `plans/content-truth-table.md` | Resume info block | Any stronger promise without user confirmation |
| Education | 국민대학교 소프트웨어학부, 2028년 2월 졸업 예정 | `plans/content-truth-table.md` | Resume info block | GPA or coursework not provided |

## StarPixie Fit

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| MapleStory Worlds/Lua | 빠르게 학습해 결과로 연결해야 할 새 플랫폼 | Job posting PDF, `plans/15_pdf_source_notes.md`, truth table | Resume profile, portfolio closing | Lua 실무 경험 있음 |
| Server stack | Node.js/Redis/PostgreSQL은 앞으로 보완해야 할 서버/DB 영역 | Job posting PDF, truth table | Strategy docs only or cautious interview prep | Node.js/Redis/PostgreSQL 실무 경험 있음 |
| Boundary-crossing work | 클라이언트, 콘텐츠, UI, 도구 경계가 연결되는 문제를 빠르게 파악하고 작은 단위로 완성 | Job posting PDF, NUNBORA/Zerosugar evidence | Web main, cover letter | 모든 서버/도구 영역을 이미 담당했다는 표현 |
| Live issue handling | PlayXpo와 프로젝트 디버깅을 통해 실제 사용자 관찰과 상태 문제 추적 경험을 제시 | PlayXpo PDF, `plans/15_pdf_source_notes.md`, project code | Motivation/closing | 라이브 서비스 장애 대응 실무 경험 있음 |
| AI pair programming | AI를 계획, diff, 테스트 조건, 반복 작업 보조에 사용하고 최종 판단은 직접 책임 | User workflow, existing self-intro | Resume essay, portfolio closing | AI가 구현을 대신했다는 식의 무책임한 표현 |

## NUNBORA Claims

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| Role | 인벤토리 담당: 상점, 그리드 인벤토리, 퀵슬롯, 상자, 드래그 앤 드롭, 아이템 조회 흐름 | NUNBORA report extract in `plans/15_pdf_source_notes.md`, project scripts | Resume projects, NUNBORA page | 전체 시스템 단독 개발 |
| Grid item placement | 가변 크기와 회전을 가진 아이템의 2D 그리드 배치/제거/스택 흐름 정리 | `GridInventoryModel.cs` | NUNBORA page, PDF pages 2-3 | Full inventory architecture ownership beyond evidence |
| Multi-cell duplicate handling | 여러 셀이 같은 `ItemInstance`를 참조하므로 anchor와 중복 카운트 방지가 중요했다 | `GridInventoryModel.cs`, `PlayerItemInventoryQuery.cs` | NUNBORA detail, resume bullet | Treating it as a solved production-scale inventory framework |
| Shop purchase lifecycle | 구매 버튼 후 ghost 배치, 골드 승인, 배치 확정, 실패 시 환불까지 고려 | `ShopController.cs` | NUNBORA detail, PDF portfolio | Server economy design ownership |
| Unified item query | 그리드 인벤토리와 퀵슬롯을 합산하는 공용 조회/소비 API | `PlayerItemInventoryQuery.cs` | NUNBORA detail, resume | Inventory and quest systems all authored by user unless evidenced |
| Death drop lifecycle | 라운드 종료 페널티와 일반 사망 드랍 억제 상태를 분리해 추적 | `GlobalDragDropRouter.cs`, PlanMD death-drop note, respawn scripts | NUNBORA lifecycle section | Commercial live incident response |
| Network context | Photon/네트워크 환경에서 호스트/클라이언트 상태를 나누어 확인 | NUNBORA code and docs | Resume, NUNBORA detail | Backend/server stack experience |

## Zerosugar Rune Claims

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| Role | 기획, 레벨 디자인 및 PM, 상호작용/씬 전환 통합 스크립트 | Zerosugar report extract in `plans/15_pdf_source_notes.md`, Hyeonho scripts | Resume, Zerosugar page | Main gameplay engineer for all systems |
| Interaction system | `IInteractable` 기반으로 상자, 문, 레버, 씬 전환 흐름을 같은 입력 규칙에서 처리 | `IInteractable.cs`, `PlayerInteraction.cs`, `TreasureChest.cs`, `LockedDoor.cs` | Zerosugar detail | Complex AI/combat ownership |
| Scene transition | `ICondition`, `KeyCondition`, `BoolCondition`으로 전환 조건을 분리 | `SceneTransitionInteraction.cs`, `KeyCondition.cs`, `BoolCondition.cs` | Zerosugar detail | Platform/runtime loading expertise beyond Unity scene flow |
| Transition lock | 씬 전환 중 `PlayerInput`과 Cinemachine 입력을 비활성화해 중복 입력 방지 | `SceneTransitionInteraction.cs` | Zerosugar detail, PDF page | Network-safe transition handling |
| Level design | 오픈월드 대신 스테이지 방식을 선택하고, 튜토리얼, 던전, 보스전으로 이어지는 선형 구조를 설계 | Final report extract, scene folders | Zerosugar page | Professional level designer framing |
| PM/integration | Notion/Scrum으로 진척을 점검하고 GitHub 주간 병합과 충돌 해결을 담당 | Zerosugar report extract | Resume, Zerosugar page | Tech lead or producer-level framing |

## 2D Platformer Claims

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| Scope | 개인 학습 프로젝트, Unity/C# 게임 루프 기초와 확장 근거 | Project folder and README | Resume, 2D Platformer page | Team project or production project |
| FSM | Idle, Move, Jump, Fall 상태로 플레이어 이동 흐름 분리 | `PlayerController.cs` | 2D detail, PDF page | Full formal state-machine framework |
| Attack window | 공격 유효 구간에만 `Physics2D.CircleCastAll`로 판정 | `PlayerAttack.cs` | 2D detail, PDF page | Advanced combat system claim |
| Duplicate hit prevention | 한 번의 공격에서 같은 `IDamageable` 중복 피격 방지 | `PlayerAttack.cs` | 2D detail | Production-grade hit detection |
| Event separation | `PlayerEvents`, `EnemyEvents`로 UI/사운드/피격 반응 연결 지점 분리 | `PlayerEvents.cs`, related manager files | 2D detail | Full UI architecture ownership |

## Blog And Motivation Claims

| Claim | Safe wording | Evidence | Use location | Avoid |
|---|---|---|---|---|
| PlayXpo | 실제 유저가 목표, UI, 시스템을 어떻게 이해하는지 관찰하고 안내/튜토리얼/표시 방식을 다시 확인한 경험 | `pdfs/2026 플레이엑스포 전시 운영 후기.pdf`, `plans/15_pdf_source_notes.md` | Portfolio closing, motivation | Live service operation experience |
| Sung Juwon lecture | 기회는 완성된 결과물에서 시작된다는 지원 동기 재료 | `pdfs/원하는 게임을 계속 만들기 위해 필요한 것.pdf`, `plans/15_pdf_source_notes.md` | Cover letter | Personal relationship or insider access implication |
| World IT Show | 사용자가 기억하는 것은 기술 명칭보다 연결된 경험이라는 보조 동기 재료 | `pdfs/가상과 현실이 만나는 새로운 공연 경험.pdf`, `plans/15_pdf_source_notes.md` | Optional later essay only | Direct StarPixie fit claim without bridge |

## Review Rule

Before promoting any draft sentence into a final PDF or public web page:

1. Identify the claim.
2. Match it to this ledger.
3. If no evidence exists, either soften the sentence or move it to `plans/08_open_questions.md`.
4. If the sentence implies forbidden experience, rewrite it before export.
