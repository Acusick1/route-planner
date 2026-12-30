import { readFileSync } from 'node:fs';
import { planRound } from './plan.js';
import { printPlan } from './print.js';

const file = process.argv[2];
if (!file) {
  console.error('usage: node src/cli.js <round.json>');
  process.exit(2);
}

console.log(printPlan(planRound(JSON.parse(readFileSync(file, 'utf8')))));
