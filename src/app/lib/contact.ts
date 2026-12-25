const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  subject: 200,
  message: 5_000,
};

export interface ContactInput {
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
}

export function parseContact(body: unknown): ContactInput | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;

  const payload = body as Record<string, unknown>;
  const read = (key: keyof typeof LIMITS) => {
    const value = payload[key];
    return typeof value === "string" ? value.replaceAll("\0", "").trim() : "";
  };

  const input = {
    name: read("name"),
    email: read("email"),
    phone: read("phone") || null,
    subject: read("subject") || null,
    message: read("message"),
  };

  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some(
    (key) => (input[key]?.length ?? 0) > LIMITS[key],
  );
  if (tooLong || !input.name || !input.message) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return null;

  return input;
}

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED_CLIENTS = 10_000;
const hits = new Map<string, { count: number; resetAt: number }>();

export function clientAddress(forwardedFor: string | null): string {
  return forwardedFor?.split(",").at(-1)?.trim() || "unknown";
}

export function isRateLimited(
  client: string,
  now = Date.now(),
  max = MAX_PER_WINDOW,
): boolean {
  const entry = hits.get(client);
  if (entry && entry.resetAt > now) {
    entry.count += 1;
    return entry.count > max;
  }

  if (hits.size >= MAX_TRACKED_CLIENTS) {
    for (const [key, value] of hits) {
      if (value.resetAt <= now) hits.delete(key);
    }
    if (hits.size >= MAX_TRACKED_CLIENTS) hits.clear();
  }
  hits.set(client, { count: 1, resetAt: now + WINDOW_MS });
  return false;
}
