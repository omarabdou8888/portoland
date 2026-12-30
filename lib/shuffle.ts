export function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Deterministic Fisher–Yates shuffle seeded by a string or number.
 * The same seed always produces the same order, so options stay put
 * across re-renders while still being randomized per question.
 */
export function seededShuffle<T>(items: T[], seed: string | number): T[] {
  const copy = [...items];
  let state = (typeof seed === "number" ? seed : hashString(seed)) >>> 0;
  state = state || 1;
  // mulberry32 — small, fast PRNG with good distribution.
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}
