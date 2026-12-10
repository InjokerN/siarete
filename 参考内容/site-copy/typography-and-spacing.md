# 字体、字号与模块间距规范

## 定义位置与维护规则

- **唯一来源**：`src/styles/global.css` 的 `DESIGN TOKENS`（`:root`）。
- **断点**：`640px` 为移动端分界（`max-width: 640px` 覆盖变量值）；另有 `1024px`、`768px` 只调整导航与首屏留白。
- **页面写法**：页面里一律引用 `var(--fs-*)` / `var(--section-*)`，不写裸 `font-size` / `margin` 数值。
- **例外规则**：页面确有设计差异时，只允许覆盖变量值（如 `--fs-hero: clamp(...)`），并须在 `PAGE_INDEX.md` 5.6 登记理由。移动端只切换同一批变量的值，不另建体系、不另写选择器。

## 一、字体家族

自托管字体（`@font-face`，`font-display: swap`）：

| 字体 | 字重范围 | 文件 |
| --- | --- | --- |
| Space Grotesk | 400、600 | `space-grotesk-v22-latin-regular.woff2` / `space-grotesk-v22-latin-600.woff2` |
| Inter | 100–900（可变） | `inter-variable.woff2` |
| Source Serif 4 | 200–900（可变，含 italic） | `source-serif-4-variable.woff2` / `source-serif-4-variable-italic.woff2` |

语义变量：

- `--font-display`：`"Space Grotesk", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- `--font-body`：`"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- `--font-serif`：`"Source Serif 4", Georgia, "Times New Roman", serif`

应用方式：

- `body` 使用 `--font-body`，`line-height: 1.6`，开启 `-webkit-font-smoothing: antialiased` / `-moz-osx-font-smoothing: grayscale`。
- 标题、品牌标识、按钮等按设计角色使用 `--font-display`；长文强调/斜体使用 `--font-serif`。
- `BaseLayout.astro` 在 `<head>` 预加载 Space Grotesk 600 与 Inter variable 两个字体文件。

## 二、字号刻度（8 档，全站唯一）

| Token | 用途 | 桌面 | 移动端（≤640px） |
| --- | --- | --- | --- |
| `--fs-micro` | 微标签：kicker / 卡片标签 / 序号 / meta / 页脚 | 11px | 11px |
| `--fs-note` | 辅助信息：按钮 / 表单标签 / 图注 / 小导航 / 链接 | 13px | 13px |
| `--fs-body` | 正文：段落 / 导航 / 卡片正文 | 15px | 13px |
| `--fs-lead` | 导语：hero 副标题 / 板块导语 / 长文正文 | 17px | 15px |
| `--fs-card` | 卡片标题 / 条目标题 / 引用 | 22px | 15px |
| `--fs-sub` | 小节标题 / 大卡标题 / 统计数字 | 28px | 18px |
| `--fs-section` | 板块 h2 | `clamp(30px, 3.1vw, 44px)` | 25px |
| `--fs-hero` | 各页 h1 | `clamp(40px, 5vw, 72px)` | `clamp(32px, 9vw, 44px)` |

说明：

- 顶部两档用 `clamp()`，因为桌面横跨 641–2560px，写死会在中段压字。
- 移动端实际落地只有 **11 / 13 / 15 / 18 / 25** 五档（相邻档位合并）。
- 例外：移动端表格数值 `--section-text-table-value-size: 16px`（数据要比正文大）。

旧名别名（兼容移动端既有 600+ 处声明，不要删除）：

| 别名 | 桌面指向 | 移动端指向 |
| --- | --- | --- |
| `--fs-xs` | `--fs-micro` | `--fs-micro` |
| `--fs-sm` | `--fs-note` | `--fs-note` |
| `--fs-md` | `--fs-body` | `--fs-card` |
| `--fs-lg` | `--fs-section` | `--fs-section` |
| `--fs-h3` | `--fs-sub` | `--fs-sub` |

> ⚠️ `--fs-md` 同名不同义：桌面指 body(15)，移动指 card(15)。L3 卡片标题在桌面必须用 `--fs-card`，误用 `--fs-md` 会把 22px 压成 15px。

## 三、板块标题组（Section typography）

除 hero 外，金色小标题 `.kicker` / 黑色大标题 `h2` / 灰色小标题 `.section-intro` 的尺寸与间距由此组变量控制，各页禁止再手写数值。

| 变量 | 用途 | 桌面 | 移动端 |
| --- | --- | --- | --- |
| `--section-pad` | 板块上下留白 | 46px | 26px |
| `--section-top-gap` | 标题组上方/标题与内容间距 | 26px | 15px |
| `--section-intro-gap` | 导语与标题的间距 | 0px | 8px |
| `--section-kicker-size` | 小标题字号 | `--fs-micro` | `--fs-xs` |
| `--section-kicker-gap` | 小标题间距 | 8px | 5px |
| `--section-title-size` | h2 字号 | `--fs-section` | `--fs-lg` |
| `--section-title-leading` | h2 行高 | 1.06 | 1.12 |
| `--section-intro-size` | 导语字号 | `--fs-body` | `--fs-sm` |
| `--section-intro-leading` | 导语行高 | 1.6 | 1.55 |

## 四、叙述块与长文（B1）

二级页「kicker + h2 + 整段正文」的主体文字变量；长文族（新闻详情 / 案例 / 指南）正文走 `--fs-lead`，不使用此组。

| 变量 | 桌面 | 移动端 |
| --- | --- | --- |
| `--section-body-size` | `--fs-body` | 同（随 token 变为 13px） |
| `--section-body-leading` | 1.7 | 1.7 |
| `--section-body-top-gap` | 20px | 16px |
| `--section-body-max-width` | 760px | 同 |

## 五、模块内部间距（L3）

管理「标题组之后的内容本体」：图文卡片、步骤列表、文字表格。取值原则：桌面间距比移动端宽 1.5–2 倍；字号只引用角色 token；行高反向收紧（字号越大行高越小）。

| 变量 | 用途 | 桌面 | 移动端 |
| --- | --- | --- | --- |
| `--section-image-grid-gap` | 图文卡片网格间距 | 16px | 8px |
| `--section-image-text-gap` | 图文并列间距 | 20px | 10px |
| `--section-image-stack-gap` | 图文堆叠间距 | 16px | 16px |
| `--section-image-title-size` | 卡内标题字号 | `--fs-card`(22px) | `--fs-md`(15px) |
| `--section-image-title-leading` | 卡内标题行高 | 1.15 | 1.2 |
| `--section-image-title-gap` | 卡内标题间距 | 8px | 4px |
| `--section-image-copy-size` | 卡内正文字号 | `--fs-body` | `--fs-sm` |
| `--section-image-copy-leading` | 卡内正文行高 | 1.6 | 1.45 |
| `--section-image-copy-bottom-gap` | 卡内正文底部间距 | 16px | 6px |
| `--section-image-step-title-size` | 步骤标题字号 | `--fs-card` | `--fs-md` |
| `--section-image-step-title-gap` | 步骤标题间距 | 6px | 3px |
| `--section-image-step-copy-size` | 步骤正文字号 | `--fs-body` | `--fs-sm` |
| `--section-image-step-copy-leading` | 步骤正文行高 | 1.6 | 1.5 |
| `--section-image-secondary-size` | 次级信息字号 | `--fs-micro` | `--fs-xs` |
| `--section-text-table-gap` | 文字表格间距 | 24px | 10px |
| `--section-table-cell-padding` | 单元格内边距 | 14px 12px | 9px 8px |
| `--section-text-table-value-size` | 表格数值字号 | `--fs-card` | 16px（例外） |
| `--section-text-table-label-size` | 表格标签字号 | `--fs-micro` | `--fs-xs` |
| `--section-text-table-label-gap` | 表格标签间距 | 4px | 4px |

## 六、布局宽度与首屏偏移

| 变量 | 桌面 | 768px 以下 | 1024px 以下 |
| --- | --- | --- | --- |
| `--container-width` | `min(1240px, 92%)` | 同 | 同 |
| `--nav-h`（固定导航栏高度） | 82px | 64px | 82px |
| `--hero-gap`（导航底边到首屏内容顶边） | 32px | 24px | 28px |

统一写法（所有页面首屏区块）：

```css
padding-top: calc(var(--nav-h) + var(--hero-gap));
```

锚点定位统一写法：

```css
scroll-margin-top: calc(var(--nav-h) + 24px);
```

## 七、模块间距的实际落地方式

- **常规板块**：各页面在自己的 `<style>` 中写 `.section { padding: var(--section-pad) 0; }`（桌面 46px / 移动 26px），例如 `products/index.astro`、`resources.astro`、三个项目案例页。
- **产品详情页**：`ProductDetailLayout.astro` 采用「仅底部留白」结构——`padding-bottom: var(--section-pad)`，不套上下对称写法，避免相邻板块间距翻倍。
- **标题组间距**：`margin-bottom: var(--section-top-gap)`；导语位置用 `calc(var(--section-intro-gap) - var(--section-top-gap))` 做微调。
- **联系区与页脚**（`BaseLayout.astro`，固定值、不走 token）：`.contact` 桌面 `padding: 30px 6%`、≤640px `22px 18px`；`.footer` `padding: 20px 6%`。
- **全局 Reset**：`*` 统一 `margin: 0; padding: 0; box-sizing: border-box`，因此所有间距都由上述变量显式给出。

## 八、页面级例外（仅两处）

| 页面 | 文件 | 覆盖值 |
| --- | --- | --- |
| 产品目录 `/products` | `src/pages/products/index.astro` | `--fs-hero: clamp(44px, 6vw, 88px)` |
| 钥匙扣 `/products/keychains` | `src/pages/products/keychains.astro` | `--fs-hero: clamp(30px, 3vw, 43px)` |

其余页面均使用全局 `--fs-hero`，未覆盖任何字号或间距变量。

## 九、关联 token（非本主题，供对照）

- 圆角：`--radius-sm: 9px` / `md: 12px` / `lg: 15px` / `pill: 999px`
- 阴影：`--shadow-sm: 0 2px 8px rgba(0,0,0,.04)` / `--shadow-panel: 0 30px 80px rgba(43,35,25,.13)`
- 动效：`--ease-out: 0.25s ease` / `--ease-slow: 0.55s cubic-bezier(.22,1,.36,1)`
- `prefers-reduced-motion: reduce` 时关闭平滑滚动并把动画/过渡压到 0.01ms
