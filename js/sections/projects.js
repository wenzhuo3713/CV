import { panel, pad, mediaImage } from '../core.js';

export function renderProjects({ projects, copy }) {
  const categories = [...new Set(projects.items.map((item) => item.category))];
  const filters = ['全部', ...categories];

  const cards = projects.items.map((project, index) => `
    <article class="proj-card" data-category="${project.category}" data-detail="${project.id}" tabindex="0"
             style="--project:${project.color}">
      <div class="project-image" style="--project:${project.color}">
        ${mediaImage({
          src: project.image,
          alt: project.title,
          label: project.title,
          color: project.color,
          className: 'project-photo',
          style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'
        })}
        <span class="project-index">${pad(index + 1)}</span>
        <span class="project-medium">${project.medium || project.category}</span>
        <span class="project-open">↗</span>
        <span class="project-view">VIEW PROJECT</span>
      </div>
      <div class="project-card-body">
        <h3>${project.title}</h3>
        <p class="project-meta"><span>${project.role}</span><span>${project.period}</span></p>
      </div>
    </article>`).join('');

  const tabs = filters.map((filter, index) => `
    <button class="filter-btn${index === 0 ? ' active' : ''}" data-filter="${filter}">${filter}<sup>${pad(filter === '全部'
      ? projects.items.length
      : projects.items.filter((item) => item.category === filter).length)}</sup></button>`).join('');

  return panel('projects', `
    <div class="section-heading">
      <div><p class="eyebrow">${copy.projects.eyebrow}</p><h2>${copy.projects.title}</h2></div>
      <p class="section-note">${copy.projects.note}</p>
    </div>
    <div class="filter-row" role="tablist">${tabs}</div>
    <div class="proj-grid">${cards}</div>`, 'works-panel');
}
