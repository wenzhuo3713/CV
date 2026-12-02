import { mediaImage, panel } from '../core.js';
import { media } from '../../data/media.js';

export function renderHero({ hero }) {
  const jumbo = `${hero.caption[0]} <em>${hero.caption[1]}</em>`;
  const revealPhoto = mediaImage({
    src: media.heroPortraits.profile,
    alt: '',
    label: '首页人物肖像',
    color: 'var(--e-accent-bright)',
    className: 'hero-gate-photo',
    loading: 'eager'
  });

  return panel('intro', `
    <div class="hero-composition" data-thread-field>
      <canvas class="hero-thread-canvas" data-thread-canvas aria-hidden="true"></canvas>
      <div class="hero-jumbo" aria-hidden="true">${jumbo}</div>
    </div>
    <div class="hero-gate" data-hero-gate data-stage="portrait" role="dialog" aria-modal="true" aria-label="作品集开场">
      <p class="hero-gate-kicker">PORTFOLIO 2026 <span>·</span> DESIGNER / ARTIST / FOUNDER</p>
      <div class="hero-gate-wordmark" aria-hidden="true">
        <span>WENZHUO</span>
        <span>WANG</span>
      </div>
      <button class="hero-gate-portrait" data-hero-portrait type="button"
              aria-label="黑色剪影。把鼠标移到剪影上，肖像会逐渐显现"
              aria-describedby="hero-gate-hint">
        <span class="hero-gate-silhouette" data-hero-silhouette
              data-silhouette-mask="${media.heroPortraits.profileMask}" aria-hidden="true"
              style="--hero-mask-image:url('${media.heroPortraits.profileMask}')"></span>
        ${revealPhoto}
      </button>
      <p class="hero-gate-enter" id="hero-gate-hint" aria-live="polite">
        <span data-hero-hint>把鼠标移到黑色剪影上</span>
        <small data-hero-hint-detail>寻找隐藏肖像 · 01 / 02</small>
      </p>
      <span class="hero-gate-index" aria-hidden="true">WANG WENZHUO <i>·</i> 2026</span>
    </div>`, 'hero-panel');
}
