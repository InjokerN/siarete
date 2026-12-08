# SIARETE 项目索引

> 商业独立站首页（AUREL METAL WORKS · 定制金属制品）。Astro 5 静态站。
> 本文件是后续所有任务的入口索引：先读这里，再按需打开对应源码。

---

## 1. 工作边界（每次任务必须遵守）

- **任务范围**：只在当前任务需求范围内读写，禁止超限读写，不做范围外改动。
- **工作区边界**：禁止在工作区（`D:/SIARETE`）外读写或操作；如需在工作区外工作，必须先向用户申请审批。
- **构建目录**：无权访问，不要读写 `.astro/`、`node_modules/`、`dist/`（包括其中的 `.md` 等文件）。
- **图片 / 视频**：只能读取路径和文件名；未经明确许可，不得读取素材实际内容。
- **角色**：网页设计师专家（当前会话由「鹏城信息AI专家 / 网站开发与部署专家」承载）。遵循两遍法——先给设计计划与自检，再写码；视觉克制，尊重无障碍与响应式。
- **项目阶段**：独立站项目，一级页面设计已完成；后续开发以此为基础。
- **视觉基线**：首页的 HTML 结构、类名、CSS 数值、交互逻辑保持原样，目录整理时不擅自改动视觉。

## 1.1 GitHub 推送规则（必须遵守，所有 AI / 协作者适用）

- **仓库**：`origin = https://github.com/InjokerN/siarete.git`。
- **绝不覆盖第一版**：`master` 分支上的 `c3f7484`（`Backup: SIARETE 独立站第一版`）是第一版基线，**禁止 force push、禁止 amend、禁止删除或改写该提交**。
- **每次推送 = 新增一版**：后续任何"推送 / 上线 / 发新版"请求，一律**新建独立分支**推送，不往 `master` 追加、不覆盖旧版。分支命名 `v2`、`v3`… 递增（当前已用版本见下表）。
- **提交前**：先 `git log --oneline -5` 与 `git branch -a` 确认现有版本，再取下一个未用编号。
- **交付说明**：推送后告诉用户分支名与提交号，便于回溯。

| 版本 | 分支 | 提交 | 说明 |
| --- | --- | --- | --- |
| 第一版 | `master` | `c3f7484` | 6 页面 + 深色视觉修缮，基线，不可覆盖 |
| 第二版 | `v2` | `abc3159` | 字体/字号/变量全站标准化（自托管字体 + token 体系），首页细节调整 |

---

## 2. 目录结构与职责

```
SIARETE/
│   
├── public/                   原样复制到站点根目录，不经过 Astro 处理
│   ├── images/               待投放图片（按 media.ts 清单文件名放入）
│   └── videos/               视频（mp4 已就位，webm 待投放）
├── src/
│   ├── assets/               预留：将来需 Astro 处理的图片放这里
│   ├── components/           跨页面复用组件（见第 3 节）
│   ├── content/              预留：内容集合
│   ├── data/
│   │   ├── site.ts           页面文案数据（轮播/产品/流程/案例/站点 meta）
│   │   └── media.ts          素材路径唯一来源 + 投放清单
│   ├── layouts/
│   │   └── BaseLayout.astro  HTML 外壳、全局样式、meta
│   ├── pages/
│   │   ├── index.astro       首页入口：主体区块内联 + 轮播脚本
│   │   ├── products.astro    产品页：BaseLayout + SiteChrome，页面级作用域样式与交互
│   │   ├── about.astro       关于页：同上，作用域 token + 滚动显现
│   │   ├── contact.astro     联系页：同上，含询盘表单/文件上传/toast（前端演示）
│   │   ├── news.astro        日志页：同上，含文章分类筛选/订阅表单/toast
│   │   └── resources.astro   资源页：同上，含文档筛选/计数；PDF 与技术指南为待投放占位
│   └── styles/
│       └── global.css        全站样式（已格式化为易读多行）
├── astro.config.mjs          静态输出，构建资源目录 `_assets`
└── tsconfig.json
```

---

## 3. 组件组织原则（用户明确偏好）

**少拆、按复用拆分**——不要按视觉区块机械地一拆十几个。

- **SiteChrome.astro**：顶部提示条 + 导航栏 + 页脚合成一个外壳组件，供所有页面复用。用 `<slot />` 放置各页主体。
- **ProductGrid.astro**：产品展示区，产品页等可复用。
- **ContactSection.astro**：询价联系区（表单脚本随组件自带），独立联系页可复用。
- **主体区块**：Hero / 关于 / 流程 / 案例 / 宣言 / 底部导流只在首页出现，直接内联在 `index.astro`，不单独建组件。
- 判断标准：**「其他页面会不会用到」**。会 → 拆成组件；不会 → 留在页面里。

脚本按归属就近放置：导航脚本在 SiteChrome，表单脚本在 ContactSection，轮播脚本在 index。

---

## 4. 素材投放清单

素材路径的**唯一来源**是 `src/data/media.ts`：

- `IMG` / `VIDEO`：组件引用的路径常量。
- `assetManifest`：完整清单，含用途、建议尺寸、就绪状态。
- `unusedAssets`：目录里已有但代码未引用的素材。

**当前状态**

| 位置 | 文件 | 状态 |
| --- | --- | --- |
| videos | `metal-craft-hero.mp4` | 已存在（在用） |
| videos | `13646294_1920_1080_24fps.mp4` | 已存在（未引用，保留原样） |
| videos | `metal-craft-hero.webm` | 待投放 |
| assets/Home | `home-hero-1.jpg`、`home-hero-2.jpg` | 已投放，首屏两个图片屏（`getImage()` 转 WebP） |
| images | 其余 12 张（见清单） | 待投放 |

投放方式：按 `media.ts` 里的文件名把素材放进 `public/` 对应目录即可生效，通常无需改代码。首屏图片例外——它们放 `src/assets/Home/`，由 `index.astro` 的 `getImage()` 优化。CSS 中 3 处背景图（about-workshop / process-manufacturing / statement-coins）为硬编码路径，也已登记在清单中。

---

## 5. 图片与视频的优化策略（Astro 5）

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

## 6. 常用命令

```bash
npm run dev      # 本地开发
npm run build    # 构建
npm run check    # 类型/语法检查
```
