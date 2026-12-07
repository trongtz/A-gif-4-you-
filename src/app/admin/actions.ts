"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type OwnerSignInState = { status: "idle" } | { status: "error"; code: "invalid" | "server" };

/**
 * Signs the owner in. A wrong password and a real account that is not the
 * owner get the same answer, so the form reveals nothing about accounts.
 */
export async function signInOwner(_previous: OwnerSignInState, formData: FormData): Promise<OwnerSignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { status: "error", code: "invalid" };
  let isOwner = false;
  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { status: "error", code: error.status && error.status >= 500 ? "server" : "invalid" };
    const { data } = await supabase.rpc("is_owner");
    isOwner = data === true;
    if (!isOwner) await supabase.auth.signOut();
  } catch {
    return { status: "error", code: "server" };
  }
  if (!isOwner) return { status: "error", code: "invalid" };
  redirect("/admin");
}

export async function signOutOwner() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin");
}
