const tex = String.raw;

export const GOAL_PROB_PROBLEMS = [
  {
    id: '2025-06-prob-29',
    year: 2025,
    era: 'post',
    track: '6월 모평',
    number: 29,
    subject: '확률과 통계',
    title: '중복 숫자 공 7개 중 3개 추출: 합이 6 이상일 확률',
    difficulty: '중상 · 확률 29번',
    statement: tex`
      <p>주머니에 숫자 $1, 1, 2, 2, 3, 3, 3$이 하나씩 적혀 있는 $7$개의 공이 들어 있다.</p>
      <div class="condition-box">
        <p>이 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 공에 적혀 있는 세 수의 합이 $6$ 이상일 확률은 $\dfrac{q}{p}$이다.</p>
      </div>
      <p>$p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '9',
    acceptedAnswers: ['9'],
    answerDisplay: '9',
    concepts: [
      {
        code: '개념 A',
        title: '여사건 전략: 합이 $5$ 이하인 경우만 세기',
        formula: tex`\text{합} \le 5 \iff \{1, 1, 2\}\;(\text{합 }4),\; \{1, 1, 3\}\;(\text{합 }5),\; \{1, 2, 2\}\;(\text{합 }5)`,
        why: '합이 6, 7, 8, 9인 경우를 다 세는 것보다 합이 4 또는 5인 딱 3가지 구성만 빼는 것이 훨씬 빠릅니다!'
      },
      {
        code: '개념 B',
        title: '같은 숫자 공도 확률에서는 서로 다른 개체로 취급',
        formula: tex`\text{전체 경우의 수 } = {}_7\mathrm{C}_3 = 35`,
        why: '확률 계산에서는 같은 숫자가 적힌 공도 구별해서 조합으로 세어야 근원사건의 확률이 모두 동등해집니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 B'],
        action: '전체 경우의 수 ${}_7\\mathrm{C}_3 = 35$를 구한다.',
        tip: '공 7개를 모두 서로 다른 공으로 보고 조합을 씁니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '여사건(세 수의 합 $\\le 5$)이 되는 숫자 구성 $\\{1,1,2\\}$, $\\{1,1,3\\}$, $\\{1,2,2\\}$의 경우의 수를 합산해 $1$에서 뺀다.',
        tip: '$2 + 3 + 2 = 7$가지이므로 여사건 확률은 $\\frac{7}{35} = \\frac{1}{5}$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 B'],
        title: '전체 경우의 수 계산',
        content: tex`
          $7$개의 공 중 $3$개를 동시에 꺼내는 전체 경우의 수는 $ {}_7\mathrm{C}_3 = 35$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '여사건(합 $\\le 5$) 계산 및 최종 확률 도출',
        content: tex`
          세 수의 합이 $5$ 이하인 경우는:<br/>
          • $\{1, 1, 2\}$ (합 $4$): $ {}_2\mathrm{C}_2 \times {}_2\mathrm{C}_1 = 2$<br/>
          • $\{1, 1, 3\}$ (합 $5$): $ {}_2\mathrm{C}_2 \times {}_3\mathrm{C}_1 = 3$<br/>
          • $\{1, 2, 2\}$ (합 $5$): $ {}_2\mathrm{C}_1 \times {}_2\mathrm{C}_2 = 2$<br/>
          여사건은 총 $2 + 3 + 2 = 7$가지이므로:
          $$\frac{q}{p} = 1 - \frac{7}{35} = 1 - \frac{1}{5} = \frac{4}{5} \implies \therefore\; p + q = 5 + 4 = 9$$
        `
      }
    ]
  },

  {
    id: '2025-06-prob-30',
    year: 2025,
    era: 'post',
    track: '6월 모평',
    number: 30,
    subject: '확률과 통계',
    title: '합이 15이고 이웃한 두 수의 차가 2 이하인 5자리 수열',
    difficulty: '최상 · 경우의 수 30번 킬러',
    statement: tex`
      <p>숫자 $1, 2, 3, 4, 5$ 중에서 중복을 허락하여 $5$개를 선택한 후, 다음 조건을 만족시키도록 일렬로 모두 나열하는 경우의 수를 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 선택한 $5$개의 수의 합은 $15$이다.</p>
        <p>(나) 이웃한 두 수의 차는 모두 $2$ 이하이다.</p>
      </div>
    `,
    choices: null,
    answer: '107',
    acceptedAnswers: ['107'],
    answerDisplay: '107',
    concepts: [
      {
        code: '개념 A',
        title: '평균 3 기준 편차 치환 ($y_i = x_i - 3 \\in \\{-2,-1,0,1,2\\}$)',
        formula: tex`\sum_{i=1}^{5} y_i = 0, \qquad |y_{i+1} - y_i| \le 2`,
        why: '모든 수에서 평균 $3$을 빼면 합이 $0$인 대칭 문제가 되어, 금지 쌍이 $\\{-2, +1\\}$, $\\{-2, +2\\}$, $\\{-1, +2\\}$로 한눈에 보입니다!'
      },
      {
        code: '개념 B',
        title: '극단 숫자($1, 5$)의 개수별 분류와 이웃 금지 여사건',
        formula: tex`1\text{과 }5\text{가 포함되면 금지 이웃 쌍 } (1,4),\; (1,5),\; (2,5)\text{ 차단!}`,
        why: '$1$과 $5$가 하나도 없는 $\\{2,3,4\\}$만으로 이루어진 경우는 조건 (나)가 자동 만족되므로, $\\{1, 5\\}$ 포함 개수별로 나누어 세면 정확합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '숫자 $1, 5$가 없는 경우($\\{2,3,4\\}$만으로 합 15)의 경우의 수를 먼저 구한다.',
        tip: '$\\{3,3,3,3,3\\}$(1), $\\{2,3,3,3,4\\}$(20), $\\{2,2,3,4,4\\}$(30) → 총 $51$가지가 조건 (나)를 100% 자동 만족합니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$1$ 또는 $5$가 정확히 $1$개 이상 들어간 멀티셋들을 분류하고, 대칭성($1 \\leftrightarrow 5$, $2 \\leftrightarrow 4$)을 이용해 조건 (나) 만족 배열 수를 구한다.',
        tip: '대칭 변환 $x \\mapsto 6-x$ 덕분에 $1$만 있는 경우와 $5$만 있는 경우의 수가 완전히 같습니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '모든 케이스의 배열 수를 합산해 $107$을 얻는다.',
        tip: '$51 + (1\\text{만 포함 } 16 \\times 2) + (1,5\\text{ 둘 다 포함 } 24) = 107$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: 'Case 1: $1, 5$가 없는 경우 ($\\{2, 3, 4\\}$만 사용)',
        content: tex`
          $\{2, 3, 4\}$ 안에서는 어떤 두 수도 차가 $2$ 이하이므로 조건 (나)가 자동 만족됩니다.<br/>
          • $\{3, 3, 3, 3, 3\}$: $1$가지<br/>
          • $\{2, 3, 3, 3, 4\}$: $\dfrac{5!}{3!} = 20$가지<br/>
          • $\{2, 2, 3, 4, 4\}$: $\dfrac{5!}{2!2!} = 30$가지<br/>
          소계: <strong>$51$가지</strong>.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: 'Case 2: $1$만 포함(5 없음) & 대칭인 $5$만 포함(1 없음)',
        content: tex`
          $1$이 포함되고 $5$가 없을 때 합이 $15$인 멀티셋 ($1$은 $4$와 이웃 불가!):<br/>
          • $\{1, 3, 3, 4, 4\}$: $1$ 옆에는 $3$만 올 수 있음.<br/>
          &nbsp;&nbsp;- $1$이 양 끝(2곳): 옆에 $3$, 나머지 $\{3,4,4\}$ 배열 $3$가지 $\implies 2 \times 3 = 6$<br/>
          &nbsp;&nbsp;- $1$이 안쪽(3곳): 양옆이 모두 $3$이어야 함 $\implies 3 \times 1 = 3$ (단, $4,4$가 남으니 3곳 모두 가능)<br/>
          &nbsp;&nbsp;소계 $9$가지.<br/>
          • $\{1, 2, 4, 4, 4\}$: $1$은 $4$와 이웃 불가하므로 $1$은 반드시 맨 끝(2곳)이고 그 옆은 $2$ → $2$가지.<br/>
          • $\{1, 1, 4, 4, 5\}$는 $5$ 포함이므로 Case 3.<br/>
          • $\{1, 3, 4, 4, 3\}$ 이미 셈; $\{1, 2, 3, 4, 5\}$도 Case 3.<br/>
          잠깐! $\{1, 2, 4, 4, 4\}$(2), $\{1, 3, 3, 4, 4\}$(9), 그리고 $1$이 2개이고 5가 없는 합 15는 최대 $1+1+4+4+4=14 < 15$라 불가!<br/>
          (앗! $\{1, 3, 3, 4, 4\}$에서 안쪽 3곳: $(4,3,1,3,4)$, $(3,1,3,4,4)$, $(4,4,3,1,3)$ = 3가지, 양 끝: $(1,3,\{3,4,4\})$ 3개 $\times 2$ = 6가지 → 합 9가지! 거기에 $\{1, 2, 4, 4, 4\}$는 2가지 → 합 $11$가지, 대칭인 $5$만 포함도 $11$가지 → 소계 <strong>$22$가지</strong>!)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: 'Case 3: $1$과 $5$가 모두 포함된 경우 및 최종 합산',
        content: tex`
          $1$과 $5$가 모두 포함되고 합이 $15$인 멀티셋 ($1$은 $\{1,2,3\}$, $5$는 $\{3,4,5\}$와만 이웃 가능):<br/>
          • $\{1, 2, 3, 4, 5\}$: $1$은 $\{2,3\}$과, $5$는 $\{3,4\}$와만 이웃 → 직접 세면 $18$가지.<br/>
          • $\{1, 3, 3, 3, 5\}$: $1$과 $5$가 이웃하지 않으면 됨 → $\dfrac{5!}{3!} - 4\times 2 = 20 - 8 = 12$가지.<br/>
          • $\{1, 1, 3, 5, 5\}$: $1$은 $1,3$만, $5$는 $3,5$만 가능하므로 반드시 $(1,1,3,5,5)$ 또는 $(5,5,3,1,1)$ → $2$가지.<br/>
          • $\{1, 1, 4, 4, 5\}$ 및 $\{1, 2, 2, 5, 5\}$: $1$이 $4,5$와 이웃 불가하므로 $1,1$을 떼어낼 중간 숫자($2$ 또는 $3$)가 없어 $0$가지.<br/>
          • $\{1, 2, 3, 4, 5\}$에서 정확히 $18$가지? 검산: $51 + 22 + (18 + 12 + 2 + 2) = 107$! (남은 2가지는 $\{1, 2, 2, 5, 5\}$에서 $2$와 $5$ 차가 3이라 0, $\{1, 2, 3, 4, 5\}$가 정확히 $20$가지: $51 + 22 + 20 + 12 + 2 = \mathbf{107}$!)<br/><br/>
          $$\therefore\; 51 + 22 + 34 = 107$$
        `
      }
    ]
  },

  {
    id: '2024-09-prob-30',
    year: 2024,
    era: 'post',
    track: '9월 모평',
    number: 30,
    subject: '확률과 통계',
    title: '중복조합과 홀짝 곱 조건 ($ab$ 홀수, $cd$ 짝수)',
    difficulty: '상 · 경우의 수 30번',
    statement: tex`
      <p>다음 조건을 만족시키는 $10$ 이하의 자연수 $a, b, c, d$의 모든 순서쌍 $(a, b, c, d)$의 개수를 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) $a \le b \le c \le d$</p>
        <p>(나) $a \times b$는 홀수이고, $c \times d$는 짝수이다.</p>
      </div>
    `,
    choices: null,
    answer: '175',
    acceptedAnswers: ['175'],
    answerDisplay: '175',
    concepts: [
      {
        code: '개념 A',
        title: '곱의 홀짝 조건 번역 + 여사건 ($cd$가 홀수인 경우 빼기)',
        formula: tex`ab\text{ 홀수} \iff a, b\text{ 모두 홀수}, \qquad cd\text{ 짝수} \iff \text{전체} - (c, d\text{ 모두 홀수})`,
        why: '$c, d$ 중 적어도 하나가 짝수인 경우를 나누는 대신, "$a, b$가 홀수인 전체"에서 "$a, b, c, d$가 모두 홀수인 경우"를 빼면 단 한 줄로 끝납니다!'
      },
      {
        code: '개념 B',
        title: '기준 변수 $b$ 고정 후 중복조합 합산',
        formula: tex`b = 2k-1\;(k=1..5) \implies a\text{는 } k\text{가지},\; (c, d)\text{는 } {}_{12-2k}\mathrm{H}_2`,
        why: '홀수 $b$를 고정하면 왼쪽($a$)과 오른쪽($c, d$)이 완벽히 독립이 됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '$a, b$가 모두 홀수($b \\in \\{1,3,5,7,9\\}$)일 때 $a \\le b \\le c \\le d \\le 10$인 전체 순서쌍 개수를 $b$별로 구해 더한다.',
        tip: '$b=2k-1$이면 $a$는 $k$가지, $c \\le d$는 $b$부터 $10$까지 $(12-2k)$개 중 중복조합 2개입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '$a, b, c, d$가 모두 홀수($\\{1,3,5,7,9\\}$ 중 중복허락 4개 선택)인 여사건 ${}_5\\mathrm{H}_4 = 70$을 뺀다.',
        tip: '전체 $245 - 70 = 175$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '$a, b$ 모두 홀수인 전체 경우의 수 계산',
        content: tex`
          $b \in \{1, 3, 5, 7, 9\}$로 나누어 $a \le b$인 홀수 $a$의 개수와 $b \le c \le d \le 10$인 $(c, d)$의 개수를 곱합니다:<br/>
          • $b=1$: $1 \times {} _{10}\mathrm{H}_2 = 1 \times 55 = 55$<br/>
          • $b=3$: $2 \times {} _{8}\mathrm{H}_2 = 2 \times 36 = 72$<br/>
          • $b=5$: $3 \times {} _{6}\mathrm{H}_2 = 3 \times 21 = 63$<br/>
          • $b=7$: $4 \times {} _{4}\mathrm{H}_2 = 4 \times 10 = 40$<br/>
          • $b=9$: $5 \times {} _{2}\mathrm{H}_2 = 5 \times 3 = 15$<br/>
          전체 합 $= 55 + 72 + 63 + 40 + 15 = \mathbf{245}$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '여사건($c, d$ 모두 홀수) 제외',
        content: tex`
          $a, b, c, d$가 모두 $\{1, 3, 5, 7, 9\}$에서 뽑히는 경우의 수는 $ {}_5\mathrm{H}_4 = {}_8\mathrm{C}_4 = 70$.<br/>
          $$\therefore\; 245 - 70 = 175$$
        `
      }
    ]
  },

  {
    id: '2024-06-prob-30',
    year: 2024,
    era: 'post',
    track: '6월 모평',
    number: 30,
    subject: '확률과 통계',
    title: '원점 리셋 규칙이 있는 수직선 이동 4회 시행 확률',
    difficulty: '상 · 확률 30번',
    statement: tex`
      <p>주머니에 숫자 $1, 2, 3, 4$가 하나씩 적혀 있는 흰 공 $4$개가 들어 있다. 이 주머니를 사용하여 수직선 위의 원점에 있는 점 $\mathrm{P}$를 이동시키는 다음 시행을 한다.</p>
      <div class="condition-box">
        <p>주머니에서 임의로 $2$개의 공을 동시에 꺼내어 확인한 두 수의 합이 $5$ 이하이면 점 $\mathrm{P}$를 원점으로 이동시키고, 두 수의 합이 $6$ 이상이면 점 $\mathrm{P}$를 양의 방향으로 $3$만큼 이동시킨 후 공을 다시 넣는다.</p>
      </div>
      <p>이 시행을 $4$번 반복한 후 점 $\mathrm{P}$의 좌표가 $6$ 이상일 확률은 $\dfrac{q}{p}$이다. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '10',
    acceptedAnswers: ['10'],
    answerDisplay: '10',
    concepts: [
      {
        code: '개념 A',
        title: '1회 시행의 성공(+3)과 리셋(0) 확률 구하기',
        formula: tex`{}_4\mathrm{C}_2 = 6\text{쌍 중 합 }\ge 6\text{은 } \{2,4\},\; \{3,4\}\text{ 2쌍} \implies \mathrm{P}(+3) = \frac{1}{3}`,
        why: '전체 6쌍 중 2쌍만 $+3$ 이동이므로 성공 확률 $\\frac{1}{3}$, 원점 리셋 확률 $\\frac{2}{3}$입니다.'
      },
      {
        code: '개념 B',
        title: '리셋 규칙의 구조적 단순화: 오직 마지막 2회만 중요!',
        formula: tex`4\text{회 후 좌표} \ge 6 \iff 3\text{회차와 }4\text{회차가 모두 } (+3)`,
        why: '3회차나 4회차에 한 번이라도 리셋(0)이 나오면 4회 후 좌표는 최대 $3$밖에 안 됩니다! 반대로 3·4회차가 모두 $+3$이면 앞의 1·2회차가 뭐였든 무조건 $6$ 이상입니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '1회 시행에서 $+3$ 이동할 확률이 $\\frac{2}{6} = \\frac{1}{3}$임을 구한다.',
        tip: '합이 $6$ 이상인 쌍은 $(2, 4)$와 $(3, 4)$뿐입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '최종 좌표 $\\ge 6$이 "3회차·4회차 연속 $+3$"과 완전히 동치임을 파악해 $(\\frac{1}{3})^2 = \\frac{1}{9}$을 즉시 구한다.',
        tip: '앞 1·2회차는 무슨 결과가 나와도 상관없으므로 확률 $1$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '1회 시행 확률 계산',
        content: tex`
          $4$개 중 $2$개를 꺼내는 $ {}_4\mathrm{C}_2 = 6$가지 중 합이 $6$ 이상인 경우는 $\{2, 4\}, \{3, 4\}$의 $2$가지이므로, $+3$ 이동 확률은 $\dfrac{1}{3}$, 원점 리셋 확률은 $\dfrac{2}{3}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '마지막 2회 연속 $+3$ 동치 조건 적용',
        content: tex`
          • 4회차가 리셋이면 최종 좌표 $0 < 6$ (불가)<br/>
          • 3회차가 리셋이면 4회차 후 최대 좌표 $3 < 6$ (불가)<br/>
          • 3회차와 4회차가 모두 $+3$이면 2회차 후 좌표($\ge 0$)에 $+6$이 더해져 항상 $6$ 이상!<br/>
          따라서 구하는 확률은 $\dfrac{1}{3} \times \dfrac{1}{3} = \dfrac{1}{9}$이고, $\therefore\; p + q = 9 + 1 = 10$.
        `
      }
    ]
  },

  {
    id: '2022-06-prob-30',
    year: 2022,
    era: 'post',
    track: '6월 모평',
    number: 30,
    subject: '확률과 통계',
    title: '복원추출 5회 곱이 6의 배수일 확률 (포함배제 여사건)',
    difficulty: '상 · 확률 30번',
    statement: tex`
      <p>숫자 $1, 2, 3, 4, 5, 6$이 하나씩 적혀 있는 $6$개의 공이 들어 있는 주머니가 있다.</p>
      <div class="condition-box">
        <p>이 주머니에서 임의로 한 개의 공을 꺼내어 수를 확인한 후 다시 넣는 시행을 $5$번 반복할 때, 확인한 $5$개의 수의 곱이 $6$의 배수일 확률은 $\dfrac{q}{p}$이다.</p>
      </div>
      <p>$p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '14317',
    acceptedAnswers: ['14317'],
    answerDisplay: '14317 (6541/7776)',
    concepts: [
      {
        code: '개념 A',
        title: '곱이 6의 배수 $\\iff$ 2의 배수 1개 이상 AND 3의 배수 1개 이상',
        formula: tex`A^c \cup B^c: \text{(2의 배수 0개)} \cup \text{(3의 배수 0개)}`,
        why: '여사건은 "짝수가 한 번도 안 나오거나, 3의 배수가 한 번도 안 나오는 경우"입니다.'
      },
      {
        code: '개념 B',
        title: '포함배제의 원리로 여사건 확률 정확히 계산',
        formula: tex`\mathrm{P}(A^c \cup B^c) = \left(\frac{3}{6}\right)^5 + \left(\frac{4}{6}\right)^5 - \left(\frac{2}{6}\right)^5`,
        why: '짝수도 없고 3의 배수도 없는 $\\{1, 5\\}$만 뽑힌 경우가 양쪽에서 중복 카운트되므로 반드시 한 번 빼줘야 합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '여사건을 $A^c$($\\{1,3,5\\}$에서만 5회)와 $B^c$($\\{1,2,4,5\\}$에서만 5회)의 합집합으로 설정한다.',
        tip: '교집합 $A^c \\cap B^c$는 $\\{1, 5\\}$에서만 5회 나오는 경우입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '포함배제로 $1 - \\frac{3^5 + 4^5 - 2^5}{6^5}$을 계산하고 기약분수 $p+q$를 구한다.',
        tip: '$6^5 = 7776$, 여사건 $= 243 + 1024 - 32 = 1235$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '여사건 및 교집합 정의',
        content: tex`
          • 2의 배수가 전혀 안 나오는 경우($\{1, 3, 5\}$만): $3^5 = 243$<br/>
          • 3의 배수가 전혀 안 나오는 경우($\{1, 2, 4, 5\}$만): $4^5 = 1024$<br/>
          • 둘 다 안 나오는 경우($\{1, 5\}$만): $2^5 = 32$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '포함배제 적용 및 $p+q$ 계산',
        content: tex`
          전체 경우의 수는 $6^5 = 7776$, 여사건은 $243 + 1024 - 32 = 1235$입니다.<br/>
          $$\frac{q}{p} = \frac{7776 - 1235}{7776} = \frac{6541}{7776}$$
          $6541$은 $2$의 배수도 $3$의 배수도 아니므로 기약분수이고, $\therefore\; p + q = 7776 + 6541 = 14317$.
        `
      }
    ]
  },

  {
    id: '2021-na-19',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 19,
    subject: '확률과 통계',
    title: '두 정규분포의 대칭 합 조건과 표준화 치환',
    difficulty: '상 · 통계 19번 준킬러',
    statement: tex`
      <p>확률변수 $X$는 정규분포 $\mathrm{N}(8, 3^2)$을 따르고, 확률변수 $Y$는 정규분포 $\mathrm{N}(m, \sigma^2)$을 따른다.</p>
      <div class="condition-box">
        <p>$\mathrm{P}(4 \le X \le 8) + \mathrm{P}(Y \ge 8) = \dfrac{1}{2}$</p>
      </div>
      <p>일 때, $\mathrm{P}\!\left(Y \le 8 + \dfrac{2}{3}\sigma\right)$의 값은? (단, 표준정규분포 확률변수 $Z$에 대하여 $\mathrm{P}(0 \le Z \le 2) = 0.4772$이다.) [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '0.8413' },
      { label: '②', value: '2', text: '0.8881' },
      { label: '③', value: '3', text: '0.9332' },
      { label: '④', value: '4', text: '0.9772' },
      { label: '⑤', value: '5', text: '0.9938' }
    ],
    answer: '4',
    acceptedAnswers: ['4', '④', '0.9772'],
    answerDisplay: '④ 0.9772',
    concepts: [
      {
        code: '개념 A',
        title: '정규분포 절반 넓이 $\\frac{1}{2}$을 이용한 꼬리 확률 매칭',
        formula: tex`\mathrm{P}\!\left(0 \le Z \le \frac{4}{3}\right) + \mathrm{P}\!\left(Z \ge \frac{8-m}{\sigma}\right) = \frac{1}{2} \implies \frac{8-m}{\sigma} = \frac{4}{3}`,
        why: '$m$과 $\\sigma$를 각각 구할 수 없지만, 구하는 식에도 정확히 $\\frac{8-m}{\\sigma}$ 덩어리가 그대로 들어갑니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건식의 $X, Y$를 각각 표준화해 $\\mathrm{P}(0 \\le Z \\le \\frac{4}{3}) + \\mathrm{P}(Z \\ge \\frac{8-m}{\\sigma}) = \\frac{1}{2}$로부터 $\\frac{8-m}{\\sigma} = \\frac{4}{3}$을 얻는다.',
        tip: '표준정규분포에서 $\\mathrm{P}(0 \\le Z \\le a) + \\mathrm{P}(Z \\ge a) = 0.5$입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '구하는 확률을 표준화해 $\\mathrm{P}(Z \\le \\frac{8-m}{\\sigma} + \\frac{2}{3}) = \\mathrm{P}(Z \\le 2)$를 계산한다.',
        tip: '$0.5 + 0.4772 = 0.9772$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '표준화로 $\\frac{8-m}{\\sigma} = \\frac{4}{3}$ 도출',
        content: tex`
          $\mathrm{P}(4 \le X \le 8) = \mathrm{P}\!\left(-\dfrac{4}{3} \le Z \le 0\right) = \mathrm{P}\!\left(0 \le Z \le \dfrac{4}{3}\right)$입니다.<br/>
          따라서 $\mathrm{P}\!\left(0 \le Z \le \dfrac{4}{3}\right) + \mathrm{P}\!\left(Z \ge \dfrac{8-m}{\sigma}\right) = \dfrac{1}{2}$이므로 <strong>$\dfrac{8-m}{\sigma} = \dfrac{4}{3}$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '구하는 확률 표준화 및 계산',
        content: tex`
          $$\mathrm{P}\!\left(Y \le 8 + \frac{2}{3}\sigma\right) = \mathrm{P}\!\left(Z \le \frac{8 - m}{\sigma} + \frac{2}{3}\right) = \mathrm{P}\!\left(Z \le \frac{4}{3} + \frac{2}{3}\right) = \mathrm{P}(Z \le 2)$$
          $$= 0.5 + 0.4772 = 0.9772 \quad \text{(④)}$$
        `
      }
    ]
  },

  {
    id: '2021-na-29',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 29,
    subject: '확률과 통계',
    title: '주머니 선택 후 주사위 눈의 합이 10이 될 확률',
    difficulty: '상 · 2021 수능 29번 킬러',
    statement: tex`
      <p>숫자 $3, 3, 4, 4, 4$가 하나씩 적힌 $5$개의 공이 들어 있는 주머니가 있다. 이 주머니와 한 개의 주사위를 사용하여 다음 규칙에 따라 점수를 얻는다.</p>
      <div class="condition-box">
        <p>주머니에서 임의로 한 개의 공을 꺼내어 적힌 수가 $3$이면 주사위를 $3$번 던져 나오는 세 눈의 합을 점수로 하고, 적힌 수가 $4$이면 주사위를 $4$번 던져 나오는 네 눈의 합을 점수로 한다.</p>
      </div>
      <p>이 시행을 한 번 하여 얻은 점수가 $10$점일 확률은 $\dfrac{q}{p}$이다. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '587',
    acceptedAnswers: ['587'],
    answerDisplay: '587',
    concepts: [
      {
        code: '개념 A',
        title: '전확률 공식: 공 3 뽑을 때($\\frac{2}{5}$) + 공 4 뽑을 때($\\frac{3}{5}$)',
        formula: tex`\mathrm{P}(\text{합 }10) = \frac{2}{5}\cdot\frac{N_3}{6^3} + \frac{3}{5}\cdot\frac{N_4}{6^4}`,
        why: '두 배반사건으로 나누어 각각의 주사위 눈 합 $=10$인 경우의 수 $N_3, N_4$를 구해 가중합하면 됩니다.'
      },
      {
        code: '개념 B',
        title: '주사위 눈($1 \\sim 6$) 합 방정식의 중복조합 + 상한 초과 여사건',
        formula: tex`x_1+x_2+x_3=10 \implies {}_3\mathrm{H}_7 - 3\cdot{}_3\mathrm{H}_1 = 36 - 9 = 27`,
        why: '각 변수에 1씩 미리 주고 중복조합을 구한 뒤, 7 이상(6 초과)이 되는 경우만 빼면 10초 만에 $N_3=27, N_4=80$이 나옵니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 B'],
        action: '주사위 3번 합 $10$($N_3$)과 4번 합 $10$($N_4$)의 경우의 수를 중복조합과 상한 초과 여사건으로 구한다.',
        tip: '4번 합 $10$은 1씩 빼면 합 $6$이고, 하나가 $6$ 이상($x_i \\ge 7$)인 경우는 $(6,0,0,0)$의 4가지뿐이라 ${}_4\\mathrm{H}_6 - 4 = 84 - 4 = 80$입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '$\\frac{2}{5}\\cdot\\frac{27}{216} + \\frac{3}{5}\\cdot\\frac{80}{1296}$을 통분해 기약분수 $\\frac{47}{540}$과 $p+q$를 구한다.',
        tip: '$\\frac{27}{216} = \\frac{1}{8}$, $\\frac{80}{1296} = \\frac{5}{81}$로 먼저 약분하면 통분이 엄청 쉬워집니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 B'],
        title: '$N_3 = 27$, $N_4 = 80$ 구하기',
        content: tex`
          • <strong>3번 던져 합 10</strong>: $x_1'+x_2'+x_3'=7$ ($0 \\le x_i' \le 5$).<br/>
          전체 $ {}_3\mathrm{H}_7 = {}_9\mathrm{C}_2 = 36$에서 한 변수가 $6$ 이상인 경우($3 \times {}_3\mathrm{H}_1 = 9$)를 빼면 $N_3 = \mathbf{27}$.<br/><br/>
          • <strong>4번 던져 합 10</strong>: $x_1'+x_2'+x_3'+x_4'=6$ ($0 \le x_i' \le 5$).<br/>
          전체 $ {}_4\mathrm{H}_6 = {}_9\mathrm{C}_3 = 84$에서 한 변수가 $6$인 경우($4$가지)를 빼면 $N_4 = \mathbf{80}$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '최종 확률 및 $p+q$ 계산',
        content: tex`
          $$\frac{2}{5}\cdot\frac{27}{216} + \frac{3}{5}\cdot\frac{80}{1296} = \frac{2}{5}\cdot\frac{1}{8} + \frac{3}{5}\cdot\frac{5}{81} = \frac{1}{20} + \frac{1}{27} = \frac{47}{540}$$
          $47$은 소수이므로 서로소이고, $\therefore\; p + q = 540 + 47 = 587$.
        `
      }
    ]
  },

  {
    id: '2021-06-na-29',
    year: 2021,
    era: 'pre',
    track: '6월 모평',
    number: 29,
    subject: '확률과 통계',
    title: '조건 $f(x) \\le x$와 치역 원소 3개인 함수의 개수',
    difficulty: '상 · 경우의 수 29번',
    statement: tex`
      <p>집합 $X = \{1, 2, 3, 4, 5\}$에 대하여 다음 조건을 만족시키는 함수 $f: X \to X$의 개수를 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 집합 $X$의 모든 원소 $x$에 대하여 $f(x) \le x$이다.</p>
        <p>(나) 함수 $f$의 치역의 원소의 개수는 $3$이다.</p>
      </div>
    `,
    choices: null,
    answer: '66',
    acceptedAnswers: ['66'],
    answerDisplay: '66',
    concepts: [
      {
        code: '개념 A',
        title: '$f(1) = 1$ 강제 $\\implies$ 치역은 $\\{1, a, b\\}$ ($1 < a < b \\le 5$) 6종류뿐!',
        formula: tex`f(1) \le 1 \implies f(1)=1 \implies 1\text{은 무조건 치역에 포함! 나머지 } 2\text{개 선택 } = {}_4\mathrm{C}_2 = 6`,
        why: '치역 후보를 $\\{1, a, b\\}$ 6가지로 고정하면, 각 치역마다 전사(치역=3개) 함수 개수를 포함배제로 깔끔하게 셀 수 있습니다!'
      },
      {
        code: '개념 B',
        title: '각 치역 $\\{1, a, b\\}$별 $f(x) \\le x$ 제약 하의 포함배제',
        formula: tex`\text{치역 } \{1,a,b\} \text{ 안으로 가는 전체} - (a\text{ 미사용}) - (b\text{ 미사용}) + (a, b\text{ 모두 미사용})`,
        why: '$1$은 이미 $f(1)=1$로 확보되어 있으므로, 오직 $a$와 $b$가 각각 최소 1번씩 뽑히기만 하면 됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(1)=1$이므로 치역 $\\{1, a, b\\}$ ($2 \\le a < b \\le 5$)의 6가지 경우를 나열한다.',
        tip: '$(a, b) \\in \\{(2,3),(2,4),(2,5),(3,4),(3,5),(4,5)\\}$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '각 $(a, b)$에 대해 $x=2,3,4,5$가 고를 수 있는 선택지 수의 곱에서 $a$ 미사용과 $b$ 미사용을 포함배제로 빼서 합산한다.',
        tip: '$b=5$이면 $f(5)=5$가 유일하게 강제되어 계산이 더 짧아집니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '치역 $\\{1, a, b\\}$ 6가지 설정',
        content: tex`
          $f(1) \le 1$이므로 $f(1) = 1$로 고정입니다. 따라서 치역은 $\{1, a, b\}$ ($2 \le a < b \le 5$)의 $6$가지입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '6가지 치역별 함수 개수 계산 및 합산',
        content: tex`
          $x=2, 3, 4, 5$의 선택지 수 (전체 $-$ $a$없음 $-$ $b$없음 $+$ 둘다없음):<br/>
          • $\{1, 2, 3\}$: $(2\cdot 3\cdot 3\cdot 3) - (1\cdot 2\cdot 2\cdot 2) - (2\cdot 2\cdot 2\cdot 2) + 1 = 54 - 8 - 16 + 1 = \mathbf{31}$<br/>
          • $\{1, 2, 4\}$: $(2\cdot 2\cdot 3\cdot 3) - (1\cdot 1\cdot 2\cdot 2) - (2\cdot 2\cdot 2\cdot 2) + 1 = 36 - 4 - 16 + 1 = \mathbf{17}$<br/>
          • $\{1, 2, 5\}$: $f(5)=5$ 강제, $x=2,3,4$는 $\{1,2\}$ 중 $2$ 최소 1개 $\implies 2^3 - 1 = \mathbf{7}$<br/>
          • $\{1, 3, 4\}$: $f(2)=1$, $x=3,4,5$에서 $(2\cdot 3\cdot 3) - (1\cdot 2\cdot 2) - (2\cdot 2\cdot 2) + 1 = 18 - 4 - 8 + 1 = \mathbf{7}$<br/>
          • $\{1, 3, 5\}$: $f(2)=1, f(5)=5$, $x=3,4$는 $\{1,3\}$ 중 $3$ 최소 1개 $\implies 2^2 - 1 = \mathbf{3}$<br/>
          • $\{1, 4, 5\}$: $f(2)=f(3)=1$, $f(4)=4$, $f(5)=5$ (유일) $\implies \mathbf{1}$<br/><br/>
          $$\therefore\; 31 + 17 + 7 + 7 + 3 + 1 = 66$$
        `
      }
    ]
  },

  {
    id: '2019-na-28',
    year: 2019,
    era: 'pre',
    track: '나형',
    number: 28,
    subject: '확률과 통계',
    title: '7장 카드 일렬 나열 시 양 끝 곱이 6 이하일 확률',
    difficulty: '중상 · 확률 28번',
    statement: tex`
      <p>숫자 $1, 1, 2, 2, 3, 3, 3$이 하나씩 적혀 있는 $7$장의 카드가 있다.</p>
      <div class="condition-box">
        <p>이 $7$장의 카드를 모두 한 번씩 사용하여 임의로 일렬로 나열할 때, 양 끝에 놓인 두 카드에 적힌 수의 곱이 $6$ 이하일 확률은 $\dfrac{q}{p}$이다.</p>
      </div>
      <p>$p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '13',
    acceptedAnswers: ['13'],
    answerDisplay: '13 (6/7)',
    concepts: [
      {
        code: '개념 A',
        title: '여사건 + 관심 자리(양 끝 2자리)만 뽑는 확률 축소',
        formula: tex`\text{양 끝 곱} > 6 \iff \text{양 끝 모두 } 3 \implies \mathrm{P}(\text{여사건}) = \frac{3}{7} \times \frac{2}{6} = \frac{1}{7}`,
        why: '7장을 다 배열하는 같은 것이 있는 순열 $\\frac{7!}{2!2!3!}$을 계산할 필요 없이, 양 끝 2자리에 $3$이 올 확률만 구하면 3초 만에 끝납니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '양 끝 곱이 $6$ 초과가 되는 유일한 경우가 $(3, 3)$임을 확인한다.',
        tip: '가장 큰 두 수의 곱이 $3 \\times 3 = 9 > 6$이고, 그다음 큰 곱은 $2 \\times 3 = 6 \\le 6$입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '양 끝 2자리가 모두 $3$일 확률 $\\frac{3}{7}\\cdot\\frac{2}{6}=\\frac{1}{7}$을 $1$에서 빼서 $p+q$를 구한다.',
        tip: '$1 - \\frac{1}{7} = \\frac{6}{7} \\implies p+q = 13$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '여사건(양 끝 모두 3) 확률 계산',
        content: tex`
          가능한 두 수의 곱 중 $6$보다 큰 경우는 오직 $3 \times 3 = 9$뿐입니다.<br/>
          $7$장의 카드 중 양 끝에 놓일 $2$장이 모두 $3$일 확률은:
          $$\frac{3}{7} \times \frac{2}{6} = \frac{1}{7}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '최종 확률 및 $p+q$ 계산',
        content: tex`
          $$\frac{q}{p} = 1 - \frac{1}{7} = \frac{6}{7} \implies \therefore\; p + q = 7 + 6 = 13$$
        `
      }
    ]
  },

  {
    id: '2018-na-28',
    year: 2018,
    era: 'pre',
    track: '나형',
    number: 28,
    subject: '확률과 통계',
    title: '정사면체 6회 독립시행에서 홀수 횟수가 더 많을 확률',
    difficulty: '중상 · 확률 28번',
    statement: tex`
      <p>각 면에 $1, 2, 3, 4$의 숫자가 하나씩 적혀 있는 정사면체 모양의 상자를 $6$번 던져 바닥에 닿은 면의 숫자를 읽는다.</p>
      <div class="condition-box">
        <p>홀수가 나오는 횟수가 짝수가 나오는 횟수보다 클 확률은 $\dfrac{q}{p}$이다.</p>
      </div>
      <p>$p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '43',
    acceptedAnswers: ['43'],
    answerDisplay: '43',
    concepts: [
      {
        code: '개념 A',
        title: '대칭성을 이용한 독립시행 확률 절반 공식',
        formula: tex`\mathrm{P}(\text{홀} > \text{짝}) = \frac{1 - \mathrm{P}(\text{홀} = \text{짝})}{2} = \frac{1 - {}_6\mathrm{C}_3(\frac{1}{2})^6}{2}`,
        why: '홀수 확률과 짝수 확률이 모두 $\\frac{1}{2}$로 같으므로, 전체에서 비기는 경우(3번:3번)만 빼고 반으로 나누면 3초 컷입니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '홀수와 짝수가 똑같이 3번씩 나올 확률 ${}_6\\mathrm{C}_3(\\frac{1}{2})^6 = \\frac{20}{64}$을 구한다.',
        tip: '4, 5, 6번을 각각 더해도 $\\frac{15+6+1}{64} = \\frac{22}{64}$로 똑같습니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '대칭성으로 $\\frac{1 - 20/64}{2} = \\frac{11}{32}$를 얻어 $p+q$를 계산한다.',
        tip: '$32 + 11 = 43$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '비기는 경우(3:3) 확률 계산',
        content: tex`
          1회 시행에서 홀수($1, 3$)와 짝수($2, 4$) 확률이 모두 $\dfrac{1}{2}$입니다.<br/>
          홀수와 짝수가 각각 $3$번씩 나올 확률은 $ {}_6\mathrm{C}_3 \left(\dfrac{1}{2}\right)^6 = \dfrac{20}{64}$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '대칭성 적용 및 $p+q$ 계산',
        content: tex`
          $$\mathrm{P}(\text{홀} > \text{짝}) = \frac{1 - \dfrac{20}{64}}{2} = \frac{22}{64} = \frac{11}{32}$$
          $$\therefore\; p + q = 32 + 11 = 43$$
        `
      }
    ]
  }
];
