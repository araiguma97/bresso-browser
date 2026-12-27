import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BRAILLES, findSimilar, readCells } from '../braille.js';

/** cell(1, 6) は、1の点と6の点が出ているマス */
const cell = (...numbers) => [1, 2, 3, 4, 5, 6].map((n) => (numbers.includes(n) ? '1' : '0')).join('');
const text = (...cells) => readCells(cells).map((token) => token.text).join('');
const lastSay = (...cells) => readCells(cells).at(-1).say;

const KA = cell(1, 6);
const DAKUTEN = cell(5);
const NUMBER = cell(3, 4, 5, 6);

test('1マスのかなを読む', () => {
  assert.equal(text(KA), 'か');
  assert.equal(text(cell(1, 2, 3, 4, 5, 6)), 'め');
});

test('2マスで1文字の字を、まとめて読む', () => {
  assert.equal(text(DAKUTEN, KA), 'が');
  assert.equal(text(cell(6), cell(1, 3, 6)), 'ぱ');
  assert.equal(text(cell(4), KA), 'きゃ');
  assert.equal(text(cell(4, 5), KA), 'ぎゃ');
  assert.equal(text(cell(4, 6), cell(1, 3, 6)), 'ぴゃ');
  assert.equal(text(cell(4), cell(1, 4, 5, 6)), 'しゅ');
});

test('続けて入力した単語を読む', () => {
  const deguchi = [DAKUTEN, cell(1, 2, 3, 4, 5), DAKUTEN, cell(1, 4, 6), cell(1, 2, 3, 5)];
  assert.equal(text(...deguchi), 'でぐち');
});

test('濁音符だけのときは、次のマスを待つことを伝える', () => {
  assert.equal(lastSay(DAKUTEN), '濁音符。次のマスと合わせて読みます');
});

test('数符の後は数字として読む', () => {
  assert.equal(text(NUMBER, cell(1), cell(1, 2)), '#12');
  assert.equal(text(NUMBER, cell(1, 4), cell(2), cell(1, 5)), '#3.5');
  assert.equal(text(NUMBER, cell(1), cell(3, 6), cell(1)), '#1-あ');
  assert.equal(text(NUMBER, cell(1), KA, cell(1)), '#1かあ');
  assert.equal(lastSay(NUMBER, cell(1, 2, 4)), '6');
  assert.equal(lastSay(cell(1, 2, 4)), 'エ');
});

test('同じ音の字を区別して伝える', () => {
  assert.notEqual(lastSay(cell(2)), lastSay(cell(1, 3, 4, 5)));
  assert.notEqual(lastSay(cell(3, 5)), lastSay(cell(2, 4)));
  assert.notEqual(lastSay(DAKUTEN, cell(1, 2, 3, 5)), lastSay(DAKUTEN, cell(1, 2, 5, 6)));
});

test('どの形でも、必ず読み上げる言葉がある', () => {
  for (let n = 1; n < 64; n++) {
    const one = n.toString(2).padStart(6, '0');
    for (const cells of [[one], [DAKUTEN, one], [NUMBER, one]]) {
      assert.ok(readCells(cells).at(-1).say, cells.join(' '));
    }
  }
  assert.equal(lastSay(cell(4, 5, 6)), '登録のない形です');
});

test('左右が逆の字と、1点違いの字を探す', () => {
  const guides = findSimilar(cell(1, 2, 4));
  assert.equal(guides[0], '左右が逆なら、ル');
  assert.ok(guides.includes('右上の点がなければ、イ'));
  assert.ok(guides.includes('左下の点があれば、ネ'));
});

test('辞書の点の組み合わせは重複しない', () => {
  assert.equal(new Set(BRAILLES.map((b) => b.dots)).size, BRAILLES.length);
});
