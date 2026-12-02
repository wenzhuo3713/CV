const portfolioPages = Array.from({ length: 44 }, (_, index) =>
  `./assets/portfolio/pages/${String(index + 1).padStart(2, '0')}.jpg`
);

export const media = {
  avatar: './assets/images/avatar.webp',
  heroPortraits: {
    profile: './assets/images/hero-portrait-profile.png',
    profileMask: './assets/images/hero-portrait-profile-mask.png'
  },
  resumePdf: './assets/resume/王文卓-简历.pdf',
  projects: {
    p01: portfolioPages[0],
    p02: portfolioPages[12],
    p03: portfolioPages[16],
    p04: portfolioPages[27],
    p05: portfolioPages[34],
    p06: portfolioPages[39],
    p07: portfolioPages[40],
    p08: portfolioPages[40],
    p09: portfolioPages[41],
    p10: portfolioPages[42],
    p11: portfolioPages[43],
    p12: portfolioPages[43]
  },
  portfolio: {
    niancheBrand: portfolioPages.slice(0, 12),
    memoryAndAbsence: portfolioPages.slice(12, 16),
    faithAndCommerce: portfolioPages.slice(16, 27),
    giftToEarth: portfolioPages.slice(27, 34),
    beautyAndDamage: portfolioPages.slice(34, 39),
    tributeRice: portfolioPages.slice(39, 40),
    kLab: portfolioPages.slice(40, 41),
    rager: portfolioPages.slice(40, 41),
    wearingMemories: portfolioPages.slice(41, 42),
    childFriendlyWaiting: portfolioPages.slice(42, 43),
    cardboardChair: portfolioPages.slice(43, 44),
    ecoAntigenCard: portfolioPages.slice(43, 44)
  }
};
