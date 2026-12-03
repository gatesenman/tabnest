import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTabLines } from '../../shared/url.ts';

test('制表符行：第二列不是网址（如 "meeting"）时不再生成 https://meeting', () => {
  assert.deepEqual(parseTabLines('笔记\tmeeting\n待办\ttodo'), []);
});
test('制表符行：无方案但像域名/localhost/IP 的仍接受', () => {
  const r = parseTabLines('A\texample.com/x\nB\tlocalhost:3000\nC\t192.168.1.5:8080/a');
  assert.deepEqual(r.map((x) => x.url), ['https://example.com/x', 'https://localhost:3000', 'https://192.168.1.5:8080/a']);
});
test('显式 http(s)://intranet/ 单标签主机仍接受', () => {
  assert.deepEqual(parseTabLines('Wiki\thttp://intranet/home').map((x) => x.url), ['http://intranet/home']);
});
test('JSON 数组中的无效裸词被丢弃，有效项保留', () => {
  const r = parseTabLines('["meeting","a.com",{"url":"todo"},{"url":"https://b.com","title":"B"}]');
  assert.deepEqual(r.map((x) => x.url), ['https://a.com', 'https://b.com']);
});
test('单列制表符行（只有网址）仍可解析', () => {
  assert.equal(parseTabLines('\thttps://z.com/').length, 1);
});
