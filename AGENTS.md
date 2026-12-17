# AGENTS.md — SIARETE 商业独立站工作规范

> 进入 `e:\SIARETE` 工作区的 AI 代理：每次新对话先完整读取本文件，再按需查阅 [INDEX.md](INDEX.md)（项目架构索引、Token 速查与待办清单）。本文件为最高优先级行为约束。

---

## 0. 最高优先级红线

1. **未经当次明确许可，不得安装、编辑、删除、推送或部署任何内容。**
   - 读取、搜索、分析可直接执行；写文件、改代码、删文件、安装依赖或技能必须先获明确指令。
   - “能不能 / 怎么 / 有没有”属于提问，严禁直接动手；“帮我装 / 帮我写 / 帮我改”才算执行授权。
2. **上线与外部操作必须单独显式授权。**
   - `git push`、部署上线、域名/DNS 变更、第三方后台写入、账号绑定或付费操作须获得单独明确指令；本地改代码与本地验证不算上线授权。
3. **最小读写与目录边界。**
   - 操作范围限定在工作区 `e:\SIARETE`（跨目录仅限按第 3 节读取专用技能库；其他工作区外读写须先向用户申请）。
   - **禁止读写构建/缓存目录**：`.astro/`、`dist/`、`node_modules/`、`.git/`、`.workbuddy/`（经授权改码后，可运行 `npm run check` / `npm run build` 验证）。
   - **禁止读取非代码实际内容**：不得读取 `参考内容/`，不得读取图片/视频等二进制素材实际内容（仅可查看路径与文件名）。
   - 未经用户提及且与当前任务无关的文件或目录，不擅自读取或修改。
4. **商业安全底线。**
   - 严禁将 API Key、支付凭据、Webhook Secret、数据库密码或 `.env` 内容写入前端代码、构建产物或提交至 Git 仓库。
   - 未经确认不得覆盖、重命名或删除用户品牌资产、自定义文案、法务条款与配置文件；视觉改动以当次明确指令为准。

---

## 1. 协作流程与 Git / 发布规范

### 1.1 协作与交付原则
- **先对齐再修改**：涉及架构、路由、视觉定调或多文件重构前，先给方案与自检要点，确认后再写码。
- **阶段推进顺序**：严格遵循 [INDEX.md](INDEX.md) 约定的三阶段路线（① 首页设计与风格定调 → ② 按首页定调统一其余 5 个二级页面设计 → ③ 全站内容改写、品牌统一与上线接入），不在前序视觉定调未完成前擅自跨阶段大规模改写文案。
- **每次任务闭环同步文档**：每次完成开发、设计或重构任务后，必须同步更新 [INDEX.md](INDEX.md) 中的当前阶段进度、待办项状态以及新增/变更的页面、组件、Token 或素材索引；若涉及工作规范变化，同步更新本文件，防止文档与代码漂移。
- **增量变更与如实汇报**：每次改动后如实列出修改文件、验证命令与真实结果，以及未验证或潜在风险项；严禁编造或跳过失败项。

### 1.2 Git 版本与同步脚本约束
- **远程仓库**：`origin = https://github.com/InjokerN/siarete.git`。
- **历史保护**：第一版基线提交（`c3f7484`）及既有历史**严禁覆盖**——禁止 `force push`、`amend` 或改写已推送提交。
- **分支策略**：唯一长期分支为 `main`，不再使用版本号分支，也不会有 v4/v5 等后续版本分支；推送 `main` 会触发 `.github/workflows/deploy.yml` 自动构建并部署至 GitHub Pages。操作前先执行 `git -c safe.directory=E:/SIARETE branch -a` 与 `git -c safe.directory=E:/SIARETE log --oneline -5` 确认现状即可。
- **批处理同步脚本**：项目根目录提供 `pull.bat` 与 `push.bat`（无 `.sh` 脚本）。
  - **编码要求**：两者必须保持 **GBK (cp936)** 编码，严禁另存为 UTF-8（否则 `cmd.exe` 解析中文行会报错）。
  - **代理与流程**：脚本自动探测本地端口 `7897 / 10809 / 54777`（或读 `GIT_PROXY_PORT`）并强制 HTTP/1.1 + OpenSSL；`push.bat` 会在提交推送前自动运行 `npm run build`。

---

## 2. 前端架构与工程规范

1. **两层 Design Token 约束（集中定义于 `src/styles/global.css :root`）**：
   - **字号**：尺度层 `--fs-*` → 语义层 `--type-*`。组件与页面 CSS **只允许引用 `--type-*`**，禁止直接使用 `--fs-*` 或新增裸 `font-size`。
   - **颜色**：调色板 `--palette-*` → 语义层 `--color-*`（首页 `#home` 走浅锡灰覆盖层，二级页走 `-warm` 暖金后缀）。组件与页面 CSS 禁止新增裸色值。
   - **字体**：全站统一自托管 `DM Mono` / `Inter` / `Space Grotesk`（带度量匹配 Fallback 防 FOUT），禁止引入外部字体或使用 `--font-*` 局部覆盖为未加载字体。
   - **板块间距**：全局固定相邻板块间距由 `--section-gap`（桌面 `192px` / 移动端 `96px`）与半间距 `--section-gap-half`（桌面 `96px` / 移动端 `48px`，同时驱动 `--section-space` 与 `--breath`）统一定义；除首页 Hero 与 `#products` 的交叉渐隐衔接外，全站各一级页面的相邻板块均须引用此全局 Token，禁止各自硬编码零散纵间距。
   - **工业微圆角**：全站圆角严格限定于 `global.css :root` 的精密倒角体系 `--radius-xs: 2px`（徽标、内嵌视口与缩略图）、`--radius-sm: 4px`（画框内层、工艺条与照片容器）、`--radius-md: 6px`（毛玻璃装裱框、浮层卡与询盘弹窗），以及统一按钮语义变量 `--radius-btn: var(--radius-sm)`（`4px`，全站按钮、Tab、输入框与悬浮钮一致套用），禁止使用大圆角破坏精密金属工业定位。
2. **组件按复用拆分**：
   - 判断标准为“**其他页面会不会用到**”：跨页复用（外壳、网格、表单、控制台）放入 `src/components/`；仅单页使用的区块直接内联在对应 `.astro` 页面中，避免过度拆分。
   - 脚本按归属就近放在对应组件或页面内。
3. **子路径兼容与媒体策略**：
   - 站点配置了 `base: '/siarete'`，所有站内链接与 `public/` 资源引用必须拼接 `import.meta.env.BASE_URL` 或采用相对导入，严禁硬编码根路径 `/...`。
   - **图片**优先放入 `src/assets/`，通过 `astro:assets`（`<Image />` / `getImage()`）优化；**视频**放在 `public/videos/`（MP4 + WebM 双投，Astro 不处理视频）。
4. **独立站体验与上线底线**：
   - 兼顾桌面端（1280px / 1440px）与移动端（375px–390px），无水平溢出、文字截断或低对比度（WCAG AA）。
   - 表单与交互覆盖 `loading`、`error`、`empty`、`success` 四态，尊重 `prefers-reduced-motion`。
   - 保持语义化 HTML5 结构、每页唯一 `<h1>`、完整 `<title>` / `description` / OpenGraph / Canonical / `alt`、键盘焦点可见及法务/真实联系方式入口。

---

## 3. 技能触发矩阵与跨目录加载指南

### 3.0 技能库路径发现（跨电脑适配，最高优先级）

本项目专用技能库**不固定盘符**：不同电脑上 `find-skills` 可能装在不同位置，代理每次会话必须按以下顺序**主动探测**，命中第一个存在的目录即为 `SKILL_ROOT`（其下含 `.agents/skills/` 与 `skills-lock.json`）：

1. `D:\AI\FindSkills`（当前主力机，2026-12-10 起）
2. `F:\AI\Find-Skills\siarete-web-skills`（旧机历史路径，若盘符存在）
3. 用户在此前对话中明确告知过的其他路径

探测方法：用文件读取工具逐条检查 `<候选>\.agents\skills\find-skills\SKILL.md` 是否存在。命中后把该路径记为本次会话的 `SKILL_ROOT`，下文表格中的 `SKILL.md` 路径均相对它展开（即 `<SKILL_ROOT>\.agents\skills\<技能名>\SKILL.md`）。

**找不到任何候选路径时**：
1. **立即停下并明确告知用户**：列出已尝试的全部路径，请用户告知本机 `find-skills` 技能库的实际位置；严禁在未读取的情况下假装已按技能规范执行。
2. 用户提供路径后，先验证该路径下是否存在 `.agents\skills\find-skills\SKILL.md` 与 `skills-lock.json`。
3. 若路径存在但**缺少本任务需要的技能**，代理须**自行通过 `find-skills` 安装缺失技能到该路径内**（按 3.3 节流程，先核查来源与安全，装完复核 `SKILL.md` 存在）；若路径本身不存在，先请用户确认路径拼写或新建一个目录再安装。
4. 安装成功后，把新路径追加到本节候选清单顶部，供后续会话直接使用。

由于技能库始终在工作区 `e:\SIARETE` 之外，**代理不会自动发现它们**，命中触发条件时必须主动按 `SKILL_ROOT` 用文件读取工具读取。

| 技能名 | 来源 | `SKILL.md` 路径（相对 `SKILL_ROOT`） | 核心职责 | 触发时机（何时必读） |
| --- | --- | --- | --- | --- |
| `frontend-design` | `anthropics/skills` | `.agents\skills\frontend-design\SKILL.md` | 资深前端审美定调、排版色彩构思、反“AI 模板味” | 新建页面、重定首页/品牌视觉、大幅改版或搭建核心组件前 |
| `impeccable` | `pbakaus/impeccable` | `.agents\skills\impeccable\SKILL.md` | 设计工程精修与评审（`reference/` 含 `shape`/`critique`/`audit`/`polish`/`typeset`/`layout` 等） | 优化排版动效微交互、做设计评审与视觉打磨时 |
| `web-design-guidelines` | `vercel-labs/agent-skills` | `.agents\skills\web-design-guidelines\SKILL.md` | Vercel 100+ 项 UI/UX、交互、表单、性能与无障碍审查 | 页面开发完成、重构验收或上线前质检时 |
| `cro` | `coreyhaines31/marketingskills` | `.agents\skills\cro\SKILL.md` | 着陆页/定价页/表单转化率优化（含 `references/`） | 优化首屏转化路径、产品展示、询盘表单或排查转化摩擦时 |
| `copywriting` | `coreyhaines31/marketingskills` | `.agents\skills\copywriting\SKILL.md` | 高转化商业文案与去 AI 腔（含 `references/ai-tells.md` 等） | 撰写/重写标题、价值主张、卖点、CTA 与 FAQ 时 |
| `seo-audit` | `coreyhaines31/marketingskills` | `.agents\skills\seo-audit\SKILL.md` | 技术 SEO、索引/Canonical/TDK、CWV 诊断（含 `references/`） | 规划语义结构、配置 Meta/OG/Sitemap 或上线前 SEO 排查时 |
| `find-skills` | `vercel-labs/skills` | `.agents\skills\find-skills\SKILL.md` | 发现与安装新技能的元技能 | 3.0 路径探测失败、需要补充新技能时 |

### 3.1 加载与闭环规范
- **标准闭环**：定调搭建（`frontend-design`）→ 信息与文案（`copywriting` + `cro`）→ 视觉精修（`impeccable`）→ 上线验收（`web-design-guidelines` + `seo-audit`）。
- **按需读取**：每次仅读最相关的 **1–2 个** `SKILL.md`（及对应 `reference/` 或 `references/` 子文档），避免全量载入稀释注意力。
- **沙箱边界**：按 3.0 探测到的 `SKILL_ROOT` 读取；若所有候选路径均不可访问，必须**明确告知用户并列出已尝试路径**，严禁在未读取的情况下假装已按技能规范执行。
- **脚本安全**：`impeccable\scripts\` 内含辅助脚本（如 `impeccable.cmd`、`live-browser*.js`），如需执行须先审阅并征得用户同意；仅读取 Markdown 规范无需运行脚本。
- **补充新技能**：先读 `<SKILL_ROOT>\.agents\skills\find-skills\SKILL.md`，按五步流程核查（skills.sh 榜 → CLI 搜索 → 安装量 **1K+ 优先/<100 谨慎**、GitHub Star **<100 存疑**、官方优先、安全评估 → 汇报并等待明确授权后安装）。

### 3.2 Windows PowerShell 5.1 + 代理速查（管理 `skills` CLI）
当前系统禁用 `npx.ps1`，必须调用 `npx.cmd`；PowerShell 5.1 用 `;` 分隔命令；默认代理 `52974` 不可用，须内联 `127.0.0.1:7897` 与 `DISABLE_TELEMETRY='1'`。
**先按 3.0 探测出 `$SKILL_ROOT`**（下例以 `D:\AI\FindSkills` 演示；换机时替换为实际路径）：

```powershell
# 0) 定位技能库（首次换机时执行一次；探测 .agents\skills\find-skills\SKILL.md 是否存在）
$SKILL_ROOT = 'D:\AI\FindSkills'
if (-not (Test-Path (Join-Path $SKILL_ROOT '.agents\skills\find-skills\SKILL.md'))) { Write-Error '技能库未找到，请告知实际路径'; return }

# 1) 统一代理环境（其余命令沿用）
$env:HTTPS_PROXY='http://127.0.0.1:7897'; $env:HTTP_PROXY='http://127.0.0.1:7897'; $env:https_proxy='http://127.0.0.1:7897'; $env:http_proxy='http://127.0.0.1:7897'; $env:DISABLE_TELEMETRY='1'
Set-Location $SKILL_ROOT

# 2) 查看已安装 / 按锁文件恢复 / 搜索新技能
npx.cmd -y skills list
npx.cmd -y skills install --frozen-lockfile
npx.cmd -y skills find "关键词"

# 3) 安装技能：同仓库多技能务必一条命令一次装完，避免重复 clone（曾因此每次多耗数分钟）
npx.cmd -y skills add <owner/repo> --skill <skill1> <skill2> -y -a '*'
# 例：coreyhaines31/marketingskills 的 cro + copywriting + seo-audit 一次装完
# npx.cmd -y skills add https://github.com/coreyhaines31/marketingskills --skill cro copywriting seo-audit -y -a '*'
```

### 3.3 缺失技能自动补装流程（用户告知路径后执行）

1. 按 3.0 验证用户给出的 `SKILL_ROOT` 有效。
2. 对照第 3 节表格，逐个检查 `<SKILL_ROOT>\.agents\skills\<技能名>\SKILL.md` 是否存在，列出**缺失清单**。
3. 按来源分组，同仓库技能合并为一条 `npx.cmd -y skills add <仓库> --skill <技能1> <技能2> ... -y -a '*'` 命令安装（见 3.2 示例）。
4. 装完复核：缺失清单中每一项都应有 `SKILL.md`，且 `skills-lock.json` 已收录；CLI 不会自动写入 WorkBuddy 目录，若宿主需要 `.workbuddy\skills\`，从 `.agents\skills\` 复制对应目录。
5. 安全告警（如 Snyk / Socket 风险）须在汇报中如实列出；`Critical Risk` 的技能使用前必须先审阅其脚本。
6. 把本次新路径写入 3.0 候选清单顶部，供后续会话命中。

---

## 4. 新对话启动方式
- 支持 `AGENTS.md` 约定的代理打开 `e:\SIARETE` 会自动加载本文件；其他宿主请在首句明确指示：**“先读取 `e:\SIARETE\AGENTS.md` 与 `e:\SIARETE\INDEX.md` 并严格遵守”**。
