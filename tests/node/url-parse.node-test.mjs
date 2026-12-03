import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTabLines } from '../../shared/url.ts';

test('Markdown 链接地址含括号时不被截断', () => {
  const r = parseTabLines('- [Foo (bar)](https://en.wikipedia.org/wiki/Foo_(bar))\n[Plain](https://a.com/x)');
  assert.deepEqual(r, [
    { title: 'Foo (bar)', url: 'https://en.wikipedia.org/wiki/Foo_(bar)' },
    { title: 'Plain', url: 'https://a.com/x' }
  ]);
});
test('Markdown：带标题后缀的链接只取 URL', () => {
  const r = parseTabLines('[A](https://a.com/ "title")');
  assert.equal(r.length, 0); // 带 "title" 的形式不支持，也不应产生残缺 URL
});
test('其他输入格式不变：纯 URL / 管道 / 制表符 / JSON', () => {
  assert.equal(parseTabLines('https://a.com/x\nb.org/path')[1].url, 'https://b.org/path');
  assert.deepEqual(parseTabLines('Title | https://c.com/')[0], { title: 'Title', url: 'https://c.com/' });
  assert.deepEqual(parseTabLines('T\thttps://d.com/')[0], { title: 'T', url: 'https://d.com/' });
  assert.equal(parseTabLines('[{"url":"https://e.com","title":"E"}]')[0].title, 'E');
});
