import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { compile } from 'sass';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const { css } = compile('src/index.scss');

test('包版本与首个发布版本一致', () => {
  assert.equal(packageJson.version, '0.1.0');
});

test('输出统一的品牌、文字和圆角变量', () => {
  assert.match(css, /--primary-color:\s*#1f3a5f/);
  assert.match(css, /--secondary-color:\s*#e67e22/);
  assert.match(css, /--bg-gray:\s*#f4f6fa/);
  assert.match(css, /--text-primary:\s*#303133/);
  assert.match(css, /--border-radius-base:\s*8px/);
});

test('输出统一的布局与登录页变量', () => {
  assert.match(css, /--topbar-height:\s*56px/);
  assert.match(css, /--sidebar-width:\s*200px/);
  assert.match(css, /--login-card-width:\s*400px/);
  assert.match(css, /--login-card-radius:\s*12px/);
});

test('输出 Element Plus 主题映射', () => {
  assert.match(css, /--el-color-primary:\s*var\(--primary-color\)/);
  assert.match(css, /--el-color-primary-light-3:\s*#62758f/);
  assert.match(css, /--el-color-primary-dark-2:\s*#192e4c/);
  assert.match(css, /--el-card-border-radius:\s*var\(--border-radius-base\)/);
});
