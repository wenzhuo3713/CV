import { openNavigationMenu } from './navigation.js';
import { clearProjectCategory } from './projectCategories.js';

export function initHeroEntry() {
  const gate = document.querySelector('[data-hero-gate]');
  const portrait = gate && gate.querySelector('[data-hero-portrait]');
  if (!gate || !portrait) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const silhouette = portrait.querySelector('[data-hero-silhouette]');
  const photo = portrait.querySelector('.hero-gate-photo');
  const hint = gate.querySelector('[data-hero-hint]');
  const hintDetail = gate.querySelector('[data-hero-hint-detail]');
  if (!silhouette || !photo) return;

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
      '肖像已显现',
      '点击白色剪影，打开网站目录 · 02 / 02 ↗',
      '肖像已显现，点击白色剪影打开网站目录'
    );
    if (pendingEnter) enterDirectory();
  }

  function beginReveal() {
    if (revealed || gate.hasAttribute('data-active')) return;
    gate.setAttribute('data-active', '');
    setHint(
      '肖像渐显中…',
      '点击剪影可在显现后进入目录 · 01 / 02',
      '肖像正在渐显，点击剪影后进入网站目录'
    );
    if (reducedMotion) {
      markReady();
      return;
    }

    const transition = window.getComputedStyle(photo);
    const toMilliseconds = (value) => Number.parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000);
    const durations = transition.transitionDuration.split(',').map(toMilliseconds);
    const delays = transition.transitionDelay.split(',').map(toMilliseconds);
    const revealDuration = Math.max(...durations.map((duration, index) => duration + delays[index % delays.length]));
    readyTimer = window.setTimeout(markReady, revealDuration + 100);
  }

  function enterDirectory() {
    if (revealed) return;
    if (!gate.hasAttribute('data-ready')) {
      pendingEnter = true;
      beginReveal();
      return;
    }
    revealed = true;
    pendingEnter = false;
    clearProjectCategory();
    body.dataset.homeRevealed = 'true';
    gate.setAttribute('aria-hidden', 'true');
    gate.inert = true;

    window.clearTimeout(readyTimer);
    readyTimer = 0;
    window.clearTimeout(hideTimer);
    if (reducedMotion) {
      gate.hidden = true;
    } else {
      hideTimer = window.setTimeout(() => { gate.hidden = true; }, 500);
    }
    openNavigationMenu();
  }

  document.querySelectorAll('[data-target="intro"]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!revealed) return;
      revealed = false;
      window.clearTimeout(hideTimer);
      gate.hidden = false;
      gate.inert = false;
      gate.removeAttribute('aria-hidden');
      gate.setAttribute('aria-label', '作品集开场');
      gate.removeAttribute('data-active');
      gate.removeAttribute('data-ready');
      portrait.style.removeProperty('--hero-reveal-x');
      portrait.style.removeProperty('--hero-reveal-y');
      portrait.style.removeProperty('--hero-reveal-radius');
      setHint(
        '移到白色剪影上，显现肖像',
        '点击剪影进入目录 · 01 / 02',
        '把鼠标移到白色剪影上显示肖像，点击进入作品集目录'
      );
      body.dataset.homeRevealed = 'false';
    });
  });

  portrait.addEventListener('pointermove', (event) => {
    if (revealed || gate.hasAttribute('data-active') || !isOverSilhouette(event)) return;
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

  portrait.addEventListener('click', enterDirectory);
  photo.addEventListener('transitionend', (event) => {
    if (event.propertyName !== 'clip-path') return;
    markReady();
  });
}
