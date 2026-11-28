export function renderNavigation(items, container) {
  container.innerHTML = items.map((item, index) => {
    if (item.href) {
      return `<a class="nav-btn nav-link${index === 0 ? ' active' : ''}" href="${item.href}">${item.label}</a>`;
    }
    return `<button class="nav-btn${index === 0 ? ' active' : ''}" data-target="${item.id}">${item.label}</button>`;
  }).join('');
}

export function handleNavClick(event) {
  const target = event.target.closest('[data-target]');
  if (target) activatePanel(target.dataset.target);
}

/** 翻页：同一时间只显示一个 panel，不再把长页面滚来滚去。 */
export function activatePanel(id) {
  const target = document.getElementById(id);
  if (!target) return;
  document.querySelectorAll('.panel').forEach((item) => {
    const active = item === target;
    item.classList.toggle('active', active);
    if (active) {
      item.scrollTop = 0;
      item.querySelectorAll('[data-reveal], .resume-entry').forEach((node) => node.classList.add('in'));
    }
  });
  document.querySelectorAll('.nav-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.target === id);
  });
  window.scrollTo(0, 0);
}
