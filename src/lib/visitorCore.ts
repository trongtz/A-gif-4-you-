import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Returns the visitor's id, creating an anonymous identity on first use.
 * No sign-up step: the identity lives in this browser's cookies.
 *
 * Kept free of Next.js imports so tests can drive it with a real cookie jar.
 */
export async function resolveVisitor(supabase: SupabaseClient): Promise<string> {
  const { data } = await supabase.auth.getClaims();
  const existing = data?.claims?.sub;
  if (existing) return existing;

  const { data: created, error } = await supabase.auth.signInAnonymously();
  if (error || !created.user) throw new Error(`Could not create a visitor identity: ${error?.message ?? "no user"}`);
  return created.user.id;
}
