# Atomic 组件库 · kit

给 DeepSeek Harness（DSH）的 Agent 就绪 UI 交互组件库的素材目录：206 个自包含单文件 HTML（152 个原创/干净室重写 + 54 个 UI Moments MIT 衍生）。这里的 `index.html` 是可直接双击的浏览器索引，`panel.html` 是两栏预览面板，`manifest.json` 是机器可读清单。安装插件、Agent 工具和仓库总览请看根目录 [README.md](https://github.com/KongQ-i/atomic-kit#readme)。

每个 `.html` 是一个**自包含**控件：无外部文件、无依赖、无网络请求，保存下来双击就能跑。

## 来源与许可

controls/ … mechanisms/ 的 133 个交互描述参考 [DawnUI](https://github.com/csuyincs-creator/dawnui)（csuyincs-creator，PolyForm Noncommercial 1.0.0）。本目录**未使用其任何代码**——只读它的行为描述作为功能规格，实现全部重写，因此以 **MIT** 授权，可商用。v1.2.0 新增的命令面板、模态对话框、六位验证码 3 个，v1.3.0 新增的可撤销提示条、列表滑出操作、日期范围选择 3 个，v1.4.0 新增的滚动高亮导航、时间选择、下拉选择、侧边抽屉 4 个，v1.5.0 新增的单日期选择、多选下拉、搜索补全、气泡浮层 4 个，v1.6.0 新增的颜色选择器 1 个，以及 v1.7.0 新增的右键菜单、穿梭框、级联选择、数字步进输入 4 个，对照通用交互模式独立实现，同样是 MIT 原创件。

## 约定

| 项 | 规则 |
|---|---|
| 结构 | 单文件：`<style>` + 结构 + `<script>`，不引外链、不联网 |
| 尺寸 | 按 390×844 手机视口设计，`max-width: 420px` 居中，一屏放得下不滚动 |
| 主题 | `:root` 亮色 + `@media (prefers-color-scheme: dark)` 覆盖 |
| 令牌 | `--page --surface --raised --ink --ink-2 --ink-3 --rail --accent --accent-soft --spring --shadow --font`；字号只有 `--fs-cap:12px / --fs-body:13px / --fs-title:17px / --fs-num:20px` |
| 无障碍 | 语义元素 + `role`/`aria-*`；全部可 Tab；状态用 `role="status" aria-live="polite"` 播报 |
| 排版 | 字号 ≥12px、正文对比 ≥4.5:1、触控目标 ≥44px、不叠字、不断行、不溢出 |
| 动效 | `--spring` 弹性；`prefers-reduced-motion: reduce` 下关掉过渡与循环 |
| 安全 | 不用 `eval` / `new Function`；不 `innerHTML` 拼用户输入 |

## v1.7.0 验证（2027-01-02，206 个组件）

新增 4 个原创组件：`overlays/context-menu.html`（右键菜单）、`pickers/transfer.html`（穿梭框）、`pickers/cascader.html`（级联选择）、`inputs/number-input.html`（数字步进输入）。四者均为 MIT 原创实现，不复制第三方源码；只新增这四个组件 HTML，旧组件 HTML 未动。实现契约见仓库 `docs/v1.7.0-spec.md`。

- 团队 QA 6900 / 6900 项通过：右键菜单 755、穿梭框 1937、级联选择 2002、数字步进输入 670、接入集成 468、全库加载回归 1068（含 1030 次页面加载）；lead 独立复核 83 / 83 项通过。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：四个新组件浅/深色各 3 态共 24 次扫描，全部 0 条违规、0 incomplete。
- 行为实测覆盖：右键菜单真实右键与 Shift+F10 / ContextMenu 键打开、视口内 clamp 定位、↑↓ 跳过禁用回绕、Home/End、Enter/Space 执行、Esc 回来源行、Tab 自然续走、外部点击不强拉焦点、删除行后焦点去向与四条精确 status；穿梭框 `aria-multiselectable` 双列表、roving tabindex、全选 `aria-checked` true/mixed/false、`aria-disabled` 移动按钮、Space/Enter 勾选、方向键/Home/End 仅移焦、双击穿梭与焦点/roving 重算、空态、六条精确 status 与保存；级联选择三级数据、文档流内非模态 dialog、分支激活截断/保留规则、叶子即提交、←→↑↓/Home/End/Enter/Space/Esc/Tab/Shift+Tab、外部点击、重开回显 applied、精确 `已选择：…。`；数字步进输入 `role=spinbutton`、±1 边界 `aria-disabled`、↑↓/Home/End、Enter/blur 提交、3 位/越界钳制/空值恢复/非法字符剥除、三条精确 status 与 `isComposing` 忽略。
- 全库 206 个组件 × 5 种模式 = 1030 次加载：标题均非空、0 console error / pageerror、0 外链请求；旧 202 个组件 HTML 与 1.6.0 逐字节相同。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `右键菜单`、`穿梭框`、`级联选择`、`数字步进` 及各 slug 搜到；`list` 206 条（inputs 16 / pickers 18 / overlays 17）。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入，不代表真实读屏 / 实体触屏 / 所有浏览器；axe 只按 WCAG A/AA 标签；旧组件沿用此前深度审查，本轮只做加载回归。

## v1.6.0 验证（历史，2027-01-01，202 个组件）

新增 1 个原创组件：`pickers/color-picker.html`（颜色选择器，slug `color-picker`），MIT 原创实现，不复制第三方源码；只新增这一个组件 HTML，旧组件 HTML 未动。实现契约见仓库 `docs/v1.6.0-spec.md`。

- 团队 QA 1927 / 1927 项通过：颜色选择器 846 项、接入集成 71 项、全库加载回归 1010 项（202×5 次页面加载）；lead 独立复核 44 / 44 项通过。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：颜色选择器浅/深色各 3 态（关闭、打开默认、打开非默认）共 6 次扫描，全部 0 条违规、0 incomplete。
- 功能与交互：触发按钮带色块与当前色值，展开文档流内非模态 `role="dialog"`；12 色预设 `radiogroup`（roving tabindex、方向键含网格上下回绕、Home/End），色相/饱和度/亮度/不透明度四个原生 range 滑块与 `<output>` 同步，Hex 输入支持 3 位与 6 位（可带 `#`）实时校验、非法时 `aria-invalid` 拦截提交并提示；「应用颜色」提交并关闭聚焦回触发器、取消与 Esc 还原并播报、外部点击与再点触发器关闭不写状态、重开回显已提交值；所有可见文字 ≥14px。
- 全库 202 个组件 × 5 种模式 = 1010 次加载：标题均非空、0 console error / pageerror、0 外链请求；旧 201 个组件 HTML 与 1.5.0 逐字节相同。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `颜色选择`、`取色器`、`color-picker` 等词搜到；`list` 202 条（pickers 16）。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入，不代表真实读屏 / 实体触屏 / 所有浏览器；axe 只按 WCAG A/AA 标签；旧组件沿用此前深度审查，本轮只做加载回归。

## v1.5.0 验证（历史，2026-12-31，201 个组件）

新增 4 个原创组件：`pickers/date-picker.html`（单日期选择）、`inputs/multi-select.html`（多选下拉）、`inputs/autocomplete.html`（搜索补全）、`overlays/popover.html`（气泡浮层）。四者均为 MIT 原创实现，不复制第三方源码；只新增这四个组件 HTML，旧组件 HTML 未动。实现契约与取舍见仓库 `docs/v1.5.0-spec.md`。

- 团队 QA 2096 / 2096 项通过：单日期选择 259、多选下拉 246、搜索补全 295、气泡浮层 173、全库加载回归 1011（含 1005 次页面加载与 6 条汇总断言）、接入集成 112；lead 独立复核 77 / 77 项通过。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：四个新组件浅/深色各 3 态共 24 次扫描，全部 0 条违规、0 incomplete。
- 行为实测覆盖：单日期选择 role=grid 日历 roving tabindex、跨月方向键与 Home/End/PageUp/PageDown/Shift 年步进、min/max 外 `aria-disabled` 日期可漫游不可选、点选即提交并聚焦回触发器、Esc/取消/外部点击不改值；多选下拉 `aria-multiselectable` + `aria-activedescendant`、跳过禁用回绕、Enter/Space 单次切换不关弹层、chips 移除焦点规则、清空保持开闭态；搜索补全过滤顺序、`aria-selected` 跟随已提交值、键盘循环高亮、Enter/点击提交、Esc/外部关闭还原已提交值、空态提示与清空按钮、组字不拦截；气泡浮层锚定绝对定位与左对齐、非模态 Tab 自然离开且浮层保持打开、关注状态跨开关保留、四条关闭路径的焦点与 status 区分。
- 全库 201 个组件 × 5 种模式 = 1005 次加载：标题均非空、0 console error / pageerror、0 外链请求；四个新页面关闭初始态 390×844 单屏、打开态在 320×568 与 1280×900 无横向溢出；旧 197 个组件 HTML 与 1.4.0 逐字节相同。
- 索引修复：修正了 1.4 时 `index.html` 把下拉选择、时间选择、滚动高亮导航、侧边抽屉 4 个条目放进「状态控件」组导致组内条目数与角标不符的问题；现在 11 个分组的条目与 `manifest.json` 分类完全一致。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `tags` 搜到「单日期」「多选」「搜索补全」「气泡浮层」「autocomplete」「multi select」「popover」等；`list` 201 条（inputs 15 / pickers 15 / overlays 16）。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入，不代表真实读屏 / 实体触屏 / 所有输入法 / 所有浏览器；axe 只按 WCAG A/AA 标签；旧组件沿用此前深度审查，本轮只做加载回归。

## v1.4.0 验证（历史，2026-12-30，197 个组件）

新增 4 个原创组件：`nav/scrollspy-section-nav.html`（滚动高亮导航）、`pickers/time-picker.html`（时间选择）、`inputs/select.html`（下拉选择）、`overlays/side-drawer.html`（侧边抽屉）。四者均为 MIT 原创实现，不复制第三方源码；只新增这四个文件，旧组件未动。实现契约与取舍见仓库 `docs/v1.4.0-spec.md`。

- 团队 QA 890 / 890 项通过：滚动高亮导航 172、时间选择 226、下拉选择 191、侧边抽屉 208、全库加载回归 11、接入集成 82；lead 独立复核 102 / 102 项通过。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：滚动高亮导航浅深色各 2 态、时间选择浅深色各 3 态、下拉选择浅深色各 3 态、侧边抽屉浅深色各 3 态，共 22 次扫描全部 0 条违规。
- 行为实测覆盖：滚动高亮导航 30% 探针逐节高亮、顶部 / 触底、点击 / Enter / Space 平滑滚动后聚焦标题并播报、打断 / 快速连点、Home/End、reduced-motion 即时；时间选择 打开 / 取消 / 应用 / 外部点击、↑↓ ±1 与 Page 键 ±5 / ±1 回绕、数字缓冲（2→5=05、7→5=05 分等）、预设只改草稿、焦点与 ARIA 同步；下拉选择 combobox/listbox + `aria-activedescendant`、跳过禁用项与回绕、Enter/Space/Escape/Tab/外部点击、多字符 typeahead、重置与状态播报；侧边抽屉原生 `showModal`、滑入滑出、Tab 圈、Esc / 遮罩 / 关闭取消、重置只改草稿、应用更新汇总与重开回显、背景锁定与焦点归还。
- 全库 197 个组件 × 5 种模式 = 985 次加载：标题均非空、0 console error / pageerror、0 外链请求；四个新页面 390×844 单屏、320 宽无横向溢出；390 / 320 下侧边抽屉右缘贴视口、footer 在视口内可点；旧 193 个组件 HTML 与 1.3.0 逐字节相同。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `tags` 搜到「滚动高亮」「时间选择」「下拉选择」「侧边抽屉」「scrollspy」「combobox」「drawer」等；`list` 197 条（inputs 13 / pickers 14 / nav 5 / overlays 15）。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入，不代表真实读屏 / 实体触屏 / 所有输入法 / 所有浏览器；axe 只按 WCAG A/AA 标签；旧组件沿用此前深度审查，本轮只做加载回归。

## v1.3.0 验证（历史，2026-12-29，193 个组件）

新增 3 个原创组件：`feedback/undo-toast.html`（可撤销提示条）、`gestures/swipe-actions-row.html`（列表滑出操作）、`pickers/date-range-picker.html`（日期范围选择）。三者均为 MIT 原创实现，不复制第三方源码；只新增这三个文件，未动旧组件。实现取舍见仓库 `docs/v1.3.0-spec.md`。

- 团队 QA 398 / 398 项通过：静态检查、三个新组件 × 五模式（390 浅 / 390 深 / 1280 / 320 / 390 reduced-motion）布局、行为与 axe-core，以及全库 193 × 5 加载回归。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：可撤销提示条浅深色各 3 态、列表滑出操作浅深色各 3 态、日期范围选择浅色 5 态 + 深色 4 态，共 21 次扫描全部 0 条违规。
- 行为实测覆盖：可撤销提示条 6 秒超时提交、悬停 / 焦点 / 后台三因暂停与恢复、撤销、局部 Esc、重置；列表滑出操作 鼠标拖拽阈值与速度吸附、橡皮筋、互斥、点外关闭、触屏 CDP 左滑 / 纵向 / touchCancel、键盘「更多操作」路径、归档 / 删除 / 撤销与焦点；日期范围选择 指针与键盘选择、反向重置开始日、同日单日、悬停 / 键盘预览与 260ms 去抖、应用 / 取消 / 清空 / 最近 7 天、跨年与边界 clamp、月份按钮禁用、Tab 顺序。
- 全库 193 个组件 × 5 种模式 = 965 次加载：标题均非空、0 console error / pageerror、0 外链请求；三个新页面 390×844 单屏、320 宽无横向溢出；日期范围选择 320 打开态 7 列各约 44.57×44px；可撤销提示条在 320 / 390 的 toast 不遮挡重置按钮；旧 190 个组件 HTML 与 1.2.0 逐字节相同。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `tags` 搜到「撤销」「左滑」「日期范围」「toast」「date picker」等；`list` 193 条。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入（含 CDP 合成触摸），不代表真实读屏 / 实体触屏 / 所有浏览器；旧组件沿用此前深度审查，本轮只做加载回归；Scrollspy Section Nav 尚未实现。

## v1.2.0 验证（历史，2026-12-28，190 个组件）

新增 3 个原创组件：`overlays/command-palette.html`（命令面板）、`overlays/modal-dialog.html`（模态对话框）、`inputs/otp-input.html`（中文名「六位验证码」，避开 `originals/code-shake` 已用的「验证码输入」）。三者均为 MIT 原创实现，不复制第三方源码；只新增这三个文件，未动旧组件。

- 团队 QA 229 / 229 项通过：静态检查、三个新组件 × 五模式（390 浅 / 390 深 / 1280 / 320 / 390 reduced-motion）布局、行为与 axe-core。
- axe-core（wcag2a / 2aa / 21a / 21aa / 22aa）：命令面板浅深色关闭+打开态、模态对话框浅深色关闭+打开态、六位验证码浅深色初始+错误态，均为 0 条违规。
- 行为实测覆盖：命令面板筛选/方向键循环/Enter/Escape/遮罩/Tab 不逃逸/焦点归还/静止指针不改活动项；模态对话框默认焦点/焦点循环/取消与确认/Esc/遮罩/滚动锁恢复/可重复打开；六位验证码逐格输入/粘贴/自动填充/Backspace/方向键/Esc/错误态与成功态/重发。
- 全库 190 个组件 × 5 种模式 = 950 次加载：标题均非空、0 console error / pageerror、0 外链请求；新增 3 页在 320 宽无横向溢出、390×844 单屏、可见文字 ≥12px、可见交互目标 ≥44px。
- 工具与页面检索：`atomic_kit find`、`kit/index.html`、`kit/panel.html` 均可按 `tags` 搜到「弹窗」「验证码」「OTP」「命令面板」「cmdk」等。
- 限制同仓库根 `RELEASE.md`：验证基于无头 Edge 与合成输入，不代表真实读屏/实体触屏/所有浏览器；旧 187 个组件沿用 1.1.2 深度审查，本轮只做加载回归。

## 自检记录（2026-12-12）

136 个组件做过一轮全量 bug 排查，方法四条：①静态审计（脚本语法、重复 id、`getElementById`/`aria-*` 悬空引用、外链、`eval`、<12px 字号、`--ink-3` 文字色、`pointercancel` 兜底、`aria-valuenow` 是否真被更新）；②无头 Edge 逐页加载 + 合成指针/键盘事件，收集 `window.onerror`、`unhandledrejection`、`console.error/warn`；③`check_design` 双尺寸逐屏复量；④几何换算复核（唱臂针尖落点这类）。

修掉的真问题：

| 文件 | 问题 | 修法 |
|---|---|---|
| `set07/intent-tooltip.html` | `requestAnimationFrame` 永久空转，且不理会 `prefers-reduced-motion` | 空闲（指针不在、提示收起、速度归零）自动停循环，指针移动时重启；页面隐藏时取消 |
| `set07/ellipsis-pager.html` | 拖拽期间非当前页码用 `--ink-3`，对比度 3.38:1 | 改 `--ink-2`（5.75:1） |
| `set07/find-bar.html` | 输入框 placeholder 3.38:1；侧条拖拽捕获指针后没显式释放 | placeholder 改 `--ink-2`；补 `pointerup`/`pointercancel` 释放 |
| `set07/ghost-complete.html` | 灰字建议 3.38:1；有候选时 Tab 被吞，`Shift+Tab` 也走不了（焦点陷阱） | 改 `--ink-2`；`Shift+Tab` 一律放行 |
| `set07/split-button.html` | 键帽提示 `--ink-3` 3.38:1 | 改 `--ink-2` |
| `set05/set05-25-trash-drop.html` | 拖拽后在框外松手，浏览器补发的 click 会被当成点击删除 | 加 `swallowClick` 吞掉拖拽后的那次 click |
| `set05/set05-13-underline-tabs.html` | 4 个 tab 都在 Tab 序列里（缺 roving tabindex）；`aria-controls` 指向 JS 动态改名后才存在的 id | 初始 `tabindex` 0/-1/-1/-1；面板固定 `id="panel"`，所有 tab 指向它 |
| `set06/set06-33-checkpoint-save.html`<br>`set06/set06-34-cooldown-resend.html` | reduce 下只把 `animation-duration` 压到 .001ms，`infinite` 的动画变成每秒几十万次的空转，仍在耗 CPU | 通配规则补 `animation-iteration-count: 1`，动画瞬间结束、`animationend` 照常触发 |
| `set08/set08-22-sync.html`<br>`set08/set08-29-progress-bar.html` | reduce 里写 `.spin { animation: none }` / `.bar span { animation: none }`，权重低于 `.spin.a` / `.bar .s2`，压不住，转圈和扫光仍在跑 | 改成 `animation: none !important` 并补齐 `.a/.b`、`.s1/.s2` |

排查未发现的问题类别（确认干净）：脚本语法错误 0、重复 id 0、`getElementById` 悬空 0、外链/`eval` 0、`pointercancel` 缺兜底 0、`aria-valuenow` 未更新 0、无键盘路径的自绘控件 0、`<12px` 字号 0、缺少 `:focus-visible` 0。

> 以上是 2026-12-12 第一轮（当时范围）的历史记录，不覆盖 2026-12-14 对全部 187 个组件的复审。

## 全量审查（2026-12-14，187 个组件）

本轮逐文件复审了 133 个干净室重写 + 54 个 UI Moments 原版衍生，并在无头 Edge 中跑了 187 个组件 × 5 种模式（390 浅色、390 深色、1280 桌面、320 窄屏、390 减弱动态效果）的全量加载、axe-core、键盘/指针/触摸与 reduced-motion 探针。**修订 149 个组件 HTML**，修掉全部已确认的 P1 及核心 P2，余留 P3 记录在完整报告里。

主要修复：

- **自包含**：删除 36 个 `originals/` 控件引用不存在字体的 `@font-face`，不再产生 404；54 个原版页用 data URI 内联 favicon。
- **原版布局**：修复单页 grid 压缩 `.page` 的 bug；桌面/移动 stage 恢复 420×220 / 306×190，不再误触容器查询；18 个加载动效页去掉恒多出的 48px 纵向滚动。
- **正确性**：修复签名自动清空定时器、就地编辑倒带中误保存、加购/小票/撤回等定时器竞态、双触发快捷键、触摸起点失效、pointercancel 误提交、内存泄漏等。
- **无障碍**：axe-core 浅/深色 WCAG 违规清零；修 Label in Name、button-name、ARIA 角色/属性、隐藏焦点、焦点归还，以及低对比焦点环。
- **减弱动态效果**：空转 rAF/interval 在静置时清零；reduce 下按钮/文案与真实状态一致，静止帧可见；`sand-turn` 根节点动画也暂停。
- **窄屏**：320px 横向溢出从 6 页降到 3 页（余下 3 项为 P3 记录）。

构建/复测结果：187 个 HTML 脚本语法错误 0、重复 id 0；五模式加载 0 console error / 0 资源失败 / 0 页面异常；axe-core 的 WCAG 标签违规 0（仅剩 54 个原版演示页无 h1 的 best-practice 提示）；reduce 静置 0 个运行中无限动画、0 个空转 rAF/interval。详细问题表、验收入口、限制与剩余项见仓库根目录的 `RELEASE.md` 和 `docs/DETAIL.md`（发布包中为顶层 `RELEASE.md` 与 `plugin/docs/DETAIL.md`）。

## 视觉巡检（2026-12-13）

静态检查查不出「画错了」这类问题，所以又用 CDP 按 390 视口逐页整页截图（`Emulation.setDeviceMetricsOverride` + `captureBeyondViewport`），拼成 12 张接触表逐张看，疑点再单屏放大。136 页都过了一遍，明暗两套主题都看（后来按要求删掉 3 个）。

修掉的问题：

| 文件 | 问题 | 修法 |
|---|---|---|
| `set06/set06-08-peel-reveal.html` | 折角 `.flap` 的 `opacity` 默认 0，只有拖动时才出现；静止时整块贴纸没有任何「可以揭」的暗示，面板看上去是空的 | 折角常显 24px，用 `conic-gradient` 画右下角楔形、`color-mix(in srgb, var(--ink) 18%, transparent)` 取色，明暗主题都有对比；贴回后同样的折角恢复 |
| `set04/set04-02-rubber-search.html` | 收起态是 152px 的长条，里面只有一个放大镜，看着像空输入框 | 收起态宽 56px（图标 44 + 两侧 6px），展开仍是整行 |
| `set05/set05-08-toast-stack.html` | 后两层等宽、只留一个点，读起来像三行空白卡 | 每层左右各内收 10px，露出边缘当叠放层次 |
| `set06/set06-04-geneva-pager.html` | `.page__art` 是三根灰色圆角条，像骨架屏而不是图 | 换成太阳圆点 + `clip-path` 山形剪影 |
| `set07/inline-edit.html` | 样例项目名写作「Dawn 重写」 | 改「首页改版」 |
| `set07/peek-link.html` | 样例链接指向上游仓库 `csuyincs-creator/dawnui` | 换 `vercel/next.js` |

另外给 136 个文件都补了 `<meta name="dsh-design" content="web">`，工作台不再把它们当「未标类型」的页面。

## 复核后删除

用户逐个复核后判定「不合适」，已删除（连带索引行、README 表格行）：

| 组件 | 原因 |
|---|---|
| 指纹扫描 fingerprint | 图标化太强，不像真实控件 |
| 唱片搓碟 vinyl-scrub | 交互含义弱，与整体调性不搭 |
| 面容识别 face-id | 与隐私光圈功能重复 |

## 复核后重做（2026-12-13 第二轮）

用户在 ego 里逐个点过之后提了一批问题，逐条重做。这一轮里最普遍的一类根因是：**SVG 元素没有 `offsetWidth`**，原作者用 `void el.offsetWidth` 强制重排来重启动画，对 SVG 拿到的是 `undefined`，重排没发生，动画自然不重播——已全局改成 `void el.getBoundingClientRect()`（涉及 27 个文件 35 处）。

| 组件 | 用户反馈 | 改法 |
|---|---|---|
| 圆点公转 dot-revolve | 圆点没对齐圆环 | 轨道 `inset` 从 -14px 收到 -7px，圆点圆心落在环带中线上 |
| 橡皮搜索框 rubber-search | 搜索框圆心没对齐 | 去掉 `gap`，收起态内容宽正好 44，图标居中 |
| 半月蚀 eclipse-half | 偏心 | 月牙改为沿 136px 轨道公转（轨道盒与圆环同径），不再绕自身以外的一点摆 |
| 粘滞标签栏 gooey-tab-bar | 动效不明显 | 重写为 470ms 两段形变：头端先甩、尾端滞后 + 压扁下垂 + 过冲余颤；原实现 union 恒等于目标框导致只剩位移 |
| 下划线标签 underline-tabs | 动效太快 | 520ms、主段 364ms，宽度先到目标 1.16 倍再回收，spring 曲线 |
| 信号扫描 signal-scan | 右上一道圆弧看不懂 | 原实现是四段同尺寸旋转边框弧，改为 SVG 四道同心弧（r=40/68/96/124，±50°），从源点向外依次点亮 |
| 星标闪耀 star-spark | 取消后重新收藏不旋转 | SVG 用 `offsetWidth` 重排无效，改 `getBoundingClientRect()` |
| 日夜切换 day-night | 切得太快、不鲜明 | 620ms，夜色用 `clip-path: circle()` 从左下角漫过，日面被咬成月牙，星点随遮罩同步亮起 |
| 挂锁解锁 padlock | 开锁前后对比不够 | 锁梁抬起 22px 并以右腿为轴转 15°、锁孔由实心变透光小孔、状态色同步为绿（5.47:1），380ms |
| 齿轮配对 gear-pairing | 啮合不精准、不精致 | 用统一模数 6.8 / 齿数 18:12 生成齿形（齿顶弧+近似渐开线直侧+齿根弧，压力角 14.4°），中心距 102 = 分度圆相切，齿顶齿根留 0.5px 间隙，转角严格按 1.5 传动比 |
| 槽轮翻页 geneva-pager | 主动轮没对齐 | 圆心距改为几何解 d=a/sin(π/z)=31.11，转角由 `atan2` 解算而非线性近似，起动角让拨销正对槽口中心线 |
| 按压弹出 push-latch | 销子与心形凸轮可以去掉 | 删除凸轮与销子图形及约 40 行 JS，机构感改由托盘推出/收回的弹簧运动承担 |
| 折页菜单 concertina-menu | 「N I E A」是什么 | `⌘`/`⇧` 字形在字体栈里显示不出来，改成文字键帽 `Ctrl N` / `Ctrl Shift A` |
| 立体卡片 pop-up-card | 字体与柱状图重合 | 面版改纵向 flex，文案块置顶、柱图占剩余行且高度用百分比，两者不再叠压 |
| 穿线排序 threaded-select | 线穿得太单调 | 连线改右凸贝塞尔弧；已穿实线 2.2px、未穿虚线 1.3px；节点画实心点、弧中画小点、末端箭头，切换时 320ms `stroke-dashoffset` 描线 |
| 液态日期 liquid-dates | 提示框是方形、胶囊过渡僵硬 | 提示框改 12px 圆角 + 浅阴影并夹在轨道内；区间端点 `border-radius:999px`，中间格 0，圆角 220ms 过渡 |
| 磁力吸附 magnetic-dock | 文件移入后文件夹不关闭 | 放入成功后先张开盖、420ms 后自动合拢，状态行同步 |
| 隐私光圈 privacy-iris | 不符合真实光圈形式 | 原来是一个挖了六边形的圆盘；改为六片叶片（孔边直边 + 外缘斜边错位成螺旋），全开时叶片完全退出镜片外 |
| 存档旗帜 checkpoint-save | 旗帜太生硬垂下 | 矩形 clip-path 换真 SVG 旗面路径（上边微弓、下边随重力下垂），状态变化用阻尼曲线插值 560ms，静止时轻摆 |
| 省略分页 ellipsis-pager | 点击不切页 | `setPointerCapture` 把 click 重定向到容器导致委托失效，激活改到 `pointerup` 处理，click 只服务键盘 |
| 幽灵补全 ghost-complete | 邮箱检测覆盖不全 | 换完整邮箱正则，补全区在 `@` 之后按域名池（gmail/outlook/qq/163/company.cn…）补全，半成品 `ada@gm` 也能补 |
| 索引滑条 index-scrubber | 气泡被覆盖 | 气泡 `z-index:30`，`top` 去掉过渡、夹在索引条内 |
| 就地编辑 inline-edit | 倒带撤回抽搐 | 原来改 `readOnly` 会立即变色且 26ms 递归重算命；改 rAF 按时间取字、锁字号与宽度、收尾只做淡入 |
| 优先级工具栏 priority-toolbar | 拖不动 | 像素→档位折算有死区、手柄被布局推着跑；改为档位模型（右移 44px 收一档）+ 手柄钉在行右端 |
| 安全三角菜单 safe-triangle-menu | 途经其他选项菜单消失 | 三角判定用了局部坐标却传视口坐标，永远判不中；改为视口坐标、安全区含卡片+菜单+走廊，关闭前 160ms 缓冲 |
| 地图选点 pin-drop | 存在死区 | 图钉改为可落点，整块地图都是有效触区，装饰层 `pointer-events:none`，坐标按可用区夹取 |
| 单选跳跃 radio-hop | 落点不准 | 去掉 `top:28px` 与 `--y` 的重复叠加，目标位置由 `getBoundingClientRect()` 量行中心 |
| 满意度 satisfaction | 表情不够生动 | 参数化 SVG + 260ms 补间：眼型（斜线/圆点/大圆/弯月/眯眼）、嘴曲率、眉高、脸颊四组同时变 |
| 亮度 brightness | 圆点与框重合 | 轨道 44→48、圆点 26→30、两端圆心内收 23px，圆点全程留 8px 间隙 |

## 目录结构

按**用途**分类存放（不再按 DawnUI 的 set 分组）；每个文件仍完全自包含（单独拷走也能跑，不依赖同目录其他文件）。文件名保持原 slug 不变，分类信息在每目录的 `_category.json`、根目录 `manifest.json` 与 `index.html` 里。

| 目录 | 分类 | 数量 |
|---|---|---|
| `controls/` | 状态控件 · Controls | 18 |
| `sliders/` | 滑块与刻度 · Sliders & Scales | 10 |
| `inputs/` | 输入与编辑 · Inputs & Editing | 16 |
| `pickers/` | 选择与排序 · Pickers & Sorting | 18 |
| `nav/` | 导航与标签 · Navigation | 5 |
| `overlays/` | 菜单与浮层 · Menus & Overlays | 17 |
| `feedback/` | 反馈与状态 · Feedback & Status | 14 |
| `gestures/` | 拖拽与手势 · Drag & Gestures | 13 |
| `motion/` | 加载与动效 · Loading & Motion | 29 |
| `mechanisms/` | 机械与模拟 · Mechanics & Simulation | 12 |
| `originals/` | UI Moments 原版 · Originals（MIT 衍生） | 54 |

合计 206（152 + 54）。分类是「这个组件主要解决什么」的单一归属，不按来源、不按动画类型；跨类的（例如带拖拽的开关）按主要交互归类。

早期验收方式：`preview_page` + `check_design`，三种尺寸（375×667、390×844、430×932）亮色全量通过，零问题才算「已验证」（这是第一轮 136 个时的历史做法；187 个时的结果见上面的全量审查；190 个时的结果见下方「v1.2.0 验证」；193 个时的结果见下方「v1.3.0 验证」；197 个时的结果见上方「v1.4.0 验证」；201 个时的结果见上方「v1.5.0 验证」；202 个时的结果见上方「v1.6.0 验证」；206 个时的结果见上方「v1.7.0 验证」）。`spotlight-hint` 在 375×667 下高 722px 会滚 55px，其余 32 个三种尺寸均一屏。

## 完整清单

不再在 README 里维护逐条表格——两份机器可读的清单跟着文件一起走：

- `index.html`：206 个组件的可视化索引，按分类分组，可搜索（含关键词别名）。
- `panel.html`：与 DSH 插件面板一致的两栏浏览界面（左分类收起列表 + 右实时预览）。
- `manifest.json`：每条含 `path` / `slug` / `category` / `group` / 中英文名 / `license` / `source`；命令面板、模态对话框、六位验证码、可撤销提示条、列表滑出操作、日期范围选择、滚动高亮导航、时间选择、下拉选择、侧边抽屉、单日期选择、多选下拉、搜索补全、气泡浮层、颜色选择器、右键菜单、穿梭框、级联选择、数字步进输入等条目带 `tags` 检索别名。

## originals/ 与许可

`originals/` 的 54 个是 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）原版的拆分件：36 个控件从上游 6 个分组页按控件切开、18 个加载动效由上游 `motifs.mjs` 定义生成宿主页。标记、样式、脚本沿用上游实现，每文件头部保留 `Derived from guanmo-ai/ui-moments` 注释。

其余 152 个里，133 个是对 DawnUI（PolyForm Noncommercial）行为描述的干净室重写（未使用其代码），19 个是 v1.2.0–v1.7.0 新增的原创实现。合并后整体仍是 MIT，分发时保留 `LICENSE` 与 `NOTICE-ORIGINALS.md` 即可。

2026-12-17 时合计 **187 个**：133 个干净室重写 + 54 个 UI Moments 原版。其中第一批 33 个（set07 Instruments）+ 第二批 103 个，减去复核后删除的 3 个。DawnUI 的 180 个里可重写的部分已全部以 MIT 覆盖（其余 41 个与 ui-moments 原版重复，直接用原版）。v1.2.0 新增 3 个原创件后合计 **190 个**（136 + 54）；v1.3.0 再新增 3 个原创件后合计 **193 个**（139 + 54）；v1.4.0 再新增 4 个原创件后合计 **197 个**（143 + 54）；v1.5.0 再新增 4 个原创件后合计 **201 个**（147 + 54）；v1.6.0 再新增 1 个原创件后合计 **202 个**（148 + 54）；v1.7.0 再新增 4 个原创件后合计 **206 个**（152 + 54）。
