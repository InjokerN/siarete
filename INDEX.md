# SIARETE 项目索引

SIARETE / CM Crafts & Gifts 定制金属制品独立站。工作规范见 [AGENTS.md](AGENTS.md)。以当前工作区根目录为准，以下文件均用相对路径。

## 一、进度与待办

| 阶段 | 状态 |
| --- | --- |
| ① 首页设计与风格定调 | 首页沿用白底和 Hero 收边，已调整五卡橱窗、三图演示、案例、车间、流程、评价和询价。待正式素材复核 |
| ② 五个一级内页设计统一 | 2026-12-17 Products 第二版恢复 About Us 式连续雾白背景，滚动叠化，不推拉或悬停放大。车间新增独立导航，工艺、效果与背景同步。待实际素材和真机验收 |
| ③ 内容扩建与上线准备 | 进行中，29 页结构、商业文案、跨页链接、询盘前端、隐私与 404 已落地 |

2026-12-17 Products 第二版。首屏、八品类、工艺、电镀、效果、包装、车间及 FAQ/询价共 15 个场景。右侧七章导航跟随当前场景。手机保留雾白环境光，品类与工艺图片随文排列。禁用脚本或开启减少动态时保留静态图文。

`npm run check` 检查 53 个文件，0 错误、0 警告、0 提示。`npm run build` 生成 29 页。Edge 用源码样式、交互脚本及横竖占位图搭建布局样例，覆盖 320、375、390、600、760、768、1024、1121、1280、1440、1920px，正反切换、章节高亮、选项键盘操作、错误提示与减少动态检查通过。未直接验收完整实图页面或真机。

### 历史记录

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
| 工厂 | `/about/` | `about.astro`，雾白半透明聚光的滚动叙事底片 + 工位键盘操作，页脚渐隐过渡 |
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
| 导航、Hero | `SiteChrome.astro` 仅在首页和产品总览启用 Products 图片菜单、Resources 快捷链接及中性配色。仅首页使用透明 → 深色磨砂 → 半透明浅灰的导航。Hero 高 100dvh，滚动 32px 后两侧向内收，滚至半屏时对齐橱窗，标题与轮播点同步内移。减少动态时保留全宽静态首屏。滚动后顶栏高 68px |
| `#products` | `ProductGrid.astro` 四个带边框的品类抽屉与深色目录卡，桌面约 85% + 15%，手机双列，目录另占一行。悬停或键盘聚焦切换视角，`.shelf-title` 仍是 Hero 的对齐基准 |
| `#ideas` | `index.astro` 的 `themes[].photos`。稿纸效果、取景角标和成品照，桌面按宽度 16%、24%、40% 排列，另留两段 10% 给弧线。窄屏成品另占下一行。三个主题仍使用临时参考照 |
| `#work` | 三个项目同时展示，项目链接取自 `site.ts → projects`。`cases` 将奖牌、纪念币与书签照片编为一组，类别标记与文字置于图上，悬停或键盘聚焦切换细节 |
| `#about`、`#process` | `components/Workshop.astro` 首页版的车间全景与四项产能数据共享外框。四步图统一细边框，菱形节点连接图下编号，结合 `stages` 与 `site.ts → steps` 展示报价、校稿、实样、批量交付 |
| `#testimonials` | `TestimonialConsole.astro` 图文共用单框、独立引号、前后翻页按钮。原文手动切换，图下缘注明品类参考 |
| `#contact`、页脚 | `ContactSection.astro` 徽章与纪念币双图叠放，轻阴影，询价、邮件与 WhatsApp 三个等高按钮，窄屏主按钮独占首行。原页脚保留 |

### 产品总览

| 区域 | 实现与维护位置 |
| --- | --- |
| 页头、`#products` | `products/index.astro` 内 `.pd-canvas` 吸顶，两个 `.pd-frame` 通过透明度叠化。`syncScene()` 依据视口 53% 处的 `data-scene` 选取场景，`expose()` 同步选图和导航。珐琅徽章开场，八品类左右交替，保留 slug 锚点和详情链接。`.pd-rail` 七章导航在宽度 ≤1120px 或高度 ≤540px 时隐藏 |
| `#customization`、`#effects` | `studies` 将 `crafts.ts` 的五种工艺和五种效果分别配对 `techniques`、`addons`。桌面左侧选项与说明，右侧背景展示当前样品。支持方向键、Home、End，禁用脚本时按顺序展示所有样品。保留软硬珐琅展开对照 |
| `#finishes` | 左侧原比例展示整张电镀对照图，右侧四组电镀名称和指南，加载失败显示索样入口 |
| `#packaging`、`#about` | 包装区背景转为柔光，`packagingSamples` 上三下四，手机双列、末项横排。车间 `data-scene="floor"` 铺满视口，文案位于右侧雾白区，手机位于底部，链接到 `/about/`。首页 `Workshop.astro` 未改 |
| `#how-to-order`、`#brief` | 六项采购问答与询价并排，手机改为上下排列。保留全局询价弹窗。页内提供邮件与 WhatsApp，仅在配置接收地址且脚本就绪时显示询价表单 |

Products 页内提交通过公开环境变量 `PUBLIC_QUOTE_ENDPOINT` 读取接收地址。接收端接受包含 `email`、`message` 和蜜罐字段 `website` 的 JSON POST，持久化确认后返回 2xx 与 `{"ok":true}`。跨域时需要为站点开放 JSON POST 的 CORS。校验、限流、收信凭据和转发留在接收端。未配置地址时，页面提供邮件与 WhatsApp 联系方式。

其余布局与组件均位于 `src/`。

- `components/InnerPage.astro` 负责产品、资源、新闻、联系页的导航、标题、间距、图像适配与按钮。`components/CollectionFilter.astro` 负责新闻与文档分类及 `?category=` 地址状态。

- `layouts/BaseLayout.astro` 负责 HTML 外壳、Canonical、OpenGraph、noindex、字体预加载和悬浮滚动条。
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
| `src/assets/Products/` | 八张本地品类图，`products/index.astro → productImages` 按 `productCatalog` 顺序通过 `getImage` 转 WebP |
| `src/assets/fonts/` | 自托管 Space Grotesk、Inter、DM Mono，共 4 个 woff2 文件 |

[global.css](src/styles/global.css) 的 `:root` 是样式变量定义入口。页面和组件只引用语义层，字号走 `--fs-* → --type-*`，颜色走 `--palette-* → --color-*`。浅色一级页面采用 `--color-paper`、`--color-stone`、`--color-pine`、`--color-patina` 和 `--color-brass`，标题 `--type-object` / `--type-name` / `--type-reading`，段距 `--breath`。Products 使用 `.pd-immersion` 下的 `--space` 与 `--gap` 控制段距和栏距，颜色和字号沿用全局语义变量。

## 六、拍摄与换图建议

| 位置 | 建议比例与主体 | 映射 |
| --- | --- | --- |
| 首页 Hero | 保留首屏视频与现有两幅轮播图。后续分别补组合成品和真实使用场景 | `src/assets/Home`、`public/videos` |
| 首页橱窗 | 首页约 9:10，手机方图。主图居中并预留左右裁切空间，附图约 1:1。第 5 张目录卡使用 `MEDIA.crafts.platingMacro` 暗纹 | `productCatalog.image / secondaryImages` |
| 产品总览品类 | 首屏复用珐琅徽章，八品类按原始比例放在文字对侧，图幅最大 44vw、646px 及 72dvh，边缘轻柔渐隐。拍摄请留出边缘与配件空间。≤760px 上图下文 | `src/assets/Products/*.jpg`、`products/index.astro → productImages` |
| 首页定制示范 | 每组准备同一产品的方形设计稿、5:4 工艺近景、约 4:3 成品照。首张暂用参考照片，换齐真实稿件后更新 `photoStages` 首项、参考图说明和 alt | `index.astro → themes[].photos` 的 `[src,alt]` |
| 首页案例 | 奖牌近方图，主体居中偏上，左下留字。纪念币、书签用约 2:1 横图，主体偏右，窄屏保留中上部主体。主图和辅助图均为临时预览 | `projects[].image`，`cases[].detail` 对应 `MEDIA.projects` 的 `medalVariantA`、`coinBack`、`bookmarkSetB` |
| 首页与产品总览车间 | 首页保留横幅与产能数据。产品页车间全景按中心裁切，桌面主体宜偏左，手机保留上半部分。静态布局使用 3:2 图幅 | `Workshop.astro`、`products/index.astro → .pd-floor`、`site.ts → workshopImage / factoryStats` |
| 流程、评价与询价 | 流程补同一产品的四张 3:2 阶段照片。评价暂用 4:3 品类参考，替换为订单图需确认对应关系和授权。询价暂用 `MEDIA.products.enamelPins` 横图和 `MEDIA.projects.coinFront` 方图，横图左下角留给小图叠放 | `stages`、`TestimonialConsole.astro`、`ContactSection.astro` |
| 电镀、工艺、附加效果与包装 | 电镀用一张带名称、读得清的对照图，其余每项对应一张实物图，包装按 4:3 构图。暂引本站公开目录的图片地址，发布前转为项目内素材 | `products/index.astro → liveAssets / techniques / addons / packaging / chart` |
| 新闻 | 现场照片按原比例展示 | `data/news-list.ts` |

实物图使用矩形图幅，禁用圆形蒙版。上线前核对所有临时图片和 alt。
