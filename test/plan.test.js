import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { distanceKm } from '../src/geo.js';
import { untangle } from '../src/order.js';
import { planRound } from '../src/plan.js';
import { printPlan } from '../src/print.js';

const at = (id, lat, lon) => ({ id, name: id, lat, lon });
const depot = { lat: 0, lon: 0 };

describe('route planning', () => {
  it('measures a degree of latitude at about 111 km', () => {
    assert.ok(Math.abs(distanceKm(depot, { lat: 1, lon: 0 }) - 111.2) < 0.1);
  });

  it('visits stops in line order', () => {
    const plan = planRound({ depot, stops: [at('c', 0, 3), at('a', 0, 1), at('b', 0, 2)] });
    assert.deepEqual(plan.stops.map((s) => s.id), ['a', 'b', 'c']);
  });

  it('removes a crossing', () => {
    const square = [at('a', 0, 1), at('c', 1, 0), at('b', 1, 1)];
    assert.deepEqual(untangle(depot, square).map((s) => s.id), ['a', 'b', 'c']);
  });

  it('copes with an empty day', () => {
    assert.equal(printPlan(planRound({ depot, stops: [] })), 'No stops today.');
  });

  it('rejects a stop with no position', () => {
    assert.throws(() => planRound({ depot, stops: [{ id: 'x' }] }), /stop x/);
  });
});

describe('closed stops', () => {
  const closed = (id, lat, lon) => ({ ...at(id, lat, lon), closed: true });

  it('leaves closed stops out of the order and the distance', () => {
    const plan = planRound({ depot, stops: [at('a', 0, 1), closed('far', 0, 50), at('b', 0, 2)] });
    assert.deepEqual(plan.stops.map((s) => s.id), ['a', 'b']);
    const without = planRound({ depot, stops: [at('a', 0, 1), at('b', 0, 2)] });
    assert.equal(plan.km, without.km);
  });

  it('lists closed stops under the route as skipped', () => {
    const text = printPlan(planRound({ depot, stops: [at('a', 0, 1), closed('Nursery', 0, 2)] }));
    assert.match(text, /a \[a\]/);
    assert.match(text, /\nSkipped \(closed\): Nursery$/);
  });

  it('says nothing about skipped stops when none are closed', () => {
    assert.doesNotMatch(printPlan(planRound({ depot, stops: [at('a', 0, 1)] })), /Skipped/);
  });

  it('still lists skipped stops when every stop is closed', () => {
    const text = printPlan(planRound({ depot, stops: [closed('x', 0, 1)] }));
    assert.equal(text, 'No stops today.\n\nSkipped (closed): x');
  });
});
