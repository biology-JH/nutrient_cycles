import { esc, rich } from './ui.js';

function figure(image) {
  return `<figure class="image-frame"><img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy" /><figcaption>${esc(image.caption)}</figcaption></figure>`;
}

function renderCheck(check, index, pointNumber) {
  if (check.options) {
    return `<div class="check" data-check="${index}" data-answer="${check.answer}">
      <p class="check-q">Q${index + 1} · ${rich(check.q)}</p>
      <div class="check-options">${check.options.map((option, optionIndex) => `<button class="check-option" type="button" data-option="${optionIndex}">${rich(option)}</button>`).join('')}</div>
      <p class="check-feedback" hidden>${rich(check.why)}</p>
      <p class="check-done">✓ Correct — this stop is complete when every check is right.</p>
    </div>`;
  }
  return `<div class="check check-open" data-check="${index}">
    <p class="check-q">Q${index + 1} · ${rich(check.q)}</p>
    <label for="open-${pointNumber}-${index}">Write your answer</label>
    <textarea id="open-${pointNumber}-${index}" rows="3" placeholder="Write your answer here."></textarea>
    <details><summary>Show a model answer</summary><p>${rich(check.a)}</p></details>
    <p class="check-done">✓ Model answer opened.</p>
  </div>`;
}

function renderFlow(flow) {
  return `<ol class="flow-strip">${flow.map((step) => `<li><strong>${rich(step.label)}</strong><small>${rich(step.sub)}</small></li>`).join('')}</ol>`;
}

function renderRoles(roles) {
  return `<table class="role-table"><thead><tr><th>Microorganism</th><th>Where</th><th>Conversion</th></tr></thead><tbody>${roles.map((role) => `<tr><td><strong>${esc(role[0])}</strong></td><td>${esc(role[1])}</td><td>${esc(role[2])}</td></tr>`).join('')}</tbody></table>`;
}

function renderChain(chain) {
  return `<ol class="chain">${chain.map((step) => `<li><strong>${esc(step)}</strong></li>`).join('')}</ol>`;
}

function renderVisual(point) {
  const images = point.images || [];
  const example = point.example ? `<p class="example-line"><strong>Apply it:</strong> ${rich(point.example)}</p>` : '';
  if (!images.length) return example;

  if (images.length > 1 && !images[0].focal) {
    return `<div class="card-visual card-gallery">${images.map(figure).join('')}${point.example ? `<div class="visual-note">${rich(point.example)}</div>` : ''}</div>`;
  }

  if (images[0].focal) {
    return `<figure class="image-frame focal-figure"><img src="${esc(images[0].src)}" alt="${esc(images[0].alt)}" loading="lazy" /><figcaption>${esc(images[0].caption)}</figcaption></figure>${example}`;
  }

  return `<div class="card-visual">${figure(images[0])}${point.example ? `<div class="visual-note"><strong>Apply it:</strong> ${rich(point.example)}</div>` : ''}</div>`;
}

export function renderPoint(point, extended = false) {
  const label = extended ? 'Extended' : 'Core';
  const tagClass = extended ? ' scope-tag extended' : ' scope-tag';
  const cardClass = extended ? ' extended-card' : '';
  return `<article class="objective-card${cardClass}" id="point-${point.n}" data-point="${point.n}" aria-labelledby="point-${point.n}-title">
    <div class="objective-head">
      <span class="objective-number">${String(point.n).padStart(2, '0')}</span>
      <span class="${tagClass.trim()}">${label}</span>
      <h3 id="point-${point.n}-title">${rich(point.title)}</h3>
    </div>
    <p class="syllabus-line">${esc(point.code)} · ${esc(point.syllabus)}</p>
    <p class="explanation">${rich(point.text)}</p>
    ${point.equation ? `<p class="equation-line">${rich(point.equation)}</p>` : ''}
    ${point.flow ? renderFlow(point.flow) : ''}
    ${point.roles ? renderRoles(point.roles) : ''}
    ${point.chain ? renderChain(point.chain) : ''}
    ${renderVisual(point)}
    <div class="quick-checks" aria-label="Self-checks for stop ${point.n}">${point.checks.map((check, index) => renderCheck(check, index, point.n)).join('')}</div>
  </article>`;
}

export function renderPoints(corePoints, extendedPoints) {
  document.querySelector('#core-points').innerHTML = corePoints.map((point) => renderPoint(point)).join('');
  document.querySelector('#extended-points').innerHTML = extendedPoints.map((point) => renderPoint(point, true)).join('');
}

export function cardIsComplete(card) {
  return [...card.querySelectorAll('.check')].every((check) => check.classList.contains('is-done'));
}

export function wireChecks(selector) {
  const root = document.querySelector(selector);
  if (!root) return;

  root.addEventListener('click', (event) => {
    const button = event.target.closest('.check-option');
    if (!button) return;
    const check = button.closest('.check');
    if (!check || check.classList.contains('is-done')) return;
    const answer = Number(check.dataset.answer);
    const choice = Number(button.dataset.option);
    if (choice === answer) {
      check.classList.add('is-done');
      check.querySelectorAll('.check-option').forEach((option) => {
        option.disabled = true;
        if (Number(option.dataset.option) === answer) option.classList.add('is-correct');
      });
      const feedback = check.querySelector('.check-feedback');
      feedback.hidden = false;
      const card = check.closest('.objective-card');
      if (cardIsComplete(card)) card.classList.add('is-complete');
    } else {
      button.classList.add('is-wrong');
      button.disabled = true;
      window.setTimeout(() => button.classList.remove('is-wrong'), 450);
    }
  });

  root.addEventListener('toggle', (event) => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement) || !details.open) return;
    const check = details.closest('.check-open');
    if (!check) return;
    check.classList.add('is-done');
    const card = check.closest('.objective-card');
    if (cardIsComplete(card)) card.classList.add('is-complete');
  }, true);
}
