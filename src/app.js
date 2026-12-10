import { corePoints, extendedPoints, keyTerms, carbonJourney, nitrogenJourney } from './data.js';
import { renderPoints, wireChecks } from './cards.js';
import { buildGlossary } from './glossary.js';
import { createJourney } from './journey.js';
import { initCarbonLab, initCycleBuilder } from './carbon.js';
import { initNitrogenExplorer, initMicrobeMatch, initRunoffLab } from './nitrogen.js';
import { initLeafLab } from './leaf.js';
import { reducedMotion } from './ui.js';

renderPoints(corePoints, extendedPoints);
wireChecks('#core-points');
wireChecks('#extended-points');
buildGlossary(keyTerms);

createJourney(
  document.querySelector('#starter-carbon'),
  carbonJourney,
  'You have traced one carbon atom through photosynthesis, feeding, respiration and fossil fuels. That loop is the carbon cycle.'
);
createJourney(
  document.querySelector('#starter-nitrogen'),
  nitrogenJourney,
  'Plenty of nitrogen, but only microbes and lightning can unlock it. That is why the nitrogen cycle depends on bacteria.'
);

initCarbonLab();
initLeafLab();
initCycleBuilder();
initNitrogenExplorer();
initMicrobeMatch();
initRunoffLab();

/* ---------- Lesson progress ---------- */
const cards = [...document.querySelectorAll('.objective-card')];
const visited = new Set();
const navText = document.querySelector('#nav-progress-text');
const navBar = document.querySelector('#nav-progress-bar');
const heroStops = document.querySelector('#hero-stops');
const coverageRows = [...document.querySelectorAll('[data-covers]')];

function updateProgress() {
  const total = cards.length;
  const count = visited.size;
  if (navText) navText.textContent = `${count} of ${total} stops`;
  if (navBar) navBar.style.width = `${(count / total) * 100}%`;
  if (heroStops) heroStops.textContent = count === 0 ? `${total} stops to explore` : `${count} of ${total} stops explored`;

  coverageRows.forEach((row) => {
    const covered = row.dataset.covers.split(',').map(Number);
    const done = covered.filter((n) => visited.has(n)).length;
    const status = row.querySelector('[data-status]');
    if (status) {
      status.textContent = `${done} / ${covered.length}`;
      status.classList.toggle('is-covered', done === covered.length);
    }
  });
}

function markVisibleCards() {
  const limit = window.innerHeight * 0.72;
  let changed = false;
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < limit) {
      const number = Number(card.dataset.point);
      if (!visited.has(number)) {
        visited.add(number);
        card.classList.add('is-visited');
        changed = true;
      }
    }
  });
  if (changed) updateProgress();
}

let scrollQueued = false;
window.addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    markVisibleCards();
  });
}, { passive: true });
window.addEventListener('resize', markVisibleCards);
markVisibleCards();
updateProgress();

/* ---------- Scroll reveal ---------- */
if (!reducedMotion) {
  const revealTargets = document.querySelectorAll('.feature-panel, .glossary, .objectives-panel, .coverage-panel, .lab-panel, .video-panel, .plenary-panel');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    revealObserver.observe(target);
  });
}

/* ---------- Confidence check ---------- */
const replies = {
  core: {
    secure: 'Then close this page and sketch the carbon cycle from memory — all six processes, with one arrow for each.',
    almost: 'Re-read stops 05–07, then run the carbon lab at night and explain why the CO₂ reading rises.',
    help: 'Start with stop 08 (the whole cycle), then use the lab: switch to night and watch the meter.'
  },
  extended: {
    secure: 'Then draw the nitrogen cycle from memory and label the four microbial roles without looking.',
    almost: 'Revisit stop 17 (the four jobs) and replay the microbe match until every pair is right.',
    help: 'Use the nitrogen explorer: click each arrow, then compare drained and waterlogged soil.'
  }
};

document.querySelectorAll('[data-confidence]').forEach((group) => {
  const kind = group.dataset.confidence;
  const reply = group.querySelector('.confidence-reply');
  group.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      group.querySelectorAll('button').forEach((other) => other.classList.toggle('is-chosen', other === button));
      reply.textContent = replies[kind][button.dataset.level];
    });
  });
});
