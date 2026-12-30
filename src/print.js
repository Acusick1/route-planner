function skippedLine(plan) {
  const skipped = plan.skipped ?? [];
  if (skipped.length === 0) return [];
  return ['', `Skipped (closed): ${skipped.map((s) => s.name).join(', ')}`];
}

export function printPlan(plan) {
  if (plan.stops.length === 0) return ['No stops today.', ...skippedLine(plan)].join('\n');
  const lines = plan.stops.map((stop, i) => {
    const note = stop.note ? ` - ${stop.note}` : '';
    return `${String(i + 1).padStart(2)}. ${stop.arrival}  ${stop.name} [${stop.id}]${note}`;
  });
  lines.push('', `About ${plan.km.toFixed(1)} km including the run back. Back about ${plan.back}.`);
  lines.push(...skippedLine(plan));
  return lines.join('\n');
}
