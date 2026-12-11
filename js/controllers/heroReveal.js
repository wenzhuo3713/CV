import { openNavigationMenu } from './navigation.js';
import { clearProjectCategory } from './projectCategories.js';

export function initHeroReveal() {
  const gate = document.querySelector('[data-hero-gate]');
  const portrait = gate && gate.querySelector('[data-hero-portrait]');
  const silhouette = portrait && portrait.querySelector('[data-hero-silhouette]');
  if (!gate || !portrait || !silhouette) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const hint = gate.querySelector('[data-hero-hint]');
  const hintDetail = gate.querySelector('[data-hero-hint-detail]');
  let maskPixels = null;
  let maskWidth = 0;
  let maskHeight = 0;
  let readyTimer = 0;
  let hideTimer = 0;
  let revealed = false;
  let pendingEnter = false;

  function setHint(title, detail, label) {
    if (hint) hint.textContent = title;
    if (hintDetail) hintDetail.textContent = detail;
    portrait.setAttribute('aria-label', label);
  }

  const maskImage = new Image();
  maskImage.addEventListener('load', () => {
    const canvas = document.createElement('canvas');
    canvas.width = maskImage.naturalWidth;
    canvas.height = maskImage.naturalHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) {
      setHint('剪影暂时无法读取', '请刷新页面后重试', '剪影暂时无法读取，请刷新页面后重试');
      return;
    }
    context.drawImage(maskImage, 0, 0);
    maskPixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    maskWidth = canvas.width;
    maskHeight = canvas.height;
  });
  maskImage.addEventListener('error', () => {
    setHint('剪影暂时无法载入', '请刷新页面后重试', '剪影暂时无法载入，请刷新页面后重试');
  });
  maskImage.src = silhouette.dataset.silhouetteMask;

  function isOverSilhouette(event) {
    if (!maskPixels) return false;
    const rect = portrait.getBoundingClientRect();
    const x = Math.floor((event.clientX - rect.left) / rect.width * maskWidth);
    const y = Math.floor((event.clientY - rect.top) / rect.height * maskHeight);
    if (x < 0 || x >= maskWidth || y < 0 || y >= maskHeight) return false;
    return maskPixels[(y * maskWidth + x) * 4 + 3] > 16;
  }

  function markReady() {
    if (revealed || !gate.hasAttribute('data-active')) return;
    window.clearTimeout(readyTimer);
    readyTimer = 0;
    gate.setAttribute('data-ready', '');
    setHint(
      '找到了！',
      '点击剪影，打开网站目录 · 02 / 02 ↗',
      '肖像已显现，点击剪影打开网站目录'
    );
    if (pendingEnter) enterDirectory(!reducedMotion);
  }

  function enterDirectory(animate = true) {
    if (revealed) return;
    if (!gate.hasAttribute('data-ready')) {
      pendingEnter = gate.hasAttribute('data-active');
      return;
    }
    revealed = true;
    pendingEnter = false;
    window.clearTimeout(readyTimer);
    readyTimer = 0;
    clearProjectCategory();
    body.dataset.homeRevealed = 'true';
    gate.setAttribute('aria-hidden', 'true');
    gate.inert = true;

    window.clearTimeout(hideTimer);
    if (animate) {
      hideTimer = window.setTimeout(() => {
        gate.hidden = true;
      }, 500);
      openNavigationMenu();
    } else {
      gate.hidden = true;
      openNavigationMenu();
    }
  }

  function beginReveal() {
    if (revealed || gate.hasAttribute('data-active')) return;
    gate.setAttribute('data-active', '');
    setHint(
      '正在揭开肖像…',
      '等待肖像显现 · 01 / 02',
      '正在显现肖像，请稍候'
    );
    if (reducedMotion) {
      markReady();
      return;
    }

    const transition = window.getComputedStyle(portrait.querySelector('.hero-gate-photo'));
    const toMilliseconds = (value) => Number.parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000);
    const durations = transition.transitionDuration.split(',').map(toMilliseconds);
    const delays = transition.transitionDelay.split(',').map(toMilliseconds);
    const revealDuration = Math.max(...durations.map((duration, index) => duration + delays[index % delays.length]));
    readyTimer = window.setTimeout(markReady, revealDuration + 100);
  }

  document.querySelectorAll('[data-target="intro"]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!revealed) return;
      revealed = false;
      pendingEnter = false;
      window.clearTimeout(readyTimer);
      readyTimer = 0;
      window.clearTimeout(hideTimer);
      gate.hidden = false;
      gate.inert = false;
      gate.removeAttribute('aria-hidden');
      gate.setAttribute('aria-label', '作品集开场');
      gate.dataset.stage = 'portrait';
      gate.removeAttribute('data-active');
      gate.removeAttribute('data-ready');
      portrait.style.removeProperty('--hero-reveal-x');
      portrait.style.removeProperty('--hero-reveal-y');
      portrait.style.removeProperty('--hero-reveal-radius');
      setHint(
        '把鼠标移到黑色剪影上',
        '寻找隐藏肖像 · 01 / 02',
        '黑色剪影。把鼠标移到剪影上，肖像会逐渐显现'
      );
      body.dataset.homeRevealed = 'false';
    });
  });

  portrait.addEventListener('pointermove', (event) => {
    if (gate.dataset.stage !== 'portrait' || gate.hasAttribute('data-active')) return;
    if (!isOverSilhouette(event)) return;
    const rect = portrait.getBoundingClientRect();
    const revealX = event.clientX - rect.left;
    const revealY = event.clientY - rect.top;
    const farthestX = Math.max(revealX, rect.width - revealX);
    const farthestY = Math.max(revealY, rect.height - revealY);

    portrait.style.setProperty('--hero-reveal-x', `${(revealX / rect.width * 100).toFixed(2)}%`);
    portrait.style.setProperty('--hero-reveal-y', `${(revealY / rect.height * 100).toFixed(2)}%`);
    portrait.style.setProperty('--hero-reveal-radius', `${Math.hypot(farthestX, farthestY).toFixed(2)}px`);
    beginReveal();
  });

  portrait.addEventListener('click', () => enterDirectory(!reducedMotion));

  portrait.querySelector('.hero-gate-photo')?.addEventListener('transitionend', (event) => {
    if (event.propertyName !== 'clip-path') return;
    markReady();
  });
}
