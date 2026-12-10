import { esc } from './ui.js';

export function createJourney(container, rounds, finishLine) {
  if (!container) return;
  let index = 0;
  let score = 0;
  let answered = false;
  let firstTry = true;

  const dots = () => rounds.map((_, i) => `<span class="${i < index || (i === index && answered) ? 'is-done' : ''}"></span>`).join('');

  function render() {
    if (index >= rounds.length) {
      container.innerHTML = `<div class="journey-top"><span class="journey-step">Trail complete</span><span class="journey-score">${score} / ${rounds.length} first time</span></div>
        <div class="journey-dots" aria-hidden="true">${dots()}</div>
        <p class="journey-prompt">${esc(finishLine)}</p>
        <button class="action-button" type="button" data-restart>Walk the trail again</button>`;
      return;
    }
    const round = rounds[index];
    container.innerHTML = `<div class="journey-top"><span class="journey-step">Round ${index + 1} of ${rounds.length}</span><span class="journey-score">Score ${score}</span></div>
      <div class="journey-dots" aria-hidden="true">${dots()}</div>
      <p class="journey-prompt">${esc(round.prompt)}</p>
      <div class="journey-options">${round.options.map((option, i) => `<button class="journey-option" type="button" data-option="${i}"><span class="letter">${'ABC'[i]}</span><span>${esc(option)}</span></button>`).join('')}</div>
      <div class="journey-feedback" aria-live="polite"></div>
      <button class="action-button journey-next" type="button" data-next hidden>${index === rounds.length - 1 ? 'See the result' : 'Next step'}</button>`;
  }

  container.addEventListener('click', (event) => {
    const restart = event.target.closest('[data-restart]');
    if (restart) {
      index = 0;
      score = 0;
      answered = false;
      firstTry = true;
      render();
      return;
    }

    const next = event.target.closest('[data-next]');
    if (next) {
      index += 1;
      answered = false;
      firstTry = true;
      render();
      return;
    }

    const button = event.target.closest('.journey-option');
    if (!button || answered) return;
    const round = rounds[index];
    const choice = Number(button.dataset.option);
    const feedback = container.querySelector('.journey-feedback');
    const nextButton = container.querySelector('[data-next]');

    if (choice === round.answer) {
      answered = true;
      if (firstTry) score += 1;
      button.classList.add('is-correct');
      container.querySelectorAll('.journey-option').forEach((option) => { option.disabled = true; });
      feedback.textContent = round.why;
      nextButton.hidden = false;
      container.querySelector('.journey-score').textContent = `Score ${score}`;
      container.querySelector('.journey-dots').innerHTML = dots();
    } else {
      firstTry = false;
      button.classList.add('is-wrong');
      button.disabled = true;
      feedback.textContent = 'Not quite — read the options again and choose another.';
      window.setTimeout(() => button.classList.remove('is-wrong'), 450);
    }
  });

  render();
}
