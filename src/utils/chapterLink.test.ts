import test from 'node:test';
import assert from 'node:assert/strict';
import { buildChapterShareUrl, parseChapterLink } from './chapterLink.ts';

test('buildChapterShareUrl creates a clean direct link stripping old query and hash', () => {
  const url = buildChapterShareUrl(
    'https://example.com/companion/?foo=bar#section',
    'little-history',
    12
  );
  assert.equal(url, 'https://example.com/companion/?module=little-history&chapter=12');
});

test('parseChapterLink resolves valid module and chapter params across modules', () => {
  assert.deepEqual(parseChapterLink('?module=little-history&chapter=12'), {
    moduleId: 'little-history',
    chapterNumber: 12,
  });
  assert.deepEqual(parseChapterLink('?module=korea&chapter=5'), {
    moduleId: 'korea',
    chapterNumber: 5,
  });
  assert.deepEqual(parseChapterLink('?chapter=3'), {
    moduleId: 'little-history',
    chapterNumber: 3,
  });
});

test('parseChapterLink rejects missing, malformed, or out-of-range chapter links', () => {
  assert.equal(parseChapterLink(''), null);
  assert.equal(parseChapterLink('?module=little-history'), null);
  assert.equal(parseChapterLink('?module=little-history&chapter=0'), null);
  assert.equal(parseChapterLink('?module=little-history&chapter=999'), null);
  assert.equal(parseChapterLink('?module=little-history&chapter=abc'), null);
  assert.equal(parseChapterLink('?module=korea&chapter=40'), null);
});
