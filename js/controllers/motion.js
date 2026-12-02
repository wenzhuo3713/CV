export function initMotion() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.panel, [data-reveal]').forEach((item) => observer.observe(item));

  document.querySelectorAll('[data-reveal]').forEach((entry, index) => {
    entry.style.setProperty('--reveal-delay', `${Math.min(index * 70, 420)}ms`);
  });

  const beadWrap = document.querySelector('.bead-nav-wrap');
  const beadLinks = [...document.querySelectorAll('.bead-link')];
  if (!beadWrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;

  const resetBeads = () => beadLinks.forEach((bead) => {
    bead.style.setProperty('--push-x', '0px');
    bead.style.setProperty('--push-y', '0px');
  });

  beadWrap.addEventListener('mousemove', (event) => {
    const bounds = beadWrap.getBoundingClientRect();
    beadLinks.forEach((bead) => {
      const rect = bead.getBoundingClientRect();
      const distanceX = event.clientX - (rect.left + rect.width / 2);
      const distanceY = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(distanceX, distanceY);
      const strength = Math.max(0, 1 - distance / 120);
      bead.style.setProperty('--push-x', `${distanceX ? (-distanceX / Math.abs(distanceX)) * strength * 12 : 0}px`);
      bead.style.setProperty('--push-y', `${distanceY ? (-distanceY / Math.abs(distanceY)) * strength * 8 : 0}px`);
    });
    if (event.clientX < bounds.left || event.clientX > bounds.right) resetBeads();
  });
  beadWrap.addEventListener('mouseleave', resetBeads);
}

export function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;
  const update = () => {
    const activePanel = document.querySelector('.panel.active');
    const max = activePanel ? activePanel.scrollHeight - activePanel.clientHeight : 0;
    const progress = max > 0 ? activePanel.scrollTop / max : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  };

  const panels = document.querySelectorAll('.panel');
  panels.forEach((panel) => panel.addEventListener('scroll', update, { passive: true }));
  const observer = new MutationObserver(update);
  panels.forEach((panel) => observer.observe(panel, { attributes: true, attributeFilter: ['class'] }));
  window.addEventListener('resize', update);
  update();
}
