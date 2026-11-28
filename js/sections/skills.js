import { panel, pad } from '../core.js';

export function renderSkills({ skills, copy }) {
  const cards = skills.map((skill, index) =>
    `<article class="skill-card"><span class="skill-no">${pad(index + 1)}</span><strong>${skill.title}</strong><span>${skill.detail}</span></article>`
  ).join('');
  return panel('skills', `
    <div class="section-heading">
      <div><p class="eyebrow">${copy.skills.eyebrow}</p><h2>${copy.skills.title}</h2></div>
    </div>
    <div class="skills-grid">${cards}</div>`, 'wide-panel');
}
