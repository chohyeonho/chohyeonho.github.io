---
layout: portfolio
title: "2D Platformer"
permalink: /portfolio/2d-platformer/
description: "2D Platformer 개인 학습 프로젝트 구현 사례"
---

{% assign project = site.data.portfolio_projects | where: "id", "2d-platformer" | first %}

<section class="portfolio-hero">
  <div class="portfolio-wrap">
    <p class="portfolio-kicker">{{ project.period }} · {{ project.team }}</p>
    <h1 class="portfolio-title">{{ project.title }}</h1>
    <p class="portfolio-lead">
      {{ project.summary }}
    </p>
    <ul class="portfolio-meta">
      <li class="portfolio-pill">{{ project.role }}</li>
      {% for item in project.stack %}
      <li class="portfolio-pill">{{ item }}</li>
      {% endfor %}
    </ul>
    <div class="portfolio-actions">
      <a class="portfolio-link" href="{{ project.links.github }}" rel="noopener">GitHub</a>
      <a class="portfolio-link secondary" href="{{ '/portfolio/' | relative_url }}">목록</a>
    </div>
  </div>
</section>

<section class="portfolio-band portfolio-nav-band">
  <div class="portfolio-wrap">
    <ul class="portfolio-toc">
      <li><a href="#highlights">하이라이트</a></li>
      <li><a href="#problem">문제</a></li>
      <li><a href="#design">설계</a></li>
      <li><a href="#implementation">구현 세부</a></li>
      <li><a href="#verification">검증</a></li>
      <li><a href="#evidence">근거 파일</a></li>
    </ul>
  </div>
</section>

<section class="portfolio-band">
  <div class="portfolio-wrap portfolio-detail-layout">
    <div class="portfolio-flow">
      <article class="portfolio-card" id="highlights">
        <h2>핵심 하이라이트</h2>
        <div class="portfolio-grid">
          <div>
            <h3>상태를 먼저 나눔</h3>
            <p>
              <code>PlayerState</code>를 <code>Idle</code>, <code>Move</code>, <code>Jump</code>, <code>Fall</code>로
              나누고, <code>Update</code>에서 현재 상태별 함수를 호출했습니다. 작은 프로젝트에서 상태 분리 감각을 익힌 출발점입니다.
            </p>
          </div>
          <div>
            <h3>공격 유효 프레임</h3>
            <p>
              공격은 버튼 입력 즉시 데미지를 넣지 않고, 애니메이션과 연결된 <code>ShouldBeDamaging</code> 동안만
              <code>Physics2D.CircleCastAll</code>로 적을 검사했습니다.
            </p>
          </div>
          <div>
            <h3>이벤트로 반응 분리</h3>
            <p>
              점프, 아이템 획득, 적 피격, 클리어 같은 반응은 <code>PlayerEvents</code>와 <code>EnemyEvents</code>로
              분리해 UI와 사운드가 플레이어 로직에 직접 붙지 않게 했습니다.
            </p>
          </div>
        </div>
      </article>

      <article class="portfolio-step problem" id="problem">
        <h2>문제</h2>
        <p>
          개인 학습 단계에서는 기능을 빨리 붙이는 것보다, 플레이어 이동과 공격, 피격, UI 반응이 서로 어디까지
          책임지는지 분리하는 연습이 필요했습니다. 작은 프로젝트라도 루프가 섞이면 다음 기능을 붙일 때 수정 범위가 커졌습니다.
        </p>
      </article>

      <article class="portfolio-step constraint">
        <h2>원인과 제약</h2>
        <p>
          이동, 점프, 낙하, 공격, 체력, 적 피격, 스테이지 전환이 한 스크립트에 모이면 디버깅이 어려워집니다.
          그래서 입력과 상태, 공격 데이터, UI 갱신을 나누고, 이벤트로 필요한 반응을 연결하는 방향을 실험했습니다.
        </p>
      </article>

      <article class="portfolio-step design" id="design">
        <h2>설계 선택</h2>
        <p>
          플레이어 상태는 명시적인 흐름으로 관리하고, 공격은 플레이어 조작과 무기 데이터를 분리했습니다.
          체력과 UI 반응은 이벤트를 통해 연결해, 핵심 플레이 로직이 표시 코드에 직접 의존하지 않도록 구성했습니다.
        </p>
        <pre class="portfolio-code"><code>PlayerController -> movement state flow
PlayerAttack -> attack trigger and timing
WeaponController / WeaponData -> attack data
PlayerEvents / EnemyEvents -> UI, sound, hit feedback</code></pre>
      </article>

      <article class="portfolio-step implementation" id="implementation">
        <h2>구현</h2>
        <ul>
          <li>Idle, Move, Jump, Fall 상태를 기준으로 플레이어 움직임을 분리했습니다.</li>
          <li>공격 입력과 무기 데이터를 나누어 공격 범위와 타이밍을 조정하기 쉽게 만들었습니다.</li>
          <li>플레이어와 적 이벤트를 통해 피격 반응, UI 표시, 사운드 연결 지점을 분리했습니다.</li>
          <li>GameManager, UIManager, InputManager로 루프와 표시 책임을 나눴습니다.</li>
        </ul>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부</h2>
        <ul>
          <li><code>CheckGrounded</code>는 양발 위치에서 아래 방향 raycast를 쏴 착지 여부를 확인했습니다.</li>
          <li>적 위에서 떨어질 때는 stomp 공격으로 점수를 주고, 그렇지 않으면 플레이어 데미지로 처리했습니다.</li>
          <li><code>iDamageables</code> 리스트로 한 번의 공격 유효 구간에서 같은 적이 여러 번 맞지 않게 했습니다.</li>
          <li><code>WeaponData</code>를 ScriptableObject로 두어 데미지, 범위, 공격 딜레이, 이펙트를 데이터로 분리했습니다.</li>
          <li><code>GameManager.NextStage</code>는 <code>Stage_0</code>, <code>Stage_1</code> 같은 씬 이름 규칙을 기준으로 다음 스테이지를 로드했습니다.</li>
        </ul>
      </article>

      <article class="portfolio-step" id="verification">
        <h2>검증과 결과</h2>
        <p>
          이 프로젝트는 대표 프로젝트보다 작은 비중으로 둡니다. 다만 이후 팀 프로젝트에서 상태 흐름과 책임 분리를
          설명할 때, 개인 학습에서 시작해 더 복잡한 시스템으로 확장했다는 성장 근거가 됩니다.
        </p>
        <ul>
          <li>공격 GIF는 공격 애니메이션, hit effect, 중복 피격 방지 흐름을 보여주면 좋습니다.</li>
          <li>FSM 캡처는 점프 후 낙하, 착지 후 Idle 복귀가 드러나게 찍으면 좋습니다.</li>
          <li>스테이지 클리어 루프 캡처는 Finish 트리거와 다음 씬 로드 흐름을 보여주면 충분합니다.</li>
        </ul>
        <div class="portfolio-placeholder">
          <div>
            <strong>캡처 필요</strong>
            attack_fsm.gif, stage_clear_loop.gif
          </div>
        </div>
      </article>
    </div>

    <aside class="portfolio-aside">
      <dl>
        <div>
          <dt>Role</dt>
          <dd>{{ project.role }}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{{ project.stack | join: ", " }}</dd>
        </div>
        <div>
          <dt>Highlights</dt>
          <dd>
            <ul>
              {% for item in project.highlights %}
              <li>{{ item }}</li>
              {% endfor %}
            </ul>
          </dd>
        </div>
        <div id="evidence">
          <dt>Evidence Files</dt>
          <dd>
            <ul class="portfolio-file-list">
              {% for file in project.evidence %}
              <li>{{ file }}</li>
              {% endfor %}
            </ul>
          </dd>
        </div>
      </dl>
    </aside>
  </div>
</section>
