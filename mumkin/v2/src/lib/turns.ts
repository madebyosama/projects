// Reorder a list so groups take turns (A, B, C, A, B, …), keeping each group's own order.
// Used so one coach's videos don't fill a row.
export function takeTurns<T>(list: T[], group: (item: T) => string): T[] {
  const seen = new Map<string, number>();
  const turn = list.map((item) => { const g = group(item); seen.set(g, (seen.get(g) ?? 0) + 1); return seen.get(g)!; });
  return list.map((item, i) => ({ item, t: turn[i], i })).sort((a, b) => a.t - b.t || a.i - b.i).map((x) => x.item);
}
