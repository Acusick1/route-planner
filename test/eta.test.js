import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { estimateTimes } from '../src/eta.js';
import { planRound } from '../src/plan.js';

const depot = { lat: 0, lon: 0 };

describe('arrival times', () => {
  it('adds drive time and time on the doorstep', () => {
    const spot = { lat: 0, lon: 0 };
    const { stops, back } = estimateTimes(depot, [spot, spot], { start: '09:00', minutesPerStop: 10 });
    assert.deepEqual(stops.map((s) => s.arrival), ['09:00', '09:10']);
    assert.equal(back, '09:20');
  });

  it('rejects a bad start time', () => {
    assert.throws(() => estimateTimes(depot, [], { start: '25:00' }), /bad start/);
  });
});

describe('round checks', () => {
  it('rejects the same stop twice', () => {
    const stop = { id: 'S1', lat: 0, lon: 0 };
    assert.throws(() => planRound({ depot, stops: [stop, stop] }), /listed twice/);
  });
});
