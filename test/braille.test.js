import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { BRAILLES, readBraille } from '../braille.js';

const dots = (...numbers) => [1, 2, 3, 4, 5, 6].map((n) => numbers.includes(n));

test('点の組み合わせからかなを読む', () => {
  assert.equal(readBraille(dots(1)).kana, 'あ');
  assert.equal(readBraille(dots(1, 6)).kana, 'か');
  assert.equal(readBraille(dots(1, 2, 3, 4, 5, 6)).kana, 'め');
  assert.equal(readBraille(dots(4)).kana, '拗音符');
});

test('辞書にない組み合わせは null を返す', () => {
  assert.equal(readBraille(dots()), null);
  assert.equal(readBraille(dots(4, 5, 6)), null);
});

test('辞書の点の組み合わせは重複しない', () => {
  assert.equal(new Set(BRAILLES.map((b) => b.dots)).size, BRAILLES.length);
});

test('辞書が指す音声ファイルがすべてある', () => {
  for (const { sound } of BRAILLES.filter((b) => b.sound)) {
    assert.ok(existsSync(new URL(`../sounds/${sound}.wav`, import.meta.url)), sound);
  }
});
