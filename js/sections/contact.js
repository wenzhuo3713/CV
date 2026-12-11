import { panel } from '../core.js';

export function renderContact({ profile, contact }) {
  const list = profile.contact.map((item) =>
    `<a href="${item.href || '#'}"><span class="specimen">${item.label}</span><strong>${item.value}</strong><span>↗</span></a>`
  ).join('');

  return panel('contact', `
    <div class="contact-grid">
      <div>
        <p class="eyebrow">${contact.eyebrow}</p>
        <h2>${contact.title}</h2>
        ${contact.note ? `<p class="muted">${contact.note}</p>` : ''}
      </div>
      <div class="contact-list">${list}</div>
    </div>`, 'contact-panel');
}
