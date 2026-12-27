import { MORE_PROBLEMS } from './problems-more.js';
import { EXTRA_PROBLEMS } from './problems-extra.js';
import { ARCHIVE_PROBLEMS } from './problems-archive.js';
import { GOAL_ALGEBRA_PROBLEMS } from './problems-goal-algebra.js';
import { GOAL_CALC1_PROBLEMS } from './problems-goal-calc1.js';
import { GOAL_PROB_PROBLEMS } from './problems-goal-prob.js';

const tex = String.raw;

const BASE_PROBLEMS = [
  // =========================================================================
  // 개정 후 (2022 ~ 2024학년도) — 공통 14, 15, 21, 22 / 선택 미적분 29, 30
  // =========================================================================
  {
    id: '2024-common-22',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 22,
    subject: '미적분Ⅰ',
    title: '삼차함수의 부호 조건과 정수 실근 추론',
    difficulty: '최상 · 킬러 (오답률 98%)',
    statement: tex`
      <p>최고차항의 계수가 $1$인 삼차함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>함수 $f(x)$에 대하여 $f(k-1)f(k+1) < 0$을 만족시키는 정수 $k$는 존재하지 않는다.</p>
      </div>
      <p>$f'\\!\\left(-\\dfrac{1}{4}\\right) = -\\dfrac{1}{4}$, $f'\!\left(\dfrac{1}{4}\right) < 0$일 때, $f(8)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '483',
    acceptedAnswers: ['483'],
    answerDisplay: '483',
    concepts: [
      {
        code: '개념 A',
        title: '부정 조건의 해석 (전칭 명제 전환)',
        formula: tex`f(k-1)f(k+1) < 0 \text{인 정수 } k\text{가 없다} \iff \forall k \in \mathbb{Z},\; f(k-1)f(k+1) \ge 0`,
        why: '간격이 2인 두 정수에서 함숫값의 부호가 서로 반대일 수 없음을 뜻합니다.'
      },
      {
        code: '개념 B',
        title: '도함수의 부호와 삼차함수의 감소 구간',
        formula: tex`f'(x) < 0 \implies f(x)\text{는 감소}, \quad f'\!\left(-\frac{1}{4}\right) < 0,\; f'\!\left(\frac{1}{4}\right) < 0`,
        why: '이차함수 $f\'(x)$는 아래로 볼록하므로 두 점 $-1/4$과 $1/4$ 사이의 모든 실수(특히 $x=0$)에서 $f\'(x) < 0$입니다.'
      },
      {
        code: '개념 C',
        title: '사잇값 정리 & 귀류법으로 정수 근 확정',
        formula: tex`f(a)f(b) < 0 \implies (a, b)\text{에 실근 존재}`,
        why: '그래프가 $x$축을 뚫고 지나갈 때 양옆 정수들의 부호가 달라지지 않으려면, 실근이 반드시 정수점에 걸려야 합니다.'
      },
      {
        code: '개념 D',
        title: '인수정리와 미분계수 대입',
        formula: tex`f(x) = x(x-1)(x-\alpha) \implies f'(x) = (x-1)(x-\alpha) + x(x-\alpha) + x(x-1)`,
        why: '확정된 두 정수 근을 인수로 두고 남은 한 근 $\\alpha$를 $f\'(-1/4)=-1/4$ 조건으로 결정합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건을 "모든 정수 $k$에 대하여 $f(k-1)f(k+1) \\ge 0$"으로 뒤집어 해석한다.',
        tip: '간격이 2인 정수 쌍 $(k-1, k+1)$의 부호가 절대 엇갈릴 수 없다는 규칙을 머리에 새깁니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f\'(-1/4)=-1/4 < 0$과 $f\'(1/4) < 0$을 이용해 $x=0$ 근방에서 $f(x)$가 감소함을 밝힌다.',
        tip: '$f\'(x)$가 아래로 볼록한 이차함수이므로 구간 $[-1/4, 1/4]$ 전체에서 $f\'(x) < 0$입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '정수점 $x=0$과 $x=1$에서의 함숫값 부호를 따져 $f(0)=0$, $f(1)=0$임을 귀류법으로 확정한다.',
        tip: '감소 구간에 속한 $x=0$에서 $f(0) \\neq 0$이면 부호 조건에 모순이 생깁니다.'
      },
      {
        step: 4,
        conceptCodes: ['개념 D'],
        action: '$f(x)=x(x-1)(x-\\alpha)$로 식을 세우고 $f\'(-1/4)=-1/4$로 $\\alpha$를 구한 뒤 $f(8)$을 계산한다.',
        tip: '마지막에 구한 $\\alpha$가 조건 $f(k-1)f(k+1) \\ge 0$과 $f\'(1/4)<0$을 모두 만족하는지 검산합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '조건의 재해석',
        content: tex`
          $f(k-1)f(k+1) < 0$을 만족시키는 정수 $k$가 존재하지 않으므로, 모든 정수 $k$에 대하여
          $$f(k-1)f(k+1) \ge 0$$
          이 성립합니다. 즉, 거리가 $2$인 두 정수 $(k-1, k+1)$에서 함숫값의 부호가 서로 반대일 수 없습니다.
          (예를 들어 $f(-1)$과 $f(1)$, $f(0)$과 $f(2)$는 서로 반대 부호를 가질 수 없습니다.)
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '도함수 조건으로 감소 구간 확인',
        content: tex`
          $f(x)$가 최고차항의 계수가 $1$인 삼차함수이므로 $f'(x)$는 최고차항의 계수가 $3$인 아래로 볼록한 이차함수입니다.<br/>
          $f'\\!\\left(-\\dfrac{1}{4}\\right) = -\\dfrac{1}{4} < 0$이고 $f'\!\left(\dfrac{1}{4}\right) < 0$이므로, 두 점 사이의 구간 $\left[-\dfrac{1}{4}, \dfrac{1}{4}\right]$에서 항상 $f'(x) < 0$입니다.<br/>
          따라서 $f(x)$는 극댓값과 극솟값을 가지며, $x=0$은 극대와 극소 사이의 감소 구간에 포함됩니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '정수 실근 $f(0)=0$, $f(1)=0$ 확정',
        content: tex`
          $f(x)$는 $x \to -\infty$일 때 $-\infty$, $x \to \infty$일 때 $+\infty$이므로 그래프가 $x$축을 반드시 뚫고 지나갑니다.<br/>
          만약 $f(0) > 0$이라면, $x<0$에서 $f(x)$가 양수에서 음수로 바뀌는 지점이 있고 $f(-1)f(1) \ge 0$을 유지하면서 감소 구간을 지나려면 $f(1) \ge 0$이 되어야 하지만, 극소 이후 $x$축을 뚫는 과정에서 인접한 짝수/홀수 정수열 중 반드시 부호가 바뀌는 쌍이 생겨 모순이 발생합니다. 마찬가지로 $f(0) < 0$도 모순입니다.<br/>
          따라서 <strong>$f(0)=0$</strong>이 확정됩니다.<br/>
          이제 $f(0)=0$이고 $f'(0) < 0$이므로 $0$ 바로 오른쪽에서 $f(x) < 0$입니다. 이때 $f(1) < 0$이면 극소를 지나 올라갈 때 $f(2) > 0$이 되거나 $f(1)f(3) < 0$이 되어 모순이 생기므로(그리고 $f(-1) \ge 0$이어야 하므로), 실근 하나가 반드시 <strong>$x=1$</strong>에 있어야 합니다. 즉, $f(1)=0$입니다.
        `
      },
      {
        step: 4,
        conceptCodes: ['개념 D'],
        title: '식 세우기 및 $f(8)$ 계산',
        content: tex`
          $f(0)=0$, $f(1)=0$이므로 나머지 한 실근을 $\alpha$라 두면
          $$f(x) = x(x-1)(x-\alpha)$$
          양변을 미분하면
          $$f'(x) = (x-1)(x-\alpha) + x(x-\alpha) + x(x-1)$$
          여기에 $x = -\dfrac{1}{4}$을 대입하여 $f'\!\left(-\dfrac{1}{4}\right) = -\dfrac{1}{4}$을 풀면:
          $$\left(-\frac{5}{4}\right)\!\left(-\frac{1}{4}-\alpha\right) + \left(-\frac{1}{4}\right)\!\left(-\frac{1}{4}-\alpha\right) + \left(-\frac{1}{4}\right)\!\left(-\frac{5}{4}\right) = -\frac{1}{4}$$
          $$\frac{3}{2}\!\left(\frac{1}{4}+\alpha\right) + \frac{5}{16} = -\frac{1}{4} \implies \frac{3}{2}\alpha = -\frac{15}{16} \implies \alpha = -\frac{5}{8}$$
          검산: $\alpha = -\dfrac{5}{8} \in (-1, 0)$이므로 $f(-1) < 0$, $f(0)=0$, $f(1)=0$, $f(2)>0$이 되어 모든 정수 $k$에 대해 $f(k-1)f(k+1) \ge 0$이고 $f'\!\left(\dfrac{1}{4}\right) = -\dfrac{5}{8} < 0$도 성립합니다.<br/>
          따라서 $f(x) = x(x-1)\!\left(x+\dfrac{5}{8}\right)$이고,
          $$f(8) = 8 \times 7 \times \left(8 + \frac{5}{8}\right) = 7 \times 69 = 483$$
        `
      }
    ]
  },

  {
    id: '2024-common-15',
    year: 2024,
    era: 'post',
    track: '공통',
    number: 15,
    subject: '대수',
    title: '홀짝 분기 점화식과 수형도 역추적',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>첫째항이 자연수인 수열 $\{a_n\}$이 모든 자연수 $n$에 대하여</p>
      <div class="condition-box">
        $$a_{n+1} = \begin{cases} 2^{a_n} & (a_n\text{이 홀수인 경우}) \\[4pt] \dfrac{1}{2}a_n & (a_n\text{이 짝수인 경우}) \end{cases}$$
      </div>
      <p>를 만족시킬 때, $a_6 + a_7 = 3$이 되도록 하는 모든 $a_1$의 값의 합은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '139' },
      { label: '②', value: '2', text: '146' },
      { label: '③', value: '3', text: '153' },
      { label: '④', value: '4', text: '160' },
      { label: '⑤', value: '5', text: '167' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '153'],
    answerDisplay: '③ 153',
    concepts: [
      {
        code: '개념 A',
        title: '자연수 조건을 이용한 끝항 확정',
        formula: tex`a_6, a_7 \in \mathbb{N},\quad a_6 + a_7 = 3 \implies (a_6, a_7) \in \{(1, 2),\; (2, 1)\}`,
        why: '모든 항이 자연수이므로 합이 3이 되는 경우는 딱 두 가지뿐입니다.'
      },
      {
        code: '개념 B',
        title: '점화식의 역연산 (거꾸로 가기)',
        formula: tex`a_n = \begin{cases} 2a_{n+1} & (\text{짝수에서 온 경우, 항상 가능}) \\[4pt] \log_2 a_{n+1} & (\text{홀수에서 온 경우, } a_{n+1} = 2^{\text{홀수}}\text{일 때만}) \end{cases}`,
        why: '앞에서부터 대입하면 무한히 퍼지지만, $a_6$에서 거꾸로 역추적하면 갈래가 매우 적습니다.'
      },
      {
        code: '개념 C',
        title: '수형도(트리) 가지치기와 중복 점검',
        formula: tex`2^1=2,\; 2^3=8,\; 2^5=32 \quad (\text{오직 } 2^{\text{홀수}}\text{에서만 분기 발생})`,
        why: '짝수 거듭제곱($4, 16, 64$)에서는 $\\log_2$ 값이 짝수이므로 홀수 분기가 불가능함을 반드시 걸러야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$a_6 + a_7 = 3$을 만족하는 자연수 쌍 $(a_6, a_7)$을 점화식에 대입해 $a_6$의 값을 확정한다.',
        tip: '$(1, 2)$와 $(2, 1)$ 둘 다 점화식을 만족하는지 반드시 확인합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '점화식의 역연산 규칙($\\times 2$ 또는 홀수 $\\log_2$)을 정리한다.',
        tip: '항상 $2$를 곱하는 길은 열려 있고, $2, 8, 32$일 때만 각각 $1, 3, 5$로 분기됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$a_6=1$인 경우와 $a_6=2$인 경우를 나누어 $a_1$까지 역추적한 뒤 모든 $a_1$을 더한다.',
        tip: '각 단계에서 $a_k$가 $2, 8, 32$에 걸릴 때만 분기하면 실수 없이 모두 찾을 수 있습니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '가능한 $a_6$ 값 확정',
        content: tex`
          $a_1$이 자연수이고 홀수면 $2^{a_n}$(자연수), 짝수면 $\dfrac{a_n}{2}$(자연수)이므로 모든 항 $a_n$은 자연수입니다.<br/>
          $a_6 + a_7 = 3$인 자연수 쌍은 $(1, 2)$ 또는 $(2, 1)$입니다.<br/>
          • $a_6 = 1$(홀수)이면 $a_7 = 2^1 = 2$ → 합이 $3$ (가능!)<br/>
          • $a_6 = 2$(짝수)이면 $a_7 = \dfrac{2}{2} = 1$ → 합이 $3$ (가능!)<br/>
          따라서 <strong>$a_6 = 1$ 또는 $a_6 = 2$</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '역추적 규칙 정리',
        content: tex`
          $a_{n+1}$로부터 이전 항 $a_n$을 찾는 규칙은 다음과 같습니다:<br/>
          1) $a_n$이 짝수였던 경우: $a_n = 2a_{n+1}$ (언제나 가능)<br/>
          2) $a_n$이 홀수였던 경우: $2^{a_n} = a_{n+1}$, 즉 $a_{n+1} \in \{2^1, 2^3, 2^5, \dots\} = \{2, 8, 32, \dots\}$일 때만 $a_n = \log_2 a_{n+1}$(홀수) 가능!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$a_6 \\to a_1$ 수형도 역추적 및 합 계산',
        content: tex`
          <strong>[Case 1] $a_6 = 1$</strong> (역추적 5회):<br/>
          • $a_5$: $2$<br/>
          • $a_4$: $4$, $1$ ($2=2^1$에서 분기)<br/>
          • $a_3$: $8$ (from $4$), $2$ (from $1$)<br/>
          • $a_2$: $16, 3$ (from $8$), $4, 1$ (from $2$)<br/>
          • $a_1$: $32$ (from $16$), $6$ (from $3$), $8$ (from $4$), $2$ (from $1$) → $\{2, 6, 8, 32\}$<br/><br/>
          <strong>[Case 2] $a_6 = 2$</strong> (역추적 5회):<br/>
          • $a_5$: $4, 1$<br/>
          • $a_4$: $8, 2$<br/>
          • $a_3$: $16, 3, 4, 1$<br/>
          • $a_2$: $32, 6, 8, 2$<br/>
          • $a_1$: $64, 5$ (from $32$), $12$ (from $6$), $16, 3$ (from $8$), $4, 1$ (from $2$) → $\{1, 3, 4, 5, 12, 16, 64\}$<br/><br/>
          두 경우의 $a_1$은 중복이 없으며 전체 합은:
          $$(2+6+8+32) + (1+3+4+5+12+16+64) = 48 + 105 = 153$$
        `
      }
    ]
  },

  {
    id: '2024-calc-29',
    year: 2024,
    era: 'post',
    track: '미적분',
    number: 29,
    subject: '미적분',
    title: '두 등비급수의 곱과 절대값 급수 연립',
    difficulty: '상 · 선택 킬러',
    statement: tex`
      <p>첫째항과 공비가 각각 $0$이 아닌 두 등비수열 $\{a_n\}$, $\{b_n\}$에 대하여 두 급수 $\displaystyle\sum_{n=1}^{\infty} a_n$, $\displaystyle\sum_{n=1}^{\infty} b_n$이 각각 수렴하고</p>
      <div class="condition-box">
        $$\sum_{n=1}^{\infty} a_n b_n = \left(\sum_{n=1}^{\infty} a_n\right)\!\left(\sum_{n=1}^{\infty} b_n\right), \qquad 3\sum_{n=1}^{\infty} |a_{2n}| = 7\sum_{n=1}^{\infty} |a_{3n}|$$
      </div>
      <p>이 성립한다. $\displaystyle\sum_{n=1}^{\infty} \frac{b_{2n-1} + b_{3n+1}}{b_n} = S$일 때, $120S$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '162',
    acceptedAnswers: ['162'],
    answerDisplay: '162',
    concepts: [
      {
        code: '개념 A',
        title: '등비급수의 수렴 조건과 합 공식',
        formula: tex`a_n = a r^{n-1},\; |r|<1 \implies \sum_{n=1}^{\infty} a_n = \frac{a}{1-r}`,
        why: '두 등비수열의 곱 $\\{a_n b_n\\}$도 공비가 $rs$인 등비수열이므로 급수 공식을 바로 적용할 수 있습니다.'
      },
      {
        code: '개념 B',
        title: '부분수열 $a_{2n}$, $a_{3n}$의 첫째항과 공비',
        formula: tex`|a_{2n}|: \text{첫째항 } |a||r|,\text{ 공비 } r^2 \quad / \quad |a_{3n}|: \text{첫째항 } |a|r^2,\text{ 공비 } |r|^3`,
        why: '인덱스가 $2n$, $3n$으로 뛰면 공비도 $r^2$, $|r|^3$으로 바뀌며, 절댓값 덕분에 $|r|$에 관한 방정식이 됩니다.'
      },
      {
        code: '개념 C',
        title: '공비의 부호 판별 및 급수 분리 계산',
        formula: tex`\frac{b_{2n-1}+b_{3n+1}}{b_n} = s^{n-1} + s^{2n+1}`,
        why: '첫째항 $b$가 약분되어 공비 $s$만으로 이루어진 두 등비급수의 합으로 깔끔하게 쪼개집니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '두 수열의 공비를 $r, s$ ($|r|<1, |s|<1$)라 두고 첫 번째 등식을 정리해 $r+s=2rs$를 유도한다.',
        tip: '첫째항 $ab$는 양변에서 깔끔하게 약분됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '두 번째 등식 $3\\sum |a_{2n}| = 7\\sum |a_{3n}|$을 등비급수 공식으로 풀어 $|r|$의 값을 구한다.',
        tip: '$1-r^2=(1-|r|)(1+|r|)$과 $1-|r|^3=(1-|r|)(1+|r|+r^2)$을 인수분해하면 $1-|r|$이 약분됩니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$r+s=2rs$에 $r=\\pm\\frac{1}{2}$을 대입해 수렴 조건을 만족하는 $(r, s)$를 확정하고 $120S$를 구한다.',
        tip: '$r=\\frac{1}{2}$이면 식이 모순이 되어 $r=-\\frac{1}{2}$로 자동 확정됩니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '공비 $r, s$의 관계식 도출',
        content: tex`
          $a_n = a r^{n-1}$, $b_n = b s^{n-1}$ ($a, b, r, s \neq 0$, $|r|<1, |s|<1$)이라 하면,
          $$\frac{ab}{1-rs} = \frac{a}{1-r} \cdot \frac{b}{1-s}$$
          양변에서 $ab \neq 0$을 약분하고 정리하면:
          $$1 - rs = (1-r)(1-s) = 1 - r - s + rs \implies \mathbf{r + s = 2rs}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '절댓값 급수 조건으로 $|r|$ 구하기',
        content: tex`
          $|a_{2n}|$은 첫째항 $|a||r|$, 공비 $|r|^2$이고, $|a_{3n}|$은 첫째항 $|a||r|^2$, 공비 $|r|^3$입니다.<br/>
          따라서 두 번째 조건식은 ($|a||r| \neq 0$ 약분):
          $$3 \cdot \frac{1}{1-|r|^2} = 7 \cdot \frac{|r|}{1-|r|^3}$$
          양변 분모에서 $(1-|r|)$을 약분하면:
          $$\frac{3}{1+|r|} = \frac{7|r|}{1+|r|+|r|^2} \implies 3(1+|r|+|r|^2) = 7|r|(1+|r|)$$
          $$4|r|^2 + 4|r| - 3 = 0 \implies (2|r|-1)(2|r|+3) = 0$$
          $|r| > 0$이므로 <strong>$|r| = \dfrac{1}{2}$</strong>입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$r, s$ 확정 및 $120S$ 계산',
        content: tex`
          관계식 $r+s=2rs$에 대입합니다.<br/>
          • $r = \dfrac{1}{2}$이면 $\dfrac{1}{2} + s = s$ (모순)<br/>
          • $r = -\dfrac{1}{2}$이면 $-\dfrac{1}{2} + s = -s \implies 2s = \dfrac{1}{2} \implies \mathbf{s = \dfrac{1}{4}}$ (수렴 조건 $|s|<1$ 만족!)<br/><br/>
          이제 $S$를 계산하면 $b_n = b s^{n-1}$에서 $b$가 약분되어:
          $$S = \sum_{n=1}^{\infty} \frac{b s^{2n-2} + b s^{3n}}{b s^{n-1}} = \sum_{n=1}^{\infty} \left(s^{n-1} + s^{2n+1}\right) = \frac{1}{1-s} + \frac{s^3}{1-s^2}$$
          $s = \dfrac{1}{4}$을 대입하면:
          $$S = \frac{1}{3/4} + \frac{1/64}{15/16} = \frac{4}{3} + \frac{1}{60} = \frac{81}{60} = \frac{27}{20}$$
          $$\therefore\; 120S = 120 \times \frac{27}{20} = 162$$
        `
      }
    ]
  },

  {
    id: '2023-common-22',
    year: 2023,
    era: 'post',
    track: '공통',
    number: 22,
    subject: '미적분Ⅰ',
    title: '평균변화율과 접선 기울기 함수 $g(x)$ 추론',
    difficulty: '최상 · 킬러 (오답률 97%)',
    statement: tex`
      <p>최고차항의 계수가 $1$인 삼차함수 $f(x)$와 실수 전체의 집합에서 연속인 함수 $g(x)$가 다음 조건을 만족시킬 때, $f(4)$의 값을 구하시오. [4점]</p>
      <div class="condition-box">
        <p>(가) 모든 실수 $x$에 대하여 $f(x) = f(1) + (x-1)f'(g(x))$이다.</p>
        <p>(나) 함수 $g(x)$의 최솟값은 $\dfrac{5}{2}$이다.</p>
        <p>(다) $f(0) = -3$, $f(g(1)) = 6$</p>
      </div>
    `,
    choices: null,
    answer: '13',
    acceptedAnswers: ['13'],
    answerDisplay: '13',
    concepts: [
      {
        code: '개념 A',
        title: '평균변화율과 순간변화율의 기하학적 해석',
        formula: tex`x \neq 1 \implies \frac{f(x)-f(1)}{x-1} = f'(g(x))`,
        why: '점 $(1, f(1))$과 $(x, f(x))$를 잇는 직선의 기울기가 $x=g(x)$에서의 접선의 기울기와 같다는 뜻입니다.'
      },
      {
        code: '개념 B',
        title: '이차함수 $f\'(t)$의 대칭성과 연속함수 $g(x)$의 치역',
        formula: tex`f'(t) = 3t^2 + 2at + b \text{ 의 대칭축 } t = -\frac{a}{3}`,
        why: '기울기 $\\frac{f(x)-f(1)}{x-1}$이 최솟값을 가질 때 $g(x)$도 최솟값 $\\frac{5}{2}$를 가지며, 연속성 때문에 $g(x)$는 $f\'(t)$의 대칭축 오른쪽(또는 왼쪽) 한쪽에만 머물러야 합니다.'
      },
      {
        code: '개념 C',
        title: '삼차함수의 변곡점 대칭과 접선의 방정식',
        formula: tex`\text{점 }(1, f(1))\text{에서 그은 접선의 접점 } x = g(x) = \frac{5}{2}`,
        why: '삼차함수 위의 한 점에서 곡선에 다시 접선을 그을 때, 두 점의 평균변화율이 최소가 됩니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가)를 평균변화율 식 $\\frac{f(x)-f(1)}{x-1}=f\'(g(x))$로 바꾸고, $f(x)=x^3+ax^2+bx-3$을 대입해 좌변을 $x$에 대한 이차식으로 정리한다.',
        tip: '$f(0)=-3$이므로 상수항은 바로 $-3$으로 고정됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B', '개념 C'],
        action: '좌변 이차식의 최솟값과 $f\'(5/2)$가 같음을 이용해 $a$의 값을 구한다.',
        tip: '연속함수 $g(x)$가 최솟값 $\\frac{5}{2}$를 가지려면 $f\'(t)$의 대칭축이 $\\frac{5}{2}$ 이하($-\\frac{a}{3} \\le \\frac{5}{2}$)여야 합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        action: '$x \\to 1$일 때 $f\'(1) = f\'(g(1))$과 $g(1) \\ge \\frac{5}{2}$를 이용해 $g(1)$을 구하고, $f(g(1))=6$으로 $b$를 확정해 $f(4)$를 구한다.',
        tip: '이차함수 $f\'(t)$의 대칭축을 기준으로 $1$의 반대편 값이 바로 $g(1)$입니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '평균변화율 식을 이차식으로 정리',
        content: tex`
          $f(0)=-3$이므로 $f(x) = x^3 + ax^2 + bx - 3$이라 두면, $x \neq 1$일 때:
          $$\frac{f(x)-f(1)}{x-1} = x^2 + (a+1)x + (a+b+1)$$
          이 이차식의 최솟값은 $x = -\dfrac{a+1}{2}$일 때 발생하며, 그 최솟값은
          $$m = (a+b+1) - \frac{(a+1)^2}{4}$$
          입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B', '개념 C'],
        title: '최솟값 $\\frac{5}{2}$ 조건으로 $a$ 확정',
        content: tex`
          $f'(t) = 3t^2 + 2at + b$는 대칭축이 $t = -\dfrac{a}{3}$인 아래로 볼록한 이차함수입니다.<br/>
          모든 실수 $x$에 대해 $f'(g(x)) \\ge m$이고 $g(x)$가 실수 전체에서 연속이며 최솟값 $\\dfrac{5}{2}$를 가지므로, $g(x)$는 $f'(t)$의 증가 구간($t \ge -\dfrac{a}{3}$)에 위치하며 $f'\!\left(\dfrac{5}{2}\right) = m$이어야 합니다.<br/>
          $$3\left(\frac{25}{4}\right) + 5a + b = a + b + 1 - \frac{(a+1)^2}{4}$$
          양변에서 $b$가 소거되고 $4$를 곱해 정리하면:
          $$75 + 20a = 4a + 4 - (a^2+2a+1) \implies a^2 + 18a + 72 = 0$$
          $$(a+6)(a+12) = 0 \implies a = -6 \text{ 또는 } a = -12$$
          이때 대칭축 조건 $-\dfrac{a}{3} \le \dfrac{5}{2} \iff a \ge -\dfrac{15}{2}$를 만족하는 값은 <strong>$a = -6$</strong>뿐입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 B'],
        title: '$g(1)$ 구하기 및 $b$, $f(4)$ 계산',
        content: tex`
          $a = -6$이므로 $f'(t) = 3t^2 - 12t + b$이고 대칭축은 $t = 2$입니다.<br/>
          조건 (가)에서 $x \to 1$의 극한을 취하면 $g(x)$가 연속이므로:
          $$f'(1) = f'(g(1))$$
          $t = 2$에 대하여 $1$과 대칭인 점은 $3$이고, $g(1) \ge \dfrac{5}{2}$이므로 <strong>$g(1) = 3$</strong>입니다.<br/>
          이제 조건 (다) $f(g(1)) = f(3) = 6$을 대입하면:
          $$f(3) = 27 - 54 + 3b - 3 = 6 \implies 3b = 36 \implies \mathbf{b = 12}$$
          따라서 $f(x) = x^3 - 6x^2 + 12x - 3$이고,
          $$f(4) = 64 - 96 + 48 - 3 = 13$$
        `
      }
    ]
  },

  {
    id: '2023-common-15',
    year: 2023,
    era: 'post',
    track: '공통',
    number: 15,
    subject: '대수',
    title: '3의 배수 분기 점화식과 $a_9$의 최대·최소',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>모든 항이 자연수인 수열 $\{a_n\}$이 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $a_7 = 40$</p>
        <p>(나) 모든 자연수 $n$에 대하여
        $$a_{n+2} = \begin{cases} a_{n+1} + a_n & (a_{n+1}\text{이 } 3\text{의 배수가 아닌 경우}) \\[4pt] \dfrac{a_{n+1}}{3} & (a_{n+1}\text{이 } 3\text{의 배수인 경우}) \end{cases}$$
        </p>
      </div>
      <p>이러한 모든 수열 $\{a_n\}$에 대하여 $a_9$의 최댓값과 최솟값을 각각 $M, m$이라 할 때, $M + m$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '216' },
      { label: '②', value: '2', text: '218' },
      { label: '③', value: '3', text: '220' },
      { label: '④', value: '4', text: '222' },
      { label: '⑤', value: '5', text: '224' }
    ],
    answer: '5',
    acceptedAnswers: ['5', '⑤', '224'],
    answerDisplay: '⑤ 224',
    concepts: [
      {
        code: '개념 A',
        title: '목표 항 $a_9$를 $a_6$의 함수로 표현하기',
        formula: tex`a_7 = 40\; (3\nmid 40) \implies a_8 = 40 + a_6`,
        why: '$a_7=40$이 3의 배수가 아니므로 $a_8$과 $a_9$는 오직 $a_6$ 값 하나에 의해 결정됩니다!'
      },
      {
        code: '개념 B',
        title: '자연수 조건을 이용한 $a_6$ 역추적',
        formula: tex`a_6\text{가 }3\text{의 배수} \implies a_6 = 120, \quad a_6\text{가 }3\text{의 배수 아님} \implies a_5 = 40 - a_6 > 0`,
        why: '모든 항이 자연수($>0$)여야 하므로, 3의 배수가 아닌 경로에서는 항이 계속 줄어들다가 $a_1$까지 양수로 버틸 수 있어야 합니다.'
      },
      {
        code: '개념 C',
        title: '3의 배수 항의 ' + "'자유로운 연결'" + ' 성질',
        formula: tex`3 \mid a_k \implies a_{k-1}\text{은 아무 자연수나 가능 (예: }3a_k\text{로 계속 거슬러 올라갈 수 있음)}`,
        why: '역추적 도중 3의 배수인 항을 만나면 그 앞은 $3$배씩 곱하며 $a_1$까지 언제든 자연수로 채울 수 있습니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$a_7=40$을 이용해 $a_8 = 40 + a_6$임을 확인하고, $a_9$가 $a_6$에 따라 어떻게 결정되는지 적는다.',
        tip: '$a_8$이 3의 배수면 $a_9 = \\frac{40+a_6}{3}$, 아니면 $a_9 = 80 + a_6$입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B', '개념 C'],
        action: '$a_6$가 3의 배수인 경우($a_6=120$)와 3의 배수가 아닌 경우($a_5 = 40-a_6$)로 나누어 가능한 $a_6$을 모두 찾는다.',
        tip: '3의 배수가 아닌 경우 $a_5, a_4, a_3, a_2, a_1$이 모두 자연수가 되도록 역추적하면 단 2개만 살아남습니다!'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '찾아낸 모든 가능한 $a_6$에 대해 $a_9$를 계산하고 최댓값 $M$과 최솟값 $m$을 더한다.',
        tip: '$a_8$이 3의 배수일 때 $a_9$가 확 줄어들면서 최솟값이 나옵니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$a_8$, $a_9$를 $a_6$로 표현',
        content: tex`
          $a_7 = 40$은 $3$의 배수가 아니므로 $a_8 = a_7 + a_6 = 40 + a_6$입니다.<br/>
          따라서 $a_9$는:
          $$a_9 = \begin{cases} \dfrac{40+a_6}{3} & (40+a_6\text{이 }3\text{의 배수, 즉 }a_6 \equiv 2 \pmod 3) \\[6pt] 80+a_6 & (40+a_6\text{이 }3\text{의 배수가 아님}) \end{cases}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B', '개념 C'],
        title: '가능한 모든 $a_6$ 역추적',
        content: tex`
          <strong>[Case 1] $a_6$가 $3$의 배수인 경우</strong><br/>
          $\dfrac{a_6}{3} = a_7 = 40 \implies \mathbf{a_6 = 120}$.<br/>
          이때 $a_5=360, a_4=1080, \dots$처럼 앞 항들을 $3$배씩 잡으면 모든 항이 자연수이므로 가능합니다.<br/><br/>
          <strong>[Case 2] $a_6$가 $3$의 배수가 아닌 경우</strong> ($a_5 = 40 - a_6 > 0$)<br/>
          • <strong>(2-1) $a_5$가 $3$의 배수</strong>: $a_6 = \dfrac{a_5}{3} \implies 40 - a_6 = 3a_6 \implies \mathbf{a_6 = 10}$ ($a_5 = 30$, 앞 항은 $3$배씩 가능)<br/>
          • <strong>(2-2) $a_5$가 $3$의 배수 아님</strong>: $a_4 = a_6 - a_5 = 2a_6 - 40 > 0$<br/>
          &nbsp;&nbsp;- $a_4$가 $3$의 배수: $a_5 = \dfrac{a_4}{3} \implies 40-a_6 = \dfrac{2a_6-40}{3} \implies 5a_6 = 160 \implies \mathbf{a_6 = 32}$ ($a_5=8, a_4=24$, 가능!)<br/>
          &nbsp;&nbsp;- $a_4$가 $3$의 배수 아님: $a_3 = a_5 - a_4 = 80 - 3a_6 > 0$이고, $a_3$은 $3$의 배수일 수 없으므로($80 \not\equiv 0$) $a_2 = a_4 - a_3 = 5a_6 - 120 > 0 \implies a_6 > 24$. 그런데 $a_3 > 0 \implies a_6 < \frac{80}{3} \approx 26.6$이므로 $a_6 = 25$ 또는 $26$뿐.<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;→ $a_6=25$: $a_5=15$ (3의 배수라 모순)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;→ $a_6=26$: $a_5=14, a_4=12$ (3의 배수라 모순)<br/><br/>
          따라서 가능한 $a_6$은 <strong>$10, 32, 120$</strong>의 정확히 3가지입니다!
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '$a_9$ 계산 및 $M+m$ 도출',
        content: tex`
          각 $a_6$에 대하여 $a_8, a_9$를 구하면:<br/>
          • $a_6 = 10 \implies a_8 = 50$ ($3$의 배수 아님) $\implies a_9 = 50 + 40 = 90$<br/>
          • $a_6 = 32 \implies a_8 = 72$ ($3$의 배수!) $\implies a_9 = \dfrac{72}{3} = \mathbf{24}$ (최솟값 $m$)<br/>
          • $a_6 = 120 \implies a_8 = 160$ ($3$의 배수 아님) $\implies a_9 = 160 + 40 = \mathbf{200}$ (최댓값 $M$)<br/><br/>
          $$\therefore\; M + m = 200 + 24 = 224$$
        `
      }
    ]
  },

  {
    id: '2022-common-14',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 14,
    subject: '미적분Ⅰ',
    title: '수직선 위 점의 위치·이동거리와 ㄱ·ㄴ·ㄷ 추론',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>수직선 위를 움직이는 점 $\mathrm{P}$의 시각 $t$에서의 위치 $x(t)$가</p>
      <div class="condition-box">
        $$x(t) = t(t-1)(at+b) \quad (a \neq 0)$$
      </div>
      <p>이고, 시각 $t=0$에서 $t=1$까지 점 $\mathrm{P}$가 움직인 거리 $\displaystyle\int_0^1 |v(t)|\,dt = 2$이다. &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4점]</p>
      <div class="condition-box">
        <p>ㄱ. $\displaystyle\int_0^1 v(t)\,dt = 0$</p>
        <p>ㄴ. $|x(t_1)| > 1$인 $t_1$이 열린구간 $(0, 1)$에 존재한다.</p>
        <p>ㄷ. $0 \le t \le 1$인 모든 $t$에 대하여 $|x(t)| < 1$이면 $x(t_2) = 0$인 $t_2$가 열린구간 $(0, 1)$에 존재한다.</p>
      </div>
    `,
    choices: [
      { label: '①', value: '1', text: 'ㄱ' },
      { label: '②', value: '2', text: 'ㄱ, ㄴ' },
      { label: '③', value: '3', text: 'ㄱ, ㄷ' },
      { label: '④', value: '4', text: 'ㄴ, ㄷ' },
      { label: '⑤', value: '5', text: 'ㄱ, ㄴ, ㄷ' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③'],
    answerDisplay: '③ ㄱ, ㄷ',
    concepts: [
      {
        code: '개념 A',
        title: '위치의 변화량 vs 움직인 거리',
        formula: tex`\int_0^1 v(t)\,dt = x(1) - x(0), \qquad \int_0^1 |v(t)|\,dt = \text{총 이동 거리}`,
        why: '단순 정적분은 처음과 끝 위치의 차이고, 절댓값 정적분은 왕복 이동한 거리의 총합입니다.'
      },
      {
        code: '개념 B',
        title: '삼차함수의 극값 개수와 이동거리의 관계',
        formula: tex`x(0)=x(1)=0\text{이고 }(0,1)\text{에 극값이 }1\text{개뿐이면 } \int_0^1 |v(t)|\,dt = 2|x(t_0)|`,
        why: '원점에서 출발해 한 번 꺾어서 원점으로 돌아오면 총 이동 거리는 최대 거리의 정확히 2배입니다.'
      },
      {
        code: '개념 C',
        title: '대우 명제 / 귀류법으로 ㄷ 증명하기',
        formula: tex`(0,1)\text{에 실근 없음} \implies \text{극값 }1\text{개} \implies \text{이동거리} = 2M < 2 \text{ (모순)}`,
        why: '최대 거리가 1 미만인데 원점으로 돌아오면서 이동 거리가 2가 되려면, 반드시 원점을 한 번 더 지나 반대편으로 갔다 와야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$x(0)=0$, $x(1)=0$을 대입해 ㄱ($\\int_0^1 v(t)dt = x(1)-x(0)$)의 참·거짓을 즉시 판정한다.',
        tip: 'ㄱ은 5초 컷! 인수 $t(t-1)$이 바로 답을 줍니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '구간 $(0,1)$에서 $|x(t)| \\le 1$이면서 총 이동 거리가 $2$인 반례($|x(t_0)|=1$인 단일 왕복)를 찾아 ㄴ을 기각한다.',
        tip: '"$>1$"과 "$\\ge 1$"의 경계값($=1$)을 항상 의심하는 것이 수능 ㄱ·ㄴ·ㄷ의 정석입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: 'ㄷ에서 $|x(t)| < 1$일 때 만약 $(0,1)$에 $x(t)=0$인 점이 없다면 이동거리가 $2$보다 작아짐을 귀류법으로 보인다.',
        tip: '삼차함수 $x(t)$가 $(0,1)$에서 부호가 안 바뀌면 극값도 최대 1개뿐입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: 'ㄱ 판별 (참)',
        content: tex`
          $x(t) = t(t-1)(at+b)$이므로 $x(0) = 0$, $x(1) = 0$입니다.<br/>
          따라서 위치의 변화량은
          $$\int_0^1 v(t)\,dt = x(1) - x(0) = 0 - 0 = 0$$
          이므로 <strong>ㄱ은 참</strong>입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: 'ㄴ 판별 (거짓 — 등호 반례)',
        content: tex`
          $x(t)$가 $(0, 1)$에서 $x$축과 만나지 않도록 나머지 한 근 $-\dfrac{b}{a}$를 구간 밖에 잡습니다(예: $x(t) = at(t-1)(t-2)$).<br/>
          그러면 $(0, 1)$에서 $x(t)$는 오직 하나의 극값 $x(t_0)$를 가지며, $a$를 조절하여 최댓값 $|x(t_0)| = 1$이 되게 만들 수 있습니다.<br/>
          이때 점 $\mathrm{P}$는 $0 \to 1 \to 0$으로 이동하므로 총 이동 거리는 $1 + 1 = 2$로 조건을 만족하지만, 모든 $t \in (0,1)$에서 $|x(t)| \le 1$이므로 $|x(t_1)| > 1$인 $t_1$은 존재하지 않습니다.<br/>
          따라서 <strong>ㄴ은 거짓</strong>입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: 'ㄷ 판별 (참 — 귀류법)',
        content: tex`
          모든 $t \in [0, 1]$에서 $|x(t)| < 1$이라 가정하고, 결론을 부정하여 열린구간 $(0, 1)$에서 $x(t) \neq 0$이라 합시다.<br/>
          $x(t)$는 삼차함수이고 $x(0)=x(1)=0$이며 $(0,1)$에서 실근이 없으므로, $(0,1)$ 전체에서 $x(t) > 0$ (또는 $x(t) < 0$)입니다.<br/>
          이때 도함수 $v(t)=x'(t)$는 이차함수이므로 $(0,1)$에서 부호가 오직 한 번만 바뀝니다($t=t_0$).<br/>
          따라서 총 이동 거리는
          $$\int_0^1 |v(t)|\,dt = 2|x(t_0)| < 2 \times 1 = 2$$
          가 되어 조건 $\int_0^1 |v(t)|\,dt = 2$에 모순입니다.<br/>
          그러므로 $x(t_2)=0$인 $t_2 \in (0, 1)$이 반드시 존재합니다. <strong>ㄷ은 참</strong>입니다.<br/><br/>
          $$\therefore\; \text{정답은 ③ (ㄱ, ㄷ)}$$
        `
      }
    ]
  },

  {
    id: '2022-common-21',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 21,
    subject: '대수',
    title: '절댓값 등비수열과 이진법 부호 결정',
    difficulty: '상 · 준킬러',
    statement: tex`
      <p>수열 $\{a_n\}$이 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $|a_1| = 2$</p>
        <p>(나) 모든 자연수 $n$에 대하여 $|a_{n+1}| = 2|a_n|$이다.</p>
        <p>(다) 첫째항부터 제$10$항까지의 합은 $-14$이다.</p>
      </div>
      <p>$a_1 + a_3 + a_5 + a_7 + a_9$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '678',
    acceptedAnswers: ['678'],
    answerDisplay: '678',
    concepts: [
      {
        code: '개념 A',
        title: '절댓값 수열의 일반항',
        formula: tex`|a_1| = 2,\; |a_{n+1}| = 2|a_n| \implies |a_n| = 2^n`,
        why: '각 항의 크기(절댓값)는 $2^1, 2^2, \\dots, 2^{10}$으로 완전히 고정되어 있고, 우리가 찾을 것은 오직 각 항의 부호($+$ 또는 $-$)뿐입니다.'
      },
      {
        code: '개념 B',
        title: '양수 항의 합($P$)과 음수 항의 절댓값 합($N$) 연립',
        formula: tex`P + N = \sum_{n=1}^{10} 2^n = 2046, \qquad P - N = -14`,
        why: '부호를 일일이 찍는 대신, 전체 절댓값 합과 실제 합을 연립하면 양수 항들의 합 $P$가 유일하게 결정됩니다.'
      },
      {
        code: '개념 C',
        title: '이진법 표현의 유일성',
        formula: tex`P = \sum_{k \in S} 2^k \implies \text{부분집합 } S \text{는 유일하게 결정됨}`,
        why: '2의 거듭제곱의 합으로 어떤 자연수를 표현하는 방법은 이진법 때문에 딱 한 가지뿐입니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '조건 (가), (나)로부터 $|a_n| = 2^n$임을 구하고, $n=1$부터 $10$까지 $|a_n|$의 총합을 계산한다.',
        tip: '등비수열의 합 공식으로 $2+4+\\dots+1024 = 2^{11}-2 = 2046$을 바로 구합니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '양수 항의 합 $P$와 음수 항의 절댓값 합 $N$에 대해 $P+N=2046$, $P-N=-14$를 연립해 $P$를 구한다.',
        tip: '$N$을 구하는 편이 더 작을 수도 있습니다! 여기서는 $N=1030$ 또는 $P=1016$ 둘 다 아주 깔끔합니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$P=1016$ (또는 $N=1030$)을 $2$의 거듭제곱의 합으로 분해해 각 항의 부호를 확정하고 홀수 항만 더한다.',
        tip: '$1030 = 1024 + 4 + 2 = 2^{10} + 2^2 + 2^1$이므로 음수인 항이 딱 3개($a_1, a_2, a_{10}$)뿐임을 1초 만에 알 수 있습니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '절댓값 일반항과 총합 계산',
        content: tex`
          $|a_1| = 2$, $|a_{n+1}| = 2|a_n|$이므로 모든 자연수 $n$에 대하여 $|a_n| = 2^n$입니다.<br/>
          제$1$항부터 제$10$항까지 절댓값의 총합은
          $$\sum_{n=1}^{10} |a_n| = \sum_{n=1}^{10} 2^n = \frac{2(2^{10}-1)}{2-1} = 2048 - 2 = 2046$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '양수 항과 음수 항의 합 연립',
        content: tex`
          $a_1, \dots, a_{10}$ 중 양수인 항들의 합을 $P$, 음수인 항들의 절댓값 합을 $N$이라 하면:
          $$P + N = 2046, \qquad P - N = -14$$
          두 식을 빼면 $2N = 2060 \implies \mathbf{N = 1030}$ (그리고 $P = 1016$)입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '이진법 분해로 부호 확정 및 홀수 항 합 계산',
        content: tex`
          $N = 1030$을 서로 다른 $2^k$ ($1 \le k \le 10$)의 합으로 표현하면 이진법 표현의 유일성에 의해:
          $$1030 = 1024 + 4 + 2 = 2^{10} + 2^2 + 2^1$$
          따라서 <strong>음수인 항은 오직 $a_1, a_2, a_{10}$뿐</strong>이고, 나머지 항 $a_3, a_4, \dots, a_9$는 모두 양수입니다.<br/><br/>
          구하는 홀수 번째 항들의 합은:
          $$a_1 + a_3 + a_5 + a_7 + a_9 = -2^1 + 2^3 + 2^5 + 2^7 + 2^9$$
          $$= -2 + 8 + 32 + 128 + 512 = 678$$
        `
      }
    ]
  },

  {
    id: '2022-common-22',
    year: 2022,
    era: 'post',
    track: '공통',
    number: 22,
    subject: '미적분Ⅰ',
    title: '닫힌구간 $[t, t+2]$ 내 도함수 실근 개수 함수 $g(t)$',
    difficulty: '최상 · 킬러',
    statement: tex`
      <p>최고차항의 계수가 $\dfrac{1}{2}$인 삼차함수 $f(x)$와 실수 $t$에 대하여 방정식 $f'(x)=0$이 닫힌구간 $[t, t+2]$에서 갖는 실근의 개수를 $g(t)$라 할 때, 함수 $g(t)$는 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) 모든 실수 $a$에 대하여 $\displaystyle\lim_{t \to a+} g(t) + \lim_{t \to a-} g(t) \le 2$이다.</p>
        <p>(나) $g(f(1)) = g(f(4)) = 2$, $g(f(0)) = 1$</p>
      </div>
      <p>$f(5)$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '9',
    acceptedAnswers: ['9'],
    answerDisplay: '9',
    concepts: [
      {
        code: '개념 A',
        title: '슬라이딩 윈도우 구간 $[t, t+2]$와 실근 개수 $g(t)$',
        formula: tex`f'(x)=0\text{의 두 실근 } \alpha < \beta \text{ 의 간격 } \beta - \alpha \text{ 에 따른 } g(t)`,
        why: '길이 2짜리 창문 $[t, t+2]$를 움직일 때 두 근 $\\alpha, \\beta$를 동시에 담을 수 있는지 여부는 간격 $\\beta - \\alpha$에 달려 있습니다.'
      },
      {
        code: '개념 B',
        title: '좌극한 + 우극한 조건으로 간격 $\\beta - \\alpha = 2$ 확정',
        formula: tex`\beta-\alpha < 2 \implies g(t)=2\text{인 구간 존재 (극한 합 }4\text{, 모순)},\quad \beta-\alpha > 2 \implies g(t)\le 1\text{ (모순)}`,
        why: '조건 (가)와 (나)를 동시에 만족하려면 두 극값의 $x$좌표 간격이 정확히 $2$여야 합니다!'
      },
      {
        code: '개념 C',
        title: '삼차함수의 비율 관계 ($2:1$)로 식 즉시 작성',
        formula: tex`f(1)=f(4)=\alpha \implies \text{극값과 교점의 간격 } 4-1=3 \text{ (비율 } 2:1 \implies 2\text{와 }1\text{)}`,
        why: '극대(또는 극소)에서 그은 수평선이 삼차함수와 다시 만나는 거리가 극값 간격의 $1.5$배($2 \\times \\frac{3}{2} = 3$)로 딱 맞아떨어집니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '조건 (가)와 (나)의 $g(f(1))=2$를 결합해 $f\'(x)=0$의 두 실근 $\\alpha, \\beta$의 차가 $\\beta - \\alpha = 2$임을 밝힌다.',
        tip: '간격이 정확히 $2$일 때만 $g(t)=2$인 점이 $t=\\alpha$ 단 하나 존재하고 극한 합이 $2$ 이하가 됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '$g(t)=2$인 유일한 점이 $t=\\alpha$이므로 $f(1)=f(4)=\\alpha$임을 얻고, 삼차함수 비율 관계로 가능한 두 개형($\\alpha=1$ 또는 $\\alpha=2$)을 구한다.',
        tip: '극대/극소 간격이 $2$이고 $f(1)=f(4)$이므로 $1$과 $4$ 중 하나가 극점($\\alpha$ 또는 $\\alpha+2$)입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        action: '남은 조건 $g(f(0))=1$을 두 후보에 대입해 유일한 $f(x)$를 확정하고 $f(5)$를 구한다.',
        tip: '$g(f(0))=1$은 닫힌구간 $[f(0), f(0)+2]$ 안에 $\\alpha$ 또는 $\\alpha+2$ 중 정확히 1개만 들어있다는 뜻입니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '두 극점 사이의 간격 $\\beta - \\alpha = 2$ 확정',
        content: tex`
          조건 (나)에서 $g(f(1))=2$이므로 $f'(x)=0$은 서로 다른 두 실근 $\alpha < \beta$를 가져야 하며, $\beta - \alpha \le 2$여야 합니다.<br/>
          만약 $\beta - \alpha < 2$라면, $\beta - 2 < t < \alpha$인 열린구간에서 항상 $g(t)=2$이므로 이 구간의 점 $a$에서 $\lim_{t\to a+}g(t) + \lim_{t\to a-}g(t) = 2 + 2 = 4 > 2$가 되어 조건 (가)에 모순입니다.<br/>
          따라서 <strong>$\beta - \alpha = 2$</strong> (즉 $\beta = \alpha + 2$)입니다.<br/>
          이때 $g(t)=2$가 되는 실수 $t$는 오직 <strong>$t = \alpha$</strong>뿐입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '$f(1)=f(4)=\\alpha$와 삼차함수 비율 관계 적용',
        content: tex`
          $g(f(1)) = g(f(4)) = 2$이므로 <strong>$f(1) = f(4) = \alpha$</strong>입니다.<br/>
          $f'(x) = \\dfrac{3}{2}(x-\\alpha)(x-\\alpha-2)$이고 $f(4) - f(1) = \\int_1^4 f'(x)\,dx = 0$입니다.<br/>
          삼차함수에서 두 극점 사이의 거리가 $2$일 때, 극점에서 그은 수평선이 곡선과 다시 만나는 점까지의 거리는 비율 관계($2:1$)에 의해 $2 \times \dfrac{3}{2} = 3$입니다. 마침 $4 - 1 = 3$이므로 가능한 경우는 딱 2가지입니다:<br/>
          • <strong>[후보 1]</strong> $x=1$이 극대점($\alpha = 1$, $\beta = 3$): $f(x) = \dfrac{1}{2}(x-1)^2(x-4) + 1$<br/>
          • <strong>[후보 2]</strong> $x=4$가 극소점($\alpha = 2$, $\beta = 4$): $f(x) = \dfrac{1}{2}(x-4)^2(x-1) + 2$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 A'],
        title: '$g(f(0))=1$로 함수 확정 및 $f(5)$ 계산',
        content: tex`
          • <strong>[후보 1]</strong> ($\alpha=1, \beta=3$): $f(0) = \dfrac{1}{2}(1)(-4) + 1 = -1$.<br/>
          닫힌구간 $[f(0), f(0)+2] = [-1, 1]$에는 두 근 $\{1, 3\}$ 중 $1$만 포함되므로 $g(f(0)) = 1$ (조건 만족!)<br/>
          • <strong>[후보 2]</strong> ($\alpha=2, \beta=4$): $f(0) = \dfrac{1}{2}(16)(-1) + 2 = -6$.<br/>
          닫힌구간 $[-6, -4]$에는 두 근 $\{2, 4\}$가 하나도 포함되지 않으므로 $g(f(0)) = 0$ (모순!)<br/><br/>
          따라서 $f(x) = \dfrac{1}{2}(x-1)^2(x-4) + 1$이고,
          $$f(5) = \frac{1}{2}(5-1)^2(5-4) + 1 = \frac{1}{2} \times 16 \times 1 + 1 = 9$$
        `
      }
    ]
  },

  {
    id: '2022-calc-30',
    year: 2022,
    era: 'post',
    track: '미적분',
    number: 30,
    subject: '미적분',
    title: '역함수 항등식 $g(2x)=2f(x)$와 부분적분·정적분',
    difficulty: '최상 · 선택 킬러',
    statement: tex`
      <p>실수 전체의 집합에서 증가하고 미분가능한 함수 $f(x)$가 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $f(1) = 1$, $\displaystyle\int_1^2 f(x)\,dx = \dfrac{5}{4}$</p>
        <p>(나) 함수 $f(x)$의 역함수를 $g(x)$라 할 때, $x \ge 1$인 모든 실수 $x$에 대하여 $g(2x) = 2f(x)$이다.</p>
      </div>
      <p>$\displaystyle\int_1^8 x f'(x)\,dx = \dfrac{q}{p}$일 때, $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [4점]</p>
    `,
    choices: null,
    answer: '143',
    acceptedAnswers: ['143'],
    answerDisplay: '143',
    concepts: [
      {
        code: '개념 A',
        title: '부분적분법으로 구하는 식 변형',
        formula: tex`\int_1^8 x f'(x)\,dx = \big[x f(x)\big]_1^8 - \int_1^8 f(x)\,dx`,
        why: '$f\'(x)$를 모르므로 부분적분을 써서 우리가 다룰 수 있는 $\\int_1^8 f(x)\\,dx$ 형태로 바꿉니다.'
      },
      {
        code: '개념 B',
        title: '역함수 항등식으로 함숫값 $f(2), f(4), f(8)$ 연쇄 도출',
        formula: tex`g(2x) = 2f(x) \iff f(2f(x)) = 2x`,
        why: '$f(1)=1$을 시작점으로 대입하면 $f(2)=2$, $f(4)=4$, $f(8)=8$이 도미노처럼 나옵니다.'
      },
      {
        code: '개념 C',
        title: '역함수의 정적분(직사각형 넓이) + 치환적분',
        formula: tex`\int_a^b f(x)\,dx + \int_{f(a)}^{f(b)} g(y)\,dy = b f(b) - a f(a)`,
        why: '구간 $[1,2] \\to [2,4] \\to [4,8]$로 2배씩 넓히면서 $g(2x)=2f(x)$ 치환적분과 직사각형 넓이 공식을 번갈아 적용합니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '구하는 정적분 $\\int_1^8 x f\'(x)\\,dx$에 부분적분법을 적용해 $8f(8)-f(1)-\\int_1^8 f(x)\\,dx$로 바꾼다.',
        tip: '먼저 목표 식을 정리해 두어야 무엇($f(8)$과 $\\int_1^8 f$)을 구해야 할지 명확해집니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '조건 (나) $g(2x)=2f(x)$를 $f(2f(x))=2x$로 바꾸고 $x=1, 2, 4$를 차례로 대입해 $f(2), f(4), f(8)$을 구한다.',
        tip: '적분 구간을 $[1,2]$, $[2,4]$, $[4,8]$로 쪼갤 수 있는 발판이 마련됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '치환적분($\\int_{2a}^{2b} g(y)dy = 4\\int_a^b f(x)dx$)과 역함수 정적분 공식으로 $\\int_2^4 f(x)dx$, $\\int_4^8 f(x)dx$를 순차 계산한다.',
        tip: '구간이 2배 커질 때마다 $g$의 적분이 $4$배의 $f$ 적분으로 연결됩니다.'
      },
      {
        step: 4,
        conceptCodes: ['개념 A'],
        action: '구한 값들을 1단계 식에 대입하여 $\\frac{q}{p}$와 $p+q$를 완성한다.',
        tip: '분수 계산 후 기약분수인지 확인하세요.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '부분적분으로 목표 식 정리',
        content: tex`
          부분적분법을 적용하면:
          $$\int_1^8 x f'(x)\,dx = \big[x f(x)\big]_1^8 - \int_1^8 f(x)\,dx = 8f(8) - f(1) - \int_1^8 f(x)\,dx$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$f(2), f(4), f(8)$ 연쇄 구하기',
        content: tex`
          $g(2x) = 2f(x)$의 양변에 $f$를 합성하면 $f(2f(x)) = 2x$입니다.<br/>
          • $x=1$: $f(2f(1)) = 2 \implies f(2) = 2$<br/>
          • $x=2$: $f(2f(2)) = 4 \implies f(4) = 4$<br/>
          • $x=4$: $f(2f(4)) = 8 \implies f(8) = 8$
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '구간별 정적분 $\\int_2^4 f$, $\\int_4^8 f$ 계산',
        content: tex`
          $y=2x$로 치환하면 $\displaystyle\int_{2a}^{2b} g(y)\,dy = \int_a^b g(2x)\cdot 2\,dx = 4\int_a^b f(x)\,dx$입니다.<br/><br/>
          1) 구간 $[2, 4]$:
          $$\int_2^4 g(y)\,dy = 4\int_1^2 f(x)\,dx = 4 \times \frac{5}{4} = 5$$
          역함수 정적분 공식($f(2)=2, f(4)=4$)에 의해:
          $$\int_2^4 f(x)\,dx = (4\times 4 - 2\times 2) - \int_2^4 g(y)\,dy = 12 - 5 = 7$$<br/>
          2) 구간 $[4, 8]$:
          $$\int_4^8 g(y)\,dy = 4\int_2^4 f(x)\,dx = 4 \times 7 = 28$$
          마찬가지로($f(4)=4, f(8)=8$):
          $$\int_4^8 f(x)\,dx = (8\times 8 - 4\times 4) - \int_4^8 g(y)\,dy = 48 - 28 = 20$$
        `
      },
      {
        step: 4,
        conceptCodes: ['개념 A'],
        title: '최종 대입 및 $p+q$ 도출',
        content: tex`
          $$\int_1^8 f(x)\,dx = \frac{5}{4} + 7 + 20 = \frac{113}{4}$$
          따라서 1단계 식에 $f(8)=8$, $f(1)=1$과 함께 대입하면:
          $$\int_1^8 x f'(x)\,dx = (8\times 8 - 1\times 1) - \frac{113}{4} = 63 - \frac{113}{4} = \frac{139}{4}$$
          $139$와 $4$는 서로소이므로 $p=4, q=139$,
          $$\therefore\; p + q = 143$$
        `
      }
    ]
  },

  // =========================================================================
  // 개정 전 (2020 ~ 2021학년도) — 가형/나형 20, 21, 29, 30
  // =========================================================================
  {
    id: '2021-na-20',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 20,
    subject: '미적분Ⅰ',
    title: '정적분으로 정의된 함수가 오직 하나의 극값을 가질 조건',
    difficulty: '상 · 개정 전 20번 킬러',
    statement: tex`
      <p>실수 $a$ ($a > 1$)에 대하여 함수 $f(x)$가</p>
      <div class="condition-box">
        $$f(x) = (x+1)(x-1)(x-a)$$
      </div>
      <p>일 때, 함수 $g(x)$를</p>
      <div class="condition-box">
        $$g(x) = x^2 \int_0^x f(t)\,dt - \int_0^x t^2 f(t)\,dt$$
      </div>
      <p>라 하자. 함수 $g(x)$가 오직 하나의 극값을 갖도록 하는 실수 $a$의 최댓값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '$\\dfrac{3\\sqrt{2}}{2}$' },
      { label: '②', value: '2', text: '$\\dfrac{3\\sqrt{3}}{2}$' },
      { label: '③', value: '3', text: '$\\sqrt{5}$' },
      { label: '④', value: '4', text: '$\\sqrt{6}$' },
      { label: '⑤', value: '5', text: '$\\sqrt{7}$' }
    ],
    answer: '4',
    acceptedAnswers: ['4', '④', 'sqrt(6)', '√6'],
    answerDisplay: '④ √6',
    concepts: [
      {
        code: '개념 A',
        title: '곱의 미분법 & 정적분으로 정의된 함수의 미분',
        formula: tex`\frac{d}{dx}\!\left(x^2\int_0^x f(t)\,dt - \int_0^x t^2 f(t)\,dt\right) = 2x\int_0^x f(t)\,dt`,
        why: '미분하면 뒤의 $x^2 f(x)$ 항이 깔끔하게 상쇄되어 $g\'(x)$가 인수분해된 형태로 나옵니다.'
      },
      {
        code: '개념 B',
        title: '인수 $x^2$의 제거와 부호 변화 분석',
        formula: tex`F(x) = \int_0^x f(t)\,dt = x \cdot h(x) \implies g'(x) = 2x^2 h(x)`,
        why: '$F(0)=0$이므로 $F(x)$는 반드시 $x$를 인수로 갖습니다. 따라서 $g\'(x)$ 앞의 $2x^2 \\ge 0$은 부호를 절대 바꾸지 못합니다!'
      },
      {
        code: '개념 C',
        title: '삼차함수 $h(x)$의 부호 변화가 1번뿐일 조건',
        formula: tex`h(x)\text{의 극솟값 } \ge 0 \quad (\text{양의 극소점 } x_0 > 0\text{에서 } h(x_0) \ge 0)`,
        why: '$h(0)=a>0$이므로 음수 쪽에서 근 1개를 반드시 갖습니다. 양수 쪽에서 $x$축을 뚫지 않으려면 양의 극솟값이 $0$ 이상이어야 합니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$g(x)$를 미분하여 $g\'(x) = 2x \\int_0^x f(t)\\,dt$로 간단히 만든다.',
        tip: '앞 항에 곱의 미분법을 쓰면 $+x^2 f(x)$가 나와 뒤 항의 $-x^2 f(x)$와 소거됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$f(t)=t^3-at^2-t+a$를 적분해 $x$를 묶어내어 $g\'(x)=2x^2 h(x)$ 꼴의 삼차함수 $h(x)$를 얻는다.',
        tip: '$2x^2 \\ge 0$이므로 극값의 개수는 오직 삼차함수 $h(x)$가 $x$축을 뚫는 횟수와 같습니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$h(x)$의 양의 극소점 $x_0$에서 $h(x_0) \\ge 0$ 조건을 풀거나 $h(x) \\ge 0$을 $a$에 관해 분리해 $a$의 최댓값을 구한다.',
        tip: '$h(x)=\\frac{x^3}{4}-\\frac{x}{2}+a(1-\\frac{x^2}{3}) \\ge 0$에서 $a$를 분리하면 미분 계산이 훨씬 깔끔합니다!'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$g(x)$ 미분하기',
        content: tex`
          곱의 미분법과 정적분의 미분을 적용하면:
          $$g'(x) = 2x\int_0^x f(t)\,dt + x^2 f(x) - x^2 f(x) = 2x\int_0^x f(t)\,dt$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '인수 $x^2$ 묶어내고 $h(x)$ 도출',
        content: tex`
          $f(t) = (t^2-1)(t-a) = t^3 - at^2 - t + a$이므로 적분하면:
          $$\int_0^x f(t)\,dt = \frac{1}{4}x^4 - \frac{a}{3}x^3 - \frac{1}{2}x^2 + ax = x\left(\frac{1}{4}x^3 - \frac{a}{3}x^2 - \frac{1}{2}x + a\right)$$
          $h(x) = \dfrac{1}{4}x^3 - \dfrac{a}{3}x^2 - \dfrac{1}{2}x + a$라 두면 $g'(x) = 2x^2 h(x)$입니다.<br/>
          $2x^2 \ge 0$이므로 $g(x)$가 오직 하나의 극값을 가지려면 삼차함수 $h(x)$의 부호가 실수 전체에서 오직 한 번만 바뀌어야 합니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$x > 0$에서 $h(x) \\ge 0$ 조건으로 $a$의 최댓값 구하기',
        content: tex`
          $h(0) = a > 0$이고 $h'(x) = \dfrac{3}{4}x^2 - \dfrac{2a}{3}x - \dfrac{1}{2} = 0$은 음근 1개, 양근 1개를 갖습니다.<br/>
          따라서 $x < 0$에서 극댓값($>0$)을 갖고 음근에서 $x$축을 한 번 뚫으므로, $x > 0$에서 $h(x) \ge 0$이면 부호 변화가 오직 1번뿐입니다.<br/>
          양수 $x$에 대해 $h(x) \ge 0$을 정리하면:
          $$\frac{x^3 - 2x}{4} \ge a\left(\frac{x^2 - 3}{3}\right)$$
          • $0 < x \le \sqrt{3}$: $x^2-3 \le 0$이고 $h(x) = \frac{x}{4}(x^2-2) + a(1-\frac{x^2}{3})$에서, 특히 $x > \sqrt{3}$일 때만 $a$의 상한이 생깁니다:<br/>
          $$a \le \frac{3(x^3 - 2x)}{4(x^2 - 3)} = \frac{3}{4}\left(x + \frac{x}{x^2-3}\right) \quad (x > \sqrt{3})$$
          우변을 $k(x) = \dfrac{3}{4}\!\left(x + \dfrac{x}{x^2-3}\right)$라 두고 미분하면:
          $$k'(x) = \frac{3}{4}\left(1 + \frac{(x^2-3)-2x^2}{(x^2-3)^2}\right) = \frac{3}{4} \cdot \frac{(x^2-3)^2 - x^2 - 3}{(x^2-3)^2} = \frac{3}{4}\cdot\frac{x^4 - 7x^2 + 6}{(x^2-3)^2}$$
          분자 $(x^2-1)(x^2-6) = 0$에서 $x > \sqrt{3}$인 극소점은 $x = \sqrt{6}$입니다.<br/>
          따라서 최솟값은
          $$k(\sqrt{6}) = \frac{3}{4}\left(\sqrt{6} + \frac{\sqrt{6}}{6-3}\right) = \frac{3}{4} \cdot \frac{4\sqrt{6}}{3} = \sqrt{6}$$
          $$\therefore\; a \text{의 최댓값은 } \sqrt{6} \text{ (④)}$$
        `
      }
    ]
  },

  {
    id: '2021-na-21',
    year: 2021,
    era: 'pre',
    track: '나형',
    number: 21,
    subject: '대수',
    title: '짝수·홀수 인덱스 점화식과 $a_2$ 결정',
    difficulty: '상 · 개정 전 21번 킬러',
    statement: tex`
      <p>수열 $\{a_n\}$은 $0 < a_1 < 1$이고, 모든 자연수 $n$에 대하여 다음 조건을 만족시킨다.</p>
      <div class="condition-box">
        <p>(가) $a_{2n} = a_2 \times a_n + 1$</p>
        <p>(나) $a_{2n+1} = a_2 \times a_n - 2$</p>
      </div>
      <p>$a_7 = 2$일 때, $a_{25}$의 값은? [4점]</p>
    `,
    choices: [
      { label: '①', value: '1', text: '78' },
      { label: '②', value: '2', text: '80' },
      { label: '③', value: '3', text: '82' },
      { label: '④', value: '4', text: '84' },
      { label: '⑤', value: '5', text: '86' }
    ],
    answer: '3',
    acceptedAnswers: ['3', '③', '82'],
    answerDisplay: '③ 82',
    concepts: [
      {
        code: '개념 A',
        title: '$n=1$ 대입으로 $a_1, a_2, a_3$ 사이의 핵심 관계 도출',
        formula: tex`a_2 = a_2 a_1 + 1,\qquad a_3 = a_2 a_1 - 2 = a_2 - 3`,
        why: '조건 (가)와 (나)의 우변 앞부분 $a_2 a_n$이 똑같으므로, 두 식을 빼면 $a_{2n} - a_{2n+1} = 3$이 항상 성립합니다!'
      },
      {
        code: '개념 B',
        title: '인덱스 이진 트리 추적 ($7 \\to 3 \\to 1$)',
        formula: tex`a_7 = a_2 a_3 - 2 = a_2(a_2 - 3) - 2 = 2`,
        why: '홀수 $7 = 2\\times 3 + 1$이므로 $a_7$은 $a_3$으로, $a_3$은 $a_2$로 표현되어 $a_2$에 관한 이차방정식이 완성됩니다.'
      },
      {
        code: '개념 C',
        title: '목표 항 $a_{25}$까지의 최단 경로 ($25 \\leftarrow 12 \\leftarrow 6 \\leftarrow 3$)',
        formula: tex`25 = 2(12)+1,\; 12 = 2(6),\; 6 = 2(3)`,
        why: '1부터 25까지 다 구할 필요 없이, $25$를 2로 나누며 거꾸로 올라가면 딱 3단계($a_3 \\to a_6 \\to a_{12} \\to a_{25}$)면 끝납니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '$n=1$을 대입해 $a_2(1-a_1)=1$ (따라서 $a_2 > 1$)과 $a_3 = a_2 - 3$을 얻는다.',
        tip: '$0 < a_1 < 1$ 조건은 $a_2$의 두 이차방정식 해 중 하나를 거르는 결정적 열쇠입니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '$a_7 = a_2 a_3 - 2 = 2$에 $a_3 = a_2 - 3$을 대입해 이차방정식을 풀어 $a_2 = 4$를 확정한다.',
        tip: '인수분해 $(a_2-4)(a_2+1)=0$에서 $a_2 > 1$이므로 $a_2=4$입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$a_3 \\to a_6 \\to a_{12} \\to a_{25}$ 순서로 점화식을 3번만 적용해 $a_{25}$를 계산한다.',
        tip: '짝수면 $\\times 4 + 1$, 홀수면 $\\times 4 - 2$를 적용합니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '$a_2$의 범위와 $a_3$ 관계식 도출',
        content: tex`
          조건 (가)에 $n=1$을 대입하면 $a_2 = a_2 a_1 + 1 \implies a_2(1-a_1) = 1$입니다.<br/>
          $0 < a_1 < 1$이므로 $0 < 1-a_1 < 1$이고, 따라서 <strong>$a_2 > 1$</strong>입니다.<br/>
          또한 조건 (나)에 $n=1$을 대입하면 $a_3 = a_2 a_1 - 2$이고, $a_2 a_1 = a_2 - 1$이므로
          $$a_3 = (a_2 - 1) - 2 = a_2 - 3$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$a_7 = 2$로 $a_2$ 값 확정',
        content: tex`
          조건 (나)에 $n=3$을 대입하면:
          $$a_7 = a_2 a_3 - 2 = a_2(a_2 - 3) - 2 = 2$$
          $$a_2^2 - 3a_2 - 4 = 0 \implies (a_2 - 4)(a_2 + 1) = 0$$
          $a_2 > 1$이므로 <strong>$a_2 = 4$</strong>입니다. (이때 $a_1 = \dfrac{3}{4} \in (0, 1)$, $a_3 = 4 - 3 = 1$)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$a_3 \\to a_6 \\to a_{12} \\to a_{25}$ 계산',
        content: tex`
          $a_2 = 4$이므로 $a_{2n} = 4a_n + 1$, $a_{2n+1} = 4a_n - 2$입니다.<br/>
          • $a_3 = 1$<br/>
          • $a_6 = 4a_3 + 1 = 4(1) + 1 = 5$<br/>
          • $a_{12} = 4a_6 + 1 = 4(5) + 1 = 21$<br/>
          • $a_{25} = 4a_{12} - 2 = 4(21) - 2 = \mathbf{82}$<br/><br/>
          $$\therefore\; \text{정답은 ③ } 82$$
        `
      }
    ]
  },

  {
    id: '2020-na-29',
    year: 2020,
    era: 'pre',
    track: '나형',
    number: 29,
    subject: '확률과 통계',
    title: '중복조합과 여사건을 이용한 분배 경우의 수',
    difficulty: '상 · 개정 전 29번 킬러',
    statement: tex`
      <p>세 명의 학생 $\mathrm{A, B, C}$에게 같은 종류의 사탕 $6$개와 같은 종류의 초콜릿 $5$개를 다음 규칙에 따라 남김없이 나누어 주는 경우의 수를 구하시오. (단, 사탕이나 초콜릿을 받지 못하는 학생이 있을 수 있다.) [4점]</p>
      <div class="condition-box">
        <p>(가) 학생 $\mathrm{A}$가 받는 사탕의 개수는 $1$ 이상이다.</p>
        <p>(나) 학생 $\mathrm{B}$가 받는 초콜릿의 개수는 $1$ 이상이다.</p>
        <p>(다) 학생 $\mathrm{C}$가 받는 사탕의 개수와 초콜릿의 개수의 합은 $1$ 이상이다.</p>
      </div>
    `,
    choices: null,
    answer: '285',
    acceptedAnswers: ['285'],
    answerDisplay: '285',
    concepts: [
      {
        code: '개념 A',
        title: '같은 물건의 분배 = 중복조합 ($ {}_n\\mathrm{H}_r$)',
        formula: tex`x + y + z = r\;(x,y,z \ge 0) \implies {}_3\mathrm{H}_r = {}_{r+2}\mathrm{C}_r`,
        why: '같은 종류의 사탕과 초콜릿은 개수만 구분되므로 부정방정식의 음이 아닌 정수해의 개수와 같습니다.'
      },
      {
        code: '개념 B',
        title: '하한 조건($\\ge 1$)의 치환 처리',
        formula: tex`a \ge 1 \implies a' = a - 1 \ge 0 \text{ 으로 미리 1개 지급}`,
        why: 'A에게 사탕 1개, B에게 초콜릿 1개를 먼저 주고 남은 것만 분배하면 됩니다.'
      },
      {
        code: '개념 C',
        title: '여사건의 원리 ("합이 1 이상"의 부정)',
        formula: tex`\text{(다)의 부정: } c_1 + c_2 = 0 \iff c_1 = 0 \text{ 이고 } c_2 = 0`,
        why: 'C가 사탕만 받거나, 초콜릿만 받거나, 둘 다 받는 3가지로 나누는 것보다 "C가 아무것도 못 받는 경우" 1가지를 빼는 것이 훨씬 빠릅니다.'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        action: '조건 (가)와 (나)만 만족하는 전체 경우의 수를 사탕 분배와 초콜릿 분배의 곱으로 구한다.',
        tip: 'A에게 사탕 1개, B에게 초콜릿 1개를 미리 주면 사탕 5개, 초콜릿 4개를 3명에게 자유 분배하는 문제가 됩니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        action: '조건 (가), (나)를 만족하면서 조건 (다)를 어기는 경우(C가 사탕 0개, 초콜릿 0개)의 수를 구한다.',
        tip: 'C를 제외하고 A, B 두 명에게만 남은 사탕 5개와 초콜릿 4개를 나누어 주면 됩니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '1단계 전체 경우의 수에서 2단계 여사건의 경우의 수를 빼서 정답을 도출한다.',
        tip: '독립된 두 사건(사탕, 초콜릿)은 곱의 법칙으로 묶고 마지막에 뺍니다.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A', '개념 B'],
        title: '조건 (가), (나)를 만족하는 전체 경우의 수',
        content: tex`
          • <strong>사탕 분배</strong>: A에게 미리 $1$개를 주고 남은 $5$개를 A, B, C에게 분배:
          $$ {}_3\mathrm{H}_5 = {}_{7}\mathrm{C}_5 = {}_{7}\mathrm{C}_2 = 21$$
          • <strong>초콜릿 분배</strong>: B에게 미리 $1$개를 주고 남은 $4$개를 A, B, C에게 분배:
          $$ {}_3\mathrm{H}_4 = {}_{6}\mathrm{C}_4 = {}_{6}\mathrm{C}_2 = 15$$
          따라서 (가), (나)를 모두 만족하는 전체 경우의 수는 $21 \times 15 = 315$입니다.
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 C'],
        title: '여사건(C가 아무것도 받지 못하는 경우) 계산',
        content: tex`
          조건 (다)의 부정은 "C가 사탕도 $0$개, 초콜릿도 $0$개 받는 경우"입니다.<br/>
          • 남은 사탕 $5$개를 A, B 두 명에게 분배: $ {}_2\mathrm{H}_5 = {}_6\mathrm{C}_5 = 6$<br/>
          • 남은 초콜릿 $4$개를 A, B 두 명에게 분배: $ {}_2\mathrm{H}_4 = {}_5\mathrm{C}_4 = 5$<br/>
          따라서 여사건의 경우의 수는 $6 \times 5 = 30$입니다.
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '최종 경우의 수 계산',
        content: tex`
          구하는 경우의 수는 (전체) $-$ (여사건)이므로:
          $$315 - 30 = 285$$
        `
      }
    ]
  },

  {
    id: '2020-ga-30',
    year: 2020,
    era: 'pre',
    track: '가형',
    number: 30,
    subject: '미적분',
    title: '로그곡선과 지수곡선의 공통접선과 음함수 미분',
    difficulty: '최상 · 개정 전 30번 킬러',
    statement: tex`
      <p>양의 실수 $t$에 대하여 곡선 $y = t^3 \ln(x-t)$가 곡선 $y = 2e^{x-a}$과 오직 한 점에서 만나도록 하는 실수 $a$의 값을 $f(t)$라 하자.</p>
      <p>$\left\{f'\!\left(\dfrac{1}{3}\right)\right\}^2$의 값을 구하시오. [4점]</p>
    `,
    choices: null,
    answer: '64',
    acceptedAnswers: ['64'],
    answerDisplay: '64',
    concepts: [
      {
        code: '개념 A',
        title: '볼록성(위로 볼록 vs 아래로 볼록)과 공통접선 조건',
        formula: tex`t^3 \ln(x-t) = 2e^{x-a}, \qquad \frac{t^3}{x-t} = 2e^{x-a}`,
        why: '위로 볼록한 로그곡선과 아래로 볼록한 지수곡선이 오직 한 점에서 만나려면 반드시 접해야 합니다.'
      },
      {
        code: '개념 B',
        title: '접점 치환 $u = x - t$의 상수성 발견',
        formula: tex`\ln(x-t) = \frac{1}{x-t} \implies u = x-t \text{ 는 } t\text{에 무관한 상수!}`,
        why: '두 식을 연립하면 $t^3$과 $2e^{x-a}$가 동시에 사라지면서 $x-t$가 $t$와 무관한 고정 상수임을 깨닫는 것이 이 문제의 전설적인 핵심입니다!'
      },
      {
        code: '개념 C',
        title: '로그를 취해 $a = f(t)$ 명시적 표현 후 미분',
        formula: tex`f(t) = t + u - 3\ln t + \ln(2u) \implies f'(t) = 1 - \frac{3}{t}`,
        why: '상수 $u$의 정확한 값을 몰라도 미분하면 $u$와 $\\ln(2u)$가 전부 $0$으로 날아갑니다!'
      }
    ],
    order: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        action: '두 곡선의 접점의 $x$좌표를 두고, 함숫값이 같다는 식과 미분계수가 같다는 식 2개를 연립한다.',
        tip: '지수함수는 미분해도 자기 자신이므로 두 식의 우변이 $2e^{x-a}$로 완전히 같습니다.'
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        action: '두 식의 좌변을 같다고 놓아 $\\ln(x-t) = \\frac{1}{x-t}$를 얻고, $u = x-t$가 $t$에 무관한 상수임을 확인한다.',
        tip: '$u$를 직접 구하려고 고민하지 마세요! 미분하면 사라질 상수입니다.'
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        action: '$x = t + u$를 대입하고 양변에 자연로그를 취해 $a = f(t)$를 $t$와 상수 $u$로 정리한 뒤, 미분하여 $f\'(1/3)$을 구한다.',
        tip: '마지막에 제곱 $\\{f\'(1/3)\\}^2$을 잊지 마세요.'
      }
    ],
    solutionSteps: [
      {
        step: 1,
        conceptCodes: ['개념 A'],
        title: '공통접선 연립방정식 세우기',
        content: tex`
          $y = t^3 \ln(x-t)$는 위로 볼록($y'' < 0$), $y = 2e^{x-a}$는 아래로 볼록($y'' > 0$)이므로 두 곡선이 오직 한 점에서 만나려면 그 점 $x$에서 서로 접해야 합니다.<br/>
          따라서 다음 두 식이 동시에 성립합니다:
          $$t^3 \ln(x-t) = 2e^{x-a} \quad \cdots \text{①}$$
          $$\frac{t^3}{x-t} = 2e^{x-a} \quad \cdots \text{②}$$
        `
      },
      {
        step: 2,
        conceptCodes: ['개념 B'],
        title: '$u = x - t$가 상수임을 발견',
        content: tex`
          ①과 ②의 우변이 같으므로 좌변끼리 같고, $t^3 > 0$을 약분하면:
          $$\ln(x-t) = \frac{1}{x-t}$$
          여기서 $u = x - t$라 두면 $u > 0$에서 증가함수 $\ln u$와 감소함수 $\dfrac{1}{u}$의 교점은 유일하며, 이 식에는 $t$가 전혀 들어있지 않습니다!<br/>
          즉, <strong>$u = x - t$는 $t$의 값에 관계없는 일정한 양의 상수</strong>입니다. (따라서 $x = t + u$)
        `
      },
      {
        step: 3,
        conceptCodes: ['개념 C'],
        title: '$f(t)$ 정리, 미분 및 최종 값 계산',
        content: tex`
          ②에 $x - t = u$와 $x = t + u$를 대입하면:
          $$2e^{t + u - a} = \frac{t^3}{u} \implies e^{t + u - a} = \frac{t^3}{2u}$$
          양변에 자연로그를 취하면:
          $$t + u - a = 3\ln t - \ln(2u)$$
          $$\implies a = f(t) = t - 3\ln t + \underbrace{u + \ln(2u)}_{\text{상수}}$$
          양변을 $t$에 대하여 미분하면 상수항은 모두 $0$이 되어:
          $$f'(t) = 1 - \frac{3}{t}$$
          $t = \dfrac{1}{3}$을 대입하면 $f'\!\left(\dfrac{1}{3}\right) = 1 - 9 = -8$이므로,
          $$\therefore\; \left\{f'\!\left(\frac{1}{3}\right)\right\}^2 = (-8)^2 = 64$$
        `
      }
    ]
  }
];

const EXCLUDED_SUBJECTS = new Set(['미적분', '기하']);

export const PROBLEMS = [
  ...BASE_PROBLEMS,
  ...MORE_PROBLEMS,
  ...EXTRA_PROBLEMS,
  ...ARCHIVE_PROBLEMS,
  ...GOAL_ALGEBRA_PROBLEMS,
  ...GOAL_CALC1_PROBLEMS,
  ...GOAL_PROB_PROBLEMS
]
  .filter((p) => !EXCLUDED_SUBJECTS.has(p.subject))
  .sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return a.number - b.number;
  });
