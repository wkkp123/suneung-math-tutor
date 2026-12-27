const tex = String.raw;

export const MORE_PROBLEMS = [
  // =========================================================================
  // 2025학년도 수능 (개정 후)
  // =========================================================================
  {
    id: '2025-common-22',
    year: 2025,
    era: 'post',
    track: '공통',
    number: 22,
    subject: '대수',
    title: '정수 수열 점화식과 $|a_m|=|a_{m+2}|$ 최소 인덱스 역추적',
    difficulty: '최상 · 킬러',
    statement: tex`
      <p>모든 항이 정수이고 다음 조건을 만족시키는 모든 수열 $\{a_n\}$에 대하여 $|a_1|$의 값의 합을 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 모든 자연수 $n$에 대하여
        $$a_{n+1} = \begin{cases} a_n - 3 & (|a_n|\text{이 홀수인 경우}) \\[4pt] \dfrac{1}{2}a_n & (a_n = 0 \text{ 또는 } |a_n|\text{이 짝수인 경우}) \end{cases}$$
        이다.</p>
        <p>(나) $|a_m| = |a_{m+2}|$인 자연수 $m$의 최솟값은 $3$이다.</p>
      </div>
    `,
    choices: null,
    answer: '64',
    acceptedAnswers: ['64'],
    answerDisplay: '64',
    concepts: [
      {
        code: '개념 A',
        title: '주기 조건 $|a_3|=|a_5|$의 가능한 $a_3$ 값 전수 확정',
        formula: tex`a_3 \to a_4 \to a_5 \text{ 의 홀짝 경로 4가지 중 } |a_3|=|a_5|\text{인 정수 } a_3\text{ 찾기}`,
        why: '점화식이 단순하므로 $a_3$에서 2칸 진행한 $a_5$와 절댓값이 같아지는 $a_3$는 손에 꼽을 정도로 적습니다!'
      },
      {
        code: '개념 B',
        title: '최솟값 $m=3$ 조건의 의미 ($m=1, 2$ 배제)',
        formula: tex`|a_3|=|a_5| \quad \text{이면서} \quad |a_1| \neq |a_3|,\; |a_2| \neq |a_4|`,
        why: '단순히 $|a_3|=|a_5|$만 만족하는 것이 아니라, 그 앞에서 이미 주기가 시작된 경우($m=1$ 또는 $m=2$)를 반드시 제외해야 합니다.'
      },
      {
        code: '개념 C',
        title: '점화식 역추적 ($a_3 \\to a_2 \\to a_1$)',
        formula: tex`a_n = \begin{cases} 2a_{n+1} & (\text{짝수/0에서 온 경우, 항상 가능}) \\[4pt] a_{n+1} + 3 & (\text{홀수에서 온 경우, } a_{n+1}+3\text{이 홀수일 때만}) \end{cases}`,
        why: '$a_3$이 확정되면 2칸만 거꾸로 올라가면 모든 가능한 $a_1$을 빠짐없이 찾을 수 있습니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$a_3$의 홀짝과 $a_4$의 홀짝에 따라 2칸 뒤 $a_5$를 표현하고, $|a_3|=|a_5|$를 만족하는 모든 정수 $a_3$을 찾는다.',
        tip: '$a_3 = 0, -3, 1, 2, -2, 3$ 등 작은 정수에서 $|a_3|=|a_5|$가 발생합니다. (실제로는 $0, 1, 2, -3$ 등 꼼꼼히 확인!)'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '찾아낸 각 $a_3$에 대해 역연산($\\times 2$ 또는 $+3$)을 2번 적용해 가능한 $(a_2, a_1)$ 후보를 모두 구한다.',
        tip: '$a_{n+1}+3$을 선택할 때는 그 결과가 반드시 홀수(즉 $a_{n+1}$이 짝수)여야 합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '각 후보 중 $|a_1|=|a_3|$ 또는 $|a_2|=|a_4|$인 경우를 제거하고, 살아남은 모든 $a_1$의 절댓값 합을 계산한다.',
        tip: '예를 들어 $a_3=0$일 때 $a_2=0$이면 $|a_2|=|a_4|=0$이 되어 $m=2$가 되므로 탈락합니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$|a_3|=|a_5|$를 만족하는 $a_3$ 모두 찾기',
        content: tex`
          $a_3$의 홀짝에 따라 $a_4, a_5$를 구하면:<br/>
          1) $a_3$이 홀수: $a_4 = a_3 - 3$ (짝수) $\implies a_5 = \dfrac{a_3-3}{2}$.<br/>
          &nbsp;&nbsp;• $\dfrac{a_3-3}{2} = a_3 \implies a_3 = -3$ (홀수, 가능! $-3 \to -6 \to -3$)<br/>
          &nbsp;&nbsp;• $\dfrac{a_3-3}{2} = -a_3 \implies a_3 = 1$ (홀수, 가능! $1 \to -2 \to -1$)<br/>
          2) $a_3$이 짝수(또는 $0$): $a_4 = \dfrac{a_3}{2}$.<br/>
          &nbsp;&nbsp;• $a_4$도 짝수(또는 $0$): $a_5 = \dfrac{a_3}{4} \implies |a_3| = \left|\dfrac{a_3}{4}\right| \implies \mathbf{a_3 = 0}$ ($0 \to 0 \to 0$)<br/>
          &nbsp;&nbsp;• $a_4$가 홀수: $a_5 = \dfrac{a_3}{2} - 3$.<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- $\dfrac{a_3}{2} - 3 = a_3 \implies a_3 = -6$ ($a_4 = -3$ 홀수, 가능! $-6 \to -3 \to -6$)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- $\dfrac{a_3}{2} - 3 = -a_3 \implies a_3 = 2$ ($a_4 = 1$ 홀수, 가능! $2 \to 1 \to -2$)<br/><br/>
          따라서 가능한 $a_3 \in \{0, 1, 2, -3, -6\}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '각 $a_3$에서 $a_2 \\to a_1$ 역추적',
        content: tex`
          역연산: $a_n = 2a_{n+1}$ (항상), 또는 $a_{n+1}$이 짝수일 때만 $a_n = a_{n+1}+3$.<br/>
          • <strong>$a_3 = 0$</strong> ($a_4=0$): $a_2 \neq 0$이어야 $|a_2|\neq|a_4|$. 따라서 $a_2 = 3$ (홀수) $\implies a_1 = 6$ (유일!).<br/>
          • <strong>$a_3 = 1$</strong> ($a_4=-2$): $a_3$ 홀수이므로 $a_2 = 2$뿐. 그런데 $|a_2|=2=|a_4|$이므로 $m=2$가 되어 탈락!<br/>
          • <strong>$a_3 = 2$</strong> ($a_4=1$): $a_2 \in \{4, 5\}$.<br/>
          &nbsp;&nbsp;- $a_2 = 4 \implies a_1 \in \{8, 7\}$ (둘 다 $|a_1|\neq 2$, 가능!)<br/>
          &nbsp;&nbsp;- $a_2 = 5 \implies a_1 = 10$ ($|a_1|\neq 2$, 가능!)<br/>
          • <strong>$a_3 = -3$</strong> ($a_4=-6$): $a_3$ 홀수이므로 $a_2 = -6$뿐. 그런데 $|a_2|=6=|a_4|$이므로 탈락!<br/>
          • <strong>$a_3 = -6$</strong> ($a_4=-3$): $a_2 \in \{-12, -3\}$.<br/>
          &nbsp;&nbsp;- $a_2 = -3$은 $|a_2|=3=|a_4|$이므로 탈락!<br/>
          &nbsp;&nbsp;- $a_2 = -12 \implies a_1 \in \{-24, -9\}$ (둘 다 $|a_1|\neq 6$, 가능!)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '살아남은 모든 $a_1$의 절댓값 합 계산',
        content: tex`
          조건을 모두 만족하는 $a_1$은 $6, 7, 8, 10, -9, -24$의 총 $6$개입니다.<br/>
          따라서 구하는 $|a_1|$의 합은:
          $$|6| + |7| + |8| + |10| + |-9| + |-24| = 6 + 7 + 8 + 10 + 9 + 24 = 64$$
        `
      }
    ]
  },

  {
    id: '2025-common-21',
    year: 2025,
    era: 'post',
    track: '공통',
    number: 21,
    subject: '미적분Ⅰ',
    title: '극한 $\\lim_{x\\to\\alpha}\\frac{f(2x+1)}{f(x)}$ 존재 조건과 삼차함수',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 삼차함수 $f(x)$와 두 정수 $a, b$에 대하여</p>
      <div class="condition-box">
        $$f(x) = x^3 + ax^2 + bx + 4$$
      </div>
      <p>이다. 모든 실수 $\alpha$에 대하여 극한값 $\displaystyle\lim_{x \to \alpha} \frac{f(2x+1)}{f(x)}$가 존재할 때, $f(1)$의 최댓값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '16',
    acceptedAnswers: ['16'],
    answerDisplay: '16',
    concepts: [
      {
        code: '개념 A',
        title: '분수식 극한 존재 조건 ($0/0$ 꼴)',
        formula: tex`f(\alpha) = 0 \implies f(2\alpha + 1) = 0`,
        why: '분모 $f(x)$가 $0$이 되는 실근 $\\alpha$가 있으면, 극한이 존재하기 위해 분자 $f(2x+1)$도 $x=\\alpha$에서 반드시 $0$이 되어야 합니다.'
      },
      {
        code: '개념 B',
        title: '반복 함수 $T(\\alpha)=2\\alpha+1$의 고정점과 발산 논리',
        formula: tex`T(\alpha) + 1 = 2(\alpha + 1) \implies \alpha \neq -1\text{이면 } \alpha, T(\alpha), T(T(\alpha)), \dots \text{ 는 무한히 많은 서로 다른 실근!}`,
        why: '삼차방정식 $f(x)=0$은 실근이 최대 3개뿐이므로, 실근 $\\alpha$는 $T(\\alpha)=\\alpha$인 고정점 $\\alpha=-1$ 외에는 절대 가질 수 없습니다!'
      },
      {
        code: '개념 C',
        title: '인수분해와 이차식의 판별식 ($D < 0$)',
        formula: tex`f(x) = (x+1)(x^2 + px + 4),\quad D = p^2 - 16 < 0`,
        why: '$-1$ 이외의 실근이 없어야 하므로 나머지 이차인수 $x^2+px+4$가 허근을 가져야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '극한 존재 조건으로부터 "$f(\\alpha)=0$이면 $f(2\\alpha+1)=0$"임을 이끌어낸다.',
        tip: '삼차함수는 실근을 적어도 하나 가지므로, 반드시 하나 이상의 실근 $\\alpha$가 존재합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '만약 $\\alpha \\neq -1$이면 $2\\alpha+1$, $4\\alpha+3$, …이 무한히 많은 서로 다른 실근이 되어 모순임을 밝히고, $f(x)=0$의 유일한 실근이 $x=-1$임을 확정한다.',
        tip: '$2\\alpha+1 = \\alpha$를 풀면 $\\alpha = -1$ 하나뿐입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$f(0)=4$를 이용해 $f(x)=(x+1)(x^2+px+4)$로 두고, 정수 $p$에 대해 판별식 $D < 0$을 풀어 $f(1)$의 최댓값을 구한다.',
        tip: '혹시 $x=-1$이 중근/삼중근인 경우($p=5$ 등)도 체크해보면 다른 실근 $-4$가 생겨 탈락함을 확인할 수 있습니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '실근의 연쇄 조건 도출',
        content: tex`
          삼차함수 $f(x)$는 적어도 하나의 실근 $\alpha$를 갖습니다.<br/>
          $\lim_{x\to\alpha} \dfrac{f(2x+1)}{f(x)}$가 존재하고 분모 $f(\alpha)=0$이므로 분자도 반드시 $f(2\alpha+1)=0$이어야 합니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '유일한 실근 $\\alpha = -1$ 확정',
        content: tex`
          $\alpha$가 $f(x)=0$의 실근이면 $2\alpha+1$도 실근이고, $2(2\alpha+1)+1 = 4\alpha+3$도 실근입니다.<br/>
          그런데 $2\alpha+1 - (-1) = 2(\alpha+1)$이므로 만약 $\alpha \neq -1$이라면 $-1$로부터의 거리가 계속 $2$배씩 커지며 서로 다른 실근이 무한히 많이 생기게 되어, 삼차방정식이라는 사실에 모순입니다.<br/>
          따라서 $f(x)=0$은 오직 <strong>$x = -1$</strong>만을 실근으로 가질 수 있습니다!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '정수 $p$ 범위 및 $f(1)$의 최댓값 계산',
        content: tex`
          $f(-1)=0$이고 상수항이 $f(0)=4$이므로
          $$f(x) = (x+1)(x^2 + px + 4) = x^3 + (p+1)x^2 + (p+4)x + 4$$
          $a, b$가 정수이므로 $p$도 정수입니다.<br/>
          $x^2 + px + 4 = 0$이 $-1$ 이외의 실근을 갖지 않으려면:<br/>
          • $x=-1$을 근으로 갖는 경우: $1 - p + 4 = 0 \implies p = 5$인데, 이때 $x^2+5x+4=(x+1)(x+4)$가 되어 실근 $-4$가 생기므로 모순.<br/>
          • 실근이 없는 경우: 판별식 $D = p^2 - 16 < 0 \implies -4 < p < 4$.<br/>
          따라서 정수 $p \in \{-3, -2, -1, 0, 1, 2, 3\}$이고, $f(1) = 2(1 + p + 4) = 2(p + 5)$는 $p = 3$일 때 최댓값
          $$f(1)_{\max} = 2(3 + 5) = 16$$
          을 갖습니다.
        `
      }
    ]
  },

  {
    id: '2025-common-15',
    year: 2025,
    era: 'post',
    track: '공통',
    number: 15,
    subject: '미적분Ⅰ',
    title: '구간별 함수의 미분가능성과 $g\'(x)g\'(x-4)=0$ 실근 4개',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>상수 $a$ ($a \neq 3\sqrt{5}$)와 최고차항의 계수가 음수인 이차함수 $f(x)$에 대하여 함수 $g(x)$를</p>
      <div class="condition-box">
        $$g(x) = \begin{cases} x^3 + ax^2 + 15x + 7 & (x \le 0) \\[4pt] f(x) & (x > 0) \end{cases}$$
      </div>
      <p>이라 하자. 함수 $g(x)$가 다음 조건을 만족시킬 때, $g(-2) + g(2)$의 값은? [4점]</p>
      <div class="condition-box">
        <p>(가) $g(x)$는 실수 전체의 집합에서 미분가능하다.</p>
        <p>(나) 방정식 $g'(x) \times g'(x-4) = 0$의 서로 다른 실근의 개수는 $4$이다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: '30' },
      { label: '②', value: '2', text: '32' },
      { label: '③', value: '3', text: '34' },
      { label: '④', value: '4', text: '36' },
      { label: '⑤', value: '5', text: '38' }
    ],
    answer: '2',
    acceptedAnswers: ['2', '②', '32'],
    answerDisplay: '② 32',
    concepts: [
      {
        code: '개념 A',
        title: '경계점 $x=0$에서의 연속성 및 미분가능성',
        formula: tex`f(0) = 7,\quad f'(0) = 15 \implies f(x) = bx^2 + 15x + 7 \;(b < 0)`,
        why: '$x=0$에서 좌우 함숫값과 미분계수가 모두 같아야 하므로 $f(x)$의 일차항과 상수항이 즉시 고정됩니다.'
      },
      {
        code: '개념 B',
        title: '평행이동한 방정식의 실근 집합 합집합 원소 개수',
        formula: tex`A = \{x \mid g'(x)=0\},\quad |A \cup (A+4)| = 2|A| - |A \cap (A+4)| = 4`,
        why: '$|A| \\le 3$인데 합집합 원소가 4개가 되려면 $|A|=3$이고 겹치는 근이 정확히 2개여야 합니다!'
      },
      {
        code: '개념 C',
        title: '등차수열(공차 4)을 이루는 세 실근과 근과 계수의 관계',
        formula: tex`r_2 - r_1 = 4,\quad r_3 - r_2 = 4,\quad r_1 r_2 = \frac{15}{3} = 5`,
        why: '세 실근 $r_1 < r_2 < 0 < r_3$가 공차 $4$인 등차수열을 이루므로 두 음근의 곱 $r_1 r_2 = 5$와 차 $r_2 - r_1 = 4$로 $r_1, r_2, r_3$가 한 번에 풀립니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가)를 써서 $f(x) = bx^2 + 15x + 7$ ($b<0$)을 얻고, $g\'(x)=0$의 실근 구조를 $x>0$과 $x \\le 0$으로 나누어 파악한다.',
        tip: '$x > 0$에서는 $2bx+15=0$의 양근 $r_3 = -\\frac{15}{2b} > 0$이 무조건 1개 존재합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '조건 (나)에서 $|A \\cup (A+4)| = 4$가 되려면 $|A|=3$이고 $A$와 $A+4$가 2개의 원소를 공유해야 함을 밝힌다.',
        tip: '$a \\neq 3\\sqrt{5}$ 조건 때문에 $x \\le 0$에서 중근(실근 1개)이 생기는 경우는 원천 배제됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$r_2 - r_1 = 4$, $r_1 r_2 = 5$ ($r_1 < r_2 < 0$)를 풀어 $r_1=-5, r_2=-1, r_3=3$을 구하고 $a, b$와 $g(-2)+g(2)$를 계산한다.',
        tip: '$a$는 근의 합 $-\\frac{2a}{3} = r_1 + r_2$에서, $b$는 $r_3 = -\\frac{15}{2b}$에서 바로 나옵니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$f(x)$ 식 세우기 및 $g\'(x)$ 구하기',
        content: tex`
          $g(x)$가 $x=0$에서 연속이고 미분가능하므로 $f(0)=7$, $f'(0)=15$입니다.<br/>
          따라서 $f(x) = bx^2 + 15x + 7$ ($b < 0$)이고,
          $$g'(x) = \begin{cases} 3x^2 + 2ax + 15 & (x \le 0) \\ 2bx + 15 & (x > 0) \end{cases}$$
          $x > 0$에서 $2bx + 15 = 0$은 양의 실근 $r_3 = -\dfrac{15}{2b} > 0$을 반드시 $1$개 갖습니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$g\'(x)=0$의 실근 3개와 공차 4 구조 확정',
        content: tex`
          $x \le 0$에서 $3x^2 + 2ax + 15 = 0$의 두 근의 곱은 $5 > 0$이고 판별식 $D/4 = a^2 - 45$입니다.<br/>
          $a \neq 3\sqrt{5}$이므로 음의 중근을 가질 수 없어, $x \le 0$에서의 실근 개수는 $0$개 또는 $2$개입니다.<br/>
          • $0$개이면 $g'(x)=0$의 실근이 $1$개뿐이라 $g'(x)g'(x-4)=0$의 실근이 최대 $2$개 (모순).<br/>
          • 따라서 $x \le 0$에서 서로 다른 두 음근 $r_1 < r_2 < 0$을 가지며, $A = \{r_1, r_2, r_3\}$입니다.<br/>
          $A \cup (A+4)$의 원소가 $4$개이려면 $6 - |A \cap (A+4)| = 4$, 즉 겹치는 근이 $2$개여야 하므로 크기순 비교에 의해:
          $$r_1 + 4 = r_2, \qquad r_2 + 4 = r_3$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$a, b$ 확정 및 $g(-2) + g(2)$ 계산',
        content: tex`
          $r_1 r_2 = 5$이고 $r_2 = r_1 + 4$이므로 $r_1(r_1+4) = 5 \implies (r_1+5)(r_1-1) = 0$.<br/>
          $r_1 < 0$이므로 <strong>$r_1 = -5$, $r_2 = -1$, $r_3 = 3$</strong>입니다.<br/>
          • 근과 계수의 관계: $r_1 + r_2 = -6 = -\dfrac{2a}{3} \implies \mathbf{a = 9}$<br/>
          • $r_3 = -\dfrac{15}{2b} = 3 \implies \mathbf{b = -\dfrac{5}{2}}$<br/><br/>
          따라서:
          $$g(-2) = (-2)^3 + 9(-2)^2 + 15(-2) + 7 = -8 + 36 - 30 + 7 = 5$$
          $$g(2) = -\frac{5}{2}(4) + 15(2) + 7 = -10 + 30 + 7 = 27$$
          $$\therefore\; g(-2) + g(2) = 5 + 27 = 32 \text{ (②)}$$
        `
      }
    ]
  },

  {
    id: '2025-prob-30',
    year: 2025,
    era: 'post',
    track: '확률과 통계',
    number: 30,
    subject: '확률과 통계',
    title: '5개 동전 뒤집기와 주사위 3회 시행 확률',
    difficulty: '상 · 선택 킬러',
    statement: tex`
      <p>탁자 위에 $5$개의 동전이 일렬로 놓여 있다. 이 $5$개의 동전 중 $1$번째 자리와 $2$번째 자리의 동전은 앞면이 보이도록 놓여 있고, 나머지 자리의 $3$개의 동전은 뒷면이 보이도록 놓여 있다.</p>
      <div class="condition-box">
        <p>주사위를 한 번 던져 나온 눈의 수가 $k$일 때, $k \le 5$이면 $k$번째 자리의 동전을 한 번 뒤집어 제자리에 놓고, $k = 6$이면 모든 동전을 한 번씩 뒤집어 제자리에 놓는다.</p>
      </div>
      <p>위의 시행을 $3$번 반복한 후 이 $5$개의 동전이 모두 앞면이 보이도록 놓여 있을 확률을 $\dfrac{q}{p}$라 하자. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '19',
    acceptedAnswers: ['19'],
    answerDisplay: '19',
    concepts: [
      {
        code: '개념 A',
        title: '뒤집기 연산의 교환법칙과 짝수 번 상쇄 성질',
        formula: tex`\text{같은 동전을 }2\text{번 뒤집으면 원상복구}, \quad \text{시행 순서는 결과에 무관!}`,
        why: '주사위 눈이 나오는 순서에 상관없이 각 동전이 총 몇 번 뒤집혔는지(홀수/짝수)만 보면 최종 상태가 결정됩니다.'
      },
      {
        code: '개념 B',
        title: '눈 6이 나오는 횟수(0회 / 1회 / 2회 / 3회)로 케이스 분류',
        formula: tex`\text{목표 뒤집기 홀짝: }(1,2\text{번}=\text{짝수회}),\; (3,4,5\text{번}=\text{홀수회})`,
        why: '눈 6은 전체 동전의 홀짝을 한꺼번에 반전시키므로, 눈 6이 몇 번 나왔는지에 따라 나머지 눈의 조합이 즉시 결정됩니다!'
      },
      {
        code: '개념 C',
        title: '순열($3!$)을 이용한 경우의 수와 확률 계산',
        formula: tex`\text{전체 경우의 수 } = 6^3 = 216`,
        why: '조건을 만족하는 3개 눈의 멀티셋(조합)을 찾은 뒤, 서로 다른 3개면 $3! = 6$가지로 나열하면 됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '초기 상태(앞, 앞, 뒤, 뒤, 뒤)가 모두 앞면이 되려면 1,2번은 짝수 번, 3,4,5번은 홀수 번 뒤집혀야 함을 정리한다.',
        tip: '시행 횟수가 딱 3번뿐이므로 각 동전이 뒤집히는 횟수가 매우 제한적입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '눈 6이 나오는 횟수(0번, 1번, 2번, 3번)로 나누어 가능한 주사위 눈 3개의 조합을 모두 찾는다.',
        tip: '6이 0번이면 {3, 4, 5}, 6이 1번이면 {6, 1, 2} — 딱 이 두 조합만 가능하다는 게 핵심입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '각 조합을 일렬로 나열하는 경우의 수($3!$)를 더해 $6^3=216$으로 나누고 $p+q$를 구한다.',
        tip: '기약분수로 약분하는 것을 잊지 마세요.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '각 자리별 필요한 뒤집기 횟수(홀/짝) 파악',
        content: tex`
          현재 상태는 $(1, 2\text{번: 앞})$, $(3, 4, 5\text{번: 뒤})$입니다.<br/>
          모두 앞면이 되려면 $3$번의 시행 후:<br/>
          • $1, 2$번 동전: 총 <strong>짝수 번</strong> 뒤집혀야 함<br/>
          • $3, 4, 5$번 동전: 총 <strong>홀수 번</strong> 뒤집혀야 함
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '눈 6이 나오는 횟수로 경우 분류',
        content: tex`
          • <strong>[Case 1] 눈 6이 0번 나오는 경우</strong><br/>
          $3, 4, 5$번 동전을 모두 한 번씩 뒤집어야 하므로 나온 눈의 집합은 <strong>$\{3, 4, 5\}$</strong>뿐입니다.<br/>
          → 순서 나열: $3! = 6$가지.<br/><br/>
          • <strong>[Case 2] 눈 6이 1번 나오는 경우</strong><br/>
          눈 6으로 $5$개 동전이 모두 1번씩 뒤집히므로, 이미 $3, 4, 5$번은 홀수(1번)가 되었고, $1, 2$번만 홀수(1번)에서 짝수(2번)로 바꿔주면 됩니다.<br/>
          남은 2번의 시행이 반드시 $1$과 $2$여야 하므로 나온 눈의 집합은 <strong>$\{6, 1, 2\}$</strong>뿐입니다.<br/>
          → 순서 나열: $3! = 6$가지.<br/><br/>
          • <strong>[Case 3] 눈 6이 2번 나오는 경우</strong><br/>
          눈 6이 2번이면 모두 2번 뒤집혀 원상복구되는데, 남은 1번의 시행으로 뒷면 3개($3,4,5$번)를 모두 바꿀 수 없으므로 불가능 ($0$가지).<br/><br/>
          • <strong>[Case 4] 눈 6이 3번 나오는 경우</strong><br/>
          $1, 2$번이 3번(홀수) 뒤집혀 뒷면이 되므로 불가능 ($0$가지).
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '확률 및 $p+q$ 계산',
        content: tex`
          전체 경우의 수는 $6^3 = 216$이고, 조건을 만족하는 경우의 수는 $6 + 6 = 12$가지입니다.<br/>
          $$\frac{q}{p} = \frac{12}{216} = \frac{1}{18}$$
          따라서 $p = 18$, $q = 1$이므로
          $$\therefore\; p + q = 19$$
        `
      }
    ]
  },

  // =========================================================================
  // 2024학년도 수능 확통 29번
  // =========================================================================
  {
    id: '2024-prob-29',
    year: 2024,
    era: 'post',
    track: '확률과 통계',
    number: 29,
    subject: '확률과 통계',
    title: '기준 변수 $c$ 고정으로 풀리는 순서쌍 개수',
    difficulty: '상 · 선택 29번',
    statement: tex`
      <p>$6$ 이하의 자연수 $a, b, c, d$가</p>
      <div class="condition-box">
        $$a \le c \le d \quad \text{이고} \quad b \le c \le d$$
      </div>
      <p>를 만족시킬 때, 모든 순서쌍 $(a, b, c, d)$의 개수를 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '196',
    acceptedAnswers: ['196'],
    answerDisplay: '196',
    concepts: [
      {
        code: '개념 A',
        title: '연결고리 변수($c$)를 기준으로 케이스 분류하기',
        formula: tex`c = k \text{ 고정} \implies a, b \in \{1,\dots,k\},\quad d \in \{k,\dots,6\}`,
        why: '부등식에서 $a, b, d$가 모두 $c$에만 묶여 있으므로, $c$의 값을 고정하는 순간 $a, b, d$가 서로 완전히 독립이 됩니다!'
      },
      {
        code: '개념 B',
        title: '독립 선택의 곱의 법칙과 시그마 합 공식',
        formula: tex`\sum_{k=1}^{6} k^2(7-k) = 7\sum_{k=1}^{6} k^2 - \sum_{k=1}^{6} k^3`,
        why: '$c=k$일 때 $a$는 $k$가지, $b$는 $k$가지, $d$는 $(7-k)$가지이므로 곱해서 $k=1$부터 $6$까지 더하면 끝납니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$a, b, d$를 연결하는 중심 변수 $c=k$ ($1 \\le k \\le 6$)를 고정하고 각 변수의 선택 개수를 구한다.',
        tip: '$a$와 $b$ 사이에는 대소 관계가 없으므로 각각 독립적으로 $1$부터 $k$까지 고를 수 있습니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '각 $k$에 대한 경우의 수 $k \\times k \\times (7-k) = k^2(7-k)$를 $k=1$부터 $6$까지 합산한다.',
        tip: '시그마 공식을 쓰거나 6개 항을 직접 더해 검산하면 실수를 0%로 줄일 수 있습니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '기준 변수 $c = k$ 고정',
        content: tex`
          $c = k$ ($k \in \{1, 2, 3, 4, 5, 6\}$)로 고정하면:<br/>
          • $1 \le a \le k$: $k$가지<br/>
          • $1 \le b \le k$: $k$가지<br/>
          • $k \le d \le 6$: $(6 - k + 1) = (7 - k)$가지<br/>
          세 변수는 서로 독립이므로 $c = k$일 때의 순서쌍 개수는 $k^2(7-k)$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$k=1$부터 $6$까지 합 계산',
        content: tex`
          $$\sum_{k=1}^{6} k^2(7-k) = 1^2(6) + 2^2(5) + 3^2(4) + 4^2(3) + 5^2(2) + 6^2(1)$$
          $$= 6 + 20 + 36 + 48 + 50 + 36 = 196$$
        `
      }
    ]
  },

  // =========================================================================
  // 2023학년도 수능 공통 14번, 21번, 확통 30번
  // =========================================================================
  {
    id: '2023-common-14',
    year: 2023,
    era: 'post',
    track: '공통',
    number: 14,
    subject: '미적분Ⅰ',
    title: '우극한 곱으로 정의된 함수 $h(x)$의 연속성과 최솟값',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>다항함수 $f(x)$에 대하여 함수 $g(x)$를</p>
      <div class="condition-box">
        $$g(x) = \begin{cases} x & (x < -1 \text{ 또는 } x > 1) \\[4pt] f(x) & (-1 \le x \le 1) \end{cases}$$
      </div>
      <p>이라 하자. 함수 $h(x) = \displaystyle\lim_{t \to 0+} g(x+t) \times \lim_{t \to 2+} g(x+t)$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4점]</p>
      <div class="condition-box">
        <p>ㄱ. $h(1) = 3$</p>
        <p>ㄴ. 함수 $h(x)$는 실수 전체의 집합에서 연속이다.</p>
        <p>ㄷ. 함수 $g(x)$가 닫힌구간 $[-1, 1]$에서 감소하고 $g(-1) = -2$이면 함수 $h(x)$는 실수 전체의 집합에서 최솟값을 갖는다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: 'ㄱ' },
      { label: '②', value: '2', text: 'ㄴ' },
      { label: '③', value: '3', text: 'ㄱ, ㄴ' },
      { label: '④', value: '4', text: 'ㄱ, ㄷ' },
      { label: '⑤', value: '5', text: 'ㄴ, ㄷ' }
    ],
    answer: '1',
    acceptedAnswers: ['1', '①'],
    answerDisplay: '① ㄱ',
    concepts: [
      {
        code: '개념 A',
        title: '우극한 표기 $g(x+)$와 구간별 $h(x)$ 전개',
        formula: tex`h(x) = g(x+) \cdot g((x+2)+)`,
        why: '극한 기호에 겁먹지 말고 "$x$에서의 우극한 $\\times$ $(x+2)$에서의 우극한"으로 읽으면 구간별 식이 바로 보입니다.'
      },
      {
        code: '개념 B',
        title: '경계점($x=-3, -1, 1$)에서의 좌극한 vs 우극한 비교',
        formula: tex`h(1) = g(1+)g(3+) = 3, \qquad \lim_{x \to 1-} h(x) = f(1) \cdot 3`,
        why: '$h(x)$가 실수 전체에서 연속인지 보려면 경계 $x=1$에서 좌극한과 함숫값이 항상 같은지 따져보면 됩니다.'
      },
      {
        code: '개념 C',
        title: '열린 경계에서의 하한(infimum)과 최솟값 부재 판정',
        formula: tex`x \in [-1, 1) \implies h(x) = f(x)(x+2) \searrow 3f(1) \quad \text{하지만 } h(1) = 3`,
        why: '구간 끝점 $x=1$에서 그래프가 위로 점프해버리면, 아무리 가까이 가도 그 값에 도달하지 못해 최솟값이 존재하지 않습니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$h(x) = g(x+)g((x+2)+)$로 해석해 $x=1$을 대입, ㄱ의 참·거짓을 판별한다.',
        tip: '$1$보다 살짝 큰 곳과 $3$보다 살짝 큰 곳에서는 둘 다 $g(x)=x$ 구간입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$x=1$에서 $h(x)$의 좌극한 $3f(1)$과 함숫값 $h(1)=3$을 비교해 ㄴ의 반례($f(1) \\neq 1$)를 잡는다.',
        tip: '$f(x)$는 아무 다항함수나 될 수 있으므로 $f(1)$이 $1$일 보장이 전혀 없습니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: 'ㄷ의 조건에서 $h(x)$를 구간별($x<-3$, $[-3,-1)$, $[-1,1)$, $x\\ge 1$)로 조사하여 $x\\to 1-$에서 값이 가장 작아지지만 $x=1$에서 점프함을 보인다.',
        tip: '최솟값이 존재하려면 가장 작은 값이 함숫값으로 실제로 찍혀야 합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: 'ㄱ 판별 (참)',
        content: tex`
          $h(1) = \lim_{t\to 0+} g(1+t) \times \lim_{t\to 2+} g(1+t) = g(1+) \times g(3+)$.<br/>
          $x > 1$에서 $g(x) = x$이므로 $g(1+) = 1$, $g(3+) = 3$.<br/>
          따라서 $h(1) = 1 \times 3 = 3$이므로 <strong>ㄱ은 참</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: 'ㄴ 판별 (거짓)',
        content: tex`
          $x=1$에서의 좌극한을 구하면, $x \to 1-$일 때 $x+t \in (-1, 1)$이므로 $g(x+) = f(x) \to f(1)$이고 $g((x+2)+) \to 3$입니다.<br/>
          따라서 $\lim_{x\to 1-} h(x) = 3f(1)$인데, 함숫값은 $h(1) = 3$입니다.<br/>
          다항함수 $f(x)$가 $f(1) \neq 1$이면 $x=1$에서 불연속이므로 <strong>ㄴ은 거짓</strong>입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: 'ㄷ 판별 (거짓 — 열린 끝점에서 점프)',
        content: tex`
          $[-1, 1]$에서 $f(x)$가 감소하고 $f(-1) = -2$이므로, 모든 $x \in [-1, 1]$에서 $f(x) \le -2$이고 특히 $f(1) < -2$입니다.<br/>
          구간별로 $h(x)$의 부호와 거동을 보면:<br/>
          • $x < -3$: $h(x) = x(x+2) > 0$<br/>
          • $-3 \le x < -1$: $h(x) = x \cdot f(x+2) > 0$ (음수 $\times$ 음수)<br/>
          • $-1 \le x < 1$: $h(x) = f(x)(x+2) < 0$. 여기서 $f(x) \le -2$는 감소(더 음수), $x+2 > 0$은 증가하므로 $h(x)$는 순감소하며 $x \to 1-$일 때 $\lim_{x\to 1-} h(x) = 3f(1) < -6$에 가까워집니다.<br/>
          • $x \ge 1$: $h(x) = x(x+2) \ge 3 > 0$<br/><br/>
          즉, $h(x)$는 $x \to 1-$일 때 가장 작은 값 $3f(1)$에 한없이 가까워지지만, 정작 $x=1$에서는 $h(1)=3$으로 뛰어오르므로 <strong>최솟값을 갖지 않습니다.</strong> (ㄷ은 거짓)<br/>
          $$\therefore\; \text{정답은 ① (ㄱ)}$$
        `
      }
    ]
  },

  {
    id: '2023-common-21',
    year: 2023,
    era: 'post',
    track: '공통',
    number: 21,
    subject: '대수',
    title: '절댓값 지수·로그함수의 그래프와 $f(x)=t$ 실근 최댓값',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>자연수 $n$에 대하여 함수 $f(x)$를</p>
      <div class="condition-box">
        $$f(x) = \begin{cases} |3^{x+2} - n| & (x < 0) \\[4pt] |\log_2 (x+4) - n| & (x \ge 0) \end{cases}$$
      </div>
      <p>이라 하자. 실수 $t$에 대하여 $x$에 대한 방정식 $f(x)=t$의 서로 다른 실근의 개수를 $g(t)$라 할 때, 함수 $g(t)$의 최댓값이 $4$가 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '33',
    acceptedAnswers: ['33'],
    answerDisplay: '33',
    concepts: [
      {
        code: '개념 A',
        title: '단조함수에 절댓값을 씌웠을 때의 교점 개수 (1개 vs 2개)',
        formula: tex`y = |h(x)| \text{ 가 } y=t \;(t>0)\text{ 와 } 2\text{점에서 만나려면 } h(x)\text{가 }0\text{을 반드시 통과해야 함}`,
        why: '단조증가 함수는 절댓값을 씌워 꺾어 올려야만 V자 형태가 되어 가로선 $y=t$와 최대 2번 만날 수 있습니다.'
      },
      {
        code: '개념 B',
        title: '좌측($x<0$)과 우측($x \\ge 0$) 각각의 치역 분석',
        formula: tex`x<0: 3^{x+2} \in (0, 9), \qquad x \ge 0: \log_2(x+4) \in [2, \infty)`,
        why: '양쪽에서 각각 최대 2개씩 만나야 합쳐서 $g(t)=4$가 가능하므로, 두 치역 모두 안에 $n$이 들어가야(즉 부호가 바뀌어야) 합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$x<0$과 $x \\ge 0$에서 각각 가로선 $y=t$와 최대 2번 만날 수 있으므로, $g(t)$ 최댓값이 $4$가 되려면 양쪽 모두에서 2개의 교점이 동시에 생기는 $t>0$가 존재해야 함을 파악한다.',
        tip: '단조함수를 한 번 꺾은 그래프는 최대 2개 교점까지만 가능합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '좌측 $3^{x+2}-n$이 $(0, 9)$ 안에서 $0$을 지날 조건($1 \\le n \\le 8$)과, 우측 $\\log_2(x+4)-n$이 $[2, \\infty)$ 안에서 $0$을 지날 조건($n \\ge 3$)을 연립한다.',
        tip: '$n=2$일 때는 $x=0$에서 $0$이 되므로 $x>0$에서 꺾임이 없어 교점이 1개뿐입니다! 등호 여부에 주의하세요.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '두 조건을 동시에 만족하는 자연수 $n \\in \\{3, 4, 5, 6, 7, 8\\}$에서 실제로 교점 4개가 생기는 $t>0$가 존재함을 확인하고 합을 구한다.',
        tip: '양쪽 모두 $0$ 바로 위 충분히 작은 $t > 0$에서 2개씩 만나므로 교집합만 구하면 바로 끝납니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '최대 교점 4개의 필요충분조건',
        content: tex`
          $x < 0$에서 $3^{x+2}-n$은 순증가, $x \ge 0$에서 $\log_2(x+4)-n$도 순증가이므로 절댓값을 씌운 $f(x)$는 좌측과 우측에서 각각 직선 $y=t$와 최대 $2$개의 교점을 가질 수 있습니다.<br/>
          따라서 $g(t)$의 최댓값이 $4$가 되려면 <strong>좌측과 우측 모두에서 교점이 $2$개가 되는 양수 $t$가 공통으로 존재</strong>해야 합니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '좌측·우측 각각 $2$개 교점이 생기는 $n$의 범위',
        content: tex`
          1) <strong>좌측 ($x < 0$)</strong>: $0 < 3^{x+2} < 9$이므로 $3^{x+2} - n$의 치역은 $(-n, 9-n)$입니다.<br/>
          절댓값을 꺾어 올렸을 때 $y=t$ ($t>0$)와 $2$점에서 만나려면 음수 구간과 양수 구간이 모두 존재해야 하므로:
          $$9 - n > 0 \implies n < 9 \quad (\text{자연수 } n \le 8)$$
          이때 $0 < t < \min(n, 9-n)$인 모든 $t$에 대해 좌측 교점은 $2$개입니다.<br/><br/>
          2) <strong>우측 ($x \ge 0$)</strong>: $\log_2(x+4) \ge \log_2 4 = 2$이므로 $\log_2(x+4) - n$의 치역은 $[2-n, \infty)$입니다.<br/>
          $y=t$ ($t>0$)와 $2$점에서 만나려면 $x=0$에서의 값 $2-n$이 반드시 음수여야 합니다:
          $$2 - n < 0 \implies n > 2 \quad (\text{자연수 } n \ge 3)$$
          이때 $0 < t \le n - 2$인 모든 $t$에 대해 우측 교점은 $2$개입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '자연수 $n$의 합 계산',
        content: tex`
          $3 \le n \le 8$이면 충분히 작은 양수 $t$ ($0 < t < \min(n, 9-n, n-2)$)에 대해 항상 좌측 2개 + 우측 2개 = 총 $4$개의 교점이 생깁니다.<br/>
          따라서 가능한 모든 자연수 $n$은 $3, 4, 5, 6, 7, 8$이고 그 합은:
          $$3 + 4 + 5 + 6 + 7 + 8 = 33$$
        `
      }
    ]
  },

  {
    id: '2023-prob-30',
    year: 2023,
    era: 'post',
    track: '확률과 통계',
    number: 30,
    subject: '확률과 통계',
    title: '단조증가 함수 $f: X \\to X$의 대칭 분할 카운팅',
    difficulty: '최상 · 선택 킬러',
    statement: tex`
      <p>집합 $X = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$에 대하여 다음 조건을 만족시키는 함수 $f: X \to X$의 개수를 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) $9$ 이하의 모든 자연수 $x$에 대하여 $f(x) \le f(x+1)$이다.</p>
        <p>(나) $1 \le x \le 5$일 때 $f(x) \le x$이고, $6 \le x \le 10$일 때 $f(x) \ge x$이다.</p>
        <p>(다) $f(6) = f(5) + 6$</p>
      </div>
    `,
    choices: null,
    answer: '100',
    acceptedAnswers: ['100'],
    answerDisplay: '100',
    concepts: [
      {
        code: '개념 A',
        title: '조건 (다)로 $f(5)$와 $f(6)$의 가능한 쌍 축소',
        formula: tex`1 \le f(5) \le 5,\; 6 \le f(6) \le 10,\; f(6)=f(5)+6 \implies f(5) \in \{1, 2, 3, 4\}`,
        why: '$f(5)$와 $f(6)$을 고정하면 앞쪽 $\\{1..5\\}$와 뒤쪽 $\\{6..10\\}$이 서로 완벽하게 독립적인 두 문제로 쪼개집니다!'
      },
      {
        code: '개념 B',
        title: '앞쪽과 뒤쪽의 완벽한 대칭성',
        formula: tex`\text{오른쪽 }(f(6)=k+6\text{의 개수}) = \text{왼쪽 }(f(5)=5-k\text{의 개수})`,
        why: '$x \\mapsto 11-x$, $y \\mapsto 11-y$ 대칭 변환을 쓰면 오른쪽 카운팅은 왼쪽 카운팅의 거꾸로 순서와 정확히 같습니다!'
      },
      {
        code: '개념 C',
        title: '격자 경로(또는 여사건/직접 수형도)로 작은 경우 세기',
        formula: tex`f(5)=k \text{ 일 때 앞쪽 개수 } L(k): L(1)=1,\; L(2)=4,\; L(3)=9,\; L(4)=14`,
        why: '함숫값이 $f(1)=1$로 고정되어 있고 변수가 $f(2), f(3), f(4)$ 3개뿐이라 빠르고 정확하게 셀 수 있습니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(6) = f(5) + 6 \\le 10$에서 $(f(5), f(6))$이 $(1,7), (2,8), (3,9), (4,10)$의 4가지뿐임을 확인한다.',
        tip: '쌍이 정해지면 앞쪽 $\\{1..5\\}$와 뒤쪽 $\\{6..10\\}$은 곱의 법칙으로 연결됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '앞쪽 $\\{1,2,3,4,5\\}$에서 $f(1)=1$, $f(x) \\le x$, 비감소, $f(5)=k$인 경우의 수 $L(k)$를 $k=1,2,3,4$에 대해 구한다.',
        tip: '중복조합에서 $f(2)>2$ 등 불가능한 경우를 빼거나 표로 세면 1분 안에 구할 수 있습니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '대칭성에 의해 뒤쪽 개수 $R(k+6) = L(5-k)$임을 확인하고 $\\sum_{k=1}^4 L(k) L(5-k)$를 계산한다.',
        tip: '대칭성을 쓰면 뒤쪽을 새로 셀 필요 없이 $1\\cdot 14 + 4\\cdot 9 + 9\\cdot 4 + 14\\cdot 1$로 즉시 끝납니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$(f(5), f(6))$의 4가지 경우 확정',
        content: tex`
          $f(5) \ge 1$이고 $f(6) = f(5) + 6 \le 10$이므로 $f(5) \in \{1, 2, 3, 4\}$입니다.<br/>
          따라서 $(f(5), f(6)) \in \{(1,7), (2,8), (3,9), (4,10)\}$이며, 각 경우마다 앞쪽($1\sim 5$)과 뒤쪽($6\sim 10$)은 서로 독립입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '앞쪽 개수 $L(k)$ 계산 ($f(5)=k$)',
        content: tex`
          $f(1) \le 1$이므로 $f(1) = 1$로 고정입니다. $1 \le f(2) \le f(3) \le f(4) \le k$ ($f(x)\le x$)를 세면:<br/>
          • <strong>$k=1$</strong>: $(f(2),f(3),f(4)) = (1,1,1)$ → $L(1) = \mathbf{1}$<br/>
          • <strong>$k=2$</strong>: $\{1,2\}$에서 중복허락 3개 선택 = $ {}_2\mathrm{H}_3 = {}_4\mathrm{C}_3 = \mathbf{4}$ (모두 $f(x)\le 2 \le x$ 자동 만족!)<br/>
          • <strong>$k=3$</strong>: $ {}_3\mathrm{H}_3 = 10$에서 $f(2)=3$인 경우($f(2)=f(3)=f(4)=3$, 1가지)를 제외 → $L(3) = 10 - 1 = \mathbf{9}$<br/>
          • <strong>$k=4$</strong>: $ {}_4\mathrm{H}_3 = 20$에서 $f(2) \ge 3$인 경우($ {}_2\mathrm{H}_3 = 4$)와 $f(2)\le 2, f(3)=4$인 경우($2 \times 1 = 2$)를 제외 → $L(4) = 20 - 4 - 2 = \mathbf{14}$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '대칭성 적용 및 최종 합 계산',
        content: tex`
          뒤쪽 $\{6,7,8,9,10\}$에서 $g(x) = 11 - f(11-x)$로 치환하면 앞쪽과 완벽히 동일한 조건이 되므로, $R(k+6) = L(11-(k+6)) = L(5-k)$입니다.<br/>
          따라서 전체 함수의 개수는:
          $$L(1)L(4) + L(2)L(3) + L(3)L(2) + L(4)L(1)$$
          $$= (1 \times 14) + (4 \times 9) + (9 \times 4) + (14 \times 1) = 14 + 36 + 36 + 14 = 100$$
        `
      }
    ]
  },

  // =========================================================================
  // 2022학년도 6월 평가원 공통 22번
  // =========================================================================
  {
    id: '2022-06-common-22',
    year: 2022,
    era: 'post',
    track: '6월 모평',
    number: 22,
    subject: '미적분Ⅰ',
    title: '합성방정식 $f(x - f(x)) = 0$의 실근 개수와 삼차함수',
    difficulty: '최상 · 평가원 킬러',
    statement: tex`
      <p>삼차함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) 방정식 $f(x) = 0$의 서로 다른 실근의 개수는 $2$이다.</p>
        <p>(나) 방정식 $f(x - f(x)) = 0$의 서로 다른 실근의 개수는 $3$이다.</p>
      </div>
      <p>$f(1) = 4$, $f'(1) = 1$, $f'(0) > 1$일 때, $f(0) = \dfrac{q}{p}$이다. $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '61',
    acceptedAnswers: ['61'],
    answerDisplay: '61',
    concepts: [
      {
        code: '개념 A',
        title: '합성방정식 $f(x-f(x))=0$을 직선 교점으로 전환',
        formula: tex`f(x)=0\text{의 두 근 }\alpha, \beta \implies f(x) = x - \alpha \text{ 또는 } f(x) = x - \beta`,
        why: '곡선 $y=f(x)$와 기울기가 $1$인 두 직선 $y=x-\\alpha$, $y=x-\\beta$의 교점 개수의 합이 $3$개라는 기하학적 문제로 바뀝니다!'
      },
      {
        code: '개념 B',
        title: '기본 교점 $\\alpha, \\beta$와 접선 $y=x+3$의 역할',
        formula: tex`f(1)=4,\; f'(1)=1 \implies (1,4)\text{에서의 접선은 } y = x + 3`,
        why: '이미 $x=\\alpha, \\beta$ 두 교점이 확보되어 있으므로, 추가 교점이 딱 1개($x=1$)뿐이려면 $(1,4)$에서의 접선 $y=x+3$이 바로 두 직선 중 하나여야 합니다!'
      },
      {
        code: '개념 C',
        title: '차의 함수 인수분해로 삼차함수 완전 확정',
        formula: tex`f(x) - (x+3) = a(x-1)^2(x+3) \implies f(x) = (x+3)\big(a(x-1)^2+1\big)`,
        why: '$x=-3$이 중근이어야 하므로 $f\'(-3)=0$을 대입하는 순간 최고차항 계수 $a=-\\frac{1}{16}$이 바로 결정됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(x)=0$의 서로 다른 두 실근을 $\\alpha, \\beta$라 두고, 조건 (나)를 두 직선 $y=x-\\alpha$, $y=x-\\beta$와 $y=f(x)$의 교점 합이 $3$개임으로 해석한다.',
        tip: '$f(\\alpha)=0$이므로 $(\\alpha, 0)$은 $y=x-\\alpha$ 위의 교점, $(\\beta, 0)$은 $y=x-\\beta$ 위의 교점으로 항상 2개가 확보됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '추가 교점이 딱 1개뿐이므로 두 직선 중 하나가 $y=f(x)$에 접해야 함을 파악하고, $f(1)=4, f\'(1)=1$로부터 접선 $y=x+3$, 즉 한 근이 $-3$임을 확정한다.',
        tip: '$y = x - \\alpha$가 $y = x + 3$과 일치하므로 $\\alpha = -3$입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$f(x) = (x+3)\\{a(x-1)^2+1\\}$에서 조건 (가)에 의해 $x=-3$이 중근($f\'(-3)=0$)임을 이용해 $a=-\\frac{1}{16}$을 구하고 $f(0)$과 $p+q$를 계산한다.',
        tip: '마지막에 $f\'(0) > 1$과 다른 직선 $y=x-5$가 오직 $x=5$에서만 만나는지 검산합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '조건 (나)의 기하학적 해석',
        content: tex`
          $f(x)=0$의 서로 다른 두 실근을 $\alpha, \beta$라 하면,
          $$f(x - f(x)) = 0 \iff x - f(x) = \alpha \text{ 또는 } x - f(x) = \beta$$
          $$\iff f(x) = x - \alpha \text{ 또는 } f(x) = x - \beta$$
          이미 $x=\alpha$는 $f(x)=x-\alpha$의 근, $x=\beta$는 $f(x)=x-\beta$의 근이므로, 두 직선과 곡선 $y=f(x)$의 교점이 총 $3$개가 되려면 한 직선은 $y=f(x)$와 접하여 교점이 $2$개, 다른 직선은 교점이 $1$개여야 합니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '접선 $y=x+3$과 실근 $\\alpha = -3$ 확정',
        content: tex`
          $f(1) = 4$, $f'(1) = 1$이므로 점 $(1, 4)$에서의 접선의 방정식은
          $$y = 1(x - 1) + 4 = x + 3$$
          기울기가 $1$인 접선 $y = x + 3$이 바로 $y = x - \alpha$가 되면 교점이 $x = \alpha = -3$과 $x = 1$의 $2$개가 됩니다.<br/>
          따라서 $f(x) - (x+3) = a(x-1)^2(x+3)$이므로:
          $$f(x) = (x+3)\big(a(x-1)^2 + 1\big)$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '중근 조건으로 $a$ 확정 및 $f(0)$, $p+q$ 계산',
        content: tex`
          $f(x)=0$의 서로 다른 실근이 $2$개이려면 $a(x-1)^2 + 1 = 0$이 $x=-3$을 근으로 가져야 합니다(중근 $x=1$은 불가능).<br/>
          $x=-3$을 대입하면 $16a + 1 = 0 \implies \mathbf{a = -\dfrac{1}{16}}$.<br/>
          따라서 $f(x) = -\dfrac{1}{16}(x+3)(x^2-2x-15) = -\dfrac{1}{16}(x+3)^2(x-5)$입니다.<br/>
          검산: $f'(0) = \dfrac{21}{16} > 1$이고, $f(x) = x-5 \iff (x-5)\!\left(-\dfrac{1}{16}(x+3)^2 - 1\right)=0$은 $x=5$만 실근이므로 모든 조건을 완벽히 만족합니다!<br/><br/>
          $$f(0) = -\frac{1}{16}(3)^2(-5) = \frac{45}{16}$$
          $$\therefore\; p + q = 16 + 45 = 61$$
        `
      }
    ]
  },

  // =========================================================================
  // 개정 전 (2021학년도 가형 29번, 나형 30번)
  // =========================================================================
  {
    id: '2021-ga-29',
    year: 2021,
    era: 'pre',
    track: '가형',
    number: 29,
    subject: '확률과 통계',
    title: '검은 모자 6개·흰 모자 6개 조건부 분배 (중복조합)',
    difficulty: '최상 · 개정 전 29번 킬러',
    statement: tex`
      <p>네 명의 학생 $\mathrm{A, B, C, D}$에게 검은색 모자 $6$개와 흰색 모자 $6$개를 다음 규칙에 따라 남김없이 나누어 주는 경우의 수를 구하시오. (단, 같은 색 모자끼리는 서로 구별하지 않는다.) [4점]</p>
      <div class="condition-box">
        <p>(가) 각 학생은 $1$개 이상의 모자를 받는다.</p>
        <p>(나) 학생 $\mathrm{A}$가 받는 검은색 모자의 개수는 $4$개 이상이다.</p>
        <p>(다) 흰색 모자보다 검은색 모자를 더 많이 받는 학생은 $\mathrm{A}$를 포함하여 $2$명뿐이다.</p>
      </div>
    `,
    choices: null,
    answer: '201',
    acceptedAnswers: ['201'],
    answerDisplay: '201',
    concepts: [
      {
        code: '개념 A',
        title: '검은 모자 분배를 먼저 확정해 경우의 수 압축',
        formula: tex`b_A \ge 4,\quad b_A + b_B + b_C + b_D = 6 \implies b_A \in \{4, 5\}`,
        why: 'A 외에 검은 모자가 더 많은 학생이 1명 더 있어야 하므로 $b_A=6$은 불가능하고, $b_A=5$ 또는 $b_A=4$ 딱 두 가지뿐입니다!'
      },
      {
        code: '개념 B',
        title: '대칭성을 이용한 대표 학생(B) 지정 ($\\times 3$)',
        formula: tex`\text{B, C, D 중 검은 모자가 더 많은 1명을 B로 고정} \implies \text{마지막에 } \times 3`,
        why: 'B, C, D는 동등하므로 조건 (다)의 두 번째 학생을 B로 고정해 풀고 3을 곱하면 계산이 1/3로 줄어듭니다.'
      },
      {
        code: '개념 C',
        title: '흰 모자 하한/상한 조건을 중복조합으로 처리',
        formula: tex`w_A < b_A,\; w_B < b_B,\; w_C \ge \max(1, b_C),\; w_D \ge \max(1, b_D)`,
        why: 'C, D는 흰 모자를 검은 모자 이상 받으면서 총합 1개 이상이어야 하므로 하한 조건을 미리 지급하고 중복조합으로 셉니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: 'B, C, D 중 검은 모자가 더 많은 학생을 B로 고정($\\times 3$)하고, 검은 모자 분배 $(b_A, b_B, b_C, b_D)$의 가능한 패턴을 모두 적는다.',
        tip: 'B가 검은 모자를 최소 1개 받아야 하므로 $(b_A, b_B, b_C, b_D)$ 패턴은 $(5,1,0,0)$, $(4,2,0,0)$, $(4,1,1,0)$, $(4,1,0,1)$의 딱 4가지뿐입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '각 패턴마다 흰 모자 $6$개를 $w_A < b_A$, $w_B < b_B$, $w_C \\ge \\max(1, b_C)$, $w_D \\ge \\max(1, b_D)$ 조건에 맞게 분배하는 경우의 수를 구한다.',
        tip: '상한 조건 $w_A < b_A$는 전체에서 $w_A \\ge b_A$인 경우를 빼는 여사건으로 처리하면 깔끔합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '모든 패턴의 경우의 수를 합산한 뒤, B 대신 C·D가 선택되는 경우를 반영해 $3$을 곱한다.',
        tip: '$(4,1,1,0)$과 $(4,1,0,1)$은 서로 대칭이라 경우의 수가 완전히 같습니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: 'B를 지정하고 검은 모자 분배 패턴 4가지 정리',
        content: tex`
          B, C, D 중 검은 모자를 흰 모자보다 더 많이 받는 $1$명을 <strong>B</strong>로 고정합니다(마지막에 $\times 3$).<br/>
          $b_A \ge 4$, $b_B \ge 1$이고 합이 $6$이므로 가능한 $(b_A, b_B, b_C, b_D)$는:<br/>
          1) $(5, 1, 0, 0)$<br/>
          2) $(4, 2, 0, 0)$<br/>
          3) $(4, 1, 1, 0)$ 또는 $(4, 1, 0, 1)$ (대칭, 2가지)
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '각 패턴별 흰 모자 6개 분배 경우의 수',
        content: tex`
          • <strong>[패턴 1] $(b_A, b_B, b_C, b_D) = (5, 1, 0, 0)$</strong>:<br/>
          $w_B = 0$, $w_A \le 4$, $w_C \ge 1$, $w_D \ge 1$ ($w_A+w_C+w_D=6$).<br/>
          C, D에 1개씩 미리 주면 $w_A + w_C' + w_D' = 4$ (이때 $w_A \le 4$ 자동 만족!):
          $$ {}_3\mathrm{H}_4 = {}_6\mathrm{C}_4 = \mathbf{15}$$<br/>
          • <strong>[패턴 2] $(b_A, b_B, b_C, b_D) = (4, 2, 0, 0)$</strong>:<br/>
          $w_A \le 3$, $w_B \le 1$, $w_C \ge 1$, $w_D \ge 1$. C, D에 1개씩 미리 주면 $w_A + w_B + w_C' + w_D' = 4$.<br/>
          - $w_B = 0$: $w_A+w_C'+w_D'=4$에서 $w_A=4$ (1가지) 제외 $\implies {}_3\mathrm{H}_4 - 1 = 15 - 1 = 14$<br/>
          - $w_B = 1$: $w_A+w_C'+w_D'=3$ ($w_A \le 3$ 자동 만족) $\implies {}_3\mathrm{H}_3 = 10$<br/>
          소계: $14 + 10 = \mathbf{24}$.<br/><br/>
          • <strong>[패턴 3] $(b_A, b_B, b_C, b_D) = (4, 1, 1, 0)$</strong>:<br/>
          $w_B = 0$, $w_A \le 3$, $w_C \ge 1$, $w_D \ge 1$. C, D에 1개씩 미리 주면 $w_A + w_C' + w_D' = 4$ ($w_A \le 3$):<br/>
          $ {}_3\mathrm{H}_4 - 1 = 15 - 1 = \mathbf{14}$.<br/>
          $(4, 1, 0, 1)$도 대칭으로 $\mathbf{14}$가지.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '최종 경우의 수 계산',
        content: tex`
          B를 고정했을 때의 총합은 $15 + 24 + 14 + 14 = 67$가지입니다.<br/>
          B, C, D 중 $1$명을 고르는 경우 $3$을 곱하면:
          $$\therefore\; 67 \times 3 = 201$$
        `
      }
    ]
  },

  {
    id: '2021-na-30',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 30,
    subject: '미적분Ⅰ',
    title: '절댓값 함수와 구간 경계에서의 실수 전체 미분가능성',
    difficulty: '최상 · 개정 전 30번 킬러',
    statement: tex`
      <p>함수 $f(x)$는 최고차항의 계수가 $1$인 삼차함수이고, 함수 $g(x)$는 일차함수이다. 함수 $h(x)$를</p>
      <div class="condition-box">
        $$h(x) = \begin{cases} |f(x) - g(x)| & (x < 1) \\[4pt] f(x) + g(x) & (x \ge 1) \end{cases}$$
      </div>
      <p>이라 하자. 함수 $h(x)$가 실수 전체의 집합에서 미분가능하고 $h(0) = 0$, $h(2) = 5$일 때, $h(4)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '39',
    acceptedAnswers: ['39'],
    answerDisplay: '39',
    concepts: [
      {
        code: '개념 A',
        title: '절댓값 함수 $|q(x)|$가 $q(0)=0$에서 미분가능할 조건',
        formula: tex`q(0)=0,\; |q(x)|\text{가 }x=0\text{에서 미분가능} \implies q'(0)=0 \implies q(x)=x^2(x-c)`,
        why: '절댓값 안의 함수가 $x$축을 뚫으면 뾰족점이 생기므로, $x=0$에서 반드시 접해야(중근) 합니다.'
      },
      {
        code: '개념 B',
        title: '구간 $x<1$ 전체에서 뾰족점이 없을 조건 ($c \\ge 1$)',
        formula: tex`x < 1\text{에서 부호 변화 없음} \implies c \ge 1 \text{ (또는 } c=0\text{)}`,
        why: '$x < 1$ 구간에서 $f(x)-g(x)$가 부호를 한 번도 바꾸지 않아야 하므로 절댓값이 하나의 부호($+$ 또는 $-$)로 통째로 벗겨집니다.'
      },
      {
        code: '개념 C',
        title: '경계점 $x=1$에서의 연속·미분가능 연립',
        formula: tex`g(1)-f(1) = f(1)+g(1),\quad g'(1)-f'(1) = f'(1)+g'(1) \implies f(1)=f'(1)=0`,
        why: '절댓값이 마이너스로 벗겨지면 좌우 식에서 $g(1), g\'(1)$이 양변에서 사라지면서 $f(1)=0, f\'(1)=0$이라는 엄청난 조건이 튀어나옵니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '$h(0)=0$과 $x<1$에서의 미분가능성으로부터 $f(x)-g(x) = x^2(x-c)$ ($c \\ge 1$ 또는 $c=0$)임을 도출한다.',
        tip: '$c < 1$ ($c \\neq 0$)이면 $x=c < 1$에서 뾰족점이 생겨 미분불가능합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '$c \\ge 1$일 때 $x<1$에서 $h(x)=g(x)-f(x)$임을 확인하고, $x=1$의 연속·미분가능 조건으로 $f(1)=0, f\'(1)=0$을 얻는다.',
        tip: '$c=0$인 경우($h(x)=g(x)-f(x)$ for $x<0$, $f(x)-g(x)$ for $0\\le x<1$)는 $x=1$에서 $g(1)=g\'(1)=0$이 되어 일차함수 조건에 모순입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$f(x)=(x-1)^2(x-p)$와 $f(x)-g(x)=x^2(x-c)$에서 $g(x)$가 일차함수임을 이용해 $g(x)$를 $p$로 표현하고, $h(2)=5$로 $p$를 구해 $h(4)$를 계산한다.',
        tip: '$g(x) = f(x) - x^2(x-c)$에서 이차항 계수가 $0$이 되어야 일차함수입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '$f(x) - g(x)$의 인수분해 형태 확정',
        content: tex`
          $q(x) = f(x) - g(x)$라 두면 최고차항의 계수가 $1$인 삼차함수이고, $h(0)=|q(0)|=0$이며 $x=0$에서 미분가능하므로 $q(0)=q'(0)=0$입니다.<br/>
          따라서 $q(x) = x^2(x-c)$로 둘 수 있습니다.<br/>
          $x < 1$ 전체에서 $|q(x)|$가 미분가능하려면 $x < 1$에서 $q(x)$가 $x$축을 뚫고 지나가는 점($c \neq 0$)이 없어야 하므로 $c \ge 1$ 또는 $c = 0$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '$x=1$ 미분가능성으로 $f(1)=f\'(1)=0$ 도출',
        content: tex`
          • 만약 $c = 0$이면 $0 \le x < 1$에서 $q(x)=x^3 \ge 0$이므로 $h(x)=f(x)-g(x)$. $x=1$에서 $f(1)-g(1)=f(1)+g(1)$ 및 $f'(1)-g'(1)=f'(1)+g'(1) \implies g(1)=g'(1)=0$이 되어 $g(x)\equiv 0$ (일차함수 모순).<br/>
          • 따라서 <strong>$c \ge 1$</strong>이고, $x < 1$에서 $q(x) \le 0$이므로 $h(x) = g(x) - f(x)$입니다.<br/>
          이제 $x=1$에서의 연속성과 미분가능성에 의해:
          $$g(1) - f(1) = f(1) + g(1) \implies f(1) = 0$$
          $$g'(1) - f'(1) = f'(1) + g'(1) \implies f'(1) = 0$$
          따라서 $f(x) = (x-1)^2(x-p)$입니다!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$p$ 결정 및 $h(4)$ 계산',
        content: tex`
          $f(x) = (x^2-2x+1)(x-p) = x^3 - (p+2)x^2 + (2p+1)x - p$이고,<br/>
          $g(x) = f(x) - x^2(x-c) = (c - p - 2)x^2 + (2p+1)x - p$가 일차함수이므로 $c = p + 2$, 즉
          $$g(x) = (2p+1)x - p$$
          조건 $h(2) = f(2) + g(2) = 5$를 대입하면:
          $$(2-p) + \big(2(2p+1) - p\big) = 2p + 4 = 5 \implies \mathbf{p = \frac{1}{2}}$$
          (이때 $c = p+2 = \dfrac{5}{2} \ge 1$로 조건 완벽 만족!)<br/><br/>
          따라서 $f(x) = (x-1)^2\!\left(x-\dfrac{1}{2}\right)$, $g(x) = 2x - \dfrac{1}{2}$이고:
          $$h(4) = f(4) + g(4) = 9\left(\frac{7}{2}\right) + \left(8 - \frac{1}{2}\right) = \frac{63}{2} + \frac{15}{2} = \frac{78}{2} = 39$$
        `
      }
    ]
  }
];
