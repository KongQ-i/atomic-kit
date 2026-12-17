#!/usr/bin/env node
// Atomic 组件库 · 发布包构建脚本
//
// 只用 Node 内置模块，无第三方依赖；Node 22+ 跨平台可运行：
//   node scripts/build-release.mjs        （或 npm run build:release）
//
// 产物：dist/atomic-kit-all-<package.json version>.zip
//   顶层      RELEASE.md
//   kit/      浏览器索引 + 面板 + 清单 + 来源说明 + 11 个分类目录
//   source/   与 kit/ 相同（沿用旧交付约定：二次开发用的素材）
//   plugin/   可直接安装的 DSH 插件根（含 kit/、docs/、locale/、许可与文档）
// 不放：scripts/、dist/、node_modules/、.git/，也不放旧版本 zip。
//
// 打包前会检查版本元数据（package.json 与 kit/manifest.json 都是同一版本）、
// 敏感路径与凭证特征；构建结束时删掉 dist/ 下其他版本的 atomic-kit-all-*.zip。

import { createHash } from 'node:crypto';
import {
  existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, statSync, writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { deflateRawSync } from 'node:zlib';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');

// ---------- 小工具 ----------

function fail(message) {
  console.error(`[build-release] ${message}`);
  process.exit(1);
}

function sha256(data) {
  return createHash('sha256').update(data).digest('hex');
}

function posixRel(...parts) {
  return path.posix.join(...parts);
}

function lineEndingText(text) {
  // 文档允许在 Windows 检出时使用 CRLF；做内容比对时按 LF 归一。
  return text.replace(/\r\n/g, '\n');
}

function toPosixSlashes(p) {
  return p.split(path.sep).join('/');
}

// ---------- 校验：版本元数据 ----------

function readJson(rel) {
  const file = path.join(ROOT, ...rel.split('/'));
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    fail(`读取失败：${rel}`);
  }
  try {
    return { text, json: JSON.parse(text) };
  } catch (err) {
    fail(`${rel} 不是合法 JSON：${err.message}`);
  }
}

function checkMetadata(pkg, manifest, pkgText, manifestText) {
  const problems = [];
  const semver = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
  if (!semver.test(String(pkg.version))) problems.push(`package.json version 不是 semver：${pkg.version}`);
  if (pkg.version !== manifest.version) {
    problems.push(`版本不一致：package.json=${pkg.version}，kit/manifest.json=${manifest.version}`);
  }
  if (pkg.license !== 'MIT') problems.push('package.json license 应为 MIT');
  if (pkg.private !== true) problems.push('package.json private 应保持 true（包名 @local/atomic-kit 走 DSH 插件索引分发，不发布到 npm）');
  if (pkg.name !== '@local/atomic-kit') problems.push(`包名应保持 @local/atomic-kit，当前为 ${pkg.name}`);
  if (!pkg.dsh || !pkg.dsh.bundle || !pkg.dsh.client) problems.push('package.json 缺少 dsh 字段');
  if (!Array.isArray(pkg.files) || !pkg.files.includes('LICENSE')) problems.push('package.json files 应包含 LICENSE');
  if (!Array.isArray(manifest.components) || !manifest.components.length) problems.push('kit/manifest.json 缺少 components');
  for (const rel of ['LICENSE', 'kit/LICENSE', 'NOTICE-ORIGINALS.md', 'kit/NOTICE-ORIGINALS.md', 'README.md', 'RELEASE.md']) {
    if (!existsSync(path.join(ROOT, ...rel.split('/')))) problems.push(`缺少根文件：${rel}`);
  }
  for (const rel of ['LICENSE', 'NOTICE-ORIGINALS.md']) {
    const a = path.join(ROOT, ...rel.split('/'));
    const b = path.join(ROOT, 'kit', ...rel.split('/'));
    if (existsSync(a) && existsSync(b) && sha256(readFileSync(a)) !== sha256(readFileSync(b))) {
      problems.push(`根 ${rel} 与 kit/${rel} 不一致`);
    }
  }
  // 当前压缩包名必须出现在分享说明与根 README 里，避免文档还指向旧包。
  const href = `atomic-kit-all-${pkg.version}.zip`;
  for (const rel of ['kit/如何分享.md', 'README.md']) {
    const p = path.join(ROOT, ...rel.split('/'));
    if (existsSync(p) && !lineEndingText(readFileSync(p, 'utf8')).includes(href)) {
      problems.push(`${rel} 未提到当前压缩包名 ${href}`);
    }
  }
  if (!pkgText.includes(`"version": "${pkg.version}"`)) problems.push('package.json 版本文本异常');
  if (!manifestText.includes(`"version": "${manifest.version}"`)) problems.push('kit/manifest.json 版本文本异常');
  return problems;
}

// ---------- 校验：公开文本不应带私有路径或凭证 ----------

const PRIVATE_PATH_PATTERNS = [
  /D:\\ai\\DSH/i,
  /D:\/ai\/DSH/i,
  /\bwork2[\\/]/i,
  /Users[\\/]+yanhan/i,
  /[A-Za-z]:[\\/]+Users[\\/]/,
  /\/home\/[A-Za-z0-9._-]+\//,
];

const SECRET_PATTERNS = [
  /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/,
  /\bgh[pousr]_[A-Za-z0-9]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\bsk-[A-Za-z0-9_-]{20,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)\s*[:=]\s*["'][^"'\s]{12,}["']/i,
];

function checkPublicText(name, text, warnings) {
  const problems = [];
  for (const re of PRIVATE_PATH_PATTERNS) {
    if (re.test(text)) problems.push(`${name} 含私有路径特征 ${re}`);
  }
  for (const re of SECRET_PATTERNS) {
    if (re.test(text)) problems.push(`${name} 疑似包含凭证（${re}）`);
  }
  if (name.endsWith('.html') && /<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)\s*=\s*["']https?:\/\//i.test(text)) {
    warnings.push(`${name} 引用了网络资源，请人工确认是否应随包发布`);
  }
  return problems;
}

// ---------- 收集要打包的文件 ----------

const PLUGIN_TOP_FILES = [
  'index.js',
  'client.js',
  'cordis.patch.yml',
  'icon.svg',
  'package.json',
  'LICENSE',
  'NOTICE-ORIGINALS.md',
  'README.md',
  'RELEASE.md',
];
const PLUGIN_DIRS = ['kit', 'docs', 'locale'];
const EXCLUDED_NAMES = new Set(['node_modules', '.git', '__pycache__', '.DS_Store', 'Thumbs.db']);

function walk(absDir, relPrefix, out) {
  // 返回是否遍历到符号链接（打包时按文件内容、不跟随目录链接）
  for (const entry of readdirSync(absDir, { withFileTypes: true })) {
    if (EXCLUDED_NAMES.has(entry.name)) continue;
    const abs = path.join(absDir, entry.name);
    const rel = posixRel(relPrefix, entry.name);
    if (entry.isDirectory()) {
      walk(abs, rel, out);
    } else if (entry.isFile() || (entry.isSymbolicLink() && statSync(abs).isFile())) {
      out.push({ rel, abs });
    } else {
      fail(`不支持的条目类型：${rel}`);
    }
  }
}

function collectKit() {
  const dir = path.join(ROOT, 'kit');
  if (!existsSync(dir)) fail('缺少 kit/ 目录');
  const out = [];
  walk(dir, '', out);
  out.sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
  return out;
}

function collectPackage() {
  const entries = [];
  const warnings = [];
  const kit = collectKit();

  // kit/ 与 source/：同一份内容，路径前缀不同
  for (const f of kit) {
    entries.push({ name: `kit/${f.rel}`, abs: f.abs });
    entries.push({ name: `source/${f.rel}`, abs: f.abs });
  }

  // plugin/：可安装的插件根
  for (const rel of PLUGIN_TOP_FILES) {
    const abs = path.join(ROOT, rel);
    if (!existsSync(abs)) fail(`缺少插件根文件：${rel}`);
    entries.push({ name: `plugin/${rel}`, abs });
  }
  for (const dirName of PLUGIN_DIRS) {
    const dir = path.join(ROOT, dirName);
    if (!existsSync(dir)) fail(`缺少插件目录：${dirName}/`);
    const sub = [];
    walk(dir, dirName, sub);
    for (const f of sub) entries.push({ name: `plugin/${f.rel}`, abs: f.abs });
  }

  // 顶层 RELEASE.md
  entries.push({ name: 'RELEASE.md', abs: path.join(ROOT, 'RELEASE.md') });

  // 确定性排序：顶层 RELEASE.md 在前，其余按路径升序
  const cmp = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  entries.sort((a, b) => {
    const aTop = a.name === 'RELEASE.md' ? 0 : 1;
    const bTop = b.name === 'RELEASE.md' ? 0 : 1;
    return aTop - bTop || cmp(a, b);
  });

  // 禁止跑到仓库外的文件
  const rootReal = realpathSync(ROOT);
  for (const e of entries) {
    const real = realpathSync(e.abs);
    const relToRoot = path.relative(rootReal, real);
    if (!relToRoot || relToRoot.startsWith('..') || path.isAbsolute(relToRoot)) {
      fail(`${e.name} 不是仓库内的常规文件`);
    }
    if (e.name.includes('\\') || e.name.startsWith('/') || e.name.split('/').some((seg) => seg === '' || seg === '.' || seg === '..')) {
      fail(`不合法或含反斜杠的归档路径：${e.name}`);
    }
  }
  const names = entries.map((e) => e.name);
  if (new Set(names).size !== names.length) fail('归档存在重复路径');
  return { entries, warnings, kit };
}

function checkContents(entries, pkgVersion, pkgText, manifestText) {
  const problems = [];
  const warnings = [];
  for (const e of entries) {
    const buf = readFileSync(e.abs);
    if (e.name.endsWith('.zip')) problems.push(`归档里不应出现 zip：${e.name}`);
    const ext = path.extname(e.name).toLowerCase();
    if (['.md', '.json', '.js', '.mjs', '.html', '.yml', '.yaml', '.css', '.svg', '.txt', '.cjs', '.ts'].includes(ext)) {
      let text = buf.toString('utf8');
      if (e.name === 'plugin/package.json') {
        const parsed = JSON.parse(text);
        if (parsed.version !== pkgVersion) problems.push('plugin/package.json 版本与 package.json 不一致');
        text = pkgText;
      }
      if (e.name === 'kit/manifest.json' || e.name === 'source/manifest.json' || e.name === 'plugin/kit/manifest.json') {
        const parsed = JSON.parse(text);
        if (parsed.version !== pkgVersion) problems.push(`${e.name} 版本与 package.json 不一致`);
        text = manifestText;
      }
      problems.push(...checkPublicText(e.name, text));
    }
    if (e.name.startsWith('plugin/') && /^(scripts|dist|node_modules|\.git)\//.test(e.name.slice('plugin/'.length))) {
      problems.push(`plugin/ 不应包含开发目录：${e.name}`);
    }
  }
  for (const dir of ['scripts/', 'dist/', 'node_modules/', '.git/']) {
    if (entries.some((e) => e.name.startsWith(dir))) problems.push(`归档顶层不应包含 ${dir}`);
  }
  return { problems: [...new Set(problems)], warnings };
}

// ---------- 最小 ZIP 写入器（deflate + UTF-8 文件名，无扩展字段，无目录条目） ----------

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  // 固定时间戳（默认取 package.json 的 mtime，可用 --mtime 覆盖）保证同输入同包同哈希
  const y = Math.max(1980, date.getUTCFullYear());
  const dosTime = (date.getUTCHours() << 11) | (date.getUTCMinutes() << 5) | (Math.floor(date.getUTCSeconds() / 2) & 0x1f);
  const dosDate = ((y - 1980) << 9) | ((date.getUTCMonth() + 1) << 5) | date.getUTCDate();
  return { dosTime, dosDate };
}

function buildZip(entries, mtime) {
  const { dosTime, dosDate } = dosDateTime(mtime);
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const e of entries) {
    const data = readFileSync(e.abs);
    const name = Buffer.from(e.name, 'utf8');
    const crc = crc32(data);
    const deflated = deflateRawSync(data, { level: 9 });
    const useDeflate = deflated.length < data.length;
    const payload = useDeflate ? deflated : data;
    const method = useDeflate ? 8 : 0;

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); // local file header signature
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28); // extra length
    locals.push(local, name, payload);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); // central directory signature
    central.writeUInt16LE((3 << 8) | 20, 4); // made by: UNIX, spec 2.0
    central.writeUInt16LE(20, 6); // version needed
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(payload.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30); // extra length
    central.writeUInt16LE(0, 32); // comment length
    central.writeUInt16LE(0, 34); // disk number start
    central.writeUInt16LE(0, 36); // internal attributes
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external attributes: regular file rw-r--r--
    central.writeUInt32LE(offset, 42);
    centrals.push(central, name);

    offset += local.length + name.length + payload.length;
  }
  if (entries.length > 0xffff) fail('条目数超过 ZIP 非 ZIP64 上限');

  const centralSize = centrals.reduce((n, b) => n + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, ...centrals, eocd]);
}

// ---------- 入口 ----------

function main() {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        help: { type: 'boolean', short: 'h' },
        mtime: { type: 'string' },
      },
    }));
  } catch (err) {
    fail(`${err.message}\n用法：node scripts/build-release.mjs [--mtime <ISO 时间>]`);
  }
  if (values.help) {
    console.log('用法：node scripts/build-release.mjs [--mtime <ISO 时间>]\n输出 dist/atomic-kit-all-<version>.zip（固定排序；默认使用 package.json 的修改时间）。');
    return;
  }

  const pkgRel = 'package.json';
  const manRel = 'kit/manifest.json';
  const { text: pkgText, json: pkg } = readJson(pkgRel);
  const { text: manifestText, json: manifest } = readJson(manRel);

  const metaProblems = checkMetadata(pkg, manifest, pkgText, manifestText);
  if (metaProblems.length) fail('元数据检查未通过：\n  - ' + metaProblems.join('\n  - '));

  if (existsSync(path.join(ROOT, 'kit', 'package.json'))) {
    fail('kit/package.json 不应存在：kit/ 不是独立 npm 包，版本元数据只有 package.json 与 kit/manifest.json');
  }

  // 运行所需文件必须已被 package.json 的 files 覆盖（这里只做路径覆盖检查，不执行 npm pack）。
  {
    const covered = (name) => {
      const top = name.split('/')[0];
      return pkg.files.some((f) => f === top || (f === 'locale/*.json' && /^locale\/[^/]+\.json$/.test(name)));
    };
    const missing = PLUGIN_TOP_FILES.filter((name) => name !== 'package.json' && name !== 'README.md' && name !== 'RELEASE.md' && !covered(name));
    if (missing.length) fail(`package.json files 未覆盖运行文件：${missing.join('、')}`);
  }

  let mtime;
  if (values.mtime) {
    mtime = new Date(values.mtime);
    if (Number.isNaN(mtime.getTime())) fail(`--mtime 不是合法时间：${values.mtime}`);
  } else {
    mtime = statSync(path.join(ROOT, pkgRel)).mtime;
  }

  const { entries, warnings } = collectPackage();
  const { problems, warnings: contentWarnings } = checkContents(entries, pkg.version, pkgText, manifestText);
  if (problems.length) fail('内容检查未通过，未生成压缩包：\n  - ' + problems.join('\n  - '));

  // 完整性断言：版本、来源与文件数
  const byName = new Map(entries.map((e) => [e.name, e]));
  for (const prefix of ['kit', 'source', 'plugin/kit']) {
    if (!byName.has(`${prefix}/manifest.json`)) fail(`缺少 ${prefix}/manifest.json`);
    if (!byName.has(`${prefix}/LICENSE`)) fail(`缺少 ${prefix}/LICENSE`);
    if (!byName.has(`${prefix}/NOTICE-ORIGINALS.md`)) fail(`缺少 ${prefix}/NOTICE-ORIGINALS.md`);
    const html = entries.filter((e) => e.name.startsWith(`${prefix}/`) && e.name.endsWith('.html')).length;
    if (html < manifest.components.length) fail(`${prefix}/ 的 HTML 数量不足：${html}`);
  }

  const zip = buildZip(entries, mtime);

  // 只允许写到仓库自己的 dist/
  const distDir = path.join(ROOT, 'dist');
  const distReal = existsSync(distDir) ? realpathSync(distDir) : null;
  if (distReal && path.dirname(distReal) !== realpathSync(ROOT)) fail('dist/ 指向了仓库外目录');
  mkdirSync(distDir, { recursive: true });
  const outName = `atomic-kit-all-${pkg.version}.zip`;
  const out = path.join(distDir, outName);
  const tmp = `${out}.tmp-${process.pid}`;
  writeFileSync(tmp, zip);
  renameSync(tmp, out);

  // 清理旧包：只删 dist/ 下的普通文件 atomic-kit-all-<版本>.zip
  const removed = [];
  for (const entry of readdirSync(distDir, { withFileTypes: true })) {
    if (!/^atomic-kit-all-\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?\.zip$/.test(entry.name)) continue;
    if (entry.name === outName) continue;
    const abs = path.join(distDir, entry.name);
    if (entry.isFile()) {
      rmSync(abs, { force: true });
      removed.push(entry.name);
    }
  }

  const roots = { kit: 0, source: 0, plugin: 0, '(top)': 0 };
  for (const e of entries) {
    const top = e.name.includes('/') ? e.name.split('/')[0] : '(top)';
    roots[top] = (roots[top] || 0) + 1;
  }
  const report = {
    zip: toPosixSlashes(path.relative(ROOT, out)),
    version: pkg.version,
    entries: entries.length,
    bytes: zip.length,
    sha256: sha256(zip),
    roots,
    removedOldZips: removed,
  };
  for (const w of [...warnings, ...contentWarnings]) console.warn(`[build-release] 提示：${w}`);
  console.log(JSON.stringify(report, null, 2));
}

try {
  main();
} catch (err) {
  fail(err && err.stack ? err.stack : String(err));
}
