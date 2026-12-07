import "server-only";
import { createSupabaseServerClient } from "./supabase/server";
import { resolveVisitor } from "./visitorCore";

/**
 * For Server Actions that act on behalf of a visitor: returns a client and the
 * visitor's id, signing the visitor in anonymously on their first action.
 */
export async function ensureVisitor() {
  const supabase = await createSupabaseServerClient();
  const visitorId = await resolveVisitor(supabase);
  return { supabase, visitorId };
}
