---
layout: portfolio
title: Portfolio
permalink: /portfolio/
description: "조현호 스타픽시 스튜디오 지원용 웹 포트폴리오 초안"
---

<section class="portfolio-hero">
  <div class="portfolio-wrap">
    <p class="portfolio-kicker">Gameplay Programmer Portfolio</p>
    <h1 class="portfolio-title">상태 흐름과 사용성을 함께 다루는 신입 게임 플레이 프로그래머</h1>
    <p class="portfolio-lead">
      조현호는 Unity/C# 기반 팀 프로젝트에서 인벤토리, 상점, 퀵슬롯, 상호작용, 씬 전환처럼
      플레이어가 직접 만지는 시스템을 구현해 왔습니다. 이번 포트폴리오는 스타픽시 스튜디오
      [메이플스타] 지원을 위해, 구현 코드와 문제 해결 과정을 프로젝트별로 분리한 1차 초안입니다.
    </p>
    <ul class="portfolio-meta">
      <li class="portfolio-pill">Unity/C# gameplay</li>
      <li class="portfolio-pill">UI state flow</li>
      <li class="portfolio-pill">Interaction systems</li>
      <li class="portfolio-pill">Photon state debugging</li>
      <li class="portfolio-pill">AI-assisted workflow</li>
    </ul>
  </div>
</section>

<section class="portfolio-band">
  <div class="portfolio-wrap portfolio-grid">
    <article class="portfolio-card">
      <h2>지원 포지셔닝</h2>
      <p>
        강점은 새로운 기술명을 나열하는 것보다, 플레이어 행동이 시스템 상태로 어떻게 이어지는지
        끝까지 추적한 경험에 있습니다. 구매, 장착, 소비, 드랍, 전환처럼 작은 동작들이 꼬였을 때
        모델과 UI, 네트워크 흐름을 함께 확인하는 방식으로 문제를 좁혔습니다.
      </p>
    </article>
    <article class="portfolio-card">
      <h2>스타픽시 연결점</h2>
      <p>
        공고가 요구하는 MapleStory Worlds와 Lua는 빠르게 학습해 결과로 연결해야 할 새 플랫폼입니다.
        대신 지금까지의 Unity/C# 게임플레이와 UI 상태 관리 경험을 클라이언트 콘텐츠 구현의 근거로 제시하고,
        서버 스택과 라이브 운영 요구는 학습 계획과 협업 태도로 분리해 다룹니다.
      </p>
    </article>
    <article class="portfolio-card">
      <h2>AI 활용 원칙</h2>
      <p>
        Codex, Cursor, Claude, GitHub Copilot은 계획 수립, diff 검토, 테스트 조건 정리, 반복 작업 보조에
        사용합니다. 구현의 최종 판단과 검증 책임은 직접 진다는 원칙으로 포트폴리오 문장에도 과장을
        넣지 않습니다.
      </p>
    </article>
  </div>
</section>

<section class="portfolio-band">
  <div class="portfolio-wrap">
    <h2>대표 프로젝트</h2>
    <div class="portfolio-project-list">
      {% for project in site.data.portfolio_projects %}
      <article class="portfolio-project-row">
        <div>
          <p class="portfolio-kicker">{{ project.period }} · {{ project.team }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ project.summary }}</p>
          <div class="portfolio-tag-list">
            {% for item in project.stack %}
            <span class="portfolio-pill">{{ item }}</span>
            {% endfor %}
          </div>
        </div>
        <a class="portfolio-link" href="{{ project.links.detail | relative_url }}">자세히 보기</a>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="portfolio-band">
  <div class="portfolio-wrap portfolio-grid">
    <article class="portfolio-card">
      <h2>전시 경험</h2>
      <p>
        PlayXpo 전시 경험은 “개발자에게 당연한 것은 유저에게 당연하지 않았다”는 감각을 얻은 근거로 사용합니다.
        관람객이 목표, UI, 소음 시스템을 어떻게 이해하는지 관찰하고, 안내와 튜토리얼 문구를 다시 확인한 경험은
        유저 반응을 보고 게임을 고치는 태도로 연결합니다.
      </p>
    </article>
    <article class="portfolio-card">
      <h2>지원 동기 재료</h2>
      <p>
        성주원 대표 강연 후기는 “기회는 완성된 결과물에서 시작된다”는 관점의 지원 동기 재료로 둡니다.
        좋은 아이디어를 작동하는 결과물로 만들고, 사람들에게 보여주고, 반응을 다음 기회로 연결하는 태도를
        작은 팀에서 빠르게 증명해야 하는 자세와 연결합니다.
      </p>
    </article>
  </div>
</section>

<section class="portfolio-band">
  <div class="portfolio-wrap">
    <div class="portfolio-note">
      이 페이지는 1차 골격입니다. 이미지와 GIF는 아직 연결하지 않았고, 필요한 캡처 목록은
      <code>plans/07_asset_manifest.md</code>에 모았습니다.
    </div>
  </div>
</section>
