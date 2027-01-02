import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.join(HERE, 'kit');
const PREFIX = '/atomic-kit';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

export const inject = ['webServer'];

const CATEGORY_LABEL = {
  controls: '状态控件',
  sliders: '滑块与刻度',
  inputs: '输入与编辑',
  pickers: '选择与排序',
  nav: '导航与标签',
  overlays: '菜单与浮层',
  feedback: '反馈与状态',
  gestures: '拖拽与手势',
  motion: '加载与动效',
  mechanisms: '机械与模拟',
  originals: 'UI Moments 原版',
};

async function readManifest() {
  const raw = await readFile(path.join(KIT, 'manifest.json'), 'utf8');
  return JSON.parse(raw);
}

async function readComponent(rel) {
  return readFile(path.join(KIT, rel), 'utf8');
}

const GUIDE = `
## Atomic 组件库（本机已安装，可直接调用）

做界面、控件、过渡动效之前，先查这个库再动手：
- 找组件：\`atomic_kit\`，参数 \`{ "action": "find", "query": "开关" }\`（中英文名、slug、分类、关键词都能搜），或 \`{ "action": "list", "category": "sliders" }\` 按分类列。
- 取源码：\`{ "action": "get", "slug": "<slug>" }\`，返回完整单文件 HTML（内联样式与脚本、无外部依赖、MIT 可商用）。
- 命中就基于它改写成项目里的组件，不要从零手搓同类控件；确无合适的再自己写，写完可以对照它的交互细节（键盘可达、prefers-reduced-motion、深浅色）自查。
- 206 个组件：152 个原创/干净室重写分 10 类（controls 状态控件 / sliders 滑块与刻度 / inputs 输入与编辑 / pickers 选择与排序 / nav 导航与标签 / overlays 菜单与浮层 / feedback 反馈与状态 / gestures 拖拽与手势 / motion 加载与动效 / mechanisms 机械与模拟），另有 originals 类的 54 个 UI Moments 原版（36 个控件 + 18 个加载动效，MIT 衍生）。
`;

const SKILL = `# 控件与交互动效库（单一入口）

一个入口，两层素材：

- **atomic_kit** —— 206 个自包含单文件 UI 交互组件（MIT）：152 个原创/干净室重写 + 54 个 UI Moments 原版衍生（\`originals\` 分类：36 个控件 + 18 款加载动效）。样式与脚本内联、无依赖，整份拷进项目就能跑。
- **UI Moments 原版源码** —— 需要对照上游整组页面或加载器模块时，请看公开上游 [guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai）；本插件不捆绑上游完整仓库，离线时只能用库内已有的 54 个 \`originals/\` 衍生件和下面的索引说明。

## 什么时候用

做任何界面、控件、交互动效之前先查这里——开关/滑块/进度/拖拽/弹层/加载这类具体控件，库里大概率已有成品；基于成品改写比从零手搓稳，键盘、reduced-motion、深浅色这些细节也都验证过。

## 选哪个

1. 先 \`atomic_kit { action: "find", query: "<关键词>" }\`：命中即完整可跑的单文件 HTML，最省事，优先用。
2. \`atomic_kit\` 没有满意结果，或要对照上游原始分组、加载器模块与更细的物理手感（弹簧回弹、磁吸、阻尼、墨滴/惯性这类表现）→ 翻 UI Moments 原版源码。
3. 两边都没有：明说没有，按原则自己写；不要拿不匹配的控件硬套，也不要悄悄替换需求。

## atomic_kit 用法

- \`atomic_kit { action: "find", query: "滑块" }\` —— 中英文名、slug、分类、关键词都能搜（如搜「弹窗」「验证码」「命令面板」）
- \`atomic_kit { action: "list", category: "controls" }\` —— 按分类列：controls 状态控件 / sliders 滑块与刻度 / inputs 输入与编辑 / pickers 选择与排序 / nav 导航与标签 / overlays 菜单与浮层 / feedback 反馈与状态 / gestures 拖拽与手势 / motion 加载与动效 / mechanisms 机械与模拟 / originals UI Moments 原版
- \`atomic_kit { action: "get", slug: "guarded-switch" }\` —— 取完整 HTML 源码

## UI Moments 上游参考

公开上游：[guanmo-ai/ui-moments](https://github.com/guanmo-ai/ui-moments)（MIT，© 2026 guanmo-ai；许可全文见库内 \`NOTICE-ORIGINALS.md\`）。上面的「为什么做」和下面的检索对照表不依赖仓库文件，离线也可以用；只有需要对照上游的整组页面或加载器模块时，才由用户自行从公开仓库获取（本插件不会联网下载，也不附带上游完整源码）。

| 在公开上游里找 | 内容 |
| --- | --- |
| \`INDEX.md\` | **先看这个**：每个控件的 id、中英文名、类型、一行行为、键盘与 reduced-motion 说明 |
| \`gallery/originals/{index,visual,gestures,actions,inputs,color}.html\` | 36 个控件，markup/CSS/JS 全内联，锚点定位 |
| \`gallery/loaders/originals.mjs\`、\`motifs.mjs\` | 18 款加载动效，各带整段 CSS 与 size/color/speed 默认值 |
| \`_index.json\`、\`_loaders.json\`、\`_motifs.json\` | 机器可读索引 |

库内已有的 54 个上游衍生件在 \`kit/originals/\`，用 \`atomic_kit { action: "list", category: "originals" }\` 或 \`get\` 查看，不必先去上游。

找控件按「它做了什么」搜，不按名字：中文名是描述性的（墨滴开关），英文名是常规叫法（Ink Switch），两个都搜。没有精确匹配就找最接近的**机制**——弹簧、吸附、错峰、带阈值的拖拽——机制能迁移，外观不能。找到后读源文件对应的那一段，不要凭索引描述重建：值钱的是它是怎么做的（哪条 cubic-bezier、哪个 clip-path、什么事件顺序）。

| 需要 | 看 |
| --- | --- |
| 开关 / 切换 | ink-switch、bloom-toggle、rocker-switch、pull-cord |
| 旋钮 / 刻度吸附 | detent-dial、detent-slider |
| 数字步进（带滚动方向） | odometer-stepper |
| 破坏性操作要摩擦感 | hold-confirm、swipe-confirm |
| 进度（过冲后回稳） | tide-progress、download-ring、step-track |
| 拖拽回弹 | jelly-pad、merge-drops、elastic-string、snap-grid |
| 指针跟随特效 | magnet-grid、ripple-pad |
| 下拉刷新 | pull-refresh |
| 分组错峰入场 | domino-row、step-track |
| 扇形 / 展开菜单 | radial-menu |
| 波形拖动 | scrub-wave |
| 表单输入 | underline-checklist、stone-rating、password-strength、tag-input |
| 瞬时反馈 | copy-button、like-burst、paper-plane、notification-bell |
| 加载动效 | paper-fold、signal-return + 16 motif（tide-ring、stack-blocks、dot-field、pendulum、pixel-snake…） |

## 规则

- **改写而非照搬**：留时序曲线、transform 策略、状态机、键盘处理、\`prefers-reduced-motion\` 守卫；换配色/尺寸/类名/文案；绑死 demo 容器的部分重写。
- **不要弄丢可访问性**：可见状态行 \`role="status" aria-live="polite"\`、44px 触点、reduced-motion 停动画、深浅色两套值。为简化 markup 把键盘处理删掉，就等于做得比原版差。
- 单文件自包含、不联网、不引入外部库。
- 说清出处：MIT，说明改自哪个控件、哪里偏离。
`;

export function apply(ctx) {
  return ctx.effect(() => {
    const disposers = [];

    /* 1. Host 路由：把 kit 挂到 /atomic-kit */
    disposers.push(ctx.webServer.register({
      kind: 'prefix',
      path: PREFIX,
      auth: 'anonymous',
      resource: async (request) => {
        const url = new URL(request.url);
        let rel = decodeURIComponent(url.pathname.slice(PREFIX.length));
        if (!rel || rel === '/') rel = '/index.html';
        const target = path.resolve(KIT, '.' + rel);
        if (target !== KIT && !target.startsWith(KIT + path.sep)) {
          return new Response('forbidden', { status: 403, headers: { 'content-type': 'text/plain' } });
        }
        try {
          const body = await readFile(target);
          return new Response(body, {
            headers: {
              'content-type': TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream',
              'cache-control': 'no-cache',
            },
          });
        } catch {
          return new Response('not found', { status: 404, headers: { 'content-type': 'text/plain' } });
        }
      },
    }));

    /* 2. Agent 工具：atomic_kit（list / find / get） */
    const tools = ctx.get('tools');
    if (tools) {
      disposers.push(tools.register({
        name: 'atomic_kit',
        description:
          'Atomic 组件库：206 个可直接复用的 UI 交互组件（152 个原创/干净室重写 + 54 个 UI Moments 原版衍生，覆盖开关、滑块、输入、选择器、命令面板、模态对话框、导航、菜单浮层、反馈、拖拽手势、加载动效、机械模拟）。'
          + '做界面或控件之前先用它查一遍：{action:"find",query:"开关"} 搜、{action:"list",category:"sliders"} 按分类列、'
          + '{action:"get",slug:"guarded-switch"} 取完整单文件 HTML 源码（内联样式与脚本、无依赖、MIT）。',
        parameters: {
          type: 'object',
          properties: {
            action: { type: 'string', enum: ['list', 'find', 'get'], description: 'list 列目录 / find 关键词搜 / get 取源码' },
            query: { type: 'string', description: 'find 的关键词：中英文名、slug、分类名、关键词/别名都可以' },
            slug: { type: 'string', description: 'get 的组件 slug，例如 guarded-switch、set08-21-flip-knob' },
            category: { type: 'string', description: 'list 时限定分类：controls/sliders/inputs/pickers/nav/overlays/feedback/gestures/motion/mechanisms/originals' },
          },
          required: ['action'],
        },
        output: {
          schema: {
            type: 'object',
            properties: { text: { type: 'string' } },
            required: ['text'],
          },
          render: (args, value) => [{ type: 'text', text: String(value && value.text ? value.text : '') }],
        },
        async execute(args) {
          const action = (args && args.action) || 'list';
          const manifest = await readManifest();

          if (action === 'get') {
            const slug = String((args && args.slug) || '').trim();
            if (!slug) return { text: '缺少 slug。先用 action:"find" 或 "list" 找 slug。' };
            const hit = manifest.components.find((c) => c.slug === slug || c.path === slug || c.path.endsWith('/' + slug + '.html'));
            if (!hit) return { text: '没有这个组件：' + slug + '。用 action:"find" 搜索。' };
            const code = await readComponent(hit.path);
            return {
              text: '组件：' + hit.name.zh + ' · ' + hit.name.en + '（' + hit.group + '）\n'
                + '路径：' + hit.path + '\n'
                + '许可：MIT，可商用、可改、可闭源（保留许可声明）。\n'
                + '说明：单文件自包含，样式与脚本内联，无外部依赖。\n\n'
                + '```html\n' + code + '\n```',
            };
          }

          const q = String((args && args.query) || '').trim().toLowerCase();
          const cat = String((args && args.category) || '').trim();
          let list = manifest.components;
          if (cat) list = list.filter((c) => c.category === cat);
          if (q) {
            list = list.filter((c) => {
              const haystack = [c.name && c.name.zh, c.name && c.name.en, c.slug, c.category, c.group, ...(Array.isArray(c.tags) ? c.tags : [])]
                .filter(Boolean).join(' ').toLowerCase();
              return haystack.includes(q);
            });
          }
          if (!list.length) {
            return { text: '没有命中。可用分类：' + Object.keys(CATEGORY_LABEL).join('、') + '。' };
          }

          if (action === 'find') {
            const head = '命中 ' + list.length + ' 个：\n';
            const rows = list.slice(0, 40).map((c) => '- ' + c.slug + ' | ' + c.name.zh + ' / ' + c.name.en + ' | ' + (CATEGORY_LABEL[c.category] || c.category));
            const more = list.length > 40 ? '\n（只列前 40 个，缩小关键词或加 category）' : '';
            return { text: head + rows.join('\n') + more + '\n\n取源码：action:"get", slug:"<上面的 slug>"' };
          }

          const byCat = new Map();
          for (const c of list) {
            if (!byCat.has(c.category)) byCat.set(c.category, []);
            byCat.get(c.category).push(c);
          }
          const out = [];
          for (const [k, arr] of byCat) {
            out.push('## ' + (CATEGORY_LABEL[k] || k) + ' (' + k + ') · ' + arr.length);
            out.push(arr.map((c) => '- ' + c.slug + ' | ' + c.name.zh + ' / ' + c.name.en).join('\n'));
          }
          return { text: out.join('\n\n') + '\n\n取源码：action:"get", slug:"<slug>"' };
        },
      }));
    }

    /* 3. 常驻提示：让 Agent 不必等用户提醒就知道有这个库 */
    const prompt = ctx.get('systemPrompt');
    if (prompt) {
      let order = 620;
      try {
        const base = prompt.getSectionOrder('tools');
        if (typeof base === 'number') order = base + 1;
      } catch {}
      disposers.push(prompt.section({
        name: 'atomic-kit-components',
        order,
        text: GUIDE,
      }));
    }

    /* 4. 技能目录里也挂一条：控件与交互动效的单一入口（atomic_kit 206 组件 + UI Moments 原版源码） */
    const skills = ctx.get('skills');
    if (skills) {
      disposers.push(skills.register({
        name: 'atomic-components',
        description: '控件与交互动效的单一入口：atomic_kit 206 个现成单文件组件（152 个原创/干净室重写 + 54 个 UI Moments 原版衍生，MIT）+ UI Moments 上游源码索引。做界面/控件/手势/动效前先查这里。',
        whenToUse: '做网页/App/小程序/插件界面，需要开关、滑块、输入、选择器、导航、菜单浮层、反馈、拖拽手势、加载动效或机械模拟这类具体控件时；或需要 UI Moments 原版源码（弹簧、磁吸、阻尼、墨滴这类物理手感）时',
        source: 'runtime',
        content: SKILL,
        invocation: { modelInvocable: true, userInvocable: true },
      }));
    }

    return () => {
      for (const d of disposers.reverse()) {
        try { d(); } catch {}
      }
    };
  });
}
