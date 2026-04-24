(function () {
  const data = window.UNIT_DATA;
  if (!data) return;

  const wordMount = document.querySelector('[data-unit-words]');

  function slugify(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function wordSlug(word) {
    return word.slug || slugify(word.english || word.trans || word.arabic);
  }

  if (wordMount) {
    wordMount.innerHTML = data.words.map((word) => {
      const slug = wordSlug(word);
      return `
      <article class="learn-card" id="${slug}" data-audio="${word.audio}" tabindex="0" aria-label="Play ${word.english} audio">
        <button class="sound-btn" data-audio="${word.audio}" aria-label="Play ${word.english} audio"></button>
        <div class="word-emoji" aria-hidden="true">${word.emoji || '🔊'}</div>
        <div class="arabic">${word.arabic}</div>
        <div class="trans">${word.trans}</div>
        <div class="english">${word.english}</div>
        <div class="tap-label">Tap to Play</div>
      </article>
    `;
    }).join('');

    wordMount.addEventListener('keydown', (event) => {
      const card = event.target.closest('.learn-card[data-audio]');
      if (!card) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
    });

    const params = new URLSearchParams(window.location.search);
    const requested = (params.get('word') || window.location.hash.replace('#', '') || '').toLowerCase();
    if (requested) {
      const target = document.getElementById(slugify(requested));
      if (target) {
        requestAnimationFrame(() => {
          target.classList.add('linked-word');
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.focus({ preventScroll: true });
        });
      }
    }
  }

  const state = { index: 0, score: 0, locked: false };
  const progress = document.querySelector('[data-progress]');
  const question = document.querySelector('[data-question]');
  const options = document.querySelector('[data-options]');
  const score = document.querySelector('[data-score]');
  const questionCount = document.querySelector('[data-question-count]');
  const endScreen = document.querySelector('[data-end-screen]');
  const quizBody = document.querySelector('[data-quiz-body]');
  const finalScore = document.querySelector('[data-final-score]');
  const retry = document.querySelector('[data-retry]');

  function shuffle(items) {
    return [...items].sort(() => Math.random() - 0.5);
  }

  function makeQuestions() {
    const words = data.words;
    return shuffle(words).slice(0, 5).map((word) => {
      const wrong = shuffle(words.filter((w) => w.arabic !== word.arabic)).slice(0, 3).map((w) => w.arabic);
      return {
        prompt: `What is the Arabic word for “${word.english}”?`,
        correct: word.arabic,
        choices: shuffle([word.arabic, ...wrong])
      };
    });
  }

  let questions = makeQuestions();

  function render() {
    state.locked = false;
    const q = questions[state.index];
    if (!q) return finish();
    if (progress) progress.style.width = `${(state.index / questions.length) * 100}%`;
    if (questionCount) questionCount.textContent = `Question ${state.index + 1} of ${questions.length}`;
    if (question) question.textContent = q.prompt;
    if (score) score.textContent = `Score: ${state.score}/${questions.length}`;
    if (options) options.innerHTML = q.choices.map((choice) => `<button class="quiz-option ar" type="button">${choice}</button>`).join('');
  }

  function finish() {
    if (progress) progress.style.width = '100%';
    if (quizBody) quizBody.style.display = 'none';
    if (questionCount) questionCount.textContent = 'Quiz complete';
    if (finalScore) finalScore.textContent = `${state.score}/${questions.length}`;
    if (endScreen) endScreen.classList.add('show');
  }

  if (options) {
    options.addEventListener('click', (event) => {
      const btn = event.target.closest('.quiz-option');
      if (!btn || state.locked) return;
      state.locked = true;
      const q = questions[state.index];
      const picked = btn.textContent.trim();
      [...options.children].forEach((button) => {
        if (button.textContent.trim() === q.correct) button.classList.add('correct');
      });
      if (picked === q.correct) {
        state.score += 1;
        btn.classList.add('correct');
      } else {
        btn.classList.add('wrong');
      }
      if (score) score.textContent = `Score: ${state.score}/${questions.length}`;
      setTimeout(() => {
        state.index += 1;
        render();
      }, 850);
    });
  }

  if (retry) {
    retry.addEventListener('click', () => {
      questions = makeQuestions();
      state.index = 0;
      state.score = 0;
      if (quizBody) quizBody.style.display = '';
      if (endScreen) endScreen.classList.remove('show');
      render();
    });
  }

  render();
})();
