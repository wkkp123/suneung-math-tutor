const tex = String.raw;

export const GOAL_ALGEBRA_PROBLEMS = [
  {
    id: '2025-common-20',
    year: 2025,
    era: 'post',
    track: '공통',
    number: 20,
    subject: '대수',
    title: '지수곡선 교점 $k$와 합성함수 항등식 $f(f(x))=3x$',
    difficulty: '상 · 대수 지수함수 준킬러',
    statement: tex`
      <p>곡선 $y = \left(\dfrac{1}{5}\right)^{x-3}$과 직선 $y=x$가 만나는 점의 $x$좌표를 $k$라 하자.</p>
      <div class="condition-box">
        <p>실수 전체의 집합에서 정의된 함수 $f(x)$가 $k$보다 큰 모든 실수 $x$에 대하여 $f(x) = \left(\dfrac{1}{5}\right)^{x-3}$이고, $f(f(x)) = 3x$를 만족시킨다.</p>
      </div>
      <p>$f\!\left(\dfrac{1}{k^3 \times 5^{3k}}\right)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '36',
    acceptedAnswers: ['36'],
    answerDisplay: '36',
    concepts: [
      {
        code: '개념 A',
        title: '교점 방정식을 지수식으로 정리해 상수 덩어리 발견',
        formula: tex`\left(\frac{1}{5}\right)^{k-3} = k \iff 5^{3-k} = k \iff k \cdot 5^k = 5^3 = 125`,
        why: '초월방정식에서 $k$의 정확한 값을 구할 수 없으므로, $k \\cdot 5^k$ 덩어리를 상수 $125$로 바꾸는 것이 핵심입니다.'
      },
      {
        code: '개념 B',
        title: '구하는 입력값을 $f(c)$ 형태로 역변환 후 $f(f(c))=3c$ 적용',
        formula: tex`\frac{1}{k^3 \cdot 5^{3k}} = \frac{1}{(k\cdot 5^k)^3} = 5^{-9} = \left(\frac{1}{5}\right)^{12-3} = f(12)`,
        why: '입력값 자체가 $f(12)$와 똑같으므로, 구하는 값은 $f(f(12)) = 3 \\times 12 = 36$으로 즉시 풀립니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '교점 조건 $(\\frac{1}{5})^{k-3} = k$의 양변에 $5^k$를 곱해 $k \\cdot 5^k = 5^3$을 얻는다.',
        tip: '$k$를 직접 구하려 하지 말고 $k \\cdot 5^k$가 문제의 분모 $k^3 \\cdot 5^{3k}$와 똑같은 모양임을 눈치채세요!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$\\frac{1}{k^3 \\cdot 5^{3k}} = 5^{-9} = f(12)$임을 확인하고, $12 > k$이므로 $f(f(12)) = 3 \\times 12 = 36$을 계산한다.',
        tip: '$k$는 $x=2$에서 $5 > 2$, $x=3$에서 $1 < 3$이므로 $2 < k < 3 < 12$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '교점 조건에서 $k \\cdot 5^k = 5^3$ 도출',
        content: tex`
          $y = \left(\dfrac{1}{5}\right)^{x-3}$과 $y=x$의 교점 $x=k$에서:
          $$\left(\frac{1}{5}\right)^{k-3} = k \implies 5^{3-k} = k \implies \mathbf{k \cdot 5^k = 5^3}$$
          참고로 $x=3$일 때 $\left(\frac{1}{5}\right)^0 = 1 < 3$이므로 $k < 3$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '입력값을 $f(12)$로 변환 후 $f(f(12))$ 계산',
        content: tex`
          $$\frac{1}{k^3 \times 5^{3k}} = \frac{1}{(k \cdot 5^k)^3} = \frac{1}{(5^3)^3} = 5^{-9} = \left(\frac{1}{5}\right)^{12 - 3} = f(12)$$
          $12 > 3 > k$이므로 조건 $f(f(x)) = 3x$에 $x = 12$를 적용할 수 있습니다.<br/>
          $$\therefore\; f\!\left(\frac{1}{k^3 \times 5^{3k}}\right) = f(f(12)) = 3 \times 12 = 36$$
        `
      }
    ]
  },

  {
    id: '2024-common-11',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 11,
    subject: '대수',
    title: '등차수열 $|a_6|=a_8$ 대칭과 부분분수 망원급수',
    difficulty: '상 · 대수 수열 준킬러',
    statement: tex`
      <p>공차가 $0$이 아닌 등차수열 $\{a_n\}$에 대하여</p>
      <div class="condition-box">
        $$|a_6| = a_8, \qquad \sum_{k=1}^{5} \frac{1}{a_k a_{k+1}} = \frac{5}{96}$$
      </div>
      <p>일 때, $\displaystyle\sum_{k=1}^{15} a_k$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '60' },
      { label: '②', value: '2', text: '65' },
      { label: '③', value: '3', text: '70' },
      { label: '④', value: '4', text: '75' },
      { label: '⑤', value: '5', text: '80' }
    ],
    answer: '1',
    acceptedAnswers: ['1', '①', '60'],
    answerDisplay: '① 60',
    concepts: [
      {
        code: '개념 A',
        title: '등차수열의 대칭성: $|a_6|=a_8$ ($d \\neq 0$) $\\implies a_7 = 0$',
        formula: tex`a_6 + a_8 = 0 \implies 2a_7 = 0 \implies a_7 = 0,\; a_n = (n-7)d\; (d > 0)`,
        why: '공차가 $0$이 아니므로 $a_6 \\neq a_8$, 따라서 반드시 부호가 반대($a_6 = -a_8$)이고 가운데 항 $a_7 = 0$입니다!'
      },
      {
        code: '개념 B',
        title: '부분분수 분해(망원합)와 등차수열의 대칭 합',
        formula: tex`\sum_{k=1}^{5}\frac{1}{a_k a_{k+1}} = \frac{1}{d}\!\left(\frac{1}{a_1} - \frac{1}{a_6}\right), \qquad \sum_{k=1}^{15} a_k = 15 a_8`,
        why: '항들이 $a_7=0$을 중심으로 대칭이므로 $15$항까지의 합은 가운데 항 $a_8$의 $15$배입니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$|a_6|=a_8$ ($d \\neq 0$)에서 $a_6 = -a_8$, 즉 $a_7 = 0$과 $a_n = (n-7)d$ ($d>0$)를 얻는다.',
        tip: '$a_8 = |a_6| \\ge 0$이고 $a_7=0$이므로 공차 $d = a_8 - a_7 > 0$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '부분분수 합 $\\frac{1}{d}(\\frac{1}{a_1}-\\frac{1}{a_6}) = \\frac{5}{96}$에 $a_1=-6d, a_6=-d$를 대입해 $d=4$를 구한다.',
        tip: '중간 항들이 전부 소거되어 처음과 끝 항만 남습니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '등차중항 성질로 $\\sum_{k=1}^{15} a_k = 15 a_8 = 15d$를 계산한다.',
        tip: '$a_8 = d = 4$이므로 $15 \\times 4 = 60$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$a_7 = 0$과 일반항 $a_n = (n-7)d$ 확정',
        content: tex`
          $d \neq 0$이므로 $a_6 \neq a_8$입니다. 따라서 $|a_6| = a_8$이려면 $a_6 = -a_8$ ($a_8 > 0$)이어야 합니다.<br/>
          등차중항에 의해 $a_6 + a_8 = 2a_7 = 0 \implies \mathbf{a_7 = 0}$.<br/>
          따라서 $a_n = (n - 7)d$ ($d > 0$)입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '부분분수로 공차 $d = 4$ 구하기',
        content: tex`
          $a_{k+1} - a_k = d$이므로 부분분수로 분해하면:
          $$\sum_{k=1}^{5} \frac{1}{a_k a_{k+1}} = \frac{1}{d}\sum_{k=1}^{5}\left(\frac{1}{a_k} - \frac{1}{a_{k+1}}\right) = \frac{1}{d}\left(\frac{1}{a_1} - \frac{1}{a_6}\right)$$
          $a_1 = -6d$, $a_6 = -d$를 대입하면:
          $$\frac{1}{d}\left(-\frac{1}{6d} + \frac{1}{d}\right) = \frac{5}{6d^2} = \frac{5}{96} \implies d^2 = 16 \implies \mathbf{d = 4}$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '제15항까지의 합 계산',
        content: tex`
          $$\sum_{k=1}^{15} a_k = 15 \cdot a_8 = 15 \cdot d = 15 \times 4 = 60 \quad \text{(①)}$$
        `
      }
    ]
  },

  {
    id: '2023-06-common-12',
    year: 2023,
    era: 'post',
    track: '6월 모평',
    number: 12,
    subject: '대수',
    title: '등차수열의 부호 전환점과 절댓값 합 등식',
    difficulty: '상 · 대수 수열 준킬러',
    statement: tex`
      <p>공차가 $3$인 등차수열 $\{a_n\}$이 다음 조건을 만족시킬 때, $a_{10}$의 값은? [4점]</p>
      <div class="condition-box">
        <p>(가) $a_5 \times a_7 < 0$</p>
        <p>(나) $\displaystyle\sum_{k=1}^{6} |a_{k+6}| = 6 + \sum_{k=1}^{6} |a_{2k}|$</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{21}{2}$' },
      { label: '②', value: '2', text: '11' },
      { label: '③', value: '3', text: '$\\dfrac{23}{2}$' },
      { label: '④', value: '4', text: '12' },
      { label: '⑤', value: '5', text: '$\\dfrac{25}{2}$' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '23/2'],
    answerDisplay: '③ 23/2',
    concepts: [
      {
        code: '개념 A',
        title: '부호 전환점 $a_6$을 기준 변수로 설정',
        formula: tex`d=3 > 0,\; a_5 a_7 < 0 \implies a_5 < 0 < a_7 \implies -3 < a_6 < 3`,
        why: '$a_1$ 대신 경계 항 $a_6$을 기준으로 두면 $a_7$ 이상은 전부 양수, $a_5$ 이하는 전부 음수로 절댓값이 한 번에 벗겨집니다!'
      },
      {
        code: '개념 B',
        title: '절댓값 방정식 $5a_6 + 3 = |a_6|$의 부호별 풀이',
        formula: tex`a_6 \ge 0 \implies 4a_6 = -3 \text{ (모순)}, \qquad a_6 < 0 \implies 6a_6 = -3 \implies a_6 = -\frac{1}{2}`,
        why: '좌변과 우변에서 공통 항 $a_8, a_{10}, a_{12}$를 미리 지우면 계산이 절반으로 줄어듭니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가)에서 $a_5 < 0 < a_7$임을 확인하고, $a_6$만 부호가 미정인 상태($-3 < a_6 < 3$)로 모든 항의 부호를 확정한다.',
        tip: '$a_7, a_8, \\dots, a_{12}$는 모두 양수이고, $a_2, a_4$는 모두 음수입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '조건 (나) 양변에서 공통된 $a_8, a_{10}, a_{12}$를 소거하고 남은 항을 $a_6$으로 정리해 $a_6 = -\\frac{1}{2}$을 구한다.',
        tip: '양변 소거를 먼저 하면 $|a_7|+|a_9|+|a_{11}| = 6 + |a_2|+|a_4|+|a_6|$만 남아 암산도 가능합니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$a_{10} = a_6 + 4d = -\\frac{1}{2} + 12$를 계산한다.',
        tip: '공차 $d=3$을 $4$번 더합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '각 항의 부호 확정',
        content: tex`
          공차가 $3 > 0$이고 $a_5 a_7 < 0$이므로 $a_5 < 0 < a_7$입니다.<br/>
          따라서 $a_2, a_4 < 0$이고, $a_7, a_8, a_9, a_{10}, a_{11}, a_{12} > 0$이며, $-3 < a_6 < 3$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '공통 항 소거 후 $a_6$ 구하기',
        content: tex`
          조건 (나)의 좌변은 $a_7 + a_8 + a_9 + a_{10} + a_{11} + a_{12}$, 우변은 $6 - a_2 - a_4 + |a_6| + a_8 + a_{10} + a_{12}$입니다.<br/>
          양변에서 $a_8 + a_{10} + a_{12}$를 소거하면:
          $$a_7 + a_9 + a_{11} = 6 - a_2 - a_4 + |a_6|$$
          모든 항을 $a_6$으로 나타내면 좌변 $= 3a_6 + 3(1+3+5) = 3a_6 + 27$, 우변 $= 6 - (a_6-12) - (a_6-6) + |a_6| = 24 - 2a_6 + |a_6|$.<br/>
          $$5a_6 + 3 = |a_6|$$
          • $a_6 \ge 0$이면 $4a_6 = -3$ (모순)<br/>
          • $a_6 < 0$이면 $6a_6 = -3 \implies \mathbf{a_6 = -\dfrac{1}{2}}$ (범위 $-3 < a_6 < 3$ 만족!)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '$a_{10}$ 계산',
        content: tex`
          $$a_{10} = a_6 + 4 \times 3 = -\frac{1}{2} + 12 = \frac{23}{2} \quad \text{(③)}$$
        `
      }
    ]
  },

  {
    id: '2023-06-common-15',
    year: 2023,
    era: 'post',
    track: '6월 모평',
    number: 15,
    subject: '대수',
    title: '분수 점화식의 주기성 발견과 $a_{22}=0$이 되는 자연수 $k$',
    difficulty: '최상 · 대수 수열 15번 킬러',
    statement: tex`
      <p>자연수 $k$에 대하여 다음 조건을 만족시키는 수열 $\{a_n\}$이 있다.</p>
      <div class="condition-box">
        <p>$a_1 = 0$이고, 모든 자연수 $n$에 대하여
        $$a_{n+1} = \begin{cases} a_n + \dfrac{1}{k+1} & (a_n \le 0) \\[6pt] a_n - \dfrac{1}{k} & (a_n > 0) \end{cases}$$
        이다.</p>
      </div>
      <p>$a_{22} = 0$이 되도록 하는 모든 자연수 $k$의 값의 합을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '14',
    acceptedAnswers: ['14'],
    answerDisplay: '14',
    concepts: [
      {
        code: '개념 A',
        title: '통분과 한 번의 왕복으로 주기 $2k+1$ 발견하기',
        formula: tex`a_1=0 \to +\frac{1}{k+1} \to -\frac{1}{k(k+1)} \to +\frac{k-1}{k(k+1)} \to -\frac{2}{k(k+1)} \to \cdots`,
        why: '양수일 때 $-\\frac{1}{k}$, 음수일 때 $+\\frac{1}{k+1}$을 더하면 두 번마다 $-\\frac{1}{k(k+1)}$씩 내려가다가 정확히 $2k+1$칸 만에 $0$으로 돌아옵니다!'
      },
      {
        code: '개념 B',
        title: '주기 $2k+1$의 약수 조건: $(2k+1) \\mid (22 - 1)$',
        formula: tex`a_{22} = 0 \iff (2k+1) \mid 21 \implies 2k+1 \in \{3, 7, 21\}`,
        why: '$a_1 = 0$이므로 $a_{22} = 0$이 되려면 $22 - 1 = 21$이 주기 $2k+1$의 배수여야 합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$a_1 = 0$에서 출발해 몇 항을 직접 나열하면서, $2$칸마다 $-\\frac{1}{k(k+1)}$씩 변하는 규칙을 발견한다.',
        tip: '$k=1, 2$ 같은 작은 자연수를 넣어 실험해보면 규칙이 눈앞에 바로 보입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '처음으로 다시 $0$이 되는 항이 $a_{2k+2} = 0$, 즉 수열의 주기가 $2k+1$임을 확인한다.',
        tip: '총 $+\\frac{1}{k+1}$을 $(k+1)$번, $-\\frac{1}{k}$을 $k$번 쓰면 합이 정확히 $1 - 1 = 0$이 됩니다! 총 횟수는 $(k+1)+k = 2k+1$회!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$21$의 양의 약수 중 $3$ 이상인 홀수 $2k+1 \\in \\{3, 7, 21\\}$에서 $k$를 모두 구해 더한다.',
        tip: '$k = 1, 3, 10$의 합은 $14$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '초반 항 나열 및 변화 규칙 파악',
        content: tex`
          $a_1 = 0$에서 출발하면:<br/>
          • $a_2 = \dfrac{1}{k+1} > 0$<br/>
          • $a_3 = \dfrac{1}{k+1} - \dfrac{1}{k} = -\dfrac{1}{k(k+1)} < 0$<br/>
          • $a_4 = -\dfrac{1}{k(k+1)} + \dfrac{1}{k+1} = \dfrac{k-1}{k(k+1)}$<br/>
          즉, $a_{2m+1} = -\dfrac{m}{k(k+1)}$ ($m=1, 2, \dots, k-1$)로 음수 항이 $2$칸마다 $-\dfrac{1}{k(k+1)}$씩 줄어들고, $a_{2m} = \dfrac{k+1-m}{k(k+1)}$로 양수 항도 내려옵니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '주기 $2k+1$ 확정',
        content: tex`
          $m = k$일 때 $a_{2k} = \dfrac{1}{k(k+1)} > 0 \implies a_{2k+1} = -\dfrac{1}{k+1} < 0 \implies \mathbf{a_{2k+2} = 0}$!<br/>
          (다르게 보면, $+\frac{1}{k+1}$을 $p$번, $-\frac{1}{k}$을 $q$번 더해 $0$이 되려면 $\frac{p}{k+1}=\frac{q}{k}$이고 $k, k+1$은 서로소이므로 최소 주기는 $p=k+1, q=k$, 즉 $p+q = 2k+1$입니다!)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '약수 조건으로 모든 자연수 $k$의 합 계산',
        content: tex`
          주기가 $2k+1$이고 $a_1=0$이므로 $a_{22}=0$이 되려면 $22 - 1 = 21$이 $2k+1$의 배수여야 합니다.<br/>
          $k$는 자연수이므로 $2k+1 \ge 3$인 $21$의 약수는 $3, 7, 21$입니다.<br/>
          • $2k+1 = 3 \implies k = 1$<br/>
          • $2k+1 = 7 \implies k = 3$<br/>
          • $2k+1 = 21 \implies k = 10$<br/>
          $$\therefore\; 1 + 3 + 10 = 14$$
        `
      }
    ]
  },

  {
    id: '2022-common-11',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 11,
    subject: '대수',
    title: '탄젠트 함수 $f(x)=\\tan ax$ 그래프와 정삼각형 넓이',
    difficulty: '상 · 대수 삼각함수 준킬러',
    statement: tex`
      <p>양수 $a$에 대하여 열린구간 $\left(-\dfrac{\pi}{2a},\; \dfrac{3\pi}{2a}\right)$에서 정의된 함수 $f(x) = \tan ax$가 있다.</p>
      <div class="condition-box">
        <p>원점 $\mathrm{O}$를 지나는 직선이 곡선 $y = f(x)$와 만나는 두 점을 각각 $\mathrm{A, B}$ (단, $\mathrm{A}$는 제3사분면, $\mathrm{B}$는 제1사분면)라 하고, 점 $\mathrm{A}$를 지나고 $x$축에 평행한 직선이 곡선 $y = f(x)$와 만나는 점 중 $\mathrm{A}$가 아닌 점을 $\mathrm{C}$라 하자.</p>
      </div>
      <p>삼각형 $\mathrm{ABC}$가 정삼각형일 때, 삼각형 $\mathrm{ABC}$의 넓이는? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{2\\sqrt{3}}{3}$' },
      { label: '②', value: '2', text: '$\\sqrt{3}$' },
      { label: '③', value: '3', text: '$\\dfrac{4\\sqrt{3}}{3}$' },
      { label: '④', value: '4', text: '$\\dfrac{5\\sqrt{3}}{3}$' },
      { label: '⑤', value: '5', text: '$2\\sqrt{3}$' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③'],
    answerDisplay: '③ 4√3/3',
    concepts: [
      {
        code: '개념 A',
        title: '탄젠트 함수의 원점 대칭성과 주기 $\\frac{\\pi}{a}$',
        formula: tex`\mathrm{A}(-x_1, -y_1),\; \mathrm{B}(x_1, y_1),\; \overline{\mathrm{AC}} = \text{주기} = \frac{\pi}{a}`,
        why: '원점 대칭이므로 $\\mathrm{O}$는 선분 $\\mathrm{AB}$의 중점이고, $x$축과 평행한 선분 $\\mathrm{AC}$의 길이는 정확히 한 주기 $\\frac{\\pi}{a}$입니다!'
      },
      {
        code: '개념 B',
        title: '정삼각형의 $x$좌표 비율로 $\\tan(ax_1)=1$ 도출',
        formula: tex`2x_1 = \frac{1}{2}\overline{\mathrm{AC}} = \frac{\pi}{2a} \implies x_1 = \frac{\pi}{4a} \implies y_1 = \tan\frac{\pi}{4} = 1`,
        why: '정삼각형의 꼭짓점 $\\mathrm{B}$에서 밑변 $\\mathrm{AC}$에 수선을 내리면 밑변이 이등분되므로, $\\mathrm{A}$와 $\\mathrm{B}$의 $x$좌표 차가 정확히 반주기 $\\frac{\\pi}{2a}$가 됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '원점 대칭성으로 $\\mathrm{A}(-x_1, -y_1), \\mathrm{B}(x_1, y_1)$을 두고, 주기성으로 밑변 길이 $\\overline{\\mathrm{AC}} = \\frac{\\pi}{a}$를 구한다.',
        tip: '같은 $y$좌표를 갖는 이웃한 점 $\\mathrm{A}, \\mathrm{C}$ 사이의 거리는 무조건 한 주기입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '정삼각형의 대칭성으로 $2x_1 = \\frac{1}{2}\\overline{\\mathrm{AC}} = \\frac{\\pi}{2a}$를 얻어 $x_1 = \\frac{\\pi}{4a}$와 $y_1 = \\tan\\frac{\\pi}{4} = 1$을 확정한다.',
        tip: '$a$가 얼마인지 몰라도 $a x_1 = \\frac{\\pi}{4}$로 $a$가 깔끔하게 약분됩니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '정삼각형의 높이 $2y_1 = 2$로부터 한 변의 길이 $\\frac{4}{\\sqrt{3}}$과 넓이를 계산한다.',
        tip: '높이가 $h$인 정삼각형의 넓이는 $\\frac{h^2}{\\sqrt{3}}$ 공식으로 바로 나옵니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '대칭성과 주기성으로 좌표 설정',
        content: tex`
          $f(x) = \tan ax$는 원점 대칭이고 주기가 $\dfrac{\pi}{a}$입니다.<br/>
          $\mathrm{B}(x_1, y_1)$ ($x_1 > 0$)이라 하면 원점 대칭에 의해 $\mathrm{A}(-x_1, -y_1)$이고, $\mathrm{C}$는 $\mathrm{A}$에서 $x$축 방향으로 한 주기 이동한 점이므로 $\overline{\mathrm{AC}} = \dfrac{\pi}{a}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$x_1 = \\frac{\\pi}{4a}$ 및 높이 $2$ 확정',
        content: tex`
          $\triangle\mathrm{ABC}$가 정삼각형이고 밑변 $\mathrm{AC}$가 $x$축과 평행하므로, $\mathrm{A}$에서 $\mathrm{B}$까지의 가로 거리는 밑변의 절반입니다:
          $$x_1 - (-x_1) = 2x_1 = \frac{1}{2}\overline{\mathrm{AC}} = \frac{\pi}{2a} \implies x_1 = \frac{\pi}{4a}$$
          따라서 $y_1 = \tan(a x_1) = \tan\dfrac{\pi}{4} = 1$이고, 정삼각형의 높이는 $y_1 - (-y_1) = \mathbf{2}$입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '정삼각형의 넓이 계산',
        content: tex`
          높이가 $2$인 정삼각형의 한 변의 길이는 $s = \dfrac{2}{\sqrt{3}/2} = \dfrac{4}{\sqrt{3}}$이므로,
          $$\text{넓이} = \frac{1}{2} \times \frac{4}{\sqrt{3}} \times 2 = \frac{4}{\sqrt{3}} = \frac{4\sqrt{3}}{3} \quad \text{(③)}$$
        `
      }
    ]
  },

  {
    id: '2022-09-common-13',
    year: 2022,
    era: 'post',
    track: '9월 모평',
    number: 13,
    subject: '대수',
    title: '등차수열 대칭 $|a_m|=|a_{m+3}|$과 부분합 하한 조건',
    difficulty: '상 · 대수 수열 준킬러',
    statement: tex`
      <p>첫째항이 $-45$이고 공차가 자연수 $d$인 등차수열 $\{a_n\}$이 다음 조건을 만족시키도록 하는 모든 자연수 $d$의 값의 합을 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) $|a_m| = |a_{m+3}|$인 자연수 $m$이 존재한다.</p>
        <p>(나) 모든 자연수 $n$에 대하여 $\displaystyle\sum_{k=1}^{n} a_k > -100$이다.</p>
      </div>
    `,
    choices: null,
    answer: '48',
    acceptedAnswers: ['48'],
    answerDisplay: '48',
    concepts: [
      {
        code: '개념 A',
        title: '절댓값이 같은 두 항의 대칭식 $\\implies$ 약수 조건',
        formula: tex`a_m + a_{m+3} = 0 \implies -90 + (2m+1)d = 0 \implies (2m+1)d = 90`,
        why: '공차가 자연수이므로 두 항이 같을 수 없어 부호가 반대여야 하고, $90$의 약수 중 $(2m+1) \\ge 3$이 홀수인 경우만 후보가 됩니다!'
      },
      {
        code: '개념 B',
        title: '등차수열 부분합의 최솟값 = 마지막 음수 항까지의 합',
        formula: tex`\min_n S_n > -100 \iff \text{음수인 항들만 모두 더한 값} > -100`,
        why: '음수 항을 더할 때는 합이 줄어들고 양수 항부터 다시 커지므로, 음수 항들의 총합만 $-100$보다 크면 모든 $n$에서 조건이 성립합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가)를 $a_m + a_{m+3} = 0$으로 풀어 $(2m+1)d = 90$을 얻고, $2m+1 \\ge 3$인 $90$의 홀수 약수에서 가능한 $d$ 후보를 뽑는다.',
        tip: '$90 = 2 \\times 3^2 \\times 5$의 3 이상 홀수 약수는 $3, 5, 9, 15, 45$이므로 $d \\in \\{30, 18, 10, 6, 2\\}$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '각 $d$ 후보에 대해 음수 항들의 합이 $-100$보다 큰지 검사하여 살아남은 $d$를 모두 더한다.',
        tip: '$d$가 클수록 음수 항 개수가 적어져서 합이 커집니다! 큰 $d$부터 차례로 체크하세요.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '조건 (가)로 자연수 $d$ 후보 5개 추리기',
        content: tex`
          공차 $d > 0$이므로 $a_m < a_{m+3}$이고, $|a_m| = |a_{m+3}|$이려면 $a_m + a_{m+3} = 0$이어야 합니다.<br/>
          $$(-45 + (m-1)d) + (-45 + (m+2)d) = 0 \implies \mathbf{(2m+1)d = 90}$$
          $m$은 자연수이므로 $2m+1 \ge 3$인 홀수이고, $90$의 $3$ 이상 홀수 약수는 $3, 5, 9, 15, 45$입니다.<br/>
          따라서 가능한 $d$ 후보는 <strong>$30, 18, 10, 6, 2$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '음수 항 총합 $> -100$ 검산 및 합 계산',
        content: tex`
          • <strong>$d = 30$</strong>: 음수 항은 $-45, -15$ → 합 $= -60 > -100$ (가능!)<br/>
          • <strong>$d = 18$</strong>: 음수 항은 $-45, -27, -9$ → 합 $= -81 > -100$ (가능!)<br/>
          • <strong>$d = 10$</strong>: 음수 항은 $-45, -35, -25, -15, -5$ → 합 $= -125 < -100$ (불가능!)<br/>
          • $d = 6, 2$는 음수 항이 더 많아 합이 $-125$보다 훨씬 작으므로 불가능.<br/><br/>
          $$\therefore\; 30 + 18 = 48$$
        `
      }
    ]
  },

  {
    id: '2022-06-common-21',
    year: 2022,
    era: 'post',
    track: '6월 모평',
    number: 21,
    subject: '대수',
    title: '거듭제곱근 방정식 $(x^n-64)f(x)=0$과 중근 조건',
    difficulty: '상 · 대수 지수 21번 준킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 이차함수 $f(x)$에 대하여 다음 조건을 만족시키는 모든 자연수 $n$의 값의 합을 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 방정식 $(x^n - 64)f(x) = 0$은 서로 다른 두 실근을 갖고, 각각의 실근은 중근이다.</p>
        <p>(나) 함수 $f(x)$의 최솟값은 음의 정수이다.</p>
      </div>
    `,
    choices: null,
    answer: '24',
    acceptedAnswers: ['24'],
    answerDisplay: '24',
    concepts: [
      {
        code: '개념 A',
        title: '실수 거듭제곱근의 개수 ($n$ 짝수 vs 홀수)',
        formula: tex`x^n = 64 \;(64 > 0) \implies \begin{cases} n\text{ 짝수}: \text{실근 } 2\text{개 } (\pm 2^{6/n}) \\ n\text{ 홀수}: \text{실근 } 1\text{개 } (2^{6/n}) \end{cases}`,
        why: '각 실근이 중근이 되려면 $x^n-64=0$의 실근 2개를 이차함수 $f(x)=0$이 정확히 똑같이 가져서 짝을 맞춰줘야 합니다!'
      },
      {
        code: '개념 B',
        title: '지수 정수 조건으로 약수 찾기',
        formula: tex`f(x) = x^2 - 2^{12/n} \implies \text{최솟값 } -2^{12/n}\text{이 음의 정수} \iff n \mid 12 \;(n\text{ 짝수})`,
        why: '$2^{12/n}$이 자연수가 되려면 지수 $\\frac{12}{n}$이 자연수여야 하므로, $n$은 $12$의 짝수 약수입니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$x^n=64$가 실근 1개($n$ 홀수)일 때는 중근 2개를 만들 수 없음을 보이고, $n$이 짝수여서 $f(x)=(x-2^{6/n})(x+2^{6/n})$임을 확정한다.',
        tip: '$n$이 홀수면 $x^n-64=0$의 실근이 $1$개뿐이고, $f(x)=0$은 차수가 2라 나머지 1개의 중근을 혼자 만들려면 근이 2개 필요한데 이미 1개를 $x^n-64$와 공유해야 해서 모순입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f(x) = x^2 - 2^{12/n}$의 최솟값 $-2^{12/n}$이 음의 정수가 되도록 하는 $12$의 짝수 약수 $n$을 모두 구해 더한다.',
        tip: '$12$의 짝수 약수는 $2, 4, 6, 12$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$n$이 짝수임과 $f(x) = x^2 - 2^{12/n}$ 확정',
        content: tex`
          $x^n - 64 = 0$은 중근을 갖지 않으므로, $(x^n-64)f(x)=0$의 서로 다른 두 실근이 모두 중근이 되려면 $x^n-64=0$의 실근이 $2$개이고 이차방정식 $f(x)=0$이 정확히 그 두 실근을 가져야 합니다.<br/>
          (만약 $n$이 홀수면 $x^n=64$의 실근이 $1$개뿐이므로 이차식 $f(x)$와 곱해 서로 다른 두 중근을 만들 수 없습니다.)<br/>
          따라서 <strong>$n$은 짝수</strong>이고 두 실근은 $\pm 64^{1/n} = \pm 2^{6/n}$이므로:
          $$f(x) = (x - 2^{6/n})(x + 2^{6/n}) = x^2 - 2^{12/n}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '최솟값이 음의 정수일 조건과 $n$의 합 계산',
        content: tex`
          $f(x) = x^2 - 2^{12/n}$의 최솟값은 $x=0$일 때 $-2^{12/n}$입니다.<br/>
          이 값이 음의 정수이려면 $2^{12/n}$이 자연수, 즉 $\dfrac{12}{n}$이 자연수여야 하므로 $n$은 $12$의 양의 약수 중 짝수입니다.<br/>
          따라서 $n \in \{2, 4, 6, 12\}$이고,
          $$\therefore\; 2 + 4 + 6 + 12 = 24$$
        `
      }
    ]
  },

  {
    id: '2021-na-16',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 16,
    subject: '대수',
    title: '삼각방정식 각 변환과 대칭성을 이용한 모든 해의 합',
    difficulty: '중상 · 대수 삼각함수 준킬러',
    statement: tex`
      <p>$0 \le x < 4\pi$일 때, 방정식</p>
      <div class="condition-box">
        $$4\sin^2 x - 4\cos\!\left(\frac{\pi}{2} + x\right) - 3 = 0$$
      </div>
      <p>의 모든 해의 합은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$5\\pi$' },
      { label: '②', value: '2', text: '$6\\pi$' },
      { label: '③', value: '3', text: '$7\\pi$' },
      { label: '④', value: '4', text: '$8\\pi$' },
      { label: '⑤', value: '5', text: '$9\\pi$' }
    ],
    answer: '2',
    acceptedAnswers: ['2', '②', '6pi', '6π'],
    answerDisplay: '② 6π',
    concepts: [
      {
        code: '개념 A',
        title: '각 변환 공식 $\\cos(\\frac{\\pi}{2}+x) = -\\sin x$',
        formula: tex`\cos\!\left(\frac{\pi}{2}+x\right) = -\sin x \implies 4\sin^2 x + 4\sin x - 3 = 0`,
        why: '삼각함수의 종류를 $\\sin x$ 하나로 통일하면 평범한 이차방정식이 됩니다.'
      },
      {
        code: '개념 B',
        title: '사인 그래프의 대칭성을 이용한 근의 합 (개별 근 계산 불필요)',
        formula: tex`[0, 2\pi)\text{ 대칭축 } \frac{\pi}{2} \implies \text{합 } \pi, \qquad [2\pi, 4\pi)\text{ 대칭축 } \frac{5\pi}{2} \implies \text{합 } 5\pi`,
        why: '각 주기마다 두 근의 평균이 대칭축이므로, 근의 합은 $(2 \\times \\text{대칭축})$으로 실수 없이 바로 계산됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$\\cos(\\frac{\\pi}{2}+x)=-\\sin x$를 대입해 인수분해하고, $-1 \\le \\sin x \\le 1$ 범위에서 $\\sin x = \\frac{1}{2}$만 남긴다.',
        tip: '$\\sin x = -\\frac{3}{2}$은 범위 밖이므로 탈락합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '구간 $[0, 2\\pi)$와 $[2\\pi, 4\\pi)$에서 각각 사인 그래프 대칭축을 이용해 두 근의 합 $\\pi$와 $5\\pi$를 더한다.',
        tip: '$\\pi + 5\\pi = 6\\pi$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '각 변환 및 이차방정식 풀이',
        content: tex`
          $\cos\!\left(\dfrac{\pi}{2}+x\right) = -\sin x$이므로 방정식은:
          $$4\sin^2 x + 4\sin x - 3 = 0 \implies (2\sin x - 1)(2\sin x + 3) = 0$$
          $-1 \le \sin x \le 1$이므로 <strong>$\sin x = \dfrac{1}{2}$</strong>뿐입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '대칭성으로 $[0, 4\\pi)$ 모든 해의 합 구하기',
        content: tex`
          • $[0, 2\pi)$에서 두 근은 $x = \dfrac{\pi}{2}$ 대칭 ($\frac{\pi}{6}, \frac{5\pi}{6}$) → 합 $= 2 \times \dfrac{\pi}{2} = \pi$<br/>
          • $[2\pi, 4\pi)$에서 두 근은 $x = \dfrac{5\pi}{2}$ 대칭 ($\frac{13\pi}{6}, \frac{17\pi}{6}$) → 합 $= 2 \times \dfrac{5\pi}{2} = 5\pi$<br/><br/>
          $$\therefore\; \pi + 5\pi = 6\pi \quad \text{(②)}$$
        `
      }
    ]
  },

  {
    id: '2021-na-18',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 18,
    subject: '대수',
    title: '두 로그곡선 $\\log_a x$, $\\log_{4a} x$와 가로선 교점 ㄱ·ㄴ·ㄷ',
    difficulty: '상 · 대수 로그함수 준킬러',
    statement: tex`
      <p>$\dfrac{1}{4} < a < 1$인 실수 $a$에 대하여 직선 $y=1$이 두 곡선 $y=\log_a x$, $y=\log_{4a} x$와 만나는 점을 각각 $\mathrm{A, B}$라 하고, 직선 $y=-1$이 두 곡선과 만나는 점을 각각 $\mathrm{C, D}$라 하자. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4점]</p>
      <div class="condition-box">
        <p>ㄱ. 선분 $\mathrm{AB}$를 $1:4$로 외분하는 점의 좌표는 $(0, 1)$이다.</p>
        <p>ㄴ. 사각형 $\mathrm{ABCD}$가 직사각형이면 $a = \dfrac{1}{2}$이다.</p>
        <p>ㄷ. $\overline{\mathrm{AB}} < \overline{\mathrm{CD}}$이면 $\dfrac{1}{2} < a < 1$이다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: 'ㄱ' },
      { label: '②', value: '2', text: 'ㄱ, ㄴ' },
      { label: '③', value: '3', text: 'ㄱ, ㄷ' },
      { label: '④', value: '4', text: 'ㄴ, ㄷ' },
      { label: '⑤', value: '5', text: 'ㄱ, ㄴ, ㄷ' }
    ],
    answer: '2',
    acceptedAnswers: ['2', '②'],
    answerDisplay: '② ㄱ, ㄴ',
    concepts: [
      {
        code: '개념 A',
        title: '로그 방정식으로 네 교점 좌표 직접 구하기',
        formula: tex`\mathrm{A}(a, 1),\; \mathrm{B}(4a, 1),\; \mathrm{C}\!\left(\frac{1}{a}, -1\right),\; \mathrm{D}\!\left(\frac{1}{4a}, -1\right)`,
        why: '로그의 밑과 지수 정의만 쓰면 네 점의 좌표가 모두 $a$ 하나로 아주 깔끔하게 떨어집니다!'
      },
      {
        code: '개념 B',
        title: '외분점 공식 & 선분 길이 부등식 처리',
        formula: tex`\overline{\mathrm{AB}} = 3a, \qquad \overline{\mathrm{CD}} = \frac{1}{a} - \frac{1}{4a} = \frac{3}{4a}`,
        why: '좌표가 명확하므로 직사각형 조건($x_{\\mathrm{A}}=x_{\\mathrm{D}}$)과 길이 비교($3a < \\frac{3}{4a}$)를 정확히 풀 수 있습니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$y=1, -1$을 대입해 네 점 $\\mathrm{A}(a,1), \\mathrm{B}(4a,1), \\mathrm{C}(\\frac{1}{a},-1), \\mathrm{D}(\\frac{1}{4a},-1)$의 좌표를 구한다.',
        tip: '$\\frac{1}{4} < a < 1$이므로 $4a > 1$이고 $a < 1$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '외분점 공식으로 ㄱ을 확인하고, $\\mathrm{A}$와 $\\mathrm{D}$의 $x$좌표가 같을 조건($a = \\frac{1}{4a}$)으로 ㄴ을 확인한다.',
        tip: '$\\mathrm{A}$와 $\\mathrm{B}$의 $x$좌표 비가 $a : 4a = 1 : 4$이므로 원점 $(0,1)$이 정확히 $1:4$ 외분점입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$\\overline{\\mathrm{AB}} = 3a < \\frac{3}{4a} = \\overline{\\mathrm{CD}}$를 풀어 $a < \\frac{1}{2}$임을 얻어 ㄷ을 기각한다.',
        tip: '부등호 방향을 반대로 적어놓은 전형적인 ㄷ 함정입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '네 교점 좌표 구하기',
        content: tex`
          $\log_a x = 1 \implies x=a$, $\log_{4a} x = 1 \implies x=4a$이므로 $\mathrm{A}(a, 1)$, $\mathrm{B}(4a, 1)$.<br/>
          $\log_a x = -1 \implies x=\frac{1}{a}$, $\log_{4a} x = -1 \implies x=\frac{1}{4a}$이므로 $\mathrm{C}\!\left(\frac{1}{a}, -1\right)$, $\mathrm{D}\!\left(\frac{1}{4a}, -1\right)$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: 'ㄱ, ㄴ 판별 (모두 참)',
        content: tex`
          • <strong>ㄱ (참)</strong>: $\mathrm{A}(a, 1), \mathrm{B}(4a, 1)$을 $1:4$로 외분하는 점의 $x$좌표는 $\dfrac{1(4a)-4(a)}{1-4} = 0$, $y$좌표는 $1$이므로 $(0, 1)$.<br/>
          • <strong>ㄴ (참)</strong>: 직사각형이 되려면 $\mathrm{A}$와 $\mathrm{D}$의 $x$좌표가 같아야 하므로 $a = \dfrac{1}{4a} \implies a^2 = \dfrac{1}{4} \implies a = \dfrac{1}{2}$ ($\frac{1}{4}<a<1$).
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: 'ㄷ 판별 (거짓)',
        content: tex`
          $\overline{\mathrm{AB}} = 4a - a = 3a$, $\overline{\mathrm{CD}} = \dfrac{1}{a} - \dfrac{1}{4a} = \dfrac{3}{4a}$입니다.<br/>
          $$3a < \frac{3}{4a} \implies 4a^2 < 1 \implies \frac{1}{4} < a < \frac{1}{2}$$
          따라서 $\dfrac{1}{2} < a < 1$은 거짓입니다.<br/>
          $$\therefore\; \text{정답은 ② (ㄱ, ㄴ)}$$
        `
      }
    ]
  },

  {
    id: '2021-na-28',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 28,
    subject: '대수',
    title: '사인법칙과 코사인법칙 연립으로 삼각형 변의 곱 구하기',
    difficulty: '중상 · 대수 삼각함수 준킬러',
    statement: tex`
      <p>삼각형 $\mathrm{ABC}$에서 $\overline{\mathrm{AB}} = 3k$, $\overline{\mathrm{AC}} = k$이고 $\angle\mathrm{A} = \dfrac{\pi}{3}$이다.</p>
      <div class="condition-box">
        <p>삼각형 $\mathrm{ABC}$의 외접원의 반지름의 길이가 $\dfrac{7\sqrt{3}}{3}$일 때, $\overline{\mathrm{AB}} \times \overline{\mathrm{AC}}$의 값을 구하시오. (단, $k > 0$) [4점]</p>
      </div>
    `,
    choices: null,
    answer: '21',
    acceptedAnswers: ['21'],
    answerDisplay: '21',
    concepts: [
      {
        code: '개념 A',
        title: '사인법칙으로 대변 $\\overline{\\mathrm{BC}}$ 길이 즉시 도출',
        formula: tex`\overline{\mathrm{BC}} = 2R\sin A = 2 \cdot \frac{7\sqrt{3}}{3} \cdot \frac{\sqrt{3}}{2} = 7`,
        why: '외접원 반지름 $R$과 각 $A$가 주어지면 마주 보는 변 $\\overline{\\mathrm{BC}}$가 1초 만에 나옵니다.'
      },
      {
        code: '개념 B',
        title: '코사인법칙으로 $k^2$ 결정',
        formula: tex`7^2 = (3k)^2 + k^2 - 2(3k)(k)\cos\frac{\pi}{3} = 7k^2 \implies k^2 = 7`,
        why: '세 변의 길이가 $k$와 숫자로 모두 갖춰졌으므로 코사인법칙 한 줄로 $k^2$이 풀립니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '사인법칙 $\\overline{\\mathrm{BC}} = 2R\\sin\\frac{\\pi}{3}$를 이용해 $\\overline{\\mathrm{BC}} = 7$을 구한다.',
        tip: '$\\sqrt{3} \\times \\sqrt{3} = 3$이 분모 $3$과 깔끔하게 약분됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '코사인법칙에 $\\overline{\\mathrm{BC}}=7$, $\\overline{\\mathrm{AB}}=3k$, $\\overline{\\mathrm{AC}}=k$를 대입해 $k^2=7$을 얻고 $\\overline{\\mathrm{AB}}\\times\\overline{\\mathrm{AC}} = 3k^2$을 구한다.',
        tip: '$k = \\sqrt{7}$을 구할 필요 없이 $k^2 = 7$을 그대로 $3k^2$에 대입하세요!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '사인법칙으로 $\\overline{\\mathrm{BC}} = 7$ 구하기',
        content: tex`
          $$\overline{\mathrm{BC}} = 2R\sin\frac{\pi}{3} = 2 \times \frac{7\sqrt{3}}{3} \times \frac{\sqrt{3}}{2} = 7$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '코사인법칙 적용 및 $\\overline{\\mathrm{AB}} \\times \\overline{\\mathrm{AC}}$ 계산',
        content: tex`
          $$7^2 = (3k)^2 + k^2 - 2(3k)(k)\cos\frac{\pi}{3} = 9k^2 + k^2 - 3k^2 = 7k^2 \implies \mathbf{k^2 = 7}$$
          $$\therefore\; \overline{\mathrm{AB}} \times \overline{\mathrm{AC}} = (3k)(k) = 3k^2 = 21$$
        `
      }
    ]
  }
];
