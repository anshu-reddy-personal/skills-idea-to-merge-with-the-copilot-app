import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  formatBookmark,
  normalizeBookmarkUrl,
  parseBookmarks,
} from '../src/components/bookmark-utils';

describe('bookmark utils', () => {
  it('normalizes urls with and without protocol to the same value', () => {
    const withScheme = normalizeBookmarkUrl('https://example.com');
    const withoutScheme = normalizeBookmarkUrl('example.com');

    assert.equal(withScheme, withoutScheme);
  });

  it('recovers from empty, corrupted, legacy, and non-array storage values', () => {
    assert.deepEqual(parseBookmarks(null), []);
    assert.deepEqual(parseBookmarks(''), []);
    assert.deepEqual(parseBookmarks('not json'), []);
    assert.deepEqual(parseBookmarks('{"url":"https://example.com","slug":"mona-abcd"}'), []);
    assert.deepEqual(parseBookmarks('123'), []);
    assert.deepEqual(parseBookmarks('"legacy"'), []);
  });

  it('formats bookmark rows with exact separator', () => {
    const formatted = formatBookmark({
      url: 'https://www.example.com/',
      slug: 'mona-7fk2',
    });

    assert.equal(formatted, 'https://www.example.com/ :: mona-7fk2');
  });
});
