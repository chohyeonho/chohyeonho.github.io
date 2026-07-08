---
layout: portfolio
title: "NUNBORA: Frostblind"
permalink: /portfolio/nunbora/
description: "NUNBORA Frostblind 인벤토리와 아이템 상태 흐름 구현 사례"
---

{% assign project = site.data.portfolio_projects | where: "id", "nunbora" | first %}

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
      <a class="portfolio-link secondary" href="{{ project.links.steam }}" rel="noopener">Steam</a>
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
            <h3>공간을 차지하는 아이템</h3>
            <p>
              <code>GridInventoryModel</code>은 아이템의 <code>gridShape</code>와 회전 상태를 기준으로 여러 셀이
              하나의 <code>ItemInstance</code>를 참조하게 만들었습니다. 그래서 1칸 아이템과 2x2 아이템을 같은 모델에서
              다루되, <code>HashSet</code>으로 중복 계산을 막아야 했습니다.
            </p>
          </div>
          <div>
            <h3>구매는 배치까지 끝나야 완료</h3>
            <p>
              상점은 구매 버튼을 누르는 순간 끝나는 구조가 아니었습니다. <code>ShopController</code>가 ghost item을 들고
              인벤토리 슬롯 위에서 배치 가능 여부를 확인한 뒤, 골드 차감과 실제 배치를 함께 확정해야 했습니다.
            </p>
          </div>
          <div>
            <h3>드랍과 삭제의 분리</h3>
            <p>
              사망 시에는 <code>DropAllPlayerItemsAt</code>로 바닥에 아이템을 생성해야 하지만, 라운드 종료 페널티에서는
              <code>ClearAllPlayerItemsWithoutDrop</code>처럼 드랍 없는 제거가 필요했습니다. 둘을 섞으면 다음 사망이 깨졌습니다.
            </p>
          </div>
        </div>
      </article>

      <article class="portfolio-step problem" id="problem">
        <h2>문제</h2>
        <p>
          NUNBORA의 아이템은 상점, 플레이어 그리드 인벤토리, 퀵슬롯, 상자, 필드 드랍, 사망 드랍을 오갔습니다.
          UI는 각각 달라 보였지만 실제 문제는 “아이템이 지금 어느 저장소에 있고, 어떤 이벤트에서 이동하거나
          소비되어야 하는가”를 일관되게 정의하는 일이었습니다.
        </p>
      </article>

      <article class="portfolio-step constraint">
        <h2>원인과 제약</h2>
        <p>
          그리드 인벤토리는 아이템 크기와 회전, 겹침 판정, 배치 가능 위치를 계산해야 했고, 퀵슬롯은 소비 가능
          수량을 빠르게 확인해야 했습니다. 상점 구매는 즉시 지급이 아니라 배치 가능한 위치를 확정해야 끝났고,
          사망/라운드 전환 흐름에서는 드랍 여부가 이벤트 순서에 따라 달라질 수 있었습니다.
        </p>
      </article>

      <article class="portfolio-step design" id="design">
        <h2>설계 선택</h2>
        <p>
          아이템 정의와 개별 인스턴스를 분리하고, 그리드 배치 책임은 모델에 모았습니다. 상점, 상자, 인벤토리,
          퀵슬롯 간 이동은 공통 드래그 라우터와 컨트롤러가 처리하고, 소비 조건 확인은 플레이어 아이템 조회 API로
          모아 여러 저장소를 합산해 볼 수 있게 했습니다.
          프로젝트 보고서에서도 이 영역은 MVC 기반 그리드 인벤토리와 퀵슬롯, 루팅, 상점 연동으로 분리해 정리했습니다.
        </p>
        <pre class="portfolio-code"><code>ItemData / ItemInstance
GridInventoryModel
  - CanPlaceItem(item, x, y, ignoreItem)
  - PlaceItem(item, x, y)
  - TryRemove(item)
  - AddItemQuantity(itemData, amount)

GlobalDragDropRouter
  - ProcessDrop(item, source, sourceIndex, screenPos)
  - DropAllPlayerItemsAt(originPosition)
  - ClearAllPlayerItemsWithoutDrop()

PlayerItemInventoryQuery
  - CountItem / HasItem / TryConsumeItem / BuildItemCounts</code></pre>
      </article>

      <article class="portfolio-step implementation" id="implementation">
        <h2>구현</h2>
        <ul>
          <li>상점 구매는 아이템을 바로 확정하지 않고, 그리드 위 배치 후보를 만든 뒤 성공 시 소유 상태를 확정하도록 정리했습니다.</li>
          <li>판매가는 표시와 실제 처리 기준이 어긋나지 않게 <code>ItemData.price</code> 기준으로 맞추는 방향을 잡았습니다.</li>
          <li>퀵슬롯과 그리드 인벤토리 수량을 함께 조회하는 API를 두어, 소비 조건 확인이 특정 UI에 묶이지 않게 했습니다.</li>
          <li>라운드 전환 후 사망 드랍 누락은 “라운드 종료 패널티”와 “일반 사망 드랍”의 상태 생명주기를 분리해 추적했습니다.</li>
        </ul>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 1. 그리드 모델</h2>
        <p>
          <code>GridInventoryModel</code>은 <code>ObservableArray&lt;ItemInstance&gt;</code>를 보유하고, 별도의
          <code>itemAnchors</code> 딕셔너리로 아이템 기준 좌표를 관리했습니다. 여러 칸을 차지하는 아이템은 배열의 여러
          인덱스에 같은 인스턴스를 넣고, 실제 이동/제거/카운트 시에는 같은 인스턴스를 한 번만 처리해야 했습니다.
        </p>
        <ul>
          <li><code>CanPlaceItem</code>: 회전된 shape 좌표를 순회하며 범위 초과와 충돌을 검사합니다.</li>
          <li><code>PlaceItem</code>: 통과한 좌표에 같은 인스턴스를 배치하고 anchor를 저장합니다.</li>
          <li><code>TryRemove</code>: 같은 인스턴스가 들어간 모든 셀을 비우고 anchor를 제거합니다.</li>
          <li><code>AddItemQuantity</code>: 기존 스택 여유분을 먼저 채우고, 남은 수량만 새 인스턴스로 추가합니다.</li>
        </ul>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 2. 상점과 구매 승인</h2>
        <p>
          상점 구매는 UI 클릭, 골드 확인, 배치 위치 확인, 네트워크 골드 차감 결과, 실제 배치가 모두 맞아야 완료됩니다.
          그래서 <code>isWaitingForPurchaseApproval</code>, <code>pendingPlacementCoords</code>,
          <code>pendingStackTargetItem</code>를 두고 구매 승인 중 상태를 보관했습니다. 승인 후에도 배치가 불가능해졌다면
          환불하고 배치 모드로 되돌아가야 했습니다.
        </p>
        <ul>
          <li>구매 가격은 <code>ItemData.price * 2</code>, 판매 가격은 <code>ItemData.price</code> 기준으로 분리했습니다.</li>
          <li>배치 중에는 ghost icon을 마우스에 따라 움직이고, 회전과 highlight를 즉시 반영했습니다.</li>
          <li>판매는 <code>PlayerItemInventoryQuery.TryConsumeItem</code>을 통해 그리드와 퀵슬롯을 같은 기준으로 소비했습니다.</li>
        </ul>
      </article>

      <article class="portfolio-step implementation">
        <h2>구현 세부 3. 공용 아이템 조회</h2>
        <p>
          총기 발사, 상점 판매, 퀘스트 조건 확인이 서로 다른 저장소를 보게 두면 “퀵슬롯에 있는데 없는 것으로 판정되는”
          오류가 생길 수 있었습니다. <code>PlayerItemInventoryQuery</code>는 그리드 인벤토리와 퀵슬롯을 합산하고,
          다중 셀 아이템이 중복 카운트되지 않도록 처리했습니다.
        </p>
        <pre class="portfolio-code"><code>CountItem(itemData)
  -> AddGridItemCounts(...)
  -> AddQuickslotItemCounts(...)
  -> HashSet&lt;ItemInstance&gt;로 중복 제거

TryConsumeItem(itemData, amount)
  -> HasItem으로 전체 수량 확인
  -> grid에서 먼저 소비
  -> remaining이 있으면 quickslot에서 소비
  -> 수량 0이면 슬롯/모델에서 제거</code></pre>
      </article>

      <article class="portfolio-step" id="verification">
        <h2>검증과 결과</h2>
        <p>
          이 프로젝트는 포트폴리오의 대표 사례로 둡니다. 단순한 UI 작업이 아니라, 여러 저장소와 생명주기를 지나는
          아이템 상태를 추적한 경험이기 때문입니다. PlayXpo 전시 이후에는 개발자에게 익숙한 목표와 UI가 처음 보는
          유저에게는 충분하지 않을 수 있다는 점도 확인했습니다. 후속 작업에서는 실제 캡처와 GIF를 추가해 구매,
          드래그, 소비, 사망 드랍 흐름을 시각적으로 검증합니다.
        </p>
        <ul>
          <li>구매 성공: 골드 차감 후 ghost item이 그리드에 배치되는지 확인합니다.</li>
          <li>구매 실패: 골드 부족, 배치 불가, 승인 후 배치 불가 상황에서 아이템/골드가 꼬이지 않는지 확인합니다.</li>
          <li>퀵슬롯 소비: 그리드와 퀵슬롯에 같은 아이템이 나뉘어 있을 때 총 수량과 제거 결과를 확인합니다.</li>
          <li>사망 드랍: 일반 사망은 드랍, 라운드 종료 페널티는 드랍 없는 제거로 갈라지는지 확인합니다.</li>
        </ul>
        <div class="portfolio-placeholder">
          <div>
            <strong>캡처 필요</strong>
            inventory_grid.png, shop_buy_sell.png, drag_drop_chest.gif, death_drop_bug_before_after.png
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
