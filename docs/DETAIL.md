# Atomic 组件库插件

给 DeepSeek Harness 的 Agent 就绪 UI 交互组件库（包名 `@local/atomic-kit`，当前 1.7.0，MIT）。装好之后有四条入口，让 Agent 和你在做界面时都能直接用上这 206 个组件（152 个原创/干净室重写 + 54 个 UI Moments 原版衍生）。安装、更新与总览见仓库根目录 `README.md`。

## 1. Agent 工具 `atomic_kit`（核心）

装完就出现在 Agent 的工具表里，不需要谁先提醒：

```
atomic_kit { "action": "find",  "query": "开关" }      → 按中英文名、slug、分类或关键词别名列出命中的 slug、中英文名、分类
atomic_kit { "action": "list",  "category": "sliders" } → 按分类列全部
atomic_kit { "action": "get",   "slug": "guarded-switch" } → 返回完整单文件 HTML 源码
```

返回的源码是自包含的（`<style>` 与 `<script>` 内联、无外部依赖、不联网、MIT 可商用），Agent 可以直接改写进项目。`list` / `find` / `get` 覆盖全部 11 个分类，包括 `originals`（36 个交互控件 + 18 个加载动效）。

## 2. 常驻系统提示

插件注册了一段常驻提示，每个回合都在系统提示里：做界面/控件/过渡动效之前先用 `atomic_kit` 查一遍，命中就基于现成实现改写，不要从零手搓同类控件。所以是「默认就会去查」，不是「被提醒才去查」。

## 3. 技能目录

`atomic-components` 这个技能也注册进了技能目录，可以显式加载（或由你 @ 调用）看更完整的用法与约束。技能里对 UI Moments 完整上游源码只给公开仓库 <https://github.com/guanmo-ai/ui-moments> 的参考说明，不依赖本机路径，也不会联网下载。

## 4. 面板

会话底栏还有一个「组件库」按钮，点开是两栏面板：左边按 11 个分类列出 206 个组件（可按名称或关键词搜索，如「弹窗」「撤销」「日期范围」「下拉选择」「单日期」「多选」「搜索补全」「气泡浮层」「颜色选择」「右键菜单」「穿梭框」「级联选择」「数字步进」），右边实时预览，工具栏能复制源码或在新标签打开。

## 组件从哪来

插件自带 `kit/` 目录（206 个组件 HTML + `index.html` 索引 + `manifest.json` 清单 + README + LICENSE + `NOTICE-ORIGINALS.md`）。Host 侧把它们挂在 `GET /atomic-kit/*`，面板预览和 `get` 都读同一份。

## 限制

- 只读：不往项目里写文件，`get` 只把源码交给 Agent，由它决定怎么落地。
- 预览 `iframe` 带 `sandbox`。
- 组件 MIT：可商用、可改、可闭源，保留许可声明；54 个 `originals/` 来自 UI Moments（MIT，© 2026 guanmo-ai），分发时保留 `NOTICE-ORIGINALS.md`。

## 卸载

**插件 → 已安装** 里关掉或卸载 `@local/atomic-kit`：工具、常驻提示、技能、底栏按钮与 `/atomic-kit` 路由一起消失。
