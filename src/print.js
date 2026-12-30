export function printPlan(plan) {
  if (plan.stops.length === 0) return 'No stops today.';
  const lines = plan.stops.map((stop, i) => {
    const note = stop.note ? ` - ${stop.note}` : '';
    return `${String(i + 1).padStart(2)}. ${stop.arrival}  ${stop.name} [${stop.id}]${note}`;
  });
  lines.push('', `About ${plan.km.toFixed(1)} km including the run back. Back about ${plan.back}.`);
  return lines.join('\n');
}
