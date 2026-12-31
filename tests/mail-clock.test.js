import test from 'node:test';
import assert from 'node:assert/strict';
import { createClock } from '../docs/js/clock.js';

test('delivery runs at triple speed only while warped, without jumping or rewinding', () => {
  const clock = createClock(() => 23);
  assert.equal(clock.mailTime(1500), 1500);
  clock.toggle(1500);
  assert.equal(clock.mailTime(1500), 1500);
  assert.equal(clock.mailTime(2500), 4500);
  clock.toggle(2500);
  assert.equal(clock.mailTime(2500), 4500);
  assert.equal(clock.mailTime(3500), 5500);
  clock.toggle(3500);
  assert.equal(clock.mailTime(4500), 8500);
});
