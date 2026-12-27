const tex = String.raw;

export const GOAL_CALC1_PROBLEMS = [
  {
    id: '2025-common-13',
    year: 2025,
    era: 'post',
    track: '공통',
    number: 13,
    subject: '미적분Ⅰ',
    title: '삼차함수와 선분 OP로 둘러싸인 두 영역의 넓이 차 $B - A$',
    difficulty: '상 · 미적분Ⅰ 정적분 준킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 삼차함수 $f(x)$가 $f(1)=0$, $f(2)=0$, $f'(0)=-7$을 만족시킨다.</p>
      <div class="condition-box">
        <p>원점 $\mathrm{O}$와 점 $\mathrm{P}(3, f(3))$을 잇는 선분 $\mathrm{OP}$가 곡선 $y=f(x)$와 다시 만나는 점을 $\mathrm{Q}$라 하자. 곡선 $y=f(x)$와 $y$축 및 선분 $\mathrm{OQ}$로 둘러싸인 영역의 넓이를 $A$, 곡선 $y=f(x)$와 선분 $\mathrm{PQ}$로 둘러싸인 영역의 넓이를 $B$라 하자.</p>
      </div>
      <p>$B - A$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{37}{4}$' },
      { label: '②', value: '2', text: '$\\dfrac{39}{4}$' },
      { label: '③', value: '3', text: '$\\dfrac{41}{4}$' },
      { label: '④', value: '4', text: '$\\dfrac{43}{4}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{45}{4}$' }
    ],
    answer: '5',
    acceptedAnswers: ['5', '⑤', '45/4'],
    answerDisplay: '⑤ 45/4',
    concepts: [
      {
        code: '개념 A',
        title: '인수정리와 미분계수로 $f(x)$ 즉시 확정',
        formula: tex`f(x) = (x-1)(x-2)(x-c),\quad f'(0) = 2 + 3c = -7 \implies c = -3`,
        why: '두 근 $1, 2$가 주어져 있으므로 미지수 $c$ 하나만 $f\'(0)=-7$로 풀면 $f(x)$가 완성됩니다.'
      },
      {
        code: '개념 B',
        title: '넓이의 차 $B - A$ = 교점 $\\mathrm{Q}$를 몰라도 되는 단일 정적분!',
        formula: tex`B - A = \int_{x_Q}^{3} (4x - f(x))\,dx - \int_{0}^{x_Q} (f(x) - 4x)\,dx = \int_{0}^{3} (4x - f(x))\,dx`,
        why: '무리수 교점 $x_Q$를 직접 구할 필요가 전혀 없습니다! 두 영역의 넓이 차는 $0$부터 $3$까지 한 번에 정적분하면 끝납니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(x)=(x-1)(x-2)(x-c)$에서 $f\'(0)=-7$을 풀어 $f(x)=x^3-7x+6$과 직선 $\\mathrm{OP}: y=4x$를 구한다.',
        tip: '$f(3) = 2 \\times 1 \\times 6 = 12$이므로 직선 $\\mathrm{OP}$는 원점과 $(3, 12)$를 지나는 $y=4x$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '교점 $\\mathrm{Q}$를 구하지 않고, $B - A = \\int_0^3 (4x - f(x))\\,dx$로 한 번에 정적분하여 답을 구한다.',
        tip: '구간 $[0, x_Q]$에서는 $f(x) > 4x$, $[x_Q, 3]$에서는 $4x > f(x)$이므로 부호가 자연스럽게 합쳐집니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$f(x)$와 직선 $\\mathrm{OP}$ 방정식 확정',
        content: tex`
          $f(x) = (x-1)(x-2)(x-c)$를 미분하여 $x=0$을 대입하면:
          $$f'(0) = (-1)(-2) + (-1)(-c) + (-2)(-c) = 2 + 3c = -7 \implies \mathbf{c = -3}$$
          따라서 $f(x) = (x-1)(x-2)(x+3) = x^3 - 7x + 6$입니다.<br/>
          $f(3) = 12$이므로 $\mathrm{P}(3, 12)$이고, 직선 $\mathrm{OP}$는 $y = 4x$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '넓이의 차 $B - A$ 한 번에 적분',
        content: tex`
          $x=0$에서 $f(0)=6 > 0$이므로 $[0, x_Q]$에서는 $f(x) \ge 4x$, $[x_Q, 3]$에서는 $4x \ge f(x)$입니다.<br/>
          $$B - A = \int_{x_Q}^{3}(4x - f(x))\,dx - \int_{0}^{x_Q}(f(x) - 4x)\,dx = \int_{0}^{3}(4x - f(x))\,dx$$
          $$= \int_{0}^{3}(-x^3 + 11x - 6)\,dx = \left[-\frac{1}{4}x^4 + \frac{11}{2}x^2 - 6x\right]_0^3 = -\frac{81}{4} + \frac{99}{2} - 18 = \frac{45}{4} \quad \text{(⑤)}$$
        `
      }
    ]
  },

  {
    id: '2024-common-10',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 10,
    subject: '미적분Ⅰ',
    title: '두 점의 속도 차와 거리 함수 $f(t)$의 증감 추론',
    difficulty: '중상 · 미적분Ⅰ 속도·거리 준킬러',
    statement: tex`
      <p>시각 $t=0$일 때 동시에 원점을 출발하여 수직선 위를 움직이는 두 점 $\mathrm{P, Q}$의 시각 $t$ ($t \ge 0$)에서의 속도가 각각</p>
      <div class="condition-box">
        $$v_1(t) = t^2 - 6t + 5, \qquad v_2(t) = 2t - 7$$
      </div>
      <p>이다. 시각 $t$에서의 두 점 $\mathrm{P, Q}$ 사이의 거리를 $f(t)$라 할 때, 함수 $f(t)$는 구간 $[0, a]$에서 증가하고, $[a, b]$에서 감소하고, $[b, \infty)$에서 증가한다. 시각 $t=a$에서 $t=b$까지 점 $\mathrm{Q}$가 움직인 거리는? (단, $0 < a < b$) [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{15}{2}$' },
      { label: '②', value: '2', text: '$\\dfrac{17}{2}$' },
      { label: '③', value: '3', text: '$\\dfrac{19}{2}$' },
      { label: '④', value: '4', text: '$\\dfrac{21}{2}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{23}{2}$' }
    ],
    answer: '2',
    acceptedAnswers: ['2', '②', '17/2'],
    answerDisplay: '② 17/2',
    concepts: [
      {
        code: '개념 A',
        title: '두 점 사이 거리 $f(t) = |x_1(t) - x_2(t)|$의 부호 확인',
        formula: tex`x_1(t) - x_2(t) = \int_0^t (v_1 - v_2)\,dt = \frac{1}{3}t(t-6)^2 \ge 0 \quad (t \ge 0)`,
        why: '위치 차 $x_1(t)-x_2(t)$가 $t \\ge 0$에서 항상 $0$ 이상이므로 절댓값이 그냥 벗겨집니다!'
      },
      {
        code: '개념 B',
        title: '점 $\\mathrm{Q}$의 이동 거리 = 속도 절댓값 정적분 (삼각형 넓이 합)',
        formula: tex`\int_2^6 |2t - 7|\,dt = \int_2^{7/2}(7-2t)\,dt + \int_{7/2}^6(2t-7)\,dt`,
        why: '일차함수 $|2t-7|$의 정적분은 직각삼각형 두 개의 넓이 합으로 5초 만에 계산됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$x_1(t)-x_2(t) = \\int_0^t (t^2-8t+12)\\,dt = \\frac{1}{3}t(t-6)^2 \\ge 0$임을 확인해 $f(t) = x_1(t)-x_2(t)$로 절댓값을 벗긴다.',
        tip: '절댓값 안이 항상 $0$ 이상인지 반드시 먼저 확인해야 합니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '$f\'(t) = t^2-8t+12 = (t-2)(t-6)$의 부호 변화로부터 $a=2, b=6$을 확정한다.',
        tip: '$[0,2]$ 양수(증가), $[2,6]$ 음수(감소), $[6,\\infty)$ 양수(증가)입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$\\int_2^6 |2t-7|\\,dt$를 $t=\\frac{7}{2}$에서 쪼개 두 삼각형 넓이의 합으로 구한다.',
        tip: '$\\frac{1}{2}\\cdot\\frac{3}{2}\\cdot 3 + \\frac{1}{2}\\cdot\\frac{5}{2}\\cdot 5 = \\frac{9}{4}+\\frac{25}{4} = \\frac{17}{2}$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '위치 차 $x_1(t) - x_2(t) \\ge 0$ 확인',
        content: tex`
          $v_1(t) - v_2(t) = (t^2 - 6t + 5) - (2t - 7) = t^2 - 8t + 12$이므로:
          $$x_1(t) - x_2(t) = \int_0^t (s^2 - 8s + 12)\,ds = \frac{1}{3}t^3 - 4t^2 + 12t = \frac{1}{3}t(t-6)^2 \ge 0 \quad (t \ge 0)$$
          따라서 $f(t) = |x_1(t) - x_2(t)| = x_1(t) - x_2(t)$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '$a=2, b=6$ 확정',
        content: tex`
          $f'(t) = t^2 - 8t + 12 = (t-2)(t-6)$이므로 $f(t)$는 $[0, 2]$ 증가, $[2, 6]$ 감소, $[6, \infty)$ 증가합니다.<br/>
          따라서 <strong>$a = 2$, $b = 6$</strong>입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '점 $\\mathrm{Q}$가 움직인 거리 계산',
        content: tex`
          $v_2(t) = 2t - 7$은 $t = \dfrac{7}{2}$에서 부호가 바뀌므로 두 삼각형 넓이 합으로 계산하면:
          $$\int_2^6 |2t - 7|\,dt = \frac{1}{2}\!\left(\frac{7}{2}-2\right)\!\cdot 3 + \frac{1}{2}\!\left(6-\frac{7}{2}\right)\!\cdot 5 = \frac{9}{4} + \frac{25}{4} = \frac{17}{2} \quad \text{(②)}$$
        `
      }
    ]
  },

  {
    id: '2024-common-12',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 12,
    subject: '미적분Ⅰ',
    title: '삼차함수와 기울기 $-1$ 직선으로 둘러싸인 넓이의 최댓값',
    difficulty: '상 · 미적분Ⅰ 적분 준킬러',
    statement: tex`
      <p>함수 $f(x) = \dfrac{1}{9}x(x-6)(x-9)$와 $0 < t < 6$인 실수 $t$에 대하여 함수 $g(x)$를</p>
      <div class="condition-box">
        $$g(x) = \begin{cases} f(x) & (x < t) \\[4pt] -(x-t) + f(t) & (x \ge t) \end{cases}$$
      </div>
      <p>라 하자. 함수 $y=g(x)$의 그래프와 $x$축으로 둘러싸인 영역의 넓이의 최댓값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{121}{4}$' },
      { label: '②', value: '2', text: '$\\dfrac{125}{4}$' },
      { label: '③', value: '3', text: '$\\dfrac{129}{4}$' },
      { label: '④', value: '4', text: '$\\dfrac{133}{4}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{137}{4}$' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '129/4'],
    answerDisplay: '③ 129/4',
    concepts: [
      {
        code: '개념 A',
        title: '넓이 함수 $S(t)$를 정적분 + 직각이등변삼각형으로 작성',
        formula: tex`S(t) = \int_0^t f(x)\,dx + \frac{1}{2}\{f(t)\}^2`,
        why: '기울기가 $-1$인 직선이 $(t, f(t))$에서 내려오므로 $x$축과 이루는 도형은 밑변과 높이가 모두 $f(t)$인 직각이등변삼각형입니다!'
      },
      {
        code: '개념 B',
        title: '$S\'(t) = 0$의 기하학적 의미: 접선 기울기가 $-1$인 순간!',
        formula: tex`S'(t) = f(t) + f(t)f'(t) = f(t)\{1 + f'(t)\} = 0 \implies f'(t) = -1`,
        why: '곡선 위의 점에서 기울기 $-1$인 직선을 쏠 때, 그 직선이 곡선에 정확히 접하는 순간($f\'(t)=-1$) 넓이가 최대가 됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '영역을 $x < t$의 곡선 아래 정적분 $\\int_0^t f(x)\\,dx$와 $x \\ge t$의 직각이등변삼각형 넓이 $\\frac{1}{2}\\{f(t)\\}^2$의 합으로 식을 세운다.',
        tip: '$0 < t < 6$에서 $f(t) > 0$이므로 넓이가 깔끔하게 양수 합으로 표현됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$S\'(t) = f(t)(1+f\'(t)) = 0$에서 $f\'(t) = -1$을 풀어 $t = 3$ ($0 < t < 6$)을 찾는다.',
        tip: '$f\'(x) = \\frac{1}{3}(x^2-10x+18) = -1$은 $(x-3)(x-7)=0$으로 깔끔히 인수분해됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '$t = 3$을 대입해 $\\int_0^3 f(x)\\,dx + \\frac{1}{2}\\{f(3)\\}^2$을 계산한다.',
        tip: '$f(3) = 6$이므로 삼각형 넓이가 $\\frac{1}{2}(36) = 18$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '넓이 함수 $S(t)$ 세우기',
        content: tex`
          $0 < t < 6$에서 $f(x) > 0$이고, $x \ge t$에서 직선 $y = -(x-t)+f(t)$의 $x$절편은 $t + f(t)$입니다.<br/>
          따라서 넓이 함수는:
          $$S(t) = \int_0^t f(x)\,dx + \frac{1}{2}\{f(t)\}^2$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$S\'(t) = 0$으로 최적 $t = 3$ 확정',
        content: tex`
          양변을 $t$에 대해 미분하면 $S'(t) = f(t) + f(t)f'(t) = f(t)\{1 + f'(t)\}$.<br/>
          $f(x) = \dfrac{1}{9}(x^3 - 15x^2 + 54x)$이므로 $f'(x) = \dfrac{1}{3}(x^2 - 10x + 18)$.<br/>
          $$f'(t) = -1 \iff t^2 - 10t + 21 = 0 \iff (t-3)(t-7) = 0$$
          $0 < t < 6$이므로 <strong>$t = 3$</strong>에서 극대이자 최대입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '최댓값 $S(3)$ 계산',
        content: tex`
          $f(3) = \dfrac{1}{9}(3)(-3)(-6) = 6$이므로 삼각형 넓이는 $\dfrac{1}{2} \times 6^2 = 18$.<br/>
          $$\int_0^3 f(x)\,dx = \frac{1}{9}\left[\frac{1}{4}x^4 - 5x^3 + 27x^2\right]_0^3 = \frac{1}{9}\left(\frac{81}{4} - 135 + 243\right) = \frac{9}{4} + 12 = \frac{57}{4}$$
          $$\therefore\; S(3) = \frac{57}{4} + 18 = \frac{129}{4} \quad \text{(③)}$$
        `
      }
    ]
  },

  {
    id: '2024-common-20',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 20,
    subject: '미적분Ⅰ',
    title: '삼차함수 접선과 지름 $\\mathrm{OB}$ 원 위의 점 $\\mathrm{A}$',
    difficulty: '상 · 미적분Ⅰ 미분 20번 준킬러',
    statement: tex`
      <p>$a > \sqrt{2}$인 실수 $a$에 대하여 함수 $f(x) = -x^3 + ax^2 + 2x$가 있다.</p>
      <div class="condition-box">
        <p>곡선 $y=f(x)$ 위의 점 $\mathrm{O}(0, 0)$에서의 접선이 곡선과 만나는 점 중 $\mathrm{O}$가 아닌 점을 $\mathrm{A}$, 곡선 위의 점 $\mathrm{A}$에서의 접선이 $x$축과 만나는 점을 $\mathrm{B}$라 하자.</p>
      </div>
      <p>점 $\mathrm{A}$가 선분 $\mathrm{OB}$를 지름으로 하는 원 위의 점일 때, $\overline{\mathrm{OA}} \times \overline{\mathrm{AB}}$의 값을 구하시오. (단, $\mathrm{O}$는 원점이다.) [4점]</p>
    `,
    choices: null,
    answer: '25',
    acceptedAnswers: ['25'],
    answerDisplay: '25',
    concepts: [
      {
        code: '개념 A',
        title: '지름에 대한 원주각 $90^\\circ$ $\\iff$ 두 접선의 수직 조건',
        formula: tex`\mathrm{OA} \perp \mathrm{AB} \iff f'(0) \cdot f'(a) = -1`,
        why: '선분 $\\mathrm{OB}$를 지름으로 하는 원 위에 $\\mathrm{A}$가 있다는 것은 $\\angle\\mathrm{OAB} = 90^\\circ$, 즉 두 직선의 기울기 곱이 $-1$임을 뜻합니다!'
      },
      {
        code: '개념 B',
        title: '직각삼각형 $\\mathrm{OAB}$의 닮음으로 길이 곱 $\\overline{\\mathrm{OA}}\\times\\overline{\\mathrm{AB}}$ 계산',
        formula: tex`\mathrm{A}(a, 2a),\; \mathrm{B}(5a, 0) \implies \overline{\mathrm{OA}}\times\overline{\mathrm{AB}} = (a\sqrt{5})(2a\sqrt{5}) = 10a^2`,
        why: '직각삼각형의 두 직각변 길이의 곱은 밑변 $\\overline{\\mathrm{OB}} \\times$ 높이($2a$)와도 같아서 $5a \\times 2a = 10a^2$으로 1초 만에 구할 수 있습니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '원점 접선 $y=2x$와 $y=f(x)$의 교점 $\\mathrm{A}(a, 2a)$를 구한다.',
        tip: '$-x^3+ax^2+2x = 2x \\implies x^2(a-x)=0$이므로 교점 $x$좌표가 바로 $a$입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '수직 조건 $f\'(0) \\cdot f\'(a) = -1$을 풀어 $a^2 = \\frac{5}{2}$를 확정한다.',
        tip: '$f\'(0)=2$, $f\'(a)=2-a^2$이므로 $2(2-a^2)=-1 \\implies a^2=\\frac{5}{2}$입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '접선 $\\mathrm{AB}$의 $x$절편 $\\mathrm{B}(5a, 0)$을 구하고, 직각삼각형 넓이 관계 $\\overline{\\mathrm{OA}}\\cdot\\overline{\\mathrm{AB}} = \\overline{\\mathrm{OB}}\\cdot y_A = 10a^2$을 계산한다.',
        tip: '$a$에 루트를 씌울 필요 없이 $a^2 = \\frac{5}{2}$를 그대로 대입하면 $10 \\times \\frac{5}{2} = 25$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '점 $\\mathrm{A}(a, 2a)$ 구하기',
        content: tex`
          $f'(x) = -3x^2 + 2ax + 2$이므로 원점에서의 접선은 $y = f'(0)x = 2x$입니다.<br/>
          $-x^3 + ax^2 + 2x = 2x \implies x^2(x - a) = 0$이므로 $\mathrm{A}(a, 2a)$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '수직 조건으로 $a^2 = \\frac{5}{2}$ 확정',
        content: tex`
          $\mathrm{A}$가 지름 $\mathrm{OB}$ 원 위의 점이므로 $\mathrm{OA} \perp \mathrm{AB}$입니다.<br/>
          직선 $\mathrm{OA}$의 기울기는 $2$, 점 $\mathrm{A}$에서의 접선 기울기는 $f'(a) = -3a^2 + 2a^2 + 2 = 2 - a^2$이므로:
          $$2(2 - a^2) = -1 \implies 2a^2 = 5 \implies \mathbf{a^2 = \frac{5}{2}} \quad (a > \sqrt{2}\text{ 만족!})$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '점 $\\mathrm{B}$ 좌표 및 $\\overline{\\mathrm{OA}} \\times \\overline{\\mathrm{AB}}$ 계산',
        content: tex`
          접선 $\mathrm{AB}$는 $\mathrm{A}(a, 2a)$를 지나고 기울기가 $-\dfrac{1}{2}$이므로 $y - 2a = -\dfrac{1}{2}(x - a)$.<br/>
          $y = 0$을 대입하면 $x = 5a$, 즉 $\mathrm{B}(5a, 0)$입니다.<br/>
          직각삼각형 $\mathrm{OAB}$의 넓이 관계에서 $\overline{\mathrm{OA}}\times\overline{\mathrm{AB}} = \overline{\mathrm{OB}} \times (\text{높이}) = (5a)(2a) = 10a^2$.<br/>
          $$\therefore\; 10a^2 = 10 \times \frac{5}{2} = 25$$
        `
      }
    ]
  },

  {
    id: '2024-06-common-20',
    year: 2024,
    era: 'post',
    track: '6월 모평',
    number: 20,
    subject: '미적분Ⅰ',
    title: '정적분 함수 $g(x)$의 최솟값과 $|g(x)|$ 최솟값 조건',
    difficulty: '상 · 미적분Ⅰ 적분 20번 준킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 이차함수 $f(x)$에 대하여 함수 $g(x) = \displaystyle\int_0^x f(t)\,dt$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $x \ge 1$인 모든 실수 $x$에 대하여 $g(x) \ge g(4)$이다.</p>
        <p>(나) $x \ge 1$인 모든 실수 $x$에 대하여 $|g(x)| \ge |g(3)|$이다.</p>
      </div>
      <p>$f(9)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '39',
    acceptedAnswers: ['39'],
    answerDisplay: '39',
    concepts: [
      {
        code: '개념 A',
        title: '구간 최솟값 조건으로 극소점 확정 ($f(4)=0$)',
        formula: tex`g(x) \ge g(4)\;(x \ge 1) \implies g'(4) = f(4) = 0`,
        why: '최고차항 계수가 $\\frac{1}{3}>0$인 삼차함수 $g(x)$가 $x\\ge 1$에서 $x=4$에 최솟값을 가지려면 $x=4$가 반드시 극소점이어야 합니다.'
      },
      {
        code: '개념 B',
        title: '절댓값 최솟값 조건 $|g(x)| \\ge |g(3)|$ $\\implies g(3) = 0$',
        formula: tex`g(4) < 0,\; \lim_{x\to\infty} g(x) = +\infty \implies x > 4\text{에 } g(x)=0\text{ 존재} \implies |g(3)| = 0`,
        why: '만약 $g(4) > 0$이면 $x=4$에서 최솟값을 가지므로 $|g(3)| \\ge |g(4)|$와 모순! 따라서 $g(4) < 0$이고, $x>4$에서 반드시 $0$을 지나므로 $|g(x)|$의 최솟값은 $0$, 즉 $g(3)=0$입니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가)로부터 $x=4$가 삼차함수 $g(x)$의 극소점, 즉 $f(4) = 0$임을 확정한다.',
        tip: '$g(x) = \\frac{1}{3}x^3 + \\frac{a}{2}x^2 + bx$로 미지수가 $a, b$ 두 개뿐입니다($g(0)=0$).'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '조건 (나)에서 $g(4) \\ge 0$이면 모순임을 보이고, $g(4) < 0$이므로 $|g(x)|$의 최솟값이 $0$, 즉 $g(3) = 0$임을 확정한다.',
        tip: '$g(4) = 0$이어도 $g(3) > g(4) = 0$이라 $|g(3)| > |g(4)|$ 모순! 따라서 무조건 $g(3) = 0$입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 A', '개념 B'],
        action: '$f(4)=0$과 $g(3)=0$을 연립해 $a = -\\frac{26}{5}, b = \\frac{24}{5}$를 구하고 $f(9)$를 계산한다.',
        tip: '마지막에 $g(1) > g(4)$가 성립하는지도 검산하세요.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$f(4) = 0$ 도출',
        content: tex`
          $f(x) = x^2 + ax + b$라 하면 $g(x) = \dfrac{1}{3}x^3 + \dfrac{a}{2}x^2 + bx$ ($g(0)=0$)입니다.<br/>
          $x \ge 1$에서 $g(x) \ge g(4)$이므로 $x=4$는 $g(x)$의 극소점이고 <strong>$g'(4) = f(4) = 16 + 4a + b = 0$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$g(3) = 0$ 확정',
        content: tex`
          만약 $g(4) \ge 0$이라면 $x \ge 1$에서 $g(x) \ge g(4) \ge 0$이므로 $g(3) > g(4) \ge 0 \implies |g(3)| > |g(4)|$가 되어 조건 (나)에 모순입니다.<br/>
          따라서 $g(4) < 0$이고, $\lim_{x\to\infty} g(x) = +\infty$이므로 $x > 4$에 $g(c)=0$인 점 $c$가 존재합니다.<br/>
          그러므로 $x \ge 1$에서 $|g(x)|$의 최솟값은 $0$이며, 조건 (나)에 의해 <strong>$g(3) = 0$</strong>입니다!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A', '개념 B'],
        title: '연립방정식 풀이 및 $f(9)$ 계산',
        content: tex`
          $g(3) = 9 + \dfrac{9}{2}a + 3b = 0 \implies 3 + \dfrac{3}{2}a + b = 0$.<br/>
          $f(4) = 16 + 4a + b = 0$에서 위 식을 빼면:
          $$13 + \frac{5}{2}a = 0 \implies \mathbf{a = -\frac{26}{5}}, \qquad \mathbf{b = \frac{24}{5}}$$
          $$\therefore\; f(9) = 81 - \frac{234}{5} + \frac{24}{5} = 81 - 42 = 39$$
        `
      }
    ]
  },

  {
    id: '2023-common-12',
    year: 2023,
    era: 'post',
    track: '공통',
    number: 12,
    subject: '미적분Ⅰ',
    title: '단위 구간 포물선 부호 결정과 정적분 함수 최솟값',
    difficulty: '상 · 미적분Ⅰ 적분 준킬러',
    statement: tex`
      <p>실수 전체의 집합에서 연속인 함수 $f(x)$가 모든 자연수 $n$에 대하여</p>
      <div class="condition-box">
        $$n-1 \le x < n\text{일 때, } |f(x)| = |6(x-n+1)(x-n)|$$
      </div>
      <p>을 만족시킨다. 열린구간 $(0, 4)$에서 정의된 함수 $g(x) = \displaystyle\int_0^x f(t)\,dt - \int_x^4 f(t)\,dt$가 $x=2$에서 최솟값 $0$을 가질 때, $\displaystyle\int_{\frac{1}{2}}^4 f(x)\,dx$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$-\\dfrac{3}{4}$' },
      { label: '②', value: '2', text: '$-\\dfrac{1}{2}$' },
      { label: '③', value: '3', text: '$-\\dfrac{1}{4}$' },
      { label: '④', value: '4', text: '$0$' },
      { label: '⑤', value: '5', text: '$\\dfrac{1}{4}$' }
    ],
    answer: '2',
    acceptedAnswers: ['2', '②', '-1/2'],
    answerDisplay: '② -1/2',
    concepts: [
      {
        code: '개념 A',
        title: '각 단위 구간의 넓이 = $1$, 정적분 값 $s_n \\in \\{+1, -1\\}$',
        formula: tex`\int_{n-1}^n |6(x-n+1)(x-n)|\,dx = 6 \cdot \frac{1^3}{6} = 1 \implies \int_{n-1}^n f(x)\,dx = s_n \in \{1, -1\}`,
        why: '연속 조건 때문에 각 구간 $[n-1, n]$ 내부에서는 부호가 일정하고, 그 적분값은 $+1$ 또는 $-1$뿐입니다!'
      },
      {
        code: '개념 B',
        title: '$g\'(x) = 2f(x)$와 $g(2)=0$으로 네 구간의 부호 $(s_1, s_2, s_3, s_4)$ 확정',
        formula: tex`g(2)=0 \iff s_1+s_2 = s_3+s_4, \qquad x=2\text{ 극소} \implies s_2 = -1,\; s_3 = +1`,
        why: '극소 조건에서 $s_2=-1, s_3=+1$이 바로 정해지고, $g(1) \\ge 0$과 합쳐지면 $(+1, -1, +1, -1)$이 유일하게 확정됩니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '이차함수 넓이 공식으로 각 단위 구간 $[n-1, n]$의 적분값이 $s_n \\in \\{+1, -1\\}$임을 확인한다.',
        tip: '6분의 1 공식 $6 \\times \\frac{1^3}{6} = 1$을 쓰면 계산이 1초 컷입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$g\'(x)=2f(x)$에서 $x=2$가 극소이므로 $s_2=-1, s_3=+1$임을 얻고, $g(2)=0$과 $g(1) \\ge 0$으로 $s_1=+1, s_4=-1$을 확정한다.',
        tip: '$g(1) = s_1 - (s_2+s_3+s_4) = s_1 - s_4 \\ge 0$이면서 $s_1 - 1 = 1 + s_4 \\implies s_1 - s_4 = 2$입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '구간 $[0, 1]$의 대칭성으로 $\\int_{1/2}^1 f(x)\\,dx = \\frac{1}{2}$임을 써서 $\\frac{1}{2} + s_2 + s_3 + s_4$를 계산한다.',
        tip: '$\\frac{1}{2} - 1 + 1 - 1 = -\\frac{1}{2}$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '각 구간의 정적분 $s_n \\in \\{+1, -1\\}$ 설정',
        content: tex`
          $f(x)$가 연속이므로 각 구간 $[n-1, n]$에서 부호가 일정합니다. 넓이는 $6 \times \dfrac{1^3}{6} = 1$이므로 $\int_{n-1}^n f(x)\,dx = s_n \in \{+1, -1\}$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$(s_1, s_2, s_3, s_4) = (+1, -1, +1, -1)$ 확정',
        content: tex`
          $g'(x) = 2f(x)$이고 $x=2$에서 최솟값(극소)을 가지므로 $x=2$ 왼쪽은 음수($s_2 = -1$), 오른쪽은 양수($s_3 = +1$)입니다.<br/>
          또한 $g(2) = 0 \implies s_1 + s_2 = s_3 + s_4 \implies s_1 - 1 = 1 + s_4 \implies s_1 - s_4 = 2$.<br/>
          $s_1, s_4 \in \{+1, -1\}$이므로 <strong>$s_1 = +1$, $s_4 = -1$</strong>이 유일하게 확정됩니다!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '$\\int_{1/2}^4 f(x)\\,dx$ 계산',
        content: tex`
          구간 $[0, 1]$에서 $f(x) = 6x(1-x)$는 $x=\dfrac{1}{2}$ 대칭이므로 $\int_{1/2}^1 f(x)\,dx = \dfrac{1}{2}$.<br/>
          $$\therefore\; \int_{1/2}^4 f(x)\,dx = \frac{1}{2} + s_2 + s_3 + s_4 = \frac{1}{2} - 1 + 1 - 1 = -\frac{1}{2} \quad \text{(②)}$$
        `
      }
    ]
  },

  {
    id: '2022-common-12',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 12,
    subject: '미적분Ⅰ',
    title: '방정식 인수분해와 연속함수의 그래프 연결 추론',
    difficulty: '상 · 미적분Ⅰ 연속 준킬러',
    statement: tex`
      <p>실수 전체의 집합에서 연속인 함수 $f(x)$가 모든 실수 $x$에 대하여</p>
      <div class="condition-box">
        $$\{f(x)\}^3 - \{f(x)\}^2 - x^2 f(x) + x^2 = 0$$
      </div>
      <p>을 만족시킨다. 함수 $f(x)$의 최댓값이 $1$이고 최솟값이 $0$일 때, $f\!\left(-\dfrac{4}{3}\right) + f(0) + f\!\left(\dfrac{1}{2}\right)$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{1}{2}$' },
      { label: '②', value: '2', text: '$\\dfrac{3}{4}$' },
      { label: '③', value: '3', text: '$1$' },
      { label: '④', value: '4', text: '$\\dfrac{5}{4}$' },
      { label: '⑤', value: '5', text: '$\\dfrac{3}{2}$' }
    ],
    answer: '5',
    acceptedAnswers: ['5', '⑤', '3/2'],
    answerDisplay: '⑤ 3/2',
    concepts: [
      {
        code: '개념 A',
        title: '$f(x)$에 관한 삼차방정식의 인수분해',
        formula: tex`\{f(x)-1\}\{f(x)-x\}\{f(x)+x\} = 0 \implies f(x) \in \{1,\; x,\; -x\}`,
        why: '모든 $x$에서 그래프가 세 직선 $y=1$, $y=x$, $y=-x$ 중 하나 위를 달려야 합니다.'
      },
      {
        code: '개념 B',
        title: '연속성 + 치역 $[0, 1]$ 조건으로 유일한 경로 확정',
        formula: tex`f(x) = \begin{cases} 1 & (|x| \ge 1) \\ |x| & (|x| < 1) \end{cases}`,
        why: '$|x|>1$에서는 $y=\\pm x$가 $[0,1]$을 벗어나므로 무조건 $y=1$이어야 하고, 최솟값 $0$을 찍으려면 $x=0$을 지나며 V자로 꺾여야 합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '주어진 식을 공통인수 $f(x)-1$로 묶어 $(f(x)-1)(f(x)-x)(f(x)+x)=0$으로 인수분해한다.',
        tip: '세 직선 $y=1$, $y=x$, $y=-x$를 좌표평면에 그려보세요!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '치역 $[0, 1]$과 실수 전체 연속 조건으로 $f(x) = \\min(|x|, 1)$임을 확정하고 세 함숫값을 더한다.',
        tip: '$f(-4/3)=1, f(0)=0, f(1/2)=1/2$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '방정식 인수분해',
        content: tex`
          $$\{f(x)\}^2(f(x)-1) - x^2(f(x)-1) = 0 \implies (f(x)-1)(f(x)-x)(f(x)+x) = 0$$
          따라서 모든 실수 $x$에서 $f(x)$는 $1$, $x$, $-x$ 중 하나입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '연속성과 최댓값 1·최솟값 0으로 $f(x)$ 확정',
        content: tex`
          $0 \le f(x) \le 1$이어야 하므로:<br/>
          • $|x| > 1$이면 $x$와 $-x$가 모두 $[0, 1]$ 밖이므로 반드시 $f(x) = 1$.<br/>
          • 연속이므로 $f(-1)=1$, $f(1)=1$이고, 최솟값 $0$을 가지려면 $f(0) = 0$이어야 합니다.<br/>
          • $[-1, 0]$에서 $(-1, 1)$과 $(0, 0)$을 연속으로 잇는 직선은 $f(x) = -x$, $[0, 1]$에서는 $f(x) = x$.<br/>
          따라서 $f(x) = \min(|x|, 1)$이고,
          $$f\!\left(-\frac{4}{3}\right) + f(0) + f\!\left(\frac{1}{2}\right) = 1 + 0 + \frac{1}{2} = \frac{3}{2} \quad \text{(⑤)}$$
        `
      }
    ]
  },

  {
    id: '2022-common-20',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 20,
    subject: '미적분Ⅰ',
    title: '함수방정식 $f(x+1)-xf(x)=ax+b$의 미분가능성과 정적분',
    difficulty: '상 · 미적분Ⅰ 미분·적분 20번 준킬러',
    statement: tex`
      <p>실수 전체의 집합에서 미분가능한 함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) 닫힌구간 $[0, 1]$에서 $f(x) = x$이다.</p>
        <p>(나) 어떤 상수 $a, b$에 대하여 구간 $[0, \infty)$에서 $f(x+1) - xf(x) = ax + b$이다.</p>
      </div>
      <p>$60\displaystyle\int_1^2 f(x)\,dx$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '110',
    acceptedAnswers: ['110'],
    answerDisplay: '110',
    concepts: [
      {
        code: '개념 A',
        title: '$x=0$ 대입(연속성)과 양변 미분 후 $x \\to 0+$ 극한(미분가능성)',
        formula: tex`x=0 \implies f(1) = b = 1, \qquad x\to 0+ \implies f'(1) - f(0) = a \implies a = 1`,
        why: '조건 (나)에 $x=0$을 대입하고, 한 번 미분해서 $x=0$을 대입하면 경계점 $x=1$에서의 연속·미분가능성으로 $a, b$가 바로 결정됩니다!'
      },
      {
        code: '개념 B',
        title: '구간 평행이동 적분 $\\int_1^2 f(x)\\,dx = \\int_0^1 f(x+1)\\,dx$',
        formula: tex`\int_1^2 f(x)\,dx = \int_0^1 f(x+1)\,dx = \int_0^1 (x^2 + x + 1)\,dx`,
        why: '$x \\in [0, 1]$일 때 $f(x+1)$이 정확히 $[1, 2]$ 구간을 덮으므로 식을 그대로 대입해 적분하면 끝납니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(x+1) - xf(x) = ax + b$에 $x=0$을 대입해 $b=f(1)=1$을 구한다.',
        tip: '조건 (가)에서 $f(0)=0, f(1)=1$이고 $[0, 1]$에서 $f\'(x)=1$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        action: '양변을 미분해 $f\'(x+1) - f(x) - xf\'(x) = a$를 얻고 $x \\to 0+$를 대입해 $a = f\'(1) - f(0) = 1$을 확정한다.',
        tip: '미분가능하므로 $x=1$에서의 우미분계수와 좌미분계수($1$)가 같습니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$[0, 1]$에서 $f(x+1) = x^2 + x + 1$을 적분하고 $60$을 곱한다.',
        tip: '$\\frac{1}{3} + \\frac{1}{2} + 1 = \\frac{11}{6}$, 여기에 $60$을 곱하면 $110$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '연속성으로 $b = 1$ 확정',
        content: tex`
          $f(x+1) - xf(x) = ax + b$에 $x = 0$을 대입하면 $f(1) = b$.<br/>
          조건 (가)에서 $f(1) = 1$이므로 <strong>$b = 1$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 A'],
        title: '미분가능성으로 $a = 1$ 확정',
        content: tex`
          양변을 $x$에 대하여 미분하면 $f'(x+1) - f(x) - x f'(x) = a$.<br/>
          $x \to 0+$일 때 $f'(1) - f(0) = a$이고, $f$가 실수 전체 미분가능하므로 $f'(1) = 1$, $f(0) = 0$.<br/>
          따라서 <strong>$a = 1$</strong>입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '$60\\int_1^2 f(x)\\,dx$ 계산',
        content: tex`
          $0 \le x \le 1$에서 $f(x) = x$이므로 $f(x+1) = x^2 + x + 1$입니다.
          $$\int_1^2 f(x)\,dx = \int_0^1 f(x+1)\,dx = \int_0^1 (x^2 + x + 1)\,dx = \frac{1}{3} + \frac{1}{2} + 1 = \frac{11}{6}$$
          $$\therefore\; 60\int_1^2 f(x)\,dx = 60 \times \frac{11}{6} = 110$$
        `
      }
    ]
  },

  {
    id: '2022-06-common-14',
    year: 2022,
    era: 'post',
    track: '6월 모평',
    number: 14,
    subject: '미적분Ⅰ',
    title: '$xg(x)=|xf(x-p)+qx|$의 연속성과 미분불가능점 1개 조건',
    difficulty: '최상 · 미적분Ⅰ 미분 14번 킬러',
    statement: tex`
      <p>두 양수 $p, q$와 삼차함수 $f(x) = x^3 - 3x^2 - 9x - 12$에 대하여 실수 전체의 집합에서 연속인 함수 $g(x)$가 다음 조건을 만족시킬 때, $p + q$의 값은? [4점]</p>
      <div class="condition-box">
        <p>(가) 모든 실수 $x$에 대하여 $x g(x) = |x f(x-p) + qx|$이다.</p>
        <p>(나) 함수 $g(x)$가 $x=a$에서 미분가능하지 않은 실수 $a$의 개수는 $1$이다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: '6' },
      { label: '②', value: '2', text: '7' },
      { label: '③', value: '3', text: '8' },
      { label: '④', value: '4', text: '9' },
      { label: '⑤', value: '5', text: '10' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '8'],
    answerDisplay: '③ 8',
    concepts: [
      {
        code: '개념 A',
        title: '$x$ 약분 시 부호 분기 ($x>0$ vs $x<0$)와 $x=0$ 연속 조건',
        formula: tex`g(x) = \begin{cases} |h(x)| & (x > 0) \\ -|h(x)| & (x < 0) \end{cases} \;\; (h(x) = f(x-p)+q) \implies h(0) = 0`,
        why: '$x=0$에서 좌극한 $-|h(0)|$과 우극한 $+|h(0)|$이 같으려면 반드시 $h(0) = 0$이어야 합니다!'
      },
      {
        code: '개념 B',
        title: '평행이동한 삼차함수 $h(x)$의 중근 위치로 미분불가능점 1개 만들기',
        formula: tex`h(x) = x^2(x-6) \implies x=0\text{에서 } g'(0)=0\text{ (미분가능!)},\; x=6\text{에서만 뾰족점!}`,
        why: '$f(x)$의 극대점 $(-1, -7)$을 원점 $(0, 0)$으로 평행이동($p=1, q=7$)하면 $x=0$에서 중근이 되어 $g(x)$가 원점에서 매끄럽게 미분가능해집니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$h(x)=f(x-p)+q$로 두고 $x \\neq 0$에서 $g(x)=\\pm |h(x)|$로 정리한 뒤, $x=0$ 연속성으로부터 $h(0)=0$을 얻는다.',
        tip: '$|x|/x$가 $x>0$에서는 $+1$, $x<0$에서는 $-1$로 나뉩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f\'(x)=3(x+1)(x-3)$으로 $f(x)$의 극대점 $(-1, -7)$과 극소점 $(3, -39)$을 찾고, $p>0, q>0$ 조건에서 $h(x)$가 $x=0$에서 중근이 되는 평행이동을 확정한다.',
        tip: '극대점 $(-1, -7)$을 오른쪽으로 $+1$, 위로 $+7$ 밀면 정확히 $(0, 0)$에 중근이 생겨 $p=1, q=7$이 됩니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$g(x)$ 구간별 표현 및 $h(0) = 0$ 도출',
        content: tex`
          $h(x) = f(x-p) + q$라 두면 $xg(x) = |x|\cdot |h(x)|$이므로 $x>0$에서 $g(x)=|h(x)|$, $x<0$에서 $g(x)=-|h(x)|$입니다.<br/>
          $x=0$에서 연속이므로 $|h(0)| = -|h(0)| \implies \mathbf{h(0) = f(-p) + q = 0}$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '평행이동 $(p, q) = (1, 7)$ 확정',
        content: tex`
          $f'(x) = 3x^2 - 6x - 9 = 3(x+1)(x-3)$이므로 $f(x)$는 $x=-1$에서 극댓값 $-7$, $x=3$에서 극솟값 $-39$를 갖습니다.<br/>
          $g(x)$의 미분불가능점이 오직 $1$개가 되려면, $h(x)$의 극대점 또는 극소점이 $x$축 위에 놓여 중근을 만들어야 합니다.<br/>
          • <strong>극대점 $(-1, -7)$을 원점 $(0, 0)$으로 이동</strong>: $p = 1 > 0$, $q = 7 > 0$!<br/>
          이때 $h(x) = f(x-1)+7 = x^2(x-6)$이므로:<br/>
          - $x < 0$: $g(x) = -|x^2(x-6)| = x^2(x-6)$ (미분가능)<br/>
          - $x = 0$: 좌·우미분계수 모두 $0$ (미분가능!)<br/>
          - $x > 0$: $g(x) = |x^2(x-6)|$ → 오직 $x = 6$에서만 미분불가능 (1개, 조건 만족!)<br/><br/>
          $$\therefore\; p + q = 1 + 7 = 8 \quad \text{(③)}$$
        `
      }
    ]
  },

  {
    id: '2016-a-20',
    year: 2016,
    era: 'pre',
    track: 'A형',
    number: 20,
    subject: '미적분Ⅰ',
    title: '우함수·기함수 분해와 곱의 미분법 활용',
    difficulty: '중상 · 2016 수능 20번 준킬러',
    statement: tex`
      <p>두 다항함수 $f(x), g(x)$가 모든 실수 $x$에 대하여</p>
      <div class="condition-box">
        $$f(-x) = f(x), \qquad g(-x) = -g(x), \qquad f(x) + g(x) = x^3 + 2x^2 + 3x + 4$$
      </div>
      <p>를 만족시킨다. 함수 $h(x) = f(x)g(x)$에 대하여 $h'(1)$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '48' },
      { label: '②', value: '2', text: '50' },
      { label: '③', value: '3', text: '52' },
      { label: '④', value: '4', text: '54' },
      { label: '⑤', value: '5', text: '56' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '52'],
    answerDisplay: '③ 52',
    concepts: [
      {
        code: '개념 A',
        title: '다항식의 우함수(짝수차)·기함수(홀수차) 유일 분해',
        formula: tex`f(x) = 2x^2 + 4 \;\;(\text{짝수차+상수}), \qquad g(x) = x^3 + 3x \;\;(\text{홀수차})`,
        why: '모든 다항식은 짝수차 항들의 합(우함수)과 홀수차 항들의 합(기함수)으로 유일하게 쪼개집니다!'
      },
      {
        code: '개념 B',
        title: '곱의 미분법 $(fg)\'(1) = f\'(1)g(1) + f(1)g\'(1)$',
        formula: tex`h'(1) = f'(1)g(1) + f(1)g'(1)`,
        why: '5차식을 다 전개하지 말고 곱의 미분법에 $x=1$을 바로 대입하면 5초 만에 계산됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(x)+g(x) = x^3+2x^2+3x+4$에서 짝수차 항은 $f(x)$, 홀수차 항은 $g(x)$로 즉시 분리한다.',
        tip: '$x$ 대신 $-x$를 대입해 두 식을 더하고 빼서 검산할 수도 있습니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f(1), f\'(1), g(1), g\'(1)$을 구해 곱의 미분법으로 $h\'(1)$을 계산한다.',
        tip: '$4\\times 4 + 6\\times 6 = 16 + 36 = 52$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '우함수 $f(x)$와 기함수 $g(x)$ 분리',
        content: tex`
          $f(x)$는 우함수(짝수차+상수항), $g(x)$는 기함수(홀수차 항)이므로:
          $$f(x) = 2x^2 + 4, \qquad g(x) = x^3 + 3x$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '곱의 미분법으로 $h\'(1)$ 계산',
        content: tex`
          $f'(x) = 4x$, $g'(x) = 3x^2 + 3$이므로 $x=1$에서:<br/>
          $f(1) = 6$, $f'(1) = 4$, $g(1) = 4$, $g'(1) = 6$.<br/>
          $$\therefore\; h'(1) = f'(1)g(1) + f(1)g'(1) = 4 \times 4 + 6 \times 6 = 16 + 36 = 52 \quad \text{(③)}$$
        `
      }
    ]
  }
];
