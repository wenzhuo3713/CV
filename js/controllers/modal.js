import { attachImageFallbacks, mediaImage } from '../core.js';

let modal;
let modalContent;
let modalClose;
let projects = [];

export function initModal(root, data) {
  modal = root;
  modalContent = modal.querySelector('.modal-content');
  modalClose = modal.querySelector('.modal-close');
  projects = data.projects.items;
}

export function handleDetailClick(event) {
  const card = event.target.closest('[data-detail]');
  if (card) openDetail(card.dataset.detail);
}

export function handleModalClick(event) {
  if (event.target === modal || event.target === modalClose) closeModal();
}

export function handleKeydown(event) {
  const card = event.target.closest('.proj-card');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openDetail(card.dataset.detail);
  }
  if (event.key === 'Escape') closeModal();
}

function openDetail(id) {
  const project = projects.find((item) => item.id === id);
  if (!project) return;
  const portfolioPages = project.pages?.length
    ? `<details class="portfolio-pages">
        <summary>查看完整系列 / VIEW SERIES · ${project.pages.length} 页</summary>
        <div class="portfolio-page-list">${project.pages.map((src, index) => `
          <figure>
            ${mediaImage({
              src,
              alt: `${project.title} — 第 ${index + 1} 页`,
              label: `${project.title} — 第 ${index + 1} 页`,
              color: project.color,
              className: 'portfolio-page-image',
              style: 'display:block;width:auto;height:auto;max-width:100%;object-fit:contain'
            })}
            <figcaption>${String(index + 1).padStart(2, '0')} / ${String(project.pages.length).padStart(2, '0')}</figcaption>
          </figure>`).join('')}</div>
      </details>`
    : '';
  modalContent.style.setProperty('--project', project.color);
  modalContent.innerHTML = `
    <div class="modal-visual">
      ${mediaImage({
        src: project.image,
        alt: project.title,
        label: project.title,
        color: project.color,
        className: 'modal-photo',
        style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'
      })}
      <span class="modal-medium">${project.medium || project.category}</span>
    </div>
    <p class="eyebrow" style="color:${project.color}">PROJECT / ${project.period}</p>
    <h3>${project.title}</h3>
    <p class="modal-subtitle">${project.subtitle}</p>
    <p>${project.description}</p>
    <div class="modal-meta"><span>角色：${project.role}</span><span>类别：${project.category}</span></div>
    ${portfolioPages}`;
  modal.querySelector('.modal-panel').scrollTop = 0;
  attachImageFallbacks(modalContent);
  modal.setAttribute('aria-hidden', 'false');
  modalClose.focus();
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
}
