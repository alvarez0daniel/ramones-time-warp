import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateLabel } from '../docs/js/settings.js';
import { font } from '../docs/js/font.js';

test('the coffee date is readable on canvas, in the page description and in the README', () => {
  assert.equal(dateLabel, 'NOV 28, 2026');
  for (const ch of dateLabel.replaceAll(' ', '')) assert.equal(font[ch]?.length, 7, ch);
  for (const path of ['../docs/index.html', '../README.md']) {
    assert.match(readFileSync(new URL(path, import.meta.url), 'utf8'), /November 28, 2026/);
  }
});
