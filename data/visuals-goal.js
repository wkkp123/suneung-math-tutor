// 2015~2025 추가 30문항 핵심 시각 직관 SVG 도식 10종

export const GOAL_VISUALS = {
  '2025-common-13': {
    caption: '교점을 구할 필요 없는 넓이 차 B − A = ∫₀ᵏ (직선 OP − 곡선) dx 상쇄 원리',
    svg: `
      <svg viewBox="0 0 540 220" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="220" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">공통 영역 C가 자동 상쇄: B − A = (B + C) − (A + C) = 삼각형 넓이 − ∫₀ᵏ f(x)dx</text>
        <!-- Axes -->
        <line x1="45" y1="180" x2="340" y2="180" stroke="#495057" stroke-width="1.8"/>
        <line x1="65" y1="195" x2="65" y2="40" stroke="#495057" stroke-width="1.8"/>
        <text x="54" y="193" font-size="11" fill="#495057">O</text>
        <!-- Shaded A (curve above line) -->
        <path d="M 65 180 Q 115 80 185 120 L 65 180 Z" fill="rgba(59,91,219,0.22)"/>
        <!-- Shaded B (line above curve) -->
        <path d="M 185 120 Q 245 162 295 65 L 185 120 Z" fill="rgba(232,89,12,0.24)"/>
        <!-- Cubic curve -->
        <path d="M 65 180 C 110 65, 155 100, 185 120 C 230 150, 265 140, 295 65" fill="none" stroke="#3b5bdb" stroke-width="2.8"/>
        <!-- Line OP -->
        <line x1="65" y1="180" x2="295" y2="65" stroke="#e8590c" stroke-width="2.2" stroke-dasharray="5,3"/>
        <!-- Vertical drop from P -->
        <line x1="295" y1="65" x2="295" y2="180" stroke="#adb5bd" stroke-dasharray="3,3"/>
        <circle cx="295" cy="65" r="4.5" fill="#e8590c"/>
        <text x="303" y="64" font-size="11.5" font-weight="700" fill="#e8590c">P(k, f(k))</text>
        <text x="295" y="195" font-size="11" text-anchor="middle" fill="#495057">k</text>
        <!-- Region labels -->
        <text x="122" y="128" font-size="13" font-weight="800" fill="#364fc7">A</text>
        <text x="242" y="124" font-size="13" font-weight="800" fill="#d9480f">B</text>
        <!-- Formula callout -->
        <rect x="352" y="54" width="174" height="122" rx="10" fill="#edf2ff" stroke="#91a7ff"/>
        <text x="364" y="78" font-size="11.5" font-weight="800" fill="#2b8a3e">✅ 교점 계산 ZERO!</text>
        <text x="364" y="102" font-size="11" fill="#343a40">• 직선 아래 = ½·k·f(k)</text>
        <text x="364" y="122" font-size="11" fill="#343a40">• 곡선 아래 = ∫₀ᵏ f(x) dx</text>
        <text x="364" y="148" font-size="11.5" font-weight="800" fill="#364fc7">B − A = ½kf(k) − ∫₀ᵏ f(x)dx</text>
        <text x="364" y="166" font-size="10.5" fill="#495057">부호 그대로 단 한 줄 적분!</text>
      </svg>
    `
  },

  '2024-common-12': {
    caption: '삼차함수와 기울기 −1 직선으로 둘러싸인 영역과 넓이 최대 순간의 대칭 구조',
    svg: `
      <svg viewBox="0 0 540 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="215" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">기울기 −1 직선 y = −x + t 가 만드는 둘러싸인 넓이 S(t)</text>
        <line x1="40" y1="165" x2="335" y2="165" stroke="#495057" stroke-width="1.6"/>
        <line x1="75" y1="190" x2="75" y2="38" stroke="#495057" stroke-width="1.6"/>
        <!-- Shaded region -->
        <path d="M 105 78 C 145 162, 205 170, 265 135 L 105 78 Z" fill="rgba(112,72,232,0.18)"/>
        <!-- Cubic -->
        <path d="M 65 48 C 100 105, 145 182, 205 165 C 245 153, 275 110, 305 55" fill="none" stroke="#3b5bdb" stroke-width="2.6"/>
        <!-- Line slope -1 -->
        <line x1="82" y1="70" x2="315" y2="153" stroke="#7048e8" stroke-width="2.2"/>
        <circle cx="105" cy="78" r="4.5" fill="#7048e8"/>
        <circle cx="265" cy="135" r="4.5" fill="#7048e8"/>
        <text x="112" y="72" font-size="11" font-weight="700" fill="#7048e8">α</text>
        <text x="272" y="132" font-size="11" font-weight="700" fill="#7048e8">β</text>
        <text x="175" y="134" font-size="12" font-weight="800" fill="#5f3dc4">넓이 S(t)</text>
        <rect x="348" y="48" width="178" height="132" rx="10" fill="#f3f0ff" stroke="#b197fc"/>
        <text x="360" y="72" font-size="11.5" font-weight="800" fill="#5f3dc4">💡 최댓값 체크포인트</text>
        <text x="360" y="96" font-size="11" fill="#343a40">1. 교점 간격 (β − α) 확인</text>
        <text x="360" y="116" font-size="11" fill="#343a40">2. S'(t) = 0 되는 경계 탐색</text>
        <text x="360" y="136" font-size="11" fill="#343a40">3. 접할 때 1/12 공식 활용</text>
        <text x="360" y="162" font-size="11" font-weight="700" fill="#2b8a3e">→ 미분 + 대칭성으로 완성!</text>
      </svg>
    `
  },

  '2024-common-20': {
    caption: '지름 OB 원 위의 점 A ⇔ 반원 원주각 ∠OAB = 90° (OA ⊥ 접선 AB)',
    svg: `
      <svg viewBox="0 0 540 220" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="220" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">원의 방정식 금지! "지름 OB 원 위의 점 A" = "직선 OA ⊥ 접선 AB"</text>
        <!-- Axes -->
        <line x1="40" y1="168" x2="340" y2="168" stroke="#495057" stroke-width="1.6"/>
        <line x1="80" y1="195" x2="80" y2="40" stroke="#495057" stroke-width="1.6"/>
        <!-- Semicircle on OB: O=(80,168), B=(280,168), center=(180,168), r=100 -->
        <path d="M 80 168 A 100 100 0 0 1 280 168" fill="rgba(12,166,120,0.08)" stroke="#0ca678" stroke-width="1.8" stroke-dasharray="5,3"/>
        <!-- Point A on semicircle: (140, 88) => dist from (180,168) is sqrt(40^2+80^2)=89.4; use exact (120, 88): (120-180)^2 + 80^2 = 3600+6400=10000! -->
        <line x1="80" y1="168" x2="120" y2="88" stroke="#3b5bdb" stroke-width="2.4"/>
        <line x1="120" y1="88" x2="280" y2="168" stroke="#e8590c" stroke-width="2.4"/>
        <!-- Right angle mark at A(120,88) -->
        <polyline points="113,102 127,109 134,95" fill="none" stroke="#087f5b" stroke-width="2"/>
        <!-- Cubic curve passing through O and tangent to AB at A -->
        <path d="M 65 190 C 90 140, 108 82, 120 88 C 145 100, 185 142, 235 60" fill="none" stroke="#3b5bdb" stroke-width="2" stroke-dasharray="3,2"/>
        <!-- Dots -->
        <circle cx="80" cy="168" r="4.5" fill="#495057"/><text x="66" y="184" font-size="11" font-weight="700">O</text>
        <circle cx="120" cy="88" r="5" fill="#0ca678"/><text x="115" y="75" font-size="11.5" font-weight="800" fill="#087f5b">A(t, f(t))</text>
        <circle cx="280" cy="168" r="4.5" fill="#e8590c"/><text x="276" y="186" font-size="11.5" font-weight="800" fill="#e8590c">B</text>
        <text x="165" y="114" font-size="11" font-weight="700" fill="#087f5b">90°</text>
        <!-- Formula box -->
        <rect x="350" y="52" width="176" height="126" rx="10" fill="#e6fcf5" stroke="#63e6be"/>
        <text x="362" y="76" font-size="11.5" font-weight="800" fill="#087f5b">✅ 1줄 번역 공식</text>
        <text x="362" y="100" font-size="11" fill="#343a40">• m(OA) = f(t) / t</text>
        <text x="362" y="120" font-size="11" fill="#343a40">• m(AB) = f'(t) (접선!)</text>
        <text x="362" y="146" font-size="12" font-weight="800" fill="#087f5b">{f(t)/t} · f'(t) = −1</text>
        <text x="362" y="166" font-size="10.5" fill="#495057">t 확정 후 x절편 B 계산!</text>
      </svg>
    `
  },

  '2023-common-12': {
    caption: '단위 구간 포물선 아치(넓이 1/6)의 ± 부호 블록 배치와 정적분 최솟값',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">각 단위 구간 [k, k+1] = 넓이 1/6짜리 블록 (+ 또는 − 선택 게임)</text>
        <line x1="35" y1="110" x2="505" y2="110" stroke="#495057" stroke-width="1.8"/>
        <!-- 5 unit intervals: 55..140..225..310..395..480 -->
        <path d="M 55 110 Q 97.5 168 140 110 Z" fill="rgba(224,49,49,0.22)" stroke="#e03131" stroke-width="2.2"/>
        <text x="97.5" y="136" font-size="11.5" font-weight="800" text-anchor="middle" fill="#c92a2a">−1/6</text>

        <path d="M 140 110 Q 182.5 168 225 110 Z" fill="rgba(224,49,49,0.22)" stroke="#e03131" stroke-width="2.2"/>
        <text x="182.5" y="136" font-size="11.5" font-weight="800" text-anchor="middle" fill="#c92a2a">−1/6</text>

        <path d="M 225 110 Q 267.5 52 310 110 Z" fill="rgba(59,91,219,0.22)" stroke="#3b5bdb" stroke-width="2.2"/>
        <text x="267.5" y="92" font-size="11.5" font-weight="800" text-anchor="middle" fill="#364fc7">+1/6</text>

        <path d="M 310 110 Q 352.5 52 395 110 Z" fill="rgba(59,91,219,0.22)" stroke="#3b5bdb" stroke-width="2.2"/>
        <text x="352.5" y="92" font-size="11.5" font-weight="800" text-anchor="middle" fill="#364fc7">+1/6</text>

        <path d="M 395 110 Q 437.5 52 480 110 Z" fill="rgba(59,91,219,0.22)" stroke="#3b5bdb" stroke-width="2.2"/>
        <text x="437.5" y="92" font-size="11.5" font-weight="800" text-anchor="middle" fill="#364fc7">+1/6</text>

        <!-- Ticks -->
        <text x="55" y="126" font-size="11" text-anchor="middle" fill="#495057">0</text>
        <text x="140" y="102" font-size="11" text-anchor="middle" fill="#495057">1</text>
        <circle cx="225" cy="110" r="5" fill="#2b8a3e"/>
        <text x="225" y="182" font-size="11.5" font-weight="800" text-anchor="middle" fill="#2b8a3e">x = 2 (g'(x)=2f(x) 부호 전환 → 최솟값!)</text>
        <text x="310" y="126" font-size="11" text-anchor="middle" fill="#495057">3</text>
        <text x="395" y="126" font-size="11" text-anchor="middle" fill="#495057">4</text>
        <text x="480" y="126" font-size="11" text-anchor="middle" fill="#495057">5</text>
      </svg>
    `
  },

  '2022-common-11': {
    caption: 'y = tan(ax)의 원점 대칭(A, B) + 한 주기 평행이동(BC = π/a)으로 정삼각형 확정',
    svg: `
      <svg viewBox="0 0 540 220" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="220" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">정삼각형 한 변의 길이 L = 탄젠트 한 주기 π/a → 점 B는 (L/4, √3L/4)!</text>
        <!-- Axes -->
        <line x1="35" y1="125" x2="345" y2="125" stroke="#495057" stroke-width="1.5"/>
        <line x1="145" y1="200" x2="145" y2="38" stroke="#495057" stroke-width="1.5"/>
        <!-- Asymptotes -->
        <line x1="215" y1="38" x2="215" y2="200" stroke="#dee2e6" stroke-dasharray="4,3"/>
        <line x1="75" y1="38" x2="75" y2="200" stroke="#dee2e6" stroke-dasharray="4,3"/>
        <!-- tan branches -->
        <path d="M 92 195 C 115 145, 130 132, 145 125 C 160 118, 175 105, 198 48" fill="none" stroke="#3b5bdb" stroke-width="2.4"/>
        <path d="M 232 195 C 255 145, 270 132, 285 125 C 300 118, 315 105, 338 48" fill="none" stroke="#3b5bdb" stroke-width="2.4"/>
        <!-- Equilateral triangle A(110,185), B(180,65), C(320,65) -> side=140, height=120 -->
        <polygon points="110,185 180,65 320,65" fill="rgba(12,166,120,0.12)" stroke="#0ca678" stroke-width="2.2"/>
        <circle cx="145" cy="125" r="4" fill="#495057"/><text x="132" y="139" font-size="11" font-weight="700">O</text>
        <circle cx="110" cy="185" r="4.5" fill="#0ca678"/><text x="95" y="196" font-size="11.5" font-weight="800" fill="#087f5b">A</text>
        <circle cx="180" cy="65" r="4.5" fill="#0ca678"/><text x="172" y="56" font-size="11.5" font-weight="800" fill="#087f5b">B</text>
        <circle cx="320" cy="65" r="4.5" fill="#0ca678"/><text x="325" y="60" font-size="11.5" font-weight="800" fill="#087f5b">C</text>
        <text x="250" y="57" font-size="11.5" font-weight="800" text-anchor="middle" fill="#e8590c">BC = 주기 L = π/a</text>
        <!-- Info box -->
        <rect x="358" y="48" width="168" height="138" rx="10" fill="#edf2ff" stroke="#91a7ff"/>
        <text x="370" y="72" font-size="11.5" font-weight="800" fill="#364fc7">60° 삼각비 직관</text>
        <text x="370" y="96" font-size="11" fill="#343a40">• OB = L/2 (원점 대칭)</text>
        <text x="370" y="116" font-size="11" fill="#343a40">• x<tspan baseline-shift="sub" font-size="8.5">B</tspan> = (L/2)cos60° = L/4</text>
        <text x="370" y="136" font-size="11" fill="#343a40">• tan(a·L/4) = tan(π/4) = 1</text>
        <text x="370" y="162" font-size="11.5" font-weight="800" fill="#2b8a3e">⇒ y<tspan baseline-shift="sub" font-size="8.5">B</tspan> = √3L/4 = 1!</text>
      </svg>
    `
  },

  '2022-common-12': {
    caption: '곱 방정식 {f(x)−p(x)}{f(x)−q(x)} = 0 에서 연속함수의 "교점 환승역" 원리',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">연속함수 f(x)는 두 곡선 p(x), q(x)의 교점(환승역)에서만 갈아탈 수 있다!</text>
        <!-- Two candidate curves dashed -->
        <path d="M 45 155 Q 150 40 270 115 T 495 65" fill="none" stroke="#adb5bd" stroke-width="2" stroke-dasharray="5,4"/>
        <path d="M 45 65 Q 150 175 270 115 T 495 160" fill="none" stroke="#adb5bd" stroke-width="2" stroke-dasharray="5,4"/>
        <!-- Highlighted continuous path switching at intersections (approx x=115, x=270, x=415) -->
        <path d="M 45 155 Q 82 114 115 95" fill="none" stroke="#3b5bdb" stroke-width="3.5"/>
        <path d="M 115 95 Q 190 155 270 115" fill="none" stroke="#0ca678" stroke-width="3.5"/>
        <path d="M 270 115 Q 380 148 495 160" fill="none" stroke="#3b5bdb" stroke-width="3.5"/>
        <!-- Transfer stations -->
        <circle cx="115" cy="95" r="7" fill="#fff" stroke="#e8590c" stroke-width="3"/>
        <text x="115" y="76" font-size="11" font-weight="800" text-anchor="middle" fill="#e8590c">환승역 ①</text>
        <circle cx="270" cy="115" r="7" fill="#fff" stroke="#e8590c" stroke-width="3"/>
        <text x="270" y="96" font-size="11" font-weight="800" text-anchor="middle" fill="#e8590c">환승역 ②</text>
        <!-- Bottom note -->
        <rect x="45" y="168" width="450" height="26" rx="6" fill="#fff4e6" stroke="#ffc078"/>
        <text x="270" y="185" font-size="11.5" font-weight="700" text-anchor="middle" fill="#d9480f">교점이 아닌 곳에서 점프하면 불연속 ❌ → 교점 사이 구간마다 위/아래 중 하나만 선택!</text>
      </svg>
    `
  },

  '2022-06-common-14': {
    caption: 'g(x) = sgn(x)·|h(x)| 의 x=0 이중 부호 반전 — 단순 근이 오히려 미분가능!',
    svg: `
      <svg viewBox="0 0 540 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="215" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">x &lt; 0에서 −|h(x)|, x &gt; 0에서 +|h(x)| → x=0에서 h(0)=0이면 부호가 두 번 뒤집혀 부드럽게 연결!</text>
        <!-- Left panel: h(x) -->
        <line x1="35" y1="125" x2="235" y2="125" stroke="#868e96" stroke-width="1.4"/>
        <line x1="125" y1="185" x2="125" y2="50" stroke="#868e96" stroke-width="1.4"/>
        <text x="40" y="54" font-size="11" font-weight="800" fill="#495057">원래 h(x) = f(x−p)+q</text>
        <path d="M 50 175 C 85 155, 110 140, 125 125 C 145 105, 165 80, 185 125 C 198 155, 215 110, 228 65" fill="none" stroke="#3b5bdb" stroke-width="2.4"/>
        <circle cx="125" cy="125" r="4.5" fill="#2b8a3e"/>
        <text x="132" y="142" font-size="10.5" font-weight="700" fill="#2b8a3e">x=0 (단순근)</text>
        <!-- Arrow -->
        <text x="262" y="128" font-size="16" font-weight="800" fill="#7048e8">⇒</text>
        <!-- Right panel: g(x) -->
        <line x1="295" y1="125" x2="510" y2="125" stroke="#868e96" stroke-width="1.4"/>
        <line x1="385" y1="185" x2="385" y2="50" stroke="#868e96" stroke-width="1.4"/>
        <text x="300" y="54" font-size="11" font-weight="800" fill="#5f3dc4">변환된 g(x) = sgn(x)|h(x)|</text>
        <!-- Smooth through x=0, sharp corner only at x=r>0 -->
        <path d="M 310 175 C 345 155, 370 140, 385 125 C 405 105, 425 80, 445 125" fill="none" stroke="#0ca678" stroke-width="2.6"/>
        <path d="M 445 125 C 460 95, 478 88, 495 62" fill="none" stroke="#e03131" stroke-width="2.6"/>
        <circle cx="385" cy="125" r="5" fill="#2b8a3e"/>
        <text x="385" y="146" font-size="10.5" font-weight="800" text-anchor="middle" fill="#2b8a3e">미분가능! ✅</text>
        <circle cx="445" cy="125" r="5" fill="#e03131"/>
        <text x="458" y="146" font-size="10.5" font-weight="800" text-anchor="middle" fill="#e03131">유일한 뾰족점!</text>
      </svg>
    `
  },

  '2021-na-18': {
    caption: '$\\dfrac{1}{4} < a < 1$ 일 때 감소 로그($\\log_a x$)와 증가 로그($\\log_{4a} x$)의 $y = \\pm 1$ 교점 4개',
    svg: `
      <svg viewBox="0 0 540 215" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="215" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">1/4 &lt; a &lt; 1 ⇒ log<tspan baseline-shift="sub" font-size="8.5">a</tspan> x는 감소(밑&lt;1), log<tspan baseline-shift="sub" font-size="8.5">4a</tspan> x는 증가(밑&gt;1)!</text>
        <!-- Axes -->
        <line x1="45" y1="120" x2="355" y2="120" stroke="#495057" stroke-width="1.6"/>
        <line x1="65" y1="195" x2="65" y2="40" stroke="#495057" stroke-width="1.6"/>
        <!-- y=1 and y=-1 lines -->
        <line x1="65" y1="72" x2="355" y2="72" stroke="#91a7ff" stroke-dasharray="4,3"/>
        <text x="46" y="76" font-size="11" font-weight="700" fill="#364fc7">1</text>
        <line x1="65" y1="168" x2="355" y2="168" stroke="#ffa8a8" stroke-dasharray="4,3"/>
        <text x="40" y="172" font-size="11" font-weight="700" fill="#e03131">−1</text>
        <!-- log_{4a} x (increasing, passes (1,0) at x=145) -->
        <path d="M 85 190 Q 110 135 145 120 Q 225 85 335 60" fill="none" stroke="#3b5bdb" stroke-width="2.4"/>
        <!-- log_a x (decreasing, passes (1,0) at x=145) -->
        <path d="M 85 48 Q 110 105 145 120 Q 225 155 335 180" fill="none" stroke="#e8590c" stroke-width="2.4"/>
        <!-- 4 intersection points -->
        <circle cx="96" cy="72" r="4.5" fill="#e8590c"/><text x="96" y="62" font-size="11" font-weight="800" text-anchor="middle" fill="#e8590c">A(a, 1)</text>
        <circle cx="282" cy="72" r="4.5" fill="#3b5bdb"/><text x="282" y="62" font-size="11" font-weight="800" text-anchor="middle" fill="#3b5bdb">B(4a, 1)</text>
        <circle cx="96" cy="168" r="4.5" fill="#3b5bdb"/><text x="108" y="185" font-size="11" font-weight="800" text-anchor="middle" fill="#3b5bdb">D(1/4a, −1)</text>
        <circle cx="282" cy="168" r="4.5" fill="#e8590c"/><text x="282" y="185" font-size="11" font-weight="800" text-anchor="middle" fill="#e8590c">C(1/a, −1)</text>
        <!-- Summary box -->
        <rect x="368" y="52" width="158" height="128" rx="10" fill="#edf2ff" stroke="#91a7ff"/>
        <text x="380" y="76" font-size="11.5" font-weight="800" fill="#364fc7">네 점의 x좌표</text>
        <text x="380" y="100" font-size="11" fill="#343a40">• A: x = a</text>
        <text x="380" y="118" font-size="11" fill="#343a40">• B: x = 4a</text>
        <text x="380" y="136" font-size="11" fill="#343a40">• C: x = 1/a</text>
        <text x="380" y="154" font-size="11" fill="#343a40">• D: x = 1/(4a)</text>
        <text x="380" y="172" font-size="10.5" font-weight="700" fill="#2b8a3e">모두 a 하나로 끝!</text>
      </svg>
    `
  },

  '2021-na-19': {
    caption: '표준정규분포 대칭성: P(Z ≤ z₁) + P(Z ≤ z₂) = 1 ⇔ z₁ + z₂ = 0',
    svg: `
      <svg viewBox="0 0 540 205" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="205" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">표준정규분포 곡선의 좌우 대칭 → 두 누적확률의 합이 1이면 z₂ = −z₁!</text>
        <!-- Bell curve centered at x=270, base y=160 -->
        <line x1="40" y1="160" x2="500" y2="160" stroke="#495057" stroke-width="1.6"/>
        <line x1="270" y1="45" x2="270" y2="165" stroke="#adb5bd" stroke-dasharray="4,3"/>
        <text x="270" y="180" font-size="11.5" font-weight="700" text-anchor="middle" fill="#495057">0</text>
        <!-- Shaded left tail up to z1=210 -->
        <path d="M 70 160 C 125 158, 165 130, 210 82 L 210 160 Z" fill="rgba(59,91,219,0.25)"/>
        <!-- Shaded right tail from z2=330 (= symmetric mirror!) -->
        <path d="M 330 82 C 375 130, 415 158, 470 160 L 330 160 Z" fill="rgba(12,166,120,0.25)"/>
        <!-- Full Bell curve -->
        <path d="M 70 160 C 145 156, 200 50, 270 50 C 340 50, 395 156, 470 160" fill="none" stroke="#3b5bdb" stroke-width="2.6"/>
        <!-- Markers z1 and z2 -->
        <line x1="210" y1="82" x2="210" y2="160" stroke="#364fc7" stroke-width="2"/>
        <text x="210" y="180" font-size="12" font-weight="800" text-anchor="middle" fill="#364fc7">z₁</text>
        <line x1="330" y1="82" x2="330" y2="160" stroke="#087f5b" stroke-width="2"/>
        <text x="330" y="180" font-size="12" font-weight="800" text-anchor="middle" fill="#087f5b">z₂ = −z₁</text>
        <!-- Labels -->
        <text x="160" y="142" font-size="11" font-weight="700" fill="#364fc7">P(Z ≤ z₁)</text>
        <text x="342" y="142" font-size="11" font-weight="700" fill="#087f5b">= P(Z ≥ z₂)</text>
        <text x="270" y="196" font-size="11.5" font-weight="800" text-anchor="middle" fill="#2b8a3e">따라서 P(Z ≤ z₁) + P(Z ≤ z₂) = P(Z ≥ z₂) + P(Z ≤ z₂) = 1!</text>
      </svg>
    `
  },

  '2023-06-common-15': {
    caption: '분모 k(k+1) 통분 시 정수 분자의 주기 (2k+1) 순환 구조 → 21의 약수로 k 확정',
    svg: `
      <svg viewBox="0 0 540 200" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;">
        <rect x="0" y="0" width="540" height="200" rx="12" fill="#fbfcff" stroke="#e2e8f0"/>
        <text x="16" y="24" font-size="12" font-weight="800" fill="#364fc7">분모 k(k+1)로 통분하면: aₙ ≤ 0일 때 분자 +k, aₙ &gt; 0일 때 분자 −(k+1)</text>
        <!-- Cycle boxes -->
        <rect x="24" y="54" width="66" height="44" rx="8" fill="#edf2ff" stroke="#3b5bdb" stroke-width="2"/>
        <text x="57" y="73" font-size="11" font-weight="800" text-anchor="middle" fill="#364fc7">a₁ = 0</text>
        <text x="57" y="90" font-size="10" text-anchor="middle" fill="#495057">(분자 0)</text>

        <text x="103" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="#2b8a3e">+k</text>
        <text x="103" y="84" font-size="14" text-anchor="middle" fill="#2b8a3e">→</text>

        <rect x="116" y="54" width="66" height="44" rx="8" fill="#e6fcf5" stroke="#0ca678"/>
        <text x="149" y="73" font-size="11" font-weight="800" text-anchor="middle" fill="#087f5b">a₂</text>
        <text x="149" y="90" font-size="10" text-anchor="middle" fill="#495057">(분자 +k)</text>

        <text x="197" y="72" font-size="9.5" font-weight="700" text-anchor="middle" fill="#e03131">−(k+1)</text>
        <text x="197" y="84" font-size="14" text-anchor="middle" fill="#e03131">→</text>

        <rect x="212" y="54" width="66" height="44" rx="8" fill="#fff5f5" stroke="#fa5252"/>
        <text x="245" y="73" font-size="11" font-weight="800" text-anchor="middle" fill="#c92a2a">a₃</text>
        <text x="245" y="90" font-size="10" text-anchor="middle" fill="#495057">(분자 −1)</text>

        <text x="292" y="72" font-size="10" font-weight="700" text-anchor="middle" fill="#2b8a3e">+k</text>
        <text x="292" y="84" font-size="14" text-anchor="middle" fill="#2b8a3e">→</text>

        <rect x="306" y="54" width="74" height="44" rx="8" fill="#f8f9fa" stroke="#adb5bd"/>
        <text x="343" y="73" font-size="11" font-weight="800" text-anchor="middle" fill="#495057">a₄, a₅ …</text>
        <text x="343" y="90" font-size="10" text-anchor="middle" fill="#495057">(k−1, −2 …)</text>

        <text x="394" y="82" font-size="14" text-anchor="middle" fill="#495057">→</text>

        <rect x="408" y="54" width="108" height="44" rx="8" fill="#edf2ff" stroke="#3b5bdb" stroke-width="2"/>
        <text x="462" y="73" font-size="11" font-weight="800" text-anchor="middle" fill="#364fc7">a<tspan baseline-shift="sub" font-size="8.5">2k+2</tspan> = 0!</text>
        <text x="462" y="90" font-size="10" text-anchor="middle" fill="#2b8a3e">주기 = 2k+1</text>

        <!-- Result banner -->
        <rect x="24" y="120" width="492" height="62" rx="10" fill="#ebfbee" stroke="#69db7c"/>
        <text x="270" y="144" font-size="12" font-weight="800" text-anchor="middle" fill="#2b8a3e">✅ a₂₂ = 0 이 되려면 (22 − 1) = 21 이 주기 (2k + 1)의 배수!</text>
        <text x="270" y="168" font-size="11.5" font-weight="700" text-anchor="middle" fill="#343a40">2k + 1 ∈ {3, 7, 21}  ⇒  가능한 자연수 k = 1, 3, 10  (합 = 14)</text>
      </svg>
    `
  }
};
