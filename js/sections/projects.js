import { panel, pad, mediaImage } from '../core.js';

export function renderProjects({ projects, copy, categories }) {
  const categoryByProject = new Map(
    categories.flatMap((category) => category.projectIds.map((id) => [id, category]))
  );

  const cards = projects.items.map((project, index) => {
    const category = categoryByProject.get(project.id);
    const echo = project.pages?.[0]
      ? `<div class="project-page-echo" aria-hidden="true">
          ${mediaImage({
            src: project.pages[0],
            alt: '',
            label: project.title,
            color: project.color,
            className: 'project-page-echo-photo',
            style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain'
          })}
        </div>`
      : '';

    return `
    <article class="proj-card project-page" data-reveal data-category="${project.category}"
             data-project-category="${category?.id || ''}" data-detail="${project.id}" tabindex="0"
             style="--project:${project.color};--motion-delay:${Math.min(index * 85, 595)}ms">
      <div class="project-page-counter" aria-label="项目页码">
        <span data-project-page-number>${pad(index + 1)}</span>
        <small>/ <span data-project-page-total>${pad(projects.items.length)}</span></small>
      </div>

      <div class="project-page-media">
        ${echo}
        <div class="project-image" style="--project:${project.color}">
          ${mediaImage({
            src: project.image,
            alt: project.title,
            label: project.title,
            color: project.color,
            className: 'project-photo',
            style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain'
          })}
          <span class="project-medium">${project.medium || project.category}</span>
          <span class="project-open">↗</span>
        </div>
      </div>

      <div class="project-page-copy">
        <p class="project-page-category">${category?.label || 'PROJECT'} <span>·</span> ${project.period}</p>
        <h3>${project.title}</h3>
        <p class="project-page-subtitle">${project.subtitle}</p>
        <p class="project-page-role">${project.role}</p>
        <span class="project-page-action">VIEW PROJECT <i>↗</i></span>
      </div>
      <p class="project-page-turn" aria-hidden="true">SCROLL TO NEXT PROJECT <span>↓</span></p>
    </article>`;
  }).join('');

  const filters = [
    { id: 'all', title: '全部作品', projectIds: projects.items.map((item) => item.id) },
    ...categories
  ];
  const tabs = filters.map((category, index) => `
    <button class="filter-btn${index === 0 ? ' active' : ''}" data-filter="${category.id}"
            data-category-name="${category.title}" data-project-ids="${category.projectIds.join(',')}">
      ${category.title}<sup>${pad(category.projectIds.length)}</sup>
    </button>`).join('');

  return panel('projects', `
    <div class="section-heading" data-reveal>
      <div><p class="eyebrow">${copy.projects.eyebrow}</p><h2>${copy.projects.title}</h2></div>
      <p class="section-note">${copy.projects.note}</p>
    </div>
    <div class="filter-row" data-reveal style="--motion-delay:85ms" role="tablist">${tabs}</div>
    <p class="project-category-status" data-project-category-status aria-live="polite" hidden></p>
    <div class="proj-grid project-pages">${cards}</div>`, 'works-panel');
}
