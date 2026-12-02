import { panel } from '../core.js';

export function renderAbout({ about }) {
  const hobbies = about.hobbies.map((hobby, index) => `
    <li><span>${String(index + 1).padStart(2, '0')}</span><strong>${hobby}</strong></li>`
  ).join('');

  return panel('about', `
    <div class="about-grid">
      <div><p class="eyebrow">${about.eyebrow}</p><h2>${about.title}</h2></div>
      <ol class="about-hobby-list" aria-label="我的爱好">${hobbies}</ol>
    </div>`, 'wide-panel');
}
