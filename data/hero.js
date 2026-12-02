export const hero = {
  eyebrow: 'DESIGNER · ARTIST · FOUNDER',
  title: ['我是设计师，艺术家，', '也是创业者。'],
  lead: '这三个身份在我这里不是三张名片，而是同一件事的三个面向：观察人、做东西、让它真正发生。产品设计出身，做过品牌从 0 到 1，现在在艺术、科技与商业的交叉处继续学习。',
  categories: [
    { id: 'artist', title: '艺术作品', label: 'ART & JEWELRY', focus: '首饰作品 · 绘画', placeholder: '首饰作品与绘画', projectIds: ['proj-2', 'proj-3', 'proj-4', 'proj-5', 'proj-9'] },
    { id: 'designer', title: '设计作品', label: 'PRODUCT DESIGN', focus: '产品设计 · 体验设计', placeholder: '产品与体验设计', projectIds: ['proj-6', 'proj-7', 'proj-8', 'proj-10', 'proj-11', 'proj-12'] },
    { id: 'founder', title: '创业项目', label: 'VENTURE', focus: '念此石 · 东方美学品牌', placeholder: '念此石品牌实践', projectIds: ['proj-1'] }
  ],
  caption: ['WANG', 'WENZHUO'],
  captionSmall: 'ABOUT / MAKING / MEANING',
  chainLabel: '五条线索，构成我的工作方式',
  chainHint: 'MOVE TO DISTURB · HOVER TO READ',
  annotations: [
    { label: 'NOW', value: '硕士在读 / 独立品牌实践', x: .06, y: .08 },
    { label: 'BASE', value: 'SHANGHAI · CN', x: .74, y: .52 },
    { label: 'FOCUS', value: '人 · 物 · 关系', x: .18, y: .79 }
  ],
  facets: [
    { label: '观察', note: '先看人和场景，再谈形式。', x: .16, y: .28 },
    { label: '研究', note: '从历史、材料和用户里找线索。', x: .45, y: .16 },
    { label: '制作', note: '让想法在真实材料里接受检验。', x: .78, y: .36 },
    { label: '品牌', note: '从 0 到 1 搭建，让表达变成能运转的系统。', x: .66, y: .69 },
    { label: '连接', note: '在传统、技术与当代生活之间搭桥。', x: .28, y: .61 }
  ],
  actions: [
    { id: 'about', label: '关于我', primary: true },
    { id: 'work', label: '简历' }
  ],
  startLabel: 'start with me',
  scrollLabel: 'scroll ↓',
  paths: [
    { id: 'about', label: '关于我', color: '#e2452c' },
    { id: 'work', label: '经历', color: '#7a766c' },
    { id: 'projects', label: '作品', color: '#161614' }
  ]
};
