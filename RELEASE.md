# Atomic 组件库 · 1.6.0

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库：**202 个自包含单文件 HTML（148 个原创/干净室重写 + 54 个 UI Moments MIT 衍生），MIT 许可。** 本版新增颜色选择器一个原创组件（组件 201 → 202），补齐表单主题色/外观自定义场景；1.5.0 既有 201 个组件 HTML 未改。

## 1.6.0 变更

### 新增组件（201 → 202）

- **颜色选择器 `pickers/color-picker.html`**（slug `color-picker`，MIT，original implementation）：「品牌主题色」场景，触发按钮 `#cp-trigger`（`aria-haspopup="dialog"`、内部色块 `#cp-trigger-fill` + `#cp-value` 显示当前色值，初始 `#2563EB`）在卡片文档流内展开非模态 `role="dialog"` `#cp-popup`（`aria-modal="false"`，不遮罩不锁背景）。弹层从上到下：44px 高的 Hex 输入 `#cp-hex`（配 44×44 预览块 `#cp-preview` / `#cp-preview-fill`）→ 12 色预设 `role="radiogroup"`（4 列网格，按钮 `role="radio"`、`aria-checked` 仅在 `draftAlpha===100` 且 hex 匹配时置真，roving tabindex 恰好一个 `tabindex="0"`）→ 色相（0–360°）、饱和度（0–100%）、亮度（0–100%）、不透明度（0–100%）四个原生 `<input type="range">`（自身高 44px）配同名 `<label>` 与 `<output>` → 「取消」「应用颜色」操作按钮。草稿色与已应用色分离：滑块 `input` 实时按 HSL 公式重算草稿 hex 与预览但不写状态；打开、选预设与合法 Hex 输入时用精确 hex 更新滑块、不反向重算覆盖草稿 hex（防四舍五入漂移）；Hex 支持 3 位（展开）与 6 位（可省 `#`，统一大写 6 位），非法输入设 `aria-invalid="true"` 且不影响已提交色。提交（点「应用颜色」或 Hex 框非组字 Enter）写回 `#cp-value` 与触发器色块、同步关闭、焦点回触发器并播报 `已应用颜色：…。`（alpha=100 为 `#RRGGBB`，alpha<100 为 `#RRGGBBAA`，末两位为 `Math.round(alpha*255/100)` 的大写 hex）；取消 / Esc 播报 `已取消，颜色未更改。` 并回焦触发器；非法 Hex 提交保持打开、焦点留 Hex 框并播报 `颜色格式不正确，请输入 6 位或 3 位十六进制色值。`；再点触发器或外部 `pointerdown` 关闭不改值、不写 status、不强拉焦点；重开回显已提交色。预设键盘支持 ←/→ ±1 回绕、↑/↓ ±4（mod 12）回绕、Home/End 首尾并选中；Tab 自然顺序 `#cp-hex` → 当前 roving 预设 → 四个滑块 → 取消 → 应用 → 外部 `#cp-next`，Shift+Tab 从 Hex 回触发器，全程浮层保持打开。所有可见文字 ≥14px，全部按钮与输入框 ≥44×44px；打开为单次 160ms opacity 关键帧淡入（`.is-entering` 于 `animationend` 移除），关闭同步 `hidden`，reduced-motion 下无动画。
- 文件自包含、单内联脚本（IIFE + `'use strict'`）、无外链、无网络请求、无 `eval` / `new Function` / `innerHTML =` / `http(s)` 字符串；沿用亮暗令牌与 `prefers-reduced-motion`。**原有 201 个组件 HTML 与 1.5.0 逐字节相同，未改动。**

### 元数据、文档与版本

- `kit/manifest.json` 版本升 `1.6.0`、`builtAt` 更新、202 条；新记录插在 `pickers` 末尾（`date-picker` 之后），带 `license: "MIT"`、`source: "original implementation"` 与 9 个 `tags`；旧 201 条顺序与内容不变。分类计数 pickers 15 → 16，其余不变（合计 202；原创/干净室重写 147 → 148）。
- `kit/panel.html` DATA 同步 202 条与分组计数；`kit/index.html` 标题/h1 改 202，`pickers` 组新增条目并把角标改为 16（11 组保持每组 `li` 数 = 角标 = manifest 分类数且顺序一致），新条目 `data-tags` 含全部 tags 与 slug `color-picker`；`index.js`、`package.json`、`locale/*.json` 同步 **202 / 148 / 1.6.0**。
- `README.md`、`docs/DETAIL.md`、`kit/README.md`、`kit/如何分享.md`、`RELEASE.md` 与两份 `NOTICE-ORIGINALS.md`（v1.2.0–v1.6.0 原创实现 15 个）同步更新；新增 `docs/v1.6.0-spec.md` 契约文档；`dist/atomic-kit-all-1.6.0.zip` 生成并删除 1.5.0 旧包。1.5.0 及更早记录保留在下方作为历史。

## 1.6.0 验证记录（2027-01-01）

环境：Windows、无头 Edge（headless）、`playwright-core 1.66.1`、`axe-core 4.14.1`；独立 QA 与 lead 集成测试脚本在临时 QA 目录运行（未放进仓库与发布包），验收后清理。最终全量 `node qa.mjs --smoke` 为 **fresh 完整实跑（非 resume 续跑）** 输出；四个组件文件以外的原有 201 个 HTML 未改，测试前后冻结文件哈希无漂移。首轮 QA 曾报 15 条红灯：其中 5 条经核实是测试自身口径问题（alpha 滑块 input 按契约也会重算 draftHex、取消后重开应保留取消播报、展开态 trigger 背景按 date-picker 惯例覆盖为 `--surface` 等），3 条对应文档/zip 尚未完成发布的中间态（已补齐），另有 2 条同类重复断言一并修正口径；**最终实现缺陷为 0**。文档验证数字填入后重新打包，并再次跑严格无占位 integration 终验。

- **团队 QA：1927 / 1927 项通过（0 失败）**：颜色选择器 `cp` 套件 846/846（11.2s）、接入集成 `integration` 套件 71/71（1.8s）、全库加载回归 `smoke` 套件 1010/1010（56.1s，含 202×5=1010 次页面加载）。lead 另用独立脚本复核 manifest / 工具 mock / 路由 / 索引 / 面板（本地 HTTP 实测检索与 iframe 预览）**44 / 44 项通过**。
- **静态**：单内联 `<script>`（IIFE + `'use strict'`）且 `vm.Script` 编译通过；无重复 id；全文件无 `http://` / `https://` 字符串（含注释与 SVG）、外链标签、`@import` / `@font-face`、`eval` / `new Function` / `innerHTML` 赋值 / `document.write`；`lang="zh-CN"`、doctype、viewport、`meta dsh-design`、精确 `title`（`颜色选择器 · Color Picker`）、非空 `meta description`、精确 `h1`（`品牌主题色`）齐全；初始 `aria-*` 引用均可解析；初始 `status` 为空。
- **布局与排版（五模式 × 关闭 / 打开默认 / 打开非默认）**：五模式为 390×844 浅色、390×844 深色、1280×900、320×568、390×844 reduced-motion；关闭初始态在 390×844 单屏（`scrollHeight <= innerHeight`）；各模式开/关态均无横向溢出、可见元素右缘 ≤ 视口 +1px；所有可见文字 **≥14px**（无眉标/副标题/说明小字）；所有可见 `button` 与 `input`（含四个 range 滑块与 Hex 输入）实测渲染盒 ≥44×44px 且两两命中盒不重叠；关闭态 `#cp-trigger` 背景精确 `var(--raised)`，打开态按库内惯例为 `var(--surface)`；0 console error / pageerror / http(s) 请求；reduced-motion 下 computed `animation`/`transition` 均为 none / 0s 且 `getAnimations()` 为 0。
- **行为覆盖**：打开同步 draft 并焦点落 `#cp-hex`、打开时再点 trigger 关闭不写 status；12 色预设点击与 `←/→ ±1`、`↑/↓ ±4`（mod 12 回绕）、`Home/End` 选中并移动焦点、`aria-checked` 仅在 `alpha===100` 且 hex 精确相等时置真、roving `tabindex` 恒恰好一个 `0`；四个滑块 `input` 重算 `hslToHex` 与 `<output>` 文本、打开/选预设/合法 Hex 输入防往返漂移（如 `#EAB308` 滑块回算虽为 `#E7B008` 但不动滑块时草稿精确保持 `#EAB308`）；Hex 支持 3 位翻倍与 6 位、可带 `#`、大小写规范化，非法输入 `aria-invalid="true"` 不改草稿与预览，Enter（含 `isComposing` 组字忽略）与点击「应用颜色」均校验提交；提交后 `#cp-value` 精确为 `formatApplied`（如 alpha 50 → `#2563EB80`）且 `#cp-trigger-fill` computed `rgb/rgba` 匹配；取消 / 各处 Esc 精确播报 `已取消，颜色未更改。`，非法提交播报 `颜色格式不正确，请输入 6 位或 3 位十六进制色值。`；外部 `pointerdown`（`#cp-next`、`h1`、body 空白）关闭不改值、保持原 status 文本、不强拉焦点；重开回显最近一次 applied；Tab 完整序列 `cp-hex → roving preset → hue → sat → light → alpha → cancel → apply → cp-next` 与 Shift+Tab 回 trigger 全程浮层不关；每次打开为 160ms 单次 `cp-enter` opacity 动画、`animationend` 移除 `.is-entering`、重开可重播；实现 0 定时器 0 rAF，静置 650ms 无任何残留句柄。
- **axe-core 4.14.1**（tags `wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa`）：6 次扫描（390 浅/深 × 关闭 / 打开默认 / 打开非默认）全部 **0 violations、0 incomplete**（实现者另自测 10 次不同态扫描也全部 0 violations、0 incomplete）。
- **接入与检索**：manifest 1.6.0 / 202 / `builtAt` 更新，新记录位于 `pickers` 末尾（`date-picker` 之后），9 个 `tags` 精确，剔除后与 HEAD 旧 201 条逐条深相等且顺序不变；`pickers` 分类计数 15→16，其余不变；11 分类目录 HTML 恰 202；旧 201 个组件 HTML `git diff HEAD` 为 0。`package.json` / `locale` / 两份 NOTICE（15 个 v1.2–v1.6 原创）同步；`index.js` mock 上下文里工具描述/常驻提示/技能均为 202/148 无旧计数残留，`find` 多关键词命中 `color-picker`、`list pickers` 16 条、`get` 与磁盘源码一致、路由返回 200 且字节一致并拦截路径穿越。`kit/index.html` 11 组「角标 = `li` 数 = manifest 分类数」且组内 href 顺序与 manifest 完全一致（含新条目 slug 检索），`kit/panel.html` DATA 202 且检索点击后 iframe 真实加载标题 `颜色选择器 · Color Picker`。
- **发布包**：`dist/atomic-kit-all-1.6.0.zip`（生成后重新填入最终验证数字再打包，删除旧 1.5.0 包）；解包/包内条目校验确认版本元数据 1.6.0 / 202、包内关键文件哈希与仓库逐字节一致，且不含 `scripts/`、`node_modules`、`.git` 或旧 zip。严格无占位 integration 复验 71/71 通过。
- **限制**：仅无头 Edge（Chromium）+ 合成键盘/鼠标输入；未做真实读屏器（NVDA/VoiceOver）朗读、实体触屏设备与非 Chromium 浏览器测试（组件交互基于原生 input/range/button 与 pointer/click/keydown，无 touch 专用事件流，风险低）；axe 只按 WCAG A/AA 标签，不含 best-practice；既有 201 个组件沿用此前深度审查，本轮只对全库做五模式加载回归。

## 1.5.0 变更（历史）

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库：**201 个自包含单文件 HTML（147 个原创/干净室重写 + 54 个 UI Moments MIT 衍生），MIT 许可。** 本版新增单日期选择、多选下拉、搜索补全、气泡浮层四个原创组件（组件 197 → 201），补齐常用表单与浮层原语；同时修正 1.4 浏览器索引里四个新条目放错分组的问题。1.4.0 既有组件 HTML 未改。

## 1.5.0 变更

### 新增组件（197 → 201）

- **单日期选择 `pickers/date-picker.html`**（slug `date-picker`，MIT，original implementation）：「预约日期」场景，触发按钮 `aria-haspopup="dialog"` 显示当前已选日期（初始 `2026-03-15`），文档流内展开非模态 `role="dialog"` 日历弹层。日历为 `table[role="grid"]`（周一开头，7 列，非当月补齐格为空格），可选范围 `2026-03-05` 至 `2026-04-15`，范围外日期按钮 `aria-disabled="true"` 仍可被方向键漫游聚焦但不接受选择。roving tabindex 恰好一个日期按钮 `tabindex="0"`；支持 ←/→ ±1 天、↑/↓ ±7 天（跨月自动切月并把焦点放到新日期按钮）、Home/End 当月首尾日、PageUp/PageDown 跨月同日（不足钳到月末）、Shift+PageUp/PageDown 跨年同日；今天设 `aria-current="date"`。点可用日（或在其上按 Enter/Space）立即提交、同步 `aria-selected` 与 `#date-value`、关闭弹层、焦点回触发按钮并播报 `已选择日期：YYYY-MM-DD。`；取消按钮 / Esc 不改值并播报 `已取消，日期未更改。`；再点触发按钮或外部点击关闭不改值不写 status；重开视图与焦点回到已应用日期；打开 160ms 淡入、关闭同步完成，reduced-motion 无动画。
- **多选下拉 `inputs/multi-select.html`**（slug `multi-select`，MIT，original implementation）：「标签筛选 · 项目标签」场景，`button[role="combobox"]`（`aria-labelledby` 引用标签与「已选 N 项」摘要）+ 文档流内 `ul[role="listbox"][aria-multiselectable="true"]`，5 个选项（设计评审、测试验收初始选中；前端开发、数据分析未选；运维发布 `aria-disabled="true"` 标「停用」）。上方 chips 列表显示当前已选项，每个 chip 带 ≥44×44px 的移除按钮（含精确无障碍名称）。键盘焦点留在触发按钮，用 `aria-activedescendant` 与 `.is-active` 标记活动项：↑/↓ 跳过禁用并回绕，Home/End 到首尾可用项，Enter/Space 切换活动项选中且弹层保持打开（防原生 button 二次 click），Esc 关闭并保留已切换的选择，Tab 关闭并自然移焦；点击可用项切换选中并移活动项、点禁用项无效、点空白不关闭。chip 移除同步选中与摘要并按规则放置焦点；「清空」按钮一键清空全部选择（弹层原本打开则保持打开）；所有切换/移除/清空/外部关闭按契约播报状态。
- **搜索补全 `inputs/autocomplete.html`**（slug `autocomplete`，MIT，original implementation）：「城市搜索」场景，`input[role="combobox"][aria-autocomplete="list"]`（初始空值）配「清空搜索」与展开/收起切换按钮。内置 8 个城市按固定顺序匹配中文子串或拼音前缀：仅聚焦输入框不自动弹层；键入即过滤并打开建议列表、活动项指向第一个匹配项并播报 `找到 N 个城市。`，无匹配时显示 `id="ac-empty"` 的非 option 提示并播报 `未找到匹配城市。`（移除 `aria-activedescendant`）。↑/↓ 循环移动高亮（`.is-active` 与 `aria-activedescendant` 同步，不改输入值）、Home/End 首尾；Enter 或点击 option 提交城市名到输入框与 `committedCity`、关闭弹层并播报 `已选择城市：城市名。`（`aria-selected` 标记已提交项而非高亮项）；Esc / 切换收起 / 外部点击关闭并把输入框还原为 `committedCity`（外部点击不强制移焦）；「清空搜索」清空值与已提交城市并打开全部 8 项建议；组字期间（`isComposing` / `Process`）不拦截方向键、Enter、Esc；打开 160ms 淡入、关闭同步完成，reduced-motion 无动画。
- **气泡浮层 `overlays/popover.html`**（slug `popover`，MIT，original implementation）：「成员资料」卡片中的非模态锚定浮层（`role="dialog" aria-modal="false"`，`position: absolute` 紧跟触发按钮下方 8px、左对齐、宽度 `min(320px, 100%)`，不使用 `position: fixed` 或模态 `dialog`）。触发按钮可见文本与无障碍名称均为「查看详情」（`aria-haspopup="dialog"`、`aria-expanded` 同步）。打开后焦点移到成员姓名标题（`tabindex="-1"`）：Tab 自然经过「关注成员」→「关闭」→ 浮层外的「查看全部成员」按钮（离开浮层时浮层保持打开），Shift+Tab 自然回触发按钮（非模态不圈定焦点）。「关注成员」切换 `aria-pressed` 与「已关注」文本并播报 `已关注林晓。` / `已取消关注林晓。`，浮层不关、焦点留按钮、关注状态跨开关保留；Esc、关闭按钮、再点触发按钮、外部点击均同步关闭（前两种与 Esc 播报 `已关闭资料卡。` 并把焦点送回触发按钮；toggle 关闭与外部点击不写 status，外部点击不强制移焦）；reduced-motion 无动画。
- 四个文件均自包含、单内联脚本、无外链、无网络请求、无 `eval` / `new Function` / `innerHTML`；沿用亮暗令牌与 `prefers-reduced-motion`。**原有 197 个组件 HTML 与 1.4.0 逐字节相同，未改动。**

### 索引修正与元数据

- **浏览器索引分组修正**：1.4 时 `kit/index.html` 把 `select`、`time-picker`、`scrollspy-section-nav`、`side-drawer` 四个 `<li>` 一并放进了「状态控件」`<ul>`，造成该组 22 个条目但角标为 18、其余四组各少 1 个条目。本版按 `manifest.json` 重建全部 11 个分组的 `<ul>`，现在每组 `<li>` 数量、角标与 manifest 分类计数完全一致（201 个唯一链接），并保留各新条目的 `data-tags`。
- `kit/manifest.json` 版本升 `1.5.0`、`builtAt` 更新、201 条；4 条新记录插在各自分类现有条目末尾（inputs 先 `multi-select` 后 `autocomplete`），带 `license: "MIT"`、`source: "original implementation"` 与 `tags`；旧 197 条顺序与内容不变。
- `kit/panel.html` 内嵌 DATA 由 manifest 同步更新（201 条与分组计数）；`index.js` 常驻提示 / 技能 / 工具描述的计数与描述同步 **201 / 147**；`package.json`、`locale/*.json` 同步 **1.5.0 / 201 / 147**。

### 文档与版本

- `README.md`、`RELEASE.md`、`docs/DETAIL.md`、`kit/README.md`、`kit/如何分享.md`、`NOTICE-ORIGINALS.md`（及 `kit/` 副本）同步 1.5.0 / 201 / 147+54 与 14 个原创实现；新增 `docs/v1.5.0-spec.md` 记录四个组件的交互契约与元数据约定。
- `dist/atomic-kit-all-1.5.0.zip` 生成并删除 1.4.0 旧包；1.4.0 及更早的变更与验证记录保留在本文件下方作为历史。

## 1.5.0 验证记录（2026-12-31）

环境：Windows、无头 Edge（headless）、`playwright-core 1.66.1`、`axe-core 4.14.1`；独立 QA 与 lead 集成测试脚本在临时 QA 目录运行（未放进仓库与发布包），验收后清理。过程中宿主 DSH 曾重启两次，四个组件文件冻结哈希始终未变；最终结果为重新完整实跑（非 resume 续跑）的输出。

- **团队 QA：2096 / 2096 项通过（0 失败）**：单日期选择 259、多选下拉 246、搜索补全 295、气泡浮层 173、接入集成 112、全库加载回归 1011（含 1005 次页面加载断言与 6 条汇总断言）。lead 另独立复核 manifest / 工具 mock / 索引分组归位 / 面板浏览器检索预览 **77 / 77 项通过**。
- **静态**：四个新文件各只有一个内联 `<script>`（IIFE + `'use strict'`）且语法可编译；无重复 id；全文件无 `http://` / `https://` 字符串、外链标签、`@import` / `@font-face`、`eval` / `new Function` / `innerHTML` 赋值 / `document.write`；`html lang="zh-CN"`、doctype、viewport、`meta dsh-design`、精确 `title`、非空 `meta description` 齐全；初始态 `aria-controls` / `aria-labelledby` 引用均可解析；初始 status 为空。
- **布局五模式**（390×844 浅色、390×844 深色、1280×900、320×568、390×844 reduced-motion）：四个页面关闭初始态在 390×844 均单屏（`scrollHeight <= innerHeight`）；五模式初始态与打开态（含单日期切月、多选全选 4 个启用项形成 4 chips、搜索补全 8 项全量列表、气泡浮层关注态）均无横向溢出、所有可见元素右缘 ≤ 视口 +1px；可见文字字号 ≥12px；所有可见 `button` / `input` / `[role=option]` / `.chip-remove` 渲染盒 ≥44×44px 且相邻按钮命中盒不重叠；0 console error / pageerror / http(s) 请求；reduced-motion 下 computed 动画/过渡为 none / 0s；气泡浮层打开后 `top - trigger.bottom ≈ 8px`、左缘差 ≤2px、内部按钮 `elementFromPoint` 命中自身不被遮挡。
- **行为实测覆盖**：四个组件按契约逐项验证了键盘分支（含回绕、跳过禁用、Home/End/PageUp/PageDown/Shift 步进、Enter/Space 单次触发防二次 click、Esc、Tab/Shift+Tab 自然顺序与焦点归属）、所有打开与关闭路径的 `hidden` / `aria-expanded` / `aria-activedescendant` / `aria-selected` / `aria-pressed` / roving `tabindex` 同步、精确 status 文案与「不写 status = 保持前值不变」、重开回显与状态保留（多选即时生效、搜索补全 `committedCity` 还原、日期按 `applied` 重置视图、浮层关注状态保留）、非 reduced 160ms（150–180ms）opacity 淡入与重播、关闭同步 `hidden`、静置 650ms 无残留 rAF/interval/setTimeout 与无无限动画；搜索补全 `isComposing` / `Process` 合成事件不拦截。
- **axe-core**（WCAG 标签 `wcag2a` / `wcag2aa` / `wcag21a` / `wcag21aa` / `wcag22aa`）：四个组件各在 390 浅/深色扫 3 态（关闭、打开默认、打开非默认修改态）= **24 次扫描，全部 0 violations 且累计 0 incomplete**。
- **全库回归**：11 个分类目录下组件 HTML 恰好 201 个（不含 `index.html`、`panel.html`）× 5 种模式 = **1005 次加载全部通过**（390 浅、390 深、1280、320、390 reduced 各 201/201），标题非空、0 console error / pageerror / 外链请求；**原有 197 个组件 HTML 与 1.4.0（git HEAD）逐字节相同**。
- **接入与检索**：integration 112 / 112 与 lead 独立复核 77 / 77 通过——manifest 1.5.0 / 201、`builtAt` 更新、分类计数 inputs 15 / pickers 15 / overlays 16、4 条新记录字段与 tags 正确且位于各自分类末尾（inputs 先 `multi-select` 后 `autocomplete`）、旧 197 条与 Git HEAD 顺序与内容一致；`package.json` 1.5.0、`locale` 201/147、两份 NOTICE 14 个原创实现清单同步；`index.js` mock 上下文里工具/提示/技能均含 201 与 147，`find` 中英文关键词包含对应新 slug、`list` 201 行各分类条数正确、`get` 返回与磁盘一致的源码、webServer 路由返回 1.5.0/201 manifest 与 4 个新 HTML 且拦截越界路径；`kit/index.html` 每组 `li` 数 = 角标 = manifest 分类数（1.4 分组错位已修复）、浏览器检索与 Escape 恢复 201；`kit/panel.html` 初始 `201 / 201`、DATA 组计数正确、检索并点击后 iframe 真实加载对应组件且标题正确、0 错误 0 外链。
- **过程中修掉的测试口径问题（非实现缺陷，组件未为此改动）**：① Playwright `page.click` 对 `aria-disabled="true"` 有内建可点击门控，禁用项改用手动坐标 `page.mouse.click` 测试真实 pointerdown/click；② 「不写 status」语义为保持进入路径前文本不变，早期测试误断言恒为空串，改为快照前值比较（空与非空前值均覆盖）；③ `file://` 下父页跨源读 iframe `contentDocument` 为 null，改用 Playwright 帧树读取；④ 搜索补全一张截图里第二行出现浅灰底，经 computed style 与 `matches(':hover')` 核查是弹层上移后静止鼠标悬停触发的 `:hover` 而非活动项 `.is-active`，截图前移开鼠标重拍后画面单高亮正确；⑤ 索引页 4 个新条目 `data-tags` 末尾补充 slug，使按带连字符的 slug 也能检索（manifest `tags` 不变）。
- **限制**：仅无头 Edge（Chromium）+ 合成键盘/鼠标输入；未做真实读屏器（NVDA/VoiceOver）朗读、实体触屏设备与非 Chromium 浏览器测试（日期/多选/搜索补全内部没有基于 touch 专用事件流的手势逻辑，主要监听 pointer/click/keydown，风险低）；`beforeinput` 与 IME 仅以合成事件验证；axe 只按 WCAG A/AA 标签，不含 best-practice；既有 197 个组件沿用此前深度审查，本轮只对全库做五模式加载回归。

## 1.4.0 变更（历史：产品补缺包 · 第三批）

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库：**197 个自包含单文件 HTML（143 个原创/干净室重写 + 54 个 UI Moments MIT 衍生），MIT 许可。** 本版是「产品补缺包」第三批：新增滚动高亮导航、时间选择、下拉选择、侧边抽屉四个原创组件（组件 193 → 197），`docs/v1.2.0-spec.md` 的 7 个候选至此全部落地；1.3.0 既有组件未改。

## 1.4.0 变更（历史：产品补缺包 · 第三批）

### 新增组件（193 → 197）

- **滚动高亮导航 `nav/scrollspy-section-nav.html`**（slug `scrollspy-section-nav`，MIT，original implementation）：一屏「季度复盘」长文，6 个章节装在约 320px 高的可聚焦滚动区（`role="region"`、`tabindex="0"`）里，上方一组胶囊章节导航（`nav aria-label="章节导航"`，6 个链接自然 Tab；390 / 320 宽均为 2 列×3 行换行，全部可见）。滚动时用 rAF 合并的滚动监听计算当前章节（顶部第一节、触底最后一节，其余取越过 30% 探针线的最后一节），同一时刻恰好一个链接 `aria-current="location"`；点击 / Enter / Space 跳转：立即高亮目标、滚动期间不抖回、到达（`scrollend` / 滚动到目标 / 900ms 兜底先到者）后把焦点移到目标 `h2`（`tabindex="-1"`）并播报 `已跳到 03 预算执行。`（目标 top 钳制到 `maxScroll`，第 6 节也能正确到达）；用户 wheel / touch / 滚动键打断时丢弃本次跳转、不移动焦点、不播报、按当前位置重算高亮。普通滚动不改变焦点；`Home` / `End` 在导航内移首尾焦点；320×568 下滚动区 300px 保持单屏；reduced-motion 立即到位、无过渡与定时器；空闲无 rAF。
- **时间选择 `pickers/time-picker.html`**（slug `time-picker`，MIT，original implementation）：「预约提醒」卡片，触发按钮「提醒时间 09:30」`aria-haspopup="dialog"`，在文档流内展开非模态 `role="dialog"` 弹层（不是覆盖层）。弹层内两个 `role="spinbutton"` 文本输入（小时 0–23、分钟 0–59，初始 `09:30`）配冒号，4 个快捷时间（09:00、12:30、15:00、18:30），以及「取消」「设定提醒」。快捷按钮与键盘只改草稿并播报 `待设定时间 HH:MM。`：↑/↓ 回绕 ±1，PageUp/PageDown 分钟 ±5、小时 ±1，Home/End 到 0/23 或 0/59，数字输入带一位缓冲（`2`→`5` = 05 时、`1`→`4` = 14 时、分钟 `7`→`5` = 05），Backspace/Delete 清 0，`beforeinput` 过滤移动端非数字；`aria-valuenow` / `aria-valuetext` 随值同步。「设定提醒」才写回触发值与 `已设为` 状态并归还焦点；「取消」、Esc、外部 pointerdown、再点触发按钮都只关闭不改值并播报 `已取消，提醒时间未更改。`；重开草稿从已应用时间开始；160ms 淡入淡出，reduced-motion 即时。
- **下拉选择 `inputs/select.html`**（slug `select`，MIT，original implementation）：「订单设置 · 默认发货仓」表单字段。整行 `button[role="combobox"]` + 文档流内 `ul[role="listbox"]`（5 个 `role="option"`：上海仓（华东）初始选中、北京仓（华北）、广州仓（华南）、成都仓（西南）、西安仓（西北）`aria-disabled="true"` 并标「暂停发货」）；焦点始终留在触发按钮，打开时用 `aria-activedescendant` 标记活动项，↑/↓ 跳过禁用并首尾回绕，Home/End，Enter/Space 选中，Escape / 再点触发 / Tab / 外部点击关闭（取消不改值），typeahead 按 `data-label` 中文前缀匹配（500ms 缓冲；IME 组字不拦截，见限制）。选中后更新触发按钮值、`aria-selected` 与状态 `默认发货仓已改为 北京仓（华北）。` 并把焦点留在触发按钮；弹层 pointerdown 保持焦点；独立「恢复默认仓」按钮复位并播报 `已恢复默认发货仓：上海仓（华东）。`；160ms 淡入淡出，reduced-motion 即时。
- **侧边抽屉 `overlays/side-drawer.html`**（slug `side-drawer`，MIT，original implementation）：「订单筛选」页，卡片显示当前筛选汇总与「筛选」按钮；点开从右侧滑入的原生模态 `dialog.showModal()`（宽 `min(340px, 100vw - 32px)`，240ms 滑入 + 200ms 遮罩淡入，reduced-motion 即时）。抽屉含「订单状态」与「配送方式」两组原生 radio（样式化为 2 列 44px 选项格），底部「重置」「应用筛选」。打开时按已应用条件同步草稿、焦点置标题、`body.is-locked` 锁背景滚动；Tab 焦点圈只在抽屉内循环（radio 组取选中项），`focusin` 兜底。关闭按钮 / Esc（`cancel` 事件）/ 点遮罩都按取消处理：不改汇总、状态 `已取消，筛选条件未更改。`、滑出后焦点回打开按钮；「重置」只把草稿改回默认并播报待确认；「应用筛选」才更新汇总（如 `待发货 · 自提`）与 `已应用筛选：待发货 · 自提。`，滑出后焦点回打开按钮并解锁；重开草稿保持上次已应用值。
- 四个文件均自包含、无外链、无依赖、无 `eval` / `new Function` / `innerHTML`；沿用亮暗令牌与 `prefers-reduced-motion`。**原有 193 个组件 HTML 与 1.3.0 逐字节相同，未改动。**

### 检索与元数据

- `kit/manifest.json` 四条新记录带 `license: "MIT"`、`source: "original implementation"` 与 `tags`：`select`（下拉选择、选择器、下拉框、下拉菜单、select、dropdown、combobox、listbox、option）、`time-picker`（时间选择、时间选择器、时间、时刻、time、time picker、time input、spinbutton）、`scrollspy-section-nav`（滚动高亮、章节导航、目录、滚动监听、scrollspy、section nav、table of contents、anchor navigation）、`side-drawer`（侧边抽屉、抽屉、侧滑面板、筛选面板、drawer、side drawer、side sheet、panel）。
- `kit/panel.html` 内嵌 DATA 由 `kit/manifest.json` 重新生成；`kit/index.html` 静态条目、标题与分类计数更新；`index.js` 常驻提示 / 技能 / 工具描述的计数与描述同步 **197 / 143**；`package.json`、`locale/*.json` 同步 **1.4.0 / 197 / 143**。

### 文档与版本

- `README.md`、`RELEASE.md`、`docs/DETAIL.md`、`kit/README.md`、`kit/如何分享.md`、`NOTICE-ORIGINALS.md`（及 `kit/` 副本）同步 1.4.0 / 197 / 143+54 与 10 个原创实现；新增 `docs/v1.4.0-spec.md` 记录四个组件的交互契约、元数据与验收要点；`docs/v1.2.0-spec.md` 状态更新为 7 项全部实现。
- `dist/atomic-kit-all-1.4.0.zip` 重新生成并删除 1.3.0 旧包；1.3.0 及更早的变更与验证记录保留在本文件下方作为历史。

## 1.4.0 验证记录（历史，2026-12-30）

环境：Windows、无头 Edge（headless）、`playwright-core 1.66.1`、`axe-core 4.14.1`；测试脚本在会话工作区临时运行（未放入发布包），测试后清理。

- **团队 QA：890 / 890 项通过**（滚动高亮导航 172、时间选择 226、下拉选择 191、侧边抽屉 208、全库加载回归 11、接入集成 82），另由 lead 独立复核 manifest / 工具 mock / 索引与面板浏览器检索 102 / 102 项通过。
- **静态**：四个新文件各只有一个内联 `<script>` 且语法可编译；无重复 id；无 http(s) 外链 / 外链标签 / `@import` / `@font-face`、无 `eval` / `new Function` / `innerHTML` 赋值 / `document.write`；`html lang="zh-CN"`、`doctype`、`viewport`、`meta dsh-design`、`title` 含 `·`、`meta description` 齐全；初始态 `aria-controls` / `aria-labelledby` / `aria-describedby` 等引用均可解析；manifest 1.4.0 / 197 条、slug 唯一、路径全部存在、分类目录组件 HTML 197 个（另加 `index.html`、`panel.html` 共 199 个文件）；四条新记录均有 MIT / original implementation / tags。
- **布局五模式**（390×844 浅色、390×844 深色、1280×900 桌面、320×568 窄屏、390×844 reduced-motion）：四个新页面无横向溢出；390×844 下四页关闭态均单屏，时间选择与下拉选择打开态仍单屏；320 宽与 1280 桌面无横向溢出；可见文字 ≥12px（新页面实测最小 13px 的正文/标签与 12px 的选项辅助信息）；可见交互目标 ≥44×44px（滚动链接、时间输入 ≥52px、触发按钮 ≥48px、选项、抽屉内 radio 标签与按钮等）；0 console error / pageerror；0 http(s) 请求；reduced-motion 静置时无可见过渡/动画。
  - 滚动高亮导航：320×568 用媒体查询把滚动区 320→300px 保持单屏；6 个章节在 30% 探针线下逐节高亮正确，顶部第一节 / 触底第六节；标签条 390 / 320 均 2 列×3 行换行、全部链接可见（见 `docs/v1.4.0-spec.md` 的实现取舍）。
  - 时间选择：390×844 浅/深与 320、1280 的打开态无溢出；4 个快捷时间一行放得下；字段行与操作按钮在 320 宽仍 ≥44px。
  - 下拉选择：390 / 320 打开态 5 个 option 全部可见且 ≥44px 高；弹层在文档流内，不遮挡页面；打开时焦点留在触发按钮。
  - 侧边抽屉：390 宽抽屉 340px、320 宽 288px（左侧保留 32px 遮罩可点），右缘贴视口右边；320×568 打开态 `#drawer-apply` / `#drawer-reset` 完整在视口内且可点；关闭态页面单屏。
- **可访问性与行为实测**：
  - 滚动高亮导航：初始唯一 `aria-current="location"` 在 01、`scrollTop=0`、status 空；点击 / Enter / Space 后目标 section 顶部对齐（第 6 节目标钳制到 `maxScroll=950`）、滚动期间 active 立即指向目标且不抖回、到达（`scrollend` / 滚动到位 / 900ms 兜底先到者）后焦点在对应 `h2#…-title`（`tabindex="-1"`）、status `已跳到 0X 名称。`；普通滚动不抢焦点不播报、不写 `location.hash`；wheel / 触摸 / 滚动键打断后不聚焦不播报、active 回到当前位置；快速连点以最后一次为准；Home / End 只移焦点；Tab 可到 6 个链接与滚动区；滚动区聚焦后 PageDown 能滚动并跟随高亮；reduced-motion 立即到位且无定时器；空闲无 rAF/interval。
  - 时间选择：初始 09:30、关闭 `hidden + inert`、无空闲定时器；点触发打开同步 `hidden=false + aria-expanded=true`、焦点到小时输入并全选、draft 从已应用值开始；预设只改草稿并播报 `待设定时间 HH:MM。`、焦点留预设、不关闭不改触发值；`#apply-time` 写回 `#time-value`、焦点回触发、status `提醒时间已设为 HH:MM。`、重开草稿为新值；取消 / Esc / 外部 pointerdown / 再点触发都只关闭不改值并播报 `已取消，提醒时间未更改。`（外部点击不强制移焦；Esc / 取消 / toggle 焦点回触发）；↑/↓ 小时与分钟均 ±1 回绕（分钟 30→31 / 30→29），PageUp/PageDown 分钟 ±5、小时 ±1，Home/End 到 0/23 与 0/59；数字缓冲小时 `2`→`5`=05、`1`→`4`=14，分钟 `7`→`5`=05、单个 `7`=07、超 1000ms 或第三位另起、Backspace/Delete 清 0、非数字不改变值、`beforeinput` 拦截移动端非数字、blur 补齐两位；每次变化同步 `aria-valuenow` / `aria-valuetext`；160ms opacity 淡入淡出，reduced-motion 同步开关，关闭淡出期间 `inert` 不进 Tab；旋转/文本动画不作用于背景后仍保持焦点与可读；Tab 顺序 触发→小时→分钟→4 预设→取消→应用。
  - 下拉选择：初始值上海仓（华东）、`aria-expanded=false`、关闭态无 `aria-activedescendant`、唯一 `aria-selected=true` 在 sh，无障碍名称含「默认发货仓」与当前值；点击触发或关闭态 ↓/↑ 打开，活动项为当前选中，焦点留在触发按钮；↑/↓ 跳过禁用 `xa` 并首尾回绕（从 cd 再按 ↓ 回 sh，从 sh 按 ↑ 到 cd），Home / End 到首 / 尾可用项，`aria-activedescendant` 与 `.is-active` 同步；Enter / Space 选中且不触发原生按钮二次切换；Escape 不改值关闭，Tab 关闭并自然到 `#reset-select`；外部点击不改值、不抢焦点；点击禁用项无效、点击空白不关闭；点击可用项更新 `#select-value`、`aria-selected`、关闭并最终 `hidden`、焦点回触发、status `默认发货仓已改为 北京仓（华北）。`；已选项再选也关闭并播报；typeahead 500ms 多字符缓冲：`北`→bj、`北` 后 120ms 内 `京`→缓冲「北京」仍命中 bj、`北` 快按 `广`→退化为 `广`→gz、`西` 无启用项匹配保持原活动项（不落禁用 xa）、`上`→sh、超过 500ms 重新开始、IME composing 不拦截；`#reset-select` 复位 sh 并播报 `已恢复默认发货仓：上海仓（华东）。`、焦点留在重置按钮；160ms 淡入淡出（reduced 即时），关闭态弹层不可 Tab / 点击、无空闲定时器。
  - 侧边抽屉：点击 `#open-drawer` 同一任务内 `dialog.open + :modal`、`showModal` 只调用一次，起始 `translateX(100%)`，240ms 后到位 `translateX(0)`、遮罩从透明到 `rgba(15,15,18,.42)`（暗色遮罩不透明度 0.62）；焦点立即在 `#drawer-title`、`body.is-locked`；Tab 圈在 标题→`#close-drawer`→当前选中状态 radio→当前选中方式 radio→`#drawer-reset`→`#drawer-apply`→回 `#close-drawer` 间循环，Shift+Tab 反向含标题处到末项；radio 组内方向键只改草稿、不改 summary / status；关闭按钮 / Esc（cancel 事件）/ 点遮罩 x=10 三条路径均取消：不改 applied / summary，status `已取消，筛选条件未更改。`，关闭中忽略重复操作，动画结束后 `dialog.close()`、焦点回 `#open-drawer`、解锁；重开草稿回到 applied（不保留被取消的草稿）；`#drawer-reset` 只把两组 radio 回 all/all，不关闭不改 summary，status `已重置为默认条件，按应用筛选确认。`；应用 shipped+local 后 summary 立即 `已发货 · 同城配送`、status `已应用筛选：已发货 · 同城配送。`，关闭后焦点回打开按钮，重开草稿为 shipped/local；再应用 pending+express 同样验证；reduced-motion 同步开关、无定时器/rAF；关闭后 Tab 不进入抽屉；关闭中快速点打开不重复 `showModal`（按 closing 忽略）。
- **axe-core**（WCAG 标签：wcag2a / wcag2aa / wcag21a / wcag21aa / wcag22aa）：滚动高亮导航浅/深色各 2 态（初始、跳转后）= 4 次；时间选择浅/深色各 3 态（关闭、打开 09:30、草稿改到 15:00）= 6 次；下拉选择浅/深色各 3 态（关闭、打开活动=已选 sh、键盘移动到 bj）= 6 次；侧边抽屉浅/深色各 3 态（关闭、打开默认、打开并改选非默认组合）= 6 次；共 **22 次扫描全部 0 条违规**（含 keyboard 焦点环额外检查亦为 0）。
- **全库回归**：197 个组件 × 5 种模式 = **985 次加载**（390 浅、390 深、1280、320、390 reduced 各 197/197），标题均非空、0 console error / pageerror / 外链请求；原 193 个组件 HTML 与 1.3.0（git HEAD）逐字节相同，无旧组件改动。
- **接入与检索**：integration 82 / 82 通过：manifest 1.4.0 / 197、`builtAt` 更新、分类 inputs 13 / pickers 14 / nav 5 / overlays 15、旧 193 条与 Git HEAD 顺序与内容一致；`kit/index.html` 标题 / h1 197、197 链接、分组计数与 `data-tags`、按「滚动高亮 / 时间选择 / 下拉选择 / 侧边抽屉 / drawer / scrollspy / combobox / time picker」检索、空态、Escape 清空；`kit/panel.html` 初始 197 / 197、DATA 组计数、按 tags 搜到并预览四个新组件、空态与恢复；`index.js` 用 mock DSH 上下文：工具描述 / 常驻提示 / 技能描述 / 技能正文含 197 与 143，`find` 的「滚动高亮 / 章节导航 / scrollspy / 时间选择 / 时间 / time picker / 下拉选择 / 选择器 / select / dropdown / combobox / 侧边抽屉 / 抽屉 / drawer / 筛选面板」等查询全部命中所属新组件，`list` 11 个分类条数全部正确，4 个 `get` 返回完整源码、路径、许可提示，未知 slug 有明确提示。
- **验证中修掉的实现偏差**：时间选择的分钟 ↑/↓ 初版误用 ±5，经独立 QA 指出后改为 ±1（PageUp/PageDown 仍 ±5）；下拉选择的 typeahead 初版对换字符重置，经 lead 裁决改为标准的多字符前缀缓冲（500ms 内不同字符也追加）。独立 QA 的其余首轮红灯均为测试口径问题（如把 `index.html`/`panel.html` 计入组件数、动画采样时刻、关闭中重开路径），核对规格后修正测试，不属于组件缺陷。
- **限制**：仅无头 Edge 与合成输入（无新增触屏手势组件；时间选择的移动端虚拟键盘只由 `beforeinput` 合成验证，IME 组字只以合成 `isComposing` / `Process` 事件验证不拦截），不代表真实读屏、实体设备、所有输入法或所有浏览器/设备组合；axe 只按 WCAG A/AA 标签，不含 best-practice；滚动高亮在非 Chromium 的 `scrollend` 行为只依赖 900ms 兜底与滚动到位判断，未实测；四个新组件的完整行为与 axe 验证仅覆盖上述环境，既有 193 个沿用此前深度审查、本轮只做五模式加载回归。

## 1.3.0 变更（历史：产品补缺包 · 第二批）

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

## 1.3.0 验证记录（历史，2026-12-29）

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
- `docs/v1.2.0-spec.md` 的 7 个候选组件已在 1.2.0 / 1.3.0 / 1.4.0 全部实现（第 7 项 Scrollspy Section Nav 在 1.4.0）。v1.4.0 的四个新组件同样未做真实读屏、实体设备与实体触屏验证；下拉选择的 typeahead 对中文输入法组字不按前缀匹配（用户仍可用方向键或点击），时间选择的直接输入只接受数字；滚动高亮的平滑滚动依赖脚本 + 兜底定时器，未在所有旧浏览器上实测。
- 1.3.0 的触屏验证基于无头 Edge + CDP 合成触摸事件（`Input.dispatchTouchEvent`），不代表实体触屏设备的手感与所有浏览器组合；真实读屏未测。

## 目录

公开仓库本身是 DSH 可安装的插件根：`index.js`、`client.js`、`cordis.patch.yml`、`icon.svg`、`package.json`、`kit/`、`locale/`、`docs/`、`LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md`（维护者另有 `scripts/`）。在 DSH 里通过插件索引安装，或用「添加插件 → 选本地目录」指向仓库根目录。

`dist/atomic-kit-all-1.4.0.zip` 是给人工下载的离线合集（不进入 Git，随 GitHub Releases 提供），解压后的结构：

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

Node 22+，仅用内置模块，无第三方依赖。产物 `dist/atomic-kit-all-<version>.zip`（当前 1.6.0）。条目确定性排序、POSIX `/` 路径、UTF-8 文件名；默认以 `package.json` 的修改时间作为 zip 时间戳（可用 `--mtime <ISO 时间>` 覆盖）。脚本会先校验版本元数据、许可文件与公开文本，再输出大小、条目数与 SHA-256，并清理 `dist/` 里的旧版本包。

## 组件（202）

`controls/` 18 · `sliders/` 10 · `inputs/` 15 · `pickers/` 16 · `nav/` 5 · `overlays/` 16 · `feedback/` 14 · `gestures/` 13 · `motion/` 29 · `mechanisms/` 12 · `originals/` 54

各分类的组件举例与完整说明见根目录 [`README.md`](README.md)、机器可读清单 `kit/manifest.json` 与可视化索引 `kit/index.html`。更早的 136 个组件时的排查与视觉巡检记录见 `kit/README.md`（历史段落，不代表当前版本）。

## 许可

整体 MIT（Copyright (c) 2026 KongQ-i，见 `LICENSE`）。148 个原创/干净室重写里，133 个是 DawnUI 行为描述的干净室重写，15 个是 v1.2.0–v1.6.0 新增的原创实现（命令面板、模态对话框、六位验证码、可撤销提示条、列表滑出操作、日期范围选择、滚动高亮导航、时间选择、下拉选择、侧边抽屉、单日期选择、多选下拉、搜索补全、气泡浮层、颜色选择器）；54 个 `originals/` 是 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）原版拆分件，文件头保留来源注释，`NOTICE-ORIGINALS.md` 收录上游许可全文。
