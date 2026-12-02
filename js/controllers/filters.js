import { applyProjectCategory, clearProjectCategory } from './projectCategories.js';

export function handleFilterClick(event) {
  const filter = event.target.closest('[data-filter]');
  if (!filter) return;

  if (filter.dataset.filter === 'all') {
    clearProjectCategory();
    return;
  }

  applyProjectCategory({
    id: filter.dataset.filter,
    title: filter.dataset.categoryName,
    projectIds: filter.dataset.projectIds.split(',')
  });
}
