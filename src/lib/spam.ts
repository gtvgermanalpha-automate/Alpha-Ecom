/**
 * Light spam protection for the public forms, with nothing for a visitor to solve:
 * a field people never see, and a limit on how often one address can send.
 */

/** Name of the hidden field. Only automated senders fill it in. */
export const TRAP_FIELD = "website_url";

const WINDOW_MS = 10 * 60 * 1000;
const seen = new Map<string, number[]>();

/**
 * True when this visitor has sent `max` messages in the last ten minutes. The count lives in
 * the server's memory, so it is per running instance: a brake on floods, not an exact quota.
 */
export function tooMany(request: Request, form: string, max = 6): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${form}:${ip}`;
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const recent = (seen.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) return true;
  recent.push(now);
  seen.set(key, recent);
  return false;
}
