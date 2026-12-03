import test from 'node:test';
import assert from 'node:assert/strict';
import { ensureHttp, isHttpUrl, parseTabLines } from '../../shared/url.ts';

test('非网页方案不会被拼成 https:// 网址', () => {
  for (const u of ['mailto:a@b.com', 'javascript:alert(1)', 'data:text/plain,hi', 'tel:+8613800000000', 'about:blank']) {
    assert.equal(ensureHttp(u), u);
    assert.equal(isHttpUrl(ensureHttp(u)), false, u);
  }
});
test('host:port 与无方案网址仍补 https://', () => {
  assert.equal(ensureHttp('localhost:3000/x'), 'https://localhost:3000/x');
  assert.equal(ensureHttp('example.com:8080'), 'https://example.com:8080');
  assert.equal(ensureHttp('example.com/a'), 'https://example.com/a');
  assert.equal(ensureHttp('//cdn.x.com/a.js'), 'https://cdn.x.com/a.js');
  assert.equal(ensureHttp('http://a.com'), 'http://a.com');
  assert.equal(ensureHttp('  '), '');
});
test('JSON 数组里的 mailto 条目被丢弃', () => {
  const r = parseTabLines('["mailto:a@b.com","https://ok.com/"]');
  assert.deepEqual(r.map((x) => x.url), ['https://ok.com/']);
});
test('制表符行里的 mailto 不再产生伪造网址', () => {
  assert.deepEqual(parseTabLines('联系\tmailto:a@b.com'), []);
});
