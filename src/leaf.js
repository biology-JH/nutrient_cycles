import { clamp, reducedMotion } from './ui.js';

const W = 960;
const H = 560;
const GRAPH_TOP = 446;
const GRAPH_BOTTOM = 522;
const GRAPH_LEFT = 52;
const GRAPH_RIGHT = 908;
const HISTORY_POINTS = 160;

const PALETTE = {
  ink: '#17342c',
  leaf: '#285748',
  muted: '#5f7568',
  line: '#cfe0cf',
  cell: '#8db96f',
  cellEdge: '#5f8a4d',
  chloroplast: '#3f6b3a',
  spongy: '#b4d29a',
  epidermis: '#dcebc7',
  stomata: '#2c4a3a',
  co2: '#41564c',
  o2: '#7fc4cc',
  sun: '#d2a557',
  night: '#1c3a4a'
};

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function tempFactor(temp) {
  if (temp <= 25) return clamp(0.25 + 0.75 * ((temp - 5) / 20), 0.12, 1);
  return clamp(1 - ((temp - 25) / 15) * 0.85, 0.1, 1);
}

function computeRate(state) {
  if (state.night) return 0;
  return Math.round(Math.min(state.light / 100, state.co2 / 100) * tempFactor(state.temp) * 100);
}

export function initLeafLab() {
  const canvas = document.querySelector('#leaf-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rateEl = document.querySelector('#leaf-rate');
  const meterEl = document.querySelector('#leaf-meter');
  const limitEl = document.querySelector('#leaf-limit');
  const readingEl = document.querySelector('#leaf-reading');
  const lightEl = document.querySelector('#leaf-light');
  const co2El = document.querySelector('#leaf-co2');
  const tempEl = document.querySelector('#leaf-temp');
  const lightOut = document.querySelector('#leaf-light-out');
  const co2Out = document.querySelector('#leaf-co2-out');
  const tempOut = document.querySelector('#leaf-temp-out');
  const dayButton = document.querySelector('#leaf-day');
  const resetButton = document.querySelector('#leaf-reset');

  const state = {
    light: 70,
    co2: 60,
    temp: 25,
    night: false,
    rate: 0,
    history: new Array(HISTORY_POINTS).fill(0)
  };

  const co2Particles = [];
  const o2Particles = [];
  const spongy = [];
  for (let i = 0; i < 18; i += 1) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    spongy.push({
      x: 286 + col * 98 + (row % 2) * 22,
      y: 244 + row * 26,
      r: 15 + ((i * 7) % 8)
    });
  }

  let scale = 1;
  let elapsed = 0;
  let last = performance.now();
  let graphClock = 0;
  let co2Clock = 0;
  let o2Clock = 0;

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssWidth = canvas.clientWidth || 640;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssWidth * (H / W) * dpr);
    scale = canvas.width / W;
  }

  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener('resize', resize);
  }
  resize();

  function limitingText() {
    if (state.night) return 'Night: stomata closed, uptake = 0';
    if (state.light === 0) return 'No light: photosynthesis cannot start';
    if (state.co2 === 0) return 'No CO₂: there is nothing to fix';
    if (state.temp >= 35) return 'Too hot: enzymes are losing shape';
    if (state.light / 100 < state.co2 / 100 - 0.01) return 'Light is the limiting factor';
    if (state.co2 / 100 < state.light / 100 - 0.01) return 'CO₂ is the limiting factor';
    if (state.temp < 18) return 'Low temperature is slowing the enzymes';
    return 'Near maximum: light and CO₂ are plentiful';
  }

  function readingText() {
    if (state.night) {
      return 'Night: the stomata are almost closed. No carbon dioxide is pulled in, so the trace falls to zero. Respiration still releases CO₂.';
    }
    if (state.rate === 0) {
      return 'Photosynthesis has stopped, so the leaf is no longer removing carbon dioxide from the air.';
    }
    return `At ${state.light}% light, ${state.co2}% CO₂ and ${state.temp}°C, the leaf removes about ${state.rate} units of CO₂ a minute and releases oxygen.`;
  }

  function updateUI() {
    state.rate = computeRate(state);
    rateEl.textContent = String(state.rate);
    meterEl.style.width = `${state.rate}%`;
    lightOut.textContent = `${state.light}%`;
    co2Out.textContent = `${state.co2}%`;
    tempOut.textContent = `${state.temp}°C`;
    limitEl.textContent = limitingText();
    limitEl.classList.toggle('is-down', state.rate > 0);
    limitEl.classList.toggle('is-up', state.rate === 0);
    readingEl.textContent = readingText();
    canvas.setAttribute(
      'aria-label',
      `Animated leaf cross-section. At ${state.night ? 'night' : `${state.light}% light, ${state.co2}% carbon dioxide and ${state.temp} degrees`}, the leaf removes ${state.rate} units of carbon dioxide per minute.`
    );
    if (dayButton) {
      dayButton.textContent = state.night ? 'Switch to day' : 'Switch to night';
      dayButton.setAttribute('aria-pressed', String(state.night));
    }
  }

  function syncFromInputs() {
    state.light = Number(lightEl.value);
    state.co2 = Number(co2El.value);
    state.temp = Number(tempEl.value);
    updateUI();
  }

  [lightEl, co2El, tempEl].forEach((input) => input.addEventListener('input', syncFromInputs));

  dayButton.addEventListener('click', () => {
    state.night = !state.night;
    updateUI();
  });

  resetButton.addEventListener('click', () => {
    state.night = false;
    lightEl.value = '70';
    co2El.value = '60';
    tempEl.value = '25';
    syncFromInputs();
  });

  updateUI();
  state.history.fill(state.rate);

  /* ---------- Particles ---------- */
  function spawnCo2() {
    if (co2Particles.length > 55) return;
    co2Particles.push({
      x: 404 + Math.random() * 52,
      y: 352 + Math.random() * 18,
      speed: 26 + Math.random() * 24,
      seed: Math.random() * Math.PI * 2,
      life: 0,
      max: 2.4 + Math.random() * 0.8,
      r: 3.6 + Math.random() * 1.8
    });
  }

  function spawnO2() {
    if (o2Particles.length > 55) return;
    o2Particles.push({
      x: 688 + Math.random() * 64,
      y: 258 + Math.random() * 24,
      speed: 34 + Math.random() * 22,
      drift: 12 + Math.random() * 18,
      phase: 0,
      life: 0,
      max: 2.8 + Math.random() * 0.9,
      r: 4 + Math.random() * 2
    });
  }

  function moveParticles(dt) {
    const uptake = state.rate / 100;
    co2Clock += dt * (0.5 + uptake * 7);
    o2Clock += dt * (0.4 + uptake * 6.5);
    while (co2Clock >= 1) {
      co2Clock -= 1;
      spawnCo2();
    }
    while (o2Clock >= 1) {
      o2Clock -= 1;
      spawnO2();
    }

    for (let i = co2Particles.length - 1; i >= 0; i -= 1) {
      const p = co2Particles[i];
      p.life += dt;
      p.y -= p.speed * dt;
      p.x += Math.sin(elapsed * 1.8 + p.seed) * 0.35;
      if (p.life > p.max || p.y < 170) co2Particles.splice(i, 1);
    }

    for (let i = o2Particles.length - 1; i >= 0; i -= 1) {
      const p = o2Particles[i];
      p.life += dt;
      if (p.phase === 0) {
        p.y += p.speed * dt;
        p.x += Math.sin(elapsed * 2 + p.r) * 0.3;
        if (p.y > 362) p.phase = 1;
      } else {
        p.y -= p.speed * 0.75 * dt;
        p.x += p.drift * dt;
      }
      if (p.life > p.max || p.x > 940 || p.y < 180) o2Particles.splice(i, 1);
    }
  }

  /* ---------- Scene drawing ---------- */
  function drawSky(lightFactor) {
    const sky = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT());
    if (state.night) {
      sky.addColorStop(0, '#20394a');
      sky.addColorStop(1, '#dfe9da');
    } else {
      sky.addColorStop(0, '#eef6e8');
      sky.addColorStop(1, '#d9e9d4');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 410);

    const sunX = 84;
    const sunY = 80;
    if (state.night) {
      ctx.save();
      ctx.fillStyle = '#f4f0d8';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#20394a';
      ctx.beginPath();
      ctx.arc(sunX + 12, sunY - 7, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 96);
      glow.addColorStop(0, `rgba(245, 206, 120, ${0.35 + lightFactor * 0.4})`);
      glow.addColorStop(1, 'rgba(245, 206, 120, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 96, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(elapsed * 0.08);
      ctx.strokeStyle = `rgba(210, 165, 87, ${0.35 + lightFactor * 0.5})`;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (let i = 0; i < 10; i += 1) {
        const angle = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 40, Math.sin(angle) * 40);
        ctx.lineTo(Math.cos(angle) * (48 + lightFactor * 10), Math.sin(angle) * (48 + lightFactor * 10));
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = '#e0b566';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    // Light beams reaching the leaf.
    if (!state.night && lightFactor > 0.02) {
      ctx.save();
      ctx.globalAlpha = 0.08 + lightFactor * 0.16;
      ctx.fillStyle = '#f6d98c';
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(112 + i * 8, 104 + i * 4);
        ctx.lineTo(300 + i * 90, 96);
        ctx.lineTo(330 + i * 90, 132);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = state.night ? '#dce8d8' : PALETTE.muted;
    ctx.font = '600 14px "DM Sans", sans-serif';
    ctx.fillText(state.night ? 'night' : 'sunlight', 44, 146);
  }

  function SCENE_HEIGHT() {
    return 410;
  }

  function drawLeaf(lightFactor) {
    const x = 250;
    const y = 92;
    const w = 650;
    const h = 238;

    ctx.save();
    roundRect(ctx, x, y, w, h, 28);
    ctx.clip();

    const body = ctx.createLinearGradient(0, y, 0, y + h);
    body.addColorStop(0, '#e4f0d0');
    body.addColorStop(1, '#cfe3b4');
    ctx.fillStyle = body;
    ctx.fillRect(x, y, w, h);

    // Upper epidermis and cuticle.
    ctx.fillStyle = PALETTE.epidermis;
    ctx.fillRect(x, y, w, 28);
    ctx.strokeStyle = '#5f7f4f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 18, y + 2);
    ctx.lineTo(x + w - 18, y + 2);
    ctx.stroke();

    // Vein behind the mesophyll.
    ctx.strokeStyle = '#8aa878';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 10, 214);
    ctx.bezierCurveTo(360, 206, 520, 226, 690, 210);
    ctx.bezierCurveTo(780, 202, 840, 214, x + w + 8, 208);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 6; i += 1) {
      const bx = 330 + i * 96;
      ctx.beginPath();
      ctx.moveTo(bx, 214);
      ctx.lineTo(bx + 18, 184 - (i % 2) * 12);
      ctx.stroke();
    }

    // Palisade cells.
    for (let i = 0; i < 10; i += 1) {
      const cx = 268 + i * 61;
      roundRect(ctx, cx, 130, 47, 92, 15);
      ctx.fillStyle = PALETTE.cell;
      ctx.fill();
      ctx.strokeStyle = PALETTE.cellEdge;
      ctx.lineWidth = 2;
      ctx.stroke();

      const pulse = 0.7 + 0.3 * Math.sin(elapsed * 2 + i * 0.7);
      ctx.fillStyle = `rgba(63, 107, 58, ${pulse})`;
      for (let j = 0; j < 4; j += 1) {
        ctx.beginPath();
        ctx.ellipse(cx + 12 + (j % 2) * 20, 148 + Math.floor(j / 2) * 30, 6.5, 4, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Spongy mesophyll.
    spongy.forEach((cell) => {
      ctx.beginPath();
      ctx.arc(cell.x, cell.y, cell.r, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.spongy;
      ctx.fill();
      ctx.strokeStyle = '#7ea565';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    });

    // Lower epidermis.
    ctx.fillStyle = PALETTE.epidermis;
    ctx.fillRect(x, 302, w, 28);

    // Stomata: gap widens with light.
    const gap = state.night ? 2 : 3 + lightFactor * 9;
    drawStoma(430, 316, gap, true);
    drawStoma(720, 316, gap, false);

    ctx.restore();

    // Leaf outline and midrib label.
    roundRect(ctx, x, y, w, h, 28);
    ctx.strokeStyle = '#557a4b';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = PALETTE.muted;
    ctx.font = '600 12px "DM Sans", sans-serif';
    ctx.fillText('LEAF CROSS-SECTION', x, y - 10);
  }

  function drawStoma(cx, cy, gap, inward) {
    const half = gap / 2;
    ctx.save();
    ctx.fillStyle = PALETTE.stomata;
    ctx.beginPath();
    ctx.ellipse(cx, cy, half + 3, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#a8cf86';
    ctx.strokeStyle = '#5f8a4d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx - half - 9, cy, 10, 8, inward ? -0.15 : 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + half + 9, cy, 10, 8, inward ? 0.15 : -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawParticles() {
    co2Particles.forEach((p) => {
      const fade = clamp(1 - p.life / p.max, 0, 1);
      ctx.globalAlpha = fade;
      ctx.fillStyle = PALETTE.co2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#dce8d8';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    o2Particles.forEach((p) => {
      const fade = clamp(1 - p.life / p.max, 0, 1);
      ctx.globalAlpha = fade;
      ctx.fillStyle = 'rgba(232, 251, 255, 0.92)';
      ctx.strokeStyle = PALETTE.o2;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.globalAlpha = 1;
    });
  }

  function drawLabels() {
    ctx.font = '700 14px "DM Sans", sans-serif';
    ctx.textAlign = 'center';

    ctx.fillStyle = '#3a5547';
    ctx.fillText('CO₂ in', 430, 382);
    ctx.strokeStyle = '#7a9483';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(430, 368);
    ctx.lineTo(430, 344);
    ctx.stroke();

    ctx.fillStyle = '#2f6a72';
    ctx.fillText('O₂ out', 720, 382);
    ctx.beginPath();
    ctx.moveTo(720, 368);
    ctx.lineTo(720, 344);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#4f6b57';
    ctx.fillText('chloroplasts', 266, 122);
    ctx.textAlign = 'center';
  }

  function drawGraph() {
    roundRect(ctx, 34, 416, 892, 124, 14);
    ctx.fillStyle = '#fffdf8';
    ctx.fill();
    ctx.strokeStyle = PALETTE.line;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 13px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CO₂ uptake · last 20 seconds', 52, 438);

    ctx.strokeStyle = '#e2ecdf';
    ctx.lineWidth = 1;
    [0, 50, 100].forEach((value) => {
      const y = GRAPH_BOTTOM - (value / 100) * (GRAPH_BOTTOM - GRAPH_TOP);
      ctx.beginPath();
      ctx.moveTo(GRAPH_LEFT, y);
      ctx.lineTo(GRAPH_RIGHT, y);
      ctx.stroke();
      ctx.fillStyle = '#7a8f80';
      ctx.font = '600 10px "DM Sans", sans-serif';
      ctx.fillText(String(value), 36, y + 3);
    });

    if (state.night) {
      ctx.fillStyle = 'rgba(40, 70, 90, 0.08)';
      ctx.fillRect(GRAPH_LEFT, GRAPH_TOP - 2, GRAPH_RIGHT - GRAPH_LEFT, GRAPH_BOTTOM - GRAPH_TOP + 4);
    }

    const stepX = (GRAPH_RIGHT - GRAPH_LEFT) / (HISTORY_POINTS - 1);
    ctx.beginPath();
    state.history.forEach((value, index) => {
      const x = GRAPH_LEFT + index * stepX;
      const y = GRAPH_BOTTOM - (value / 100) * (GRAPH_BOTTOM - GRAPH_TOP);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(GRAPH_RIGHT, GRAPH_BOTTOM);
    ctx.lineTo(GRAPH_LEFT, GRAPH_BOTTOM);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, GRAPH_TOP, 0, GRAPH_BOTTOM);
    fill.addColorStop(0, 'rgba(79, 138, 98, 0.35)');
    fill.addColorStop(1, 'rgba(79, 138, 98, 0.03)');
    ctx.fillStyle = fill;
    ctx.fill();

    ctx.beginPath();
    state.history.forEach((value, index) => {
      const x = GRAPH_LEFT + index * stepX;
      const y = GRAPH_BOTTOM - (value / 100) * (GRAPH_BOTTOM - GRAPH_TOP);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#2f6a3f';
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.stroke();

    const lastValue = state.history[state.history.length - 1];
    const dotY = GRAPH_BOTTOM - (lastValue / 100) * (GRAPH_BOTTOM - GRAPH_TOP);
    ctx.fillStyle = '#2f6a3f';
    ctx.beginPath();
    ctx.arc(GRAPH_RIGHT, dotY, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7a8f80';
    ctx.font = '600 10px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('20 s ago', GRAPH_LEFT, 544);
    ctx.textAlign = 'right';
    ctx.fillText('now', GRAPH_RIGHT, 544);
    ctx.textAlign = 'left';
  }

  function draw() {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const lightFactor = state.night ? 0 : state.light / 100;
    drawSky(lightFactor);
    drawLeaf(lightFactor);
    drawParticles();
    drawLabels();
    drawGraph();
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    graphClock += dt;
    if (graphClock >= 0.12) {
      graphClock = 0;
      state.history.push(state.rate);
      state.history.shift();
    }

    if (!reducedMotion) {
      moveParticles(dt);
    } else if (co2Particles.length === 0) {
      for (let i = 0; i < 5; i += 1) spawnCo2();
      for (let i = 0; i < 4; i += 1) spawnO2();
    }

    draw();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
