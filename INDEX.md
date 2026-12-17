# SIARETE 项目索引

SIARETE / CM Crafts & Gifts 定制金属制品独立站。工作规范见 [AGENTS.md](AGENTS.md)。以当前工作区根目录为准，以下文件均用相对路径。

## 一、进度与待办

| 阶段 | 状态 |
| --- | --- |
| ① 首页设计与风格定调 | 2026-12-17 首页第三版全链路定调收尾：完成冷雾毛玻璃顶栏与双栏下拉、`#products` 橱窗、`#ideas` 渐进式毛玻璃标本托盘三步展台、`#work` 毛玻璃装裱画框与底部暗磨砂工艺条、`#about` 回归全屏沉浸车间实景配右侧极简毛玻璃浮板、`#process` 五步竖排滚动时间轴、`#testimonials` 极简毛玻璃三卡层叠、`#contact` 毛玻璃打样标本卡与极简毛玻璃询盘弹窗；确立全局固定间距 `--section-gap: 192px / 96px`、工业微倒角 `--radius-xs/sm/md: 2px / 4px / 6px` 与全站按钮统一圆角 `--radius-btn: 4px`，补齐 `@supports not (backdrop-filter)` 回退、44px 触控热区与 `:focus-visible` 焦点环。已通过 `npm run check`（0 错误）与 `npm run build`（生成 29 页）；实图与真机视觉待验收 |
| ② 五个一级内页设计统一 | 2026-12-17 完成全站冷雾毛玻璃顶栏与下拉同步，并完成 `/products/` 无边界极简沉浸重构（保留第 1 幕全出血产品剧场，彻底去掉黑白补丁、杂志感编号与图片卡片框）：下文收归纯净冷瓷白/浅锡灰光场，工艺图（`#customization`）、电镀色卡（`#finishes`）、5 种特效（`#effects`）与 7 款包装（`#packaging`）全部去框融底自然悬浮于光影与留白中，毛玻璃精准留给顶部导航、工艺切换控制条、全局询盘弹窗及底部 `#brief` 实样卡。其余 4 个一级内页待推进 |
| ③ 内容扩建与上线准备 | 进行中，29 页结构、商业文案、跨页链接、询盘前端、隐私与 404 已落地 |

2026-12-17 首页第三版。首页和 About Us 共用 [ImmersionBackdrop.astro](src/components/ImmersionBackdrop.astro)。两页均由 `SiteChrome.astro` 包住主内容，保留首页下拉菜单与窄屏浮动入口。`global.css` 中首页页脚与浮动入口的选择器已同步。About Us 保留原镜头行为。首页使用固定构图，滚动与点选切换照片、产品和聚光位置，评价及询价区降低背景强度，页尾淡入页脚。

第三版验证（以下结果早于 Hero 自然滚动调整）。 `npm run check` 54 个文件，0 错误、0 警告、0 提示。 `npm run build` 生成 29 页。Edge 用源码、模拟结构和占位图在 320–1920px 共 23 档宽度检查普通与减少动态模式的首屏交接、七章、反向滚动和菜单。首轮发现首页外层样式覆盖导航，调整结构后复测通过。另在 11 档宽度对照两页导航样式，复查工坊照片切换、定制阶段、案例、工序图片回退与页脚衔接。未直接查看原始素材或真机画面。

### 历史记录

2026-12-17 首页第二版。首页 `.home-tour` 包含全宽吸顶 `.tour-canvas` 与七个 `data-scene` 章节。Hero 保持原位，开始滚动即淡出，首屏标题和控制点无横移。双层 `.exposure` 交替展示当前照片或线稿，`renderTour()` 综合滚动位置、选项状态和资源加载刷新画面。窄屏使用上方主体与下方文案布局，减少动态时使用静态图文。沿用现有素材和全局 Token，无新增依赖。

第二版验收。 `npm run check` 53 个文件，0 错误、0 警告、0 提示。 `npm run build` 生成 29 页。Edge 使用源码样式、脚本、模拟页面结构与占位图，在 320、375、390、600、760、768、1024、1121、1280、1440、1920px 检查首屏宽度、标题位置、各章节背景、定制阶段滚动与点选、案例切换、流程、评价、询价与页脚边界及减少动态模式。未直接查看完整构建页或媒体内容。

2026-12-17 Products 第二版。首屏、八品类、工艺、电镀、效果、包装、车间及 FAQ/询价共 15 个场景。右侧七章导航跟随当前场景。手机保留雾白环境光，品类与工艺图片随文排列。禁用脚本或开启减少动态时保留静态图文。

`npm run check` 检查 53 个文件，0 错误、0 警告、0 提示。`npm run build` 生成 29 页。Edge 用源码样式、交互脚本及横竖占位图搭建布局样例，覆盖 320、375、390、600、760、768、1024、1121、1280、1440、1920px，正反切换、章节高亮、选项键盘操作、错误提示与减少动态检查通过。未直接验收完整实图页面或真机。

2026-12-17 首页导航调整。首页单独引入 [home-navigation.css](src/styles/home-navigation.css)，与其余页面共用 `SiteChrome.astro` 的导航结构和菜单操作。`npm run check` 检查 53 个文件，0 错误、0 警告、0 提示，`npm run build` 生成 29 页。Edge 以源码样式和脚本搭配模拟结构，覆盖 320–1920px 共 19 档宽度，检查正反滚动、导航高度、活动标记、菜单和减少动态偏好。另在 375、768、1440px 复核 `light`、`auto`、`dark-canvas` 三种模式。完整媒体与真机效果待确认。

2026-12-17 首页实色底与照片分层。移除固定的顶部渐变，导航在视频完全淡出后以不透明底色遮住滚动内容。照片从导航下沿开始融入各模块的底色。Edge 使用源码和模拟结构，在 320–1920px 共 19 档宽度下检查普通与减少动态模式的导航实底、正反滚动、章节、页脚及菜单。另在 6 档宽度模拟吸顶、照片边缘及正文经过 Logo 的层级。未读取原始媒体，构图与真机待确认。`npm run check` 检查 53 个文件，0 错误、0 警告、0 提示，`npm run build` 生成 29 页。

2026-12-17 Products 改为随文展示完整产品图。工艺、特效通过键盘或点击切换样图，车间改为独立图文。Edge 使用源码样式、交互脚本及占位图搭建布局样例，覆盖 320、375、390、600、760、768、1024、1121、1280、1440、1920px，修正窄屏柔光溢出和页尾章节高亮后通过。测试包含减少动态偏好、方向键与 Home/End、图片失败提示。尚未验收整页实图及真实设备。

2026-12-15 Products 与 About Us 由黑调暗房改为雾白展厅：两页根节点把深色语义层重映射为浅色（`--color-foundry→plate`、`--color-dark-*→ink/hairline`、`--color-accent-light→accent`），聚光遮罩从黑色径向渐变改为灰白半透明（`--color-haze-veil` / `-soft`，定义于 `global.css :root`，取 `--color-band` 92%/58% 与页脚同色），底片加轻微提亮；顶栏 `chromeMode` 由 `dark-canvas` 改 `light`；两页末尾加渐隐过渡带融入浅锡灰页脚，并修正反转色按钮与输入框底色。同日二次微调：Products 各舱室去掉底色与外框、按 about 的 wrap gutters 内缩（移动端 padding 归零），右侧章节轨整体套用 `.ab-rail` 几何（靠右、编号同一垂直线、真正垂直居中）。`npm run check` 0 错误 0 警告，`npm run build` 生成 29 页。雾白基调、底片构图与真机滚动观感待验收。

恢复到首次调整 Hero 过渡之前的 7 份源码与文档可用 [首页还原脚本](backup/home-transition-20261215/restore.bat)。

首页和 Products 已按“专业定制”方向重构。双页改版前的 8 个相关文件可用 [restore.bat](backup/home-products-20261215/restore.bat) 恢复。

2026-12-15 首页调整后通过 Astro 检查和 29 页构建。Edge 构建版模拟 320–1920px 共 24 档宽度，横竖测试图无横向溢出，抽屉展开前后等高。复核导航三态、目录跳转、手机菜单、键盘切图、主题、评价及询价入口。原始素材、视频、真机待验收。

2026-12-15 Products 展厅版与首页共用 `Workshop.astro`。`npm run check` 通过，`npm run build` 生成 29 页。用 Node 模拟 DOM 和询盘响应验证切换、展开、放大、图片失败提示、提交防重、失败重试与确认后重置。此前 Edge 15 档宽度验证仅适用于旧版侧栏目录。

2026-12-15 Products 重做为一镜到底暗房展厅（复用 about 的滚动叙事内核）：去掉白卡片 Hero 与放大查看，改为一张 sticky 全视口底片层，滚动驱动镜头推拉（`--pan/--cam-scale`）、聚光斑横移（`--spot-x/y`，照亮主体、压暗文字侧）、两帧叠化（`--alt-opacity`）；8 张本地品类图经 `getImage` 转 WebP，进入品类 stage 时切换底片主帧。共 15 个 stage（开场 + 8 品类 + 工艺/电镀/效果/包装/FAQ/询价），每 stage 一条固定 HUD 读数、玻璃舱室文案交替左右、右侧章节轨随滚动高亮；`prefers-reduced-motion` 降级。`npm run check` 0 错误 0 警告，`npm run build` 生成 29 页；产物校验 15 stage / 15 HUD / 6 侧轨 / 唯一 h1。底片构图、临时网络图、多档宽度与真机滚动手感待验收。

2026-12-15 Products 精髓修复（对照 about 机制级评审后实施，改版前文件在 [backup/products-20261215-essence/](backup/products-20261215-essence/index.astro.bak)）：聚光斑改到玻璃舱室反侧（品类舱 side 条件翻转，spot 参数不动、仍符合拍摄规范奇左偶右）；底片切换改为真两帧叠化（新帧写入副层淡入后提升主帧，替代直接改写主帧造成的硬跳切）；工艺/电镀/效果/包装四舱由 840px 居中收窄为 ≤640px 并交替左右，恢复底片透视窗；电镀整张对照图升级为该 stage 的 contain 底片（定位于亮斑侧，远端图加载失败自动回退产品底片并显示索取提示）；效果区由五图墙改为列表 + 单图检视（tablist 支持方向键）；包装改为 12 列栅格上排三种礼盒、下排四种其他包装（手机双列末项横排）；HUD 准星 34px/mono 字体/章节编号（01–06）与 about 对齐，删除自相矛盾的 `/15` 分母；3 处裸字号归位 `--type-*`，h1 第二行改描边字（带 `@supports` 回退）；品类舱、工艺选择器、效果 tab 悬停联动镜头推近（`data-focus-*`）。

更早的整站改版前 50 份源文件及设计文档已校验，可双击 [restore.bat](backup/before-quiet-precision-20261214/restore.bat) 还原。脚本先保存当前版本，保留新文件和媒体。独立副本实测 50 份文件还原一致，覆盖前版本可查。

### About Us 单页还原

改版前的原文件保存在 [about.astro.bak](backup/about-20261214-before-inner-refresh/about.astro.bak)。双击同目录的 [restore-about.bat](backup/about-20261214-before-inner-refresh/restore-about.bat)，用 Node.js 校验备份并还原 `src/pages/about.astro`。若当前文件不同，脚本先在备份目录保留一份还原前副本。已在独立副本验证还原结果和还原前存档的 SHA-256。

### 上线前必做

- [ ] **实拍图片**。首页 Hero 使用本地素材。其余产品、工厂、案例等仍有临时网络预览图，按 `src/data/media.ts` 映射替换并复核实际构图、裁切、图文对应及 alt。
- [ ] **真实询盘投递**。为 Products 设置公开的 `PUBLIC_QUOTE_ENDPOINT` 接收地址，并联调真实收件。随后接通 `QuoteDialogForm.astro`、`contact.astro` 和 `ProductDetailLayout.astro` 的接收端。首页、全局弹窗和联系页生成本地邮件草稿，用户须在邮件应用中自行添加附件并发送。其他入口的前端成功提示不代表询盘已送达。上线前须联调错误、重试、附件与真实收件，密钥只存服务端。
- [ ] **PDF 下载**。把 6 份文件放入 `public/pdfs/` 并核对 `resources.astro` 中的路径，将核验过的编号加入 `publishedPdfs`。未发布文档通过 `mailto:` 打开预填主题的索取邮件。

### 后续检查与增强

- [ ] 快速样式优化结束后统一验证 Hero 与橱窗交界处有无灰带、视频和轮播图裁切、导航换色、视频离屏暂停与返回播放，以及手风琴初始等宽、悬停加宽、键盘操作、第五张入口、手机横滑与两次点按、减少动态模式及照片裁切。
- [x] 首页复用 About Us 工坊背景、雾白聚光及浅色导航，模拟检查正反滚动、七章交互与手机菜单。
- [ ] 用实际拍摄素材复核聚光位置、手机裁切和各章节文字对比度，并对照 About Us 复核原镜头效果。
- [ ] 首页复核视频播放与返回、亮暗镜头下的导航对比度、手机端操作、真实构图与询价入口。准备三组同一设计的线稿、工艺近景、成品和衍生品照片，确认评价配图授权。

- [ ] Products 实图与真机复核。重点检查非白底照片边缘、工艺样图加载、包装与车间衔接、手机车间文案对比度和询价区可读性。补同款软硬珐琅样品、夜光双图及活动结构视频。
- [ ] 设计各品类详情页时，按品类补充灵感案例。总览已移除样品筛选和参考样品询价项，首页案例保留。
- [ ] 正式域名确定后复核 `site`、`base`、Canonical、默认 `og:image`、`robots.txt` 及站点地图。
- [ ] iOS Safari、Android Chrome 真机检查与线上 Lighthouse / Core Web Vitals 测量。
- [ ] 视觉冻结后核查并清理未使用的历史 `*nan` 调色板变量。

## 二、开发与部署

- Astro 7 静态站，TypeScript。配置见 `package.json`、`astro.config.mjs`、`tsconfig.json`。本地使用 `npm run dev`、`npm run check`、`npm run build`、`npm run preview`。
- 当前站点 `https://injokern.github.io/siarete/`。下表省略 `/siarete` 前缀。站内链接用 `src/data/site.ts` 的 `withBase()`，本地资源使用相对导入或 `import.meta.env.BASE_URL`。
- 长期分支 `main`，远端 [InjokerN/siarete](https://github.com/InjokerN/siarete)。推送会触发 `.github/workflows/deploy.yml` 自动部署 GitHub Pages，需单独明确授权。`pull.bat` / `push.bat` 保持 GBK。

## 三、页面索引

源码位于 `src/pages/`，下表共 29 页。

| 页面 | 路由 | 源码及主要内容 |
| --- | --- | --- |
| 首页 | `/` | `index.astro`，见下节 |
| 产品 | `/products/` | `products/index.astro`，贯穿式雾白背景，八品类、工艺、电镀、特效、包装、车间全景、采购 FAQ 和询价 |
| 工厂 | `/about/` | `about.astro` 与首页共用 `ImmersionBackdrop.astro`，保留章节镜头、工位键盘操作和页脚渐隐 |
| 资源 | `/resources/` | `resources.astro`，分层铸币手册、1+6 制造指南与 6 份 PDF，支持跨分类勾选后合并索取 |
| 新闻 | `/news/` | `news/index.astro`，按日期倒序显示工厂动态，保留分类筛选 |
| 联系 | `/contact/` | `contact.astro`，优先写项目描述，选填规格可展开，支持需求预填、表单校验、邮件草稿预览与复制、附件提醒、工厂直联和 FAQ |
| 产品详情 ×8 | `/products/{slug}/` | `products/*.astro`，medals、challenge-coins、enamel-pins、keychains、fridge-magnets、bottle-openers、button-badges、cufflinks |
| 案例 ×3 | `/projects/{slug}/` | `projects/*.astro`，medal、challenge-coin、keychain。书签案例沿用 keychain 路径 |
| 新闻详情 ×3 | `/news/{slug}/` | `news/*.astro`，dota2-ti-2026、summer-2026、china-canton-fair-2025 |
| 指南总览 | `/resources/metal-craft-guide/` | `resources/metal-craft-guide.astro`，8 步生产链及 6 篇专题入口 |
| 指南专题 ×6 | `/resources/metal-craft-guide/{slug}/` | `resources/metal-craft-guide/*.astro`，soft-vs-hard-enamel、metal-forming-mold-fees、color-matching-artwork、plating-durability、attachments-packaging、quality-control-tolerances |
| 隐私与错误页 | `/privacy/`、`/404.html` | `privacy.astro`、`404.astro`，错误页设置 noindex |

## 四、首页与组件

首页按阅读顺序维护，单页专用内容直接放在 [index.astro](src/pages/index.astro)。

| 区域 | 实现与维护位置 |
| --- | --- |
| 导航、Hero | `global.css` + `SiteChrome.astro` 已实现全站统一的冷雾毛玻璃顶栏（`--color-band` 78% + `blur(18px) saturate(1.15)` + `1px` 细线 + `4px` 细边精工 `.header-cta` + 隐藏 `.brand::before` + 移动端毛玻璃抽屉 + `@supports not` 回退），并向全站所有页面开放精简毛玻璃下拉面板（Products 为纯 4×2 极简卡片：仅 `60×44` 缩略图 + 产品名；Resources 为左 6 篇制造指南 + 右 3 份 PDF）。首页专属 `home-navigation.css` 保留顶部 100% 透明白字 → 滚动平滑溶解进冷雾毛玻璃的过渡与全屏 Hero 交叉渐隐 |
| 首页与 About Us 背景 | `ImmersionBackdrop.astro` 共用两层照片和径向雾白聚光。首页传入 `still` 关闭镜头位移和缩放。`index.astro` 的 `.tour-canvas` 根据 `data-view` 确定聚光中心，`--home-spot-x`、`--home-spot-y` 控制焦点，`--backdrop-strength` 调整工坊底图强度。全景在聚光下方，产品与线稿在上方，手机聚光位于上方中央 |
| `#products` | `ProductGrid.astro` 精修：外层增加 `6px` 毛玻璃展柜托盘 `.accordion-stage`（`blur(22px)` + 顶边高光与深投影），5 张卡片统一 `4px` 工业微倒角与内金属高光描边（`::before`）；静息态 `.rest-label` 升级为底部暗色磨砂铭牌（含标题与 `↗` 图标），展开某卡时其余卡片柔和压暗聚焦、展开态 `.detail` 升级为统一 `4px` 磨砂钮，第 5 卡 `.catalog-index` 改为微倒角徽标；保留 3 项制造基准底栏，100% 保留手风琴 `<script>`、伸缩公式、`.caption` 防重排宽度公式、移动端横滑与两次点按 |
| `#ideas` | `index.astro → themes` 三组行业切换（`Sports & events` / `Organizations & recognition` / `Brands & merchandise`），纯图单行三步展台（`0.82fr : 0.95fr : 1.28fr` 递增权重）：3 张卡片采用从轻薄到厚实的渐进式毛玻璃标本托盘（`--radius-md: 6px`、`blur(20px) saturate(1.45)` + 阶梯投影与内高光），保留无边界柔和追光（`--beam-x`）烘托；成品图 `object-fit: cover` 严丝合缝铺满画框，整框可点跳详情页，配两段弧形 SVG 描绘箭头，首次滚入与切组自动按序播放（`prefers-reduced-motion` 下静态显示）；底部附主题简述与 `Send your artwork` 询盘弹窗入口 |
| `#work` | `index.astro → cases` 「单屏稳固・毛玻璃装裱画框 + 技术档案」展陈：顶部 `.case-tabs` 分段切换 3 个项目（`Medals · 3,000 pcs` / `Coins · 500 pcs` / `Bookmarks · 5,000 pcs`）；左列 `.case-frame` 升级为毛玻璃外装裱框（`--radius-md: 6px`、`blur(22px)`）包裹 `.case-viewport` 主图/细节图，底部嵌通栏暗色磨砂工艺条 `.case-bar`（左侧 `.case-thumbs` 缩略图切换、右侧实时视角读数 `Full piece 01 / 02` ↔ `Craft detail 02 / 02`，细节图失败自动隐藏）；右列 `.case-dossier` 展示真实 `tag`、`title`、`detail` 文案、3 条 `specs` 规格与 `View case study` / `Request similar` 按钮 |
| `#about`、`#process` | `Workshop.astro` 的 `#about` 恢复全屏沉浸式车间实景（`min-height: 100svh`，`.tour-canvas[data-view=workshop]` 聚光打亮左侧工坊实景 `--home-spot-x: 26%`、`--backdrop-strength: .82`），右侧 `.floor` 升级为极简微圆角（`6px`）毛玻璃浮板承载标题、简介、2×2 指标与统一微倒角 `Meet the factory` 按钮（消除与 `#work` 连续左图右文的重复）；`#process` 为左吸顶导语 + 右 5 步竖排滚动时间轴（含 `processOutcomes` 与滚动填色轴线，减少动态时实心节点不叠光晕） |
| `#testimonials` | `TestimonialConsole.astro` 极简整块高通透毛玻璃层叠评价卡（`min-height: 208px`、`border-radius: var(--radius-md)` = `6px`、`blur(32px) saturate(1.65)` + 浅灰三阶半透明与深层次边缘阴影 + `--type-lead` 引言字号，零分割线/零按钮框/零角标点，提高工坊背景透光度至 `.58`）。改用容器 `grid gap` 取代吸顶项 `margin-bottom`，并补充矮屏（`max-height: 700px`）紧凑叠放适配 |
| `#contact`、页脚 | `ContactSection.astro` 解除 `.tour-canvas` 背景投影与 `100svh` 拉伸，图文并排同进同退；右侧升级为毛玻璃打样标本画框（`.proof-card`：`16:10` `cover` 实图 + 左上悬浮 `From sketch to metal sample` 标签 + 底部 `Artwork proof / ~7 working days / No MOQ` 三项交付承诺），与左侧“发图询盘”文案强关联，页脚保持不变 |

### 产品总览

| 区域 | 实现与维护位置 |
| --- | --- |
| 第 1 幕 `#products` | `products/index.astro` 启用 `SiteChrome chromeMode="auto"`，全出血 `100vw×100svh` 暗场产品光影剧场（`.hero.pd-theater`，桌面 `400svh` sticky 轨道 + 8 个 `#slug` 锚点）：8 张 `productImages` 满幅交叉淡化 + 轻微缩放呼吸，左下非对称暗角融字，右侧无框垂直 8 品类索引轨，底部 `2px` 进度丝线；滚出后自然过渡到浅冷锡灰光场与全站冷雾毛玻璃顶栏 |
| 连续光场 `.pd-below` | 纯净柔和的冷瓷白/浅锡灰光场（`var(--color-paper)` + 径向 `var(--color-plate)` 柔光，顶部承接 Hero 柔光渐亮、底部平滑溶入 `--color-band` 页脚），零杂志编号与零图片硬框 |
| `#customization` | 标题 `Craft & surface` + 毛玻璃悬浮 5 项切换控制条（`.pd-tabs`）；主图彻底去框融底（`multiply` + 4% 轻羽化直融纯亮光场），下方仅留一句精炼短句与 `Craft guide ↗` |
| `#finishes` | 标题 `Plating finishes` + `Plating guide ↗`；电镀色卡去框无裁切直接融底呈现（不加羽化保标注字迹清晰，含 `.pd-chart-fallback`），下方仅一行 4 列无编号电镀名称 |
| `#effects`、`#packaging` | 图片全面去框融底、仅留名称：`#effects` 为 5 列横向无框悬浮标本（移动端横向滑轨）；`#packaging` 为 12 列上 3 礼盒 + 下 4 日常无框悬浮标本（零卡片、零边框、零阴影） |
| `#how-to-order`、`#brief` | `#how-to-order` 为极简无编号 2×3 细线 FAQ；`#brief` 复刻首页 `ContactSection.astro` 轻盈毛玻璃收尾（左标题 + 简述 + `Get a free quote ↗` 唤起全局毛玻璃弹窗 / `Email us` / `WhatsApp` + 可选 `PUBLIC_QUOTE_ENDPOINT` 表单，右 `6px` 毛玻璃实样卡配 `Free revision / ~7 working days / No MOQ`） |

Products 页内提交通过公开环境变量 `PUBLIC_QUOTE_ENDPOINT` 读取接收地址。接收端接受包含 `email`、`message` 和蜜罐字段 `website` 的 JSON POST，持久化确认后返回 2xx 与 `{"ok":true}`。跨域时需要为站点开放 JSON POST 的 CORS。校验、限流、收信凭据和转发留在接收端。未配置地址时，页面提供邮件与 WhatsApp 联系方式。

其余布局与组件均位于 `src/`。

- `components/InnerPage.astro` 负责产品、资源、新闻、联系页的导航、标题、间距、图像适配与按钮。`components/CollectionFilter.astro` 负责新闻与文档分类及 `?category=` 地址状态。

- `layouts/BaseLayout.astro` 负责 HTML 外壳、Canonical、OpenGraph、noindex、字体预加载和悬浮滚动条。
- `components/QuoteDialogForm.astro` 负责全站统一极简毛玻璃询盘弹窗（配合 `global.css` `.quote-dialog` `var(--radius-md)` `6px` 圆角 + `blur(32px) saturate(1.6)` 与虚化背板，控件统一 `var(--radius-btn)` `4px`，去掉顶部导语、全部输入框 `placeholder` 与自动预填说明，保留校验与邮件草稿）。
- `components/ProductDetailLayout.astro` 负责产品档案、目录、案例回链及询盘。`components/GuideDetailLayout.astro` 负责专题目录与上下篇导航。
- `components/HeroScale.astro` 为备用装饰刻度组件，当前新闻与资源页未引用。

## 五、数据、素材与样式

| 路径 | 用途 |
| --- | --- |
| `src/data/site.ts` | 联系方式、子路径、首屏轮播、工厂数据、流程、案例、评价、询价选项 |
| `src/data/media.ts` | `MEDIA`、`PREVIEW_IMG`、`homeImg()`、`VIDEO` 与素材清单 |
| `src/data/products.ts`、`crafts.ts` | 8 个产品类别、照片映射及工艺、特效、包装、电镀选项 |
| `src/data/manufacturing-process.ts` | 产品详情页共用 6 步生产与质检流程 |
| `src/data/news-list.ts`、`resources.ts` | 新闻与相关推荐、制造指南索引及上下篇 |
| `src/assets/Home/`、`public/videos/` | 3 张 Hero 本地图、metal-craft-hero.mp4 / .webm |
| `src/assets/Products/` | 八张本地品类图，`products/index.astro → productImages` 按 `productCatalog` 顺序通过 `getImage` 转 WebP。首页通过 `Image` 复用前四个品类 |
| `src/assets/fonts/` | 自托管 Space Grotesk、Inter、DM Mono，共 4 个 woff2 文件 |

[global.css](src/styles/global.css) 的 `:root` 是样式变量定义入口。页面和组件只引用语义层，字号走 `--fs-* → --type-*`，颜色走 `--palette-* → --color-*`，全站一级页面相邻板块间距统一走全局固定值 `--section-gap`（桌面 `192px` / 移动端 `96px`）与半间距 `--section-gap-half`（`96px / 48px`，同步映射至 `--section-space` 与 `--breath`）。浅色一级页面采用 `--color-paper`、`--color-stone`、`--color-pine`、`--color-patina` 和 `--color-brass`，标题 `--type-object` / `--type-name` / `--type-reading`。Products 使用 `.pd-immersion` 下的 `--space`（已收敛至 `--section-gap-half`）与 `--gap` 控制段距和栏距，颜色和字号沿用全局语义变量。

## 六、拍摄与换图建议

| 位置 | 建议比例与主体 | 映射 |
| --- | --- | --- |
| 首页 Hero | 保留首屏视频与现有两幅轮播图。后续分别补组合成品和真实使用场景 | `src/assets/Home`、`public/videos` |
| 首页与 About Us 工坊背景 | 两张工坊照片沿用现有素材路径，首页固定构图，About Us 预留镜头移动空间 | `MEDIA.about.artisanBench`、`MEDIA.heroes.about` |
| 首页橱窗 | 四张产品照片铺满手风琴卡片，主体置于画面中心，兼顾竖幅与展开构图。第五张为产品总览链接 | `ProductGrid.astro → samples`、`productCatalog` |
| 产品总览品类 | 首屏复用珐琅徽章，八品类按原始比例放在文字对侧，图幅最大 44vw、646px 及 72dvh，边缘轻柔渐隐。拍摄请留出边缘与配件空间。≤760px 上图下文 | `src/assets/Products/*.jpg`、`products/index.astro → productImages` |
| 首页定制示范 | 山峰、罗盘、花卉三幅内联 SVG 线稿，工艺图取自 `MEDIA`，成品及系列使用本地品类参考图。换图时按主题核对图案、色彩和品类 | `index.astro → themes[].detail / types`、`samples`、`.proof` |
| 首页案例 | 主图与细节图暂用参考，均需适配全视口中心裁切。桌面奖牌和书签主体宜偏左，纪念币偏右。手机上半部保留主体 | `projects[].image`、`cases[].detail` |
| 首页与产品总览车间 | 两页均按中心裁切全景，桌面主体宜偏左，手机保留上半部分。首页另有四项产能数据和流程 | `Workshop.astro`、`products/index.astro → .pd-floor`、`site.ts → workshopImage / factoryStats` |
| 流程、评价与询价 | 四步流程待补全屏实拍。评价用本地品类参考图，替换为订单图前确认授权。询价使用珐琅徽章 | `Workshop.astro → stages`、`TestimonialConsole.astro`、`ContactSection.astro` |
| 电镀、工艺、附加效果与包装 | 电镀用一张带名称、读得清的对照图，其余每项对应一张实物图，包装按 4:3 构图。暂引本站公开目录的图片地址，发布前转为项目内素材 | `products/index.astro → liveAssets / techniques / addons / packaging / chart` |
| 新闻 | 现场照片按原比例展示 | `data/news-list.ts` |

实物图使用矩形图幅，禁用圆形蒙版。上线前核对所有临时图片和 alt。
