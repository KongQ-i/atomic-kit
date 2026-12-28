window.__ModuleLoader__.load({
  id: '@local/atomic-kit',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const BASE = '/atomic-kit';
    const STYLE_ID = 'atomic-kit-style';

    const DICT = {
      en: {
        button: 'Components',
        title: 'Atomic components',
        search: 'Filter by name or keyword, e.g. switch, modal, OTP',
        copy: 'Copy source',
        copied: 'Copied',
        openTab: 'Open in new tab',
        close: 'Close',
        empty: 'Nothing matched.',
        loading: 'Loading…',
        failed: 'Preview failed',
      },
      zh: {
        button: '组件库',
        title: 'Atomic 组件库',
        search: '按名称或关键词筛选，如 开关、弹窗、验证码',
        copy: '复制源码',
        copied: '已复制',
        openTab: '新标签打开',
        close: '关闭',
        empty: '没有匹配的组件。',
        loading: '加载中…',
        failed: '预览加载失败',
      },
    };

    const CSS = `
      .akx-wrap { position: fixed; inset: 0; z-index: 2147483000; display: grid; place-items: center;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 62%, transparent); backdrop-filter: blur(2px); }
      .akx-panel { display: flex; flex-direction: column; width: min(1120px, calc(100vw - 48px));
        height: min(84vh, 880px); border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); overflow: hidden;
        box-shadow: 0 28px 70px -30px rgba(0,0,0,.55); font: 400 13px/1.55 system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
      .akx-head { display: flex; align-items: center; gap: 12px; padding: 12px 14px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .akx-title { font-size: 14px; font-weight: 600; margin-right: 4px; white-space: nowrap; }
      .akx-count { color: var(--dsw-alias-label-secondary); font-size: 12px; white-space: nowrap; }
      .akx-search { flex: 1 1 auto; display: flex; align-items: center; min-width: 120px; height: 34px;
        padding: 0 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px;
        background: var(--dsw-alias-bg-base); }
      .akx-search input { width: 100%; height: 100%; min-height: 34px; border: 0; outline: none; background: transparent;
        color: var(--dsw-alias-label-primary); font: inherit; }
      .akx-search:focus-within { border-color: var(--dsw-alias-border-l2); }
      .akx-x { flex: none; display: grid; place-items: center; width: 34px; height: 34px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: transparent;
        color: inherit; cursor: pointer; }
      .akx-x:hover { background: var(--dsw-alias-bg-layer-2); }
      .akx-body { display: grid; grid-template-columns: 320px 1fr; min-height: 0; flex: 1 1 auto; }
      .akx-list { overflow: auto; border-right: 1px solid var(--dsw-alias-border-l1); padding: 8px; }
      .akx-group { position: sticky; top: -8px; z-index: 1;
        display: flex; align-items: center; gap: 7px; width: 100%;
        min-height: 36px; margin: 6px 0 2px; padding: 4px 8px;
        border: 0; border-radius: 8px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
      .akx-group:hover { background: var(--dsw-alias-bg-layer-2); }
      .akx-group:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--dsw-alias-label-primary); }
      .akx-group__name { font-size: 13px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; }
      .akx-group__en { font-size: 12px; color: var(--dsw-alias-label-secondary); overflow: hidden;
        text-overflow: ellipsis; white-space: nowrap; }
      .akx-group__count { margin-left: auto; padding: 0 7px; min-width: 24px; height: 20px;
        display: inline-grid; place-items: center; border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
        font-size: 12px; font-variant-numeric: tabular-nums; line-height: 1; }
      .akx-group__chev { flex: none; width: 11px; height: 11px; color: var(--dsw-alias-label-secondary);
        transition: transform .16s ease; }
      .akx-group[aria-expanded="false"] .akx-group__chev { transform: rotate(-90deg); }
      .akx-item { display: flex; align-items: baseline; gap: 8px; width: 100%; min-height: 34px; padding: 0 8px;
        border: 1px solid transparent; border-radius: 8px; background: transparent; color: inherit;
        text-align: left; cursor: pointer; font: inherit; }
      .akx-item:hover { background: var(--dsw-alias-bg-layer-2); }
      .akx-item[aria-current="true"] { border-color: var(--dsw-alias-brand-primary); }
      .akx-item b { font-weight: 500; }
      .akx-item span { color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .akx-empty { margin: 24px; color: var(--dsw-alias-label-secondary); }
      .akx-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
      .akx-bar { display: flex; align-items: center; gap: 8px; padding: 10px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1); }
      .akx-path { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .akx-btn { height: 32px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: transparent; color: inherit; cursor: pointer; font: inherit; white-space: nowrap; flex: none; }
      .akx-btn:hover { background: var(--dsw-alias-bg-layer-2); }
      .akx-frame { flex: 1 1 auto; border: 0; width: 100%; min-height: 0; background: var(--dsw-alias-bg-base); }
      .akx-toast { margin-left: 4px; color: var(--dsw-alias-state-success-primary); font-size: 12px; opacity: 0; transition: opacity .18s; }
      .akx-toast[data-on="true"] { opacity: 1; }
      @media (max-width: 820px) {
        .akx-body { grid-template-columns: 1fr; }
        .akx-list { max-height: 36vh; border-right: 0; border-bottom: 1px solid var(--dsw-alias-border-l1); }
        .akx-bar { flex-wrap: wrap; }
        .akx-path { flex: 1 1 100%; order: 0; }
        .akx-toast, .akx-btn { order: 1; }
        .akx-head { flex-wrap: wrap; }
        .akx-title { flex: 1 1 auto; }
        .akx-search { order: 2; flex: 1 1 100%; }
      }
      @media (prefers-reduced-motion: reduce) {
        .akx-group__chev { transition: none; }
      }
    `;

    let t = (k) => k;
    let overlay = null;

    function ensureStyle() {
      if (document.getElementById(STYLE_ID)) return () => {};
      const el = document.createElement('style');
      el.id = STYLE_ID;
      el.textContent = CSS;
      document.head.append(el);
      return () => el.remove();
    }

    async function fetchMeta() {
      const res = await fetch(BASE + '/manifest.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('manifest ' + res.status);
      return res.json();
    }

    function chevron() {
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'akx-group__chev');
      svg.setAttribute('viewBox', '0 0 12 12');
      svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', 'M2 4.2 6 8l4-3.8');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '1.6');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      svg.append(path);
      return svg;
    }

    function buildOverlay() {
      const wrap = document.createElement('div');
      wrap.className = 'akx-wrap';
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-modal', 'true');

      const panel = document.createElement('div');
      panel.className = 'akx-panel';

      const head = document.createElement('div');
      head.className = 'akx-head';
      const title = document.createElement('div');
      title.className = 'akx-title';
      title.textContent = t('title');
      const count = document.createElement('div');
      count.className = 'akx-count';
      const searchWrap = document.createElement('label');
      searchWrap.className = 'akx-search';
      const input = document.createElement('input');
      input.type = 'search';
      input.placeholder = t('search');
      input.setAttribute('aria-label', t('search'));
      searchWrap.append(input);
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'akx-x';
      closeBtn.title = t('close');
      closeBtn.setAttribute('aria-label', t('close'));
      closeBtn.append(chevronX());
      head.append(title, count, searchWrap, closeBtn);

      const body = document.createElement('div');
      body.className = 'akx-body';
      const list = document.createElement('div');
      list.className = 'akx-list';
      const main = document.createElement('div');
      main.className = 'akx-main';

      const bar = document.createElement('div');
      bar.className = 'akx-bar';
      const pathEl = document.createElement('div');
      pathEl.className = 'akx-path';
      const toast = document.createElement('span');
      toast.className = 'akx-toast';
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'akx-btn';
      copyBtn.textContent = t('copy');
      const tabBtn = document.createElement('button');
      tabBtn.type = 'button';
      tabBtn.className = 'akx-btn';
      tabBtn.textContent = t('openTab');
      bar.append(pathEl, toast, copyBtn, tabBtn);

      const frame = document.createElement('iframe');
      frame.className = 'akx-frame';
      frame.title = 'component preview';
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms');

      const empty = document.createElement('p');
      empty.className = 'akx-empty';
      empty.textContent = t('loading');

      main.append(bar, empty, frame);
      body.append(list, main);
      panel.append(head, body);
      wrap.append(panel);

      let meta = null;
      let current = null;
      let collapsed = null;   // 载入清单后初始化为「全部收起」

      const pick = (c, btn) => {
        current = c;
        for (const el of list.querySelectorAll('.akx-item')) el.removeAttribute('aria-current');
        if (btn) btn.setAttribute('aria-current', 'true');
        pathEl.textContent = c.path;
        pathEl.title = c.path;
        empty.hidden = true;
        frame.src = BASE + '/' + c.path;
        toast.dataset.on = 'false';
      };

      const groupsOf = (components) => {
        const map = new Map();
        for (const c of components) {
          if (!map.has(c.group)) map.set(c.group, []);
          map.get(c.group).push(c);
        }
        return map;
      };

      const render = () => {
        const k = input.value.trim().toLowerCase();
        const shown = (meta ? meta.components : []).filter((c) => {
          if (!k) return true;
          const haystack = [c.name && c.name.zh, c.name && c.name.en, c.slug, c.category, c.group, ...(Array.isArray(c.tags) ? c.tags : [])]
            .filter(Boolean).join(' ').toLowerCase();
          return haystack.includes(k);
        });
        const scrollTop = list.scrollTop;
        list.textContent = '';
        count.textContent = shown.length + ' / ' + (meta ? meta.components.length : 0);
        if (!shown.length) {
          const p = document.createElement('p');
          p.className = 'akx-empty';
          p.textContent = t('empty');
          list.append(p);
          return;
        }
        for (const [group, comps] of groupsOf(shown)) {
          const open = k ? true : !(collapsed && collapsed.has(group));
          const gh = document.createElement('button');
          gh.type = 'button';
          gh.className = 'akx-group';
          gh.setAttribute('aria-expanded', String(open));
          const name = document.createElement('span');
          name.className = 'akx-group__name';
          name.textContent = group.split('·')[0].trim();
          const en = document.createElement('span');
          en.className = 'akx-group__en';
          en.textContent = (group.split('·')[1] || '').trim();
          const num = document.createElement('span');
          num.className = 'akx-group__count';
          num.textContent = String(comps.length);
          gh.append(chevron(), name, en, num);
          list.append(gh);

          for (const c of comps) {
            if (!open) break;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'akx-item';
            if (current && current.path === c.path) b.setAttribute('aria-current', 'true');
            const zh = document.createElement('b');
            zh.textContent = c.name.zh;
            const en2 = document.createElement('span');
            en2.textContent = c.name.en || c.slug;
            b.append(zh, en2);
            b.addEventListener('click', () => pick(c, b));
            list.append(b);
          }

          gh.addEventListener('click', () => {
            if (open) collapsed.add(group); else collapsed.delete(group);
            render();
            list.scrollTop = scrollTop;
          });
        }
      };

      const copy = async () => {
        if (!current) return;
        try {
          const res = await fetch(BASE + '/' + current.path, { cache: 'no-store' });
          await navigator.clipboard.writeText(await res.text());
          toast.textContent = t('copied');
          toast.dataset.on = 'true';
          setTimeout(() => { toast.dataset.on = 'false'; }, 1400);
        } catch {
          toast.textContent = t('failed');
          toast.dataset.on = 'true';
        }
      };

      const onKey = (ev) => {
        if (ev.key === 'Escape') { ev.stopPropagation(); close(); }
      };

      input.addEventListener('input', render);
      closeBtn.addEventListener('click', () => close());
      copyBtn.addEventListener('click', copy);
      tabBtn.addEventListener('click', () => {
        if (current) window.open(BASE + '/' + current.path, '_blank', 'noopener');
      });
      wrap.addEventListener('mousedown', (ev) => { if (ev.target === wrap) close(); });
      document.addEventListener('keydown', onKey, true);
      frame.addEventListener('error', () => { empty.hidden = false; empty.textContent = t('failed'); });

      document.body.append(wrap);
      input.focus();

      fetchMeta().then((m) => {
        meta = m;
        collapsed = new Set([...new Set(m.components.map((c) => c.group))]);
        render();
        if (!current && m.components.length) pick(m.components[0], null);
      }).catch(() => {
        empty.textContent = t('failed');
      });

      return () => {
        document.removeEventListener('keydown', onKey, true);
        wrap.remove();
      };
    }

    function chevronX() {
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 16 16');
      svg.setAttribute('width', '14');
      svg.setAttribute('height', '14');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.6');
      svg.setAttribute('stroke-linecap', 'round');
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', 'M4 4l8 8M12 4l-8 8');
      svg.append(path);
      return svg;
    }

    function close() {
      if (!overlay) return;
      overlay.dispose();
      overlay = null;
    }

    function open() {
      if (overlay) return;
      overlay = { dispose: buildOverlay() };
    }

    function DockButton() {
      const [openState, setOpen] = React.useState(false);
      React.useEffect(() => {
        if (!openState) return;
        open();
        setOpen(false);
      }, [openState]);
      return h('button', {
        type: 'button',
        onClick: () => setOpen(true),
        title: t('title'),
        style: {
          display: 'inline-flex', alignItems: 'center', gap: 6, height: 28, padding: '0 10px',
          border: '1px solid var(--dsw-alias-border-l1)', borderRadius: 999,
          background: 'transparent', color: 'var(--dsw-alias-label-secondary)',
          cursor: 'pointer', fontSize: 12, lineHeight: 1,
        },
      }, h('svg', { viewBox: '0 0 16 16', width: 12, height: 12, 'aria-hidden': true },
        h('rect', { x: 1, y: 1, width: 6, height: 6, rx: 1.5, fill: 'currentColor' }),
        h('rect', { x: 9, y: 1, width: 6, height: 6, rx: 1.5, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 1, y: 9, width: 6, height: 6, rx: 1.5, fill: 'currentColor', opacity: 0.55 }),
        h('rect', { x: 9, y: 9, width: 6, height: 6, rx: 1.5, fill: 'currentColor' }),
      ), t('button'));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const offStyle = ensureStyle();
          const offEn = ctx.locale.register('atomicKit', 'en', DICT.en);
          const offZh = ctx.locale.register('atomicKit', 'zh', DICT.zh);
          t = ctx.locale.bind('atomicKit');
          if (typeof window !== 'undefined') window.__AKX__ = { open, close };
          return () => {
            close();
            offEn();
            offZh();
            offStyle();
            if (typeof window !== 'undefined') delete window.__AKX__;
          };
        });
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'atomic-kit',
          order: 40,
        }, DockButton));
      },
    };
  },
});
