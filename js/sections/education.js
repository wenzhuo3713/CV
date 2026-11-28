import { panel } from '../core.js';

export function renderEducation({ education, awards, copy }) {
  const c = copy.education;
  return panel('edu', `
    <div class="section-heading">
      <div><p class="eyebrow">${c.eyebrow}</p><h2>${c.title}</h2></div>
      <a class="text-link" href="mailto:wangwenzhuo0045@163.com">${c.link}</a>
    </div>
    <div class="resume-grid">
      <div>
        <p class="specimen">EDUCATION</p>
        <h3>${education.school}</h3>
        <p class="muted">${education.period} · ${education.gpa}</p>
        <p>${education.courses}</p>
      </div>
      <div>
        <p class="specimen">AWARDS</p>
        <ul class="awards-list">${awards.items.map((item) => `<li><span class="seal">奖</span>${item}</li>`).join('')}</ul>
      </div>
    </div>`, 'wide-panel');
}
