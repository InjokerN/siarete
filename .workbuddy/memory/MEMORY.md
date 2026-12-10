# SIARETE 项目备忘

## 用户设定的工作边界（每次任务必须遵守）
- **任务范围**：每次任务只能在任务需求范围内读写，禁止超限读写，不做范围外的改动。
- **工作区边界**：禁止在工作区（`D:/SIARETE`）外读写或操作；如需在工作区外工作，必须先向用户申请审批。
- **构建目录**：没有访问权限，不要读写 `.astro/`、`node_modules/`、`dist/` 等构建产物目录（包括其中的 `.md` 等文件）。
- **图片/视频**：只能读取路径和文件名；未经用户明确许可，不得读取素材实际内容。
- **角色**：网页设计师专家（当前会话由「鹏城信息AI专家 / 网站开发与部署专家」承载），遵循两遍法——先给设计计划与自检，再写码；交付可直接预览的 HTML/Astro，视觉克制，尊重无障碍与响应式。
- **项目阶段**：独立站项目（6 页）。Phase 1 首页定调完成；Phase 2 二级页视觉统一于 2026-12-10 完成（全站浅锡灰单画布，body.surface-pewter 统一外壳）；Phase 3 内容改写与上线收口未启动。后续开发以既定视觉为基础，不擅自改动。最新状态以 `INDEX.md` 为准。

## 项目结构（2026-12-07 整理）
- Astro 5 静态站，单页商业独立站首页（AUREL METAL WORKS，定制金属制品）。
- 目录：`src/{assets,components,content,data,layouts,pages,styles}` + `public/{images,videos}`。
- 数据层：`src/data/site.ts`（页面文案/轮播/产品/流程/案例）；素材路径唯一来源 `src/data/media.ts`（`IMG`/`VIDEO` 常量 + `assetManifest` 清单 + `unusedAssets`）。
- 布局：`src/layouts/BaseLayout.astro`（引入 global.css、站点 meta）。
- 索引文档：根目录 `INDEX.md`（工作边界、目录职责、组件原则、素材清单、图片/视频优化结论）——后续任务先读它。
- 组件仅 3 个：`SiteChrome`（导航+页脚，slot 放主体）、`ProductGrid`、`ContactSection`，均跨页面复用。
- 页面入口 `src/pages/index.astro`：主体区块内联 + 轮播脚本；导航脚本在 SiteChrome，表单脚本在 ContactSection。
- 空目录用 `.gitkeep` 占位。

## 组件组织原则（用户明确偏好，必须遵守）
- 少拆、按复用拆分，不要按视觉区块机械拆成一堆组件。
- 判断标准：「其他页面会不会用到」。会 → 拆组件；不会 → 留在页面里内联。
- 导航+页脚合成一个外壳组件；只在首页出现的区块直接内联在 index.astro。

## 素材状态
- 已存在：`public/videos/metal-craft-hero.mp4`、`public/videos/13646294_1920_1080_24fps.mp4`（后者未被代码引用，保留原样）。
- 待投放：`public/images/` 下 14 张图片 + `public/videos/metal-craft-hero.webm`。路径已全部登记在 `src/data/media.ts`，用户按清单文件名放入即可，无需改代码。

## 约束与约定
- 首页 HTML 结构、类名、CSS 与交互逻辑在目录整理时保持原样，不得擅自改动视觉。
- global.css 中 3 处图片引用（about-workshop / process-manufacturing / statement-coins）为 CSS 背景，已登记入素材清单。
- global.css 已从压缩单行格式化为 1454 行易读多行，选择器/数值语义未变（格式化前后去空白完全一致）。

## 图片/视频优化结论（2026-12-07 查官方 docs）
- 图片：放 `src/assets/`，用 `astro:assets` 的 Image/Picture/getImage 优化（WebP/AVIF、响应式 srcset、CLS 防护、priority）。
- 视频：Astro 官方明确「no native video support」，astro:assets 不处理视频。视频放 `public/videos/` 用原生 video 标签；提速靠 WebM+MP4 双格式、poster、preload=metadata、CDN/托管服务。放 src/assets 无收益。
