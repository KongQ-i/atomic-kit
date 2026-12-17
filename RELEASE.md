# Atomic 组件库 · 1.1.3

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库：**187 个自包含单文件 HTML（133 个干净室重写 + 54 个 UI Moments MIT 衍生），功能与 1.1.2 相同，MIT 许可。** 本版是 GitHub 开源发布（<https://github.com/KongQ-i/atomic-kit>）前的合规与文档准备。

## 1.1.3 变更（GitHub 开源发布准备）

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

## 验证记录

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

## 已知限制与遗留

- 3 个窄屏 320px 横向溢出属低优先 P3；54 个上游衍生演示页无 `h1`（best-practice 提示）保持上游结构未改。
- 验证限于无头 Edge 与合成输入，未覆盖所有浏览器/设备组合。
- `atomic_kit` 是只读工具；预览 `iframe` 带 `sandbox`；底栏面板依赖 DSH Web 客户端。
- 上游 UI Moments 完整源码只给公开链接，插件不联网下载。

## 目录

公开仓库本身是 DSH 可安装的插件根：`index.js`、`client.js`、`cordis.patch.yml`、`icon.svg`、`package.json`、`kit/`、`locale/`、`docs/`、`LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md`（维护者另有 `scripts/`）。在 DSH 里通过插件索引安装，或用「添加插件 → 选本地目录」指向仓库根目录。

`dist/atomic-kit-all-1.1.3.zip` 是给人工下载的离线合集（不进入 Git，随 GitHub Releases 提供），解压后的结构：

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

Node 22+，仅用内置模块，无第三方依赖。产物 `dist/atomic-kit-all-<version>.zip`（当前 1.1.3）。条目确定性排序、POSIX `/` 路径、UTF-8 文件名；默认以 `package.json` 的修改时间作为 zip 时间戳（可用 `--mtime <ISO 时间>` 覆盖）。脚本会先校验版本元数据、许可文件与公开文本，再输出大小、条目数与 SHA-256，并清理 `dist/` 里的旧版本包。

## 组件（187）

`controls/` 18 · `sliders/` 10 · `inputs/` 11 · `pickers/` 12 · `nav/` 4 · `overlays/` 12 · `feedback/` 13 · `gestures/` 12 · `motion/` 29 · `mechanisms/` 12 · `originals/` 54

各分类的组件举例与完整说明见根目录 [`README.md`](README.md)、机器可读清单 `kit/manifest.json` 与可视化索引 `kit/index.html`。更早的 136 个组件时的排查与视觉巡检记录见 `kit/README.md`（历史段落，不代表当前版本）。

## 许可

整体 MIT（Copyright (c) 2026 KongQ-i，见 `LICENSE`）。133 个是 DawnUI 行为描述的干净室重写；54 个 `originals/` 是 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）原版拆分件，文件头保留来源注释，`NOTICE-ORIGINALS.md` 收录上游许可全文。本次只修改本仓库的 `kit/originals/` 工作副本，未改动任何上游仓库。
