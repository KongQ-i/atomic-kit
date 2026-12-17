# Atomic 组件库 · atomic-kit

**给 DeepSeek Harness（DSH）的 Agent 就绪 UI 交互组件库：187 个自包含单文件 HTML（133 个干净室重写 + 54 个 UI Moments MIT 衍生），装进 DSH 后 Agent 会用 `atomic_kit` 工具先查后改，你也可以在底栏面板里搜索、实时预览、复制源码。**

MIT 许可，可商用。不是一摞等你手动翻的 UI 收集包，而是一套让 Agent 在写界面之前「先想到、查得到、拿得走」的组件素材。

## 为什么用它

| 差异点 | 实际是什么 |
|---|---|
| **Agent 先查后改，不靠人提醒** | 插件注册 `atomic_kit` 工具（`find` / `list` / `get`）、一段常驻系统提示和 `atomic-components` 技能。Agent 做控件、反馈、过渡动效之前会先查库，命中后基于现成实现改写，缺的部分才自己写；不再靠人手动翻目录、复制粘贴。 |
| **187 个能直接跑的交互，而不只是开关和按钮** | 11 个分类：从状态控件、滑块、输入、选择、导航、浮层、反馈，到拖拽手势、加载动效、机械与模拟。带物理手感的机构（齿轮配对、槽轮翻页、天平投票、小票打印、磁力吸附、弹性回弹）也在里面。 |
| **零依赖、零构建、零联网** | 每个组件是一个 `.html`，样式与脚本全部内联，不引 CDN、字体文件或外部库。放进项目、单独拷走、双击打开都能运行，不需要 `npm install`。 |
| **专门为 Agent 取用设计** | `get` 返回完整源码和许可说明，而不是零件片段；工具只读、不改你的项目，改写由 Agent 在你的代码里完成。 |
| **人不看文档也能用** | 会话底栏的「组件库」按分类列出全部组件，可搜索、实时预览、复制源码、在新标签打开；另有可直接双击的浏览器索引 `kit/index.html`。 |
| **认真做过无障碍与动效验收** | 覆盖 5 种模式（390 浅色、390 深色、1280 桌面、320 窄屏、390 减弱动态效果）做了全量 axe-core、键盘/指针/触摸与 reduced-motion 检查，并修复了发现的问题；验证范围和剩余项写在 [RELEASE.md](RELEASE.md)。 |
| **许可干净** | 整体 MIT，可商用、可修改、可闭源分发（保留许可声明）。54 个上游衍生件的完整来源与许可留在 [NOTICE-ORIGINALS.md](NOTICE-ORIGINALS.md)。 |

## 快速开始

### 在 DSH 里安装（推荐）

Atomic 组件库通过 **DSH 插件索引**分发，普通用户不需要 npm 或本地构建；仓库根目录已是预构建插件，直接提供源码即可加载。

1. 在 DSH 的**插件市场 / 发现页**里添加索引地址：`git+https://github.com/KongQ-i/dsh-plugin-index.git`（DSH 的 Git 索引源会读取仓库根目录的 `index.json`）
2. 在索引列表里找到 **Atomic 组件库**（`@local/atomic-kit`），安装并启用。
3. 刷新插件页或重启 DSH，会话底栏出现「组件库」按钮，Agent 的工具表里出现 `atomic_kit`。

**后续更新**：索引指向固定的 Git commit。本插件发布新版本后，在插件页刷新索引并点「更新」即可切到新的 commit。DSH 不会在后台自动安装或更新，需要你手动确认。

### 本地目录手动安装 / 开发

仓库根目录本身就是 DSH 可安装插件（`index.js`、`client.js`、`cordis.patch.yml`、`package.json`、`kit/`、`locale/`、`docs/` 等）。

- **UI 安装**：克隆或下载本仓库，在 DSH 的**插件 → 添加插件 → 选择本地目录**里指向仓库根目录。
- **工具安装**：在 DSH 里用 `plugin_manager install_bundle` 安装该目录的本地路径。
- **开发**：修改 `kit/` 里的组件后无需构建步骤（插件直接读取 `kit/`）；改 `index.js` / `client.js` 后按 DSH 插件页提示刷新或重启。
- **离线包用户**：从 Releases 下载 `dist/atomic-kit-all-1.1.3.zip` 并解压，本地安装时选里面的 `plugin/` 目录即可，不联网也能用。

### 给 Agent 用：`atomic_kit` 工具

装好之后 Agent 可以直接调用（也支持你在对话里明确要求它查）：

```jsonc
// 找组件：中英文名、slug、分类都能搜
{ "action": "find", "query": "开关" }

// 按分类列全部
{ "action": "list", "category": "sliders" }

// 取单个组件的完整单文件 HTML
{ "action": "get", "slug": "guarded-switch" }
```

典型用法：做界面、控件或过渡动效之前，先 `find` 一个思路最接近的机制；命中后 `get` 取源码，在项目里按需换配色、尺寸、类名与文案，并保留键盘可达、`prefers-reduced-motion` 与深浅色处理。协作技能 `atomic-components` 里还有更完整的选型规则、常见控件的中英名对照和改写清单。

## 功能概览

- **Agent 工具 `atomic_kit`**：`find` 关键词搜索（结果多于 40 条时只列前 40 条，可叠加 `category` 缩小范围），`list` 按分类列出全部，`get` 返回完整源码、路径和许可提示；覆盖 11 个分类。
- **常驻提示**：把「做界面、控件、过渡动效之前先查这个库」写进系统提示，不需要用户每次提醒。
- **技能 `atomic-components`**：模型和用户都可调用的「单一入口」，含选型原则、机制迁移与改写规则，并指向公开上游 `guanmo-ai/ui-moments` 的完整源码对照；插件本身不联网下载。
- **底栏「组件库」面板**：两栏布局，左分类右预览；可搜索、实时预览、复制源码、新标签打开，`Esc` 关闭。预览渲染在带 `sandbox` 的 `iframe` 里。
- **浏览器索引**：直接双击 `kit/index.html` 或 `kit/panel.html`，不装 DSH 也能浏览 187 个组件。
- **机器可读清单**：`kit/manifest.json` 记录每个组件的 `path`、`slug`、`category`、`group`、中英文名；`originals/` 条目另带 `license` 与 `source` 等字段。

## 组件分类

| 分类目录 | 中文 | 数量 | 里面大概有什么 |
|---|---|---:|---|
| `controls/` | 状态控件 | 18 | 保险开关、乐观开关、拉伸开关、日夜切换、挂锁解锁、三态勾选等带状态的开关与切换 |
| `sliders/` | 滑块与刻度 | 10 | 拖拽数值、推挤区间、音量、亮度、倾斜滑块、卷尺选择、对数时长等 |
| `inputs/` | 输入与编辑 | 11 | 就地编辑、对焦搜索、幽灵补全、输入校验、字数环、快捷键录制、签名板 |
| `pickers/` | 选择与排序 | 12 | 液态日期、穿线排序、优先级工具栏、翻页日历、省略分页、鱼眼列表 |
| `nav/` | 导航与标签 | 4 | 粘滞标签栏、下划线标签、回顶部、旁支路径 |
| `overlays/` | 菜单与浮层 | 12 | 安全三角菜单、折页菜单、底部弹层、菜单变形、拆分按钮、聚光提示 |
| `feedback/` | 反馈与状态 | 13 | 通知堆叠、故事进度、表情回应、冷却重发、连续打卡、存档旗帜 |
| `gestures/` | 拖拽与手势 | 12 | 拖入删除、磁力吸附、拖放上传、拖动排序、卡片滑动、地图选点 |
| `motion/` | 加载与动效 | 29 | 描边加载、同步、搜索中、正在输入、电池充电、云端上传、头像堆叠、形状变换等 |
| `mechanisms/` | 机械与模拟 | 12 | 齿轮配对、槽轮翻页、按压弹出、隐私光圈、小票打印、盖章批准、拍频调音 |
| `originals/` | UI Moments 原版 | 54 | 36 个交互控件 + 18 个加载动效（墨滴开关、刻钟、卵石评分、档位滑块、拉绳灯等），来自 UI Moments（MIT） |
| **合计** | | **187** | 133 个干净室重写 + 54 个上游衍生件 |

完整名称与 slug 请看 [`kit/manifest.json`](kit/manifest.json)，或打开 `kit/index.html` 按分类浏览。

## 来源与许可

- 本仓库整体以 **MIT** 授权，Copyright (c) 2026 KongQ-i。见 [LICENSE](LICENSE)。
- 插件包名为 `@local/atomic-kit`、显示名「Atomic 组件库」，这是本地插件沿用至今的标识；版本通过上面的 DSH 插件索引分发，不发布到 npm。
- **133 个干净室重写**（`controls/` … `mechanisms/` 共 10 个分类）：行为描述参考 [DawnUI](https://github.com/csuyincs-creator/dawnui)（PolyForm Noncommercial 1.0.0），只把它当功能规格，**未使用其任何代码**；实现全部重写，因此可随本库以 MIT 分发。第一批 33 个 + 第二批 103 个，复核后删掉 3 个，加上与 UI Moments 重叠部分直接采用上游原版，合计 133 个。
- **54 个 UI Moments 衍生件**（`originals/`）：来自 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）。36 个控件由上游分组页拆分，18 个加载动效由上游定义生成宿主页；每个文件头部保留来源注释。上游许可全文与来源说明见 [NOTICE-ORIGINALS.md](NOTICE-ORIGINALS.md)，分发时请一并保留。
- 要商用、修改或闭源分发：可以。保留许可声明、来源注释与上游 NOTICE 即可。

## 目录结构

仓库根目录就是可安装的 DSH 插件：

```text
.
├── index.js              插件服务端：/atomic-kit 路由、atomic_kit 工具、常驻提示、atomic-components 技能
├── client.js             底栏「组件库」按钮与预览面板（DSH Web 客户端）
├── cordis.patch.yml      DSH 插件清单补丁
├── icon.svg              插件图标
├── package.json          @local/atomic-kit 包信息与 dsh 字段
├── kit/                  组件素材：187 个 HTML + index.html + panel.html + manifest.json + LICENSE + NOTICE-ORIGINALS.md
│   ├── controls/ sliders/ inputs/ pickers/ nav/ overlays/ feedback/ gestures/ motion/ mechanisms/   （133 个干净室重写）
│   └── originals/        54 个 UI Moments 衍生件
├── locale/               插件面板的中英文文案
├── docs/DETAIL.md        插件使用说明（工具、提示、技能、面板与限制）
├── scripts/build-release.mjs  从仓库内容生成 dist/atomic-kit-all-<版本>.zip（Node 22+）
├── dist/                 发布包输出目录（zip 不入库，见 Releases 与 .gitignore）
├── RELEASE.md            版本变更与验证记录
├── LICENSE               MIT 全文
├── NOTICE-ORIGINALS.md   上游来源与许可
└── README.md             本文件
```

`dist/atomic-kit-all-1.1.3.zip` 是给人工下载的离线合集，解压后结构：

| 顶层 | 内容 | 给谁用 |
|---|---|---|
| `kit/` | 浏览器索引 `index.html`、面板 `panel.html`、187 个组件、`manifest.json`、许可与来源 | 想直接打开浏览的人 |
| `source/` | 与 `kit/` 相同（沿用历史交付约定） | 二次开发与素材复制 |
| `plugin/` | 可安装插件根：`index.js`、`client.js`、`cordis.patch.yml`、`icon.svg`、`package.json`、`kit/`、`docs/`、`locale/`、`LICENSE`、`NOTICE-ORIGINALS.md`、`README.md`、`RELEASE.md` | DSH 本地安装 |
| `RELEASE.md` | 版本说明 | 所有人 |

插件运行只需要 `plugin/`（或仓库根目录）；`scripts/`、`dist/`、`node_modules/`、`.git/` 不会进入压缩包。

## 验证与限制

**验过什么**（详见 [RELEASE.md](RELEASE.md) 与 [`docs/DETAIL.md`](docs/DETAIL.md)）：

- 187 个组件逐文件复审，在无头 Edge 里跑了 187 × 5 种模式（390 浅色、390 深色、1280 桌面、320 窄屏、390 减弱动态效果）的全量加载、axe-core、键盘/指针/触摸与 reduced-motion 探针。
- 结果：五模式加载 0 console error / 0 资源失败 / 0 页面异常；WCAG axe 标签违规 0（仅余 54 个上游演示页无 `h1` 的 best-practice 提示）；reduce 静置时 0 个运行中无限动画、0 个空转 rAF/interval。
- 本轮修复了 149 个组件 HTML（自包含、正确性、键盘可达、焦点、动效与布局）与插件入口文案；净化发布文案后对 `index.js` / `client.js` / 构建脚本做了语法与 mock 行为校验。

**已知限制**（如实说明）：

- **工具只读**：`atomic_kit` 只列目录、搜索与返回源码，不往你的项目写文件；把源码搬进项目由 Agent 执行。
- **预览面板依赖 DSH**：底栏按钮与面板只存在于 DSH Web 客户端；其他环境直接用浏览器打开 `kit/index.html`。
- **预览 `iframe` 使用 `sandbox`**：允许脚本、同源、弹窗与表单以运行交互组件，但仍是隔离预览，不继承宿主的权限与样式。复制源码后需要你自己按项目改写。
- **组件是独立素材，不是打包好的 npm 库**：没有树摇、按需加载或 TypeScript 类型；通过 DSH 插件或复制源码使用。
- **上游对照需要联网**：技能对 `guanmo-ai/ui-moments` 的完整源码只给公开链接；插件本身不发网络请求，离线时可用包内 54 个衍生件和相关索引说明。
- **已知遗留**：3 个窄屏（320px）横向溢出 P3 记录、54 个上游衍生页的 `h1` best-practice 提示未改（见 RELEASE.md）；历史 136 个时的旧记录只作参考。
- **验证范围限于上述环境**：Edge 无头与合成输入，不代表所有浏览器/设备组合；1.1.3 只做开源发布准备（元数据、文档、许可与构建脚本），组件 HTML 未改动，因此沿用 1.1.2 的全量审查结果，未重跑 187 项浏览器复测。

## 构建发布包（维护者）

需要 Node 22 或更高，不需要先 `npm install`。

```bash
npm run build:release            # 即 node scripts/build-release.mjs
```

脚本只用 Node 内置模块，读取仓库当前内容，输出 `dist/atomic-kit-all-<version>.zip`，并删除 `dist/` 里其它版本的 `atomic-kit-all-*.zip`。条目按确定性规则排序，文件名使用 UTF-8 与 POSIX `/`；时间戳默认取 `package.json` 的修改时间，可用 `--mtime <ISO 时间>` 指定。打包前会校验 `package.json` 与 `kit/manifest.json` 版本一致、许可文件齐全、公开文本不含私有路径或凭证特征；任一检查失败则不生成包。脚本会打印大小、条目数与 SHA-256。

版本号遵循：`package.json` 的 `version` 与 `kit/manifest.json` 的 `version` 同步；发版前更新 `RELEASE.md`、`kit/如何分享.md` 中的压缩包名与本 README 的下载名。

## 贡献与问题反馈

- 发现 bug 或有组件改进建议：在 [Issues](https://github.com/KongQ-i/atomic-kit/issues) 反馈，附上组件路径、复现步骤和浏览器版本最好。
- 提交改动请只改自己需要的组件或插件文件，保持单文件自包含（不加外链、不加构建依赖），并说明键盘、触摸、reduced-motion 与深浅色下的验证情况。
- 涉及上游 `originals/` 的改动请保留文件头的来源注释与 `NOTICE-ORIGINALS.md`。

## 链接

- 仓库：<https://github.com/KongQ-i/atomic-kit>
- DSH 插件索引：<https://raw.githubusercontent.com/KongQ-i/dsh-plugin-index/main/index.json>
- 上游 UI Moments：<https://github.com/guanmo-ai/ui-moments>
- 行为规格参考 DawnUI：<https://github.com/csuyincs-creator/dawnui>
