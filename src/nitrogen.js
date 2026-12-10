import { nitrogenProcesses, microbes } from './data.js';
import { ParticleField, Emitter } from './particles.js';
import { clamp, esc, reducedMotion, shuffle } from './ui.js';

const nodeInfo = {
  gas: { title: 'N₂ in the air', text: 'About 78% of the atmosphere. The two nitrogen atoms are joined by a very strong triple bond, so plants and animals cannot use it directly. Only nitrogen-fixing bacteria and lightning can break it.' },
  plant: { title: 'Plant proteins', text: 'Plants absorb nitrate ions and use the nitrogen to make amino acids, then proteins. These proteins are the plant’s building blocks — and the nitrogen source for the next trophic level.' },
  animal: { title: 'Animal proteins', text: 'Animals cannot make amino acids from nitrate. They must eat proteins, digest them into amino acids and rebuild them into their own proteins.' },
  ammonium: { title: 'Ammonium ions (NH₄⁺)', text: 'Released into the soil when decomposers break down proteins and urea. Nitrifying bacteria oxidise ammonium to nitrite, then nitrate.' },
  nitrite: { title: 'Nitrite ions (NO₂⁻)', text: 'An intermediate in nitrification. Nitrifying bacteria oxidise ammonium to nitrite, then a second group oxidises nitrite to nitrate.' },
  nitrate: { title: 'Nitrate ions (NO₃⁻)', text: 'The form plant roots absorb by active transport. It is also the form that can be washed out of soil into rivers, causing eutrophication.' },
  dead: { title: 'Dead matter and urea', text: 'Dead plants and animals, faeces and urine all contain nitrogen. Decomposers release it as ammonium ions, ready for nitrification.' }
};

export function initNitrogenExplorer() {
  const panel = document.querySelector('#nitrogen-sim');
  if (!panel) return;

  const svg = panel.querySelector('#nitrogen-svg');
  const field = new ParticleField(svg, 'nitrogen-particles', 'n-particle', 4.5);
  const reader = panel.querySelector('#process-reader');
  const nitrateValue = panel.querySelector('#nitrate-value');
  const nitrateFill = panel.querySelector('#nitrate-fill');
  const nitrateTrend = panel.querySelector('#nitrate-trend');
  const soilNote = panel.querySelector('#soil-note');
  const soilButtons = [...panel.querySelectorAll('[data-soil]')];
  const playButton = panel.querySelector('#n-play');
  const resetButton = panel.querySelector('#n-reset');

  const state = { soil: 'drained', nitrate: 62, running: !reducedMotion, visible: true, clock: 0 };

  const rates = {
    fixation: () => (state.running ? 0.9 : 0),
    lightning: () => (state.running ? 0.3 : 0),
    nitrification1: () => (state.running ? (state.soil === 'drained' ? 1.4 : 0.18) : 0),
    nitrification2: () => (state.running ? (state.soil === 'drained' ? 1.4 : 0.18) : 0),
    absorption: () => (state.running ? 1.1 : 0),
    feeding: () => (state.running ? 1.0 : 0),
    deamination: () => (state.running ? 0.9 : 0),
    decomposition: () => (state.running ? 1.1 : 0),
    denitrification: () => (state.running ? (state.soil === 'waterlogged' ? 2.4 : 0.15) : 0)
  };

  const emitters = Object.entries(rates).map(([id, rate]) => new Emitter(field, `arrow-${id}`, rate, { duration: 2.6, cap: 60, radius: 4.5 }));

  function showProcess(id) {
    const info = nitrogenProcesses[id];
    if (!info) return;
    panel.querySelectorAll('.n-label, .n-arrow').forEach((node) => node.classList.remove('is-active'));
    panel.querySelectorAll(`[data-process="${id}"]`).forEach((node) => node.classList.add('is-active'));
    reader.innerHTML = `<p class="reader-kicker">PROCESS READER</p>
      <h4>${esc(info.title)}</h4>
      <p class="reader-equation">${esc(info.equation)}</p>
      <p>${info.tags.map((tag, i) => `<span class="reader-tag${i === 1 ? ' condition' : ''}">${esc(tag)}</span>`).join('')}</p>
      <p>${esc(info.text)}</p>`;
  }

  function showNode(id) {
    const info = nodeInfo[id];
    if (!info) return;
    panel.querySelectorAll('.n-node').forEach((node) => node.classList.toggle('is-active', node.dataset.node === id));
    panel.querySelectorAll('.n-label, .n-arrow').forEach((node) => node.classList.remove('is-active'));
    reader.innerHTML = `<p class="reader-kicker">POOL IN THE CYCLE</p>
      <h4>${esc(info.title)}</h4>
      <p>${esc(info.text)}</p>`;
  }

  function setSoil(soil) {
    state.soil = soil;
    soilButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.soil === soil)));
    const waterlogged = soil === 'waterlogged';
    panel.classList.toggle('is-waterlogged', waterlogged);
    ['arrow-nitrification1', 'arrow-nitrification2'].forEach((id) => svg.querySelector(`#${id}`)?.classList.toggle('is-dim', waterlogged));
    svg.querySelector('#arrow-denitrification')?.classList.toggle('is-pulsing', waterlogged);
    panel.querySelectorAll('[data-process="nitrification"]').forEach((node) => node.classList.toggle('is-muted', waterlogged));
    soilNote.textContent = waterlogged
      ? 'Waterlogged, anaerobic soil: nitrifying bacteria are inhibited because they need oxygen, while denitrifying bacteria thrive and convert nitrate to N₂. Nitrate falls.'
      : 'Aerobic soil: nitrifying bacteria are active, so ammonium is converted to nitrate. Denitrification is slow, so nitrate accumulates.';
    updateMeter();
  }

  function updateMeter() {
    nitrateValue.textContent = String(Math.round(state.nitrate));
    nitrateFill.style.width = `${clamp(state.nitrate, 0, 100)}%`;
    nitrateTrend.classList.remove('is-up', 'is-down');
    if (state.soil === 'waterlogged') {
      nitrateTrend.textContent = 'falling ↓ · denitrification';
      nitrateTrend.classList.add('is-down');
    } else {
      nitrateTrend.textContent = 'rising ↑ · nitrification';
      nitrateTrend.classList.add('is-up');
    }
  }

  function reset() {
    state.nitrate = 62;
    state.running = !reducedMotion;
    playButton.textContent = state.running ? 'Pause the cycle' : 'Run the cycle';
    field.clear();
    setSoil('drained');
    reader.innerHTML = `<p class="reader-kicker">PROCESS READER</p><h4>Tap an arrow to explore a process</h4><p>Each arrow is one conversion in the nitrogen cycle. The label names the process; the reader explains the equation, the microorganisms and the conditions.</p>`;
    panel.querySelectorAll('.n-node, .n-label, .n-arrow').forEach((node) => node.classList.remove('is-active'));
  }

  let last = 0;
  function frame(time) {
    const dt = last ? Math.min((time - last) / 1000, 0.1) : 0;
    last = time;
    if (state.visible && dt > 0) {
      state.clock += dt;
      if (state.running) {
        const drift = state.soil === 'waterlogged' ? -1.15 : 0.42;
        state.nitrate = clamp(state.nitrate + drift * dt, 0, 100);
        emitters.forEach((emitter) => emitter.update(dt));
        field.update(dt);
        if (Math.abs(state.clock % 0.5) < dt) updateMeter();
      }
    }
    requestAnimationFrame(frame);
  }

  panel.addEventListener('click', (event) => {
    const label = event.target.closest('[data-process]');
    if (label) {
      showProcess(label.dataset.process);
      return;
    }
    const node = event.target.closest('[data-node]');
    if (node) showNode(node.dataset.node);
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target.closest('[data-process], [data-node]');
    if (!target) return;
    event.preventDefault();
    if (target.dataset.process) showProcess(target.dataset.process);
    else showNode(target.dataset.node);
  });

  soilButtons.forEach((button) => button.addEventListener('click', () => setSoil(button.dataset.soil)));
  playButton.addEventListener('click', () => {
    state.running = !state.running;
    playButton.textContent = state.running ? 'Pause the cycle' : 'Run the cycle';
  });
  resetButton.addEventListener('click', reset);

  const observer = new IntersectionObserver((entries) => {
    state.visible = entries.some((entry) => entry.isIntersecting);
  }, { threshold: 0.05 });
  observer.observe(panel);

  updateMeter();
  playButton.textContent = state.running ? 'Pause the cycle' : 'Run the cycle';
  requestAnimationFrame(frame);
}

export function initMicrobeMatch() {
  const board = document.querySelector('#microbe-match');
  if (!board) return;
  const microbeHost = board.querySelector('#match-microbes');
  const jobHost = board.querySelector('#match-jobs');
  const status = board.querySelector('#match-status');
  const resetButton = board.querySelector('#match-reset');

  let selected = null;
  let matched = new Set();
  let wrongTimer = null;

  function render() {
    microbeHost.innerHTML = shuffle(microbes).map((microbe) => `<button class="match-card${microbe.trap ? ' is-trap' : ''}${matched.has(microbe.id) ? ' is-matched' : ''}" type="button" data-microbe="${microbe.id}" ${matched.has(microbe.id) ? 'disabled' : ''}>
      <strong>${esc(microbe.name)}</strong><span>${esc(microbe.sub)}</span>
    </button>`).join('');
    jobHost.innerHTML = shuffle(microbes).map((microbe) => `<button class="match-card${matched.has(microbe.id) ? ' is-matched' : ''}" type="button" data-job="${microbe.id}" ${matched.has(microbe.id) ? 'disabled' : ''}>${esc(microbe.job)}</button>`).join('');
  }

  function updateStatus(text, good = false) {
    status.textContent = text;
    status.classList.toggle('is-good', good);
  }

  microbeHost.addEventListener('click', (event) => {
    const card = event.target.closest('[data-microbe]');
    if (!card) return;
    selected = card.dataset.microbe;
    microbeHost.querySelectorAll('.match-card').forEach((node) => node.classList.toggle('is-selected', node === card));
    updateStatus(`Selected ${card.querySelector('strong').textContent}. Now choose its job.`);
  });

  jobHost.addEventListener('click', (event) => {
    const card = event.target.closest('[data-job]');
    if (!card) return;
    if (!selected) {
      updateStatus('Choose a microorganism on the left first.');
      return;
    }
    const chosen = selected;
    if (card.dataset.job === chosen) {
      matched.add(chosen);
      selected = null;
      render();
      const remaining = microbes.length - matched.size;
      if (remaining === 0) {
        updateStatus('All five matched. Remember the trap: lightning fixes nitrogen, but it is not a microorganism — 19.3.3 is about bacteria and fungi.', true);
      } else {
        updateStatus(`${matched.size} of ${microbes.length} matched. ${remaining} to go.`, true);
      }
    } else {
      card.classList.add('is-wrong');
      window.clearTimeout(wrongTimer);
      wrongTimer = window.setTimeout(() => card.classList.remove('is-wrong'), 450);
      updateStatus('Not that job — check the starting material and the product.');
    }
  });

  resetButton.addEventListener('click', () => {
    matched = new Set();
    selected = null;
    render();
    updateStatus('Choose a microorganism, then choose its job.');
  });

  render();
}

export function initRunoffLab() {
  const panel = document.querySelector('#runoff-lab');
  if (!panel) return;

  const addButton = panel.querySelector('#add-fertiliser');
  const rainButton = panel.querySelector('#make-rain');
  const cleanButton = panel.querySelector('#clean-pond');
  const oxygenValue = panel.querySelector('#oxygen-value');
  const oxygenFill = panel.querySelector('#oxygen-fill');
  const steps = [...panel.querySelectorAll('.runoff-steps li')];
  const algae = [...panel.querySelectorAll('.algae circle')];
  const plants = panel.querySelector('.pond-plants');
  const fish = panel.querySelector('#runoff-fish');
  const rainGroup = panel.querySelector('#rain-drops');
  const flow = panel.querySelector('.runoff-flow');
  const fertiliser = panel.querySelector('#fertiliser-dots');

  let timers = [];
  let oxygenTimer = null;
  let oxygen = 100;

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
    if (oxygenTimer) window.clearInterval(oxygenTimer);
    oxygenTimer = null;
  }

  function setOxygen(value) {
    oxygen = clamp(value, 0, 100);
    oxygenValue.textContent = String(Math.round(oxygen));
    oxygenFill.style.width = `${oxygen}%`;
  }

  function markStep(n) {
    steps.forEach((step) => {
      const index = Number(step.dataset.step);
      step.classList.toggle('is-done', index < n);
      step.classList.toggle('is-current', index === n);
    });
  }

  function makeRain() {
    rainGroup.innerHTML = Array.from({ length: 26 }, (_, i) => {
      const x = 20 + Math.random() * 430;
      const y = Math.random() * 220;
      return `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 6).toFixed(0)}" y2="${(y + 16).toFixed(0)}" style="animation-delay:-${(i * 0.07).toFixed(2)}s" />`;
    }).join('');
  }

  addButton.addEventListener('click', () => {
    addButton.disabled = true;
    rainButton.disabled = false;
    fertiliser.classList.add('is-on');
    markStep(1);
  });

  rainButton.addEventListener('click', () => {
    rainButton.disabled = true;
    makeRain();
    flow.classList.add('is-on');
    markStep(2);

    timers.push(window.setTimeout(() => {
      algae.forEach((circle, i) => {
        circle.style.transitionDelay = `${i * 0.1}s`;
        circle.style.r = `${8 + Math.random() * 9}px`;
      });
      markStep(3);
    }, 1300));

    timers.push(window.setTimeout(() => {
      plants.classList.add('is-dead');
      markStep(4);
    }, 2800));

    timers.push(window.setTimeout(() => {
      markStep(5);
      oxygenTimer = window.setInterval(() => {
        setOxygen(oxygen - 2);
        if (oxygen <= 35) {
          window.clearInterval(oxygenTimer);
          oxygenTimer = null;
          fish.classList.add('is-stressed');
        }
      }, 90);
    }, 4200));
  });

  cleanButton.addEventListener('click', () => {
    clearTimers();
    addButton.disabled = false;
    rainButton.disabled = true;
    rainGroup.innerHTML = '';
    flow.classList.remove('is-on');
    fertiliser.classList.remove('is-on');
    algae.forEach((circle) => { circle.style.transitionDelay = '0s'; circle.style.r = '0px'; });
    plants.classList.remove('is-dead');
    fish.classList.remove('is-stressed');
    setOxygen(100);
    steps.forEach((step) => step.classList.remove('is-done', 'is-current'));
  });

  setOxygen(100);
}
