"use server";

import { ensureVisitor } from "@/lib/visitor";

export type SubmitLetterCode = "too_short" | "too_long" | "daily_limit" | "closed" | "server";
export type SubmitLetterState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; code: SubmitLetterCode };

type SubmitLetterResult = { ok: true; status: "pending" } | { ok: false; code: Exclude<SubmitLetterCode, "server"> };

/** Sends a letter for the owner to review. The database validates and limits it. */
export async function submitLetter(_previous: SubmitLetterState, formData: FormData): Promise<SubmitLetterState> {
  const body = String(formData.get("body") ?? "");
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("submit_letter", { p_body: body });
    if (error || !data) return { status: "error", code: "server" };
    const result = data as SubmitLetterResult;
    return result.ok ? { status: "sent" } : { status: "error", code: result.code };
  } catch {
    return { status: "error", code: "server" };
  }
}
