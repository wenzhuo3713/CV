import { mediaImage, panel } from '../core.js';
import { contactLinks } from '../core.js';

export function renderResume(data) {
  const { work, education, projects, campus, copy, profile, resumePdf } = data;
  const c = copy.work;
  const timelineItems = [
    `<article class="resume-entry" data-reveal><span class="resume-bead"></span><p class="specimen">${c.master.label}</p><h3>${c.master.title}</h3><p class="resume-detail">${c.master.detail}</p></article>`,
    ...work.jobs.map((job) => `<article class="resume-entry" data-reveal><span class="resume-bead"></span><p class="specimen">WORK / ${job.period}</p><h3>${job.title}</h3><ul>${job.highlights.map((item) => `<li>${item}</li>`).join('')}</ul><div class="results"><span class="seal">${c.resultLabel}</span><ul>${job.results.map((item) => `<li>${item}</li>`).join('')}</ul></div></article>`),
    `<article class="resume-entry" data-reveal><span class="resume-bead"></span><p class="specimen">EDUCATION / ${education.period}</p><h3>${education.school}</h3><p class="resume-detail">${education.gpa}。${education.courses}</p></article>`,
    ...projects.items.slice(1).map((project) => `<article class="resume-entry" data-reveal><span class="resume-bead" style="--entry-color:${project.color}"></span><p class="specimen">PROJECT / ${project.period}</p><h3>${project.title}</h3><p class="resume-detail">${project.role}。${project.description}</p></article>`),
    `<article class="resume-entry" data-reveal><span class="resume-bead"></span><p class="specimen">CAMPUS / ${campus.role.match(/（(.+?)）/)?.[1] || '2022 — 2023'}</p><h3>${campus.subtitle}</h3><p class="resume-detail">${campus.role}。${campus.detail}</p></article>`
  ].join('');

  return panel('work', `
    <div class="section-heading">
      <div><p class="eyebrow">${c.eyebrow}</p><h2>${c.title}</h2></div>
      <p class="section-note">${c.note}</p>
    </div>
    <div class="resume-layout">
      <aside class="profile-card">
        <div class="profile-orb" style="position:relative;overflow:hidden">
          ${mediaImage({
            src: profile.avatar,
            alt: profile.avatarAlt,
            label: profile.name,
            color: '#e8d9ce',
            className: 'profile-avatar',
            style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'
          })}
        </div>
        <h3>${profile.name}</h3>
        <p class="profile-role">${profile.role}</p>
        <div class="profile-contact">${contactLinks(profile.contact)}</div>
        <a class="resume-download" href="${resumePdf}" target="_blank" rel="noopener noreferrer">${c.download}</a>
        <p class="profile-skills">${c.skills}</p>
      </aside>
      <div class="resume-timeline"><span class="timeline-line"></span>${timelineItems}</div>
    </div>
    <div class="resume-transition">
      <p>${c.transition} <span>→</span></p>
      <button class="action action-secondary" data-target="projects">${c.transitionAction}</button>
    </div>`, 'wide-panel');
}
