/** Adds up the tokens of several requests. */
export function totalTokens(requests) {
  return requests.reduce((sum, r) => ({ input: sum.input + r.input, output: sum.output + r.output }), { input: 0, output: 0 });
}

/** What the tokens cost in dollars. `price` is in dollars per million tokens. */
export function costOf(tokens, price) {
  return (tokens.input * price.input + tokens.output * price.output) / 1000;
}

/** Average tokens per request. */
export function averageTokens(requests) {
  const total = totalTokens(requests);
  return (total.input + total.output) / requests.length;
}
