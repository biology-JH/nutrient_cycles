export function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

// Text in [[brackets]] becomes Traditional Chinese with a language tag.
export function rich(value) {
  return esc(value).replace(/\[\[(.+?)\]\]/g, '<span class="zh" lang="zh-Hant">$1</span>');
}

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
