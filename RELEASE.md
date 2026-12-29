# Atomic 组件库 · 1.3.0

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库：**193 个自包含单文件 HTML（139 个原创/干净室重写 + 54 个 UI Moments MIT 衍生），MIT 许可。** 本版是 v1.2.0「产品补缺包」第二批：新增可撤销提示条、列表滑出操作、日期范围选择三个原创组件（组件 190 → 193），v1.2.0 既有组件未改。

## 1.3.0 变更（产品补缺包 · 第二批）

### 新增组件（190 → 193）

- **可撤销提示条 `feedback/undo-toast.html`**（slug `undo-toast`，MIT，original implementation）：删除「周报草稿」后视口底部浮出提示条「已删除「周报草稿」」+「撤销」，6 秒后自动提交删除；指针悬停、键盘焦点在提示条内、页面切到后台三种条件各自暂停计时，全部解除后继续；点撤销恢复条目并把焦点送回删除按钮；`#toast` 局部 Esc 提交删除（焦点不在提示条内时 Esc 不影响提示条）；进度条按剩余时间更新、`aria-hidden`；reduced-motion 下立即进出、不显示进度条；页面 `#status` 播报已恢复 / 已永久删除 / 已重置。
- **列表滑出操作 `gestures/swipe-actions-row.html`**（slug `swipe-actions-row`，MIT，original implementation）：4 个文件行（`季度复盘.pdf` 等）；前景左滑露出「归档」「删除」两个 72px 操作，右滑 / 点前景 / 点行外 / Esc 关闭；同时只开一行；8px 意图阈值且 `|dx| > |dy|`、前景及其子元素 `touch-action: pan-y`、`setPointerCapture`、超出 144px 橡皮筋阻尼 0.25、松手按 38% 宽度或 0.35px/ms 速度方向吸附；`pointercancel` 与前景层自身的 `lostpointercapture` 回到手势前状态且不触发操作（转移捕获时旧目标 `.row__name` 的 `lostpointercapture` 被忽略）；行尾「更多操作」完整键盘路径（打开聚焦「归档」，Tab 到「删除」→ 本行「更多操作」→ 下一行时关闭，Esc 关闭并归还焦点，`aria-expanded` / `aria-controls` / `role="group"`）；关闭态操作层 `visibility: hidden` + `inert`；归档 / 删除移除行并给出页内撤销条，撤销恢复原位并把焦点放到恢复行；清空后焦点落到「重置演示」。
- **日期范围选择 `pickers/date-range-picker.html`**（slug `date-range-picker`，MIT，original implementation）：触发按钮显示已应用范围（初始「3月12日 – 3月18日」），打开非模态 `role="dialog"` 日历弹层；固定演示「今天」为 2026-03-20、可选范围 2025-12-01 … 2026-03-20，超出范围的日期 `disabled + aria-disabled="true"` 且不可聚焦；先选开始日再选结束日，结束日早于开始日时重置为新开始日（留在 picking-end），点同一天得到单日范围，完成后按「应用」提交；悬停或键盘移动在 picking-end 预览范围并 260ms 去抖更新 `#range-live`；取消 / Esc / 外部点击 / 再点触发按钮都不应用；「清空」只清草稿，再「应用」才提交空范围；「最近 7 天」立即应用 `[3/14, 3/20]`；日历 `role="grid"` + 单元格 `aria-selected`（picking-end 时开始日为 true）+ `aria-current="date"` + roving tabindex；←/→/↑/↓、Home/End、PageUp/PageDown、Shift+PageUp/PageDown、Enter/Space、Esc；320 宽下弹层 312px、7 列每列 ≥44px，390×844 打开态仍单屏。
- 三个文件均自包含、无外链、无依赖、无 `eval` / `new Function` / `innerHTML`；沿用现有亮暗令牌与 `prefers-reduced-motion`。**原有 190 个组件 HTML 与 1.2.0 逐字节相同，未改动。**
- 一处令牌微调：日期范围选择为让禁用日文字与范围底色满足 AA，按同名字段把浅色 `--ink-3` 调为 `#626269`、`--accent-soft` 调为 `#e8e8ea`，深色 `--ink-3` 调为 `#9a9aa3`、`--accent-soft` 调为 `#28282c`；其余组件与令牌值未动。

### 检索与元数据

- `kit/manifest.json` 三条新记录带 `license: "MIT"`、`source: "original implementation"` 与 `tags`：`undo-toast`（撤销、撤销删除、可撤销提示条、提示条、删除撤销、undo、toast、snackbar、undo delete）、`swipe-actions-row`（滑动操作、左滑、滑出操作、列表操作、swipe、swipe actions、row actions、gesture）、`date-range-picker`（日期范围、日期选择、日历、日期、date range、date picker、calendar、range）。`atomic_kit find`、底栏面板、`kit/index.html` 与 `kit/panel.html` 均可按 tags 搜到。
- `kit/panel.html` 内嵌 DATA 由 `kit/manifest.json` 重新生成；`kit/index.html` 静态条目与分类计数更新；pickers 12 → 13、feedback 13 → 14、gestures 12 → 13、合计 190 → 193。

### 文档与版本

- `package.json`、`kit/manifest.json` 升到 **1.3.0**；`locale/*.json`、`docs/DETAIL.md`、`README.md`、`kit/README.md`、`kit/如何分享.md`、`NOTICE-ORIGINALS.md`（及 `kit/` 副本）同步 1.3.0 / 193 / 139+54 与 6 个原创实现。
- 新增 `docs/v1.3.0-spec.md`：记录第二批三个组件已落地的取舍与验收要点；`docs/v1.2.0-spec.md` 状态更新为第 1–6 项已实现、第 7 项 Scrollspy Section Nav 仍待实现。
- `dist/atomic-kit-all-1.3.0.zip` 重新生成并删除 1.2.0 旧包；1.2.0 的变更与验证记录保留在本文件下方作为历史。

## 1.3.0 验证记录（2026-12-29）

环境：Windows、无头 Edge、`playwright-core 1.66.1`、`axe-core 4.14.1`；测试脚本在会话工作区临时运行（未放入发布包），测试后清理。

- **团队 QA：398 / 398 项通过**，覆盖静态检查、三个新组件 × 五种模式布局、交互行为、axe 与全库加载回归。
- **静态**：三个新文件各只有一个内联 `<script>` 且语法可编译；无重复 id、无 http(s) 外链 / 外链标签 / `@import` / `@font-face`、无 `eval` / `new Function` / `innerHTML` 赋值；初始态 `aria-controls` / `aria-labelledby` / `aria-describedby` 等引用均可解析；manifest 1.3.0 / 193 条、路径全部存在、slug 唯一、HTML 文件数 193；三条新记录均有 MIT / original implementation / tags。
- **布局五模式**（390×844 浅色、390×844 深色、1280×900 桌面、320×568 窄屏、390×844 reduced-motion）：三个新页面无横向溢出；390×844 下均为单屏；可见文字 ≥12px；可见交互目标 ≥44×44px；0 console error / pageerror；0 外链请求；reduced-motion 静置时无可见过渡/动画。
  - 可撤销提示条：390 / 320 显示 toast 时通过 `elementFromPoint` 验证 `#reset-demo` 与 `#undo-delete` 中心都命中自身，toast 不遮挡；reduced 无入场动画、进度条隐藏、撤销立即隐藏。
  - 列表滑出操作：鼠标左拖打开（-144px）、右拖 100px 关闭、拖 20px 不动、超界橡皮筋（拖动中约 -158px）松手吸附、快速左甩打开、互斥只开一行、点行外 / 点前景 / Esc 关闭、`pointercancel` 在关闭与打开两种起始状态下都回到起始态且不触发操作；触屏（CDP `Input.dispatchTouchEvent`）从 `.row__name` 左滑 110px 打开、纵向滑动不打开、`touchCancel` 不打开不操作。
  - 日期范围选择：打开焦点 3/12、初始选中 3/12–3/18；指针 3/9 → 悬停 3/13 预览播报「3月9日至3月13日」且 `aria-selected` 仍只有开始日 → 3/13 完成 → 应用后触发文本「3月9日 – 3月13日」、status「已应用 3月9日至3月13日。」、焦点回触发按钮；反向点击 3/10 重置开始日、再点 3/10 为单日；取消 / Esc / 外部点击 / toggle 不应用；清空只清草稿、应用后显示「选择日期范围」与「已清空日期范围。」；最近 7 天立即应用「3月14日 – 3月20日」；←/→/↑/↓、Home/End（3/9、3/15）、PageUp/PageDown、Shift+PageUp 跨年并 clamp 到 MIN 2025-12-01、Shift+PageDown 超上限 clamp 到 2026-03-20；预览 260ms 去抖；Tab 顺序；上一月/下一月按钮与禁用边界；2026 年 2 月 28 天渲染；390 与 320 打开态均无横向溢出，7 列每个日格 ≥44×44px。
- **可撤销提示条行为**：初始 5 条、0 interval/rAF；删除后行隐藏、toast 显示、消息「已删除「周报草稿」」、焦点 `#reset-demo`、status「还有 4 份草稿。」、撤销按钮名「撤销删除周报草稿」、1 个 interval、进度条递减；悬停 / 聚焦后 timer 停止且进度冻结、解除后恢复；聚焦时 Tab 到撤销、失焦后恢复计时、焦点不在 toast 时 Esc 不关闭；Enter / 点击撤销 → 恢复、焦点回删除按钮、status「已恢复周报草稿。」；焦点在 toast 内 Esc → 提交、toast 隐藏、焦点 `#reset-demo`、status「已永久删除周报草稿。」；真实等待超时自动提交；`visibilitychange` 模拟后台暂停与回前台恢复；重置幂等；reduced-motion 立即出入。
- **列表滑出操作行为**：初始 4 行全部关闭、关闭态 Tab 只到 4 个「更多操作」与重置按钮（操作层不可达、`visibility: hidden` + `inert`）；点「更多操作」打开、`aria-expanded=true`、焦点「归档」、`transform` x=-144px；Tab 归档 → 删除 → 本行更多操作（保持打开）→ 下一行（自动关闭）；Esc 关闭焦点回「更多操作」；归档 / 删除撤销条文案与 `aria-label`、status、撤销恢复原位与焦点；删到空显示空态、焦点 `#reset-demo`；重置恢复 4 行并聚焦第一行「更多操作」；`aria-controls` / `role="group"` 可解析。
- **axe-core**（WCAG 标签：wcag2a / wcag2aa / wcag21a / wcag21aa / wcag22aa）：可撤销提示条浅/深色各 3 态（默认、toast 显示、聚焦撤销暂停）、列表滑出操作浅/深色各 3 态（默认关闭、第一行打开并聚焦归档、撤销条显示）、日期范围选择浅色 5 态 + 深色 4 态（默认关闭、打开初始、picking-end 预览、选中完成，浅色另测空范围打开），共 **21 次扫描，全部 0 条违规**。
- **全库回归**：193 个组件 × 5 种模式 = 965 次加载，标题均非空，0 console error / pageerror、0 外链请求；原 190 个组件 HTML 与 1.2.0 逐字节相同（git diff 无旧组件 HTML 改动）。
- **工具与页面检索**：mock DSH 上下文加载 `index.js`，`atomic_kit find` 按「撤销」「撤销删除」「可撤销」「toast」「snackbar」「左滑」「滑动操作」「列表操作」「swipe actions」「row actions」「日期范围」「日期选择」「date range」「date picker」「calendar」等命中所属新组件，旧组件「弹窗」「验证码」「命令面板」「开关」「滑块」仍命中；`list pickers` 13、`list feedback` 14、`list gestures` 13、`list` 193；三个 `get` 返回完整源码、正确路径与 MIT 提示；GUIDE / SKILL / 工具描述计数为 193 / 139。`kit/index.html`（193 链接、分组计数和 193、按名与别名检索、Escape 清空、空态）与 `kit/panel.html`（初始 193/193、按 tags 检索、三个新组件预览加载）在浏览器中通过，无 console error、无外链请求。
- **限制**：仅无头 Edge 与合成输入（含 CDP 合成触摸），不代表真实读屏、实体触屏手感或所有浏览器/设备组合；既有 190 个组件沿用此前深度审查，本轮只做全库五模式加载回归；Scrollspy Section Nav 未实现。

## 1.2.0 变更（历史：产品补缺包 · 第一批）

### 新增组件（187 → 190）

- **命令面板 `overlays/command-palette.html`**（slug `command-palette`，MIT，original implementation）：`Ctrl/⌘+K` 唤起；输入筛选 7 条命令；combobox/listbox + `aria-activedescendant` 模式，方向键循环、Home/End、Enter 执行、Escape/遮罩/关闭按钮关闭，关闭后焦点归还触发元素；空态、IME 组合保护、指针 hover 不抢输入焦点、静止指针不会改活动项。
- **模态对话框 `overlays/modal-dialog.html`**（slug `modal-dialog`，MIT，original implementation）：离开未保存编辑页前的确认；原生 `<dialog>.showModal()`；默认焦点在「继续编辑」；Tab/Shift+Tab 显式循环、focusin 兜底；Esc/遮罩/取消/确认统一关闭流程；滚动锁在关闭后恢复、可重复打开、焦点归还、状态播报。
- **六位验证码 `inputs/otp-input.html`**（slug `otp-input`，中文名特意避开既有 `originals/code-shake` 的「验证码输入」；MIT，original implementation）：6 个独立输入格；逐格自动前进、整串粘贴/自动填充分发、仅数字；Backspace 在当前格有值时清空当前格、空格时回上一格并清空，另支持 Delete、←/→、Home/End、Enter 提交、Esc 清空；缺位提交进错误态（`aria-invalid`、焦点到第一个空格、抖动）；填满提交进成功态；重新发送清空并播报；320 宽每格仍 ≥44px。
- 三个文件均自包含、无外链、无依赖、无 `eval`/`new Function`；沿用现有亮暗令牌与 `prefers-reduced-motion` 关闭打开动画/抖动/过渡。**原有 187 个组件 HTML 与 1.1.3 逐字节相同，未改动。**

### 检索与元数据

- `kit/manifest.json` 三条新记录带 `license: "MIT"`、`source: "original implementation"` 与 `tags` 别名数组。`atomic_kit find`（`index.js`）、DSH 底栏面板（`client.js`）、浏览器索引（`kit/index.html`）与独立面板（`kit/panel.html`）都支持按 `tags` 搜索，例如「弹窗」「模态框」「对话框」「验证码」「OTP」「2FA」「命令面板」「⌘K」「cmdk」「fork」。
- `kit/panel.html` 的内嵌 DATA 由 `kit/manifest.json` 同步生成；`kit/index.html` 静态条目与分类计数更新；inputs 11 → 12、overlays 12 → 14、合计 187 → 190。

### 文档与版本

- `package.json`、`kit/manifest.json` 升到 **1.2.0**；`locale/*.json`、`docs/DETAIL.md`、`README.md`、`kit/README.md`、`kit/如何分享.md` 同步 1.2.0 / 190 / 136+54。
- 新增 `docs/v1.2.0-spec.md`：固化七个候选组件的场景、状态机、键盘、ARIA 与验收点（3 个首批 + Undo Toast、Swipe Actions Row、Date Range Picker、Scrollspy Section Nav 4 个下一批候选）。
- `dist/atomic-kit-all-1.2.0.zip` 重新生成并删除 1.1.3 旧包；1.1.3 的发布准备与验证记录保留在本文件下方作为历史。

## 1.2.0 验证记录（历史，2026-12-28）

环境：Windows、无头 Edge、`playwright-core 1.66.1`、`axe-core 4.14.1`；测试脚本在会话工作区临时运行，未放入发布包。

- **团队 QA：229 / 229 项通过**，覆盖静态检查、三个新组件 × 五种模式布局、交互行为、axe 与全库加载回归。
- **静态**：三个新文件各只有一个内联 `<script>` 且语法可编译；无重复 id、无外链资源、无 `eval`/`new Function`；静态 `aria-controls` / `aria-labelledby` / `aria-describedby` / `aria-activedescendant` 引用均可解析；每条新 manifest 记录都有 MIT / original implementation / tags；manifest 190 条路径全部存在、slug 唯一、HTML 数 190。
- **布局五模式**（390×844 浅色、390×844 深色、1280×900 桌面、320×568 窄屏、390×844 reduced-motion）：三个新页面无横向溢出；390×844 下均为单屏；可见文字最小 12px；可见按钮/输入 ≥44×44px；0 console error / pageerror；0 外链请求。六位验证码在 320 宽下每格约 45.3×48px。
- **命令面板行为**：按钮与 `Ctrl+K` 打开、打开后焦点在输入框且查询重置；「设置」与 `settings` 均命中 `open-settings`；无结果时显示空态、`aria-expanded=false`、移除 `aria-activedescendant`、列表隐藏并播报；方向键循环、Home/End、Enter、Escape、关闭按钮、遮罩点击、Tab/Shift+Tab 不逃逸；hover 更新活动项但不抢焦点；**静止指针 300ms 后活动项仍为首项**；点击/Enter 执行后关闭并把焦点归还触发元素。
- **模态对话框行为**：首次加载不自动打开；点击后 `showModal`、焦点落在「继续编辑」、背景按钮被遮罩挡住、`body` 滚动锁；Tab/Shift+Tab 只在两个按钮间循环；Escape、遮罩、取消按钮、确认按钮四条路径均关闭、更新 `#status`、归还焦点到 `#open-dialog`、恢复滚动锁；可重复打开；确认/取消文案正确。
- **六位验证码行为**：逐格键入 `246810` 落格与焦点前进正确；填满消息与 Enter 成功态、`aria-invalid=false`；点击已填格后 Backspace 能退出成功态；重发清空并聚焦第一格；合成粘贴 `12-34 56` 得到 `123456` 且播报「已粘贴 6 位数字」；`insertText('987654')` 自动填充分发正确；空格 Backspace 回上一格并清空；Delete/←/→/Home/End/Escape 正常；Esc 后消息复位；非数字被拦；缺 3 位提交进错误态（空格 `aria-invalid=true`、聚焦第一个空格、消息与 status 一致），补齐后成功。
- **axe-core**（WCAG 标签：wcag2a / wcag2aa / wcag21a / wcag21aa / wcag22aa）：命令面板浅/深色关闭态 + 打开态、模态对话框浅/深色关闭态 + 打开态、六位验证码浅/深色初始态 + 错误态，全部 **0 条违规**。
- **reduced-motion**：命令面板打开动画为 `none`；模态对话框与面板动画为 `none`；六位验证码错误抖动为 `none`、输入格与按钮过渡为 0s。
- **全库回归**：190 个组件 × 5 种模式 = 950 次加载，标题均为非空，0 console error / pageerror、0 外链请求；既有组件文件未改。
- **工具与页面检索**：mock DSH 上下文加载 `index.js`，`atomic_kit` 的 `find` 按「弹窗」「模态框」「对话框」「modal」「popup」「验证码」「OTP」「2FA」「one-time-code」「命令面板」「⌘K」「cmdk」「fork」命中所属新组件；`list inputs` / `list overlays` 计数 12 / 14；`list` 共 190 条；三个 `get` 返回完整源码、正确路径与 MIT 提示；常驻提示/技能/工具描述计数为 190。`kit/index.html` 与 `kit/panel.html` 在浏览器中检索新标签、空态与面板预览均通过。
- **限制**：行为与 axe 验证仅覆盖上述无头 Edge 与合成输入环境，不代表真实读屏、实体触屏或所有浏览器/设备组合；既有 187 个组件的 axe、键盘/指针/触摸与 reduced-motion 深度审查沿用 1.1.2 结果，本轮只做五模式加载回归，未重跑旧组件的全量行为探针。spec 中下一批 4 个组件尚未实现。

## 1.1.3 变更（历史记录：GitHub 开源发布准备）

- **许可**：新增根目录标准 MIT `LICENSE`（Copyright (c) 2026 KongQ-i），`kit/LICENSE` 同步为同一版权人；`kit/NOTICE-ORIGINALS.md` 原样复制为根 `NOTICE-ORIGINALS.md`，完整保留上游许可与来源。
- **元数据**：`package.json` 升到 **1.1.3**，补 `license`、`author`、`repository`、`homepage`、`bugs`、`keywords`，`files` 增加 `LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md`、`scripts`，新增 `build:release` 脚本；包名 `@local/atomic-kit`、`private: true`、`exports`、`dsh`、`cordis.patch.yml` 保持不变。`kit/manifest.json` 版本同步为 1.1.3 并更新 `builtAt`，187 条组件清单不变。没有 `kit/package.json`（版本元数据只有这两处）。
- **新增根 `README.md`**：面向 GitHub 与 DSH 用户的简介、与同类组件收集的差异、快速开始（DSH 插件索引安装与更新、本地目录安装、工具用法）、11 个分类、来源与许可、目录结构、验证与限制、贡献与反馈。
- **隐私清理**：`index.js` 里技能正文与技能说明中的本机绝对路径改为公开上游 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments) 参考说明，不再依赖本机目录、不发网络请求；工具 `find/list/get`、常驻提示、187 计数与技能内容意图不变。`RELEASE.md`、`kit/README.md` 里的私有工作区审查报告引用换成本仓库内的说明。
- **文案同步**：`locale/zh.json` 与 `locale/en.json` 的简介统一为 187 个组件（英文版此前仍写 133）；`kit/README.md` 顶部加总览链接，修正历史验收段落的表述；`kit/如何分享.md` 的压缩包名改为 `atomic-kit-all-1.1.3.zip`。
- **新增 `scripts/build-release.mjs`**：Node 22+ ESM、仅用内置模块、跨平台；从仓库当前内容生成 `dist/atomic-kit-all-1.1.3.zip` 并删除旧版 zip，输出大小、条目数与 SHA-256。
- **组件 HTML 未改动**：187 个组件与 1.1.2 逐字节相同，因此不重跑 187 × 5 模式的浏览器复测；本版校验项见下文。

## 1.1.2 变更（历史记录）

2026-12-14 对全部 187 个组件（133 个干净室重写 + 54 个 UI Moments 原版衍生）做了全量代码、运行时、axe-core、键盘/指针与 reduced-motion 审查。共修改 149 个组件 HTML，文档与插件入口同步修订。

### 组件修复

- **自包含**：删除 36 个 `originals/` 控件引用不存在字体文件的 `@font-face`，不再产生 404 或依赖外部资源；54 个原版页以 data URI 内联 favicon。
- **原版控件布局**：修复单页 grid shrink-to-fit 把控件容器压到 142–249px、27/36 页误触容器查询的问题；桌面/移动 stage 恢复 420×220 / 306×190，无缩放。
- **功能正确性**：修复 data/state 竞态与误操作，包括倒带/离场中保存、签名演示擦除新笔迹、快速加购计数、小票定时器覆盖新票、排队撤回丢卡、指纹/敲击窗口、开关键盘 Tab 劫持等。
- **无障碍**：修复 axe-core 浅/深色下全部 WCAG 违规；补齐 Label in Name、按钮名称、ARIA 角色/属性、隐藏焦点、焦点陷阱/归还、键盘等价路径，并把低对比焦点环改为实色可见轮廓。
- **降动效**：空转 rAF/定时器改为按需并在完成、暂停、取消或 reduce 时停止；补全无限动画停止规则；修复 reduce 下按钮文案与实际状态不一致、空白静止帧等问题。
- **触摸与取消**：修复 4 个原版 2D 拖拽控件竖向起点失效；多个拖拽控件的 pointercancel 改为回滚而不是提交；触屏划选恢复连续选中。
- **对比度与可读性**：修复弱密码档、未选卵石、滑动确认提示、暗色 drop-zone 文字等；错误/警告文字满足 AA。
- **布局**：修复 320px 下主要横向溢出（保留 3 个低优先 P3 记录）；18 个原版加载动效页不再恒多 48px 纵向滚动。

### 文档与插件入口

- `package.json` 与 `kit/manifest.json` 版本统一为 **1.1.2**。
- `index.js` 的常驻提示、技能正文、工具描述与 `category` 说明统一为 187 个组件并包含 `originals`；修复“引单浮层”笔误。
- `docs/DETAIL.md`、`kit/README.md`、`kit/如何分享.md`、仓库 `README.md` 的计数、版本、压缩包名同步。

## 1.1.3 验证记录（历史）

验证方式与范围（1.1.2 全量审查，组件未改，结果沿用）：

- 在无头 Edge 中按 5 种模式（390 浅色、390 深色、1280 桌面、320 窄屏、390 减弱动态效果）逐页加载 187 个组件，收集 console error / 资源失败 / 页面异常，并用 axe-core 跑浅/深色。
- 全量加载：0 console error / 0 资源失败 / 0 页面异常；axe-core 的 WCAG 标签违规 0（仅剩 54 个原版演示页无 `h1` 的 best-practice 提示）。
- reduced-motion 静置：0 个运行中无限动画、0 个空转 rAF/interval；键盘/指针/触摸探针（合成事件）覆盖 Tab/Enter/Space/Escape、Shift+Tab、pointercancel、触屏拖拽等。
- 320px 窄屏：主要横向溢出 6 页降到 3 页（余 3 项为 P3 记录）。
- 静态检查：187 个 HTML 脚本语法错误 0、重复 id 0；无外部网络资源引用。

1.1.3 发布准备校验（2026-12-17）：

- `node --check index.js`、`node --check client.js`、`node --check scripts/build-release.mjs` 通过；`package.json`、`kit/manifest.json`、`locale/*.json` 等全部 JSON 可解析。
- 用 mock 的 DSH 上下文加载 `index.js`：注册了 `/atomic-kit` 前缀路由、`atomic_kit` 工具（`find/list/get`）、常驻提示与 `atomic-components` 技能；`get` 返回完整源码，`list`/`find` 覆盖 `originals` 与 187 计数；卸载后无残留。
- `npm run build:release` 生成 `dist/atomic-kit-all-1.1.3.zip`，旧版 `atomic-kit-all-1.1.2.zip` 已删除；zip 内 `plugin/package.json`、3 份 `manifest.json` 均为 1.1.3，`LICENSE` 与 `NOTICE-ORIGINALS.md` 齐全。
- 全目录公开文本（除 zip）扫描：无本机绝对路径、私有工作区引用、真实凭证或 API key/token 特征；测试样例文本保留。

## 已知限制与遗留（当前）

- 3 个窄屏 320px 横向溢出属低优先 P3（1.1.2 遗留，本轮未改旧组件）；54 个上游衍生演示页无 `h1`（best-practice 提示）保持上游结构未改。
- 验证限于无头 Edge 与合成输入，未覆盖真实读屏、实体触屏与所有浏览器/设备组合。
- `atomic_kit` 是只读工具；预览 `iframe` 带 `sandbox`；底栏面板依赖 DSH Web 客户端。
- 上游 UI Moments 完整源码只给公开链接，插件不联网下载。
- `docs/v1.2.0-spec.md` 的 7 个候选组件里，前 6 个已在 1.2.0 / 1.3.0 实现；**Scrollspy Section Nav 仍只有规格、尚未实现**（见 `docs/v1.3.0-spec.md`）。
- 1.3.0 的触屏验证基于无头 Edge + CDP 合成触摸事件（`Input.dispatchTouchEvent`），不代表实体触屏设备的手感与所有浏览器组合；真实读屏未测。

## 目录

公开仓库本身是 DSH 可安装的插件根：`index.js`、`client.js`、`cordis.patch.yml`、`icon.svg`、`package.json`、`kit/`、`locale/`、`docs/`、`LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md`（维护者另有 `scripts/`）。在 DSH 里通过插件索引安装，或用「添加插件 → 选本地目录」指向仓库根目录。

`dist/atomic-kit-all-1.3.0.zip` 是给人工下载的离线合集（不进入 Git，随 GitHub Releases 提供），解压后的结构：

| 目录 | 面向 | 用法 |
|---|---|---|
| `kit/` | 任何人 | 双击 `kit/index.html`；`kit/panel.html` 是两栏面板（11 分类，默认收起） |
| `plugin/` | DSH 用户 | 可安装插件根：**插件 → 添加插件 → 选本地目录**，指到本包 `plugin/`；或 `plugin_manager install_bundle` |
| `source/` | 二次开发 | 与 `kit/` 相同的分类目录 + 面板 + 清单 + README + 来源说明（沿用旧交付约定） |
| `RELEASE.md` | 所有人 | 本文件（置于压缩包顶层） |

`plugin/` 内含 `kit/`、`docs/`、`locale/`、`LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md`，不含 `scripts/`、`dist/`、`node_modules/`、`.git/`。

## 构建发布包

```bash
npm run build:release      # node scripts/build-release.mjs
```

Node 22+，仅用内置模块，无第三方依赖。产物 `dist/atomic-kit-all-<version>.zip`（当前 1.3.0）。条目确定性排序、POSIX `/` 路径、UTF-8 文件名；默认以 `package.json` 的修改时间作为 zip 时间戳（可用 `--mtime <ISO 时间>` 覆盖）。脚本会先校验版本元数据、许可文件与公开文本，再输出大小、条目数与 SHA-256，并清理 `dist/` 里的旧版本包。

## 组件（193）

`controls/` 18 · `sliders/` 10 · `inputs/` 12 · `pickers/` 13 · `nav/` 4 · `overlays/` 14 · `feedback/` 14 · `gestures/` 13 · `motion/` 29 · `mechanisms/` 12 · `originals/` 54

各分类的组件举例与完整说明见根目录 [`README.md`](README.md)、机器可读清单 `kit/manifest.json` 与可视化索引 `kit/index.html`。更早的 136 个组件时的排查与视觉巡检记录见 `kit/README.md`（历史段落，不代表当前版本）。

## 许可

整体 MIT（Copyright (c) 2026 KongQ-i，见 `LICENSE`）。139 个原创/干净室重写里，133 个是 DawnUI 行为描述的干净室重写，6 个是 v1.2.0 / v1.3.0 新增的原创实现（命令面板、模态对话框、六位验证码、可撤销提示条、列表滑出操作、日期范围选择）；54 个 `originals/` 是 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）原版拆分件，文件头保留来源注释，`NOTICE-ORIGINALS.md` 收录上游许可全文。
