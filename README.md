# route-planner

Puts the day's delivery stops into a sensible order for the van.

## Usage

    node src/cli.js data/round.json

The file gives the depot position and a list of stops (id, name, lat, lon).
The route starts and ends at the depot. Mark a stop `"closed": true` to leave it out
of the route; it is listed under the route as skipped.

It picks the nearest stop each time, then tidies up crossed legs. Distances are
straight line, so treat the total as a guide rather than the mileage.

Each stop gets a rough arrival time. Add `"start": "07:45"` to the round file if the
van is leaving at something other than 08:30.

## Tests

    npm test
