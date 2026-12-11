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
  // 封面统一为 3:2 横版（完整保留原图内容，模糊铺底补足画幅）
  // 原图仍保留在 assets/images/projects/ 与 assets/portfolio/pages/，未改动
  projects: {
    p01: './assets/images/projects/covers/p01.jpg?v=fix-20261211',
    p02: './assets/images/projects/covers/p02.jpg',
    p03: './assets/images/projects/covers/p03.jpg?v=fix-20261211',
    p04: './assets/images/projects/covers/p04.jpg',
    p05: './assets/images/projects/covers/p05.jpg',
    p06: './assets/images/projects/covers/p06.jpg',
    p07: './assets/images/projects/covers/p07.jpg',
    p09: './assets/images/projects/covers/p09.jpg',
    p10: './assets/images/projects/covers/p10.jpg',
    p11: './assets/images/projects/covers/p11.jpg',
    p12: './assets/images/projects/covers/p12.jpg'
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
