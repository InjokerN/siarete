---
name: SIARETE
description: Precision custom metal manufacturing — industrial pewter & antique bronze design system
colors:
  accent-bronze: "#6e522e"
  accent-bronze-light: "#d1b789"
  pewter-canvas: "#d9dce0"
  aluminum-band: "#cfd3d8"
  specimen-plate: "#e6e8eb"
  plate-hover: "#eff1f3"
  carbon-ink: "#141619"
  graphite-muted: "#434952"
  steel-meta: "#525a65"
  foundry-dark: "#1c2026"
  dark-ink: "#f4f6f8"
  hairline: "rgba(20, 22, 25, 0.13)"
typography:
  display:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "clamp(42px, 6.2vw, 84px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "clamp(28px, 3.8vw, 48px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Inter, Inter Fallback, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Inter, Inter Fallback, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "DM Mono, DM Mono Fallback, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  pill: "999px"
spacing:
  section-desktop: "128px"
  section-mobile: "76px"
  container-max: "1400px"
  gutter-desktop: "50px"
  gutter-mobile: "20px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent-bronze}"
    textColor: "{colors.dark-ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  input-field:
    backgroundColor: "{colors.specimen-plate}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.none}"
    padding: "14px 16px"
---

# Design System: SIARETE

## Overview

**Creative North Star: "The Precision Foundry Inspection Table"（精密铸造检验台）**

SIARETE 的视觉世界取材自精密铸币与金属加工检验台：以冷调氧化铝浅锡灰（`#d9dce0` / `#cfd3d8`）作为全站画布，以深碳墨（`#141619`）承载主阅读层级，以哑光古铜（`#6e522e`）作为稀缺的工艺聚焦色，并用暗调铸造摄影与首屏视频序幕（`#1c2026`）建立金属立体光影张力。

**Key Characteristics:**
- **浅锡灰工业展陈为主调**：摒弃同质化“黑底金字”模板，全站（含顶栏滚动态、浮动工具与 Phase 2 二级页面）统一在工业浅锡灰系统内呼吸。
- **首屏纯视觉钩子（Pure-Hook Hero）**：首屏不放任何 CTA 按钮或滚动按钮，靠视频、金属微距摄影与字重反差自然吸引访客向下浏览，在高意向节点（产品档案、页面底部询盘）克制投放行动入口。
- **克制的仪器感与交互差异化**：不同板块绝不重复同一套交互逻辑——`ProductGrid` 采用 4+1 横向手风琴工艺走廊（4 个主力品类竖向窄条悬停/点击横向展开看大图与完整材质参数 + 第 5 张 `VIEW ALL PRODUCTS` 直达 `/products/`），`#work` 采用滚动联动的吸顶光学检视台（`clip-path` 机械光圈切图），`TestimonialConsole` 采用滚动堆叠卡片，中间以开放式图文与无围框 5 步细线轨拉开节奏。

## Colors

整体采用**克制单重点色策略（Restrained + 1 Accent）**：90% 以上面积由中性锡灰与深碳墨主导，古铜色仅在关键激活态与焦点节点出现。

### Primary
- **Matte Antique Bronze** (`#6e522e`): 浅锡灰背景上的主强调色，用于激活指示条、关键步骤标记、主要按钮 hover 态与焦点装饰。
- **Brushed Warm Bronze** (`#d1b789`): 仅限暗调序幕（Hero）与深色媒体视窗内部的高光点缀，避免深底上 `#6e522e` 对比度不足。

### Neutral
- **Pewter Canvas** (`#d9dce0`): 全站主体连续画布底色。
- **Brushed Aluminum Band** (`#cfd3d8`): 页脚底色（`#home .footer`）与部分次级面板基底；首页正文全段保持统一的 `#d9dce0` 浅锡灰连续画布，不以深浅色带切割正文区块。
- **Specimen Plate** (`#e6e8eb`) / **Plate Hover** (`#eff1f3`): 可交互控制台、标本卡与表单输入框的抬升面。
- **Carbon Ink** (`#141619`): 一级标题、主正文与实心主按钮底色。
- **Graphite Muted** (`#434952`): 段落说明与次级正文（满足浅灰底 WCAG AA 对比度）。
- **Steel Meta** (`#525a65`): 技术规格标签与辅助信息，严禁使用更低对比度的浅灰小字。
- **Foundry Dark** (`#1c2026`) / **Dark Ink** (`#f4f6f8`): 专用于首屏 Hero 序幕与产品视窗媒体框的深色舞台，烘托金属质感。
- **Structural Hairline** (`rgba(20, 22, 25, 0.13)`): 仪器界面内部必要的 `1px` 分割线。

**The One-Accent Rule.** 古铜强调色在任意一屏内的视觉占比不超过 10%；它的克制本身就是高级感来源。

**The Unified Light-Chrome Rule.** 一旦访客滚离暗调 Hero 序幕，顶部导航栏、移动端抽屉菜单、右下角浮动按钮与页脚必须全部归属于浅锡灰（`#d9dce0` / `#cfd3d8` + `#141619`）体系，不再保留深炭黑顶栏或深黑浮块悬浮于浅色页面之上。

**The Whole-Site Token Rule.** 所有颜色必须定义在 `src/styles/global.css :root` 的两层 Token 中，禁止在页面内部编写裸十六进制色值，确保 5 个二级页面直接继承同一套设计语言。

**The Unified Light-Surface Rule（Phase 2 全站落地）.** 浅锡灰体系不再局限于首页：`BaseLayout` 的 `surface="pewter"` 在 `<body>` 输出 `body.surface-pewter`，首页与 5 个二级页面统一开启。`global.css` 中原本 `#home` 作用域的全部浅色外壳规则已迁移为 `.surface-pewter`，并在该作用域把二级页遗留的 `--color-*-warm` 与旧深色 palette 别名一次性重映射到首页语义层（如 `--color-bg-warm → --color-canvas`、`--palette-17191c → --color-plate`），因此二级页内联样式无需逐条改写即继承同一色彩语言。各二级页 `<style>` 末尾的「Phase 2 覆盖层」只处理结构性差异：Hero 暗调序幕内的浅色文字、图片暗底说明文字、CTA 浅色收口、墨黑主按钮 hover 古铜、eyebrow 去装饰横线与字号收敛。二级页 Hero 与首页一致保留暗调序幕，滚出 Hero 后顶栏/抽屉/浮动按钮/页脚全部为浅锡灰。

## Typography

全站统一使用三款自托管开源字体（`Space Grotesk` / `Inter` / `DM Mono`），并在 `BaseLayout.astro` 预加载且配置度量匹配 Fallback，杜绝 FOUT 布局跳动。

**Character:** 展示标题紧凑、几何硬朗，正文理性克制，等宽字体严格限定于真实金属参数与技术规格。

### Hierarchy
- **Display** (700, `clamp(42px, 6.2vw, 84px)`, line-height `0.98`, letter-spacing `-0.035em`): 专用于首屏 Hero 主标题。
- **Headline** (600, `clamp(28px, 3.8vw, 48px)`, line-height `1.08`, letter-spacing `-0.028em`): 板块主标题，减少无意义的强制双行拆词与固定模板。
- **Title** (600, `22px`, line-height `1.25`, letter-spacing `-0.015em`): 产品名称、案例标题、步骤标题。
- **Lead** (400, `17px`, line-height `1.65`): 关键导语与品牌定位陈述。
- **Body** (400, `15px`, line-height `1.7`, max-width `65ch`): 全站标准正文与描述（从旧版 `13px` 抬升至 `15px`）。
- **Label / Mono** (500, `12px`, line-height `1.4`, letter-spacing `0.08em`): 仅用于真实规格、尺寸、公差、日期与导航标签。

**The 12px Floor Rule.** 全站最小可阅读字号（含 `DM Mono` 规格与页脚法务信息）不得低于 `12px`，彻底废除 `10px` 与 `11px` 过小标签。

**The Earned-Mono Rule.** `DM Mono` 只用于承载真实技术参数（如 `20–70 mm`、`0.25mm`、阶段编号），不再用作每个板块头部的装饰性 ALL-CAPS Eyebrow 模板。

## Layout

采用 `1400px` 最大版心（由 `global.css :root --layout-max` 唯一管理，`--layout-edge` 亦引用该变量；桌面左右留白 `50px` 或自适应居中，移动端 `20px`），以宽松纵向节奏（桌面段间距 `128px` / 移动端 `76px`）为主，让**无边框开放叙事区**与**精密结构化展陈区**交替出现，避免连续矩形盒子堆叠。

**首页 6 段精简结构（Phase 1 目标架构）：**
1. **Hero（`100dvh` 纯视觉序幕）**：视频 + 金属微距图轮播，仅留简洁标题、极简轮播点，无 CTA、无滚动按钮。轮播点是**功能性控件**：三个 `18×10px` 矩形（激活态 `34px` 古铜）必须全部清晰可见，非激活态用 `--palette-a-ffffff-32`，透明伪元素把垂直点击热区扩至 `44px`；严禁用未定义色值 token 或用旋转造型削弱可发现性。主标题固定 `Display` 级（700 / `clamp(42px,6.2vw,84px)` / `-0.035em`）+ 左侧 `2px` 古铜游标，不得以"去装饰"为由下调字号或字重。
2. **Products（`ProductGrid` 4+1 横向手风琴工艺走廊）**：4 个主力品类（奖牌、挑战币、珐琅徽章、钥匙扣）以竖向窄条并列，悬停或点击横向展开为器物大图 + 材质/MOQ/交期/工艺档案（内部锁定 `--pg-open-w` 宽度配合外层 `overflow: hidden`，消除重排抖动），第 5 张常驻 `VIEW ALL PRODUCTS` 直达 `/products/`。
3. **Craft & Process（工坊能力与 5 步定制流程融合）**：删除重叠的 4 格能力方框；上半开放式不对称图文（视差工坊图 + 核心制造观），下半采用无围框水平细线步骤轨。
4. **Selected Work（`#work` 吸顶光学检视台）**：左侧暗房光学检视窗（带毫米标尺、十字准星与 `clip-path` 机械光圈切图）与右侧单张规格卡等高（约 `344px`）并随滚动吸顶联动，右侧 3 张工单紧密衔接无多余留白；移动端退化为行内单图工单。
5. **Proof（`TestimonialConsole` 客户证言控制台）**：安静的高信任双栏收敛区，衔接至底部转化。
6. **Contact & Footer（`ContactSection` 询盘收口 + 浅色一体化页脚）**：全站最核心的转化按钮落点；页脚与右下角浮动按钮保留充足底部避让空间，杜绝遮挡法务声明。

**The Pure-Hook Hero Rule.** 首屏不得放置任何行动按钮或“向下滚动”引导按钮；视觉质感与节奏本身决定访客是否继续浏览。

**The No-Adjacent-Boxes Rule.** 两个相邻板块禁止同时采用“全边框矩形网格”结构；开放留白区与仪器化容器必须交替编排。

## Elevation & Depth

以**连续画布与细线结构分层（Continuous Canvas + Hairline Layering）**为主、投影为辅：首页正文通篇使用单一 `#d9dce0` 浅锡灰画布，局部卡片/控制台使用抬升面板（`#e6e8eb`），页脚使用 `#cfd3d8` 收底，不使用厚重阴影；仅浮动的 `.fab` 工具按钮、模态弹窗与主按钮 hover 时允许克制的环境投影（如 `0 6px 18px rgba(20, 22, 25, 0.14)`）。

## Shapes

坚持**建筑级直角（`0px` radius）**作为全站容器、按钮、输入框与卡片的唯一几何语言，呼应精密金属冲压与切削工艺；圆形/胶囊形（`999px`）严格保留给物理指示器（金属镀层色板圆点、滚动条滑块）。

## Components

- **Navigation（`SiteChrome.astro`）**：首屏顶部透明白字，保持纯视觉序幕的高级感；滚出 Hero 后切换为**抬升标本板（Specimen Plate Header）**——浅铝抬升面（`--color-plate` `#e6e8eb`）配顶边白色高光、底边 `2px` 哑光古铜游标线、品牌 `CM` 左侧 `3px` 古铜零位游标与克制环境投影（`0 6px 18px rgba(20,22,25,.14)`），深碳墨文字。区分度来自明度差 + 实体感 + 签名色，不再依赖与画布同色的半透明叠加与 1px 灰线。移动端抽屉菜单同步切换为浅锡灰高对比面板。
- **Floating Actions & Footer（`SiteChrome.astro`）**：右下角 `.fab-stack` 改用浅锡灰抬升面（`#e6e8eb` + `1px` 细边框 + `#141619` 图标），彻底消除深黑方块悬浮与底部遮挡——移动端页脚 `CONTACT` 列恢复左对齐，`.footer-bottom` 预留足够底距或避让空间防止 `.fab-stack` 压盖法务文案。
- **Buttons（恰当节点克制投放）**：
  - 主按钮：实心深碳墨（`#141619`）配浅色字，hover 转哑光古铜（`#6e522e`），`0px` 直角，集中用于 `ContactSection` 表单提交及标本台主入口。
  - 次按钮：透明底 + `1px` 细边描边，用于辅助跳转（如标本台内前往全产品目录）。
- **Horizontal Accordion Corridor（`ProductGrid.astro`）**：0px 建筑直角 4+1 横向手风琴工艺走廊（`--color-canvas` / `--color-plate` + `1px` `--color-hairline` 分隔）：桌面端恒定高度 `480px`，展开态锁定 `--pg-open-w` 目标宽度配合外层 `overflow: hidden` 实现零折行抖动，第 5 张 `--color-band` `VIEW ALL PRODUCTS` 卡片克制描边收口并直达 `/products/`。

## Do's and Don'ts

### Do:
- **Do** 严格遵守首屏“零按钮”原则，让作品与工艺画面直接建立第一眼吸引力。
- **Do** 在 `ContactSection` 表单提交与 `ProductGrid` 探索节点提供清晰、克制的按钮。
- **Do** 统一顶栏滚动态、移动端菜单与 `.fab-stack` 为浅锡灰工业体系，并确保页脚底部在 `390px` 视口下不被浮动按钮遮挡。
- **Do** 将所有复用色彩、字号与间距收敛到 `src/styles/global.css :root` 的两层 Token 中。

### Don'ts:
- **Don't** 在 Hero 与产品区之间加入模板化的横向 Ticker 跑马灯。
- **Don't** 在多个板块底部重复堆叠一模一样的 `.section-end` 导流横条。
- **Don't** 对每个板块强行套用相同的 `圆点 + ALL-CAPS eyebrow + 双行标题 + 右侧短评` 公式与连续 `1px` 框墙。
- **功能性控件 vs 装饰的边界**：轮播点、切换 Tab、表单字段、导航是控件，必须保证可见性与可点击性（热区 ≥44px）；十字准星、CAM 编号、公差读数、VERIFIED 标签是装饰，可删。"去杂志味"只删装饰，不得削弱控件的视觉重量或把标题字号当作"装饰"一并缩小。
- **板块标题权重**：`.section-heading h2` / `.about-text h2` / `.contact h2` 固定 `Headline` 级（600 / `--type-section-title` / `-0.028em`），与图文两栏中的图片保持视觉平衡；下调到 `Title` 级会造成"图重文轻、头重脚轻"。
- **目录索引带层级**：`.pa-index` 中品类清单是主体内容（正文级字号 + `--color-ink`），`MORE CUSTOM LINES · 08+` 是次级注记（`--type-meta` + `--color-ink-meta`），`ALL PRODUCTS` 是三级 CTA（描边透明，hover 才填充墨黑）。禁止"标签与 CTA 比内容更重"的层级倒置。
- **Don't** 使用低于 `12px` 的文字或未经 Token 化的裸色值/裸字号；不要在二级页面局部覆盖 `--font-*`。
