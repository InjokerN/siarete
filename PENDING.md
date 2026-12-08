# SIARETE 待办清单

> 记录当前**已搭好骨架但尚未完成**的事项，以及因工作边界无法自行验证的部分。
> 每完成一项，把它移到「已完成」或直接删除，并注明日期。
> 项目入口与工作边界见 `index.md`。

---

## A. 待接入的功能

### A1. 询盘表单（弹窗）
- **现状**：`SiteChrome.astro` 中的 `<dialog id="quote-dialog">` 只有标题栏与占位文字；页脚 `Get a Quote` 点击后 `showModal()`，无 JS 时回落到 `/contact/`。
- **待做**：新建一个独立的 `.astro` 表单文件（用户已说明会自己做），替换 `quote-dialog-body` 内的占位段落。
- **注意**：弹窗开合逻辑已经在 `SiteChrome.astro` 的 `<script>` 里，表单组件只需提供 DOM，不要重复绑定关闭事件；若要支持提交成功提示，再与 `ContactSection.astro` 的 toast 逻辑对齐。

### A2. 真实联系方式
- `src/data/site.ts` 中 `siteMeta.whatsapp` 仍是占位号 `8613800000000`，上线前必须换成真实号码。
- 页脚 `Email Us` 仍是 `mailto:hello@example.com`，待替换。
- 页脚原「Replace with your business address」已按用户要求删除，如需恢复要重新确认文案。

### A3. 客户证言数据
- `src/data/site.ts` 的 `testimonials` 四条（Nordik Outdoor Guild / Baltic Trail Series / Apex Maritime Heritage / Atelier Moderne Paris）**全部是参考稿占位内容**，客户名、国家、订单量、引语、姓名职位都需换成真实且已获授权的内容。
- 尤其注意：引语中出现了具体公差数字（如 0.25mm、12,000 pcs），未经客户确认不能对外发布。

---

## B. 待投放的素材

- 首页所有产品图、案例图、关于/流程背景图目前走 `media.ts` 的 `PREVIEW_IMG`（Pexels 网络预览图），`USE_PREVIEW = true`。换成自己的图：`public/images/` 按 `assetManifest` 文件名投放，再把 `USE_PREVIEW` 改为 `false`。
- ~~`public/videos/metal-craft-hero.webm` 待投放~~ **已投放（2026-12-08）**：从 MP4 用 ffmpeg 转码为 VP9（1920×1080 / 30fps / 13.8s / 2.2MB，无音轨），MP4 保留作回退。
- 首屏两张图片已由 `src/assets/Home/` 的本地 WebP 优化，不在此列。
- 新版产品主推图建议 **7:5 横构图**（原四宫格 4:5 竖构图不适合圆形纪念币），侧卡图占卡片宽度 46%、高度约 170px。换图时按这个裁切准备素材。

---

## C. 数据与文案待确认

- `src/data/site.ts` 的 `flagshipSpecs`（TYPE / FINISH / RELIEF / SIZE / SAMPLE）为示意值，`SIZE: 20–70 mm` 等需按实际产能确认。
- 页脚法务文案中的公司主体「CM Crafts & Gifts」、商标声明、版权担保条款需法务确认。文案当前排成两行居中，字数变化后要重新检查行数与分隔线对齐。
- `contact.astro` 页面里仍有 `MOQ [XXX]` 一类占位文案（不在本次首页改动范围内）。
- `resources.astro` 的 PDF 与技术指南为待投放占位。

---

## D. 技术债 / 清理

- `src/styles/global.css` 中旧版四宫格产品样式（`#home .product-*` 约 300 行）已无对应 DOM，成为死样式；`atelier` / `faq` / `.finish-*` / `.coin-*` 约 400 行同理。不影响运行，可在确认后统一清理。
- ~~首页之外的页面色板未统一~~ **已完成（2026-12-08）**：全站字体/字号/变量已统一到 `global.css :root` 的 `--color-*` / `--font-*` / `--fs-*` / `--layout-*` token，子页暖金用 `-warm` 后缀；各页本地 token 定义已删除。
- 顶部浮动按钮 `whatsappHref` 由 `siteMeta.whatsapp` 生成，占位号会导致 `wa.me` 提示号码无效。
- **悬浮滚动条（`.overlay-scrollbar-thumb`）可优化项（2026-12-08 记录，非阻塞）**：
  1. 滑块目前常显（`render()` 无条件加 `.is-visible`），CSS 虽有 `opacity` 过渡但未做 idle 淡出；若要 macOS 风格「滚动时出现、停止后淡出」，需加 idle timer。
  2. `ResizeObserver` 只 observe `html`/`body` 的尺寸，图片懒加载等动态内容可能不触发，滑块长度会短暂不准（`scroll` 事件兜底刷新，影响小）。
  3. 滑块 `::before` 把热区扩到 12px，理论上可能遮挡右边缘 12px 内的按钮点击；当前页面右侧无交互元素，影响可忽略。

---

## E. 验证缺口（受工作边界限制）

- 按 `index.md` 约定，不读写 `.astro/`、`dist/`、`node_modules/`，因此**未运行** `npm run build` / `npm run check`。
- 已用本机 Chrome headless 截图验证的：顶部导航当前页高亮、页脚字号与三栏等距、底部横线位置与两行居中文案、首页产品区与评价控制台结构。
- **未验证**：真机移动端（仅桌面视口 1440 / 980 / 640 断点的样式推断）、长时间滚动动画、表单实际提交、跨浏览器（Safari / Firefox）。

---

## 已完成（本轮）

- 删除首页 Material Lab 与 FAQ 两个模块及其脚本。
- 首页产品区重构为「主推位 + 参数矩阵 + 右侧三卡」，去掉序号与箭头。
- 自定义滚动条（石墨细轨 + 椭圆钛银滑块），WebKit 与 Firefox 双路径。
- 页脚法务文案、产品双列、右侧三栏等宽等距、品牌链接整体 hover 变暗。
- 顶部导航当前页高亮与字号调整。
- 评价控制台（模块 01 适配版）加入首页联系区上方；修复 sticky 流程区遮挡后续区块的层叠问题。
- 验证方式改为浏览器真实滚动截图（不注入状态类、不隐藏节点）。
- 首页统一为单一画布 `--hm-canvas:#0b0e12`；sticky 舞台收进 `.story-wrap`；关于→流程、流程→案例均为渐变过渡。
