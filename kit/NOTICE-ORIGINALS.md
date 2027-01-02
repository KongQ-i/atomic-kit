# 来源与许可 / Sources and licenses

本组件库（atomic-kit）包含三批组件，许可都是 MIT，但来源与做法不同。

This component library (atomic-kit) contains three groups. All are MIT, but their provenance differs.

## 1. 干净室重写（133 个，10 个分类目录）

Clean-room rewrites — 133 components in 10 category directories.

- 行为描述参考 [DawnUI](https://github.com/csuyincs-creator/dawnui)（作者 csuyincs-creator，PolyForm Noncommercial 1.0.0）。
- **未使用其任何代码**：只读它的行为描述作为功能规格，实现全部重写，因此可以 MIT 授权并商用。
- Behavior descriptions reference DawnUI (PolyForm Noncommercial 1.0.0). No DawnUI code is used; implementations are original. Licensed MIT.

## 2. v1.2.0–v1.7.0 原创实现（19 个，MIT）

v1.2.0–v1.7.0 originals — 19 components, MIT.

- `overlays/command-palette.html`（命令面板）
- `overlays/modal-dialog.html`（模态对话框）
- `inputs/otp-input.html`（六位验证码，slug `otp-input`）
- `feedback/undo-toast.html`（可撤销提示条，v1.3.0）
- `gestures/swipe-actions-row.html`（列表滑出操作，v1.3.0）
- `pickers/date-range-picker.html`（日期范围选择，v1.3.0）
- `nav/scrollspy-section-nav.html`（滚动高亮导航，v1.4.0）
- `pickers/time-picker.html`（时间选择，v1.4.0）
- `inputs/select.html`（下拉选择，v1.4.0）
- `overlays/side-drawer.html`（侧边抽屉，v1.4.0）
- `pickers/date-picker.html`（单日期选择，v1.5.0）
- `inputs/multi-select.html`（多选下拉，v1.5.0）
- `inputs/autocomplete.html`（搜索补全，v1.5.0）
- `overlays/popover.html`（气泡浮层，v1.5.0）
- `pickers/color-picker.html`（颜色选择器，v1.6.0）
- `overlays/context-menu.html`（右键菜单，v1.7.0）
- `pickers/transfer.html`（穿梭框，v1.7.0）
- `pickers/cascader.html`（级联选择，v1.7.0）
- `inputs/number-input.html`（数字步进输入，v1.7.0）
- 对照通用交互模式与公开行为规格独立实现，未借用任何第三方源码；`manifest.json` 中 `license: "MIT"`、`source: "original implementation"`。
- Independently implemented from common interaction patterns and public behavior specifications; no third-party source code was used.

## 3. UI Moments 原版（54 个，`originals/` 目录）

Upstream originals — 54 components in `originals/`.

来源 / Source: [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（观默 / Guanmo）

| 内容 | 数量 | 说明 |
|---|---|---|
| 交互控件 | 36 | 从上游 6 个分组页按控件拆分，标记、样式、脚本沿用上游实现 |
| 加载动效 | 18 | 由上游 `loaders/motifs.mjs` 的定义生成，每个动效一个宿主页 |

这些文件是上游 MIT 作品的衍生（拆分与外壳化），保留上游版权与许可：

```
MIT License

Copyright (c) 2026 guanmo-ai

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

每个 `originals/*.html` 文件头部都有 `Derived from guanmo-ai/ui-moments (MIT, © 2026 guanmo-ai)` 注释，`manifest.json` 中对应条目带 `license` 与 `source` 字段。

Each file under `originals/` carries a provenance header comment, and its `manifest.json` entry has `license` and `source` fields.

## 合并分发 / Combined distribution

本库整体以 MIT 分发（见 `LICENSE`）。分发时请同时保留本文件、`LICENSE` 以及各 `originals/*.html` 文件头部的来源注释。

The combined library is distributed under MIT (see `LICENSE`). Keep this file, `LICENSE`, and the provenance headers when redistributing.
