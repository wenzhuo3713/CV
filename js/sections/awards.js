import { panel } from '../core.js';

export function renderAwards({ copy }) {
  const c = copy.milestones;
  const row = (c.items || []).map((item, index) => `<span>${String(index + 1).padStart(2, '0')}</span><strong>${item}</strong>`).join('');
  return panel('awards', `<div class="mini-heading"><p class="eyebrow">${c.eyebrow}</p><h2>${c.title}</h2></div>${row ? `<div class="milestone-row">${row}</div>` : ''}`, 'milestone-panel');
}
