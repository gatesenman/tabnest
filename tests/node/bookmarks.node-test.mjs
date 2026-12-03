import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBookmarkHtml, exportBookmarkHtml } from '../../shared/bookmarks.ts';

const wrap = (inner) => `<!DOCTYPE NETSCAPE-Bookmark-file-1><DL><p>${inner}</DL><p>`;

test('越界数字实体不再让整个导入抛 RangeError', () => {
  const html = wrap('<DT><A HREF="https://a.com/">Bad &#99999999; title</A><DT><A HREF="https://b.com/">Good</A>');
  const r = parseBookmarkHtml(html);
  assert.equal(r.length, 2);
  assert.equal(r[0].title, 'Bad &#99999999; title');
  assert.equal(r[1].title, 'Good');
});
test('十六进制实体与 &apos; 被还原', () => {
  const r = parseBookmarkHtml(wrap('<DT><A HREF="https://a.com/?q=1&amp;r=2">It&#x27;s &apos;ok&apos; &#8217;</A>'));
  assert.equal(r[0].title, "It's 'ok' ’");
  assert.equal(r[0].url, 'https://a.com/?q=1&r=2');
});
test('单次解码：&amp;lt; 只还原一层', () => {
  const r = parseBookmarkHtml(wrap('<DT><A HREF="https://a.com/">x &amp;lt;b&amp;gt;</A>'));
  assert.equal(r[0].title, 'x &lt;b&gt;');
});
test('文件夹层级与导出往返', () => {
  const html = exportBookmarkHtml([{ name: '开发 & 工具', items: [{ title: 'A <b>', url: 'https://a.com/?x=1&y=2' }] }]);
  const r = parseBookmarkHtml(html);
  assert.equal(r.length, 1);
  assert.equal(r[0].folder, '开发 & 工具');
  assert.equal(r[0].title, 'A <b>');
  assert.equal(r[0].url, 'https://a.com/?x=1&y=2');
});
test('非 http(s) 链接被忽略', () => {
  assert.equal(parseBookmarkHtml(wrap('<DT><A HREF="javascript:alert(1)">x</A><DT><A HREF="ftp://a">y</A>')).length, 0);
});
