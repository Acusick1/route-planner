import { distanceKm, routeLength } from './geo.js';

export function nearestNeighbour(depot, stops) {
  const left = [...stops];
  const route = [];
  let here = depot;

  while (left.length > 0) {
    let best = 0;
    for (let i = 1; i < left.length; i++) {
      if (distanceKm(here, left[i]) < distanceKm(here, left[best])) best = i;
    }
    [here] = left.splice(best, 1);
    route.push(here);
  }
  return route;
}

// 2-opt: keep reversing sections while that shortens the loop.
export function untangle(depot, route) {
  let best = route;
  let bestLength = routeLength([depot, ...best, depot]);
  let improved = true;

  while (improved) {
    improved = false;
    for (let i = 0; i < best.length - 1; i++) {
      for (let j = i + 1; j < best.length; j++) {
        const candidate = [
          ...best.slice(0, i),
          ...best.slice(i, j + 1).reverse(),
          ...best.slice(j + 1),
        ];
        const length = routeLength([depot, ...candidate, depot]);
        if (length < bestLength - 1e-9) {
          best = candidate;
          bestLength = length;
          improved = true;
        }
      }
    }
  }
  return best;
}
