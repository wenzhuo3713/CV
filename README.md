# 简历网站 · 模块化框架

此目录是实际部署到 GitHub Pages 的站点。原始 `styles.css` 保留作底层；整体视觉由最后加载的 `css/portfolio-redesign.css` 统一控制，基础皮肤仍保留在 `css/` 中。

## 目录

```
index.html          页面外壳，只引入 js/main.js
styles.css          底层样式与共享的首屏肖像渐显效果
css/hero-chain.css  旧版珠链样式，已不再引用，保留备份
css/theme.css       纸白视觉层：配色、字体、首屏线场、卡片、时间线、动效
css/melius.css      melius 风格皮肤层：近黑底 + 橙色 + 圆角卡 + 顶部导航 + 跑马灯
css/flim.css        flim 风格皮肤层：白底 + 黄橙高亮 + 超大标题 + 等宽标签 + 影像墙；删掉这层回到 melius
css/portfolio-redesign.css  当前统一视觉层：极简黑白、朱红点缀、全屏目录菜单与编辑式作品展示
data/               内容层：只改这里就能换内容
  profile.js        姓名、身份、简介、联系方式、页脚
  navigation.js     导航项；新增一项就多一个翻页入口
  hero.js           首屏文案
  resume.js         工作、教育、校园经历
  projects.js       作品卡片
  skills.js         技能
  awards.js         奖项与里程碑
  about.js          关于与联系文案
  copy.js           各板块标题/按钮文案
  media.js          全站唯一媒体清单：头像、首页肖像、项目图、简历 PDF
  index.js          汇总导出，新增数据文件时要在这里登记
assets/portfolio/pages/ 作品集 PDF 导出的 44 张高清系列页
js/
  main.js           入口：组装板块 + 绑定事件
  core.js           公共小工具
  sections/         每个板块一个渲染函数，互不影响
  controllers/      导航、筛选、弹窗、动效、首屏线场互动（threadField.js）
server.js           本地预览服务
3d.html app.html    独立页面
```

## 改内容的规则

- 换个人信息：改 `data/profile.js`。
- 加/删作品：改 `data/projects.js` 的 `items` 数组，`id` 必须唯一，`category` 决定筛选标签。
- 改某段标题/按钮文字：改 `data/copy.js` 或对应板块的数据文件。
- 改某个板块的 HTML 结构：只改 `js/sections/` 下同名文件，不影响其他板块。
- 改交互逻辑：只改 `js/controllers/` 下对应文件。
- 首屏线场：动态细线作为首页背景，指针仍会扰动线条；绘制与交互在 `js/controllers/threadField.js`，视觉颜色读取 CSS 变量 `--thread-ink` / `--thread-accent`。
- 首页开场：橙色纸感海报以左侧人物剪影和右侧姓名字样呈现；访客需把鼠标移到剪影轮廓上，照片才会缓慢渐显；完整显示后即可点击剪影打开全屏目录。艺术作品、设计作品和创业项目分类可在作品页筛选，也可从目录切换；点击目录左上角 W 标记会重看开场。揭晓交互在 `js/controllers/heroReveal.js`。
- 作品分类：`data/hero.js` 的 `categories` 是开场、作品筛选和全屏目录共用的分类配置及项目映射，固定为艺术作品、设计作品、创业项目。筛选和重置集中在 `js/controllers/projectCategories.js`；选择分类后只显示对应项目，“全部作品”会恢复全部项目。
- 翻页模式：整页不滚动，点导航切换面板，每个面板内部滚动。导航项在 `data/navigation.js`，`id` 必须对应一个 panel 的 id。目前 5 个内容面板：开篇 / 经历 / 全部作品 / 关于 / 联系；目录不再列出开篇，左上角 W 标记用于返回开场。教育、奖项、技能作为子块并进了「经历」页（在 `js/main.js` 用 `asSubpanel` 合并），秘书长校园经历也列在经历时间轴中。关于页只展示爱好：登雪山、潜水、小提琴。开篇是人物剪影揭晓入口，点击后打开全屏目录，不再显示独立的自我介绍页。
- 首页肖像：侧面照透明抠图在 `assets/images/hero-portrait-profile.png`，由 `data/media.js` 的 `heroPortraits.profile` 管理；透明剪影蒙版单独保存在 `heroPortraits.profileMask`。同一张照片用于左侧初始剪影和移入后的揭晓效果。
- 视觉与交互：`css/portfolio-redesign.css` 在三套基础皮肤之后加载，以浅灰、黑色和朱红建立统一的编辑式视觉；目录按钮展开全屏导航，左侧提供作品分类，右侧提供全部作品、经历、关于和联系；左上角 W 标记返回开场。作品页逐项目纵向陈列，每张卡片直接使用一张原始封面，不叠加预览图或底色色块；导航逻辑在 `js/controllers/navigation.js`。
- 换整体风格：基础皮肤仍通过 `index.html` 中 `css/` 这一组引用切换；`css/portfolio-redesign.css` 是当前最后加载的统一视觉层，切换底层皮肤时它仍会覆盖全站主色与布局。
  - 当前基础皮肤 flim：白底 + `#fecc33` 黄高亮 + 超大标题，隐藏跑马灯、打开首屏巨型字
  - 删掉 `css/flim.css` → melius：近黑底 + 橙 + 顶部导航 + 跑马灯
  - 再删掉 `css/melius.css` → 纸白：暖米白 + 朱红 + 左侧栏
  - 巨型字和跑马灯都由 `data/hero.js` 的 caption / eyebrow / facets 自动生成，不需要手改 HTML。
- 作品页：`data/projects.js` 管理项目标题、描述、分类和封面引用；`data/media.js` 集中管理封面及详情页路径。`medium` 是卡片上的英文类型标签，新增项目建议补上；分类 tab 由 `category` 自动生成并带数量。卡片点开后弹窗会显示项目图片与详情。视觉在 `css/theme.css` 的 `.filter-row / .proj-grid / .project-* / .modal-*` 段。
- 新增数据文件：在 `data/index.js` 里 import 并挂到 `data` 对象上。

新增一个项目，在 `data/media.js` 的 `projects` 清单新增图片 key，再在 `data/projects.js` 的 `items` 里追加并引用它：

```js
{
  id: 'proj-new-6',
  title: '新项目',
  role: '项目角色',
  category: '品牌 / 商业',
  period: '2025.01 — 2025.03',
  color: '#8fcbbe',
  image: media.projects.p06,
  pages: media.portfolio.tributeRice,
  subtitle: '一句话钩子',
  description: '背景、方法、你的职责和结果。'
}
```

## 如何更换插图

1. 将头像放入 `assets/images/avatar.webp`，简历 PDF 放入 `assets/resume/王文卓-简历.pdf`。
2. 首页人物图使用透明 PNG，放入 `assets/images/hero-portrait-profile.png`；若修改文件名，只需同步修改 `data/media.js` 的 `heroPortraits.profile`。同一张侧面照用于左侧开场剪影及移入后的渐显效果；对应白色透明蒙版是 `assets/images/hero-portrait-profile-mask.png`，由 `heroPortraits.profileMask` 管理。这些图不会替换简历头像 `avatar`。
3. 作品封面放在 `assets/images/projects/`，路径集中登记在 `data/media.js` 的 `projects` 中，再由 `data/projects.js` 每个项目的 `image` 引用。作品集详情页位于 `assets/portfolio/pages/`，按两位页码命名为 `01.jpg`—`44.jpg`，页面组在 `data/media.js` 的 `portfolio` 中维护。
4. 要更换封面，替换封面文件并同步更新 `data/media.js`；要更换详情页，覆盖对应页码的 JPG 即可。新增系列时，先把页面图放入该目录，再在 `data/media.js` 增加系列 key，并在 `data/projects.js` 添加作品条目引用封面与页面组。图片加载失败会显示带标题的纯色占位块。

提供的 137 MB 原始 PDF 不直接放进仓库；44 页已导出为约 15 MB 的高清 JPG 系列页，适合静态网页托管。头像和简历 PDF 仍是可替换文件。

## 本地预览

在 `CV/` 目录执行：

```
python3 -m http.server 8000
```

浏览器打开 http://localhost:8000 。ES Module 需要通过 HTTP 访问，不能直接双击 `index.html` 用 `file://` 打开。原来的 `node server.js` 也可以继续用。

## 已知待办（内容层，非框架问题）

- `data/resume.js` 里工作任期写的是“至今”，与 PDF 的 `2026.08` 不一致。
