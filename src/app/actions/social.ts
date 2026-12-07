"use server";

import { ensureVisitor } from "@/lib/visitor";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type LetterState = { status: "ok"; hearts: number; hearted: boolean; saved: boolean } | { status: "not_readable" | "error" };
export type HeartResult = { status: "ok"; hearts: number; hearted: boolean } | { status: "not_readable" | "error" };
export type SaveResult = { status: "ok"; saved: boolean } | { status: "not_readable" | "error" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Maps an RPC answer: {ok:false, code:'not_readable'} or the success object. */
function read<T extends object>(data: unknown, error: unknown, valid: (value: Record<string, unknown>) => T | null): T | { status: "not_readable" | "error" } {
  if (error || !data || typeof data !== "object") return { status: "error" };
  const value = data as Record<string, unknown>;
  if (value.ok === false) return { status: value.code === "not_readable" ? "not_readable" : "error" };
  return valid(value) ?? { status: "error" };
}

/** Hearts on a letter and whether this visitor hearted or saved it. Creates no identity. */
export async function getLetterState(letterId: string): Promise<LetterState> {
  if (!UUID.test(letterId)) return { status: "error" };
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("letter_state", { p_letter: letterId });
    return read(data, error, (v) => typeof v.hearts === "number" && typeof v.hearted === "boolean" && typeof v.saved === "boolean" ? { status: "ok" as const, hearts: v.hearts, hearted: v.hearted, saved: v.saved } : null);
  } catch {
    return { status: "error" };
  }
}

/** Sets this visitor's heart to `on`; repeating it changes nothing. */
export async function setHeart(letterId: string, on: boolean): Promise<HeartResult> {
  if (!UUID.test(letterId)) return { status: "error" };
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("set_heart", { p_letter: letterId, p_on: on === true });
    return read(data, error, (v) => typeof v.hearts === "number" && typeof v.hearted === "boolean" ? { status: "ok" as const, hearts: v.hearts, hearted: v.hearted } : null);
  } catch {
    return { status: "error" };
  }
}

/** Sets this visitor's save to `on`; repeating it changes nothing. */
export async function setSave(letterId: string, on: boolean): Promise<SaveResult> {
  if (!UUID.test(letterId)) return { status: "error" };
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("set_save", { p_letter: letterId, p_on: on === true });
    return read(data, error, (v) => typeof v.saved === "boolean" ? { status: "ok" as const, saved: v.saved } : null);
  } catch {
    return { status: "error" };
  }
}

export type Reply = { id: string; body: string; createdAt: string; mine: boolean; pending: boolean };
export type RepliesResult = { status: "ok"; replies: Reply[] } | { status: "not_readable" | "error" };
export type AddReplyResult = { status: "pending" } | { status: "error"; code: "too_short" | "too_long" | "rate_limited" | "not_readable" | "server" };

/** Approved replies, plus this visitor's own pending ones. Creates no identity. */
export async function listReplies(letterId: string): Promise<RepliesResult> {
  if (!UUID.test(letterId)) return { status: "error" };
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("list_replies", { p_letter: letterId });
    return read(data, error, (v) => Array.isArray(v.replies)
      ? { status: "ok" as const, replies: (v.replies as Record<string, unknown>[]).map((r) => ({ id: String(r.id), body: String(r.body), createdAt: String(r.created_at), mine: r.mine === true, pending: r.pending === true })) }
      : null);
  } catch {
    return { status: "error" };
  }
}

/** Posts a reply; it waits for the owner before others see it. */
export async function addReply(letterId: string, body: string): Promise<AddReplyResult> {
  if (!UUID.test(letterId)) return { status: "error", code: "server" };
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("add_reply", { p_letter: letterId, p_body: String(body ?? "") });
    if (error || !data) return { status: "error", code: "server" };
    const result = data as { ok: boolean; code?: Extract<AddReplyResult, { status: "error" }>["code"] };
    return result.ok ? { status: "pending" } : { status: "error", code: result.code ?? "server" };
  } catch {
    return { status: "error", code: "server" };
  }
}

/** Deletes one of this visitor's own replies. */
export async function deleteMyReply(replyId: string): Promise<{ ok: boolean }> {
  if (!UUID.test(replyId)) return { ok: false };
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("delete_my_reply", { p_id: replyId });
    return { ok: !error && (data as { ok?: boolean } | null)?.ok === true };
  } catch {
    return { ok: false };
  }
}

export type ReportResult = { status: "ok" | "not_readable" | "daily_limit" | "error" };

/** Reports a letter or reply to the owner. The reporter is never shown to anyone. */
export async function reportContent(targetType: "letter" | "reply", targetId: string): Promise<ReportResult> {
  if (!UUID.test(targetId) || (targetType !== "letter" && targetType !== "reply")) return { status: "error" };
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("report", { p_target_type: targetType, p_target_id: targetId });
    if (error || !data) return { status: "error" };
    const result = data as { ok: boolean; code?: string };
    if (result.ok) return { status: "ok" };
    return { status: result.code === "not_readable" || result.code === "daily_limit" ? result.code : "error" };
  } catch {
    return { status: "error" };
  }
}
