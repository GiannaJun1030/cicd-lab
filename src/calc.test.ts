import assert from 'node:assert/strict';
import { test } from 'node:test';
import { add, multiply } from './calc.js';

test('add 返回两数之和', () => {
  assert.equal(add(1, 2), 3);
});

test('multiply 返回两数之积', () => {
  assert.equal(multiply(3, 4), 12);
});
