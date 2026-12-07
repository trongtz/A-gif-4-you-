import { createClient } from "@supabase/supabase-js";
import type { EventWindow } from "./eventWindow.ts";

export type PublicStats = { approvedLetters: number };

type Target = { url: string; key: string };

/** A client with the publishable key and no visitor session, so pages that use it stay cacheable. */
function publicClient(target?: Target) {
  const url = target?.url ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = target?.key ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(3000) }) },
  });
}

/** The public counters. Null when the read fails: callers hide the number rather than show a wrong one. */
export async function getPublicStats(target?: Target): Promise<PublicStats | null> {
  try {
    const { data, error } = (await publicClient(target)?.rpc("public_stats")) ?? { data: null, error: true };
    const count = (data as { approved_letters?: unknown } | null)?.approved_letters;
    if (error || typeof count !== "number") return null;
    return { approvedLetters: count };
  } catch {
    return null;
  }
}

/** The event window. Null when the read fails. */
export async function getEventWindow(target?: Target): Promise<EventWindow | null> {
  try {
    const { data, error } = (await publicClient(target)?.rpc("event_window")) ?? { data: null, error: true };
    const { opens_at, closes_at } = (data ?? {}) as { opens_at?: unknown; closes_at?: unknown };
    if (error || typeof opens_at !== "string" || typeof closes_at !== "string") return null;
    return { opensAt: opens_at, closesAt: closes_at };
  } catch {
    return null;
  }
}
