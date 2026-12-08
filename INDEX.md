# SIARETE 项目索引

> 商业独立站（AUREL METAL WORKS · 定制金属制品），Astro 5 静态站，共 6 个页面。
> 本文件是后续所有任务的入口索引：先读这里，再按需打开对应源码与变量清单。

---

## 1. 工作边界（每次任务必须遵守）

- **任务范围**：只在当前任务需求范围内读写，禁止超限读写，不做范围外改动。
- **工作区边界**：禁止在工作区（`D:/SIARETE`）外读写或操作；如需在工作区外工作，必须先向用户申请审批。
- **构建目录**：无权访问，不要读写 `.astro/`、`node_modules/`、`dist/`（包括其中的 `.md` 等文件）。
- **图片 / 视频**：只能读取路径和文件名；未经明确许可，不得读取素材实际内容。
- **协作方式**：遵循两遍法——先给设计计划与自检，再写码；视觉克制，尊重无障碍与响应式。当前会话 Expert 以系统提示为准（曾出现「鹏城信息AI专家」「吴八哥」等不同承载，不在此固定）。
- **项目阶段**：独立站 6 页面已完成一级设计与多轮视觉统一改造；后续以此为基础迭代。
- **改动基线**：视觉改动以用户当次明确指令为准，不擅自改动既有视觉；字号 / 颜色的统一规则见第 2 节。

## 1.1 GitHub 推送规则（必须遵守，所有 AI / 协作者适用）

- **仓库**：`origin = https://github.com/InjokerN/siarete.git`。
- **绝不覆盖第一版**：`master` 分支上的 `c3f7484`（`Backup: SIARETE 独立站第一版`）是第一版基线，**禁止 force push、禁止 amend、禁止删除或改写该提交**。
- **每次推送 = 新增一版**：后续任何"推送 / 上线 / 发新版"请求，一律**新建独立分支**推送，不往 `master` 追加、不覆盖旧版。分支命名 `v2`、`v3`… 递增（当前已用版本见下表）。
- **提交前**：先 `git log --oneline -5` 与 `git branch -a` 确认现有版本，再取下一个未用编号。
- **交付说明**：推送后告诉用户分支名与提交号，便于回溯。
- **同步脚本**：项目根 `pull.sh` / `push.sh`，用 Git Bash 运行。`./pull.sh` 拉取当前版本分支（有未提交改动会拒绝）；`./push.sh "说明"` 提交并推送当前分支（不传说明则用时间戳）。两者拒绝 detached HEAD；`push.sh` 还拒绝在 `master` 上操作、禁用 force / amend。跨大版本仍需手动 `git checkout -b vN`。

| 版本 | 分支 | 提交 | 说明 |
| --- | --- | --- | --- |
| 第一版 | `master` | `c3f7484` | 6 页面 + 深色视觉修缮，基线，不可覆盖 |
| 第二版 | `v2` | `abc3159`、`f240c3f` | 字体/字号/变量全站标准化（自托管字体 + 两层 token）、首页细节调整、版本规则文档 |
| 第三版 | `v3` | `3656b3a` | Hero 首屏精修、字体 FOUT 防护（预加载 + 度量回退）、pull/push 同步脚本、参考素材入库 |

> 当前工作区在 `v3` 分支。本地改完用 `./push.sh "说明"` 推送，回家用 `./pull.sh` 同步；下一版新建 `v4`，不覆盖 v3。

## 1.2 变量体系总则（两层结构，必须遵守）

字号分两层，**组件与页面 CSS 只允许引用语义层 `--type-*`，禁止直接使用尺度层 `--fs-*`**。定义集中在 `src/styles/global.css :root`。

- **尺度层 `--fs-*`**（描述"多大"，仅内部实现）：micro 11 / note 12 / body 13 / lead 15 / card 22 / sub 28 / section `clamp(20px,calc(5vw - 18px),50px)` / hero-title `clamp(26px,calc(5vw - 12px),56px)` / hero `clamp(58px,9vw,142px)`。移动端 640px 断点覆盖 card/sub/section/hero-title/hero。
- **语义层 `--type-*`**（描述"是什么角色"，组件只认这一层）：hero / display / section-title / stat / brand / brand-sub / subtitle-lg / subtitle / subtitle-sm / body / lead / caption / meta / quote / quote-lg / table / nav。每条指向一个尺度档。

**维护规则**：

- 改某一类内容 → 改对应的 `--type-*` 指向，不碰组件，也不误伤共享同一字号的其他类型（例：缩小板块标题只改 `--type-section-title`，统计数字 `--type-stat`、CM 品牌 `--type-brand` 不受影响）。
- 全局压缩/放大一档 → 改尺度层 `--fs-*` 的数值。
- 新增字号需求 → 先在语义层建角色，再让组件引用；不要写裸 `font-size`，也不要让组件直接引用 `--fs-*`。
- 颜色同样是两层结构（`--palette-*` 调色板 → `--color-*` 语义层），见 **2.2**；组件禁止写裸色值。

---

## 2. 变量索引（文字 / 颜色）

> 唯一来源：`src/styles/global.css` 的 `:root`。本表是速查索引，改值以源码为准。

### 2.1 文字变量

**字体族**

| 变量 | 字体 | 角色 | 加载方式 |
| --- | --- | --- | --- |
| `--font-mono` | DM Mono | 导航 / kicker / 序号 / meta | 自托管 `src/assets/fonts/dm-mono-400.woff2`、`dm-mono-500.woff2`（相对路径引用，Astro 自动处理 base/hash） |
| `--font-body` | Inter | 正文 / 导语 / 说明 | 自托管 `src/assets/fonts/inter-var.woff2` |
| `--font-display` | Space Grotesk | Hero / 标题 / 品牌 | 自托管 `src/assets/fonts/space-grotesk-var.woff2` |

三者均为 OFL 1.1 可商用；无外部字体请求。DM Sans / Manrope 已退出体系。

防跳动（FOUT）：`BaseLayout.astro` 在 `<head>` 预加载以上 4 个 woff2；每个字体族在 CSS 里另配一个度量匹配的本地替身（`Inter Fallback` / `Space Grotesk Fallback` / `DM Mono Fallback`，用 `size-adjust` / `*-override` 对齐占位），已写进 `--font-*` 的回退栈。字体落地前后文字形状会变，但占位不变，不会把整页顶跳动。

**尺度层 `--fs-*`（桌面 9 档；移动端 640px 断点收敛为 5 档）**

| 变量 | 桌面值 | ≤640px | 用途 |
| --- | --- | --- | --- |
| `--fs-micro` | 11px | 11px | 最小标签 |
| `--fs-note` | 12px | 12px | 说明文字 / 表格 |
| `--fs-body` | 13px | 13px | 正文 |
| `--fs-lead` | 15px | 15px | 导语 / 导航 |
| `--fs-card` | 22px | 16px | 卡片小标题 |
| `--fs-sub` | 28px | 20px | 次级标题 |
| `--fs-section` | `clamp(20px, calc(5vw - 18px), 50px)` | 18px | 板块大标题 |
| `--fs-hero-title` | `clamp(26px, calc(5vw - 12px), 56px)` | 24px | Hero 主标题（独立于板块标题，待艺术化设计） |
| `--fs-hero` | `clamp(58px, 9vw, 142px)` | `clamp(40px, 11vw, 64px)` | 巨型展示字 |

**语义层 `--type-*`（组件唯一引用层）**

| 变量 | 指向 | 角色 |
| --- | --- | --- |
| `--type-hero` | `--fs-hero-title` | Hero 主标题 |
| `--type-display` | `--fs-hero` | 巨型展示字 |
| `--type-section-title` | `--fs-section` | 板块大标题 |
| `--type-stat` | `--fs-section` | 统计数字 |
| `--type-brand` | `--fs-section` | CM 品牌标识 |
| `--type-brand-sub` | `--fs-card` | 品牌副标 |
| `--type-subtitle-lg` | `--fs-section` | 大号小标题 |
| `--type-subtitle` | `--fs-card` | 小标题 |
| `--type-subtitle-sm` | `--fs-sub` | 次级小标题 |
| `--type-body` | `--fs-body` | 正文 |
| `--type-lead` | `--fs-lead` | 导语 |
| `--type-caption` | `--fs-note` | 说明小字 |
| `--type-meta` | `--fs-micro` | kicker / 序号 / 标签 |
| `--type-quote` | `--fs-card` | 评价正文 |
| `--type-quote-lg` | `--fs-section` | 大号引言 |
| `--type-table` | `--fs-note` | 表格 / 规格（预留） |
| `--type-nav` | `--fs-lead` | 导航 |

### 2.2 颜色变量（已统一：调色板 → 语义层，全站零裸色值）

颜色分两层，与文字同构。定义集中在 `src/styles/global.css :root`。

**第一层 · 调色板 `--palette-*`（128 个 = 实色 20 + 透明 rgba 108，唯一色值来源）**

- 命名：`--palette-<hex>`（实色，如 `--palette-0b0d11`）、`--palette-a-<hex>-<alpha两位>`（透明度，如 `--palette-a-ffffff-09` = `rgba(255,255,255,.09)`）。
- **实色 20 个**（2026-12-08 二次收缩，覆盖全部色域）：

  | 色域 | 实色 token |
  | --- | --- |
  | 深背景 6 | `--palette-0b0d11` `--palette-101113` `--palette-17191c` `--palette-242629` `--palette-1b222b` `--palette-2a3036` |
  | 中灰/钢蓝 4 | `--palette-5a636d` `--palette-848e98` `--palette-aaa69e` `--palette-8b95a5` |
  | 浅色 3 | `--palette-c3c0b9` `--palette-d7dce1` `--palette-f4f6f8` |
  | 暖金棕 3 | `--palette-b99a68` `--palette-d1b789` `--palette-433b2d` |
  | 功能色 4 | `--palette-b0d3e6` `--palette-25d366` `--palette-7fcfa3` `--palette-b86f4c` |

- **透明 rgba 108 个**：来自 31 种基础色 × 多档透明度（白色/近黑各 10 档），二次收缩时**未改动**——它们是边框、遮罩、渐变的透明档位，不是颜色种类。
- 收缩过程：原 86 个实色按语义色域选 20 核心，其余 66 个按感知最近邻合并（117 处引用重定向）；61 个合并色差 ≤45，4 个 >45 均为引用 1 次的低频暖色装饰。全站 412 处裸色值此前已全部收敛到此层。
- **维护规则**：组件与页面 CSS 禁止写裸色值，一律引用 `--palette-*` 或第二层 `--color-*`。新增颜色优先复用 20 实色；确需新增先在调色板登记并说明理由。

**第二层 · 语义层 `--color-*`（16 条定义，指向调色板）**

| 变量 | 指向 | 主题 / 用途 |
| --- | --- | --- |
| `--color-bg` | `--palette-0b0d11` | 冷白系 · 页面底色 |
| `--color-text` | `--palette-f4f6f8` | 冷白系 · 主文字 |
| `--color-muted` | `--palette-aaa69e` | 冷白系 · 次级文字 |
| `--color-gold` | `--palette-f4f6f8` | 冷白系 · 强调（实为冷白） |
| `--color-decor` | `--palette-848e98` | 冷白系 · 装饰 / 弱文字 |
| `--color-eyebrow` | `--palette-8b95a5` | 板块小标题 · 钢蓝（独立于 decor，不被首页覆盖） |
| `--color-bg-warm` | `--palette-101113` | 暖金系 · 页面底色 |
| `--color-panel-warm` | `--palette-17191c` | 暖金系 · 面板 |
| `--color-panel-2-warm` | `--palette-242629` | 暖金系 · 次级面板 |
| `--color-text-warm` | `--palette-f4f6f8` | 暖金系 · 主文字 |
| `--color-muted-warm` | `--palette-aaa69e` | 暖金系 · 次级文字 |
| `--color-dim-warm` | `--palette-5a636d` | 暖金系 · 弱化文字 |
| `--color-gold-warm` | `--palette-b99a68` | 暖金系 · 主强调 |
| `--color-gold-warm-light` | `--palette-d1b789` | 暖金系 · 浅强调 |
| `--color-line-warm` | `--palette-a-eeeae2-14` | 暖金系 · 描边 |
| `--color-gold`（`#home` 覆盖） | `--palette-d7dce1` | 首页石墨钛银主强调 |
| `--color-decor`（`#home` 覆盖） | `--palette-848e98` | 首页石墨钛银装饰 |

**模块局部色板**（带前缀，作用域隔离）

- `--hm-*`：首页各块的值现均引用 `--palette-*`（如 `--hm-white: var(--palette-14181e)`），同名在不同块仍取不同值（有意的模块差异化）。
- `--coin-*`：硬币配色（亮/中/暗/边），`data-finish="silver"` / `"copper"` 下另有覆盖，均已指向调色板。

**已知遗留（不影响使用，改动需谨慎）**

1. `--color-gold` / `--color-decor` 在 `#home` 二次覆盖（石墨钛银精修层），同名不同值。这是有意的视觉差异化，删除会改变首页外观；如需全局统一，须先确认视觉取舍。
2. 冷白 / 暖金双轨保留：首页走无后缀，子页走 `-warm`。
3. 调色板尚未建语义角色层（如 `--tone-text`）；目前组件直接引用 `--color-*` 语义层或 `--palette-*`。若要进一步按"标题色/正文色"角色管理，可后续叠加。

---

## 3. 目录结构与职责

```
SIARETE/
│
├── public/                   原样复制到站点根目录，不经过 Astro 处理
│   ├── images/               待投放图片（按 media.ts 清单文件名放入）
│   └── videos/               视频（mp4 + vp9 webm 均已就位）
├── src/
│   ├── assets/               需 Astro 处理的资源（自动加 base/hash）
│   │   ├── fonts/            自托管字体 4 个 woff2（相对路径引用，不硬编码 base）
│   │   └── Home/             首屏 3 张图片已投放（getImage() 转 JPG）
│   ├── components/           跨页面复用组件（见第 4 节）
│   ├── content/              预留：内容集合
│   ├── data/
│   │   ├── site.ts           页面文案数据（轮播/产品/流程/案例/站点 meta）
│   │   └── media.ts          素材路径唯一来源 + 投放清单
│   ├── layouts/
│   │   └── BaseLayout.astro  HTML 外壳、全局样式、meta
│   ├── pages/
│   │   ├── index.astro       首页入口：主体区块内联 + 轮播脚本
│   │   ├── products.astro    产品页：BaseLayout + SiteChrome，页面级作用域样式与交互
│   │   ├── about.astro       关于页：同上，页面级样式 + 滚动显现
│   │   ├── contact.astro     联系页：同上，含询盘表单/文件上传/toast（前端演示）
│   │   ├── news.astro        日志页：同上，含文章分类筛选/订阅表单/toast
│   │   └── resources.astro   资源页：同上，含文档筛选/计数；PDF 与技术指南为待投放占位
│   └── styles/
│       └── global.css        全站样式（已格式化为易读多行）
├── astro.config.mjs          静态输出，构建资源目录 `_assets`
└── tsconfig.json
```

---

## 4. 组件组织原则（用户明确偏好）

**少拆、按复用拆分**——不要按视觉区块机械地一拆十几个。

- **SiteChrome.astro**：顶部提示条 + 导航栏 + 页脚合成一个外壳组件，供所有页面复用。用 `<slot />` 放置各页主体。
- **ProductGrid.astro**：产品展示区，产品页等可复用。
- **ContactSection.astro**：询价联系区（表单脚本随组件自带），独立联系页可复用。
- **主体区块**：Hero / 关于 / 流程 / 案例 / 宣言 / 底部导流只在首页出现，直接内联在 `index.astro`，不单独建组件。
- 判断标准：**「其他页面会不会用到」**。会 → 拆成组件；不会 → 留在页面里。

脚本按归属就近放置：导航脚本在 SiteChrome，表单脚本在 ContactSection，轮播脚本在 index。

---

## 5. 素材投放清单

素材路径的**唯一来源**是 `src/data/media.ts`：

- `IMG` / `VIDEO`：组件引用的路径常量。
- `assetManifest`：完整清单，含用途、建议尺寸、就绪状态。
- `unusedAssets`：目录里已有但代码未引用的素材。

**当前状态**

| 位置 | 文件 | 状态 |
| --- | --- | --- |
| videos | `metal-craft-hero.mp4` | 已存在（回退用） |
| videos | `metal-craft-hero.webm` | 已投放（VP9 转码，2.2MB，浏览器优先加载） |
| videos | `13646294_1920_1080_24fps.mp4` | 已存在（未引用，保留原样） |
| assets/fonts | `dm-mono-400/500.woff2`、`inter-var.woff2`、`space-grotesk-var.woff2` | 已就位（相对路径引用，Astro 自动处理 base/hash） |
| assets/Home | `pexels-photo-7708806.avif`、`home-hero-1.jpg`、`home-hero-2.jpg` | 已投放，首屏三屏；视频屏为「原图垫底 + 视频浮上」，不用 poster |
| images | 其余 12 张（见清单） | 待投放 |

投放方式：按 `media.ts` 里的文件名把素材放进 `public/` 对应目录即可生效，通常无需改代码。首屏图片例外——它们放 `src/assets/Home/`，由 `index.astro` 的 `getImage()` 统一输出 JPG；视频屏背景与 video poster 已改为内嵌本地图，不再使用 Pexels 外链。CSS 中 3 处背景图（about-workshop / process-manufacturing / statement-coins）为硬编码路径，也已登记在清单中。

---

## 6. 图片与视频的优化策略（Astro 5）

### 图片：放 `src/assets/`，用 `astro:assets` 优化

Astro 内置 `<Image />` / `<Picture />` / `getImage()`，能自动转 WebP/AVIF、生成响应式 `srcset`/`sizes`、自动补 `width`/`height` 防布局偏移（CLS）、默认懒加载。首屏图可加 `priority`（astro@5.10+）。

```astro
---
import { Image } from 'astro:assets';
import coins from '../assets/hero-coins.jpg';
---
<Image src={coins} alt="Custom challenge coins" priority />
```

注意：`<Image />` 只接受 `src/assets/` 下 import 进来的本地图（或授权远程图）。放 `public/` 的图不会被处理。CSS 背景图若要优化，用 `getImage()` 在 frontmatter 生成 URL 再注入内联样式。

### 视频：Astro **不处理**，放 `public/`

Astro 官方文档明确说明：**没有原生视频支持**（no native video support），并建议使用托管视频服务来处理视频优化与流式播放。`astro:assets` 只面向图片，不能转码、压缩或生成视频的多码率版本。

因此：

- 视频继续放 `public/videos/`，用原生标签引用（当前做法正确）：
  ```html
  <video autoplay muted loop playsinline poster="/images/hero-poster.jpg">
    <source src="/videos/metal-craft-hero.webm" type="video/webm" />
    <source src="/videos/metal-craft-hero.mp4" type="video/mp4" />
  </video>
  ```
- 想进一步提速，可做的（不靠 Astro）：
  1. 投放 WebM（VP9/AV1）+ MP4 双格式，让浏览器择优；
  2. 提供合适的 poster，配 `preload="metadata"`（当前已用）；
  3. 用 CDN / 托管视频服务（Cloudflare Stream、Mux、Bunny 等）做自适应码率与边缘分发；
  4. 首屏视频避免过重，控制时长与码率。
- 放在 `src/assets/` 的视频只会像其他静态资源一样被复制到构建产物，不会获得任何优化，反而失去稳定的 `/videos/...` 公开路径——**没有收益，不建议**。

> 结论：图片迁移到 `assets/` 用 Astro 优化；视频保留在 `public/`，优化交给格式双投 + CDN/托管服务。

---

## 7. 常用命令

```bash
npm run dev      # 本地开发
npm run build    # 构建
npm run check    # 类型/语法检查
```
