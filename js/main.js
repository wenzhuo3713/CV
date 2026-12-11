import { data } from '../data/index.js?v=portfolio-covers-v4-20261211';
import { attachImageFallbacks } from './core.js';
import { renderNavigation, handleNavClick, handleNavKeydown } from './controllers/navigation.js?v=portfolio-20261211';
import { handleFilterClick } from './controllers/filters.js';
import { initModal, handleDetailClick, handleModalClick, handleKeydown } from './controllers/modal.js?v=portfolio-20261211';
import { initMotion, initScrollProgress } from './controllers/motion.js';
import { initHeroEntry } from './controllers/heroEntry.js?v=home-reveal-20261211';
import { initThreadField } from './controllers/threadField.js';
import { renderHero } from './sections/hero.js?v=home-reveal-20261211';
import { renderResume } from './sections/resume.js';
import { renderEducation } from './sections/education.js';
import { renderAwards } from './sections/awards.js';
import { renderSkills } from './sections/skills.js';
import { renderProjects } from './sections/projects.js?v=portfolio-covers-v3-20261211';
import { renderAbout } from './sections/about.js';
import { renderContact } from './sections/contact.js';

const setText = (key, value) => {
  document.querySelectorAll(`[data-profile="${key}"]`).forEach((node) => { node.textContent = value; });
};

setText('name', data.profile.name);
setText('footer', data.profile.footer);
renderNavigation(data.navigation, document.querySelector('[data-navigation]'), data.profile.footer, data.hero.categories);

/** 把独立 section 降级为 work 页内的子块，避免翻页后无处可去。 */
const asSubpanel = (html) => html
  .replace(/<section\b([^>]*)>/, (_match, attrs) => {
    const found = attrs.match(/class="([^"]*)"/);
    const cls = found ? found[1].replace(/\bpanel\b/g, '') : '';
    return `<div class="subpanel ${cls}">`;
  })
  .replace(/<\/section>/, '</div>');

document.querySelector('[data-content]').innerHTML = [
  renderHero(data),
  `<section id="work" class="panel work-panel" tabindex="0"><div class="panel-inner">${[
    renderResume(data),
    renderEducation(data),
    renderAwards(data),
    renderSkills(data)
  ].map(asSubpanel).join('')}</div></section>`,
  renderProjects({ ...data, categories: data.hero.categories }),
  renderAbout(data),
  renderContact(data)
].join('');

document.querySelector('.panel')?.classList.add('active');
attachImageFallbacks(document.querySelector('[data-content]'));

initModal(document.getElementById('detailModal'), data);
initMotion();
initScrollProgress();
initHeroEntry();
initThreadField(data);

document.addEventListener('click', (event) => {
  handleNavClick(event);
  handleDetailClick(event);
  handleFilterClick(event);
  handleModalClick(event);
});
document.addEventListener('keydown', handleKeydown);
document.addEventListener('keydown', handleNavKeydown);

window.resumeData = data;
