import { ParticleField, Emitter } from './particles.js';
import { clamp, reducedMotion, shuffle } from './ui.js';

export function initCarbonLab() {
  const panel = document.querySelector('#carbon-sim');
  if (!panel) return;

  const svg = panel.querySelector('#carbon-svg');
  const field = new ParticleField(svg, 'carbon-particles', 'carbon-particle', 4.5);

  const state = {
    playing: !reducedMotion,
    night: false,
    light: 0.8,
    plants: 3,
    animals: 2,
    burn: 0.2,
    co2: 400,
    clock: 0,
    chartClock: 0,
    history: Array(8).fill(400),
    visible: true
  };

  const el = {
    sun: panel.querySelector('#sun-slider'),
    sunOut: panel.querySelector('#sun-out'),
    plants: panel.querySelector('#plant-slider'),
    plantsOut: panel.querySelector('#plant-out'),
    animals: panel.querySelector('#animal-slider'),
    animalsOut: panel.querySelector('#animal-out'),
    burn: panel.querySelector('#burn-slider'),
    burnOut: panel.querySelector('#burn-out'),
    play: panel.querySelector('#sim-play'),
    reset: panel.querySelector('#sim-reset'),
    dayNight: panel.querySelector('#day-night'),
    co2: panel.querySelector('#co2-value'),
    fill: panel.querySelector('#co2-fill'),
    trend: panel.querySelector('#co2-trend'),
    reading: panel.querySelector('#sim-reading'),
    chart: panel.querySelector('#co2-chart'),
    tree: panel.querySelector('.tree'),
    rabbit: panel.querySelector('#animal-rabbit'),
    fox: panel.querySelector('#animal-fox')
  };

  const ctx = el.chart.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  el.chart.width = 320 * dpr;
  el.chart.height = 90 * dpr;
  ctx.scale(dpr, dpr);

  const emitters = [
    new Emitter(field, 'path-photo', () => (state.night ? 0 : state.light * state.plants * 2.6), { duration: 2.4, cap: 48 }),
    new Emitter(field, 'path-resp-plant', () => state.plants * 1.1, { duration: 2.6, cap: 48 }),
    new Emitter(field, 'path-resp-animal', () => state.animals * 0.8, { duration: 2.8, cap: 48 }),
    new Emitter(field, 'path-feed-1', () => (state.animals >= 1 ? 1.1 : 0), { duration: 1.8, cap: 48 }),
    new Emitter(field, 'path-feed-2', () => (state.animals >= 2 ? 0.8 : 0), { duration: 1.6, cap: 48 }),
    new Emitter(field, 'path-decomp', () => 1.1, { duration: 2.8, cap: 48 }),
    new Emitter(field, 'path-fossil', () => 0.5, { duration: 3.2, cap: 48 }),
    new Emitter(field, 'path-combust', () => state.burn * 4.2, { duration: 2.2, cap: 48 }),
    new Emitter(field, 'path-smoke', () => state.burn * 3.4, { duration: 2.4, cap: 48 })
  ];

  function fluxes() {
    const photo = state.night ? 0 : state.light * state.plants * 2.4;
    const respPlants = state.plants * 0.9;
    const respAnimals = state.animals * 0.55;
    const decomp = 0.7;
    const combust = state.burn * 3.2;
    return { photo, respPlants, respAnimals, decomp, combust };
  }

  function updateReadout() {
    el.co2.textContent = String(Math.round(state.co2));
    const percent = clamp(((state.co2 - 250) / 750) * 100, 0, 100);
    el.fill.style.width = `${percent}%`;
    const recent = state.history.length > 3 ? state.history[state.history.length - 4] : state.co2;
    const delta = state.co2 - recent;
    el.trend.classList.remove('is-up', 'is-down');
    if (delta > 1.2) {
      el.trend.textContent = 'rising ↑';
      el.trend.classList.add('is-up');
    } else if (delta < -1.2) {
      el.trend.textContent = 'falling ↓';
      el.trend.classList.add('is-down');
    } else {
      el.trend.textContent = 'steady →';
    }

    const f = fluxes();
    if (state.night) {
      el.reading.textContent = 'Night: photosynthesis has stopped, but plants, animals and decomposers keep respiring. CO₂ climbs.';
    } else if (state.burn > 0.6) {
      el.reading.textContent = 'Burning is dominating: stored carbon is returning to the air faster than photosynthesis can remove it.';
    } else if (f.photo > f.respPlants + f.respAnimals + f.decomp + f.combust) {
      el.reading.textContent = 'Daylight: photosynthesis is removing CO₂ faster than respiration and burning add it. The reading falls.';
    } else {
      el.reading.textContent = 'More CO₂ is being released than removed. Add plants or more sunlight, or reduce burning.';
    }
  }

  function drawChart() {
    const w = 320;
    const h = 90;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e2e9de';
    ctx.lineWidth = 1;
    for (let i = 1; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(0, (h / 3) * i);
      ctx.lineTo(w, (h / 3) * i);
      ctx.stroke();
    }
    if (state.history.length < 2) return;
    const lo = Math.min(...state.history);
    const hi = Math.max(...state.history);
    const pad = Math.max(20, (hi - lo) * 0.3);
    const min = Math.min(lo - pad, 385);
    const max = Math.max(hi + pad, 415);
    ctx.beginPath();
    state.history.forEach((value, i) => {
      const x = (i / (state.history.length - 1)) * w;
      const y = h - ((clamp(value, min, max) - min) / (max - min)) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#285748';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = 'rgba(61, 125, 136, 0.12)';
    ctx.fill();
  }

  function applyControls() {
    el.sunOut.textContent = `${Math.round(state.light * 100)}%`;
    el.plantsOut.textContent = String(state.plants);
    el.animalsOut.textContent = String(state.animals);
    el.burnOut.textContent = `${Math.round(state.burn * 100)}%`;
    panel.style.setProperty('--tree-scale', String(0.82 + state.plants * 0.06));
    el.rabbit.style.opacity = state.animals >= 1 ? '1' : '0.18';
    el.fox.style.opacity = state.animals >= 2 ? '1' : '0.18';
    el.rabbit.style.transition = 'opacity 0.4s';
    el.fox.style.transition = 'opacity 0.4s';
  }

  function setNight(night) {
    state.night = night;
    panel.classList.toggle('is-night', night);
    el.dayNight.setAttribute('aria-pressed', String(night));
    el.dayNight.innerHTML = night ? '<span class="icon-sun" aria-hidden="true"></span>Switch to day' : '<span class="icon-sun" aria-hidden="true"></span>Switch to night';
    updateReadout();
  }

  function reset() {
    state.playing = !reducedMotion;
    state.light = 0.8;
    state.plants = 3;
    state.animals = 2;
    state.burn = 0.2;
    state.co2 = 400;
    state.history = Array(8).fill(400);
    state.clock = 0;
    state.chartClock = 0;
    el.sun.value = '80';
    el.plants.value = '3';
    el.animals.value = '2';
    el.burn.value = '20';
    el.play.textContent = state.playing ? 'Pause' : 'Play';
    setNight(false);
    applyControls();
    field.clear();
    drawChart();
    updateReadout();
  }

  let last = 0;
  function frame(time) {
    const dt = last ? Math.min((time - last) / 1000, 0.1) : 0;
    last = time;
    if (state.playing && state.visible && dt > 0) {
      state.clock += dt;
      state.chartClock += dt;
      const f = fluxes();
      const net = f.respPlants + f.respAnimals + f.decomp + f.combust - f.photo;
      state.co2 = clamp(state.co2 + net * dt * 1.1, 250, 1000);
      emitters.forEach((emitter) => emitter.update(dt));
      field.update(dt);
      if (state.chartClock >= 0.6) {
        state.chartClock = 0;
        state.history.push(state.co2);
        if (state.history.length > 90) state.history.shift();
        drawChart();
      }
      updateReadout();
    }
    requestAnimationFrame(frame);
  }

  el.sun.addEventListener('input', () => { state.light = Number(el.sun.value) / 100; applyControls(); updateReadout(); });
  el.plants.addEventListener('input', () => { state.plants = Number(el.plants.value); applyControls(); updateReadout(); });
  el.animals.addEventListener('input', () => { state.animals = Number(el.animals.value); applyControls(); updateReadout(); });
  el.burn.addEventListener('input', () => { state.burn = Number(el.burn.value) / 100; applyControls(); updateReadout(); });
  el.play.addEventListener('click', () => {
    state.playing = !state.playing;
    el.play.textContent = state.playing ? 'Pause' : 'Play';
  });
  el.reset.addEventListener('click', reset);
  el.dayNight.addEventListener('click', () => setNight(!state.night));

  const observer = new IntersectionObserver((entries) => {
    state.visible = entries.some((entry) => entry.isIntersecting);
  }, { threshold: 0.05 });
  observer.observe(panel);

  applyControls();
  updateReadout();
  drawChart();
  requestAnimationFrame(frame);
}

export function initCycleBuilder() {
  const panel = document.querySelector('#carbon-builder');
  if (!panel) return;

  const steps = [
    { id: 'photo', label: 'Photosynthesis', hint: 'This arrow takes CO₂ out of the air and into a leaf.' },
    { id: 'feed', label: 'Feeding', hint: 'This arrow moves carbon from a plant into an animal.' },
    { id: 'resp', label: 'Respiration', hint: 'This arrow releases CO₂ from plants, animals and decomposers.' },
    { id: 'decomp', label: 'Decomposition', hint: 'This arrow breaks down dead matter and returns CO₂ to the air.' },
    { id: 'fossil', label: 'Formation of fossil fuels', hint: 'This arrow stores carbon underground for millions of years.' },
    { id: 'combust', label: 'Combustion', hint: 'This arrow burns stored carbon and releases CO₂ fast.' }
  ];

  const slotHost = panel.querySelector('#cycle-slots');
  const segmentHost = panel.querySelector('#ring-segments');
  const bank = panel.querySelector('#chip-bank');
  const feedback = panel.querySelector('#builder-feedback');
  const resetButton = panel.querySelector('#builder-reset');

  let selected = null;
  let filled = new Set();
  let chips = shuffle(steps);

  function polar(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function arc(cx, cy, r, start, end) {
    const a = polar(cx, cy, r, start);
    const b = polar(cx, cy, r, end);
    return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
  }

  function drawRing() {
    segmentHost.innerHTML = steps.map((_, i) => {
      const angle = -90 + i * 60;
      return `<path class="ring-segment${filled.has(i) ? ' is-filled' : ''}" data-segment="${i}" d="${arc(400, 400, 268, angle + 11, angle + 50)}" marker-end="url(#ring-arrow)" />`;
    }).join('');
  }

  function drawSlots() {
    slotHost.innerHTML = steps.map((step, i) => {
      const angle = -90 + i * 60;
      const point = polar(50, 50, 33.5, angle);
      const done = filled.has(i);
      return `<button class="cycle-slot${done ? ' is-filled' : ''}" type="button" data-slot="${i}" style="left:${point.x.toFixed(2)}%;top:${point.y.toFixed(2)}%" aria-label="Gap ${i + 1}${done ? `: ${step.label}` : ': choose a process'}">
        <span class="slot-num">${i + 1}</span>
        <span class="slot-label">${done ? step.label : 'Choose a process'}</span>
      </button>`;
    }).join('');
  }

  function drawChips() {
    bank.innerHTML = chips.map((step) => `<button class="chip${selected === step.id ? ' is-selected' : ''}${filled.has(steps.findIndex((s) => s.id === step.id)) ? ' is-used' : ''}" type="button" data-chip="${step.id}">${step.label}</button>`).join('');
  }

  function refresh() {
    drawRing();
    drawSlots();
    drawChips();
  }

  function setFeedback(text, tone) {
    feedback.textContent = text;
    feedback.classList.toggle('is-good', tone === 'good');
    feedback.classList.toggle('is-bad', tone === 'bad');
  }

  bank.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip || chip.classList.contains('is-used')) return;
    selected = chip.dataset.chip;
    drawChips();
    const step = steps.find((item) => item.id === selected);
    setFeedback(`Selected: ${step.label}. Now click the numbered gap where it belongs.`);
  });

  slotHost.addEventListener('click', (event) => {
    const slot = event.target.closest('.cycle-slot');
    if (!slot) return;
    const index = Number(slot.dataset.slot);
    if (filled.has(index)) return;
    if (!selected) {
      setFeedback('Choose a process chip first, then click the gap.', 'bad');
      return;
    }
    if (steps[index].id === selected) {
      filled.add(index);
      selected = null;
      refresh();
      const done = filled.size;
      if (done === steps.length) {
        setFeedback('Cycle complete. Carbon returns to the air, and the loop begins again.', 'good');
      } else {
        setFeedback(`${done} of ${steps.length} placed. Keep following the arrows clockwise.`, 'good');
      }
    } else {
      slot.classList.add('is-wrong');
      window.setTimeout(() => slot.classList.remove('is-wrong'), 450);
      setFeedback(`Not that gap. ${steps[index].hint}`, 'bad');
    }
  });

  resetButton.addEventListener('click', () => {
    filled = new Set();
    selected = null;
    chips = shuffle(steps);
    refresh();
    setFeedback('Pick a chip to begin.');
  });

  refresh();
}
