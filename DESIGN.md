---
name: SIARETE
description: Quiet Precision — custom metalwork, samples and workshop
colors:
  accent-bronze: "#705331"
  accent-bronze-light: "#d1b789"
  pewter-canvas: "#f8f8f6"
  aluminum-band: "#eaeae6"
  specimen-plate: "#ffffff"
  plate-hover: "#f1f4f8"
  carbon-ink: "#202624"
  graphite-muted: "#464b48"
  steel-meta: "#62635f"
  foundry-dark: "#14171c"
  dark-ink: "#f4f6f8"
  hairline: "rgba(17, 19, 23, 0.11)"
typography:
  display:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "clamp(36px, 4.75vw, 72px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "clamp(28px, 3.55vw, 56px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Space Grotesk, Space Grotesk Fallback, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 500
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
  control: "2px"
spacing:
  section-desktop: "132px"
  section-mobile: "72px"
  container-max: "1400px"
  gutter-desktop: "50px"
  gutter-mobile: "20px"
components:
  button-primary:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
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

# SIARETE 设计规范

## 设计目标

首页和 Products 以专业定制为主题，突出品类差异与交付过程。资源、新闻和联系页延续 Quiet Precision。先让访客看清物件及其做法，再决定是否索样或询价。保留首页视频序幕、原页脚和 About Us 暗房叙事。子路由详情页沿用原系统。

## 视觉层级

- 首页正文统一白底，以留白、图幅和对齐关系区分模块。产品总览沿用连续白底，细框收拢相关图文。深色用于主要操作，保持产品原色。其他浅色页采用瓷白、浅灰、炭黑和少量氧化铜色。铜色集中用于选中标识、线稿、链接和工艺示意。深色大面积只用于有明确内容的部分，如车间全景和工艺手册封面。
- 自托管 Space Grotesk 500 用于标题，Inter 用于正文与操作，DM Mono 仅用于编号等少量短数据。首屏视频保留原来的大写字与字号。
- 页面标题用 `--type-object` 或 `--type-name`，栏目与品名用 `--type-name`，项目标题与引语用 `--type-reading`。页面、组件只使用 `--type-*`、`--color-*`，取值见 `global.css`。
- 版心最宽 1400px，宽屏边距 50px，中屏 30px，手机 20px。首页和产品总览段距 `--flow: clamp(62px,7vw,112px)`，其他浅色页 `--breath: clamp(72px,9.2vw,154px)`。主操作 2px 圆角，次操作使用文字与箭头。分隔线用于选择、表单和规格关系。

## 图片与装饰

1. 使用矩形图幅，禁用照片圆形蒙版、切角和悬停放大裁边。产品总览的主图、缩略图、工艺和包装图满幅铺放，主体靠中。整张电镀对照图和详情页规格图按原比例显示，核对细绳、扣件和包装边缘。
2. 首页的橱窗、项目、车间、流程、评价和询价按场景构图，允许 `cover` 满幅裁切。产品总览的贯穿底片同为 `cover` 满幅：镜头随品类 stage 推拉，聚光斑在非文字侧移动，主体须落在聚光区、避开交替出现的玻璃舱室；手机端取消镜头推拉并改为常规图幅。换图时按 [INDEX.md](INDEX.md) 预留文案区与安全区，先调构图和焦点，避免灰边与关键部位截断。
3. Hero 占一屏，滚动时从两侧露出白色留白，在半屏处收至橱窗宽度，标题和轮播点随之向内移动。减少动态时画面保持全宽。导航从透明转为半透明深底，橱窗接近顶栏时转浅灰，字形和水平位置不变。
4. 橱窗前四张卡片保留小内边距，用细框把品名、工艺和图片收为一体。第五张是约 15% 宽的深色目录入口，窄屏独占一行。抽屉展开时整行保持等高。
5. 定制示范从左到右按 2:3:5 展示设计参考、工艺近景和成品，三图合计占版心宽度的 80%。设计参考用稿纸阴影，工艺图用取景角标，两段弧线按顺序绘制。手机前两张并排，成品置于下一行。减少动态时直接显示连线。正式素材应对应同一设计的不同阶段。
6. 案例用窄缝与共享外框归为一组，重要主体避开图上文字。车间全景和数据栏共框，流程编号和连线放在照片下方。评价图文同框，引用符号与原文分离。询价用两张样品照轻叠，三个按钮等高，主操作实心、其余描边。

## 页面与交互

- 首页从品类到定制示范、项目、车间、四步流程、评价和询价。切换时保持相邻控件稳定，买家评价手动切换。视频以外不增加自动轮播或滚动劫持。
- 产品总览与工厂页共用一镜到底暗房机制：一张 sticky 贯穿全视口底片随滚动做镜头推拉、聚光横移与双帧叠化（新帧写入副层淡入后提升主帧，无硬跳切），聚光斑始终落在玻璃舱室的反侧照亮底片主体、文字压暗部，15 个 stage 依次经过——开场文案窗口、八个品类（底片切换为对应本地成品照，玻璃舱室交替左右并位于聚光反侧，含编号/标题/描述/工艺行/规格行/详情直链，悬停联动镜头推近）、工艺舱纵列选择、电镀对照图作 contain 底片检视、效果列表检视单图、七款包装双排、采购问答与页末询价。右侧六章锚点轨随滚动高亮，每 stage 一条固定 HUD 读数与准星，编号与六章轨一致；1120px 以下隐藏侧轨、760px 以下隐藏 HUD。延续车间横幅、邮件与 WhatsApp，`prefers-reduced-motion` 下退化为静态底片与舱室。
- 工艺舱内纵列选择、样图与说明并排，选择器悬停联动镜头推近；窄屏样图随选择器纵向排列。软硬珐琅可展开并排比较。电镀对照图作为该 stage 的 contain 底片在亮斑中检视，舱内保留电镀名列表、索取入口与指南直链；图加载失败自动回退产品底片并显示索取提示。五种附加效果改为列表 + 单图检视，支持键盘切换，无放大查看。包装图按 4:3 排列，12 列栅格上排三种礼盒、下排四种其他包装，图下左对齐名称。手机双列，末项横排。七款均直接可见。
- 包装后、采购问答前展示首页车间横幅与工厂入口。四项产能数据仅在首页出现。页末保留邮件与 WhatsApp，接收地址已配置且脚本可用时显示只需邮箱和项目描述的询价表单。
- 资源页按工艺问题查阅，文件可以跨分类选择。新闻以事件日期组织。联系页先写需求，再展开可选规格。表单起草和真实发送的状态必须区分。
- 窄屏在浅色导航内安放 WhatsApp 与回顶入口，避免覆盖图片和文字。菜单展开时隐藏这两个入口。所有页面保留键盘焦点，遵守减少动态偏好。实拍验收须在实际图片上检查正文和导航对比度。

## 本轮参考与边界

参考页面的信息组织和用户任务，未引入外部品牌素材或代码。

- [PinMart 定制徽章](https://www.pinmart.com/custom-pins/) 把工艺选择与软硬珐琅的触感差异放在购买路径中。对应本站的双样对照与工艺专题链接。
- [Vitsœ 606](https://www.vitsoe.com/gb/606) 将产品图、结构、购买与协作步骤拆开。对应本站的品类选择、工艺比较和下单流程。
- [The Royal Mint 制章问答](https://www.royalmint.com/stories/collect/a-badge-of-honour-our-pride-in-making-medals-at-the-royal-mint/) 以问题解释设计决定和工艺变化。对应本站的指南目录与询价前问答。

## 验收

在 320、375、390、768、1024、1280、1440px 逐页检查页面宽度、导航、字重、标题换行和图片容器。使用 640×390 与 360×540 四角带标记的测试图覆盖实物图位，完整图位核查四角，满幅图位核查裁切、焦点和文字对比。再检查实拍图，验证工艺与附加效果图片、整张电镀图、双页菜单、页内询盘提交与焦点。浏览器模拟与测试图检查不能代替真机与实拍验收。
