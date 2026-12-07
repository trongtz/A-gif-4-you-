"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type CommunityLetter = { id: string; body: string; hearts: number; approvedAt: string };
export type CommunityResult = { status: "ok"; letters: CommunityLetter[] } | { status: "error" };

/** The public Community list. Needs no identity and records no delivery. */
export async function listCommunity(): Promise<CommunityResult> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("community_top");
    const letters = (data as { ok?: boolean; letters?: Record<string, unknown>[] } | null)?.letters;
    if (error || !Array.isArray(letters)) return { status: "error" };
    return { status: "ok", letters: letters.map((l) => ({ id: String(l.id), body: String(l.body), hearts: Number(l.hearts), approvedAt: String(l.approved_at) })) };
  } catch {
    return { status: "error" };
  }
}
