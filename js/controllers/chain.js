let stage;
let path;
let beads;
let readout;
let hero;

export function initChain(data) {
  stage = document.querySelector('[data-chain-stage]');
  if (!stage) return;
  path = stage.querySelector('.chain-thread');
  readout = stage.querySelector('[data-chain-readout]');
  beads = [...stage.querySelectorAll('.chain-bead')];
  hero = data.hero;
  if (!path || !readout || beads.length === 0) return;

  placeBeads();
  showFacet(-1);

  beads.forEach((bead, index) => {
    bead.addEventListener('focus', () => showFacet(index));
    bead.addEventListener('blur', () => showFacet(-1));
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', reset);
}

function placeBeads() {
  const length = path.getTotalLength();
  beads.forEach((bead, index) => {
    const point = path.getPointAtLength(((index + 0.5) / beads.length) * length);
    bead.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
  });
}

function onMove(event) {
  const bounds = stage.getBoundingClientRect();
  const localX = event.clientX - bounds.left;
  stage.style.setProperty('--chain-rotate', `${((localX / bounds.width) - 0.5) * 8}deg`);

  let nearest = -1;
  let nearestDistance = Infinity;

  beads.forEach((bead, index) => {
    const rect = bead.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const distance = Math.hypot(dx, dy);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = index;
    }
    const strength = Math.max(0, 1 - distance / 130);
    bead.style.setProperty('--push-x', `${dx ? (-dx / Math.abs(dx)) * strength * 14 : 0}px`);
    bead.style.setProperty('--push-y', `${dy ? (-dy / Math.abs(dy)) * strength * 10 : 0}px`);
  });

  showFacet(nearestDistance < 70 ? nearest : -1);
}

function reset() {
  stage.style.setProperty('--chain-rotate', '0deg');
  beads.forEach((bead) => {
    bead.style.setProperty('--push-x', '0px');
    bead.style.setProperty('--push-y', '0px');
  });
  showFacet(-1);
}

function showFacet(index) {
  const number = readout.querySelector('.chain-readout-index');
  const title = readout.querySelector('.chain-readout-title');
  const sub = readout.querySelector('.chain-readout-sub');

  if (index < 0) {
    number.textContent = '00';
    title.textContent = `${hero.caption[0]} ${hero.caption[1]}`;
    sub.textContent = hero.captionSmall;
    return;
  }

  const facet = hero.facets[index];
  number.textContent = String(index + 1).padStart(2, '0');
  title.textContent = facet.label;
  sub.textContent = facet.note;
}
