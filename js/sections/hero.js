import { panel, pad } from '../core.js';

export function renderHero({ hero }) {
  const annotations = (hero.annotations || []).map((note, index) => `
    <div class="field-note" data-note="${index}" style="--nx:${note.x};--ny:${note.y};--depth:${(index % 2 ? 1 : -1) * (6 + index * 3)}">
      <span class="field-note-label">${note.label}</span>
      <span class="field-note-value">${note.value}</span>
    </div>`).join('');

  const nodes = hero.facets.map((facet, index) => `
    <button class="thread-node" data-index="${index}" aria-label="${facet.label}"
            style="--nx:${facet.x};--ny:${facet.y};--i:${index}">
      <span class="thread-node-dot"></span>
      <span class="thread-node-label"><i>${pad(index + 1)}</i>${facet.label}</span>
    </button>`).join('');

  const actions = hero.actions.map((action) =>
    `<button class="action ${action.primary ? 'action-primary' : 'action-secondary'}" data-target="${action.id}">${action.label} <span>→</span></button>`
  ).join('');

  const jumbo = `${hero.caption[0]} <em>${hero.caption[1]}</em>`;
  const tickerItems = [hero.eyebrow, ...hero.facets.map((facet) => facet.label), 'MAKING', 'MEANING'];
  const tickerGroup = `<span class="hero-ticker-group">${tickerItems.map((item) => `<span class="hero-ticker-item">${item}</span>`).join('')}</span>`;

  return panel('intro', `
    <div class="hero-jumbo" aria-hidden="true">${jumbo}</div>
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">${hero.eyebrow}</p>
        <h2 class="hero-title">${hero.title[0]}<br><em>${hero.title[1]}</em></h2>
        <p class="lead">${hero.lead}</p>
        <div class="hero-actions">${actions}</div>
      </div>
      <div class="hero-art thread-stage" data-thread-field>
        <canvas class="thread-canvas" data-thread-canvas aria-hidden="true"></canvas>
        <div class="thread-meta"><span>01</span> / FIELD NOTES</div>
        <div class="thread-hint">${hero.chainHint}</div>
        <div class="field-notes">${annotations}</div>
        <div class="thread-nodes">${nodes}</div>
        <div class="thread-readout" data-thread-readout>
          <span class="thread-readout-index">00</span>
          <strong class="thread-readout-title">${hero.caption[0]} ${hero.caption[1]}</strong>
          <small class="thread-readout-sub">${hero.captionSmall}</small>
        </div>
      </div>
    </div>
    <div class="hero-ticker" aria-hidden="true"><div class="hero-ticker-track">${tickerGroup}${tickerGroup}</div></div>`, 'hero-panel');
}
