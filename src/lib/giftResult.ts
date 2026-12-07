/** What the browser receives after opening a gift. Only these fields ever leave the server. */
export type GiftLetter = { id: string; body: string; approvedAt: string };
export type GiftResult =
  | { status: "delivered"; letter: GiftLetter }
  | { status: "empty" | "closed" | "rate_limited" | "error" };

const REFUSALS = new Set(["empty", "closed", "rate_limited"]);

/** Maps open_gift's payload to GiftResult, copying the contract's fields one by one. */
export function toGiftResult(data: unknown, error: unknown): GiftResult {
  if (error || !data || typeof data !== "object") return { status: "error" };
  const { status, letter } = data as { status?: unknown; letter?: Record<string, unknown> };
  if (typeof status === "string" && REFUSALS.has(status)) return { status: status as "empty" | "closed" | "rate_limited" };
  if (status !== "delivered" || !letter) return { status: "error" };
  const { id, body, approved_at } = letter;
  if (typeof id !== "string" || typeof body !== "string" || typeof approved_at !== "string") return { status: "error" };
  return { status: "delivered", letter: { id, body, approvedAt: approved_at } };
}
