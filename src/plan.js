import { nearestNeighbour, untangle } from './order.js';
import { routeLength } from './geo.js';
import { estimateTimes } from './eta.js';

function checkPoint(point, label) {
  if (!Number.isFinite(point?.lat) || !Number.isFinite(point?.lon)) {
    throw new Error(`${label} has no position`);
  }
}

// The same id twice nearly always means an order was pasted in again.
function checkIds(stops) {
  const seen = new Set();
  for (const { id } of stops) {
    if (seen.has(id)) throw new Error(`stop ${id} is listed twice`);
    seen.add(id);
  }
}

export function planRound({ depot, stops, start }) {
  checkPoint(depot, 'depot');
  stops.forEach((s) => checkPoint(s, `stop ${s.id}`));
  checkIds(stops);

  const open = stops.filter((s) => !s.closed);
  const ordered = untangle(depot, nearestNeighbour(depot, open));
  const times = estimateTimes(depot, ordered, start ? { start } : {});
  return {
    stops: times.stops,
    back: times.back,
    km: routeLength([depot, ...ordered, depot]),
    skipped: stops.filter((s) => s.closed),
  };
}
