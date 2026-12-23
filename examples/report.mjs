// Prints what your requests cost: node examples/report.mjs requests.json
import { readFile } from "node:fs/promises";
import { averageTokens, costOf, totalTokens } from "./usage.mjs";

const PRICE = { input: 0.3, output: 1.2 }; // dollars per million tokens

async function loadRequests(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

const requests = loadRequests(process.argv[2]);
console.log(`Requests: ${requests.length}`);
console.log(`Average tokens: ${Math.round(averageTokens(requests))}`);
console.log(`Cost: $${costOf(totalTokens(requests), PRICE).toFixed(4)}`);
