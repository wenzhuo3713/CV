import { panel } from '../core.js';

export function renderAbout({ campus, about }) {
  return panel('about', `
    <div class="about-grid">
      <div><p class="eyebrow">${about.eyebrow}</p><h2>${about.title}</h2></div>
      <div>
        <h3>${campus.subtitle}</h3>
        <p>${campus.role}</p>
        <p class="muted">${campus.detail}</p>
        <p class="about-quote">${about.quote}</p>
      </div>
    </div>`, 'wide-panel');
}
