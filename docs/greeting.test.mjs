import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greeting } from './greeting.mjs';

test('greets a person by name', () => {
  assert.equal(greeting('Asha'), 'Hello, Asha');
});
