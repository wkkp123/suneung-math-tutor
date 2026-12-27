const tex = String.raw;

export const EXTRA_PROBLEMS = [
  {
    id: '2025-09-common-22',
    year: 2025,
    era: 'post',
    track: '9월 모평',
    number: 22,
    subject: '대수',
    title: '인수분해형 분기 점화식과 $a_5 = 0$이 되는 양수 $k$',
    difficulty: '최상 · 평가원 킬러',
    statement: tex`
      <p>양수 $k$에 대하여 $a_1 = k$인 수열 $\{a_n\}$이 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $a_2 \times a_3 < 0$</p>
        <p>(나) 모든 자연수 $n$에 대하여 $\left(a_{n+1} - a_n + \dfrac{2}{3}k\right)(a_{n+1} + k a_n) = 0$이다.</p>
      </div>
      <p>$a_5 = 0$이 되도록 하는 서로 다른 모든 양수 $k$에 대하여 $k^2$의 값의 합을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '8',
    acceptedAnswers: ['8'],
    answerDisplay: '8',
    concepts: [
      {
        code: '개념 A',
        title: '곱이 0인 점화식 = 두 갈래 선택지 점화식',
        formula: tex`a_{n+1} = a_n - \frac{2}{3}k \quad \text{또는} \quad a_{n+1} = -k a_n`,
        why: '매 항마다 "$-\\frac{2}{3}k$ 빼기(연산 A)" 또는 "$-k$ 곱하기(연산 B)" 중 하나를 고르는 수형도 문제로 번역됩니다.'
      },
      {
        code: '개념 B',
        title: '부호 조건 $a_2 a_3 < 0$으로 초기 경로 대폭 가지치기',
        formula: tex`a_1 = k > 0 \implies a_2 \in \left\{\frac{1}{3}k,\; -k^2\right\}`,
        why: '$a_2$와 $a_3$의 부호가 달라야 하므로 $(a_2, a_3)$의 조합은 딱 3가지로 좁혀집니다!'
      },
      {
        code: '개념 C',
        title: '역추적 관점: $a_5 = 0$을 만드는 유일한 직전 연산',
        formula: tex`a_5 = 0 \text{이고 } a_4 \neq 0 \implies a_5 = a_4 - \frac{2}{3}k = 0 \implies a_4 = \frac{2}{3}k`,
        why: '0이 아닌 수에 $-k$를 곱해서는 절대 $0$이 될 수 없습니다! 따라서 처음 $0$에 도달하는 직전 항은 반드시 $+\\frac{2}{3}k$여야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '$a_1 = k > 0$에서 출발해 $a_2 a_3 < 0$을 만족하는 $(a_2, a_3)$의 3가지 경우를 모두 적는다.',
        tip: '$a_2 > 0$이면 $a_3 < 0$, $a_2 < 0$이면 $a_3 > 0$이어야 합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '$a_5 = 0$이 되려면 $a_4 = 0$ 또는 $a_4 = \\frac{2}{3}k$여야 함을 이용해 각 $a_3$에서 가능한 $k > 0$을 구한다.',
        tip: '0에 한 번 도달하면 그 뒤로 연산 B($\\times (-k)$)를 쓰면 계속 0을 유지할 수 있음을 놓치지 마세요!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '나온 모든 양수 $k$의 중복을 제거하고 $k^2$의 합을 계산한다.',
        tip: '서로 다른 양수 $k$는 $\\sqrt{\\frac{2}{3}}, \\sqrt{\\frac{4}{3}}, \\sqrt{2}, 2$의 4가지가 나옵니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '$a_2 a_3 < 0$을 만족하는 $(a_2, a_3)$ 분류',
        content: tex`
          연산 A: $a_{n+1} = a_n - \dfrac{2}{3}k$, 연산 B: $a_{n+1} = -k a_n$ ($k > 0$)이라 합시다.<br/>
          $a_1 = k > 0$이므로 $a_2$는 $\dfrac{1}{3}k > 0$ 또는 $-k^2 < 0$입니다.<br/>
          • <strong>[Case 1] $a_2 = \dfrac{1}{3}k > 0$</strong> $\implies$ $a_3 < 0$이어야 함:<br/>
          &nbsp;&nbsp;(1-1) 연산 A: $a_3 = \dfrac{1}{3}k - \dfrac{2}{3}k = -\dfrac{1}{3}k < 0$ (항상 가능)<br/>
          &nbsp;&nbsp;(1-2) 연산 B: $a_3 = -\dfrac{1}{3}k^2 < 0$ (항상 가능)<br/>
          • <strong>[Case 2] $a_2 = -k^2 < 0$</strong> $\implies$ $a_3 > 0$이어야 함:<br/>
          &nbsp;&nbsp;연산 A는 $-k^2 - \frac{2}{3}k < 0$이라 불가능! 따라서 연산 B만 가능:<br/>
          &nbsp;&nbsp;(2-1) $a_3 = k^3 > 0$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '$a_3 \\to a_4 \\to a_5 = 0$ 역추적으로 $k$ 구하기',
        content: tex`
          $a_5 = 0$이 되려면 <strong>$a_4 = 0$</strong> (그다음 연산 B) 또는 <strong>$a_4 = \dfrac{2}{3}k$</strong> (그다음 연산 A)여야 합니다.<br/>
          (단, $a_3 \neq 0$이므로 $a_4 = 0$이 되려면 $a_3 = \dfrac{2}{3}k$여야 합니다.)<br/><br/>
          • <strong>(1-1) $a_3 = -\dfrac{1}{3}k < 0$</strong>: $a_4 = \dfrac{2}{3}k > 0$만 가능하며, 연산 B로만 양수가 되므로:
          $$(-k)\!\left(-\frac{1}{3}k\right) = \frac{2}{3}k \implies \frac{1}{3}k^2 = \frac{2}{3}k \implies \mathbf{k = 2} \quad (k^2 = 4)$$
          • <strong>(1-2) $a_3 = -\dfrac{1}{3}k^2 < 0$</strong>: 역시 $a_4 = \dfrac{2}{3}k$를 연산 B로 얻어야 하므로:
          $$(-k)\!\left(-\frac{1}{3}k^2\right) = \frac{2}{3}k \implies \frac{1}{3}k^3 = \frac{2}{3}k \implies \mathbf{k^2 = 2}$$
          • <strong>(2-1) $a_3 = k^3 > 0$</strong>:<br/>
          &nbsp;&nbsp;- $a_4 = 0$이 되려면 $a_3 = \dfrac{2}{3}k \implies k^3 = \dfrac{2}{3}k \implies \mathbf{k^2 = \dfrac{2}{3}}$<br/>
          &nbsp;&nbsp;- $a_4 = \dfrac{2}{3}k$가 되려면 연산 A ($a_3 - \frac{2}{3}k = \frac{2}{3}k$)만 가능(연산 B는 음수):
          $$k^3 = \frac{4}{3}k \implies \mathbf{k^2 = \frac{4}{3}}$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '모든 양수 $k$에 대한 $k^2$의 합 계산',
        content: tex`
          구한 서로 다른 양수 $k$들의 제곱은 $4, 2, \dfrac{2}{3}, \dfrac{4}{3}$입니다.<br/>
          $$\therefore\; 4 + 2 + \frac{2}{3} + \frac{4}{3} = 6 + 2 = 8$$
        `
      }
    ]
  },

  {
    id: '2020-ga-20',
    year: 2020,
    era: 'pre',
    track: '가형',
    number: 20,
    subject: '확률과 통계',
    title: '동전 7회 시행과 "앞면 연속 존재" 조건부 여사건',
    difficulty: '상 · 개정 전 20번 킬러',
    statement: tex`
      <p>한 개의 동전을 $7$번 던질 때, 다음 조건을 만족시킬 확률은? [4점]</p>
      <div class="condition-box">
        <p>(가) 앞면이 $3$번 이상 나온다.</p>
        <p>(나) 앞면이 연속해서 나오는 경우가 있다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{11}{16}$' },
      { label: '②', value: '2', text: '$\\dfrac{23}{32}$' },
      { label: '③', value: '3', text: '$\\dfrac{3}{4}$' },
      { label: '④', value: '4', text: '$\\dfrac{25}{32}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{13}{16}$' }
    ],
    answer: '1',
    acceptedAnswers: ['1', '①', '11/16'],
    answerDisplay: '① 11/16',
    concepts: [
      {
        code: '개념 A',
        title: '교집합 사건의 여사건 전략: $n(A \\cap B) = n(A) - n(A \\cap B^c)$',
        formula: tex`(\text{앞면 } \ge 3 \text{ 이고 연속 있음}) = (\text{앞면 } \ge 3) - (\text{앞면 } \ge 3 \text{ 이고 연속 없음})`,
        why: '"연속해서 나오는 경우가 있다"를 직접 세면 2개 연속, 3개 연속, 두 덩어리 등 너무 복잡하지만, "연속이 아예 없다(이웃하지 않는다)"를 빼면 10초 만에 끝납니다!'
      },
      {
        code: '개념 B',
        title: '이웃하지 않게 배열하기 (사이사이에 끼워 넣기)',
        formula: tex`\text{뒷면(T) } (7-k)\text{개 사이와 양 끝 } (8-k)\text{자리 중 } k\text{자리 선택} = {}_{8-k}\mathrm{C}_k`,
        why: '앞면 $k$개가 서로 이웃하지 않으려면 뒷면들을 먼저 세워두고 그 빈틈에 앞면을 끼워 넣으면 됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '전체 경우의 수 $2^7 = 128$ 중 조건 (가) "앞면 $3$번 이상"의 경우의 수를 여사건(앞면 $0, 1, 2$번)으로 구한다.',
        tip: '$128 - ({}_7\\mathrm{C}_0 + {}_7\\mathrm{C}_1 + {}_7\\mathrm{C}_2) = 128 - 29 = 99$가지입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '앞면이 $3$번 이상이면서 앞면끼리 서로 이웃하지 않는 경우를 앞면 개수 $k=3, 4$로 나누어 구한다.',
        tip: '$7$번 던져서 이웃하지 않게 놓을 수 있는 앞면의 최대 개수는 $4$개(H T H T H T H)입니다! $k \\ge 5$는 불가능합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '1단계에서 2단계를 빼서 $128$로 나눈 뒤 기약분수로 정리한다.',
        tip: '$99 - (10 + 1) = 88$이므로 $\\frac{88}{128} = \\frac{11}{16}$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '조건 (가)를 만족하는 경우의 수 구하기',
        content: tex`
          동전을 $7$번 던지는 전체 경우의 수는 $2^7 = 128$입니다.<br/>
          앞면이 $0, 1, 2$번 나오는 경우의 수는:
          $$ {}_7\mathrm{C}_0 + {}_7\mathrm{C}_1 + {}_7\mathrm{C}_2 = 1 + 7 + 21 = 29$$
          따라서 조건 (가)(앞면 $3$번 이상)를 만족하는 경우의 수는 $128 - 29 = \mathbf{99}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '앞면 3번 이상이면서 연속이 없는 경우(제외할 경우) 세기',
        content: tex`
          • <strong>앞면 $3$번, 뒷면 $4$번</strong>: 뒷면 $4$개 사이와 양 끝의 $5$자리 중 $3$자리에 앞면 배치 $\implies {}_5\mathrm{C}_3 = \mathbf{10}$가지.<br/>
          • <strong>앞면 $4$번, 뒷면 $3$번</strong>: 뒷면 $3$개 사이와 양 끝의 $4$자리 중 $4$자리에 앞면 배치 $\implies {}_4\mathrm{C}_4 = \mathbf{1}$가지 (H T H T H T H).<br/>
          • <strong>앞면 $5$번 이상</strong>: 비둘기집 원리에 의해 이웃하지 않게 배치하는 것은 불가능 ($0$가지).<br/>
          따라서 제외할 경우의 수는 $10 + 1 = \mathbf{11}$가지입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '최종 확률 계산',
        content: tex`
          조건 (가), (나)를 모두 만족하는 경우의 수는 $99 - 11 = 88$가지이므로,
          $$\text{확률} = \frac{88}{128} = \frac{11}{16} \quad \text{(①)}$$
        `
      }
    ]
  },

  {
    id: '2019-ga-29',
    year: 2019,
    era: 'pre',
    track: '가형',
    number: 29,
    subject: '기하',
    title: '평면벡터 합 $\\vec{AX}=\\frac{1}{4}(\\vec{AP}+\\vec{AR})+\\frac{1}{2}\\vec{AQ}$ 영역 넓이',
    difficulty: '최상 · 개정 전 기하 29번 킬러',
    statement: tex`
      <p>좌표평면에서 넓이가 $9$인 삼각형 $\mathrm{ABC}$의 세 변 $\mathrm{AB, BC, CA}$ 위를 움직이는 점을 각각 $\mathrm{P, Q, R}$라 할 때,</p>
      <div class="condition-box">
        $$\overrightarrow{\mathrm{AX}} = \frac{1}{4}\left(\overrightarrow{\mathrm{AP}} + \overrightarrow{\mathrm{AR}}\right) + \frac{1}{2}\overrightarrow{\mathrm{AQ}}$$
      </div>
      <p>를 만족시키는 점 $\mathrm{X}$가 나타내는 영역의 넓이가 $\dfrac{q}{p}$이다. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '53',
    acceptedAnswers: ['53'],
    answerDisplay: '53',
    concepts: [
      {
        code: '개념 A',
        title: '아핀 변환의 넓이 비율 보존 (직각이등변삼각형 좌표화)',
        formula: tex`\mathrm{A}(0,0),\; \mathrm{B}(1,0),\; \mathrm{C}(0,1) \text{ 으로 두고 넓이 비율을 구한 뒤 } \times 9`,
        why: '벡터의 선형 결합으로 만들어진 영역과 원래 삼각형의 넓이 비율은 삼각형의 모양에 전혀 무관합니다! 따라서 가장 계산하기 쉬운 단위 직각삼각형으로 바꿔 풀면 난이도가 절반 이하로 떨어집니다.'
      },
      {
        code: '개념 B',
        title: '독립 변수 벡터의 합 = 평행사변형(정사각형)의 평행이동',
        formula: tex`\overrightarrow{\mathrm{AX}} = \underbrace{\left(\frac{p}{4},\; \frac{r}{4}\right)}_{\text{정사각형 }[0,\frac{1}{4}]^2} + \underbrace{\left(\frac{1-q}{2},\; \frac{q}{2}\right)}_{\text{선분 위를 이동}}`,
        why: '$p, r$은 서로 독립이므로 정사각형을 만들고, $q$가 $0\\to 1$로 변하면 그 정사각형이 대각선 방향으로 쓸고 지나가며 육각형 영역을 그립니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '넓이 비율이 불변임을 이용해 $\\mathrm{A}(0,0), \\mathrm{B}(1,0), \\mathrm{C}(0,1)$ (넓이 $\\frac{1}{2}$)으로 좌표화하고 $\\mathrm{P, R, Q}$를 매개변수 $p, r, q \\in [0,1]$로 쓴다.',
        tip: '마지막에 구한 영역 넓이에 $\\frac{9}{1/2} = 18$을 곱하면 원래 삼각형 기준 넓이가 됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$\\overrightarrow{\\mathrm{AX}} = (\\frac{p}{4}, \\frac{r}{4}) + (\\frac{1-q}{2}, \\frac{q}{2})$로 분리해, 한 변이 $\\frac{1}{4}$인 정사각형이 $(1/2, 0)$에서 $(0, 1/2)$로 평행이동하며 만드는 육각형을 그린다.',
        tip: '큰 정사각형 $[0, 3/4]^2$에서 양쪽 구석 직각삼각형 2개를 빼면 암산으로도 넓이가 나옵니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '단위 좌표 넓이 $\\frac{5}{16}$에 스케일 배수 $18$을 곱해 $\\frac{45}{8}$을 얻고 $p+q$를 계산한다.',
        tip: '기약분수 확인: $\\gcd(45, 8) = 1$.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '단위 직각삼각형 좌표화',
        content: tex`
          삼각형의 모양에 관계없이 넓이 비율은 일정하므로 $\mathrm{A}(0,0), \mathrm{B}(1,0), \mathrm{C}(0,1)$ (넓이 $\dfrac{1}{2}$)이라 두면, $p, q, r \in [0, 1]$에 대하여:<br/>
          • $\overrightarrow{\mathrm{AP}} = (p, 0)$, $\overrightarrow{\mathrm{AR}} = (0, r)$<br/>
          • $\overrightarrow{\mathrm{AQ}} = (1-q, q)$ (변 $\mathrm{BC}$ 위의 점)<br/>
          따라서 점 $\mathrm{X}$의 좌표는:
          $$\mathrm{X} = \left(\frac{p}{4}, \frac{r}{4}\right) + \left(\frac{1-q}{2}, \frac{q}{2}\right)$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '정사각형의 평행이동 영역(육각형) 넓이 계산',
        content: tex`
          $q$를 고정하면 $\left(\dfrac{p}{4}, \dfrac{r}{4}\right)$는 한 변의 길이가 $\dfrac{1}{4}$인 정사각형입니다.<br/>
          • $q = 0$일 때 정사각형 위치: $\left[\dfrac{1}{2}, \dfrac{3}{4}\right] \times \left[0, \dfrac{1}{4}\right]$<br/>
          • $q = 1$일 때 정사각형 위치: $\left[0, \dfrac{1}{4}\right] \times \left[\dfrac{1}{2}, \dfrac{3}{4}\right]$<br/>
          이 정사각형이 선분을 따라 이동하며 쓸고 지나가는 영역은 전체 정사각형 $\left[0, \dfrac{3}{4}\right]^2$ (넓이 $\dfrac{9}{16}$)에서 왼쪽 아래 직각이등변삼각형(밑변·높이 $\dfrac{1}{2}$, 넓이 $\dfrac{1}{8}$)과 오른쪽 위 직각이등변삼각형(넓이 $\dfrac{1}{8}$)을 뺀 육각형입니다.<br/>
          $$\text{단위 좌표 영역 넓이} = \frac{9}{16} - \frac{1}{8} - \frac{1}{8} = \frac{5}{16}$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '원래 삼각형 넓이(9)로 환산 및 $p+q$ 도출',
        content: tex`
          단위 삼각형의 넓이가 $\dfrac{1}{2}$이고 문제의 $\triangle\mathrm{ABC}$ 넓이가 $9$이므로 스케일 배수는 $\dfrac{9}{1/2} = 18$입니다.<br/>
          $$S = \frac{5}{16} \times 18 = \frac{45}{8}$$
          $45$와 $8$은 서로소이므로 $p = 8, q = 45$,
          $$\therefore\; p + q = 53$$
        `
      }
    ]
  },

  {
    id: '2017-na-30',
    year: 2017,
    era: 'pre',
    track: '나형',
    number: 30,
    subject: '미적분Ⅰ',
    title: '역함수 합성방정식 $4f\'(x)+12x-18=(f\'\\circ g)(x)$와 $k$의 범위',
    difficulty: '최상 · 역대급 30번 킬러',
    statement: tex`
      <p>실수 $k$에 대하여 함수 $f(x) = x^3 - 3x^2 + 6x + k$의 역함수를 $g(x)$라 하자.</p>
      <div class="condition-box">
        <p>방정식 $4f'(x) + 12x - 18 = (f' \circ g)(x)$가 닫힌구간 $[0, 1]$에서 실근을 갖기 위한 $k$의 최솟값을 $m$, 최댓값을 $M$이라 할 때, $m^2 + M^2$의 값을 구하시오. [4점]</p>
      </div>
    `,
    choices: null,
    answer: '65',
    acceptedAnswers: ['65'],
    answerDisplay: '65',
    concepts: [
      {
        code: '개념 A',
        title: '도함수 $f\'(x)$의 완전제곱식 대칭 구조 발견',
        formula: tex`f'(x) = 3(x-1)^2 + 3 \implies 4f'(x)+12x-18 = 3(2x-1)^2 + 3`,
        why: '좌변과 우변이 똑같이 $3(\\;\\cdot\\;)^2 + 3$ 꼴로 변형되는 순간, 무서워 보이던 역함수 합성 방정식이 단숨에 일차식으로 풀립니다!'
      },
      {
        code: '개념 B',
        title: '역함수 정의로 $g(x)$ 제거하기',
        formula: tex`g(x) = u \iff x = f(u)`,
        why: '$g(x)$는 삼차함수의 역함수라 식으로 쓸 수 없지만, 양변에 $f$를 씌워 $f(2x)=x$ 또는 $f(2-2x)=x$로 바꾸면 평범한 다항방정식이 됩니다!'
      },
      {
        code: '개념 C',
        title: '상수 $k$ 단독 분리 후 닫힌구간 $[0, 1]$에서의 치역 구하기',
        formula: tex`k = h_1(x) \text{ 또는 } k = h_2(x) \quad (0 \le x \le 1)`,
        why: '방정식이 $[0, 1]$에서 실근을 가질 조건은 "$k$가 두 함수 $h_1(x), h_2(x)$의 $[0, 1]$ 치역 합집합 안에 들어갈 것"과 완전히 동치입니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f\'(x) = 3(x-1)^2+3$을 구해 좌변과 우변에 대입하고, $(g(x)-1)^2 = (2x-1)^2$으로 정리한다.',
        tip: '제곱을 벗길 때 플러스와 마이너스 두 경우($g(x)=2x$ 또는 $g(x)=2-2x$)를 모두 챙겨야 합니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '역함수 성질을 써서 $f(2x)=x$와 $f(2-2x)=x$로 바꾼 뒤, 각각 상수 $k$만 한쪽에 남겨 두 함수 $h_1(x), h_2(x)$를 만든다.',
        tip: '$f(x)$에 $k$가 상수항으로만 들어 있으므로 $k$를 분리하는 것이 아주 깔끔합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '구간 $[0, 1]$에서 $h_1(x)$와 $h_2(x)$의 최댓값·최솟값을 구해 전체 최솟값 $m$과 최댓값 $M$을 확정하고 $m^2+M^2$을 계산한다.',
        tip: '두 함수 모두 도함수의 부호를 확인해 보면 $[0, 1]$에서 단조함수여서 양 끝점 $x=0, 1$만 대입하면 바로 최대·최소가 나옵니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '완전제곱식으로 정리해 $g(x)$를 일차식으로 분리',
        content: tex`
          $f'(x) = 3x^2 - 6x + 6 = 3(x-1)^2 + 3 > 0$ (실수 전체 증가, 역함수 존재).<br/>
          좌변을 계산하면:
          $$4f'(x) + 12x - 18 = 12x^2 - 24x + 24 + 12x - 18 = 12x^2 - 12x + 6 = 3(2x-1)^2 + 3$$
          우변은 $f'(g(x)) = 3(g(x)-1)^2 + 3$이므로:
          $$(g(x)-1)^2 = (2x-1)^2 \implies g(x) - 1 = \pm(2x - 1)$$
          $$\therefore\; g(x) = 2x \quad \text{또는} \quad g(x) = 2 - 2x$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '역함수 정의 적용 및 $k$ 단독 분리',
        content: tex`
          • <strong>[Case 1] $g(x) = 2x \iff f(2x) = x$</strong>:
          $$(2x)^3 - 3(2x)^2 + 6(2x) + k = x \implies k = -8x^3 + 12x^2 - 11x \equiv h_1(x)$$
          • <strong>[Case 2] $g(x) = 2 - 2x \iff f(2-2x) = x$</strong>:
          $u = 2 - 2x$라 두면 $x \in [0, 1]$일 때 $u \in [0, 2]$이고 $x = 1 - \dfrac{u}{2}$이므로:
          $$k = x - (u^3 - 3u^2 + 6u) = 1 - \frac{u}{2} - u^3 + 3u^2 - 6u = -u^3 + 3u^2 - \frac{13}{2}u + 1 \equiv H_2(u)$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '구간 $[0, 1]$ 치역 비교 및 $m^2 + M^2$ 계산',
        content: tex`
          • <strong>Case 1 ($h_1(x)$ on $[0, 1]$)</strong>:<br/>
          $h_1'(x) = -24x^2 + 24x - 11 = -24(x-\frac{1}{2})^2 - 5 < 0$ (항상 감소!).<br/>
          따라서 최댓값 $h_1(0) = 0$, 최솟값 $h_1(1) = -8 + 12 - 11 = -7$. → 범위 $[-7, 0]$.<br/><br/>
          • <strong>Case 2 ($H_2(u)$ on $u \in [0, 2]$)</strong>:<br/>
          $H_2'(u) = -3u^2 + 6u - \dfrac{13}{2} = -3(u-1)^2 - \dfrac{7}{2} < 0$ (항상 감소!).<br/>
          따라서 최댓값 $H_2(0) = 1$, 최솟값 $H_2(2) = -8 + 12 - 13 + 1 = -8$. → 범위 $[-8, 1]$.<br/><br/>
          두 범위의 합집합은 $[-8, 1]$이므로 $m = -8$, $M = 1$.
          $$\therefore\; m^2 + M^2 = (-8)^2 + 1^2 = 64 + 1 = 65$$
        `
      }
    ]
  },

  // =========================================================================
  // 2028 수능 범위 핵심 보강: 대수(삼각함수) + 확률과 통계(정규분포 · 조건부확률)
  // =========================================================================
  {
    id: '2024-common-13',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 13,
    subject: '대수',
    title: '사인법칙·코사인법칙과 삼각형 넓이 비 활용 (삼각함수)',
    difficulty: '상 · 대수 삼각함수 준킬러',
    statement: tex`
      <p>$\overline{\mathrm{AB}} = 3$, $\overline{\mathrm{BC}} = \sqrt{13}$, $\overline{\mathrm{AD}} \times \overline{\mathrm{CD}} = 9$이고 $\angle\mathrm{BAC} = \dfrac{\pi}{3}$인 사각형 $\mathrm{ABCD}$가 있다.</p>
      <div class="condition-box">
        <p>삼각형 $\mathrm{ABC}$의 넓이와 삼각형 $\mathrm{ACD}$의 넓이의 비가 $6 : 5$일 때, 삼각형 $\mathrm{ACD}$의 외접원의 반지름의 길이를 $R$, $\angle\mathrm{ADC} = \theta$라 하자.</p>
      </div>
      <p>$\dfrac{R}{\sin\theta}$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{54}{25}$' },
      { label: '②', value: '2', text: '$\\dfrac{117}{50}$' },
      { label: '③', value: '3', text: '$\\dfrac{63}{25}$' },
      { label: '④', value: '4', text: '$\\dfrac{27}{10}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{72}{25}$' }
    ],
    answer: '1',
    acceptedAnswers: ['1', '①', '54/25'],
    answerDisplay: '① 54/25',
    concepts: [
      {
        code: '개념 A',
        title: '코사인법칙으로 공통 대각선 $\\overline{\\mathrm{AC}}$ 구하기',
        formula: tex`\overline{\mathrm{BC}}^2 = \overline{\mathrm{AB}}^2 + \overline{\mathrm{AC}}^2 - 2\overline{\mathrm{AB}}\cdot\overline{\mathrm{AC}}\cos\frac{\pi}{3}`,
        why: '삼각형 $\\mathrm{ABC}$에서 두 변과 한 각이 주어졌으므로 나머지 한 변(공통 대각선 $\\mathrm{AC}$)을 이차방정식으로 바로 확정할 수 있습니다.'
      },
      {
        code: '개념 B',
        title: '삼각형 넓이 공식 $S = \\frac{1}{2}ab\\sin\\theta$와 넓이 비 연결',
        formula: tex`S_{\mathrm{ACD}} = \frac{1}{2}\overline{\mathrm{AD}}\cdot\overline{\mathrm{CD}}\sin\theta = \frac{5}{6}S_{\mathrm{ABC}}`,
        why: '$\\overline{\\mathrm{AD}}$와 $\\overline{\\mathrm{CD}}$를 따로 구할 필요 없이 곱($9$)이 통째로 주어져 있으므로 $\\sin\\theta$가 즉시 나옵니다!'
      },
      {
        code: '개념 C',
        title: '사인법칙으로 외접원 반지름 $R$ 연결',
        formula: tex`\frac{\overline{\mathrm{AC}}}{\sin\theta} = 2R \implies \frac{R}{\sin\theta} = \frac{\overline{\mathrm{AC}}}{2\sin^2\theta}`,
        why: '외접원 반지름 $R$과 대변 $\\overline{\\mathrm{AC}}$, 대각 $\\theta$가 사인법칙 하나로 묶입니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '삼각형 $\\mathrm{ABC}$에서 코사인법칙을 써서 대각선 $\\overline{\\mathrm{AC}} = 4$를 구한다.',
        tip: '$\\cos(\\pi/3)=1/2$이므로 간단한 이차방정식 $x^2-3x-4=0$이 됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$\\triangle\\mathrm{ABC}$의 넓이 $3\\sqrt{3}$을 구하고 넓이 비 $6:5$로 $\\triangle\\mathrm{ACD}$ 넓이를 얻은 뒤 $\\sin\\theta$를 구한다.',
        tip: '$\\overline{\\mathrm{AD}}\\cdot\\overline{\\mathrm{CD}}=9$를 통째로 대입하세요!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '삼각형 $\\mathrm{ACD}$에 사인법칙 $2R = \\frac{\\overline{\\mathrm{AC}}}{\\sin\\theta}$를 적용해 $\\frac{R}{\\sin\\theta}$를 계산한다.',
        tip: '$R$을 직접 계산한 뒤 다시 $\\sin\\theta$로 나누면 $\\frac{2}{\\sin^2\\theta}$가 되어 깔끔한 유리수가 나옵니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '코사인법칙으로 $\\overline{\\mathrm{AC}}$ 길이 확정',
        content: tex`
          $\overline{\mathrm{AC}} = x$ ($x > 0$)라 두고 $\triangle\mathrm{ABC}$에서 코사인법칙을 적용하면:
          $$(\sqrt{13})^2 = 3^2 + x^2 - 2(3)(x)\cos\frac{\pi}{3}$$
          $$13 = 9 + x^2 - 3x \implies x^2 - 3x - 4 = 0 \implies (x-4)(x+1) = 0$$
          $x > 0$이므로 <strong>$\overline{\mathrm{AC}} = 4$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '넓이 비 $6:5$를 이용해 $\\sin\\theta$ 구하기',
        content: tex`
          $\triangle\mathrm{ABC}$의 넓이는:
          $$S_{\mathrm{ABC}} = \frac{1}{2} \times 3 \times 4 \times \sin\frac{\pi}{3} = 6 \times \frac{\sqrt{3}}{2} = 3\sqrt{3}$$
          넓이의 비가 $6:5$이므로 $S_{\mathrm{ACD}} = \dfrac{5}{6} \times 3\sqrt{3} = \dfrac{5\sqrt{3}}{2}$입니다.<br/>
          한편 $S_{\mathrm{ACD}} = \dfrac{1}{2}\overline{\mathrm{AD}}\cdot\overline{\mathrm{CD}}\sin\theta = \dfrac{9}{2}\sin\theta$이므로:
          $$\frac{9}{2}\sin\theta = \frac{5\sqrt{3}}{2} \implies \mathbf{\sin\theta = \frac{5\sqrt{3}}{9}}$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '사인법칙 적용 및 $\\frac{R}{\\sin\\theta}$ 계산',
        content: tex`
          $\triangle\mathrm{ACD}$에서 사인법칙에 의해 $\dfrac{\overline{\mathrm{AC}}}{\sin\theta} = 2R \implies R = \dfrac{4}{2\sin\theta} = \dfrac{2}{\sin\theta}$.<br/>
          따라서:
          $$\frac{R}{\sin\theta} = \frac{2}{\sin^2\theta} = \frac{2}{\left(\dfrac{5\sqrt{3}}{9}\right)^2} = \frac{2}{\dfrac{75}{81}} = \frac{2}{\dfrac{25}{27}} = \frac{54}{25} \quad \text{(①)}$$
        `
      }
    ]
  },

  {
    id: '2024-prob-30',
    year: 2024,
    era: 'post',
    track: '확률과 통계',
    number: 30,
    subject: '확률과 통계',
    title: '정규분포 표준화와 고정 길이 구간의 최대 확률 (통계)',
    difficulty: '상 · 통계 킬러',
    statement: tex`
      <p>양수 $t$에 대하여 확률변수 $X$가 정규분포 $\mathrm{N}(1, t^2)$을 따른다.</p>
      <div class="condition-box">
        <p>$\mathrm{P}(X \le 5t) \ge \dfrac{1}{2}$이 되도록 하는 모든 양수 $t$에 대하여 $\mathrm{P}(t^2 - t + 1 \le X \le t^2 + t + 1)$의 최댓값을 $k$라 하자.</p>
      </div>
      <p>$1000k$의 값을 구하시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $\mathrm{P}(0 \le Z \le 0.8) = 0.288$, $\mathrm{P}(0 \le Z \le 1.2) = 0.385$이다.) [4점]</p>
    `,
    choices: null,
    answer: '673',
    acceptedAnswers: ['673'],
    answerDisplay: '673',
    concepts: [
      {
        code: '개념 A',
        title: '정규분포 대칭성: $\\mathrm{P}(X \\le a) \\ge \\frac{1}{2} \\iff a \\ge m$',
        formula: tex`X \sim \mathrm{N}(1, t^2),\; \mathrm{P}(X \le 5t) \ge \frac{1}{2} \iff 5t \ge 1 \iff t \ge 0.2`,
        why: '정규분포는 평균 $m=1$을 기준으로 좌우 대칭이므로, 누적확률이 $\\frac{1}{2}$ 이상이려면 경계값 $5t$가 평균 $1$ 이상이어야 합니다.'
      },
      {
        code: '개념 B',
        title: '표준화 $Z = \\frac{X - m}{\\sigma}$로 미지수 $t$ 정리하기',
        formula: tex`Z = \frac{X - 1}{t} \implies \mathrm{P}(t - 1 \le Z \le t + 1)`,
        why: '구간 양 끝에서 평균 $1$을 빼고 표준편차 $t$로 나누면, 놀랍게도 길이가 항상 $2$로 고정된 구간 $[t-1, t+1]$이 나타납니다!'
      },
      {
        code: '개념 C',
        title: '표준정규곡선의 대칭·단조성과 최대 넓이 위치',
        formula: tex`\text{길이 }2\text{인 구간 } [t-1, t+1]\text{의 중심 } t \ge 0.2 \implies t = 0.2\text{일 때 } 0\text{에 가장 가까워 최대!}`,
        why: '종 모양 곡선은 $z=0$에 가까울수록 높이가 높으므로, 구간 중심 $t$가 $0$에 가장 가까울 때(최솟값 $t=0.2$) 넓이가 최대가 됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 $\\mathrm{P}(X \\le 5t) \\ge \\frac{1}{2}$를 평균과의 대소 비교 $5t \\ge 1$로 번역해 $t \\ge 0.2$를 얻는다.',
        tip: '평균이 $1$이므로 $5t \\ge 1 \\iff t \\ge \\frac{1}{5} = 0.2$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '구하는 확률을 $Z = \\frac{X-1}{t}$로 표준화해 $\\mathrm{P}(t-1 \\le Z \\le t+1)$로 바꾼다.',
        tip: '양 끝의 $+1$이 평균 $1$과 사라지고 $t$로 나누어지면서 구간 길이가 $(t+1)-(t-1)=2$로 고정됩니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$t \\ge 0.2$일 때 구간 중심 $t$가 $0$에 가장 가까운 $t = 0.2$를 대입해 $\\mathrm{P}(-0.8 \\le Z \\le 1.2)$와 $1000k$를 계산한다.',
        tip: '대칭성으로 $\\mathrm{P}(-0.8 \\le Z \\le 0) = \\mathrm{P}(0 \\le Z \\le 0.8)$임을 이용합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$t$의 범위 확정 ($t \\ge 0.2$)',
        content: tex`
          $X \sim \mathrm{N}(1, t^2)$의 평균은 $m = 1$입니다.<br/>
          정규분포의 대칭성에 의해 $\mathrm{P}(X \le 5t) \ge \dfrac{1}{2}$이려면
          $$5t \ge 1 \implies \mathbf{t \ge \frac{1}{5} = 0.2}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '표준화로 고정 길이 구간 도출',
        content: tex`
          $Z = \dfrac{X - 1}{t} \sim \mathrm{N}(0, 1)$로 표준화하면:
          $$\mathrm{P}(t^2 - t + 1 \le X \le t^2 + t + 1) = \mathrm{P}\!\left(\frac{t^2 - t}{t} \le Z \le \frac{t^2 + t}{t}\right) = \mathrm{P}(t - 1 \le Z \le t + 1)$$
          이 구간의 길이는 $(t+1) - (t-1) = 2$로 일정하고, 구간의 중심은 $t$입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$t = 0.2$에서 최댓값 $k$ 및 $1000k$ 계산',
        content: tex`
          표준정규분포 곡선은 $z = 0$에서 가장 높고 좌우로 갈수록 낮아지므로, 길이가 $2$로 고정된 구간의 넓이는 중심 $t$가 $0$에 가장 가까울 때 최대가 됩니다.<br/>
          $t \ge 0.2$이므로 <strong>$t = 0.2$</strong>일 때 최대이고, 이때 구간은 $[-0.8, 1.2]$입니다.<br/>
          $$k = \mathrm{P}(-0.8 \le Z \le 1.2) = \mathrm{P}(0 \le Z \le 0.8) + \mathrm{P}(0 \le Z \le 1.2) = 0.288 + 0.385 = 0.673$$
          $$\therefore\; 1000k = 673$$
        `
      }
    ]
  },

  {
    id: '2022-prob-30',
    year: 2022,
    era: 'post',
    track: '확률과 통계',
    number: 30,
    subject: '확률과 통계',
    title: '주사위 5회 독립시행과 $a_k=b_k$ 존재 조건부확률',
    difficulty: '최상 · 확률 킬러',
    statement: tex`
      <p>흰 공과 검은 공이 각각 $10$개 이상 들어 있는 바구니와 비어 있는 주머니가 있다. 한 개의 주사위를 사용하여 다음 시행을 한다.</p>
      <div class="condition-box">
        <p>주사위를 한 번 던져 나온 눈의 수가 $5$ 이상이면 바구니에 있는 흰 공 $2$개를 주머니에 넣고, 나온 눈의 수가 $4$ 이하이면 바구니에 있는 검은 공 $1$개를 주머니에 넣는다.</p>
      </div>
      <p>위의 시행을 $5$번 반복할 때, $n$번째 시행 후 주머니에 들어 있는 흰 공의 개수를 $a_n$, 검은 공의 개수를 $b_n$이라 하자 ($n=1, 2, 3, 4, 5$). $a_5 + b_5 \ge 7$일 때, $a_k = b_k$인 자연수 $k$ ($1 \le k \le 5$)가 존재할 확률은 $\dfrac{q}{p}$이다. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '191',
    acceptedAnswers: ['191'],
    answerDisplay: '191',
    concepts: [
      {
        code: '개념 A',
        title: '총 공 개수 $a_5 + b_5$를 흰 공 사건 횟수 $w$로 표현하기',
        formula: tex`\text{눈 }5\text{ 이상(확률 }\frac{1}{3}\text{) } w\text{번} \implies a_5 + b_5 = 2w + (5-w) = w + 5 \ge 7 \iff w \ge 2`,
        why: '시행 5번 중 눈 5 이상이 나온 횟수 $w$가 $2, 3, 4, 5$번인 경우가 바로 조건부확률의 분모 사건입니다!'
      },
      {
        code: '개념 B',
        title: '$a_k = b_k$가 성립하는 시점 $k$의 필수 조건 ($k=3$만 가능!)',
        formula: tex`a_k = 2m,\; b_k = k - m \implies 2m = k - m \implies k = 3m \implies \text{오직 } k = 3\; (m=1)\text{뿐!}`,
        why: '시행 횟수가 $5$번 이하이므로 $k$는 $3$의 배수인 $k=3$ 단 한 순간뿐입니다! 즉 "처음 3번 중 눈 5 이상이 정확히 1번"과 완전히 동치입니다!'
      },
      {
        code: '개념 C',
        title: '조건부확률에서 공통 분모 $3^5$ 약분 및 여사건 분모 계산',
        formula: tex`\mathrm{P}(B \mid A) = \frac{\mathrm{P}(A \cap B)}{\mathrm{P}(A)}, \quad \text{분모·분자 모두 } 3^5\text{을 곱해 정수로 계산!}`,
        why: '눈 5 이상(확률 $1/3$)과 4 이하(확률 $2/3$)의 분모가 모두 $3$이므로 $3^5$을 곱해 정수 가중치 $1^w 2^{5-w}$로 계산하면 분수 실수가 사라집니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '5번 중 눈 5 이상(W)이 나온 횟수를 $w$라 두고 $a_5+b_5 = w+5 \\ge 7 \\iff w \\ge 2$를 얻어 분모 $3^5 \\mathrm{P}(A)$를 여사건($w=0, 1$)으로 구한다.',
        tip: '$3^5 = 243$에서 $w=0$ ($2^5=32$)과 $w=1$ ($5 \\times 2^4 = 80$)을 빼면 분모 가중치가 $131$로 바로 나옵니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$a_k = b_k$가 되려면 $k=3m$이어야 하므로 $1 \\le k \\le 5$에서는 오직 $k=3$ (앞 3회 중 W 1번, B 2번)뿐임을 증명한다.',
        tip: '이게 이 30번을 1분 컷으로 만드는 결정적 깨달음입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '앞 3회에서 W 1번·B 2번이 나오고, 뒤 2회에서 W가 1번 이상 나와야 총 $w \\ge 2$가 되므로 그 가중치(분자)를 계산해 $p+q$를 구한다.',
        tip: '앞 3회: $ {}_3\\mathrm{C}_1 \\cdot 1^1 \\cdot 2^2 = 12$, 뒤 2회($W \\ge 1$): $3^2 - 2^2 = 5$ → 곱하면 $60$!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '분모 사건 $A$ ($w \\ge 2$)의 가중치 계산',
        content: tex`
          눈 5 이상(W, 확률 $\dfrac{1}{3}$)이 $w$번, 눈 4 이하(B, 확률 $\dfrac{2}{3}$)가 $(5-w)$번 나오면:<br/>
          $a_5 + b_5 = 2w + (5-w) = w + 5 \ge 7 \iff \mathbf{w \ge 2}$.<br/>
          양변에 $3^5 = 243$을 곱한 정수 가중치로 계산하면, 여사건($w=0, 1$)의 가중치는:<br/>
          • $w = 0$: $ {}_5\mathrm{C}_0 \cdot 1^0 \cdot 2^5 = 32$<br/>
          • $w = 1$: $ {}_5\mathrm{C}_1 \cdot 1^1 \cdot 2^4 = 5 \times 16 = 80$<br/>
          따라서 분모 가중치는 $3^5 \mathrm{P}(A) = 243 - (32 + 80) = \mathbf{131}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$a_k = b_k$의 유일한 시점 $k = 3$ 확정',
        content: tex`
          $k$번째 시행까지 W가 $m$번, B가 $(k-m)$번 나왔다면 $a_k = 2m$, $b_k = k - m$입니다.<br/>
          $$a_k = b_k \iff 2m = k - m \iff \mathbf{k = 3m}$$
          $1 \le k \le 5$인 자연수 $k$ 중 $3$의 배수는 오직 <strong>$k = 3$ ($m = 1$)</strong>뿐입니다!<br/>
          즉, 사건 $B$는 "처음 $3$번의 시행에서 W가 정확히 $1$번, B가 $2$번 나온다"와 완벽히 동치입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '분자 사건 $A \\cap B$ 계산 및 $p+q$ 도출',
        content: tex`
          사건 $A \cap B$는:<br/>
          • <strong>처음 3회</strong>: W 1번, B 2번 $\implies {}_3\mathrm{C}_1 \cdot 1^1 \cdot 2^2 = 3 \times 4 = 12$<br/>
          • <strong>나중 2회</strong>: 총 $w \ge 2$가 되려면 W가 $1$번 이상 (전체 $3^2=9$에서 B만 2번 $2^2=4$ 제외) $\implies 9 - 4 = 5$<br/>
          따라서 분자 가중치는 $3^5 \mathrm{P}(A \cap B) = 12 \times 5 = \mathbf{60}$입니다.<br/><br/>
          $$\mathrm{P}(B \mid A) = \frac{60}{131}$$
          $131$은 소수이므로 서로소이고,
          $$\therefore\; p + q = 131 + 60 = 191$$
        `
      }
    ]
  }
];
