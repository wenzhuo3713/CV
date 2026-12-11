import { mediaImage, panel } from '../core.js';
import { media } from '../../data/media.js?v=portfolio-covers-v4-20261211';

export function renderHero({ hero }) {
  const jumbo = `${hero.caption[0]} <em>${hero.caption[1]}</em>`;
  const portraitImage = mediaImage({
    src: media.heroPortraits.profile,
    alt: '',
    label: '首页人物肖像',
    color: '#000000',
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
              aria-label="把鼠标移到白色剪影上显示肖像，点击进入作品集目录"
              aria-describedby="hero-gate-hint">
        <span class="hero-gate-silhouette" data-hero-silhouette
              data-silhouette-mask="${media.heroPortraits.profileMask}" aria-hidden="true"
              style="--hero-mask-image:url('${media.heroPortraits.profileMask}')"></span>
        ${portraitImage}
      </button>
      <p class="hero-gate-enter" id="hero-gate-hint" aria-live="polite">
        <span data-hero-hint>移到白色剪影上，显现肖像</span>
        <small data-hero-hint-detail>点击剪影进入目录 · 01 / 02</small>
      </p>
      <span class="hero-gate-index" aria-hidden="true">WANG WENZHUO <i>·</i> 2026</span>
    </div>`, 'hero-panel');
}
