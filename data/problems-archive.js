const tex = String.raw;

export const ARCHIVE_PROBLEMS = [
  // =========================================================================
  // 2015 ~ 2023 수능·평가원 2028 출제 범위 준킬러·킬러 아카이브
  // =========================================================================
  {
    id: '2015-a-21',
    year: 2015,
    era: 'pre',
    track: 'A형',
    number: 21,
    subject: '미적분Ⅰ',
    title: '삼차함수 부등식 $f(x) \\ge f\'(x)$와 $f(2)$의 최솟값',
    difficulty: '최상 · 2015 수능 21번 킬러',
    statement: tex`
      <p>다음 조건을 만족시키는 모든 삼차함수 $f(x)$에 대하여 $f(2)$의 최솟값은? [4점]</p>
      <div class="condition-box">
        <p>(가) $f(x)$의 최고차항의 계수는 $1$이다.</p>
        <p>(나) $f'(0) = f'(2)$</p>
        <p>(다) $x \ge 0$인 모든 실수 $x$에 대하여 $f(x) \ge f'(x)$이다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: '3' },
      { label: '②', value: '2', text: '4' },
      { label: '③', value: '3', text: '5' },
      { label: '④', value: '4', text: '6' },
      { label: '⑤', value: '5', text: '7' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '5'],
    answerDisplay: '③ 5',
    concepts: [
      {
        code: '개념 A',
        title: '도함수 이차함수의 대칭성 $f\'(0)=f\'(2)$',
        formula: tex`f'(x) = 3x^2 + 2ax + b,\quad f'(0)=f'(2) \implies \text{대칭축 } x = 1 \implies a = -3`,
        why: '$f\'(x)$의 대칭축이 $x=1$이므로 삼차함수의 이차항 계수 $a=-3$이 즉시 고정됩니다.'
      },
      {
        code: '개념 B',
        title: '차의 함수 $h(x) = f(x) - f\'(x) \\ge 0$ 도입',
        formula: tex`h(x) = x^3 - 6x^2 + (b+6)x + (c-b) \ge 0 \quad (x \ge 0)`,
        why: '부등식 조건 $f(x) \\ge f\'(x)$를 한쪽으로 몰아 새로운 삼차함수 $h(x) \\ge 0$으로 바꾸면 미지수 $b, c$의 관계가 선명해집니다.'
      },
      {
        code: '개념 C',
        title: '목표 값 $f(2)$를 $h(3)$으로 연결하는 결정적 항등식',
        formula: tex`f(2) = -4 + 2b + c, \qquad h(3) = -9 + 2b + c \implies f(2) = h(3) + 5 \ge 5`,
        why: '$f(2)$와 $h(3)$에 들어 있는 미지수 부분이 똑같이 $2b+c$입니다! 이 연결고리를 보는 순간 최솟값 $5$가 3초 만에 확정됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$f(x)=x^3+ax^2+bx+c$에서 $f\'(0)=f\'(2)$를 풀어 $a=-3$을 확정한다.',
        tip: '$f\'(x)=3x^2-6x+b$로 미지수가 $b, c$ 두 개만 남습니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$h(x)=f(x)-f\'(x) = x^3-6x^2+(b+6)x+(c-b) \\ge 0$ ($x \\ge 0$)을 세운다.',
        tip: '구하는 값 $f(2) = 8 - 12 + 2b + c = 2b + c - 4$를 옆에 나란히 적어둡니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$h(x)$에서 $2b+c$가 정확히 튀어나오는 $x=3$을 대입해 $f(2) = h(3)+5 \\ge 5$를 얻고, 등호 성립 함수($b=3, c=3$)를 확인한다.',
        tip: '$h(x)$의 미지수 항이 $bx + (c-b) = b(x-1)+c$이므로 $x=3$을 넣으면 $2b+c$가 정확히 일치합니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$f\'(0)=f\'(2)$로 이차항 계수 $a=-3$ 확정',
        content: tex`
          $f(x) = x^3 + ax^2 + bx + c$라 두면 $f'(x) = 3x^2 + 2ax + b$입니다.<br/>
          $f'(0) = f'(2) \implies b = 12 + 4a + b \implies \mathbf{a = -3}$.<br/>
          따라서 $f(x) = x^3 - 3x^2 + bx + c$, $f'(x) = 3x^2 - 6x + b$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '차의 함수 $h(x) = f(x) - f\'(x)$ 작성',
        content: tex`
          $h(x) = f(x) - f'(x) = x^3 - 6x^2 + (b+6)x + (c-b)$라 두면, 조건 (다)는 모든 $x \ge 0$에서 $h(x) \ge 0$임을 뜻합니다.<br/>
          한편 구하고자 하는 값은:
          $$f(2) = 8 - 12 + 2b + c = 2b + c - 4$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$h(3) \\ge 0$으로 최솟값 $5$ 확정 및 등호 검증',
        content: tex`
          $h(x)$의 미지수 부분을 보면 $bx + (c-b) = (x-1)b + c$이므로, $2b+c$를 만들기 위해 <strong>$x = 3$</strong>을 대입합니다!<br/>
          $$h(3) = 27 - 54 + 3(b+6) + (c-b) = 2b + c - 9 \ge 0 \implies \mathbf{2b + c \ge 9}$$
          따라서 $f(2) = (2b+c) - 4 \ge 9 - 4 = \mathbf{5}$입니다.<br/><br/>
          <strong>[등호 성립 확인]</strong> $h(3)=0$이면서 $x \ge 0$에서 $h(x) \ge 0$이려면 $x=3$에서 극소($h'(3)=0$)여야 합니다.<br/>
          $h'(3) = 27 - 36 + b + 6 = b - 3 = 0 \implies b = 3$, 그리고 $2(3)+c=9 \implies c = 3$.<br/>
          이때 $h(x) = x^3 - 6x^2 + 9x = x(x-3)^2 \ge 0$ ($x \ge 0$)로 완벽히 성립합니다!<br/>
          $$\therefore\; f(2)\text{의 최솟값은 } 5 \text{ (③)}$$
        `
      }
    ]
  },

  {
    id: '2017-na-29',
    year: 2017,
    era: 'pre',
    track: '나형',
    number: 29,
    subject: '확률과 통계',
    title: '정규분포 밀도함수 대칭성으로 자연수 평균 $m$ 추론',
    difficulty: '상 · 통계 29번 킬러',
    statement: tex`
      <p>확률변수 $X$는 평균이 $m$, 표준편차가 $5$인 정규분포를 따르고, 확률변수 $X$의 확률밀도함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $f(10) > f(20)$</p>
        <p>(나) $f(4) < f(22)$</p>
      </div>
      <p>$m$이 자연수일 때, $\mathrm{P}(17 \le X \le 18) = a$이다. $1000a$의 값을 구하시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $\mathrm{P}(0 \le Z \le 0.6) = 0.226$, $\mathrm{P}(0 \le Z \le 0.8) = 0.288$이다.) [4점]</p>
    `,
    choices: null,
    answer: '62',
    acceptedAnswers: ['62'],
    answerDisplay: '62',
    concepts: [
      {
        code: '개념 A',
        title: '정규분포 밀도함수의 대칭성 = 평균까지의 거리 비교',
        formula: tex`f(a) > f(b) \iff |a - m| < |b - m|`,
        why: '정규분포 곡선은 평균 $m$에서 가장 높고 멀어질수록 낮아지므로, 함숫값이 크다는 것은 평균 $m$에 더 가깝다는 뜻입니다!'
      },
      {
        code: '개념 B',
        title: '두 점의 중점을 이용한 평균 $m$의 부등식 범위 확정',
        formula: tex`a < b \text{일 때: } f(a) > f(b) \iff m < \frac{a+b}{2}, \qquad f(a) < f(b) \iff m > \frac{a+b}{2}`,
        why: '두 점의 중점과 평균 $m$의 위치만 비교하면 절댓값 부등식을 풀 필요 없이 1초 만에 $m$의 범위가 나옵니다.'
      },
      {
        code: '개념 C',
        title: '표준화 $Z = \\frac{X - m}{\\sigma}$와 표 값 차 계산',
        formula: tex`m=14,\; \sigma=5 \implies \mathrm{P}(17 \le X \le 18) = \mathrm{P}(0.6 \le Z \le 0.8)`,
        why: '확정된 평균 $m=14$로 표준화하면 주어진 표의 $0.6$과 $0.8$이 정확히 나옵니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '조건 (가) $f(10) > f(20)$에서 $m < \\frac{10+20}{2} = 15$, 조건 (나) $f(4) < f(22)$에서 $m > \\frac{4+22}{2} = 13$을 얻는다.',
        tip: '정규분포에서 함숫값이 더 큰 쪽이 평균 $m$과 더 가까운 쪽입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$13 < m < 15$인 자연수 $m = 14$를 확정한다.',
        tip: '자연수 조건 덕분에 $m$이 유일하게 하나로 결정됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$X \\sim \\mathrm{N}(14, 5^2)$을 표준화하여 $\\mathrm{P}(0.6 \\le Z \\le 0.8)$과 $1000a$를 계산한다.',
        tip: '같은 부호 구간 $[0.6, 0.8]$이므로 두 표 값의 차($0.288 - 0.226$)를 구합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '밀도함수 대칭성으로 $m$의 범위 도출',
        content: tex`
          정규분포 밀도함수 $f(x)$는 $x = m$에 대하여 대칭이고 $m$에 가까울수록 함숫값이 큽니다.<br/>
          • 조건 (가) $f(10) > f(20)$: $10$이 $20$보다 $m$에 더 가까우므로 $m < \dfrac{10+20}{2} = 15$.<br/>
          • 조건 (나) $f(4) < f(22)$: $22$가 $4$보다 $m$에 더 가까우므로 $m > \dfrac{4+22}{2} = 13$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '자연수 평균 $m = 14$ 확정',
        content: tex`
          $13 < m < 15$를 만족하는 자연수 $m$은 오직 <strong>$m = 14$</strong>뿐입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '표준화 및 $1000a$ 계산',
        content: tex`
          $X \sim \mathrm{N}(14, 5^2)$이므로 $Z = \dfrac{X - 14}{5} \sim \mathrm{N}(0, 1)$로 표준화하면:
          $$a = \mathrm{P}(17 \le X \le 18) = \mathrm{P}\!\left(\frac{17-14}{5} \le Z \le \frac{18-14}{5}\right) = \mathrm{P}(0.6 \le Z \le 0.8)$$
          $$= \mathrm{P}(0 \le Z \le 0.8) - \mathrm{P}(0 \le Z \le 0.6) = 0.288 - 0.226 = 0.062$$
          $$\therefore\; 1000a = 62$$
        `
      }
    ]
  },

  {
    id: '2018-na-20',
    year: 2018,
    era: 'pre',
    track: '나형',
    number: 20,
    subject: '미적분Ⅰ',
    title: '사차함수의 도함수 중근 조건과 ㄱ·ㄴ·ㄷ 추론',
    difficulty: '상 · 2018 수능 20번 준킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 사차함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $f'(0) = 0$, $f'(2) = 16$</p>
        <p>(나) 어떤 양수 $k$에 대하여 두 구간 $(-\infty, 0)$, $(0, k)$에서 $f'(x) < 0$이다.</p>
      </div>
      <p>&lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4점]</p>
      <div class="condition-box">
        <p>ㄱ. 방정식 $f'(x)=0$은 열린구간 $(0, 2)$에서 실근을 갖는다.</p>
        <p>ㄴ. $f(0) < f(2)$</p>
        <p>ㄷ. $f(0)=0$이면 방정식 $f(x)=0$의 모든 실근의 합은 $2$이다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: 'ㄱ' },
      { label: '②', value: '2', text: 'ㄷ' },
      { label: '③', value: '3', text: 'ㄱ, ㄴ' },
      { label: '④', value: '4', text: 'ㄴ, ㄷ' },
      { label: '⑤', value: '5', text: 'ㄱ, ㄴ, ㄷ' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③'],
    answerDisplay: '③ ㄱ, ㄴ',
    concepts: [
      {
        code: '개념 A',
        title: '도함수의 부호 불변 0점 = 중근 ($x^2$ 인수)',
        formula: tex`f'(0)=0,\; x=0\text{ 좌우에서 모두 } f'(x) < 0 \implies f'(x) = 4x^2(x - c)\;(c > 0)`,
        why: '$x=0$을 지나면서도 $f\'(x)$의 부호가 음수에서 음수로 바뀌지 않으므로, 삼차함수 $f\'(x)$는 $x=0$에서 반드시 $x$축에 접해야(중근) 합니다!'
      },
      {
        code: '개념 B',
        title: '정적분을 이용한 함숫값 대소 비교 $f(2) - f(0)$',
        formula: tex`f(2) - f(0) = \int_0^2 f'(x)\,dx`,
        why: '적분상수 $C$를 몰라도 $f(2)-f(0)$은 정적분 값으로 정확히 계산되어 부호를 판정할 수 있습니다.'
      },
      {
        code: '개념 C',
        title: '사차방정식의 인수분해로 실근의 합 검증',
        formula: tex`f(0)=0 \implies f(x) = x^4 - \frac{4}{3}x^3 = x^3\!\left(x - \frac{4}{3}\right)`,
        why: '사차함수의 $3:1$ 비율 관계에 의해 $x=0$(삼중근)과 $x=\\frac{4}{3}$이 실근이며, 근의 합은 $\\frac{4}{3}$입니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가), (나)로부터 $f\'(x)=4x^2(x-c)$를 세우고 $f\'(2)=16$을 대입해 $c=1$, 즉 $f\'(x)=4x^2(x-1)$을 확정한다.',
        tip: '최고차항 계수가 $1$인 사차함수의 도함수 최고차항 계수는 $4$입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f\'(x)=0$의 양의 실근 $x=1 \\in (0, 2)$로 ㄱ을 확인하고, $\\int_0^2 (4x^3-4x^2)\\,dx > 0$으로 ㄴ을 판별한다.',
        tip: '도함수 식이 완전히 확정되었으므로 ㄱ, ㄴ, ㄷ 모두 직접 계산으로 100% 검증 가능합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$f(0)=0$일 때 $f(x)=x^4-\\frac{4}{3}x^3$을 인수분해하여 실근의 합이 $\\frac{4}{3} \\neq 2$임을 확인해 ㄷ을 기각한다.',
        tip: '중근 $0$은 "모든 실근의 합"에서 한 번만 더해도 $0+\\frac{4}{3}=\\frac{4}{3}$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '도함수 $f\'(x) = 4x^2(x-1)$ 완전 확정',
        content: tex`
          $f'(x)$는 최고차항의 계수가 $4$인 삼차함수입니다.<br/>
          $f'(0)=0$이고 $x=0$의 좌우 구간 $(-\\infty, 0)$, $(0, k)$에서 모두 $f'(x) < 0$이므로 $x=0$은 $f'(x)=0$의 중근입니다.<br/>
          따라서 $f'(x) = 4x^2(x-c)$ ($c \\ge k > 0$)이고, $f'(2) = 16$을 대입하면:
          $$4(4)(2 - c) = 16 \implies 2 - c = 1 \implies \mathbf{c = 1}$$
          $$\therefore\; f'(x) = 4x^2(x-1) = 4x^3 - 4x^2$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: 'ㄱ, ㄴ 판별 (모두 참)',
        content: tex`
          • <strong>ㄱ (참)</strong>: $f'(x) = 4x^2(x-1) = 0$의 실근 $x = 1$은 열린구간 $(0, 2)$에 속합니다.<br/>
          • <strong>ㄴ (참)</strong>: $f(2) - f(0) = \displaystyle\int_0^2 (4x^3 - 4x^2)\,dx = \left[x^4 - \frac{4}{3}x^3\right]_0^2 = 16 - \frac{32}{3} = \frac{16}{3} > 0 \implies f(0) < f(2)$.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: 'ㄷ 판별 (거짓)',
        content: tex`
          $f(0)=0$이면 $f(x) = x^4 - \dfrac{4}{3}x^3 = x^3\!\left(x - \dfrac{4}{3}\right)$입니다.<br/>
          방정식 $f(x)=0$의 서로 다른 실근은 $x=0$과 $x=\dfrac{4}{3}$뿐이므로 모든 실근의 합은 $\dfrac{4}{3} \neq 2$입니다. (ㄷ은 거짓)<br/>
          $$\therefore\; \text{정답은 ③ (ㄱ, ㄴ)}$$
        `
      }
    ]
  },

  {
    id: '2020-06-na-30',
    year: 2020,
    era: 'pre',
    track: '6월 모평',
    number: 30,
    subject: '미적분Ⅰ',
    title: '절댓값 미분계수 극한 함수 $g(x)$의 연속성과 삼차함수 추론',
    difficulty: '최상 · 평가원 30번 킬러',
    statement: tex`
      <p>최고차항의 계수가 $1$인 삼차함수 $f(x)$에 대하여 함수</p>
      <div class="condition-box">
        $$g(x) = f(x-3) \times \lim_{h \to 0+} \frac{|f(x+h)| - |f(x-h)|}{h}$$
      </div>
      <p>가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) 함수 $g(x)$는 실수 전체의 집합에서 연속이다.</p>
        <p>(나) 방정식 $g(x)=0$은 서로 다른 네 실근 $\alpha_1, \alpha_2, \alpha_3, \alpha_4$를 갖고 $\alpha_1 + \alpha_2 + \alpha_3 + \alpha_4 = 7$이다.</p>
      </div>
      <p>$f(5)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '108',
    acceptedAnswers: ['108'],
    answerDisplay: '108',
    concepts: [
      {
        code: '개념 A',
        title: '대칭 차분 극한 $\\lim_{h\\to 0+}\\frac{|f(x+h)|-|f(x-h)|}{h}$의 정체',
        formula: tex`L(x) = \begin{cases} 2f'(x) & (f(x) > 0) \\ 0 & (f(x) = 0) \\ -2f'(x) & (f(x) < 0) \end{cases}`,
        why: '$f(x)$가 $0$을 뚫고 지나가는 단일 실근($f\'(r) \\neq 0$)에서 $L(x)$는 좌우 부호가 뒤집히며 반드시 불연속이 됩니다!'
      },
      {
        code: '개념 B',
        title: '곱 함수의 연속성: 불연속점을 $f(x-3)=0$으로 덮기',
        formula: tex`f(r)=0,\; f'(r)\neq 0 \implies \text{연속이 되려면 } f(r-3) = 0`,
        why: '단일 실근 $r$이 있다면 $r-3$도 반드시 근이어야 합니다! 삼차함수는 근이 최대 3개뿐이므로 가장 왼쪽 근은 반드시 중근($f\'(p)=0$)이어야 연쇄를 끊을 수 있습니다.'
      },
      {
        code: '개념 C',
        title: '$g(x)=0$의 실근 합집합과 삼차함수 $2:1$ 비율 관계',
        formula: tex`f(x)=(x-p)^2(x-p-3) \implies g(x)=0\text{의 실근} = \{p,\; p+2,\; p+3,\; p+6\}`,
        why: '네 실근이 정확히 $p$에 대한 일차식으로 표현되므로 합이 $7$이라는 조건으로 $p=-1$이 바로 풀립니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '극한 함수 $L(x) = \\lim_{h\\to 0+} \\frac{|f(x+h)|-|f(x-h)|}{h}$를 $f(x)>0, =0, <0$ 세 구간으로 풀어 적고 불연속점을 찾는다.',
        tip: '$f(r)=0$이면서 $f\'(r)=0$(중근)이면 좌우 극한이 모두 $0$이라 $L(x)$ 자체가 연속입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$g(x)=f(x-3)L(x)$가 실수 전체 연속이 되려면 단일 실근 $r$마다 $r-3$도 근이어야 함을 밝혀 $f(x)=(x-p)^2(x-p-3)$을 확정한다.',
        tip: '단일 실근이 2개 이상이면 $r, r-3, r-6$… 으로 중근 없이 4개 이상 근이 필요해져 모순입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$g(x)=0$의 네 실근 $\\{p, p+2, p+3, p+6\\}$의 합이 $7$임을 풀어 $p=-1$을 구하고 $f(5)$를 계산한다.',
        tip: '$f\'(x)=0$의 근 $p+2$를 빠뜨리지 않도록 주의하세요!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '극한 함수 $L(x)$ 분석',
        content: tex`
          $L(x) = \displaystyle\lim_{h \to 0+} \frac{|f(x+h)| - |f(x-h)|}{h}$라 하면:<br/>
          • $f(x) > 0$: $L(x) = 2f'(x)$<br/>
          • $f(x) < 0$: $L(x) = -2f'(x)$<br/>
          • $f(x) = 0$: $|f(x+h)| \approx |f'(x)|h$, $|f(x-h)| \\approx |f'(x)|h$이므로 분자가 상쇄되어 $L(x) = 0$.<br/>
          따라서 $f(r)=0$이면서 $f'(r) \\neq 0$인 점(단일 실근)에서는 $L(x)$의 좌극한과 우극한이 $\\pm 2f'(r) \neq 0$으로 달라져 불연속입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '연속성 조건으로 $f(x) = (x-p)^2(x-p-3)$ 확정',
        content: tex`
          $g(x) = f(x-3)L(x)$가 모든 단일 실근 $r$에서 연속이 되려면 반드시 $f(r-3) = 0$이어야 합니다.<br/>
          삼차함수 $f(x)$는 실근이 적어도 1개 있고, 만약 가장 왼쪽 실근이 단일 실근 $r_1$이면 $r_1-3$도 근이 되어 모순입니다.<br/>
          따라서 가장 왼쪽 실근 $p$는 반드시 <strong>중근($f'(p)=0$)</strong>이어야 하고, 나머지 한 단일 실근은 $p+3$이어야 합니다!<br/>
          (만약 삼중근 $(x-p)^3$이면 $g(x)=0$의 실근이 $\{p, p+3\}$의 2개뿐이라 조건 (나)에 모순)<br/>
          $$\therefore\; f(x) = (x-p)^2(x-p-3)$$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '네 실근의 합 $= 7$로 $p$ 결정 및 $f(5)$ 계산',
        content: tex`
          $g(x) = 0 \iff f(x-3) = 0$ 또는 $f(x) = 0$ 또는 $f'(x) = 0$.<br/>
          • $f(x) = 0$: $x = p,\; p+3$<br/>
          • $f'(x) = (x-p)(3x - 3p - 6) = 0$: $x = p,\; p+2$<br/>
          • $f(x-3) = 0$: $x = p+3,\; p+6$<br/>
          따라서 $g(x)=0$의 서로 다른 네 실근은 $p,\; p+2,\; p+3,\; p+6$입니다.<br/>
          $$p + (p+2) + (p+3) + (p+6) = 4p + 11 = 7 \implies \mathbf{p = -1}$$
          따라서 $f(x) = (x+1)^2(x-2)$이고,
          $$f(5) = (5+1)^2(5-2) = 36 \times 3 = 108$$
        `
      }
    ]
  },

  {
    id: '2023-06-prob-29',
    year: 2023,
    era: 'post',
    track: '6월 모평',
    number: 29,
    subject: '확률과 통계',
    title: '1~8 중 3개 추출: 곱과 합이 모두 4의 배수일 확률',
    difficulty: '상 · 확률 29번',
    statement: tex`
      <p>주머니에 $1$부터 $8$까지의 자연수가 각각 하나씩 적혀 있는 $8$개의 공이 들어 있다.</p>
      <div class="condition-box">
        <p>이 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 공에 적혀 있는 세 수의 곱이 $4$의 배수이고 합도 $4$의 배수일 확률은 $\dfrac{q}{p}$이다.</p>
      </div>
      <p>$p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '33',
    acceptedAnswers: ['33'],
    answerDisplay: '33',
    concepts: [
      {
        code: '개념 A',
        title: '4로 나눈 나머지($\\bmod 4$) 4개 그룹으로 분류',
        formula: tex`R_0=\{4,8\},\quad R_1=\{1,5\},\quad R_2=\{2,6\},\quad R_3=\{3,7\} \quad (\text{각 2개씩!})`,
        why: '합이 4의 배수인지와 곱이 4의 배수인지 둘 다 오직 4로 나눈 나머지만 보면 100% 결정됩니다!'
      },
      {
        code: '개념 B',
        title: '합이 4의 배수인 나머지 조합 중 곱도 4의 배수인 것만 필터링',
        formula: tex`\text{세 수의 곱이 4의 배수} \iff R_0\text{이 1개 이상, 또는 } R_2\text{가 2개 이상}`,
        why: '세 수의 합이 $4$의 배수가 되려면 짝수 개수가 1개 또는 3개여야 하고, 곱까지 4의 배수가 되려면 짝수들의 구성이 $(R_0)$ 포함이거나 $(R_2, R_2)$여야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$1\\sim 8$을 4로 나눈 나머지 $R_0=\\{4,8\\}, R_1=\\{1,5\\}, R_2=\\{2,6\\}, R_3=\\{3,7\\}$로 묶고 전체 경우의 수 $ {}_8\\mathrm{C}_3 = 56$을 구한다.',
        tip: '각 나머지 그룹에 원소가 정확히 2개씩 들어 있어 조합 계산이 아주 대칭적입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '합이 $4$의 배수가 되는 나머지 3개 조합 중, 곱도 $4$의 배수인 조합($R_0$ 포함 또는 $R_2$ 2개 포함)을 모두 나열해 경우의 수를 센다.',
        tip: '가능한 나머지 조합은 $(0, 1, 3)$, $(0, 2, 2)$, $(0, 0, 0)$[불가, 2개뿐], $(2, 2, 0)$[중복], $(2, 1, 1)$[곱 2의 배수라 불가] — 딱 2가지뿐입니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '구한 경우의 수를 $56$으로 나누어 기약분수 $\\frac{q}{p}$와 $p+q$를 구한다.',
        tip: '전체 $10/56 = 5/28 \\implies p+q = 33$입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '나머지 4그룹 분류 및 전체 경우의 수',
        content: tex`
          $1\sim 8$을 $4$로 나눈 나머지로 분류하면 $R_0=\{4,8\}$, $R_1=\{1,5\}$, $R_2=\{2,6\}$, $R_3=\{3,7\}$ (각 $2$개씩)입니다.<br/>
          전체 경우의 수는 $ {}_8\mathrm{C}_3 = \dfrac{8\times 7\times 6}{6} = \mathbf{56}$.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '합과 곱 모두 4의 배수인 나머지 조합 세기',
        content: tex`
          곱이 $4$의 배수이려면 짝수($R_0, R_2$)가 반드시 포함되어야 하며, 구체적으로:<br/>
          1) <strong>$R_0$에서 2개 뽑는 경우</strong>: 나머지 1개도 $R_0$이어야 합이 $4$의 배수인데 $R_0$은 2개뿐이라 불가능 ($0$가지).<br/>
          2) <strong>$R_0$에서 1개, 나머지에서 2개 뽑는 경우</strong>: 나머지 2개의 합이 $4$의 배수여야 하므로:<br/>
          &nbsp;&nbsp;• $(R_0, R_1, R_3)$: $2 \times 2 \times 2 = \mathbf{8}$가지<br/>
          &nbsp;&nbsp;• $(R_0, R_2, R_2)$: $2 \times {}_2\mathrm{C}_2 = \mathbf{2}$가지<br/>
          3) <strong>$R_0$에서 0개 뽑는 경우</strong>: 곱이 $4$의 배수이려면 $R_2$가 $2$개 모두 뽑혀야 하는데, 그럼 나머지 1개도 $R_0$이어야 합이 $4$의 배수가 되어 모순 ($0$가지).<br/><br/>
          따라서 조건을 만족하는 경우의 수는 $8 + 2 = \mathbf{10}$가지입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '확률 및 $p+q$ 계산',
        content: tex`
          $$\frac{q}{p} = \frac{10}{56} = \frac{5}{28}$$
          $5$와 $28$은 서로소이므로 $\therefore\; p + q = 28 + 5 = 33$.
        `
      }
    ]
  },

  {
    id: '2023-06-prob-30',
    year: 2023,
    era: 'post',
    track: '6월 모평',
    number: 30,
    subject: '확률과 통계',
    title: '중복 선택 4자리 자연수: 숫자 3·4 포함 및 자릿수 합 14',
    difficulty: '상 · 경우의 수 30번',
    statement: tex`
      <p>숫자 $1, 2, 3, 4, 5$ 중에서 중복을 허락하여 $4$개를 선택한 후 일렬로 나열하여 만들 수 있는 모든 네 자리의 자연수 중에서 다음 조건을 만족시키는 자연수의 개수를 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 숫자 $3$은 $1$개 이상 포함되고, 숫자 $4$도 $1$개 이상 포함된다.</p>
        <p>(나) 네 자리의 자연수의 각 자릿수의 합은 $14$이다.</p>
      </div>
    `,
    choices: null,
    answer: '30',
    acceptedAnswers: ['30'],
    answerDisplay: '30',
    concepts: [
      {
        code: '개념 A',
        title: '필수 원소(3과 4)를 먼저 고정해 합 조건 압축하기',
        formula: tex`3 + 4 + x + y = 14 \implies x + y = 7 \quad (x, y \in \{1, 2, 3, 4, 5\})`,
        why: '3과 4를 하나씩 미리 꺼내두면 남은 두 숫자의 합이 $7$이 되는 순서쌍만 찾으면 되어 문제가 단 2가지 패턴으로 압축됩니다!'
      },
      {
        code: '개념 B',
        title: '같은 것이 있는 순열 ($\\frac{4!}{2!}$)로 나열 경우의 수 계산',
        formula: tex`\{2, 3, 4, 5\} \to 4! = 24, \qquad \{3, 3, 4, 4\} \to \frac{4!}{2!2!} = 6`,
        why: '남은 두 수 $\\{x, y\\}$의 구성이 $\\{2, 5\\}$인지 $\\{3, 4\\}$인지에 따라 중복 숫자 개수가 달라지므로, 멀티셋 단위로 나누어 순열을 계산합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '숫자 $3$과 $4$를 미리 1개씩 포함시키고, 남은 두 숫자 $x \\le y$ ($x, y \\in \\{1,2,3,4,5\\}$)가 $x + y = 7$을 만족하는 조합을 모두 찾는다.',
        tip: '합이 $7$이 되는 쌍은 $(2, 5)$와 $(3, 4)$ 딱 두 가지뿐입니다!'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '만들어진 두 멀티셋 $\\{2, 3, 4, 5\\}$와 $\\{3, 3, 4, 4\\}$를 일렬로 나열하는 같은 것이 있는 순열의 수를 각각 구해 더한다.',
        tip: '네 자리 숫자의 구성(멀티셋)을 먼저 분류하고 마지막에 배열하면 중복 카운팅이 절대 발생하지 않습니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '가능한 네 숫자의 조합(멀티셋) 찾기',
        content: tex`
          조건 (가)에 의해 $3$과 $4$를 각각 $1$개씩 미리 선택하면, 남은 두 숫자 $x, y \in \{1, 2, 3, 4, 5\}$ ($x \le y$)의 합은:
          $$x + y = 14 - (3 + 4) = 7$$
          가능한 $(x, y)$는 $(2, 5)$와 $(3, 4)$뿐입니다.<br/>
          따라서 네 자리 자연수를 이루는 숫자 구성은 <strong>$\{2, 3, 4, 5\}$</strong> 또는 <strong>$\{3, 3, 4, 4\}$</strong>의 2가지입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '같은 것이 있는 순열로 총 개수 계산',
        content: tex`
          • $\{2, 3, 4, 5\}$를 일렬로 나열: $4! = 24$가지<br/>
          • $\{3, 3, 4, 4\}$를 일렬로 나열: $\dfrac{4!}{2!\,2!} = 6$가지<br/><br/>
          $$\therefore\; 24 + 6 = 30$$
        `
      }
    ]
  }
];
