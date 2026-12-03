import test from 'node:test';
import assert from 'node:assert/strict';
import { siteOf } from '../../shared/cluster.ts';

test('IPv4 / IPv6 / localhost 原样返回（原先 192.168.1.5 → 1.5）', () => {
  assert.equal(siteOf('192.168.1.5'), '192.168.1.5');
  assert.equal(siteOf('10.0.0.1'), '10.0.0.1');
  assert.equal(siteOf('[::1]'), '::1');
  assert.equal(siteOf('localhost'), 'localhost');
});
test('常规域名与二级后缀行为不变', () => {
  assert.equal(siteOf('docs.github.com'), 'github.com');
  assert.equal(siteOf('www.github.com'), 'github.com');
  assert.equal(siteOf('news.sina.com.cn'), 'sina.com.cn');
  assert.equal(siteOf('a.b.example.co.uk'), 'example.co.uk');
  assert.equal(siteOf('example.com'), 'example.com');
});
test('空值与大小写', () => {
  assert.equal(siteOf(''), '');
  assert.equal(siteOf('Docs.GitHub.COM'), 'github.com');
});
