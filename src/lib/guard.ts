export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const hits = new Map<string, number[]>();

// Best effort only: the count is kept per server instance.
export function limited(key: string, max: number, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  hits.set(key, [...recent, now]);
  return recent.length >= max;
}
