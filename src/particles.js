// A tiny particle engine: dots travel along an SVG path using getPointAtLength.
export class ParticleField {
  constructor(svg, groupId, className = 'carbon-particle', radius = 5) {
    this.svg = svg;
    this.group = svg.querySelector(`#${groupId}`);
    this.className = className;
    this.radius = radius;
    this.items = [];
    this.cache = new Map();
  }

  path(id) {
    if (!this.cache.has(id)) {
      const node = this.svg.querySelector(`#${id}`);
      this.cache.set(id, node ? { node, length: node.getTotalLength() } : null);
    }
    return this.cache.get(id);
  }

  spawn(pathId, duration = 2.6, radius = this.radius) {
    const path = this.path(pathId);
    if (!path || !this.group) return;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', String(radius));
    dot.setAttribute('class', this.className);
    const point = path.node.getPointAtLength(0);
    dot.setAttribute('cx', String(point.x));
    dot.setAttribute('cy', String(point.y));
    this.group.appendChild(dot);
    this.items.push({ dot, path, t: 0, duration, radius });
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i -= 1) {
      const item = this.items[i];
      item.t += dt / item.duration;
      if (item.t >= 1) {
        item.dot.remove();
        this.items.splice(i, 1);
        continue;
      }
      const point = item.path.node.getPointAtLength(item.path.length * item.t);
      item.dot.setAttribute('cx', String(point.x));
      item.dot.setAttribute('cy', String(point.y));
      const fade = item.t > 0.85 ? 1 - (item.t - 0.85) / 0.15 : Math.min(1, item.t / 0.12);
      item.dot.setAttribute('opacity', String(Math.max(0, fade)));
    }
  }

  clear() {
    this.items.forEach((item) => item.dot.remove());
    this.items = [];
  }
}

// Emits particles at a given rate (per second) until the active list reaches a cap.
export class Emitter {
  constructor(field, pathId, getRate, options = {}) {
    this.field = field;
    this.pathId = pathId;
    this.getRate = getRate;
    this.duration = options.duration || 2.6;
    this.radius = options.radius || 5;
    this.cap = options.cap || 26;
    this.accumulator = 0;
    this.pathCount = 0;
  }

  update(dt) {
    const rate = Math.max(0, this.getRate());
    if (!rate) return;
    this.accumulator += rate * dt;
    while (this.accumulator >= 1) {
      this.accumulator -= 1;
      if (this.field.items.length < this.cap) {
        this.field.spawn(this.pathId, this.duration, this.radius);
      }
    }
  }
}
