import { panel } from '../core.js';

export function renderAbout({ about }) {
  const hobbies = about.hobbies.map((hobby, index) => {
    const photos = (hobby.photos || []).map((src, photoIndex) => `
      <figure class="about-hobby-photo">
        <img src="${src}?v=hobby-photos-v1" alt="${hobby.title} ${photoIndex + 1}" loading="lazy">
      </figure>`).join('');
    return `
    <li>
      <div class="about-hobby-head">
        <span>${String(index + 1).padStart(2, '0')}</span>
        <strong>${hobby.title}</strong>
      </div>
      ${photos ? `<div class="about-hobby-photos">${photos}</div>` : ''}
    </li>`;
  }).join('');

  return panel('about', `
    <div class="about-grid">
      <div><p class="eyebrow">${about.eyebrow}</p><h2>${about.title}</h2></div>
      <ol class="about-hobby-list" aria-label="我的爱好">${hobbies}</ol>
    </div>`, 'wide-panel');
}
