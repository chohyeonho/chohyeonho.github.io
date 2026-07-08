---
layout: portfolio
title: "Zerosugar Rune"
permalink: /portfolio/zerosugar-rune/
description: "Zerosugar Rune 상호작용과 레벨 진행 구조 구현 사례"
---

{% assign project = site.data.portfolio_projects | where: "id", "zerosugar-rune" | first %}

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
      <a class="portfolio-link secondary" href="{{ project.links.itch }}" rel="noopener">Itch.io</a>
      <a class="portfolio-link secondary" href="{{ project.links.youtube }}" rel="noopener">Video</a>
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
            <h3>한 입력, 여러 오브젝트</h3>
            <p>
              <code>PlayerInteraction</code>은 <code>Physics.OverlapSphere</code>로 주변 오브젝트를 찾고,
              한 오브젝트에 여러 <code>IInteractable</code>이 붙어 있어도 각각 검사했습니다. 가장 가까운 대상만 실행해
              상자, 문, 씬 전환을 같은 E키 흐름에서 다뤘습니다.
            </p>
          </div>
          <div>
            <h3>조건과 연출의 분리</h3>
            <p>
              <code>SceneTransitionInteraction</code>은 <code>ICondition</code> 목록을 검사하고, 조건을 만족하면
              이벤트를 실행한 뒤 씬을 전환합니다. 열쇠 조건은 <code>KeyCondition</code>으로 분리했습니다.
            </p>
          </div>
          <div>
            <h3>전환 중 입력 잠금</h3>
            <p>
              씬 전환 루틴에서 모든 <code>PlayerInput</code>을 비활성화하고 Cinemachine 입력 컴포넌트도 잠가,
              문이 열리거나 화면이 넘어가는 동안 중복 입력이 들어오지 않게 했습니다.
            </p>
          </div>
        </div>
      </article>

      <article class="portfolio-step problem" id="problem">
        <h2>문제</h2>
        <p>
          Zerosugar Rune은 초기 범위를 현실적인 일정 안에서 완성하기 위해 오픈월드보다 튜토리얼, 던전, 보스전으로
          이어지는 스테이지 구조를 선택한 프로젝트였습니다. 플레이어가 상자를 열고, 열쇠를 얻고, 문을 열고,
          다음 씬으로 넘어가는 흐름이 끊기면 레벨 디자인 의도도 같이 무너지는 구조였습니다.
        </p>
      </article>

      <article class="portfolio-step constraint">
        <h2>원인과 제약</h2>
        <p>
          각 오브젝트가 제각각 입력을 처리하면 UI 안내, 잠금 조건, 씬 전환 조건을 맞추기 어려웠습니다.
          팀 프로젝트 특성상 맵, 기능, UI 작업물이 따로 올라오기 때문에 병합 후에도 진행 흐름이 깨지지 않는
          공통 상호작용 규칙이 필요했습니다.
        </p>
      </article>

      <article class="portfolio-step design" id="design">
        <h2>설계 선택</h2>
        <p>
          상호작용 오브젝트는 <code>IInteractable</code>로 묶고, 플레이어 입력은 <code>PlayerInteraction</code>이
          현재 대상에게 위임하도록 정리했습니다. 씬 전환 조건은 <code>ICondition</code> 계열로 분리해 열쇠 보유,
          상태 플래그 같은 요구사항을 오브젝트 밖에서 확인할 수 있게 했습니다.
        </p>
        <pre class="portfolio-code"><code>IInteractable -> TreasureChest, LockedDoor, LeverInteraction
PlayerInteraction -> OverlapSphere, nearest target, cooldown
ICondition -> KeyCondition, BoolCondition
SceneTransitionInteraction -> condition check, input lock, stat save, scene load</code></pre>
      </article>

      <article class="portfolio-step implementation" id="implementation">
        <h2>구현</h2>
        <ul>
          <li>상자, 문, 레버를 같은 입력 흐름에서 처리하도록 인터페이스 기반으로 묶었습니다.</li>
          <li>열쇠 조건과 상태 조건을 분리해 씬 전환 로직이 특정 오브젝트 구현에 직접 묶이지 않게 했습니다.</li>
          <li>레벨 디자인은 ProBuilder로 직접 공간을 조형하며, 튜토리얼에서 규칙을 알려주고 던전에서 반복 숙련시키고 보스전에서 종합하게 배치했습니다.</li>
          <li>PM 역할에서는 Notion 칸반/스프린트 점검과 GitHub 주간 병합, 충돌 해결, 기능과 맵 통합을 맡아 팀 작업물이 하나의 플레이 흐름으로 이어지게 조정했습니다.</li>
        </ul>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 1. 상호작용 선택</h2>
        <p>
          플레이어가 E키를 누를 때마다 모든 후보를 실행하지 않고, 쿨다운을 통과한 뒤 상호작용 범위 안의 후보를 찾았습니다.
          <code>GetComponents&lt;IInteractable&gt;</code>로 한 오브젝트에 붙은 여러 상호작용도 모두 확인하고,
          <code>CanInteract</code>가 true인 대상 중 가장 가까운 하나만 실행했습니다.
        </p>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 2. 상자와 열쇠</h2>
        <p>
          <code>TreasureChest</code>는 등록된 적들이 모두 비활성화되면 잠금 해제되고, 플레이어가 범위 안에 있을 때
          잠김/해제 상태에 따라 다른 highlight를 보여줬습니다. 상자가 열리면 뚜껑 회전 연출과 함께
          <code>PlayerInventory.AddKeys</code>로 열쇠를 지급했습니다.
        </p>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 3. 문과 씬 전환</h2>
        <p>
          <code>LockedDoor</code>는 열쇠가 있을 때 문 회전과 blocker 제거를 처리하고, 같은 문에
          <code>SceneTransitionInteraction</code>이 붙어 있으면 UI 문구도 전환 조건을 기준으로 갱신했습니다.
          씬 전환은 플레이어 스탯 저장, 다음 스테이지 해금, 입력 복구 실패 처리까지 포함했습니다.
        </p>
      </article>

      <article class="portfolio-step" id="verification">
        <h2>검증과 결과</h2>
        <p>
          이 프로젝트는 “플레이어 진행 흐름을 설계하고 구현한 경험”으로 사용합니다. 코드 자체보다도 맵 구조,
          상호작용 규칙, 씬 전환 조건이 함께 맞물려야 했다는 점을 상세 페이지에서 보여줍니다.
        </p>
        <ul>
          <li>상자 잠김 상태에서는 상호작용이 실행되지 않고, 적 처치 후에만 열리는지 확인합니다.</li>
          <li>열쇠가 없을 때 문/전환 UI가 잠김 상태로 보이고, 열쇠 획득 후 전환 조건이 true가 되는지 확인합니다.</li>
          <li>씬 전환 중 이동, 공격, 카메라 입력이 중복으로 들어오지 않는지 확인합니다.</li>
        </ul>
        <div class="portfolio-placeholder">
          <div>
            <strong>캡처 필요</strong>
            stage_map.png, interaction_chest.gif, door_scene_transition.gif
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
