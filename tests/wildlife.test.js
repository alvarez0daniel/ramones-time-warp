import test from 'node:test';
import assert from 'node:assert/strict';
import { routes, sampleRoute } from '../docs/js/wildlife/squirrels.js';

for (const route of routes) {
  test(route.name + ' follows its route and pauses in place', () => {
    const at = p => sampleRoute(route, p * route.seconds);
    assert.equal(at(-.1), null);
    assert.equal(at(1), null);
    assert.deepEqual([at(0).x, at(0).y], route.from);
    const a = at(route.stop + .01);
    const b = at(route.stop + route.rest - .01);
    assert.ok(a.paused && b.paused);
    assert.ok(Math.abs(a.x - b.x) < 1e-8);
    assert.ok(Math.abs(at(.999).x - route.to[0]) < 1);
    const poses = Array.from({length: 200}, (_, i) => at(i / 200));
    assert.equal(new Set(poses.map(p => p.frame)).size, 8);
    assert.equal(poses.some(p => p.leap > 0), route.name === 'crosswalk');
  });
}
