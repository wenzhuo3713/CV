const portfolioPages = Array.from({ length: 44 }, (_, index) =>
  `./assets/portfolio/pages/${String(index + 1).padStart(2, '0')}.jpg`
);

export const media = {
  avatar: './assets/images/avatar.webp',
  heroPortraits: {
    profile: './assets/images/hero-portrait-home.jpg',
    profileMask: './assets/images/hero-portrait-profile-mask.png'
  },
  resumePdf: './assets/resume/王文卓-简历.pdf',
  projects: {
    p01: './assets/images/projects/cover-nianche.jpg',
    p02: './assets/images/projects/cover-latest-solitude.jpg',
    p03: './assets/images/projects/cover-faith-commerce.jpg',
    p04: './assets/images/projects/cover-gift-to-earth.jpg',
    p05: './assets/images/projects/cover-water-pollution.jpg',
    p06: './assets/images/projects/cover-rice-culture.jpg',
    p07: './assets/images/projects/cover-concept-rager.jpg',
    p09: portfolioPages[41],
    p10: portfolioPages[42],
    p11: './assets/images/projects/cover-cardboard-antigen.jpg',
    p12: './assets/images/projects/cover-cat-scratcher.jpg'
  },
  portfolio: {
    niancheBrand: portfolioPages.slice(0, 12),
    memoryAndAbsence: portfolioPages.slice(12, 16),
    faithAndCommerce: portfolioPages.slice(16, 27),
    giftToEarth: portfolioPages.slice(27, 34),
    beautyAndDamage: portfolioPages.slice(34, 39),
    tributeRice: portfolioPages.slice(39, 40),
    kLab: portfolioPages.slice(40, 41),
    wearingMemories: portfolioPages.slice(41, 42),
    childFriendlyWaiting: portfolioPages.slice(42, 43),
    cardboardChair: portfolioPages.slice(43, 44)
  }
};
