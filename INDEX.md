# SIARETE 项目索引与待办清单

> **SIARETE / CM Crafts & Gifts**（定制金属制品独立站，含奖牌、挑战币、珐琅徽章、钥匙扣、冰箱贴、开瓶器、纽扣徽章、袖扣领带夹等 8 大产线），Astro 7 静态站点，共 **29 个页面**。
> 本文档汇总代码架构索引、Design Tokens、素材现状与待办事项。工作规范、红线边界与技能加载方法见 [AGENTS.md](AGENTS.md)。

---

## 一、项目概览与当前状态

| 维度 | 当前实况（以代码与配置为准） |
| --- | --- |
| 工作区路径 | `e:\SIARETE` |
| 技术栈 | `astro: ^7.4.14`、`@astrojs/check: ^0.9.12`、`typescript: ^5.7.2`（`package.json` 名称 `metal-crafts-astro`） |
| 构建与部署配置 | `astro.config.mjs`：`site: 'https://injokern.github.io'`、`base: '/siarete'`、`output: 'static'`、`build.assets: '_assets'` |
| Git 分支与同步 | 远端 `origin = https://github.com/InjokerN/siarete.git`；唯一长期分支 `main`；同步脚本为根目录 `pull.bat` / `push.bat`（GBK 编码） |
| CI/CD | `.github/workflows/deploy.yml`：监听 `main` 分支 `push` 及手动触发，Node 22 下执行 `npm ci` + `npm run build` 并部署 `dist/` 至 GitHub Pages |
| 常用命令 | `npm run dev`（开发）/ `npm run build`（构建）/ `npm run preview`（预览）/ `npm run check`（类型与 Astro 校验） |

### 1.1 开发路线图与当前阶段（每次完成任务必须同步更新）

| 阶段 | 目标与范围 | 状态 |
| --- | --- | --- |
| **Phase 1：首页设计与风格定调** | 评审并重构首页（`index.astro` + `ProductGrid` / `TestimonialConsole` / `ContactSection` / `SiteChrome` 样式），确立全站统一的视觉语言、排版尺度、色彩体系与组件规范，沉淀 [DESIGN.md](DESIGN.md) | **已完成** |
| **Phase 2：二级页面设计统一** | 依据 Phase 1 定调的工业浅锡灰设计体系（`body.surface-pewter`），统一二级页面视觉、滚动态抬升标本板顶栏、排版 Token 与无障碍对比度 | **已完成** |
| **Phase 3：全站内容重构、23 个新页面扩建与上线收口** | 对照 `site-copy` 全量扩建 29 页路由体系（8 产品详情 + 3 案例详情 + 3 新闻详情 + 1+6 制造指南 + 隐私页 + 404 页），全站清除 `AUREL` 并接入真实工厂信息/评价/联系方式/弹窗表单；后续待替换本地实拍图片与正式表单后端接口 | **进行中（29 页结构、真实商业文案、跨页互链、弹窗表单、Canonical/OG 与隐私/404 已全部落地并通过构建校验；待用户替换本地实拍图与上线前表单接口绑定）** |

---

## 二、目录结构、页面与组件索引

### 2.1 目录结构（参考 `CraftsWeb` 归拢规范）

```text
e:\SIARETE\
├── .github/workflows/deploy.yml  # main 分支自动构建部署 GitHub Pages
├── public/                       # 原样复制至站点根路径（不经 Astro 处理）
│   ├── images/                   # 待投放本地图片（当前仅 .gitkeep）
│   └── videos/                   # 已就位：metal-craft-hero.mp4、metal-craft-hero.webm
├── src/
│   ├── assets/                   # 经 Astro / Vite 处理（自动带 base 与 hash）
│   │   ├── fonts/                # 自托管字体 4 个 woff2
│   │   └── Home/                 # 首页首屏 3 张素材（avif / jpg）
│   ├── components/               # 跨页共用骨架与首页核心区块组件（共 8 个）
│   │   ├── SiteChrome.astro
│   │   ├── QuoteDialogForm.astro
│   │   ├── ProductGrid.astro
│   │   ├── TestimonialConsole.astro
│   │   ├── ContactSection.astro
│   │   ├── HeroScale.astro
│   │   ├── ProductDetailLayout.astro
│   │   └── GuideDetailLayout.astro
│   ├── data/                     # 轻量跨页索引元数据与集中媒体映射（共 7 个）
│   │   ├── site.ts               # withBase()、站点真实联系方式、轮播、案例、流程、买家评价
│   │   ├── media.ts              # 全站唯一图片/视频路径入口（按业务域 MEDIA 集中收口预览图）
│   │   ├── products.ts           # 8 大产品目录与双端描述（desc / mobileDesc）
│   │   ├── crafts.ts             # 定制工艺、特效、包装与电镀标签页数据
│   │   ├── manufacturing-process.ts # 8 个产品详情页共享的 6 步生产与质检流程
│   │   ├── news-list.ts          # 3 篇新闻列表元数据与 getRelatedNews() 自动互链函数
│   │   └── resources.ts          # 资源下载清单与 1+6 制造工艺指南索引及上下篇串联
│   ├── layouts/BaseLayout.astro  # HTML 外壳、Canonical/OG、可选 noindex、字体 preload、悬浮滚动条
│   ├── pages/                    # 全站 29 个静态页面路由（层级与 URL 1:1 对应）
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── resources.astro
│   │   ├── privacy.astro
│   │   ├── 404.astro
│   │   ├── products/             # index.astro + 8 个独立产品详情页
│   │   ├── projects/             # medal / challenge-coin / keychain 3 个真实案例页
│   │   ├── news/                 # index.astro + 3 篇报道详情页
│   │   └── resources/            # metal-craft-guide.astro + metal-craft-guide/ 下 6 篇深度专题
│   └── styles/global.css         # 全局样式与两层 Design Tokens（含 .surface-pewter 工业浅锡灰外壳）
├── AGENTS.md                     # 工作规范与技能触发矩阵
├── DESIGN.md                     # 全站视觉设计系统基准
├── INDEX.md                      # 本文件（索引 + 待办）
├── pull.bat / push.bat           # Windows 同步与推送脚本（GBK / cp936）
└── astro.config.mjs / package.json / tsconfig.json
```

### 2.2 全站页面清单（共 29 页，统一 `surface="pewter"` 浅锡灰外壳）

| 分类 | 路由 | 源码文件 | 核心内容与交互 |
| --- | --- | --- | --- |
| 首页 | `/` | `src/pages/index.astro` | 100dvh 视频轮播序幕 → `ProductGrid`（**4+1 横向手风琴工艺走廊**：4 个主力品类竖向窄条悬停/点击横向展开，显示器物大图 + 真实材质/MOQ/交期/说明 + View dossier/Get a quote；第 5 张常驻 `VIEW ALL PRODUCTS` 直达 `/products/`）→ 中山自有工厂硬指标 → 5 步透明流程 → `#work` 吸顶光学检视台（3 个真实案例直跳 `/projects/*`）→ 3 条真实买家评价（**2026-12-14 改为滚动堆叠卡片**：下滑时后一张卡片原生 sticky 叠上前一张，下层卡片随滚动进度轻微缩放/压暗）→ 直联询盘。注：`/products/` 页保有改造前的**独立副本**，本次首页改造不影响该页 |
| 关于我们 | `/about/` | `src/pages/about.astro` | **无传统 Hero · 一镜到底贯穿式暗房工坊底片**：全页吸顶双底片图层随滚动驱动镜头推拉、聚光移位与光学取景器 HUD + 错落 4 项产能遥测卡 + 左右交替半透暗钢叙事舱（4 条合作承诺、可切换 4 道车间工位控制台、2015–2025 十年轨迹 + ISO/BSCI 认证铭牌、8 大产线直跳与 5 条工厂 FAQ）。**2026-12-12 调整**：① `.ab-chamber` / `.ab-tele-card` / `.ab-bay-tab` / `.ab-bay-readout` / `.ab-audit-seal` 去掉背景底色与磨砂；② 再去除全部**框线**（上述容器 + `.ab-coord-stamp` + `.ab-open-badges span` + 已删除的 `.ab-canvas-gridlines` 视口框），仅保留 `.ab-hud` 附属模块边框、列表分隔线、区块标题横线与按钮描边；③ 右侧章节导航改为编号垂直对齐（章节名绝对定位到编号左侧，展开时不再推动 `01–05`）；④ 第一个板块以 `position: relative; top: -50px` 整体上移（**不能用 `margin-top`**：`.ab-canvas` 的 `margin-bottom: -100dvh` 与其相邻兄弟外边距会合并，负值被吞掉，位移失效），右列 `.ab-open-aside` `translateX(-100px)` 左移；⑤ 附属视窗读数改为**每段各一条**（`.ab-hud` ×5，`data-hud-for="01…05"` 标记归属），`position: fixed` 固定于视口底部，由 IntersectionObserver 只显示当前板块那一条，文案各自硬编码不再靠 JS 换字；其中第一条 `[data-hud-for="01"]` 特殊处理：横向对齐右侧卡片列（`right: calc(var(--layout-edge) + 100px)`），纵向起点由脚本量取卡片底部 +14px 写入 `--hud-01-top`，下滑上限截止到第二个板块标题（`#stage-pledge .ab-chamber-head`），到点加 `.is-past` 隐去，其余四条在版心左缘。**注意 `position: fixed` 的 `top` 是视口坐标**：脚本须先把 `rect.bottom` / `rect.top` 加 `scrollY` 换算成文档坐标再相减求 `hud01Limit`，但写入 `--hud-01-top` 的必须是视口值（文档坐标直接当 `top` 会把读数推到视口外，等于永久不可见），同时用 `min(..., innerHeight - hudH - 36)` 兜底防出屏 |
| 联系我们 | `/contact/` | `src/pages/contact.astro` | **同色连续画布无边界序章**：底层铸币制图同心圆弧/十字准星几何线稿 + 左侧对话引导与快捷预填芯片 + 右侧错落 3 张器物感承诺卡片簇（≤1h 实时响应暗房卡 / 几何印章免费画稿&NDA 卡 / 毫米刻度 7 天实样卡），无硬分割无缝衔接下方 8 品类询盘表单、直联侧栏与 5 条 FAQ |
| 资源中心 | `/resources/` | `src/pages/resources.astro` | **`100dvh` 满屏大片 Hero + 底部冷锡灰雾化溶解**（零黑白硬切线）+ 3 格快捷导引浮岛跨界桥接 → 原版 6 卡可筛选 PDF 下载中心在前 → 制造工艺指南在后（顶部 `START HERE` 独立通栏长矩形总览入口 + 下方 `G / 01–06` 单列细线列表） |
| 隐私政策 | `/privacy/` | `src/pages/privacy.astro` | 5 章清晰条款（收集范围、用途、第三方传输、7 工作日删除承诺、GDPR/UK GDPR 权利） |
| 404 页面 | `/404` | `src/pages/404.astro` | `noindex, follow` 错误引导页（返回首页/产品目录主次入口 + 4 大核心板块导航卡） |
| 产品目录 | `/products/` | `src/pages/products/index.astro` | **零 Hero · 首页产品模块独立副本（2026-12-14 替换）**：产品展示区整段替换为与首页 `ProductGrid` 同源但**互不联动的独立内联副本**（首页之后将另换设计，故不复用组件）——`FIND THE PIECE THAT FITS` 标题 + 2×2 浅铝多图装裱画廊（4 种差异化构图、悬停古铜游标扫线 + 规格滑切）+ 4 列紧凑图文标本卡 + 通栏 `WORKSHOP STANDARD` 索引带（CTA 指向 `/contact/`）；副本自带首页原版全部响应式（1120/820/640px）。下游保留无框 5 步细线轨 + `[data-finish]` 抬升标本板表面滤镜 + 4-Tab 工艺矩阵 + 询盘 CTA。旧的铸造剖面主轴/双视图/筛选及其数据与脚本已全部移除 |
| 产品详情 (×8) | `/products/medals/`<br>`/products/challenge-coins/`<br>`/products/enamel-pins/`<br>`/products/keychains/`<br>`/products/fridge-magnets/`<br>`/products/bottle-openers/`<br>`/products/button-badges/`<br>`/products/cufflinks/` | `src/pages/products/*.astro` | 共享 `ProductDetailLayout`（吸顶罗马数字 `PRODUCT DOSSIER` 目录 + 关联案例横带 + 产品专属询盘），各页内联专属硬核章节（如三面铸币与压铸/冲压对比、软/硬珐琅与 5 种扣具、5 类钥匙扣五金权衡、冰箱贴 6 种墙面磁吸判定表、开瓶器钩型三参数与皇冠盖实测、纽扣徽章 25–58mm 与 3mm 出血规范、袖扣 16mm 冲压与第 3-4 扣法则） |
| 案例详情 (×3) | `/projects/medal/`<br>`/projects/challenge-coin/`<br>`/projects/keychain/` | `src/pages/projects/*.astro` | `01 The Brief` → `02 The Design` → `03 The Build`（规格表 + 排期/难点）→ `04 The Outcome`（多赛区版本/正反双面拆解 + 客户原声）→ `Next Step`（回链对应产品家族 + 兄弟案例互链） |
| 新闻列表与详情 (1+3) | `/news/`<br>`/news/dota2-ti-2026/`<br>`/news/summer-2026/`<br>`/news/china-canton-fair-2025/` | `src/pages/news/*.astro` | 列表页采用 **`100dvh` 满屏大片 Hero + 底部雾化溶解 + 主推深度报道大卡跨界上浮桥接**，由 `news-list.ts` 驱动分类筛选；详情页配左侧吸顶 `IN THIS STORY` 目录、买家询盘原声引用块、分章叙事与底部 `getRelatedNews()` 自动交叉推荐 |
| 制造工艺指南 (1+6) | `/resources/metal-craft-guide/`<br>`.../soft-vs-hard-enamel/`<br>`.../metal-forming-mold-fees/`<br>`.../color-matching-artwork/`<br>`.../plating-durability/`<br>`.../attachments-packaging/`<br>`.../quality-control-tolerances/` | `src/pages/resources/metal-craft-guide.astro` & `metal-craft-guide/*.astro` | 总览页串联 8 步生产链、6 大专题决策摘要与询价前 3 问；6 篇深度专题共享 `GuideDetailLayout`（吸顶目录 + `The Short Answer` + 截面/模具/色差/镀层结构示意框 + 技术对照表 + `The Decision` + 关联产品与上下篇翻页） |

### 2.3 布局与共用组件职责（1 布局 + 8 组件）

- `src/layouts/BaseLayout.astro`：引入 `global.css`、输出 Canonical 与 OpenGraph 元标签、支持可选 `noindex`、预加载 4 个自托管 `.woff2` 字体及 `#overlay-scrollbar-thumb` 悬浮滚动条。
- `src/components/SiteChrome.astro`：全站外壳——支持 `chromeMode` 三种顶栏模式自适应（`auto` 兼容满屏/雾化 `.hero-dissolve`、`light` 首屏直锁浅锡灰标本板、`dark-canvas` 专供 `/about/` 全程暗房磨砂仪器顶栏直至页脚）、页脚（8 大产品详情直链 + 制造指南 + 隐私政策 + 真实邮箱/WhatsApp）、全局 `<dialog id="quote-dialog">` 弹窗容器与右下角浮动工具栏。
- `src/components/QuoteDialogForm.astro`：嵌入全局询盘弹窗的完整表单，支持 `data-quote-product` / `data-quote-topic` 自动预填及 `idle / loading / error / success` 四态切换。
- `src/components/ProductGrid.astro`：首页产品橱窗——**4+1 横向手风琴工艺走廊**（2026-12-14 保留 4+1 版式并完成零抖动与丝滑时序修缮）：4 个主力品类（medals / challenge-coins / enamel-pins / keychains）竖向窄条悬停（35ms 防抖，离开清理定时器）/点击/键盘横向展开（`flex: 1 → 4.2`，480px 恒定高度），桌面端展开态 `.pg-open` 锁定目标宽度 `--pg-open-w` 配合外层 `overflow: hidden` 彻底消除 `flex-grow` 缩放期间文字实时重排与图片挤压抖动，统一 `cubic-bezier(0.22, 1, 0.36, 1)` 缓动（`flex-grow 0.48s` / `.pg-collapsed` 淡出 `0.18s` / `.pg-open` 淡入 `0.28s` + `0.06s` delay），去除图片反向缩放与逐行错峰滞后；第 5 张常驻 `VIEW ALL PRODUCTS` 跳 `/products/`（默认 `1px solid var(--color-hairline)` 克制边框，悬停/聚焦点亮古铜）。移动端（<1024px）采用平滑 `grid-template-rows` 高度与透明度过渡，`prefers-reduced-motion` 全量降级；图片全部复用 `MEDIA`，无新增外链。
- `src/components/TestimonialConsole.astro`：首页真实买家评价——**滚动堆叠卡片**（2026-12-14 优化叠加时机与卡片布局）：3 张 `article` 静态呈现，容器收敛为 `max-width: 1020px`、`min-height: clamp(240px,30vh,300px)`、`margin-bottom: clamp(140px,20vh,200px)`、尾部 `padding-bottom: clamp(64px,10vh,110px)`；桌面端 `sticky` 步长 `34px` 留出完整顶部铭牌栏，rAF 按真实接触行程计算 `[0, 1]` 覆盖进度并叠加级联景深 `--stack-d`（轻微缩放 + 透明度衰减，告别亮度滤镜变灰脏）；顶部启用 `t.badge` 微徽章，底部归并 `t.role · t.org` 并将 `t.spec` 解析为结构化键值规格槽；移动端退化为纵向三段式卡片 + 入场淡入；`prefers-reduced-motion` 全量降级。
- `src/components/ContactSection.astro`：底部直联询盘区（真实 1 小时回复承诺、邮箱、WhatsApp/WeChat、8 品类下拉与四态校验）。
- `src/components/HeroScale.astro`：满屏溶解 Hero → 正文的「毫米刻度尺」贯穿衔接件（`/resources/`、`/news/` 共用，纯装饰 `aria-hidden`、仅 ≥1280px 显示，暗房/浅色双层刻度随雾化带换算）。
- `src/components/ProductDetailLayout.astro`：8 个产品详情页共用工程档案骨架（动态罗马数字 `I–IX` 吸顶目录、规格与对比表通用样式、关联案例横带、底部产品询盘）。
- `src/components/GuideDetailLayout.astro`：6 篇深度工艺指南共用阅读外壳（面包屑、吸顶章节目录、`The Short Answer`、`The Decision` 与上下篇自动翻页）。

---

## 三、Design Tokens 速查（唯一定义：`src/styles/global.css :root`）

- **字体族**：`--font-mono` (`DM Mono`) / `--font-body` (`Inter`) / `--font-display` (`Space Grotesk`)，全站自托管且零局部未加载字体覆盖。
- **字号两层体系**：尺度层 `--fs-*`（严格 `12px` 起底 / 正文 `15px`）→ 语义层 `--type-*`（17 个角色，组件与页面唯一引用层）。
- **颜色两层体系**：调色板 `--palette-*` → 语义层 `--color-*`（`body.surface-pewter` 统一承载浅锡灰/冷瓷白画布、抬升标本板、深碳墨主字、哑光古铜单重点色，以及满屏雾化过渡 `--palette-a-canvas-*`、暗房磨砂玻璃 `--color-foundry-glass*` 与制图线稿 `--color-blueprint-*`）。

---

## 四、待办事项（PENDING — 上线前收口清单）

### P0 · 真实素材与后端接口绑定（待用户侧提供/确认）
1. **替换临时预览图片为工厂实拍图**：
   - 当前全站所有页面临时复用的网络预览图已按业务域（`heroes` / `products` / `projects` / `crafts` / `about` / `news`）统一集中收口在 `src/data/media.ts` 的 `MEDIA` 与 `PREVIEW_IMG` 中，零散落硬编码外链。
   - 后续投放实拍图至 `src/assets/` 或 `public/images/` 后，只需在 `src/data/media.ts` 对应字段替换即可一键更新全站。
2. **绑定正式表单接收服务与实体 PDF 下载文件**：
   - `QuoteDialogForm.astro`、`ContactSection.astro`、`contact.astro`、`ProductDetailLayout.astro` 当前均具备完整的前端校验与四态反馈，但按商业安全红线**未硬编码任何明文第三方 API Key**；上线前需接入正式表单端点（如后端 Worker / 环境变量注入的表单服务）。
   - `resources.astro` 下载库当前点击会唤起预填文档主题的索取弹窗（避免未投放 PDF 时的 404 死链）；实体 PDF 放入 `public/` 后可随时切换为直接下载链接。

### P1 · 可选增强项
1. **SEO 站点地图与爬虫声明**：上线自定义正式域名时补充 `public/robots.txt` 与 `@astrojs/sitemap` 自动生成 `sitemap-index.xml`，并配置默认社交分享图 `og:image`。
2. **历史兼容调色板清理**：`src/styles/global.css :root` 中保留的 6 个历史 `*nan` 调色板变量可在视觉最终冻结后统一清理。
3. **跨端实测**：真机 iOS Safari / Android Chrome、真实表单投递及 Lighthouse Core Web Vitals 线上实测。

---

## 五、已完成里程碑

- **Phase 1 & Phase 2 完成**：Astro 7 + `/siarete` 子路径自动部署架构、自托管三字体与防跳动 Fallback、工业浅锡灰全站单画布系统（`body.surface-pewter`）、滚动态抬升标本板顶栏及 WCAG AA 无障碍修复。
- **Phase 3 核心架构与全量 29 页内容落地**：
  - 彻底清除全站 `AUREL` 虚构品牌名、占位手机号/邮箱与虚构证言，统一为 **`SIARETE` / `CM Crafts & Gifts`** 真实工厂数据（`info@siarete.com`、`+86 153 4321 5723`、广东中山小榄厂址、ISO 9001:2015 & BSCI、真实买家评价）；
  - 参考 `CraftsWeb` 目录组织规范，将产品与新闻归拢为目录路由并扩建 **23 个新静态页**（8 产品详情页 + 3 精选案例详情页 + 3 新闻详情页 + 1 制造指南总览 + 6 深度工艺指南 + 隐私政策页 + 404 页），全站共 **29 页** 全部互通无死链；
  - 实装全局询盘弹窗 `QuoteDialogForm.astro`、修复 `/products/` 表面处理 `[data-finish]` 视觉滤镜、补齐 `BaseLayout` Canonical / OpenGraph / `noindex` 支持，并将全站网络预览图按业务域集中收口至 `src/data/media.ts`；
  - **一级页面差异化首屏与互动体验升级**：打破千篇一律的模板式半屏 Hero——`/about/` 升级为一镜到底贯穿工坊底片 + 滚动镜头推拉叙事，`/products/` 升级为零 Hero 首屏直入 Bento/工程总表双视图标本展厅，`/resources/` 与 `/news/` 升级为 `100dvh` 满屏大片 + 底部雾化溶解与跨界浮岛桥接，`/contact/` 升级为同色连续画布上的制图几何装饰与错落三卡片铺垫序章。
  - **`/products/` 视觉重定调「铸造对照台」（2026-12-14）**：因原 Bento 展厅与首页视觉语言不搭、信息过载、卡片刷黑与边框墙问题，按 frontend-design + impeccable 规范整页重排——首屏改为 Display 级大标题 + 细线工具条，8 品类改为单列铸造剖面主轴（滚动逐条点亮古铜游标，工程参数各归其位），下游 5 步改无框细线轨、Tab 去装饰编号与 ALL-CAPS；功能（双视图筛选 / finish 滤镜 / 4-Tab / 电镀色板）全部保留。`npm run check` 0 error / 0 warning，`npm run build` 29 页全通过。
  - **全站页脚紧凑化（2026-12-14）**：`SiteChrome.astro` 的 COMPANY 链接独立为 `.footer-company-links`（2 列 × 3 行），PRODUCTS 链接用 `max-content` 两列 + `white-space: nowrap` 保证 `Cufflinks & Tie Clips` 等长名称单行不折；页脚文案 `Manufacturing Guide` → `Production Guide`。`global.css` 收窄列标题 `margin-bottom`（6→1px）、列内 `gap`（13→9px）、主区 `gap`（48→28px）与上下 padding（top 65→44、bottom 58→34、footer-bottom 24/36→18/26），并把四列比例调为 `1.05/1.15/1.3/.9fr` 给 PRODUCTS 列留出不折行空间。check 0 error，build 29 页通过。
  - **首页产品橱窗改横向手风琴（2026-12-14）**：按用户要求用 `b2b_10.html` 的 SEC-05「横向手风琴全景工艺走廊」整段替换首页 `ProductGrid`（原 2×2 装裱画廊 + 4 列标本卡 + 索引带）。移植时把 Tailwind 类改写为 scoped CSS、色值映射为两层 Token、图片复用 `MEDIA`（不引入新外链）；4 个产品面板点击展开看参数，第 5 张 `VIEW ALL PRODUCTS` 跳 `/products/`。`/products/` 页因保留独立副本不受影响。check 0 error，build 29 页通过。
  - **`/products/` 产品模块替换为首页副本（2026-12-14）**：按用户要求把首页 `ProductGrid` 的 2×2 装裱画廊 + 4 列标本卡 + 索引带整段复制到 products 页的产品展示区，做成**独立内联副本**（首页后续另换设计，两页不联动）；移除原铸造剖面主轴、双视图、用途筛选及其数据与脚本。`pa-index` 按钮由首页的 `/products/` 改为 `/contact/` 的 REQUEST A QUOTE（避免目录页自指）。check 0 error，build 29 页通过。
  - **首页产品手风琴改为悬停切换并精修动画（2026-12-14）**：按用户反馈把点击展开改为鼠标悬停切换（80ms 防抖、过滤触屏，点击/键盘仍可用）；针对「不丝滑」把内容 `display` 硬切换改为叠放交叉淡入 + 位移，宽度走 `flex-grow` 过渡，展开文案错峰浮现、图片缓慢回位，`prefers-reduced-motion` 全量降级。仅改 `ProductGrid.astro`，`/products/` 独立副本不受影响。check 0 error，build 29 页通过。
  - **首页评价改为滚动堆叠卡片（2026-12-14）**：按用户要求把 `TestimonialConsole` 的 tab 控制台改为卡片叠加——下滑时后一张卡片以原生 sticky 滑上前一张并叠放，下层随滚动进度轻微缩放/压暗营造层次；去掉 tab 语义改静态 `article`/`blockquote`，3 条评价一次读完。rAF 节流同帧驱动，移动端退化纵向列 + 入场淡入，reduced-motion 全量降级。check 0 error，build 29 页通过。
    - 修正（同日）：基于侦察定位压缩 `margin-bottom` 至 `clamp(140px,20vh,200px)` 与尾部 `padding-bottom` 至 `clamp(64px,10vh,110px)` 消除跨屏空滚死区；`sticky` 步长增至 `34px` 并取消 `-12px` 上移防止顶边裁切；按真实接触行程计算 `[0, 1]` 进度并叠加级联景深 `--stack-d`；同时收敛卡片至 `1020px` 紧凑比例、启用 `t.badge` 微徽章与结构化规格槽，全部仅使用两层 Design Tokens。
  - **首页产品橱窗保留 4+1 横向手风琴版式并完成零抖动与丝滑修缮（2026-12-14）**：回退主从陈列台改动，完整恢复 4 个主力品类竖向窄条 + 第 5 张 `VIEW ALL PRODUCTS` 的 4+1 横向手风琴工艺走廊；桌面端通过 ResizeObserver 动态计算展开态目标宽度 `--pg-open-w` 锁定 `.pg-open` 宽度并配合外层 `overflow: hidden`，彻底消除 `flex-grow` 缩放过程中文字重排折行与图片挤压抖动，去除图片反向缩放动画与逐行错峰延迟；统一 `cubic-bezier(0.22, 1, 0.36, 1)` 缓动时序（`flex-grow 0.48s` / 收起态淡出 `0.18s` / 展开态淡入 `0.28s` + `0.06s` delay）与 `35ms` 鼠标悬停防抖；优化展开权重（`flex: 4.2`、高度 `480px`）与第 5 张 CTA 卡默认克制边框；移动端改用平滑 `grid-template-rows` 过渡，`prefers-reduced-motion` 全量降级，`/products/` 独立副本不受影响。
