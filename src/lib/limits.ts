export const MAX_QUESTION = 1000; // characters
export const MAX_ANSWER_IN_HISTORY = 4000;
export const MAX_OUTPUT_TOKENS = 800;
export const MAX_HISTORY = 8; // messages sent to the model
export const MAX_QUESTIONS_PER_CONVERSATION = 20;

// Per-instance memory only. A Vercel firewall rule backs this up at launch.
const windows = [
  { ms: 60_000, max: 8 },
  { ms: 3_600_000, max: 40 },
];
const hits = new Map<string, number[]>();

export function allow(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (windows.some((w) => recent.filter((t) => now - t < w.ms).length >= w.max)) return false;
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return true;
}
