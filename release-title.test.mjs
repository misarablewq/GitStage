import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeTitle } from './release-title.mjs';

test('removes spaces around the milestone title', () => {
  assert.equal(normalizeTitle('  Релиз 1.0  '), 'Релиз 1.0');
});

test('keeps spaces between words', () => {
  assert.equal(normalizeTitle('Публичный релиз'), 'Публичный релиз');
});

test('rejects empty and whitespace-only milestone titles', () => {
  for (const title of ['', '   ', '\t\n']) {
    assert.throws(() => normalizeTitle(title), { message: 'Название этапа не может быть пустым' });
  }
});
