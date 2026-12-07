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
