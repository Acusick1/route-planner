import { distanceKm } from './geo.js';

export const DEFAULTS = {
  start: '08:30',
  kmPerHour: 30, // town driving, roughly
  minutesPerStop: 6,
  // roads are never straight
  detourFactor: 1.3,
};

const toMinutes = (text) => {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(text);
  if (!match) throw new Error(`bad start time: ${text}`);
  return Number(match[1]) * 60 + Number(match[2]);
};

const toClock = (total) => {
  const minutes = Math.round(total) % 1440;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
};

/** Expected arrival time at each stop, in route order, and back at the depot. */
export function estimateTimes(depot, stops, options = {}) {
  const { start, kmPerHour, minutesPerStop, detourFactor } = { ...DEFAULTS, ...options };
  const drive = (a, b) => ((distanceKm(a, b) * detourFactor) / kmPerHour) * 60;

  let clock = toMinutes(start);
  let here = depot;
  const arrivals = stops.map((stop) => {
    clock += drive(here, stop);
    const arrival = toClock(clock);
    clock += minutesPerStop;
    here = stop;
    return { ...stop, arrival };
  });

  return { stops: arrivals, back: toClock(clock + drive(here, depot)) };
}
