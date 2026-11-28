# 简历网站 · 模块化框架

此目录是实际部署到 GitHub Pages 的站点。原始 `styles.css` 保留作底层，全部新视觉集中在 `css/theme.css`（后加载、整层覆盖），想整体换风格只改这一层。

## 目录

```
index.html          页面外壳，只引入 js/main.js
styles.css          原有视觉样式，未改动
css/hero-chain.css  旧版珠链样式，已不再引用，保留备份
css/theme.css       纸白视觉层：配色、字体、首屏线场、卡片、时间线、动效
css/melius.css      melius 风格皮肤层：近黑底 + 橙色 + 圆角卡 + 顶部导航 + 跑马灯
css/flim.css        flim 风格皮肤层：白底 + 黄橙高亮 + 超大标题 + 等宽标签 + 影像墙；删掉这层回到 melius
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
  media.js          全站唯一媒体清单：头像、项目图、简历 PDF
  index.js          汇总导出，新增数据文件时要在这里登记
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
- 首屏线场：细线构成的动态编织场，五个节点代表“我的几个面向”，不指向项目。文案、面向、节点位置（x/y，取值 0–1）、按钮和底部路径都在 `data/hero.js`；节点 HTML 在 `js/sections/hero.js`；线场绘制与指针扰动在 `js/controllers/threadField.js`；视觉在 `css/theme.css` 的 `.thread-*` 段。增删节点只需改 `facets` 数组，不需要改控制器。
- 首屏只讲人：主按钮是“关于我”，作品只作为底部三个路径入口的最后一个出现。项目内容在 `data/projects.js`，往下滚动才看到。
- 翻页模式：整页不滚动，点导航切换面板，每个面板内部滚动。导航项在 `data/navigation.js`，`id` 必须对应一个 panel 的 id。目前 5 页：首页 / 经历 / 作品 / 关于 / 联系；教育、奖项、技能作为子块并进了「经历」页（在 `js/main.js` 用 `asSubpanel` 合并）。首页只介绍人，不含项目索引。
- 首页信息卡：`data/hero.js` 的 `annotations`（NOW / BASE / FOCUS），跟指针做视差，位置由 x/y（0–1）控制；线场交互仍在 `threadField.js`。线场颜色读 CSS 变量 `--thread-ink` / `--thread-accent`，所以换皮肤时线也会跟着变色。
- 换整体风格：保留结构不动，只切换 `index.html` 里 `css/` 这一组的引用，从后往前删：
  - 当前 flim：白底 + `#fecc33` 黄高亮 + 超大标题，隐藏跑马灯、打开首屏巨型字
  - 删掉 `css/flim.css` → melius：近黑底 + 橙 + 顶部导航 + 跑马灯
  - 再删掉 `css/melius.css` → 纸白：暖米白 + 朱红 + 左侧栏
  - 巨型字和跑马灯都由 `data/hero.js` 的 caption / eyebrow / facets 自动生成，不需要手改 HTML。
- 作品页：`data/projects.js` 的 `medium` 是卡片上的英文类型标签，新增项目建议补上；分类 tab 由 `category` 自动生成并带数量。卡片点开后弹窗会显示图片与类型。视觉在 `css/theme.css` 的 `.filter-row / .proj-grid / .project-* / .modal-*` 段。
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
  subtitle: '一句话钩子',
  description: '背景、方法、你的职责和结果。'
}
```

## 如何更换插图

1. 将头像放入 `assets/images/avatar.webp`；五张作品封面依次放入 `assets/images/projects/01-cover.webp` 至 `05-cover.webp`。简历 PDF 放入 `assets/resume/王文卓-简历.pdf`。
2. 打开 `data/media.js`，在 `avatar`、`projects.p01`—`projects.p05` 或 `resumePdf` 对应位置更新路径。项目图命名使用两位序号加 `-cover.webp`，例如 `03-cover.webp`；新增项目时先在 `projects` 清单新增语义 key，再在 `data/projects.js` 中引用该 key。
3. 保留相同文件名时，只需替换目录里的文件，不用改数据代码。图片加载失败会显示带标题的纯色占位块。

仓库中的图片和 PDF 均为可替换的占位文件，不包含真实作品图或简历内容。

## 本地预览

在 `CV/` 目录执行：

```
python3 -m http.server 8000
```

浏览器打开 http://localhost:8000 。ES Module 需要通过 HTTP 访问，不能直接双击 `index.html` 用 `file://` 打开。原来的 `node server.js` 也可以继续用。

## 已知待办（内容层，非框架问题）

- `data/resume.js` 里工作任期写的是“至今”，与 PDF 的 `2026.08` 不一致。
