function updateProjectPageNumbers() {
  const visibleCards = [...document.querySelectorAll('#projects .proj-card')].filter((card) => !card.hidden);
  const total = String(visibleCards.length).padStart(2, '0');
  visibleCards.forEach((card, index) => {
    const number = card.querySelector('[data-project-page-number]');
    const pageTotal = card.querySelector('[data-project-page-total]');
    if (number) number.textContent = String(index + 1).padStart(2, '0');
    if (pageTotal) pageTotal.textContent = total;
  });
}

function syncProjectCategory(categoryId) {
  document.querySelectorAll('[data-menu-category]').forEach((button) => {
    button.classList.toggle('active', button.dataset.menuCategory === categoryId);
  });
  document.querySelectorAll('#projects .filter-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === (categoryId || 'all'));
  });

  const allWorks = document.querySelector('.nav-btn[data-target="projects"]');
  const onProjects = document.querySelector('#projects')?.classList.contains('active');
  allWorks?.classList.toggle('active', onProjects && !categoryId);
}

export function applyProjectCategory(category) {
  const projectIds = new Set(category.projectIds);
  document.querySelectorAll('#projects .proj-card').forEach((card) => {
    card.hidden = !projectIds.has(card.dataset.detail);
  });

  const status = document.querySelector('[data-project-category-status]');
  if (status) {
    status.textContent = `作品分类：${category.title} · ${projectIds.size} 个项目`;
    status.hidden = false;
  }

  document.body.dataset.activeCategory = category.id;
  syncProjectCategory(category.id);
  updateProjectPageNumbers();
}

export function clearProjectCategory() {
  document.querySelectorAll('#projects .proj-card').forEach((card) => { card.hidden = false; });

  const status = document.querySelector('[data-project-category-status]');
  if (status) {
    status.textContent = '';
    status.hidden = true;
  }

  delete document.body.dataset.activeCategory;
  syncProjectCategory('');
  updateProjectPageNumbers();
}
