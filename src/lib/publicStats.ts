import { createClient } from "@supabase/supabase-js";

export type PublicStats = { approvedLetters: number };

type Target = { url: string; key: string };

/**
 * Reads the public counters with the publishable key and no visitor session,
 * so a page that shows them stays cacheable. Returns null when the read fails:
 * callers hide the number rather than show a wrong one.
 */
export async function getPublicStats(target?: Target): Promise<PublicStats | null> {
  const url = target?.url ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = target?.key ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(3000) }) },
    });
    const { data, error } = await supabase.rpc("public_stats");
    const count = (data as { approved_letters?: unknown } | null)?.approved_letters;
    if (error || typeof count !== "number") return null;
    return { approvedLetters: count };
  } catch {
    return null;
  }
}
