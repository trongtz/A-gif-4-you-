import type { SupabaseClient } from "@supabase/supabase-js";

export type ChangePasswordCode = "forbidden" | "wrong_current" | "too_short" | "unchanged" | "server";
export type ChangePasswordResult = { ok: true } | { ok: false; code: ChangePasswordCode };

/** The cloud projects require at least 12 characters too (auth.minimum_password_length). */
export const MIN_OWNER_PASSWORD = 12;

/**
 * Changes the signed-in owner's password. Only an owner may, and only after
 * proving the current password, so a forgotten open session is not enough.
 */
export async function changeOwnerPassword(supabase: SupabaseClient, current: string, next: string): Promise<ChangePasswordResult> {
  if (next.length < MIN_OWNER_PASSWORD) return { ok: false, code: "too_short" };
  if (next === current) return { ok: false, code: "unchanged" };
  const { data: isOwner } = await supabase.rpc("is_owner");
  if (isOwner !== true) return { ok: false, code: "forbidden" };
  const { data: userData, error: userError } = await supabase.auth.getUser();
  const email = userData.user?.email;
  if (userError || !email) return { ok: false, code: "forbidden" };
  const { error: checkError } = await supabase.auth.signInWithPassword({ email, password: current });
  if (checkError) return { ok: false, code: checkError.status && checkError.status >= 500 ? "server" : "wrong_current" };
  const { error } = await supabase.auth.updateUser({ password: next });
  return error ? { ok: false, code: "server" } : { ok: true };
}
