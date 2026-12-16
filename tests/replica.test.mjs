import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import path from 'node:path';
import { loadingProgress, heroProgress, LOADER_DURATION } from '../app/lib/motion.mjs';
import { POSTS } from '../app/lib/blog.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname), '..');

// 检验真实动画函数的边界与单调性，防止快速滚动和恢复后台时跳变。
test('加载进度有界、单调，并按设定时长完成', () => {
  assert.equal(loadingProgress(-100), 0);
  assert.equal(loadingProgress(0), 0);
  assert.equal(loadingProgress(LOADER_DURATION), 100);
  assert.equal(loadingProgress(60000), 100);
  let previous = 0;
  for (let elapsed = 0; elapsed <= LOADER_DURATION; elapsed += 10) {
    const progress = loadingProgress(elapsed);
    assert.ok(progress >= previous && progress <= 100);
    previous = progress;
  }
  assert.ok(loadingProgress(LOADER_DURATION / 2) > 50);
});

test('首屏滚动支持回滚、越界、零高度与不同视口', () => {
  assert.equal(heroProgress(-50, 800), 0);
  assert.equal(heroProgress(0, 800), 0);
  assert.equal(heroProgress(280, 800), 0.5);
  assert.equal(heroProgress(560, 800), 1);
  assert.equal(heroProgress(5000, 800), 1);
  assert.equal(heroProgress(20, 0), 0);
  assert.equal(heroProgress(140, 400), 0.5);
});

// 用项目安装的 SWC 和 React 执行真实 JSX，验证整页输出而非源码字符串。
let html;
async function renderPage() {
  if (html) return html;
  const swc = require('next/dist/build/swc');
  await swc.loadBindings();
  const source = await fs.readFile(path.join(root, 'app/page.jsx'), 'utf8');
  const result = await swc.transform(source, {
    jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } } },
    module: { type: 'commonjs' },
  });
  const exports = {};
  const motion = await import('../app/lib/motion.mjs');
  const blog = await import('../app/lib/blog.mjs');
  const modules = { './lib/motion.mjs': motion, './lib/blog.mjs': blog };
  const context = { exports, require: id => modules[id] ?? require(id) };
  vm.runInNewContext(result.code, context, { filename: 'page.jsx' });
  html = require('react-dom/server').renderToStaticMarkup(require('react').createElement(exports.default));
  return html;
}

test('整页冒烟：核心模块、字标、文章和初始菜单状态完整', async () => {
  const rendered = await renderPage();
  for (const id of ['home', 'intro', 'topics', 'notes', 'about']) {
    assert.ok(rendered.includes(`id="${id}"`), `缺少模块 ${id}`);
  }
  assert.equal((rendered.match(/class="logo-dot"/g) ?? []).length, 28);
  assert.equal((rendered.match(/class="news-row"/g) ?? []).length, POSTS.length);
  assert.ok(rendered.includes('aria-expanded="false"'));
  assert.ok(rendered.includes('inert=""'));
  assert.ok(rendered.includes('大月子手记。'));
  assert.ok(!rendered.includes('unsplash'));
});

test('功能结构：所有页内链接均有目标，所有文章都有阅读入口', async () => {
  const rendered = await renderPage();
  const ids = new Set([...rendered.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  assert.equal(ids.size, [...rendered.matchAll(/ id="([^"]+)"/g)].length, '存在重复 ID');
  for (const [, target] of rendered.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(ids.has(target), `悬空锚点 ${target}`);
  }
  for (const { slug } of POSTS) {
    assert.ok(rendered.includes('/notes/' + slug), '缺少文章入口 ' + slug);
  }
});
