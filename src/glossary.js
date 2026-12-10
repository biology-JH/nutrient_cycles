import { esc, shuffle } from './ui.js';

export function buildGlossary(terms) {
  const rows = document.querySelector('#key-term-rows');
  const pairs = [];
  for (let i = 0; i < terms.length; i += 2) {
    pairs.push([terms[i], terms[i + 1]]);
  }
  rows.innerHTML = pairs.map(([a, b]) => `<tr><td>${esc(a.en)}</td><td lang="zh-Hant">${esc(a.zh)}</td><td>${esc(b.en)}</td><td lang="zh-Hant">${esc(b.zh)}</td></tr>`).join('');

  const deck = document.querySelector('#flash-deck');
  const shuffleButton = document.querySelector('#shuffle-terms');

  function renderDeck() {
    deck.innerHTML = shuffle(terms).map((term) => `<button class="flash-card" type="button" aria-pressed="false" aria-label="${esc(term.en)} — flip for the Traditional Chinese term">
      <span class="flash-inner">
        <span class="flash-face front">
          <img class="flash-img" src="${esc(term.img)}" alt="${esc(term.alt)}" loading="lazy" width="480" height="240" />
          <span class="flash-body">
            <span class="flash-term">${esc(term.en)}</span>
            <small>${esc(term.hint)}</small>
          </span>
        </span>
        <span class="flash-face back" lang="zh-Hant">
          <span class="flash-body back-body">
            <span class="flash-term">${esc(term.zh)}</span>
            <small>${esc(term.en)}</small>
          </span>
        </span>
      </span>
    </button>`).join('');
  }

  const creditList = document.querySelector('#flash-credit-list');
  if (creditList) {
    creditList.innerHTML = terms.map((term) => `<li><a href="${esc(term.creditUrl)}" target="_blank" rel="noreferrer">${esc(term.en)}</a><span>${esc(term.credit)}</span></li>`).join('');
  }

  deck.addEventListener('click', (event) => {
    const card = event.target.closest('.flash-card');
    if (!card) return;
    card.setAttribute('aria-pressed', card.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });

  shuffleButton.addEventListener('click', renderDeck);
  renderDeck();
}
