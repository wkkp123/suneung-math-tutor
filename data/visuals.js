// Custom crisp SVG visual diagrams to build Grade-2 -> 100 geometric & structural intuition

import { GOAL_VISUALS } from './visuals-goal.js';

export const VISUALS = {
  '2025-common-15': {
    caption: '왜 겹치는 근이 정확히 2개여야 할까? — 수직선에서 +4 평행이동 시뮬레이션',
    svg: `
      <svg viewBox="0 0 540 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="245" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="700" fill="#364fc7">① g'(x)=0 의 실근이 3개일 때: A = {r₁, r₂, r₃} 와 A+4 = {r₁+4, r₂+4, r₃+4}</text>

        <!-- Case Fail: 0 overlap -->
        <text x="16" y="52" font-size="11" font-weight="700" fill="#868e96">❌ 겹침 0개 → 합집합 6개</text>
        <line x1="165" y1="48" x2="515" y2="48" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="195" cy="48" r="5" fill="#3b5bdb"/><circle cx="240" cy="48" r="5" fill="#3b5bdb"/><circle cx="290" cy="48" r="5" fill="#3b5bdb"/>
        <circle cx="350" cy="48" r="5" fill="#7048e8"/><circle cx="395" cy="48" r="5" fill="#7048e8"/><circle cx="445" cy="48" r="5" fill="#7048e8"/>
        <text x="462" y="52" font-size="11" font-weight="700" fill="#e03131">총 6개</text>

        <!-- Case Fail: 1 overlap -->
        <text x="16" y="84" font-size="11" font-weight="700" fill="#868e96">❌ 겹침 1개 → 합집합 5개</text>
        <line x1="165" y1="80" x2="515" y2="80" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="195" cy="80" r="5" fill="#3b5bdb"/><circle cx="260" cy="80" r="5" fill="#3b5bdb"/>
        <circle cx="315" cy="80" r="7" fill="#fff" stroke="#e8590c" stroke-width="2.5"/><circle cx="315" cy="80" r="3.5" fill="#e8590c"/>
        <circle cx="380" cy="80" r="5" fill="#7048e8"/><circle cx="435" cy="80" r="5" fill="#7048e8"/>
        <text x="462" y="84" font-size="11" font-weight="700" fill="#e03131">총 5개</text>

        <!-- Case Success: 2 overlaps -->
        <rect x="12" y="102" width="516" height="130" rx="10" fill="#edf2ff" stroke="#91a7ff" stroke-width="1.5"/>
        <text x="24" y="124" font-size="12" font-weight="800" fill="#2b8a3e">✅ 겹침 2개 → 합집합 정확히 4개! (공차 4인 등차수열 강제)</text>

        <!-- Number line -->
        <line x1="40" y1="172" x2="500" y2="172" stroke="#495057" stroke-width="2"/>
        <!-- 0 marker -->
        <line x1="315" y1="164" x2="315" y2="180" stroke="#adb5bd" stroke-dasharray="3,2"/>
        <text x="315" y="195" font-size="11" text-anchor="middle" fill="#868e96">0</text>

        <!-- Points: r1=-5 (x=105), r2=-1 (x=225), r3=3 (x=345), r3+4=7 (x=465) -->
        <!-- Shift arrows -->
        <path d="M 105 162 Q 165 130 222 160" fill="none" stroke="#7048e8" stroke-width="2" marker-end="url(#arr15)"/>
        <text x="165" y="140" font-size="11" font-weight="700" text-anchor="middle" fill="#7048e8">+4 이동</text>

        <path d="M 225 162 Q 285 130 342 160" fill="none" stroke="#7048e8" stroke-width="2" marker-end="url(#arr15)"/>
        <text x="285" y="140" font-size="11" font-weight="700" text-anchor="middle" fill="#7048e8">+4 이동</text>

        <path d="M 345 162 Q 405 130 462 160" fill="none" stroke="#7048e8" stroke-width="2" marker-end="url(#arr15)"/>
        <text x="405" y="140" font-size="11" font-weight="700" text-anchor="middle" fill="#7048e8">+4 이동</text>

        <defs>
          <marker id="arr15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7048e8"/>
          </marker>
        </defs>

        <!-- Dots -->
        <circle cx="105" cy="172" r="6" fill="#3b5bdb"/>
        <text x="105" y="200" font-size="12" font-weight="800" text-anchor="middle" fill="#3b5bdb">r₁ (-5)</text>

        <circle cx="225" cy="172" r="8" fill="#fff" stroke="#0ca678" stroke-width="3"/>
        <circle cx="225" cy="172" r="4" fill="#0ca678"/>
        <text x="225" y="200" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">r₂ = r₁+4 (-1)</text>
        <text x="225" y="216" font-size="10.5" font-weight="700" text-anchor="middle" fill="#087f5b">겹침 ①</text>

        <circle cx="345" cy="172" r="8" fill="#fff" stroke="#0ca678" stroke-width="3"/>
        <circle cx="345" cy="172" r="4" fill="#0ca678"/>
        <text x="345" y="200" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">r₃ = r₂+4 (3)</text>
        <text x="345" y="216" font-size="10.5" font-weight="700" text-anchor="middle" fill="#087f5b">겹침 ②</text>

        <circle cx="465" cy="172" r="6" fill="#7048e8"/>
        <text x="465" y="200" font-size="12" font-weight="800" text-anchor="middle" fill="#7048e8">r₃+4 (7)</text>
      </svg>
    `
  },

  '2024-common-22': {
    caption: '간격 2인 정수 쌍의 부호가 엇갈리지 않으려면 감소 구간 속 x=0과 다음 정수 x=1이 반드시 근!',
    svg: `
      <svg viewBox="0 0 540 210" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="210" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="30" y1="115" x2="510" y2="115" stroke="#495057" stroke-width="1.8"/>
        <text x="504" y="110" font-size="11" fill="#495057">x</text>
        <!-- Vertical integer grid lines: -1 (130), 0 (250), 1 (370), 2 (460) -->
        <line x1="130" y1="30" x2="130" y2="185" stroke="#e9ecef" stroke-dasharray="4,3"/>
        <line x1="250" y1="30" x2="250" y2="185" stroke="#91a7ff" stroke-dasharray="4,3"/>
        <line x1="370" y1="30" x2="370" y2="185" stroke="#91a7ff" stroke-dasharray="4,3"/>
        <line x1="460" y1="30" x2="460" y2="185" stroke="#e9ecef" stroke-dasharray="4,3"/>

        <!-- Decreasing highlight band [-1/4, 1/4] around 250 -->
        <rect x="220" y="34" width="60" height="148" fill="#fff0f6" opacity="0.7"/>
        <text x="250" y="48" font-size="10.5" font-weight="700" text-anchor="middle" fill="#c2255c">감소 구간</text>
        <text x="250" y="61" font-size="10" text-anchor="middle" fill="#c2255c">[-1/4, 1/4]</text>

        <!-- Cubic curve passing through (-5/8 -> 175), (0 -> 250), (1 -> 370) -->
        <path d="M 110 185 C 145 145, 165 125, 175 115 C 200 85, 225 90, 250 115 C 295 162, 340 158, 370 115 C 405 62, 435 35, 455 24"
              fill="none" stroke="#3b5bdb" stroke-width="3"/>

        <!-- Key points -->
        <circle cx="130" cy="162" r="4.5" fill="#868e96"/>
        <text x="130" y="182" font-size="11" text-anchor="middle" fill="#495057">-1 (음)</text>

        <circle cx="175" cy="115" r="5" fill="#e8590c"/>
        <text x="175" y="102" font-size="11" font-weight="700" text-anchor="middle" fill="#e8590c">-5/8</text>

        <circle cx="250" cy="115" r="6" fill="#0ca678"/>
        <text x="262" y="107" font-size="12" font-weight="800" fill="#087f5b">f(0)=0</text>

        <circle cx="370" cy="115" r="6" fill="#0ca678"/>
        <text x="382" y="128" font-size="12" font-weight="800" fill="#087f5b">f(1)=0</text>

        <circle cx="460" cy="28" r="4.5" fill="#868e96"/>
        <text x="460" y="132" font-size="11" text-anchor="middle" fill="#495057">2 (양)</text>

        <!-- Pair check arcs -->
        <text x="270" y="198" font-size="11" font-weight="700" text-anchor="middle" fill="#364fc7">
          f(-1)f(1)=0 ≥ 0,  f(0)f(2)=0 ≥ 0 → 정수 근 0, 1이 부호 충돌을 완벽 차단!
        </text>
      </svg>
    `
  },

  '2022-common-22': {
    caption: '길이 2짜리 창문 [t, t+2]를 밀 때: 두 극점 간격이 정확히 2여야만 극한 합 ≤ 2와 g=2를 동시 만족!',
    svg: `
      <svg viewBox="0 0 540 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="215" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Case 1: gap < 2 -->
        <text x="18" y="26" font-size="11.5" font-weight="700" fill="#e03131">❌ 간격 β - α &lt; 2 이면: 창문 [t, t+2]가 두 근을 품은 채로 움직임 → 극한 합 2+2=4 (모순)</text>
        <line x1="40" y1="54" x2="500" y2="54" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="190" y="38" width="150" height="32" rx="6" fill="#fff5f5" stroke="#ff8787" stroke-dasharray="4,2"/>
        <circle cx="235" cy="54" r="5" fill="#e03131"/><text x="235" y="72" font-size="11" text-anchor="middle" fill="#e03131">α</text>
        <circle cx="295" cy="54" r="5" fill="#e03131"/><text x="295" y="72" font-size="11" text-anchor="middle" fill="#e03131">β</text>

        <!-- Case 2: gap = 2 -->
        <rect x="14" y="88" width="512" height="114" rx="10" fill="#e6fcf5" stroke="#63e6be"/>
        <text x="26" y="109" font-size="12" font-weight="800" fill="#087f5b">✅ 간격 β - α = 2 일 때: 오직 t = α 한 순간에만 두 근을 동시에 포함!</text>
        <line x1="45" y1="148" x2="495" y2="148" stroke="#495057" stroke-width="2"/>
        <rect x="185" y="130" width="160" height="36" rx="6" fill="#c3fae8" stroke="#0ca678" stroke-width="2"/>
        <text x="265" y="125" font-size="11" font-weight="700" text-anchor="middle" fill="#087f5b">창문 [t, t+2] (길이 2)</text>
        <circle cx="185" cy="148" r="6" fill="#087f5b"/><text x="185" y="182" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">α = t</text>
        <circle cx="345" cy="148" r="6" fill="#087f5b"/><text x="345" y="182" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">β = α+2</text>
        <text x="265" y="196" font-size="11" font-weight="700" text-anchor="middle" fill="#087f5b">좌극한 1 + 우극한 1 = 2 ≤ 2 통과! → f(1) = f(4) = α 확정</text>
      </svg>
    `
  },

  '2023-common-22': {
    caption: '평균변화율 = f\'(g(x))의 기하학: (1, f(1))에서 곡선에 접선을 그을 때 기울기가 최소, 연속성 때문에 g(x)는 대칭축 오른쪽 고정!',
    svg: `
      <svg viewBox="0 0 540 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="215" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Left: f'(t) parabola -->
        <text x="135" y="24" font-size="11.5" font-weight="800" text-anchor="middle" fill="#364fc7">이차함수 y = f'(t) (대칭축 t = 2)</text>
        <line x1="30" y1="175" x2="245" y2="175" stroke="#adb5bd" stroke-width="1.5"/>
        <line x1="135" y1="38" x2="135" y2="180" stroke="#7048e8" stroke-dasharray="4,3"/>
        <text x="135" y="193" font-size="11" font-weight="700" text-anchor="middle" fill="#7048e8">축 t=2</text>

        <!-- Parabola -->
        <path d="M 50 55 Q 135 215 220 55" fill="none" stroke="#3b5bdb" stroke-width="2.8"/>
        <!-- Highlight g(x) >= 5/2 on right branch -->
        <path d="M 160 128 Q 190 102 220 55" fill="none" stroke="#0ca678" stroke-width="5" opacity="0.45"/>

        <!-- Points t=1 and t=3 symmetric -->
        <line x1="92" y1="115" x2="178" y2="115" stroke="#e8590c" stroke-dasharray="3,2"/>
        <circle cx="92" cy="115" r="4.5" fill="#e8590c"/><text x="74" y="114" font-size="11" font-weight="700" fill="#e8590c">t=1</text>
        <circle cx="178" cy="115" r="5" fill="#0ca678"/><text x="186" y="114" font-size="11" font-weight="800" fill="#087f5b">g(1)=3</text>
        <circle cx="160" cy="128" r="4.5" fill="#087f5b"/><text x="166" y="142" font-size="10.5" font-weight="700" fill="#087f5b">최소 5/2</text>

        <!-- Right: explanation box -->
        <rect x="270" y="34" width="252" height="162" rx="10" fill="#f8f9fc" stroke="#d0d6e4"/>
        <text x="284" y="58" font-size="12" font-weight="800" fill="#161a24">왜 g(1) = 1 이 아니라 3 일까?</text>
        <text x="284" y="82" font-size="11.5" fill="#495057">1) 조건 (나): g(x)의 최솟값이 5/2!</text>
        <text x="284" y="102" font-size="11.5" fill="#495057">2) 따라서 모든 x에 대해 g(x) ≥ 5/2.</text>
        <text x="284" y="122" font-size="11.5" fill="#495057">3) x→1 극한에서 f'(1) = f'(g(1)).</text>
        <text x="284" y="144" font-size="11.5" font-weight="700" fill="#087f5b">4) t=2 대칭인 점 1과 3 중</text>
        <text x="284" y="162" font-size="11.5" font-weight="700" fill="#087f5b">   5/2 이상인 값은 오직 g(1) = 3!</text>
        <text x="284" y="184" font-size="11" fill="#7048e8">→ f(g(1)) = f(3) = 6 으로 b 즉시 확정</text>
      </svg>
    `
  },

  '2022-calc-30': {
    caption: '역함수 정적분의 핵심 그림: 직사각형 넓이 차 = ∫f + ∫g 를 [1,2] → [2,4] → [4,8]로 3단 점프!',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Axes -->
        <line x1="40" y1="175" x2="245" y2="175" stroke="#495057" stroke-width="1.5"/>
        <line x1="40" y1="175" x2="40" y2="25" stroke="#495057" stroke-width="1.5"/>

        <!-- Outer square (4,4) and inner square (2,2) -->
        <rect x="40" y="45" width="130" height="130" fill="#eef2ff" stroke="#748ffc" stroke-width="1.5"/>
        <rect x="40" y="115" width="60" height="60" fill="#ffffff" stroke="#adb5bd" stroke-dasharray="3,2"/>
        <!-- Curve f(x) from (2,2) to (4,4) -->
        <path d="M 40 175 L 100 115 Q 145 100 170 45" fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <text x="142" y="138" font-size="11" font-weight="800" fill="#3b5bdb">∫ f(x)dx</text>
        <text x="72" y="82" font-size="11" font-weight="800" fill="#7048e8">∫ g(y)dy</text>
        <text x="100" y="190" font-size="11" text-anchor="middle" fill="#495057">a</text>
        <text x="170" y="190" font-size="11" text-anchor="middle" fill="#495057">b</text>
        <text x="28" y="118" font-size="11" text-anchor="end" fill="#495057">a</text>
        <text x="28" y="48" font-size="11" text-anchor="end" fill="#495057">b</text>

        <!-- Right chain box -->
        <rect x="260" y="24" width="262" height="160" rx="10" fill="#f8f9fc" stroke="#d0d6e4"/>
        <text x="275" y="48" font-size="12" font-weight="800" fill="#161a24">도미노 계산 체인 (×4 치환 + L자 넓이)</text>
        <text x="275" y="74" font-size="11.5" fill="#3b5bdb" font-weight="700">[1, 2]: ∫f = 5/4 (주어짐)</text>
        <text x="275" y="96" font-size="11.5" fill="#7048e8">  ↳ [2, 4]: ∫g = 4 × (5/4) = 5</text>
        <text x="275" y="116" font-size="11.5" fill="#087f5b" font-weight="700">  ↳ [2, 4]: ∫f = (4²-2²) - 5 = 7</text>
        <text x="275" y="138" font-size="11.5" fill="#7048e8">  ↳ [4, 8]: ∫g = 4 × 7 = 28</text>
        <text x="275" y="158" font-size="11.5" fill="#087f5b" font-weight="700">  ↳ [4, 8]: ∫f = (8²-4²) - 28 = 20</text>
      </svg>
    `
  },

  '2023-common-21': {
    caption: '좌측(x<0)과 우측(x≥0) 둘 다 x축을 뚫고 꺾여 올라가야 가로선 y=t와 2+2=4번 만난다!',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="30" y1="168" x2="510" y2="168" stroke="#495057" stroke-width="1.5"/>
        <line x1="270" y1="22" x2="270" y2="185" stroke="#868e96" stroke-dasharray="4,3"/>
        <text x="270" y="197" font-size="11" text-anchor="middle" fill="#495057">x = 0</text>

        <!-- Left V-shape: |3^{x+2}-n| -->
        <path d="M 45 75 Q 130 95 170 168 Q 220 115 270 72" fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <text x="125" y="42" font-size="11.5" font-weight="800" fill="#3b5bdb">x &lt; 0: |3ˣ⁺² - n|</text>
        <text x="125" y="57" font-size="10.5" fill="#495057">꺾이려면 n &lt; 9 (n ≤ 8)</text>

        <!-- Right V-shape: |log_2(x+4)-n| -->
        <path d="M 270 98 Q 315 130 355 168 Q 420 112 495 82" fill="none" stroke="#0ca678" stroke-width="3"/>
        <text x="395" y="42" font-size="11.5" font-weight="800" fill="#087f5b">x ≥ 0: |log₂(x+4) - n|</text>
        <text x="395" y="57" font-size="10.5" fill="#495057">꺾이려면 n &gt; 2 (n ≥ 3)</text>

        <!-- Horizontal line y = t -->
        <line x1="40" y1="128" x2="500" y2="128" stroke="#e8590c" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="488" y="122" font-size="11.5" font-weight="800" fill="#e8590c">y = t</text>

        <!-- 4 intersection dots -->
        <circle cx="143" cy="128" r="5" fill="#e8590c"/>
        <circle cx="208" cy="128" r="5" fill="#e8590c"/>
        <circle cx="312" cy="128" r="5" fill="#e8590c"/>
        <circle cx="408" cy="128" r="5" fill="#e8590c"/>
        <text x="270" y="18" font-size="11.5" font-weight="800" text-anchor="middle" fill="#e8590c">교점 2개(좌) + 2개(우) = 총 4개 ⇔ 3 ≤ n ≤ 8</text>
      </svg>
    `
  },

  '2025-common-21': {
    caption: '실근 α가 -1이 아니면 α → 2α+1 → 4α+3 → … 로 무한히 뻗어나가 삼차방정식에 모순!',
    svg: `
      <svg viewBox="0 0 540 165" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="165" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="35" y1="105" x2="505" y2="105" stroke="#495057" stroke-width="2"/>
        <!-- Fixed point -1 -->
        <circle cx="165" cy="105" r="8" fill="#0ca678"/>
        <text x="165" y="132" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">고정점 -1</text>
        <text x="165" y="148" font-size="10.5" text-anchor="middle" fill="#087f5b">2(-1)+1 = -1 (안 도망감!)</text>

        <!-- Escaping orbit -->
        <circle cx="220" cy="105" r="5" fill="#e03131"/>
        <text x="220" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">α</text>
        <circle cx="330" cy="105" r="5" fill="#e03131"/>
        <text x="330" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">2α+1</text>
        <circle cx="485" cy="105" r="5" fill="#e03131"/>
        <text x="475" y="128" font-size="11" font-weight="700" text-anchor="middle" fill="#e03131">4α+3 → ∞</text>

        <path d="M 222 96 Q 275 45 326 96" fill="none" stroke="#e03131" stroke-width="2"/>
        <path d="M 332 96 Q 408 30 480 96" fill="none" stroke="#e03131" stroke-width="2"/>
        <text x="350" y="34" font-size="11.5" font-weight="800" text-anchor="middle" fill="#e03131">거리 2배씩 폭주 → 실근 무한개 (모순!)</text>
      </svg>
    `
  },

  '2021-na-30': {
    caption: 'x<1에서 |f-g|가 미분가능하려면 x=0에서 튕기듯 접해야 하고, x=1 경계에서 매끄럽게 이어져 f(1)=f\'(1)=0!',
    svg: `
      <svg viewBox="0 0 540 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="190" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="35" y1="145" x2="505" y2="145" stroke="#495057" stroke-width="1.5"/>
        <line x1="295" y1="25" x2="295" y2="170" stroke="#7048e8" stroke-dasharray="4,3"/>
        <text x="295" y="182" font-size="11" font-weight="700" text-anchor="middle" fill="#7048e8">경계 x = 1</text>

        <!-- Left curve g(x)-f(x) tangent to x-axis at x=0 (x=175) -->
        <path d="M 65 45 Q 130 145 175 145 Q 235 145 295 95" fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <circle cx="175" cy="145" r="6" fill="#0ca678"/>
        <text x="175" y="166" font-size="11.5" font-weight="800" text-anchor="middle" fill="#087f5b">x=0 접함 (중근)</text>

        <!-- Right curve f(x)+g(x) continuing smoothly -->
        <path d="M 295 95 Q 375 35 475 30" fill="none" stroke="#e8590c" stroke-width="3"/>
        <circle cx="295" cy="95" r="6" fill="#7048e8"/>
        <text x="150" y="42" font-size="11.5" font-weight="800" fill="#3b5bdb">x &lt; 1: h(x) = g(x) - f(x)</text>
        <text x="395" y="55" font-size="11.5" font-weight="800" fill="#e8590c">x ≥ 1: h(x) = f(x) + g(x)</text>
        <text x="395" y="112" font-size="11" font-weight="700" fill="#5f3dc4">x=1에서 좌우값·미분계수 일치</text>
        <text x="395" y="128" font-size="11" font-weight="800" fill="#5f3dc4">⇒ f(1)=0, f'(1)=0 즉시 도출!</text>
      </svg>
    `
  },

  '2020-ga-30': {
    caption: '위로 볼록한 로그곡선과 아래로 볼록한 지수곡선이 딱 1점에서 만나려면 공통접선뿐!',
    svg: `
      <svg viewBox="0 0 540 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="190" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="40" y1="160" x2="500" y2="160" stroke="#495057" stroke-width="1.5"/>
        <!-- Convex up exponential -->
        <path d="M 70 150 Q 250 142 390 32" fill="none" stroke="#e8590c" stroke-width="3"/>
        <text x="415" y="42" font-size="11.5" font-weight="800" fill="#e8590c">y = 2eˣ⁻ᵃ (아래로 볼록)</text>
        <!-- Concave down log -->
        <path d="M 150 165 Q 230 85 450 55" fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <text x="425" y="78" font-size="11.5" font-weight="800" fill="#3b5bdb">y = t³ln(x-t) (위로 볼록)</text>
        <!-- Common tangent line -->
        <line x1="150" y1="145" x2="410" y2="48" stroke="#0ca678" stroke-width="2" stroke-dasharray="5,3"/>
        <circle cx="290" cy="93" r="6.5" fill="#0ca678"/>
        <text x="290" y="120" font-size="11.5" font-weight="800" text-anchor="middle" fill="#087f5b">유일한 접점 (u = x - t = 상수!)</text>
      </svg>
    `
  },

  '2019-ga-29': {
    caption: '좌표변환(넓이 비율 불변): 1/4×1/4 정사각형이 대각선 (-1/2, +1/2) 방향으로 밀리며 육각형을 만든다!',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Coordinate plane -->
        <line x1="55" y1="175" x2="240" y2="175" stroke="#495057" stroke-width="1.5"/>
        <line x1="55" y1="175" x2="55" y2="25" stroke="#495057" stroke-width="1.5"/>
        <!-- Swept hexagon: scale 160px = 1 unit, so 0.75 = 120px, 0.5 = 80px, 0.25 = 40px -->
        <!-- Vertices in math: (0.5,0), (0.75,0), (0.75,0.25), (0.25,0.75), (0,0.75), (0,0.5) -->
        <polygon points="135,175 175,175 175,135 95,55 55,55 55,95" fill="#eef2ff" stroke="#3b5bdb" stroke-width="2.5"/>
        <!-- Start square q=0 -->
        <rect x="135" y="135" width="40" height="40" fill="#c3fae8" stroke="#0ca678" stroke-width="1.8"/>
        <!-- End square q=1 -->
        <rect x="55" y="55" width="40" height="40" fill="#f3f0ff" stroke="#7048e8" stroke-width="1.8"/>
        <text x="155" y="159" font-size="10" font-weight="800" text-anchor="middle" fill="#087f5b">q=0</text>
        <text x="75" y="79" font-size="10" font-weight="800" text-anchor="middle" fill="#5f3dc4">q=1</text>

        <!-- Right explanation -->
        <rect x="260" y="28" width="260" height="150" rx="10" fill="#f8f9fc" stroke="#d0d6e4"/>
        <text x="274" y="52" font-size="12" font-weight="800" fill="#161a24">넓이 5/16 계산을 3초에 하는 법</text>
        <text x="274" y="76" font-size="11.5" fill="#495057">큰 정사각형 [0, 3/4]² 넓이 = 9/16</text>
        <text x="274" y="98" font-size="11.5" fill="#e03131">− 왼쪽 아래 직각삼각형 (1/2×1/2÷2) = 1/8</text>
        <text x="274" y="120" font-size="11.5" fill="#e03131">− 오른쪽 위 직각삼각형 (1/2×1/2÷2) = 1/8</text>
        <text x="274" y="146" font-size="12" font-weight="800" fill="#087f5b">= 9/16 - 4/16 = 5/16 (단위 삼각형 1/2의 5/8배)</text>
        <text x="274" y="166" font-size="11.5" font-weight="700" fill="#3b5bdb">→ 원래 넓이 9 × (5/8) = 45/8!</text>
      </svg>
    `
  },

  '2017-na-30': {
    caption: '대칭 이차함수 f\'(x)=3(x-1)²+3 덕분에 복잡한 합성방정식이 직선 두 개 g(x)=2x, g(x)=2-2x로 분해!',
    svg: `
      <svg viewBox="0 0 540 175" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="175" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="270" y="26" font-size="12" font-weight="800" text-anchor="middle" fill="#364fc7">좌변과 우변을 완전제곱식으로 정리하면 완벽한 거울 구조!</text>
        <rect x="24" y="42" width="215" height="52" rx="8" fill="#eef2ff" stroke="#748ffc"/>
        <text x="131" y="64" font-size="11" font-weight="700" text-anchor="middle" fill="#364fc7">좌변: 4f'(x) + 12x - 18</text>
        <text x="131" y="83" font-size="12.5" font-weight="800" text-anchor="middle" fill="#161a24">= 3(2x - 1)² + 3</text>

        <text x="270" y="74" font-size="18" font-weight="900" text-anchor="middle" fill="#e8590c">=</text>

        <rect x="301" y="42" width="215" height="52" rx="8" fill="#e6fcf5" stroke="#63e6be"/>
        <text x="408" y="64" font-size="11" font-weight="700" text-anchor="middle" fill="#087f5b">우변: f'(g(x))</text>
        <text x="408" y="83" font-size="12.5" font-weight="800" text-anchor="middle" fill="#161a24">= 3(g(x) - 1)² + 3</text>

        <rect x="55" y="112" width="430" height="46" rx="8" fill="#fff4e6" stroke="#ffc078"/>
        <text x="270" y="132" font-size="12" font-weight="800" text-anchor="middle" fill="#d9480f">⇒ (g(x) - 1)² = (2x - 1)² ⇒ g(x) = 2x  또는  g(x) = 2 - 2x</text>
        <text x="270" y="149" font-size="11" text-anchor="middle" fill="#495057">역함수 정의로 f(2x) = x 또는 f(2-2x) = x 로 바꾸면 k만 단독 분리 끝!</text>
      </svg>
    `
  },

  '2024-common-13': {
    caption: '공통 대각선 AC=4를 코사인법칙으로 구하면, 넓이 비 6:5 → sinθ → 사인법칙 R까지 한 번에 연결!',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Circumcircle of ACD -->
        <circle cx="170" cy="112" r="72" fill="none" stroke="#bac8ff" stroke-width="1.8" stroke-dasharray="5,3"/>
        <!-- Quadrilateral ABCD -->
        <polygon points="98,132 145,48 232,148 160,180" fill="#eef2ff" stroke="#3b5bdb" stroke-width="2.2"/>
        <!-- Common diagonal AC -->
        <line x1="98" y1="132" x2="232" y2="148" stroke="#e8590c" stroke-width="2.8"/>
        <text x="168" y="134" font-size="11.5" font-weight="800" fill="#e8590c">AC = 4</text>

        <!-- Vertices labels -->
        <text x="84" y="138" font-size="12" font-weight="800" fill="#161a24">A</text>
        <text x="142" y="40" font-size="12" font-weight="800" fill="#161a24">B</text>
        <text x="238" y="153" font-size="12" font-weight="800" fill="#161a24">C</text>
        <text x="157" y="196" font-size="12" font-weight="800" fill="#087f5b">D (∠ADC = θ)</text>
        <text x="104" y="88" font-size="11" font-weight="700" fill="#3b5bdb">3</text>
        <text x="198" y="92" font-size="11" font-weight="700" fill="#3b5bdb">√13</text>
        <text x="112" y="122" font-size="10.5" font-weight="700" fill="#7048e8">π/3</text>

        <!-- Right step chain -->
        <rect x="270" y="24" width="252" height="158" rx="10" fill="#f8f9fc" stroke="#d0d6e4"/>
        <text x="284" y="48" font-size="12" font-weight="800" fill="#161a24">3단 도형 풀이 체인</text>
        <text x="284" y="74" font-size="11.5" fill="#e8590c" font-weight="700">① △ABC 코사인법칙 → AC = 4</text>
        <text x="284" y="98" font-size="11.5" fill="#087f5b" font-weight="700">② 넓이 비 6:5 &amp; AD·CD = 9</text>
        <text x="284" y="116" font-size="11.5" fill="#495057">   ⇒ (9/2)sinθ = 5√3/2 ⇒ sinθ = 5√3/9</text>
        <text x="284" y="142" font-size="11.5" fill="#3b5bdb" font-weight="700">③ △ACD 사인법칙: 2R = 4 / sinθ</text>
        <text x="284" y="162" font-size="11.5" fill="#161a24" font-weight="800">   ⇒ R / sinθ = 2 / sin²θ = 54/25</text>
      </svg>
    `
  },

  '2024-prob-30': {
    caption: '표준화하면 길이 2인 구간 [t-1, t+1]! 중심 t ≥ 0.2가 산 꼭대기(z=0)에 가장 가까울 때 넓이 최대!',
    svg: `
      <svg viewBox="0 0 540 200" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="200" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <!-- Baseline -->
        <line x1="35" y1="158" x2="505" y2="158" stroke="#495057" stroke-width="1.5"/>
        <!-- Center z=0 -->
        <line x1="255" y1="30" x2="255" y2="165" stroke="#adb5bd" stroke-dasharray="4,3"/>
        <text x="255" y="180" font-size="11.5" font-weight="800" text-anchor="middle" fill="#495057">z = 0</text>

        <!-- Shaded optimal interval [-0.8, 1.2] -->
        <path d="M 190 158 L 190 78 C 215 48, 238 36, 255 36 C 278 36, 305 62, 345 112 L 345 158 Z"
              fill="#c3fae8" opacity="0.85"/>

        <!-- Bell curve -->
        <path d="M 55 156 C 110 155, 145 135, 190 78 C 215 48, 238 36, 255 36 C 272 36, 295 48, 320 78 C 365 135, 400 155, 455 156"
              fill="none" stroke="#3b5bdb" stroke-width="3"/>

        <!-- Interval bounds -->
        <line x1="190" y1="78" x2="190" y2="164" stroke="#0ca678" stroke-width="2"/>
        <line x1="345" y1="112" x2="345" y2="164" stroke="#0ca678" stroke-width="2"/>
        <text x="190" y="180" font-size="11" font-weight="800" text-anchor="middle" fill="#087f5b">-0.8</text>
        <text x="345" y="180" font-size="11" font-weight="800" text-anchor="middle" fill="#087f5b">+1.2</text>

        <!-- Center t=0.2 -->
        <circle cx="270" cy="158" r="4.5" fill="#e8590c"/>
        <text x="292" y="148" font-size="10.5" font-weight="800" fill="#e8590c">중심 t=0.2</text>

        <!-- Labels -->
        <text x="270" y="22" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">최대 넓이: 0.288 + 0.385 = 0.673 (t ≥ 0.2 중 최소!)</text>
      </svg>
    `
  },

  '2015-a-21': {
    caption: 'h(x)=f(x)-f\'(x)≥0 (x≥0)에서 목표 2b+c가 정확히 h(3)에 숨어 있다! 등호는 h(x)=x(x-3)²일 때 성립!',
    svg: `
      <svg viewBox="0 0 540 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="190" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="40" y1="145" x2="295" y2="145" stroke="#495057" stroke-width="1.5"/>
        <line x1="85" y1="25" x2="85" y2="170" stroke="#adb5bd" stroke-dasharray="4,3"/>
        <text x="85" y="182" font-size="11" text-anchor="middle" fill="#495057">x=0</text>
        <!-- h(x) = x(x-3)^2 for x>=0 -->
        <path d="M 60 175 Q 75 160 85 145 C 125 65, 165 65, 205 145 C 230 145, 255 95, 280 35"
              fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <circle cx="85" cy="145" r="5" fill="#3b5bdb"/>
        <circle cx="205" cy="145" r="6.5" fill="#0ca678"/>
        <text x="205" y="166" font-size="11.5" font-weight="800" text-anchor="middle" fill="#087f5b">x=3 접함 (h(3)=0)</text>
        <text x="145" y="68" font-size="11" font-weight="700" text-anchor="middle" fill="#3b5bdb">h(x) = x(x-3)² ≥ 0</text>

        <rect x="310" y="28" width="212" height="136" rx="10" fill="#f8f9fc" stroke="#d0d6e4"/>
        <text x="324" y="54" font-size="12" font-weight="800" fill="#161a24">핵심 연결고리 발견!</text>
        <text x="324" y="80" font-size="11.5" fill="#495057">목표: f(2) = 2b + c - 4</text>
        <text x="324" y="102" font-size="11.5" fill="#3b5bdb" font-weight="700">x=3 대입: h(3) = 2b + c - 9 ≥ 0</text>
        <text x="324" y="126" font-size="12" fill="#087f5b" font-weight="800">⇒ 2b + c ≥ 9 ⇒ f(2) ≥ 5!</text>
        <text x="324" y="148" font-size="10.5" fill="#7048e8">등호: b=3, c=3 (h(x)=x(x-3)²)</text>
      </svg>
    `
  },

  '2017-na-29': {
    caption: '정규분포 밀도함수는 평균 m에 가까울수록 높다! 두 중점 13과 15 사이에 자연수 m=14 고정!',
    svg: `
      <svg viewBox="0 0 540 185" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="185" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <line x1="40" y1="145" x2="500" y2="145" stroke="#495057" stroke-width="1.5"/>
        <!-- Bell curve centered at m=14 (x=270) -->
        <path d="M 70 142 C 140 140, 195 45, 270 35 C 345 45, 400 140, 470 142"
              fill="none" stroke="#3b5bdb" stroke-width="3"/>
        <line x1="270" y1="30" x2="270" y2="152" stroke="#0ca678" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="270" y="168" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">m = 14</text>

        <!-- Midpoints 13 (x=240) and 15 (x=300) -->
        <circle cx="240" cy="145" r="4.5" fill="#e8590c"/><text x="234" y="166" font-size="11" font-weight="700" text-anchor="end" fill="#e8590c">중점 13</text>
        <circle cx="300" cy="145" r="4.5" fill="#7048e8"/><text x="306" y="166" font-size="11" font-weight="700" text-anchor="start" fill="#7048e8">중점 15</text>

        <text x="150" y="54" font-size="11.5" font-weight="700" fill="#e8590c">f(4) &lt; f(22) ⇒ m &gt; 13</text>
        <text x="390" y="54" font-size="11.5" font-weight="700" fill="#7048e8">f(10) &gt; f(20) ⇒ m &lt; 15</text>
      </svg>
    `
  },
  ...GOAL_VISUALS
};
