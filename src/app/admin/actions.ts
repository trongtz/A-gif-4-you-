"use server";

import { refresh, revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { hcmLocalToIso } from "@/lib/eventWindow";
import { changeOwnerPassword, type ChangePasswordCode } from "@/lib/ownerPassword";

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

export type ModerationCode = "forbidden" | "not_found" | "invalid_transition" | "invalid_decision" | "server";
export type ModerationResult = { ok: true } | { ok: false; code: ModerationCode };

/** Runs one owner RPC; the database checks the owner and the transition. */
async function moderate(fn: "decide_letter" | "hide_letter" | "decide_reply" | "hide_reply" | "resolve_report", args: Record<string, string>): Promise<ModerationResult> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc(fn, args);
    if (error || !data) return { ok: false, code: "server" };
    const result = data as { ok: boolean; code?: ModerationCode };
    if (!result.ok) return { ok: false, code: result.code ?? "server" };
  } catch {
    return { ok: false, code: "server" };
  }
  revalidatePath("/"); // the public counter
  refresh();
  return { ok: true };
}

export async function decideLetter(id: string, decision: "approve" | "reject") {
  return moderate("decide_letter", { p_id: id, p_decision: decision });
}

export async function hideLetter(id: string) {
  return moderate("hide_letter", { p_id: id });
}

export type EventWindowState = { status: "idle" | "saved" } | { status: "error"; code: "invalid_range" | "forbidden" | "server" };

/** Sets the season from two datetime-local values read as Vietnam time. */
export async function setEventWindow(_previous: EventWindowState, formData: FormData): Promise<EventWindowState> {
  const opensAt = hcmLocalToIso(String(formData.get("opens_at") ?? ""));
  const closesAt = hcmLocalToIso(String(formData.get("closes_at") ?? ""));
  if (!opensAt || !closesAt) return { status: "error", code: "invalid_range" };
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("set_event_window", { p_opens_at: opensAt, p_closes_at: closesAt });
    if (error || !data) return { status: "error", code: "server" };
    const result = data as { ok: boolean; code?: "invalid_range" | "forbidden" };
    if (!result.ok) return { status: "error", code: result.code ?? "server" };
  } catch {
    return { status: "error", code: "server" };
  }
  revalidatePath("/"); // the closed banner
  refresh();
  return { status: "saved" };
}

export async function decideReply(id: string, decision: "approve" | "reject") {
  return moderate("decide_reply", { p_id: id, p_decision: decision });
}

export async function resolveReport(targetType: "letter" | "reply", targetId: string, action: "hide" | "dismiss") {
  return moderate("resolve_report", { p_target_type: targetType, p_target_id: targetId, p_action: action });
}

export type ChangePasswordState = { status: "idle" | "saved" } | { status: "error"; code: ChangePasswordCode | "mismatch" };

/** The owner changes their own password; the current one is checked first. */
export async function changePassword(_previous: ChangePasswordState, formData: FormData): Promise<ChangePasswordState> {
  const current = String(formData.get("current_password") ?? "");
  const next = String(formData.get("new_password") ?? "");
  if (next !== String(formData.get("confirm_password") ?? "")) return { status: "error", code: "mismatch" };
  try {
    const result = await changeOwnerPassword(await createSupabaseServerClient(), current, next);
    return result.ok ? { status: "saved" } : { status: "error", code: result.code };
  } catch {
    return { status: "error", code: "server" };
  }
}
