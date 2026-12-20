// Sample an ordered pool once, preserving its priorities and using a stable
// random draw per entry so a seed can reproduce the selected profile.
export function variedOrder(entries, random, score, spread = 1) {
  return entries.map(value => ({ value, rank: score(value) + spread * random() }))
    .sort((a, b) => b.rank - a.rank).map(entry => entry.value);
}
