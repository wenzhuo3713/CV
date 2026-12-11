import { applyProjectCategory, clearProjectCategory } from './projectCategories.js';

const menuTitles = {
  work: 'EXPERIENCE',
  projects: 'ALL WORK',
  about: 'ABOUT',
  contact: 'CONTACT'
};

export function renderNavigation(items, container, footerText = '', categories = []) {
  const categoryLinks = categories.map((category, index) => `
    <button class="nav-btn category-nav-btn" type="button" data-menu-category="${category.id}"
            data-category-name="${category.title}"
            data-project-ids="${category.projectIds.join(',')}" aria-label="${category.title}，${category.focus}">
      <span class="nav-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="category-nav-copy">
        <span class="nav-title">${category.label}</span>
        <span class="nav-label">${category.title}</span>
        <span class="category-nav-focus">${category.focus}</span>
      </span>
    </button>`).join('');

  const links = items.map((item, index) => {
    const title = menuTitles[item.id] || (item.href ? '3D / MODEL' : item.label.toUpperCase());
    const content = `<span class="nav-title">${title}</span><span class="nav-label">${item.label}</span>`;
    if (item.href) {
      return `<a class="nav-btn nav-link" href="${item.href}" aria-label="${item.label}">
        <span class="nav-index">${String(index + 1).padStart(2, '0')}</span>${content}
      </a>`;
    }
    return `<button class="nav-btn" data-target="${item.id}" aria-label="${item.label}">
      <span class="nav-index">${String(index + 1).padStart(2, '0')}</span>${content}
    </button>`;
  }).join('');

  container.innerHTML = `
    <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false"
            aria-controls="primary-menu" aria-label="打开菜单">
      <span></span><span></span>
    </button>
    <div class="nav-menu" id="primary-menu" data-nav-menu aria-hidden="true">
      <a class="nav-home-badge" href="#top" data-target="intro" aria-label="返回首页">W</a>
      <div class="nav-menu-top"><span>WANG WENZHUO</span><span>PROJECT CATEGORIES / PORTFOLIO</span></div>
      <div class="nav-menu-content">
        <section class="nav-menu-group nav-menu-categories" aria-labelledby="menu-categories-title">
          <h2 class="nav-menu-heading" id="menu-categories-title">作品分类 <span>PROJECT CATEGORIES</span></h2>
          <div class="nav-menu-links">${categoryLinks}</div>
        </section>
        <section class="nav-menu-group nav-menu-pages" aria-labelledby="menu-pages-title">
          <h2 class="nav-menu-heading" id="menu-pages-title">网站目录 <span>SITE MAP</span></h2>
          <div class="nav-menu-links">${links}</div>
          <p class="nav-menu-note">${footerText}</p>
        </section>
      </div>
      <div class="nav-menu-bottom"><span>PORTFOLIO / 2026</span><span>WANG WENZHUO</span></div>
    </div>`;
}

export function handleNavClick(event) {
  const backToMenu = event.target.closest('[data-back-to-menu]');
  if (backToMenu) {
    openNavigationMenu();
    return;
  }

  const toggle = event.target.closest('[data-menu-toggle]');
  if (toggle) {
    const nav = toggle.closest('[data-navigation]');
    setMenuOpen(nav, toggle.getAttribute('aria-expanded') !== 'true');
    return;
  }

  const categoryChoice = event.target.closest('[data-menu-category]');
  if (categoryChoice) {
    const nav = categoryChoice.closest('[data-navigation]');
    applyProjectCategory({
      id: categoryChoice.dataset.menuCategory,
      title: categoryChoice.dataset.categoryName,
      projectIds: categoryChoice.dataset.projectIds.split(',')
    });
    setMenuOpen(nav, false, true);
    activatePanel('projects');
    return;
  }

  const target = event.target.closest('[data-target]');
  if (target) {
    setMenuOpen(document.querySelector('[data-navigation].is-open'), false, true);
    if (target.dataset.target === 'projects') clearProjectCategory();
    activatePanel(target.dataset.target);
  }
}

export function handleNavKeydown(event) {
  if (event.key === 'Escape') {
    const nav = document.querySelector('[data-navigation].is-open');
    if (nav) setMenuOpen(nav, false, true);
  }
}

function setMenuOpen(nav, open, returnFocus = false) {
  if (!nav) return;
  const toggle = nav.querySelector('[data-menu-toggle]');
  const menu = nav.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  menu.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('menu-open', open);
  if (open) nav.querySelector('.nav-btn[data-target]')?.focus({ preventScroll: true });
  else if (returnFocus) toggle.focus({ preventScroll: true });
}

export function openNavigationMenu() {
  setMenuOpen(document.querySelector('[data-navigation]'), true);
}

/** 翻页：同一时间只显示一个 panel，不再把长页面滚来滚去。 */
export function activatePanel(id) {
  const target = document.getElementById(id);
  if (!target) return;
  document.querySelectorAll('.panel').forEach((item) => {
    const active = item === target;
    item.classList.toggle('active', active);
    if (active) item.scrollTop = 0;
  });
  document.querySelectorAll('.nav-btn[data-target]').forEach((button) => {
    const active = button.dataset.target === id && !(id === 'projects' && document.body.dataset.activeCategory);
    button.classList.toggle('active', active);
  });
  document.querySelectorAll('[data-menu-category]').forEach((button) => {
    button.classList.toggle('active', button.dataset.menuCategory === document.body.dataset.activeCategory);
  });
  window.scrollTo(0, 0);
}
