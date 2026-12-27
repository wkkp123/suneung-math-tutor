import { PROBLEMS } from './data/problems.js';
import { COACHING } from './data/coaching.js';
import { VISUALS } from './data/visuals.js';

const STORAGE_KEY = 'suneung-killer-tutor-solved-v1';

const state = {
  era: 'all',
  subject: 'all',
  yearRange: 'all',
  query: '',
  num: 'all',
  unsolvedOnly: false,
  selectedId: PROBLEMS[0].id,
  revealedSteps: 0,
  orderVisible: true,
  solvedIds: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')),
  selectedChoice: null
};

// DOM References
const el = {
  eraFilters: document.getElementById('eraFilters'),
  subjectFilters: document.getElementById('subjectFilters'),
  yearFilters: document.getElementById('yearFilters'),
  searchInput: document.getElementById('searchInput'),
  numFilters: document.getElementById('numFilters'),
  unsolvedOnlyBtn: document.getElementById('unsolvedOnlyBtn'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  subjectKpiRow: document.getElementById('subjectKpiRow'),

  problemList: document.getElementById('problemList'),
  listCount: document.getElementById('listCount'),
  progressText: document.getElementById('progressText'),
  progressPct: document.getElementById('progressPct'),
  progressBarFill: document.getElementById('progressBarFill'),

  problemMeta: document.getElementById('problemMeta'),
  problemTitle: document.getElementById('problemTitle'),
  problemBody: document.getElementById('problemBody'),
  problemChoices: document.getElementById('problemChoices'),
  userAnswerInput: document.getElementById('userAnswerInput'),
  checkAnswerBtn: document.getElementById('checkAnswerBtn'),
  answerFeedback: document.getElementById('answerFeedback'),
  toggleSolvedBtn: document.getElementById('toggleSolvedBtn'),

  coachSection: document.getElementById('coachSection'),
  coachGrid: document.getElementById('coachGrid'),
  visualSection: document.getElementById('visualSection'),
  visualCaption: document.getElementById('visualCaption'),
  visualBox: document.getElementById('visualBox'),
  conceptList: document.getElementById('conceptList'),
  orderTimeline: document.getElementById('orderTimeline'),
  toggleOrderBtn: document.getElementById('toggleOrderBtn'),

  solutionSteps: document.getElementById('solutionSteps'),
  revealNextStepBtn: document.getElementById('revealNextStepBtn'),
  revealAllStepsBtn: document.getElementById('revealAllStepsBtn'),
  resetStepsBtn: document.getElementById('resetStepsBtn'),
  finalAnswerBanner: document.getElementById('finalAnswerBanner'),
  takeawayCard: document.getElementById('takeawayCard')
};

function renderMath(container) {
  if (container && typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(container, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }
}

function saveSolved() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.solvedIds]));
}

function hasActiveFilters() {
  return (
    state.era !== 'all' ||
    state.subject !== 'all' ||
    state.yearRange !== 'all' ||
    state.num !== 'all' ||
    state.unsolvedOnly ||
    state.query.trim() !== ''
  );
}

function getFilteredProblems() {
  const q = state.query.trim().toLowerCase();
  return PROBLEMS.filter((p) => {
    if (state.era !== 'all' && p.era !== state.era) return false;
    if (state.subject !== 'all' && p.subject !== state.subject) return false;
    if (state.unsolvedOnly && state.solvedIds.has(p.id)) return false;
    if (state.num !== 'all') {
      if (state.num.includes('-')) {
        const [lo, hi] = state.num.split('-').map(Number);
        if (p.number < lo || p.number > hi) return false;
      } else if (String(p.number) !== state.num) {
        return false;
      }
    }
    if (state.yearRange !== 'all') {
      const [minY, maxY] = state.yearRange.split('-').map(Number);
      if (p.year < minY || p.year > maxY) return false;
    }
    if (q) {
      const cleanTitle = p.title.replace(/\$/g, '').replace(/\\mathrm\{([^}]*)\}/g, '$1');
      const hay = `${p.year} ${p.track} ${p.number}번 ${p.subject} ${p.title} ${cleanTitle} ${p.difficulty}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function getCurrentProblem() {
  return PROBLEMS.find((p) => p.id === state.selectedId) || PROBLEMS[0];
}

function getSubjectBadgeClass(subject) {
  if (subject === '대수') return 'badge-subj-alg';
  if (subject === '미적분Ⅰ') return 'badge-subj-calc';
  return 'badge-subj-prob';
}

function getExamLabel(p) {
  if (p.id.includes('-06-')) return `${p.year}학년도 6월 모평`;
  if (p.id.includes('-09-')) return `${p.year}학년도 9월 모평`;
  return `${p.year}학년도 수능`;
}

function updateProgress() {
  const validIds = new Set(PROBLEMS.map((p) => p.id));
  const doneCount = [...state.solvedIds].filter((id) => validIds.has(id)).length;
  const total = PROBLEMS.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  el.progressText.textContent = `${doneCount} / ${total}`;
  if (el.progressPct) el.progressPct.textContent = `${pct}%`;
  el.progressBarFill.style.width = `${pct}%`;

  // Render per-subject mastery mini-KPIs
  if (el.subjectKpiRow) {
    const subjects = [
      { key: '대수', label: '대수 (수Ⅰ)' },
      { key: '미적분Ⅰ', label: '미적분Ⅰ (수Ⅱ)' },
      { key: '확률과 통계', label: '확률과 통계' }
    ];
    el.subjectKpiRow.innerHTML = subjects
      .map(({ key, label }) => {
        const subProblems = PROBLEMS.filter((p) => p.subject === key);
        const subDone = subProblems.filter((p) => state.solvedIds.has(p.id)).length;
        return `
          <div class="kpi-mini-card">
            <span class="kpi-mini-label">${label}</span>
            <span class="kpi-mini-val">${subDone} / ${subProblems.length}</span>
          </div>
        `;
      })
      .join('');
  }

  if (el.resetFiltersBtn) {
    el.resetFiltersBtn.hidden = !hasActiveFilters();
  }
  if (el.unsolvedOnlyBtn) {
    el.unsolvedOnlyBtn.classList.toggle('active', state.unsolvedOnly);
  }
}

function renderProblemList() {
  const filtered = getFilteredProblems();
  el.listCount.textContent = `${filtered.length}문항`;

  if (filtered.length === 0) {
    el.problemList.innerHTML = `
      <div style="padding:22px 14px;text-align:center;color:#64748b;font-size:13px;line-height:1.6;">
        선택하신 필터 조건에 해당하는 문항이 없습니다.<br/>
        <strong>필터 초기화</strong>를 눌러 전체 커리큘럼을 확인해보세요.
      </div>
    `;
    return;
  }

  // Ensure selectedId is in filtered list
  if (!filtered.some((p) => p.id === state.selectedId)) {
    state.selectedId = filtered[0].id;
    state.revealedSteps = 0;
    state.selectedChoice = null;
  }

  el.problemList.innerHTML = filtered
    .map((p) => {
      const isActive = p.id === state.selectedId;
      const isSolved = state.solvedIds.has(p.id);
      const subjClass = getSubjectBadgeClass(p.subject);
      const isTopKiller = [15, 21, 22, 29, 30].includes(p.number);
      const examLabel = getExamLabel(p);

      return `
        <button class="problem-item ${isActive ? 'active' : ''}" data-id="${p.id}" type="button">
          <div class="problem-item-top">
            <div class="item-badge-row">
              <span class="mini-badge badge-num ${isTopKiller ? 'is-killer' : ''}">${p.number}번</span>
              <span class="mini-badge ${subjClass}">${p.subject}</span>
              <span class="mini-badge badge-track">${p.track}</span>
            </div>
            ${isSolved ? '<span class="solved-dot">MASTERED</span>' : ''}
          </div>
          <div class="problem-item-title">${examLabel}</div>
          <div class="problem-item-sub">${p.title}</div>
        </button>
      `;
    })
    .join('');

  el.problemList.querySelectorAll('.problem-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedId = btn.dataset.id;
      state.revealedSteps = 0;
      state.selectedChoice = null;
      renderAll();
    });
  });

  renderMath(el.problemList);
}

function highlightConcepts(codes) {
  el.conceptList.querySelectorAll('.concept-card').forEach((card) => {
    const isMatch = codes.includes(card.dataset.code);
    card.classList.toggle('highlighted', isMatch);
  });
}

function renderCurrentProblem() {
  const p = getCurrentProblem();
  const eraText = p.era === 'post' ? '통합수능 체제' : '가/나형 체제';
  const examLabel = getExamLabel(p);
  const isSolved = state.solvedIds.has(p.id);

  // Meta badges
  el.problemMeta.innerHTML = `
    <span class="meta-chip accent">${examLabel} · ${p.track} ${p.number}번</span>
    <span class="meta-chip subject">2028 ${p.subject}</span>
    <span class="meta-chip">${eraText}</span>
    <span class="meta-chip killer">${p.difficulty}</span>
  `;

  el.problemTitle.textContent = p.title;
  el.problemBody.innerHTML = p.statement;

  // Choices
  if (p.choices && p.choices.length > 0) {
    el.problemChoices.hidden = false;
    el.problemChoices.innerHTML = p.choices
      .map(
        (c) => `
          <button class="choice-btn ${state.selectedChoice === c.value ? 'selected' : ''}" data-val="${c.value}" type="button">
            <span class="choice-num">${c.label}</span>
            <span>${c.text}</span>
          </button>
        `
      )
      .join('');

    el.problemChoices.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedChoice = btn.dataset.val;
        el.userAnswerInput.value = btn.dataset.val;
        el.problemChoices.querySelectorAll('.choice-btn').forEach((b) =>
          b.classList.toggle('selected', b.dataset.val === state.selectedChoice)
        );
      });
    });
  } else {
    el.problemChoices.hidden = true;
    el.problemChoices.innerHTML = '';
  }

  // Answer input reset
  el.userAnswerInput.value = state.selectedChoice || '';
  el.userAnswerInput.placeholder = p.choices
    ? '객관식 선지(1~5)를 클릭하거나 번호 입력'
    : '주관식 단답형 정답 입력 (숫자)';
  el.answerFeedback.hidden = true;

  // Solved button
  el.toggleSolvedBtn.textContent = isSolved ? '✓ 마스터 완료됨' : '마스터 완료 표시';
  el.toggleSolvedBtn.classList.toggle('solved-active', isSolved);

  // Stage 0: Grade 2 Trap vs 100-Point Breakthrough
  const coach = COACHING[p.id];
  if (coach) {
    el.coachSection.hidden = false;
    el.coachGrid.innerHTML = `
      <div class="coach-box trap">
        <span class="coach-box-label">⚠️ 2등급이 실전에서 막히는 전형적 함정</span>
        ${coach.trap}
      </div>
      <div class="coach-box breakthrough">
        <span class="coach-box-label">⚡ 고정 100점의 시그니처 첫 발상</span>
        ${coach.breakthrough}
      </div>
    `;
  } else {
    el.coachSection.hidden = true;
  }

  // Visual Intuition Diagram (SVG)
  const visual = VISUALS[p.id];
  if (visual) {
    el.visualSection.hidden = false;
    el.visualCaption.textContent = visual.caption;
    el.visualBox.innerHTML = visual.svg;
  } else {
    el.visualSection.hidden = true;
  }

  // Stage 1: Required Concepts
  el.conceptList.innerHTML = p.concepts
    .map(
      (c) => `
        <article class="concept-card" data-code="${c.code}">
          <div class="concept-card-top">
            <span class="concept-code">${c.code}</span>
            <span class="concept-title">${c.title}</span>
          </div>
          <div class="concept-formula">$${c.formula}$</div>
          <p class="concept-why">${c.why}</p>
        </article>
      `
    )
    .join('');

  // Stage 2: Concept Usage Order (+ Self-Question for thinking upgrade)
  el.orderTimeline.hidden = !state.orderVisible;
  el.toggleOrderBtn.textContent = state.orderVisible ? '숨기기' : '펼치기';
  el.orderTimeline.innerHTML = p.order
    .map((o, idx) => {
      const q = coach && coach.selfQuestions && coach.selfQuestions[idx];
      return `
        <div class="order-step" data-concepts="${o.conceptCodes.join(',')}">
          <div class="order-num">${o.step}</div>
          <div class="order-content">
            <div class="order-concepts">
              ${o.conceptCodes.map((code) => `<span class="order-concept-chip">${code}</span>`).join('')}
            </div>
            <p class="order-action">${o.action}</p>
            ${q ? `<div class="self-question">🧠 실전 발문 Check: ${q}</div>` : ''}
            <p class="order-tip">💡 설계 포인트: ${o.tip}</p>
          </div>
        </div>
      `;
    })
    .join('');

  // Hovering an order step highlights the corresponding concept cards above
  el.orderTimeline.querySelectorAll('.order-step').forEach((stepEl) => {
    const codes = stepEl.dataset.concepts.split(',');
    stepEl.addEventListener('mouseenter', () => highlightConcepts(codes));
    stepEl.addEventListener('mouseleave', () => highlightConcepts([]));
    stepEl.addEventListener('click', () => {
      highlightConcepts(codes);
      const firstCard = el.conceptList.querySelector(`[data-code="${codes[0]}"]`);
      if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  renderSolutionSteps(p);

  // Render all KaTeX formulas
  renderMath(document.getElementById('problemPane'));
  renderMath(document.querySelector('.tutor-pane'));
}

function renderSolutionSteps(p) {
  const totalSteps = p.solutionSteps.length;
  const revealed = state.revealedSteps;
  const coach = COACHING[p.id];

  el.solutionSteps.innerHTML = p.solutionSteps
    .map((s, idx) => {
      const stepNumStr = String(s.step).padStart(2, '0');
      if (idx < revealed) {
        const rawNote = coach && coach.friendlyNotes && coach.friendlyNotes[idx];
        const cleanNote = rawNote ? rawNote.replace(/^친절한\s*보충\s*:\s*/, '') : '';
        return `
          <div class="solution-step-card">
            <div class="solution-step-head">
              <span class="step-pill">STEP ${stepNumStr}</span>
              ${s.conceptCodes.map((code) => `<span class="order-concept-chip">${code}</span>`).join('')}
              <span class="solution-step-title">${s.title}</span>
            </div>
            <div class="solution-step-body">${s.content}</div>
            ${
              cleanNote
                ? `<div class="friendly-note"><span class="friendly-note-badge">일타 첨삭</span>${cleanNote}</div>`
                : ''
            }
          </div>
        `;
      }
      return `
        <div class="solution-step-card locked" data-step-idx="${idx}">
          <div class="solution-step-head">
            <span class="step-pill locked-pill">STEP ${stepNumStr}</span>
            ${s.conceptCodes
              .map((code) => `<span class="order-concept-chip" style="background:#64748b;">${code}</span>`)
              .join('')}
            <span style="font-size:13.5px;color:#334155;font-weight:700;">${s.title}</span>
          </div>
          <span class="locked-cta">판서 열기 →</span>
        </div>
      `;
    })
    .join('');

  el.solutionSteps.querySelectorAll('.solution-step-card.locked').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.stepIdx);
      state.revealedSteps = Math.max(state.revealedSteps, idx + 1);
      renderSolutionSteps(p);
      renderMath(el.solutionSteps);
    });
  });

  // Update controls
  el.revealNextStepBtn.disabled = revealed >= totalSteps;
  el.revealNextStepBtn.textContent =
    revealed === 0
      ? '1단계 판서 열기'
      : revealed < totalSteps
      ? `${revealed + 1}단계 판서 열기`
      : '모든 판서 열림';
  el.resetStepsBtn.hidden = revealed === 0;

  if (revealed >= totalSteps) {
    el.finalAnswerBanner.hidden = false;
    el.finalAnswerBanner.innerHTML = `
      <span>✓ 사고 설계도 순서대로 전 단계 판서 검증 완료</span>
      <span class="final-answer-val">최종 정답: ${p.answerDisplay}</span>
    `;
    if (coach && coach.takeaway) {
      el.takeawayCard.hidden = false;
      el.takeawayCard.innerHTML = `
        <span class="takeaway-eyebrow">STAGE 04 · SIGNATURE ACTION CODE</span>
        <h4>🏆 모든 킬러에 통하는 100점 고정 실전 행동강령</h4>
        <p>${coach.takeaway}</p>
      `;
      renderMath(el.takeawayCard);
    } else {
      el.takeawayCard.hidden = true;
    }
    renderMath(el.finalAnswerBanner);
  } else {
    el.finalAnswerBanner.hidden = true;
    el.takeawayCard.hidden = true;
  }
}

function checkAnswer() {
  const p = getCurrentProblem();
  const raw = el.userAnswerInput.value.trim().replace(/\s+/g, '');
  if (!raw) {
    el.answerFeedback.hidden = false;
    el.answerFeedback.className = 'answer-feedback wrong';
    el.answerFeedback.textContent = '답안을 먼저 선택하거나 입력해주세요.';
    return;
  }

  const isCorrect = p.acceptedAnswers.some((ans) => ans.toLowerCase() === raw.toLowerCase());

  el.answerFeedback.hidden = false;
  if (isCorrect) {
    el.answerFeedback.className = 'answer-feedback correct';
    el.answerFeedback.textContent = `정답입니다! (최종 정답: ${p.answerDisplay}) — 아래 STAGE 03 실전 판서를 열어 발상과 풀이 호흡까지 완벽히 동기화해보세요.`;
    state.solvedIds.add(p.id);
    saveSolved();
    updateProgress();
    renderProblemList();
    el.toggleSolvedBtn.textContent = '✓ 마스터 완료됨';
    el.toggleSolvedBtn.classList.add('solved-active');
  } else {
    el.answerFeedback.className = 'answer-feedback wrong';
    el.answerFeedback.textContent =
      '오답입니다. 해설을 바로 열기보다 우측 스튜디오의 STAGE 00 첫 발상과 STAGE 02 실전 발문을 먼저 확인해 스스로 재도전해보세요!';
  }
  renderMath(el.answerFeedback);
}

function resetAllFilters() {
  state.era = 'all';
  state.subject = 'all';
  state.yearRange = 'all';
  state.num = 'all';
  state.query = '';
  state.unsolvedOnly = false;
  el.searchInput.value = '';

  [el.eraFilters, el.subjectFilters, el.yearFilters, el.numFilters].forEach((group) => {
    const buttons = group.querySelectorAll('.pill');
    buttons.forEach((b, i) => b.classList.toggle('active', i === 0));
  });

  renderAll();
}

function renderAll() {
  updateProgress();
  renderProblemList();
  renderCurrentProblem();
}

// Event Listeners
el.eraFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  state.era = btn.dataset.era;
  el.eraFilters.querySelectorAll('.pill').forEach((b) => b.classList.toggle('active', b === btn));
  renderAll();
});

el.subjectFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  state.subject = btn.dataset.subject;
  el.subjectFilters.querySelectorAll('.pill').forEach((b) => b.classList.toggle('active', b === btn));
  renderAll();
});

el.yearFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  state.yearRange = btn.dataset.year;
  el.yearFilters.querySelectorAll('.pill').forEach((b) => b.classList.toggle('active', b === btn));
  renderAll();
});

el.searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderAll();
});

el.numFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  state.num = btn.dataset.num;
  el.numFilters.querySelectorAll('.pill').forEach((b) => b.classList.toggle('active', b === btn));
  renderAll();
});

if (el.unsolvedOnlyBtn) {
  el.unsolvedOnlyBtn.addEventListener('click', () => {
    state.unsolvedOnly = !state.unsolvedOnly;
    renderAll();
  });
}

if (el.resetFiltersBtn) {
  el.resetFiltersBtn.addEventListener('click', resetAllFilters);
}

// Keyboard shortcut '/' to focus search input
window.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== el.searchInput && document.activeElement !== el.userAnswerInput) {
    e.preventDefault();
    el.searchInput.focus();
  }
});

el.checkAnswerBtn.addEventListener('click', checkAnswer);
el.userAnswerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') checkAnswer();
});

el.toggleSolvedBtn.addEventListener('click', () => {
  const p = getCurrentProblem();
  if (state.solvedIds.has(p.id)) {
    state.solvedIds.delete(p.id);
  } else {
    state.solvedIds.add(p.id);
  }
  saveSolved();
  renderAll();
});

el.toggleOrderBtn.addEventListener('click', () => {
  state.orderVisible = !state.orderVisible;
  el.orderTimeline.hidden = !state.orderVisible;
  el.toggleOrderBtn.textContent = state.orderVisible ? '숨기기' : '펼치기';
});

el.revealNextStepBtn.addEventListener('click', () => {
  const p = getCurrentProblem();
  if (state.revealedSteps < p.solutionSteps.length) {
    state.revealedSteps += 1;
    renderSolutionSteps(p);
    renderMath(el.solutionSteps);
  }
});

el.revealAllStepsBtn.addEventListener('click', () => {
  const p = getCurrentProblem();
  state.revealedSteps = p.solutionSteps.length;
  renderSolutionSteps(p);
  renderMath(el.solutionSteps);
});

el.resetStepsBtn.addEventListener('click', () => {
  const p = getCurrentProblem();
  state.revealedSteps = 0;
  renderSolutionSteps(p);
});

// Initialize after KaTeX scripts load (with safe retry for CDN defer timing)
function ensureAllMathRendered() {
  const appRoot = document.getElementById('app');
  if (typeof window.renderMathInElement === 'function') {
    renderMath(appRoot);
    return true;
  }
  return false;
}

window.addEventListener('DOMContentLoaded', () => {
  renderAll();
  if (!ensureAllMathRendered()) {
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (ensureAllMathRendered() || attempts >= 50) {
        clearInterval(timer);
      }
    }, 80);
  }
  window.addEventListener('load', () => {
    ensureAllMathRendered();
  });
});
