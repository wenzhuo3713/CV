export function handleFilterClick(event) {
  const filter = event.target.closest('[data-filter]');
  if (!filter) return;
  document.querySelectorAll('.filter-btn').forEach((button) => button.classList.toggle('active', button === filter));
  document.querySelectorAll('.proj-card').forEach((card) => {
    card.hidden = filter.dataset.filter !== '全部' && card.dataset.category !== filter.dataset.filter;
  });
}
