import test from 'node:test';
import assert from 'node:assert/strict';
import { shortestPath, createClock, localHour } from '../docs/js/clock.js';
import { daniel, roz, cycleSeconds, fallbackHour, beatMs } from '../docs/js/settings.js';
import { resize } from '../docs/js/layout.js';

test('the shorter route crosses midnight in either direction', () => {
  assert.equal(shortestPath(23, 1), 2);
  assert.equal(shortestPath(1, 23), -2);
});

test('invalid dates use the coffee date start time', () => {
  assert.equal(localHour(new Date(NaN)), fallbackHour);
});

test('one quarter cycle advances six hours and reset returns to local time', () => {
  const clock = createClock(() => 21);
  clock.toggle(0);
  const quarter = cycleSeconds * 250;
  assert.equal(clock.hour(quarter), 3);
  clock.toggle(quarter);
  assert.equal(clock.hour(quarter), 3);
  assert.equal(clock.hour(quarter + 3000), 21);
});

test('each beat uses a valid pose and both characters toast together', () => {
  assert.ok(beatMs > 0 && cycleSeconds > 0);
  assert.equal(daniel.length, roz.length);
  assert.ok([...daniel, ...roz].every(n => Number.isInteger(n) && n >= 0 && n <= 4));
  assert.ok(daniel.some((n, i) => n === 4 && roz[i] === 4));
});

test('button position is valid on initial load and rotation', () => {
  const button = { style: {} };
  const canvas = { getContext: () => ({}) };
  for (const [clientWidth, clientHeight] of [[390,844], [844,390], [1440,900]]) {
    resize({ ...canvas, clientWidth, clientHeight }, canvas, button);
    const percent = parseFloat(button.style.top);
    assert.ok(percent > 0 && percent < 100);
  }
});
