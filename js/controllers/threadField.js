import { pad } from '../core.js';

/**
 * 首屏线场：用细线构成一张可被指针扰动的「编织场」，
 * 取代原来的大圆珠子。五个节点是工作方式，不指向项目。
 */
export function initThreadField(data) {
  const stage = document.querySelector('[data-thread-field]');
  const canvas = stage && stage.querySelector('[data-thread-canvas]');
  if (!stage || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const readout = stage.querySelector('[data-thread-readout]');
  const indexEl = readout && readout.querySelector('.thread-readout-index');
  const titleEl = readout && readout.querySelector('.thread-readout-title');
  const subEl = readout && readout.querySelector('.thread-readout-sub');
  const nodes = Array.from(stage.querySelectorAll('.thread-node'));
  const notes = Array.from(stage.querySelectorAll('.field-note'));
  const hero = (data && data.hero) || {};
  const facets = hero.facets || [];
  const reduced = typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 1, h = 1, t = 0, raf = 0;
  let inkRGB = '22,22,20';
  let accentRGB = '226,69,44';
  const mouse = { x: -9999, y: -9999, active: false };

  function readPalette() {
    const styles = getComputedStyle(document.documentElement);
    const ink = styles.getPropertyValue('--thread-ink').trim();
    const accent = styles.getPropertyValue('--thread-accent').trim();
    if (ink) inkRGB = ink;
    if (accent) accentRGB = accent;
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const count = 26;
    const ink = ctx.createLinearGradient(0, 0, w, 0);
    ink.addColorStop(0, `rgba(${inkRGB},0)`);
    ink.addColorStop(.12, `rgba(${inkRGB},.26)`);
    ink.addColorStop(.5, `rgba(${inkRGB},.5)`);
    ink.addColorStop(.88, `rgba(${inkRGB},.26)`);
    ink.addColorStop(1, `rgba(${inkRGB},0)`);
    const red = ctx.createLinearGradient(0, 0, w, 0);
    red.addColorStop(0, `rgba(${accentRGB},0)`);
    red.addColorStop(.35, `rgba(${accentRGB},.45)`);
    red.addColorStop(.65, `rgba(${accentRGB},.45)`);
    red.addColorStop(1, `rgba(${accentRGB},0)`);
    const accentLine = Math.floor(count / 2);

    for (let i = 0; i < count; i++) {
      const baseY = h * (i + .5) / count;
      ctx.beginPath();
      for (let x = 0; x <= w + 6; x += 6) {
        let y = baseY
          + Math.sin(x * .007 + t * .0007 + i * .42) * 7
          + Math.sin(x * .016 - t * .0011 + i * .27) * 3;
        if (mouse.active) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            const falloff = Math.pow(1 - dist / 170, 2);
            y += (dy / (dist || 1)) * 30 * falloff;
          }
        }
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i === accentLine ? red : ink;
      ctx.lineWidth = i === accentLine ? 1.4 : .75;
      ctx.stroke();
    }
  }

  function tick() {
    t += 16;
    draw();
    raf = requestAnimationFrame(tick);
  }

  function setReadout(index) {
    const facet = facets[index];
    if (!facet || !indexEl || !titleEl || !subEl) return;
    indexEl.textContent = pad(index + 1);
    titleEl.textContent = facet.label;
    subEl.textContent = facet.note;
  }

  function resetReadout() {
    if (!indexEl || !titleEl || !subEl) return;
    indexEl.textContent = '00';
    titleEl.textContent = `${hero.caption ? hero.caption[0] : ''} ${hero.caption ? hero.caption[1] : ''}`.trim();
    subEl.textContent = hero.captionSmall || '';
  }

  nodes.forEach((node) => {
    const index = Number(node.dataset.index);
    node.addEventListener('mouseenter', () => setReadout(index));
    node.addEventListener('focus', () => setReadout(index));
    node.addEventListener('mouseleave', resetReadout);
    node.addEventListener('blur', resetReadout);
  });

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
    mouse.active = true;
    if (!reduced) {
      notes.forEach((note) => {
        const depth = Number(note.style.getPropertyValue('--depth')) || 0;
        const dx = (mouse.x / w - .5) * depth;
        const dy = (mouse.y / h - .5) * depth;
        note.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
    }
  });
  stage.addEventListener('pointerleave', () => {
    mouse.active = false;
    notes.forEach((note) => { note.style.transform = ''; });
  });

  if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  readPalette();
  resize();
  if (!reduced) raf = requestAnimationFrame(tick);
}
