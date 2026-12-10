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
- **历史保护**：`master` 分支上的第一版基线提交（`c3f7484`）及既有历史**严禁覆盖**——禁止 `force push`、`amend` 或改写已推送提交。
- **分支策略**：当前活跃分支为 `v3`；推送 `v3` 会触发 `.github/workflows/deploy.yml` 自动构建并部署至 GitHub Pages。后续若需跨大版本发布，先执行 `git -c safe.directory=E:/SIARETE branch -a` 与 `git -c safe.directory=E:/SIARETE log --oneline -5` 确认现状，再新建递增分支（`v4` 等）并告知用户分支名与提交号。
- **批处理同步脚本**：项目根目录提供 `pull.bat` 与 `push.bat`（无 `.sh` 脚本）。
  - **编码要求**：两者必须保持 **GBK (cp936)** 编码，严禁另存为 UTF-8（否则 `cmd.exe` 解析中文行会报错）。
  - **代理与流程**：脚本自动探测本地端口 `7897 / 10809 / 54777`（或读 `GIT_PROXY_PORT`）并强制 HTTP/1.1 + OpenSSL；`push.bat` 会在提交推送前自动运行 `npm run build`。

---

## 2. 前端架构与工程规范

1. **两层 Design Token 约束（集中定义于 `src/styles/global.css :root`）**：
   - **字号**：尺度层 `--fs-*` → 语义层 `--type-*`。组件与页面 CSS **只允许引用 `--type-*`**，禁止直接使用 `--fs-*` 或新增裸 `font-size`。
   - **颜色**：调色板 `--palette-*` → 语义层 `--color-*`（首页 `#home` 走浅锡灰覆盖层，二级页走 `-warm` 暖金后缀）。组件与页面 CSS 禁止新增裸色值。
   - **字体**：全站统一自托管 `DM Mono` / `Inter` / `Space Grotesk`（带度量匹配 Fallback 防 FOUT），禁止引入外部字体或使用 `--font-*` 局部覆盖为未加载字体。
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

本项目专用技能库安装在 `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\`（由 `skills-lock.json` 锁定版本）。由于在工作区 `e:\SIARETE` 之外，**代理不会自动发现它们**，命中触发条件时必须主动用文件读取工具按路径读取。

| 技能名 | 来源 | `SKILL.md` 精确路径 | 核心职责 | 触发时机（何时必读） |
| --- | --- | --- | --- | --- |
| `frontend-design` | `anthropics/skills` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\frontend-design\SKILL.md` | 资深前端审美定调、排版色彩构思、反“AI 模板味” | 新建页面、重定首页/品牌视觉、大幅改版或搭建核心组件前 |
| `impeccable` | `pbakaus/impeccable` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\impeccable\SKILL.md` | 设计工程精修与评审（`reference/` 含 `shape`/`critique`/`audit`/`polish`/`typeset`/`layout` 等） | 需沉淀 `DESIGN.md`、优化排版动效微交互、做设计评审与视觉打磨时 |
| `web-design-guidelines` | `vercel-labs/agent-skills` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\web-design-guidelines\SKILL.md` | Vercel 100+ 项 UI/UX、交互、表单、性能与无障碍审查 | 页面开发完成、重构验收或上线前质检时 |
| `cro` | `coreyhaines31/marketingskills` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\cro\SKILL.md` | 着陆页/定价页/表单转化率优化（含 `references/`） | 优化首屏转化路径、产品展示、询盘表单或排查转化摩擦时 |
| `copywriting` | `coreyhaines31/marketingskills` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\copywriting\SKILL.md` | 高转化商业文案与去 AI 腔（含 `references/ai-tells.md` 等） | 撰写/重写标题、价值主张、卖点、CTA 与 FAQ 时 |
| `seo-audit` | `coreyhaines31/marketingskills` | `F:\AI\Find-Skills\siarete-web-skills\.agents\skills\seo-audit\SKILL.md` | 技术 SEO、索引/Canonical/TDK、CWV 诊断（含 `references/`） | 规划语义结构、配置 Meta/OG/Sitemap 或上线前 SEO 排查时 |

### 3.1 加载与闭环规范
- **标准闭环**：定调搭建（`frontend-design`）→ 信息与文案（`copywriting` + `cro`）→ 视觉精修（`impeccable`）→ 上线验收（`web-design-guidelines` + `seo-audit`）。
- **按需读取**：每次仅读最相关的 **1–2 个** `SKILL.md`（及对应 `reference/` 或 `references/` 子文档），避免全量载入稀释注意力。
- **沙箱边界**：若当前运行时无法访问 `F:` 盘，必须**明确告知用户并说明缺失路径**，严禁在未读取的情况下假装已按技能规范执行。
- **脚本安全**：`impeccable\scripts\` 内含辅助脚本（如 `impeccable.cmd`、`live-browser*.js`），如需执行须先审阅并征得用户同意；仅读取 Markdown 规范无需运行脚本。
- **补充新技能**：先读 `F:\AI\Find-Skills\.agents\skills\find-skills\SKILL.md`，按五步流程核查（skills.sh 榜 → CLI 搜索 → 安装量 **1K+ 优先/<100 谨慎**、GitHub Star **<100 存疑**、官方优先、安全评估 → 汇报并等待明确授权后安装）。

### 3.2 Windows PowerShell 5.1 + 代理速查（管理 `skills` CLI）
当前系统禁用 `npx.ps1`，必须调用 `npx.cmd`；PowerShell 5.1 用 `;` 分隔命令；默认代理 `52974` 不可用，须内联 `127.0.0.1:7897` 与 `DISABLE_TELEMETRY='1'`：

```powershell
# 查看已安装技能
Set-Location 'F:\AI\Find-Skills\siarete-web-skills'; $env:HTTPS_PROXY='http://127.0.0.1:7897'; $env:HTTP_PROXY='http://127.0.0.1:7897'; $env:https_proxy='http://127.0.0.1:7897'; $env:http_proxy='http://127.0.0.1:7897'; $env:DISABLE_TELEMETRY='1'; npx.cmd -y skills list

# 按锁文件恢复 / 搜索新技能 / 经授权后安装
Set-Location 'F:\AI\Find-Skills\siarete-web-skills'; $env:HTTPS_PROXY='http://127.0.0.1:7897'; $env:HTTP_PROXY='http://127.0.0.1:7897'; $env:https_proxy='http://127.0.0.1:7897'; $env:http_proxy='http://127.0.0.1:7897'; $env:DISABLE_TELEMETRY='1'; npx.cmd -y skills install --frozen-lockfile
Set-Location 'F:\AI\Find-Skills\siarete-web-skills'; $env:HTTPS_PROXY='http://127.0.0.1:7897'; $env:HTTP_PROXY='http://127.0.0.1:7897'; $env:https_proxy='http://127.0.0.1:7897'; $env:http_proxy='http://127.0.0.1:7897'; $env:DISABLE_TELEMETRY='1'; npx.cmd -y skills find "关键词"
Set-Location 'F:\AI\Find-Skills\siarete-web-skills'; $env:HTTPS_PROXY='http://127.0.0.1:7897'; $env:HTTP_PROXY='http://127.0.0.1:7897'; $env:https_proxy='http://127.0.0.1:7897'; $env:http_proxy='http://127.0.0.1:7897'; $env:DISABLE_TELEMETRY='1'; npx.cmd -y skills add <owner/repo> --skill <skill-name> -y
```

---

## 4. 新对话启动方式
- 支持 `AGENTS.md` 约定的代理打开 `e:\SIARETE` 会自动加载本文件；其他宿主请在首句明确指示：**“先读取 `e:\SIARETE\AGENTS.md` 与 `e:\SIARETE\INDEX.md` 并严格遵守”**。
