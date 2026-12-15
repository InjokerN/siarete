# SIARETE 项目索引

SIARETE / CM Crafts & Gifts 定制金属制品独立站。工作规范见 [AGENTS.md](AGENTS.md)，视觉基准见 [DESIGN.md](DESIGN.md)。以当前工作区根目录为准，以下文件均用相对路径。

## 一、进度与待办

| 阶段 | 状态 |
| --- | --- |
| ① 首页设计与风格定调 | 首页沿用白底和 Hero 收边，已调整五卡橱窗、三图演示、案例、车间、流程、评价和询价。待正式素材复核 |
| ② 五个一级内页设计统一 | Products 已改为八品类橱窗、工艺比较、电镀、效果、七款包装直览、车间与询价，工厂页保留独立暗房风格 |
| ③ 内容扩建与上线准备 | 进行中，29 页结构、商业文案、跨页链接、询盘前端、隐私与 404 已落地 |

恢复到首次调整 Hero 过渡之前的 7 份源码与文档可用 [首页还原脚本](backup/home-transition-20261215/restore.bat)。

首页和 Products 已按“专业定制”方向重构。双页改版前的 8 个相关文件可用 [restore.bat](backup/home-products-20261215/restore.bat) 恢复。

2026-12-15 首页调整后通过 Astro 检查和 29 页构建。Edge 构建版模拟 320–1920px 共 24 档宽度，横竖测试图无横向溢出，抽屉展开前后等高。复核导航三态、目录跳转、手机菜单、键盘切图、主题、评价及询价入口。原始素材、视频、真机待验收。

2026-12-15 Products 展厅版与首页共用 `Workshop.astro`。`npm run check` 通过，`npm run build` 生成 29 页。用 Node 模拟 DOM 和询盘响应验证切换、展开、放大、图片失败提示、提交防重、失败重试与确认后重置。此前 Edge 15 档宽度验证仅适用于旧版侧栏目录。

更早的整站改版前 50 份源文件及设计文档已校验，可双击 [restore.bat](backup/before-quiet-precision-20261214/restore.bat) 还原。脚本先保存当前版本，保留新文件和媒体。独立副本实测 50 份文件还原一致，覆盖前版本可查。

### About Us 单页还原

改版前的原文件保存在 [about.astro.bak](backup/about-20261214-before-inner-refresh/about.astro.bak)。双击同目录的 [restore-about.bat](backup/about-20261214-before-inner-refresh/restore-about.bat)，用 Node.js 校验备份并还原 `src/pages/about.astro`。若当前文件不同，脚本先在备份目录保留一份还原前副本。已在独立副本验证还原结果和还原前存档的 SHA-256。

### 上线前必做

- [ ] **实拍图片**。首页 Hero 使用本地素材。其余产品、工厂、案例等仍有临时网络预览图，按 `src/data/media.ts` 映射替换并复核实际构图、裁切、图文对应及 alt。
- [ ] **真实询盘投递**。为 Products 设置公开的 `PUBLIC_QUOTE_ENDPOINT` 接收地址，并联调真实收件。随后接通 `QuoteDialogForm.astro`、`contact.astro` 和 `ProductDetailLayout.astro` 的接收端。首页、全局弹窗和联系页生成本地邮件草稿，用户须在邮件应用中自行添加附件并发送。其他入口的前端成功提示不代表询盘已送达。上线前须联调错误、重试、附件与真实收件，密钥只存服务端。
- [ ] **PDF 下载**。把 6 份文件放入 `public/pdfs/` 并核对 `resources.astro` 中的路径，将核验过的编号加入 `publishedPdfs`。未发布文档通过 `mailto:` 打开预填主题的索取邮件。

### 后续检查与增强

- [ ] Products 展厅版复核桌面与手机浏览器布局、键盘切换、包装双列与末项横排、放大图滚动和两页车间构图。补同款软硬珐琅样品、夜光双图及活动结构视频。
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
| 产品 | `/products/` | `products/index.astro`，双图引入、八品类橱窗、工艺、电镀、附加效果、包装、车间、采购 FAQ 和询价 |
| 工厂 | `/about/` | `about.astro`，本轮未改源码，保留暗房滚动叙事和工位键盘操作 |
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
| 页头、`#products` | `products/index.astro` 引用首页两幅照片，页头链接跳转定制区。`coreSlugs` 固定前四类，八个品类整卡直达详情，保留 slug 锚点。900px 及以下双列，540px 及以下隐藏工艺短语和箭头 |
| `#customization`、`#crafts-craft` | `crafts.ts` 五种工艺选择、对应大图与指南，软硬珐琅对照可展开 |
| `#finishes`、`#effects` | 四类电镀说明与整张对照图，五种效果图均为静态展示，已移除放大查看对话框 |
| `#packaging`、`#about` | `packagingSamples` 按上三下四直接展示七种包装，静态展示、无放大查看。随后用 `<Workshop compact />` 展示车间横幅和工厂链接，省略首页数据栏 |
| `#how-to-order`、`#brief` | 六项采购问答。顶部、手机菜单和页脚通过 `quoteHref` 直达询价区。邮件与 WhatsApp 始终可用，仅在已配置接收地址且脚本就绪时显示邮箱与项目描述表单 |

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
| `src/assets/fonts/` | 自托管 Space Grotesk、Inter、DM Mono，共 4 个 woff2 文件 |

[global.css](src/styles/global.css) 的 `:root` 是样式变量定义入口。页面和组件只引用语义层，字号走 `--fs-* → --type-*`，颜色走 `--palette-* → --color-*`。浅色一级页面采用 `--color-paper`、`--color-stone`、`--color-pine`、`--color-patina` 和 `--color-brass`，标题 `--type-object` / `--type-name` / `--type-reading`，段距 `--breath`。首页和产品总览在 `SiteChrome.astro` 的 `data-collections` 范围使用中性白、灰及 `--flow` 段距。

## 六、拍摄与换图建议

| 位置 | 建议比例与主体 | 映射 |
| --- | --- | --- |
| 首页 Hero | 保留首屏视频与现有两幅轮播图。后续分别补组合成品和真实使用场景 | `src/assets/Home`、`public/videos` |
| 首页橱窗 | 首页约 9:10，手机方图。主图居中并预留左右裁切空间，附图约 1:1。第 5 张目录卡使用 `MEDIA.crafts.platingMacro` 暗纹 | `productCatalog.image / secondaryImages` |
| 产品总览页头与橱窗 | 首屏横图配左下角小图，使用 `astro:assets` 转 WebP。八类近方形照片，提供附图的品类在悬停或键盘聚焦时切图 | `src/assets/Home/home-hero-{1,2}.jpg`、`productCatalog.image / secondaryImages[0]` |
| 首页定制示范 | 每组准备同一产品的方形设计稿、5:4 工艺近景、约 4:3 成品照。首张暂用参考照片，换齐真实稿件后更新 `photoStages` 首项、参考图说明和 alt | `index.astro → themes[].photos` 的 `[src,alt]` |
| 首页案例 | 奖牌近方图，主体居中偏上，左下留字。纪念币、书签用约 2:1 横图，主体偏右，窄屏保留中上部主体。主图和辅助图均为临时预览 | `projects[].image`，`cases[].detail` 对应 `MEDIA.projects` 的 `medalVariantA`、`coinBack`、`bookmarkSetB` |
| 首页与产品总览车间 | 横幅文案在左，手机保留中央主体，产品页宽屏横幅略矮。仅首页在照片外展示产能数据 | `Workshop.astro`、`site.ts → workshopImage / factoryStats` |
| 流程、评价与询价 | 流程补同一产品的四张 3:2 阶段照片。评价暂用 4:3 品类参考，替换为订单图需确认对应关系和授权。询价暂用 `MEDIA.products.enamelPins` 横图和 `MEDIA.projects.coinFront` 方图，横图左下角留给小图叠放 | `stages`、`TestimonialConsole.astro`、`ContactSection.astro` |
| 电镀、工艺、附加效果与包装 | 电镀用一张带名称、读得清的对照图，其余每项对应一张实物图，包装按 4:3 构图。暂引本站公开目录的图片地址，发布前转为项目内素材 | `products/index.astro → liveAssets / techniques / addons / packaging / chart` |
| 新闻 | 现场照片按原比例展示 | `data/news-list.ts` |

实物图使用矩形图幅，禁用圆形蒙版。上线前核对所有临时图片和 alt。详见 [DESIGN.md](DESIGN.md)。
